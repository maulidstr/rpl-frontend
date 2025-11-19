import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { siswaService } from '@/api/services/siswaService';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from '@/hooks/use-toast';
import { User, Lock, Save } from 'lucide-react';
import LoadingSpinner from '@/components/common/LoadingSpinner';

const ProfilPage = () => {
  const { user, setAuth } = useAuthStore();
  const queryClient = useQueryClient();
  const [isEditingProfil, setIsEditingProfil] = useState(false);

  const [profilData, setProfilData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });

  const [passwordData, setPasswordData] = useState({
    current_password: '',
    password: '',
    password_confirmation: '',
  });

  // Fetch profil
  const { data: profilResponse, isLoading } = useQuery({
    queryKey: ['siswa-profil'],
    queryFn: siswaService.getProfil,
    onSuccess: (data) => {
      if (data.success) {
        setProfilData({
          name: data.data.name,
          email: data.data.email,
          phone: data.data.phone || '',
          address: data.data.address || '',
        });
      }
    },
  });

  // Update profil mutation
  const updateProfilMutation = useMutation({
    mutationFn: siswaService.updateProfil,
    onSuccess: (data) => {
      queryClient.invalidateQueries(['siswa-profil']);
      setAuth(data.data, user.token);
      toast({ title: 'Profil berhasil diupdate' });
      setIsEditingProfil(false);
    },
    onError: (error) => {
      toast({
        title: 'Gagal mengupdate profil',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  // Change password mutation
  const changePasswordMutation = useMutation({
    mutationFn: siswaService.changePassword,
    onSuccess: () => {
      toast({ title: 'Password berhasil diubah' });
      setPasswordData({
        current_password: '',
        password: '',
        password_confirmation: '',
      });
    },
    onError: (error) => {
      toast({
        title: 'Gagal mengubah password',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const handleUpdateProfil = (e) => {
    e.preventDefault();
    updateProfilMutation.mutate(profilData);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (passwordData.password !== passwordData.password_confirmation) {
      toast({
        title: 'Password tidak cocok',
        description: 'Konfirmasi password harus sama dengan password baru',
        variant: 'destructive',
      });
      return;
    }
    changePasswordMutation.mutate(passwordData);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Profil Saya</h1>
        <p className="text-slate-600 mt-1">
          Kelola informasi profil dan keamanan akun Anda
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card>
          <CardContent className="p-6 text-center">
            <Avatar className="w-24 h-24 mx-auto mb-4">
              <AvatarFallback className="text-2xl bg-primary/10 text-primary">
                {user?.name?.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <h2 className="text-xl font-bold text-slate-900">{user?.name}</h2>
            <p className="text-sm text-slate-600 mb-4">{user?.email}</p>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
              <div className="w-2 h-2 rounded-full bg-green-600 mr-2"></div>
              Active
            </div>
          </CardContent>
        </Card>

        {/* Forms */}
        <Card className="md:col-span-2">
          <CardContent className="p-6">
            <Tabs defaultValue="profil">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="profil">
                  <User className="w-4 h-4 mr-2" />
                  Profil
                </TabsTrigger>
                <TabsTrigger value="password">
                  <Lock className="w-4 h-4 mr-2" />
                  Password
                </TabsTrigger>
              </TabsList>

              {/* Profil Tab */}
              <TabsContent value="profil">
                <form onSubmit={handleUpdateProfil} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama Lengkap</Label>
                    <Input
                      id="name"
                      value={profilData.name}
                      onChange={(e) =>
                        setProfilData({ ...profilData, name: e.target.value })
                      }
                      disabled={!isEditingProfil}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profilData.email}
                      onChange={(e) =>
                        setProfilData({ ...profilData, email: e.target.value })
                      }
                      disabled={!isEditingProfil}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">No. Telepon</Label>
                    <Input
                      id="phone"
                      value={profilData.phone}
                      onChange={(e) =>
                        setProfilData({ ...profilData, phone: e.target.value })
                      }
                      disabled={!isEditingProfil}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Alamat</Label>
                    <Textarea
                      id="address"
                      value={profilData.address}
                      onChange={(e) =>
                        setProfilData({ ...profilData, address: e.target.value })
                      }
                      disabled={!isEditingProfil}
                      rows={3}
                    />
                  </div>

                  <div className="flex gap-2">
                    {isEditingProfil ? (
                      <>
                        <Button
                          type="submit"
                          disabled={updateProfilMutation.isPending}
                        >
                          <Save className="w-4 h-4 mr-2" />
                          {updateProfilMutation.isPending
                            ? 'Menyimpan...'
                            : 'Simpan'}
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsEditingProfil(false)}
                        >
                          Batal
                        </Button>
                      </>
                    ) : (
                      <Button
                        type="button"
                        onClick={() => setIsEditingProfil(true)}
                      >
                        Edit Profil
                      </Button>
                    )}
                  </div>
                </form>
              </TabsContent>

              {/* Password Tab */}
              <TabsContent value="password">
                <form onSubmit={handleChangePassword} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="current_password">Password Saat Ini</Label>
                    <Input
                      id="current_password"
                      type="password"
                      value={passwordData.current_password}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          current_password: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password Baru</Label>
                    <Input
                      id="password"
                      type="password"
                      value={passwordData.password}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          password: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password_confirmation">
                      Konfirmasi Password Baru
                    </Label>
                    <Input
                      id="password_confirmation"
                      type="password"
                      value={passwordData.password_confirmation}
                      onChange={(e) =>
                        setPasswordData({
                          ...passwordData,
                          password_confirmation: e.target.value,
                        })
                      }
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={changePasswordMutation.isPending}
                  >
                    <Lock className="w-4 h-4 mr-2" />
                    {changePasswordMutation.isPending
                      ? 'Mengubah...'
                      : 'Ubah Password'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProfilPage;