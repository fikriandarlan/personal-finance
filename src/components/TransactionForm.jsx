import { useState } from 'react';
import { useFinance } from '../contexts/FinanceContext';

const categories = ['Makanan', 'Transportasi', 'Belanja', 'Tagihan', 'Hiburan', 'Pendapatan', 'Lainnya'];

export default function TransactionForm() {
  const { addTransaction } = useFinance();
  const [form, setForm] = useState({ type: 'pengeluaran', amount: '', category: 'Makanan', note: '', date: new Date().toISOString().slice(0,10) });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.amount || form.amount <= 0) return alert('Masukkan nominal yang valid');
    addTransaction({
      ...form,
      amount: parseFloat(form.amount),
      type: form.type
    });
    setForm({ ...form, amount: '', note: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 p-4 bg-white rounded-xl shadow">
      <div className="flex gap-2">
        <button type="button" onClick={() => setForm({...form, type: 'pemasukan'})} className={`flex-1 py-2 rounded ${form.type === 'pemasukan' ? 'bg-green-500 text-white' : 'bg-gray-200'}`}>Pemasukan</button>
        <button type="button" onClick={() => setForm({...form, type: 'pengeluaran'})} className={`flex-1 py-2 rounded ${form.type === 'pengeluaran' ? 'bg-red-500 text-white' : 'bg-gray-200'}`}>Pengeluaran</button>
      </div>
      <input type="number" placeholder="Nominal" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} className="w-full p-2 border rounded" required />
      <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full p-2 border rounded">
        {categories.map(cat => <option key={cat}>{cat}</option>)}
      </select>
      <input type="text" placeholder="Catatan (opsional)" value={form.note} onChange={e => setForm({...form, note: e.target.value})} className="w-full p-2 border rounded" />
      <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} className="w-full p-2 border rounded" />
      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Tambah Transaksi</button>
    </form>
  );
}