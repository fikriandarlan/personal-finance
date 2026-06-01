import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const exportToExcel = (transactions) => {
  const data = transactions.map(t => ({
    Tipe: t.type,
    Jumlah: t.amount,
    Kategori: t.category,
    Catatan: t.note,
    Tanggal: t.date
  }));
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Keuangan');
  XLSX.writeFile(wb, `keuangan_${new Date().toISOString().slice(0,10)}.xlsx`);
};

export const exportToPDF = async (elementId, filename = 'laporan_keuangan') => {
  const element = document.getElementById(elementId);
  if (!element) return;
  const canvas = await html2canvas(element, { scale: 2 });
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'mm', 'a4');
  const imgWidth = 190;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;
  pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
  pdf.save(`${filename}.pdf`);
};