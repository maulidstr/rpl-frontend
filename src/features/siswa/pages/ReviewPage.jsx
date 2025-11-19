import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { siswaService } from '@/api/services/siswaService';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import LoadingSpinner from '@/components/common/LoadingSpinner';
import {
  ChevronLeft,
  CheckCircle,
  XCircle,
  Circle,
  TrendingUp,
  Award,
  Clock,
  AlertCircle,
} from 'lucide-react';

const ReviewPage = () => {
  const { sessionId } = useParams();
  const navigate = useNavigate();

  const { data: reviewData, isLoading } = useQuery({
    queryKey: ['review-tryout', sessionId],
    queryFn: () => siswaService.getReviewTryout(sessionId),
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const hasil = reviewData?.data?.hasil || {};
  const soalReview = reviewData?.data?.soal_review || [];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'benar':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'salah':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <Circle className="w-5 h-5 text-slate-400" />;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'benar':
        return (
          <Badge className="bg-green-500">
            <CheckCircle className="w-3 h-3 mr-1" />
            Benar
          </Badge>
        );
      case 'salah':
        return (
          <Badge variant="destructive">
            <XCircle className="w-3 h-3 mr-1" />
            Salah
          </Badge>
        );
      default:
        return (
          <Badge variant="secondary">
            <Circle className="w-3 h-3 mr-1" />
            Tidak Dijawab
          </Badge>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Button
          variant="ghost"
          onClick={() => navigate('/siswa/tryout')}
          className="mb-2"
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Kembali ke Tryout
        </Button>
        <h1 className="text-3xl font-bold text-slate-900">Review Tryout</h1>
        <p className="text-slate-600 mt-1">
          Lihat pembahasan dan hasil tryout Anda
        </p>
      </div>

      {/* Summary Card */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Nilai Akhir</p>
                <p className="text-2xl font-bold text-primary">
                  {hasil.nilai_akhir || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Benar</p>
                <p className="text-2xl font-bold text-green-600">
                  {hasil.jumlah_benar || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Salah</p>
                <p className="text-2xl font-bold text-red-600">
                  {hasil.jumlah_salah || 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Ranking</p>
                <p className="text-2xl font-bold text-orange-600">
                  #{hasil.ranking || '-'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Statistik Detail</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-slate-600 mb-1">Durasi Pengerjaan</p>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-400" />
                <p className="text-lg font-semibold">
                  {Math.floor((hasil.durasi_pengerjaan || 0) / 60)} menit
                </p>
              </div>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">Total Poin</p>
              <p className="text-lg font-semibold">{hasil.total_poin || 0}</p>
            </div>
            <div>
              <p className="text-sm text-slate-600 mb-1">Pelanggaran Fullscreen</p>
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-yellow-500" />
                <p className="text-lg font-semibold">
                  {hasil.fullscreen_violations || 0}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pembahasan Soal */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Pembahasan Soal</h2>
        <div className="space-y-6">
          {soalReview.map((item, index) => {
            const isCorrect = item.jawaban_siswa === item.jawaban_benar;
            const isAnswered = item.jawaban_siswa !== null;

            return (
              <Card
                key={item.soal_id}
                className={`border-2 ${
                  isCorrect
                    ? 'border-green-200'
                    : isAnswered
                    ? 'border-red-200'
                    : 'border-slate-200'
                }`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(
                        isCorrect ? 'benar' : isAnswered ? 'salah' : 'kosong'
                      )}
                      <CardTitle className="text-lg">
                        Soal #{item.nomor_soal}
                      </CardTitle>
                    </div>
                    {getStatusBadge(
                      isCorrect ? 'benar' : isAnswered ? 'salah' : 'kosong'
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Pertanyaan */}
                  <div className="mb-6">
                    <p className="text-slate-900 font-medium mb-2">Pertanyaan:</p>
                    <p className="text-slate-700 whitespace-pre-wrap">
                      {item.pertanyaan}
                    </p>
                  </div>

                  {/* Opsi Jawaban */}
                  <div className="space-y-2 mb-6">
                    {item.opsi_jawaban?.map((opsi) => {
                      const isUserAnswer = opsi.opsi === item.jawaban_siswa;
                      const isCorrectAnswer = opsi.is_correct;

                      return (
                        <div
                          key={opsi.id}
                          className={`p-3 rounded-lg border-2 ${
                            isCorrectAnswer
                              ? 'bg-green-50 border-green-300'
                              : isUserAnswer
                              ? 'bg-red-50 border-red-300'
                              : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            <span className="font-semibold min-w-[24px]">
                              {opsi.opsi}.
                            </span>
                            <span className="flex-1">{opsi.teks_opsi}</span>
                            {isCorrectAnswer && (
                              <Badge className="bg-green-600 ml-2">
                                <CheckCircle className="w-3 h-3 mr-1" />
                                Jawaban Benar
                              </Badge>
                            )}
                            {isUserAnswer && !isCorrectAnswer && (
                              <Badge variant="destructive" className="ml-2">
                                <XCircle className="w-3 h-3 mr-1" />
                                Jawaban Anda
                              </Badge>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Pembahasan */}
                  {item.pembahasan && (
                    <Alert className="bg-blue-50 border-blue-200">
                      <AlertDescription>
                        <p className="font-semibold text-blue-900 mb-2">
                          Pembahasan:
                        </p>
                        <p className="text-blue-800 whitespace-pre-wrap">
                          {item.pembahasan}
                        </p>
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ReviewPage;