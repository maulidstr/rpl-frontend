import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, Circle, AlertCircle } from 'lucide-react';

const CBTSummary = ({ totalSoal, jawaban, ragu }) => {
  const terjawab = jawaban ? Object.keys(jawaban).filter(key => jawaban[key]).length : 0;
  const raguCount = ragu ? Object.keys(ragu).filter(key => ragu[key]).length : 0;
  const belumDijawab = totalSoal - terjawab;
  const percentage = totalSoal > 0 ? Math.round((terjawab / totalSoal) * 100) : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Ringkasan</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Progress Bar */}
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-slate-600">Progress</span>
              <span className="text-sm font-semibold">{percentage}%</span>
            </div>
            <Progress value={percentage} />
          </div>

          {/* Stats */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm">Terjawab</span>
              </div>
              <span className="font-semibold">{terjawab}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-yellow-600" />
                <span className="text-sm">Ragu-ragu</span>
              </div>
              <span className="font-semibold">{raguCount}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Circle className="w-4 h-4 text-slate-400" />
                <span className="text-sm">Belum Dijawab</span>
              </div>
              <span className="font-semibold">{belumDijawab}</span>
            </div>
          </div>

          <div className="pt-4 border-t">
            <div className="flex justify-between">
              <span className="text-sm font-semibold">Total Soal</span>
              <span className="font-bold text-lg">{totalSoal}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CBTSummary;