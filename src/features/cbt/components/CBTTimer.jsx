import { useCBTTimer } from '../hooks/useCBTTimer';
import { Card } from '@/components/ui/card';
import { Clock, AlertCircle } from 'lucide-react';

const CBTTimer = ({ onTimeUp }) => {
  const { sisaWaktu, formatTime } = useCBTTimer(onTimeUp);

  const isWarning = sisaWaktu <= 300; // 5 menit terakhir
  const isCritical = sisaWaktu <= 60; // 1 menit terakhir

  return (
    <Card
      className={`p-4 ${
        isCritical
          ? 'bg-red-50 border-red-200'
          : isWarning
          ? 'bg-yellow-50 border-yellow-200'
          : 'bg-white'
      }`}
    >
      <div className="flex items-center gap-3">
        {isCritical ? (
          <AlertCircle className="w-6 h-6 text-red-600 animate-pulse" />
        ) : (
          <Clock
            className={`w-6 h-6 ${
              isWarning ? 'text-yellow-600' : 'text-primary'
            }`}
          />
        )}
        <div>
          <p className="text-sm text-slate-600 mb-1">Sisa Waktu</p>
          <p
            className={`text-2xl font-bold ${
              isCritical
                ? 'text-red-600'
                : isWarning
                ? 'text-yellow-600'
                : 'text-slate-900'
            }`}
          >
            {formatTime(sisaWaktu)}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default CBTTimer;