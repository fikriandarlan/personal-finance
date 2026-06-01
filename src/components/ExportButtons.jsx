import { useFinance } from '../contexts/FinanceContext';
import { exportToExcel, exportToPDF } from '../utils/exportUtils';
import { FileSpreadsheet, FileText } from 'lucide-react';

export default function ExportButtons() {
  const { transactions } = useFinance();
  return (
    <div className="flex gap-2 mt-4">
      <button onClick={() => exportToExcel(transactions)} className="bg-green-700 text-white px-3 py-1 rounded flex items-center gap-1"><FileSpreadsheet size={18}/> Excel</button>
      <button onClick={() => exportToPDF('report-container', 'laporan_keuangan')} className="bg-red-600 text-white px-3 py-1 rounded flex items-center gap-1"><FileText size={18}/> PDF</button>
    </div>
  );
}