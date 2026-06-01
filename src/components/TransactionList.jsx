import { useFinance } from '../contexts/FinanceContext';
import { Trash2, Edit2 } from 'lucide-react';
import { useState } from 'react';

export default function TransactionList() {
  const { transactions, deleteTransaction, updateTransaction } = useFinance();
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const startEdit = (t) => {
    setEditingId(t.id);
    setEditForm({ amount: t.amount, category: t.category, note: t.note, date: t.date, type: t.type });
  };

  const saveEdit = (id) => {
    updateTransaction(id, editForm);
    setEditingId(null);
  };

  return (
    <div className="space-y-2 max-h-96 overflow-auto">
      {transactions.map(t => (
        <div key={t.id} className="bg-white p-3 rounded shadow flex justify-between items-center">
          {editingId === t.id ? (
            <div className="flex-1 flex gap-2 flex-wrap">
              <input type="number" value={editForm.amount} onChange={e => setEditForm({...editForm, amount: parseFloat(e.target.value)})} className="w-24 p-1 border rounded" />
              <select value={editForm.category} onChange={e => setEditForm({...editForm, category: e.target.value})} className="p-1 border rounded">
                {['Makanan','Transportasi','Belanja','Tagihan','Hiburan','Pendapatan','Lainnya'].map(c => <option key={c}>{c}</option>)}
              </select>
              <button onClick={() => saveEdit(t.id)} className="bg-green-500 text-white px-2 rounded">Simpan</button>
              <button onClick={() => setEditingId(null)} className="bg-gray-400 px-2 rounded">Batal</button>
            </div>
          ) : (
            <>
              <div>
                <p className={`font-bold ${t.type === 'pemasukan' ? 'text-green-600' : 'text-red-600'}`}>
                  {t.type === 'pemasukan' ? '+ ' : '- '}Rp {t.amount.toLocaleString()}
                </p>
                <p className="text-sm text-gray-500">{t.category} - {t.note} - {t.date}</p>
              </div>
              <div className="flex gap-1">
                <button onClick={() => startEdit(t)}><Edit2 size={18} /></button>
                <button onClick={() => deleteTransaction(t.id)}><Trash2 size={18} className="text-red-500" /></button>
              </div>
            </>
          )}
        </div>
      ))}
      {transactions.length === 0 && <p className="text-center text-gray-400">Belum ada transaksi</p>}
    </div>
  );
}