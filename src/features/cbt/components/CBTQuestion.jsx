import { Card, CardContent } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

const CBTQuestion = ({ soal, jawaban, onSelectJawaban, isRagu }) => {
  if (!soal) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-center text-slate-600">Memuat soal...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <Badge variant="outline">Soal #{soal.nomor_soal}</Badge>
          {isRagu && <Badge variant="secondary">Ragu-ragu</Badge>}
        </div>

        {/* Pertanyaan */}
        <div className="mb-6">
          <p className="text-lg text-slate-900 whitespace-pre-wrap">
            {soal.pertanyaan}
          </p>
        </div>

        {/* Gambar soal jika ada */}
        {soal.gambar_soal && (
          <div className="mb-6">
            <img
              src={soal.gambar_soal}
              alt="Gambar soal"
              className="max-w-full h-auto rounded-lg"
            />
          </div>
        )}

        {/* Opsi Jawaban */}
        <RadioGroup
          value={jawaban?.[soal.id] || ''}
          onValueChange={(value) => onSelectJawaban(soal.id, value)}
        >
          <div className="space-y-3">
            {soal.opsi_jawaban?.map((opsi) => (
              <div
                key={opsi.id}
                className={`flex items-start space-x-3 p-4 rounded-lg border-2 transition-colors cursor-pointer ${
                  jawaban?.[soal.id] === opsi.opsi
                    ? 'border-primary bg-primary/5'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <RadioGroupItem value={opsi.opsi} id={`opsi-${opsi.id}`} />
                <Label
                  htmlFor={`opsi-${opsi.id}`}
                  className="flex-1 cursor-pointer"
                >
                  <div className="flex items-start gap-2">
                    <span className="font-semibold min-w-[24px]">
                      {opsi.opsi}.
                    </span>
                    <span className="flex-1">{opsi.teks_opsi}</span>
                  </div>
                  {opsi.gambar_opsi && (
                    <img
                      src={opsi.gambar_opsi}
                      alt={`Opsi ${opsi.opsi}`}
                      className="mt-2 max-w-full h-auto rounded"
                    />
                  )}
                </Label>
              </div>
            ))}
          </div>
        </RadioGroup>
      </CardContent>
    </Card>
  );
};

export default CBTQuestion;