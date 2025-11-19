import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CBTNavigation = ({
  totalSoal,
  currentIndex,
  jawaban,
  ragu,
  onNavigate,
  onPrevious,
  onNext,
}) => {
  const getStatusColor = (index) => {
    const soalId = index + 1; // Assuming soalId matches index
    const hasJawaban = jawaban && Object.keys(jawaban).length > 0;
    const isRagu = ragu?.[soalId];

    if (index === currentIndex) {
      return 'bg-primary text-white'; // Current
    } else if (isRagu) {
      return 'bg-yellow-500 text-white'; // Ragu-ragu
    } else if (hasJawaban) {
      return 'bg-green-500 text-white'; // Terjawab
    } else {
      return 'bg-slate-200 text-slate-600'; // Belum dijawab
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Navigasi Soal</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Legend */}
        <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-green-500"></div>
            <span>Terjawab</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-yellow-500"></div>
            <span>Ragu</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-primary"></div>
            <span>Aktif</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-slate-200"></div>
            <span>Belum</span>
          </div>
        </div>

        {/* Number Grid */}
        <div className="grid grid-cols-5 gap-2 mb-4">
          {Array.from({ length: totalSoal }, (_, i) => (
            <Button
              key={i}
              variant="outline"
              size="sm"
              onClick={() => onNavigate(i)}
              className={`${getStatusColor(i)} border-0 hover:opacity-80`}
            >
              {i + 1}
            </Button>
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={onPrevious}
            disabled={currentIndex === 0}
            className="flex-1"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Sebelumnya
          </Button>
          <Button
            variant="outline"
            onClick={onNext}
            disabled={currentIndex === totalSoal - 1}
            className="flex-1"
          >
            Selanjutnya
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CBTNavigation;