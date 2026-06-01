import { useFinance } from '../contexts/FinanceContext';

export default function SummaryCards() {
  const { transactions } = useFinance();
  const totalPemasukan = transactions.filter(t => t.type === 'pemasukan').reduce((s, t) => s + t.amount, 0);
  const totalPengeluaran = transactions.filter(t => t.type === 'pengeluaran').reduce((s, t) => s + t.amount, 0);
  const saldo = totalPemasukan - totalPengeluaran;

  const kategoriSpending = transactions.filter(t => t.type === 'pengeluaran').reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {});
  const topCategory = Object.entries(kategoriSpending).sort((a,b) => b[1] - a[1])[0];

  return (
    <div className="grid grid-cols-2 gap-3 mb-4">
      <div className="bg-green-100 p-3 rounded shadow">
        <p className="text-sm">Pemasukan</p>
        <p className="text-xl font-bold text-green-700">Rp {totalPemasukan.toLocaleString()}</p>
      </div>
      <div className="bg-red-100 p-3 rounded shadow">
        <p className="text-sm">Pengeluaran</p>
        <p className="text-xl font-bold text-red-700">Rp {totalPengeluaran.toLocaleString()}</p>
      </div>
      <div className="bg-blue-100 p-3 rounded shadow col-span-2">
        <p className="text-sm">Saldo Bersih</p>
        <p className={`text-xl font-bold ${saldo >= 0 ? 'text-blue-700' : 'text-red-700'}`}>Rp {saldo.toLocaleString()}</p>
      </div>
      {topCategory && (
        <div className="bg-yellow-100 p-3 rounded shadow col-span-2">
          <p className="text-sm">📊 Kategori pengeluaran terbesar:</p>
          <p className="font-bold">{topCategory[0]} - Rp {topCategory[1].toLocaleString()}</p>
        </div>
      )}
    </div>
  );
}