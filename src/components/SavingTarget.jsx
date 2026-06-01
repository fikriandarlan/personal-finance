import { useState } from 'react';
import { useFinance } from '../contexts/FinanceContext';

export default function SavingTarget() {
  const { savingTarget, updateSavingTarget, addSaving } = useFinance();
  const [targetValue, setTargetValue] = useState(savingTarget.target);
  const [savingAmount, setSavingAmount] = useState('');

  const progress = (savingTarget.current / savingTarget.target) * 100;

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3 className="font-bold">🎯 Target Tabungan</h3>
      <div className="mt-2">
        <label>Target (Rp)</label>
        <input type="number" value={targetValue} onChange={e => setTargetValue(Number(e.target.value))} className="w-full p-1 border rounded" />
        <button onClick={() => updateSavingTarget(targetValue)} className="bg-blue-500 text-white px-3 py-1 rounded mt-1">Set Target</button>
      </div>
      <div className="mt-3">
        <label>Tambah Tabungan (Rp)</label>
        <input type="number" value={savingAmount} onChange={e => setSavingAmount(Number(e.target.value))} className="w-full p-1 border rounded" />
        <button onClick={() => { addSaving(savingAmount); setSavingAmount(''); }} className="bg-green-500 text-white px-3 py-1 rounded mt-1">Tambah</button>
      </div>
      <div className="mt-3">
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div className="bg-green-500 h-4 rounded-full" style={{ width: `${Math.min(progress,100)}%` }}></div>
        </div>
        <p className="text-sm mt-1">Terkumpul: Rp {savingTarget.current.toLocaleString()} dari Rp {savingTarget.target.toLocaleString()}</p>
        <p className="text-sm">Sisa: Rp {(savingTarget.target - savingTarget.current) > 0 ? (savingTarget.target - savingTarget.current).toLocaleString() : 0}</p>
        {progress >= 100 && <p className="text-green-600 font-bold">🎉 Selamat! Target tercapai!</p>}
      </div>
    </div>
  );
}