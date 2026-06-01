import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const STORAGE_KEY = 'finance_transactions';
const SAVING_KEY = 'finance_saving_target';

// Helper format Rupiah
const formatRupiah = (number) => {
  if (!number && number !== 0) return '';
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};
const parseRupiah = (str) => {
  if (!str) return 0;
  return parseFloat(str.replace(/\./g, '')) || 0;
};

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [savingTarget, setSavingTarget] = useState({ target: 0, current: 0 });
  const [form, setForm] = useState({
    type: 'pengeluaran',
    amount: '',
    category: 'Makanan',
    note: '',
    date: new Date().toISOString().slice(0,10)
  });
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [animateProgress, setAnimateProgress] = useState(false);

  useEffect(() => {
    const savedT = localStorage.getItem(STORAGE_KEY);
    if (savedT) setTransactions(JSON.parse(savedT));
    const savedS = localStorage.getItem(SAVING_KEY);
    if (savedS) setSavingTarget(JSON.parse(savedS));
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(SAVING_KEY, JSON.stringify(savingTarget));
  }, [savingTarget]);

  const addTransaction = () => {
    if (!form.amount || form.amount <= 0) return alert('Masukkan nominal valid');
    const newTransaction = { id: Date.now(), ...form, amount: parseFloat(form.amount) };
    setTransactions([newTransaction, ...transactions]);
    setForm({ ...form, amount: '', note: '' });
    // Animasi triggered via CSS transition on mount
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const startEdit = (t) => {
    setEditingId(t.id);
    setEditForm({ amount: t.amount, category: t.category, note: t.note, date: t.date, type: t.type });
  };

  const saveEdit = (id) => {
    setTransactions(transactions.map(t => t.id === id ? { ...t, ...editForm, amount: parseFloat(editForm.amount) } : t));
    setEditingId(null);
  };

  const updateTarget = () => {};
  const addSaving = (amount) => {
    if (!amount) return;
    setSavingTarget(prev => ({ ...prev, current: prev.current + amount }));
    setAnimateProgress(true);
    setTimeout(() => setAnimateProgress(false), 500);
  };

  const exportToExcel = () => {
    const data = transactions.map(t => ({ Tipe: t.type === 'pemasukan' ? 'Pemasukan' : 'Pengeluaran', Jumlah: t.amount, Kategori: t.category, Catatan: t.note, Tanggal: t.date }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Keuangan');
    XLSX.writeFile(wb, `keuangan_${new Date().toISOString().slice(0,10)}.xlsx`);
  };
  const exportToPDF = async () => {
    const element = document.getElementById('report-container');
    if (!element) return;
    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 190;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
    pdf.save('laporan_keuangan.pdf');
  };

  const totalIncome = transactions.filter(t => t.type === 'pemasukan').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'pengeluaran').reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const monthlyData = transactions.reduce((acc, t) => {
    const month = t.date.slice(0,7);
    if (!acc[month]) acc[month] = { month, pemasukan: 0, pengeluaran: 0 };
    if (t.type === 'pemasukan') acc[month].pemasukan += t.amount;
    else acc[month].pengeluaran += t.amount;
    return acc;
  }, {});
  const chartData = Object.values(monthlyData).sort((a,b) => a.month.localeCompare(b.month));
  const progress = savingTarget.target ? (savingTarget.current / savingTarget.target) * 100 : 0;

  return (
    <div className="container fade-in">
      <h1>Catatan Keuangan Pribadi</h1>

      <div className="grid-2">
        <div className="card card-hover">
          <h3>Tambah Transaksi</h3>
          <div className="btn-group">
            <button 
              onClick={() => setForm({...form, type: 'pemasukan'})} 
              className={form.type === 'pemasukan' ? 'btn-active-green' : 'btn-inactive'}
            >Pemasukan</button>
            <button 
              onClick={() => setForm({...form, type: 'pengeluaran'})} 
              className={form.type === 'pengeluaran' ? 'btn-active-red' : 'btn-inactive'}
            >Pengeluaran</button>
          </div>
          <div className="form-group">
            <label>Nominal (Rp)</label>
            <input type="text" value={form.amount ? formatRupiah(form.amount) : ''} onChange={e => {
              const raw = e.target.value.replace(/\./g, '');
              const number = parseFloat(raw) || 0;
              setForm({...form, amount: number});
            }} placeholder="Contoh: 5000000" />
          </div>
          <div className="form-group">
            <label>Kategori</label>
            <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
              <option>Makanan</option><option>Transportasi</option><option>Belanja</option><option>Tagihan</option><option>Hiburan</option><option>Pendapatan</option><option>Lainnya</option>
            </select>
          </div>
          <div className="form-group">
            <label>Catatan</label>
            <input type="text" value={form.note} onChange={e => setForm({...form, note: e.target.value})} />
          </div>
          <div className="form-group">
            <label>Tanggal</label>
            <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
          </div>
          <button className="btn-submit" onClick={addTransaction}>Tambah Transaksi</button>
        </div>

        <div>
          <div className="summary">
            <div className="summary-item card-hover"><h4>Pemasukan</h4><p className="income">Rp {formatRupiah(totalIncome)}</p></div>
            <div className="summary-item card-hover"><h4>Pengeluaran</h4><p className="expense">Rp {formatRupiah(totalExpense)}</p></div>
            <div className="summary-item card-hover"><h4>Saldo</h4><p className="balance">Rp {formatRupiah(balance)}</p></div>
          </div>

          <div className="card card-hover">
            <h3>Riwayat Transaksi</h3>
            <div className="transaction-list">
              {transactions.length === 0 && <p className="empty-state">Belum ada transaksi</p>}
              {transactions.map((t, idx) => (
                <div key={t.id} className={`transaction-item slide-in ${t.type === 'pemasukan' ? 'transaction-income' : 'transaction-expense'}`} style={{animationDelay: `${idx * 0.05}s`}}>
                  {editingId === t.id ? (
                    <div className="edit-mode">
                      <input type="text" value={editForm.amount ? formatRupiah(editForm.amount) : ''} onChange={e => {
                        const raw = e.target.value.replace(/\./g, '');
                        const number = parseFloat(raw) || 0;
                        setEditForm({...editForm, amount: number});
                      }} style={{width:120}} />
                      <select value={editForm.category} onChange={e => setEditForm({...editForm, category: e.target.value})}>
                        <option>Makanan</option><option>Transportasi</option><option>Belanja</option><option>Tagihan</option><option>Hiburan</option><option>Pendapatan</option><option>Lainnya</option>
                      </select>
                      <button className="save-btn" onClick={() => saveEdit(t.id)}>Simpan</button>
                      <button className="cancel-btn" onClick={() => setEditingId(null)}>Batal</button>
                    </div>
                  ) : (
                    <>
                      <div>
                        <span className={`transaction-amount ${t.type === 'pemasukan' ? 'income' : 'expense'}`}>
                          {t.type === 'pemasukan' ? '+ ' : '- '}Rp {formatRupiah(t.amount)}
                        </span>
                        <div className="transaction-meta">{t.category} - {t.note || '-'} - {t.date}</div>
                      </div>
                      <div className="action-buttons">
                        <button className="edit-btn" onClick={() => startEdit(t)}>✏️</button>
                        <button className="delete-btn" onClick={() => deleteTransaction(t.id)}>🗑️</button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="chart-container card-hover">
          <h3>Grafik Bulanan</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <XAxis dataKey="month" />
              <YAxis tickFormatter={(v) => formatRupiah(v)} />
              <Tooltip formatter={(v) => `Rp ${formatRupiah(v)}`} />
              <Legend />
              <Bar dataKey="pemasukan" fill="#10b981" name="Pemasukan" animationDuration={1000} />
              <Bar dataKey="pengeluaran" fill="#ef4444" name="Pengeluaran" animationDuration={1000} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card card-hover">
          <h3>🎯 Target Tabungan</h3>
          <div className="form-group">
            <label>Target (Rp)</label>
            <input type="text" value={savingTarget.target ? formatRupiah(savingTarget.target) : ''} onChange={e => {
              const raw = e.target.value.replace(/\./g, '');
              const number = parseFloat(raw) || 0;
              setSavingTarget({...savingTarget, target: number});
            }} />
          </div>
          <button className="btn-secondary" onClick={updateTarget}>Set Target</button>

          <div className="form-group" style={{marginTop:16}}>
            <label>Tambah Tabungan (Rp)</label>
            <input type="text" id="savingAmount" placeholder="Masukkan nominal" />
            <button className="btn-success" onClick={() => {
              const input = document.getElementById('savingAmount');
              const raw = input.value.replace(/\./g, '');
              const amount = parseFloat(raw) || 0;
              addSaving(amount);
              input.value = '';
            }}>Tambah</button>
          </div>

          <div className="progress-wrapper">
            <div className="progress-bar">
              <div className={`progress-fill ${animateProgress ? 'pulse' : ''}`} style={{width: `${Math.min(progress,100)}%`}}></div>
            </div>
            <p>Terkumpul: Rp {formatRupiah(savingTarget.current)} dari Rp {formatRupiah(savingTarget.target)}</p>
            <p>Sisa: Rp {formatRupiah(savingTarget.target - savingTarget.current)}</p>
            {progress >= 100 && <p className="success-message">🎉 Selamat! Target tercapai!</p>}
          </div>
        </div>
      </div>

      <div className="export-section">
        <button className="btn-export-excel" onClick={exportToExcel}>📊 Export Excel</button>
        <button className="btn-export-pdf" onClick={exportToPDF}>📄 Export PDF</button>
      </div>

      <footer className="footer">
        Dibuat oleh <strong>Fikri Andarlan</strong> | MIT License | {new Date().getFullYear()}
      </footer>

      <div id="report-container" style={{ position: 'absolute', left: '-9999px', top: 0, width: '800px', background: 'white', padding: '20px' }}>
        <h2>Laporan Keuangan</h2>
        <div className="summary" style={{ marginBottom: '20px' }}>
          <div>Pemasukan: Rp {formatRupiah(totalIncome)}</div>
          <div>Pengeluaran: Rp {formatRupiah(totalExpense)}</div>
          <div>Saldo: Rp {formatRupiah(balance)}</div>
        </div>
        <ResponsiveContainer width={700} height={300}>
          <BarChart data={chartData}>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="pemasukan" fill="#10b981" />
            <Bar dataKey="pengeluaran" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
        <p style={{ marginTop: '20px' }}>Dibuat oleh Fikri Andarlan | MIT License</p>
      </div>
    </div>
  );
}