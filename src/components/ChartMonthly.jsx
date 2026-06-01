import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useFinance } from '../contexts/FinanceContext';

export default function ChartMonthly() {
  const { transactions } = useFinance();

  const monthlyData = transactions.reduce((acc, t) => {
    const month = t.date.slice(0,7);
    if (!acc[month]) acc[month] = { month, pemasukan: 0, pengeluaran: 0 };
    if (t.type === 'pemasukan') acc[month].pemasukan += t.amount;
    else acc[month].pengeluaran += t.amount;
    return acc;
  }, {});

  const data = Object.values(monthlyData).sort((a,b) => a.month.localeCompare(b.month));

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3 className="font-bold mb-2">Grafik Bulanan</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip formatter={(value) => `Rp ${value.toLocaleString()}`} />
          <Legend />
          <Bar dataKey="pemasukan" fill="#22c55e" name="Pemasukan" />
          <Bar dataKey="pengeluaran" fill="#ef4444" name="Pengeluaran" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}