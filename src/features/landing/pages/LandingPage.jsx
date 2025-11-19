import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { publicService } from '@/api/services/publicService';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  GraduationCap,
  BookOpen,
  Users,
  Award,
  CheckCircle,
  Star,
  ArrowRight,
  Target,
  Clock,
  Video,
} from 'lucide-react';
import LoadingSpinner from '@/components/common/LoadingSpinner';

const LandingPage = () => {
  // Fetch data
  const { data: programs } = useQuery({
    queryKey: ['featured-programs'],
    queryFn: publicService.getFeaturedPrograms,
  });

  const { data: testimonials } = useQuery({
    queryKey: ['featured-testimonials'],
    queryFn: publicService.getFeaturedTestimonials,
  });

  const { data: faqs } = useQuery({
    queryKey: ['popular-faqs'],
    queryFn: publicService.getPopularFAQ,
  });

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-slate-800">
                Bimbel Online
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/login">
                <Button variant="ghost">Masuk</Button>
              </Link>
              <Link to="/register">
                <Button>Daftar Sekarang</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary/5 via-white to-primary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-4" variant="secondary">
              Platform Bimbel Terpercaya #1 di Indonesia
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              Raih Prestasi Terbaik
              <span className="text-primary"> Bersama Kami</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              Bergabung dengan ribuan siswa yang telah berhasil mencapai mimpi
              mereka dengan bimbingan terbaik dari mentor profesional
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" className="text-lg px-8">
                  Mulai Belajar Gratis
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-lg px-8">
                Lihat Program
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'Siswa Aktif', value: '10,000+', icon: Users },
                { label: 'Mentor Expert', value: '100+', icon: Award },
                { label: 'Materi Lengkap', value: '500+', icon: BookOpen },
                { label: 'Tingkat Kelulusan', value: '95%', icon: Target },
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-2">
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className="text-3xl font-bold text-slate-900">
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Kenapa Memilih Kami?
            </h2>
            <p className="text-lg text-slate-600">
              Kami menyediakan pengalaman belajar terbaik dengan teknologi
              modern dan metode pembelajaran yang efektif
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Video,
                title: 'Kelas Live Interaktif',
                description:
                  'Belajar langsung dengan mentor via Zoom dengan sesi tanya jawab real-time',
                color: 'bg-blue-500',
              },
              {
                icon: BookOpen,
                title: 'Materi Lengkap',
                description:
                  'Akses ribuan video pembelajaran, modul PDF, dan latihan soal kapan saja',
                color: 'bg-green-500',
              },
              {
                icon: Target,
                title: 'Tryout CBT',
                description:
                  'Simulasi ujian dengan sistem CBT yang mirip dengan ujian sesungguhnya',
                color: 'bg-purple-500',
              },
              {
                icon: Users,
                title: 'Mentor Berpengalaman',
                description:
                  'Dibimbing oleh mentor yang ahli di bidangnya dengan track record terbukti',
                color: 'bg-orange-500',
              },
              {
                icon: Clock,
                title: 'Belajar Fleksibel',
                description:
                  'Atur jadwal belajar sesuai kenyamanan Anda dengan akses 24/7',
                color: 'bg-pink-500',
              },
              {
                icon: Award,
                title: 'Sertifikat Resmi',
                description:
                  'Dapatkan sertifikat resmi setelah menyelesaikan program bimbingan',
                color: 'bg-red-500',
              },
            ].map((feature, idx) => (
              <Card key={idx} className="border-2 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div
                    className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-4`}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Program Unggulan Kami
            </h2>
            <p className="text-lg text-slate-600">
              Pilih program yang sesuai dengan kebutuhan dan target Anda
            </p>
          </div>

          {programs?.data ? (
            <div className="grid md:grid-cols-3 gap-8">
              {programs.data.slice(0, 3).map((program) => (
                <Card key={program.id} className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <Badge variant="secondary">{program.kategori}</Badge>
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-sm font-semibold">4.9</span>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">
                      {program.nama_program}
                    </h3>
                    <p className="text-slate-600 mb-6 line-clamp-3">
                      {program.deskripsi}
                    </p>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Clock className="w-4 h-4" />
                        <span>{program.durasi || '3 Bulan'}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Users className="w-4 h-4" />
                        <span>Kelas Live & Video</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Award className="w-4 h-4" />
                        <span>Sertifikat</span>
                      </div>
                    </div>
                    <Button className="w-full" asChild>
                      <Link to="/register">Daftar Sekarang</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <LoadingSpinner />
            </div>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Kata Mereka
            </h2>
            <p className="text-lg text-slate-600">
              Cerita sukses dari ribuan siswa yang telah bergabung
            </p>
          </div>

          {testimonials?.data ? (
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.data.slice(0, 3).map((testimonial) => (
                <Card key={testimonial.id} className="border-2">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 text-yellow-500 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-slate-700 mb-6 italic">
                      "{testimonial.testimoni}"
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-semibold">
                          {testimonial.nama_siswa?.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">
                          {testimonial.nama_siswa}
                        </div>
                        <div className="text-sm text-slate-500">
                          {testimonial.program || 'Alumni'}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <LoadingSpinner />
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Pertanyaan Umum
            </h2>
            <p className="text-lg text-slate-600">
              Temukan jawaban untuk pertanyaan yang sering diajukan
            </p>
          </div>

          {faqs?.data ? (
            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.data.map((faq) => (
                <Card key={faq.id}>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      {faq.pertanyaan}
                    </h3>
                    <p className="text-slate-600">{faq.jawaban}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <LoadingSpinner />
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Siap Memulai Perjalanan Belajar Anda?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan siswa lainnya dan raih prestasi terbaik
            bersama kami
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Daftar Gratis Sekarang
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-8 h-8" />
                <span className="text-xl font-bold">Bimbel Online</span>
              </div>
              <p className="text-slate-400">
                Platform bimbingan belajar online terpercaya untuk mencapai
                prestasi terbaik.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Program</h4>
              <ul className="space-y-2 text-slate-400">
                <li>UTBK SNBT</li>
                <li>Kedinasan</li>
                <li>Ujian Mandiri</li>
                <li>Akademik</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-slate-400">
                <li>Tentang Kami</li>
                <li>Blog</li>
                <li>Karir</li>
                <li>Hubungi Kami</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Dukungan</h4>
              <ul className="space-y-2 text-slate-400">
                <li>FAQ</li>
                <li>Syarat & Ketentuan</li>
                <li>Kebijakan Privasi</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 Bimbel Online. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;