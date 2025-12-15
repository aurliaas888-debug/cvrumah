'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Phone, Mail, MapPin, Building2, Shield, Users, Award, ChevronRight, Menu, X } from 'lucide-react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <img src="/logo.png" alt="CV RUMAH INOVASI SUSTAINABLE DEVELOPMENT Logo" className="h-10 w-10 mr-3" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">CV RUMAH INOVASI</h1>
                <p className="text-xs text-emerald-600 font-semibold">SUSTAINABLE DEVELOPMENT</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-emerald-600 transition-colors">Beranda</a>
              <a href="#about" className="text-gray-700 hover:text-emerald-600 transition-colors">Tentang</a>
              <a href="#services" className="text-gray-700 hover:text-emerald-600 transition-colors">Layanan</a>
              <a href="#contact" className="text-gray-700 hover:text-emerald-600 transition-colors">Kontak</a>
            </div>

            <div className="md:hidden flex items-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#home" className="block px-3 py-2 text-gray-700 hover:text-emerald-600">Beranda</a>
              <a href="#about" className="block px-3 py-2 text-gray-700 hover:text-emerald-600">Tentang</a>
              <a href="#services" className="block px-3 py-2 text-gray-700 hover:text-emerald-600">Layanan</a>
              <a href="#contact" className="block px-3 py-2 text-gray-700 hover:text-emerald-600">Kontak</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-r from-emerald-600 to-teal-700 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <Badge className="mb-4 bg-white text-emerald-700 hover:bg-gray-100">
              Konstruksi Gedung Profesional
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              CV RUMAH INOVASI<br />
              <span className="text-3xl md:text-4xl text-emerald-200">SUSTAINABLE DEVELOPMENT</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-emerald-50 max-w-3xl mx-auto">
              Mitra terpercaya untuk konstruksi gedung yang berkualitas, berkelanjutan, dan inovatif di Sulawesi Selatan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-emerald-700 hover:bg-gray-100">
                Hubungi Kami
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-emerald-700">
                Lihat Layanan
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tentang <span className="text-emerald-600">CV RUMAH INOVASI</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Perusahaan konstruksi terkemuka yang berkomitmen pada pembangunan berkelanjutan dan inovatif
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Sustainable Development untuk Masa Depan
              </h3>
              <p className="text-gray-600 mb-6">
                CV RUMAH INOVASI SUSTAINABLE DEVELOPMENT adalah perusahaan konstruksi yang berfokus pada 
                pembangunan gedung dengan pendekatan berkelanjutan. Kami mengintegrasikan inovasi terkini 
                dengan praktik konstruksi terbaik untuk menghasilkan bangunan yang tidak hanya kuat dan 
                fungsional, tetapi juga ramah lingkungan.
              </p>
              <p className="text-gray-600 mb-6">
                Dengan pengalaman di industri konstruksi, kami telah membantu berbagai klien mewujudkan 
                visi pembangunan mereka dengan standar kualitas tertinggi dan komitmen pada keberlanjutan.
              </p>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600">50+</div>
                  <div className="text-sm text-gray-600">Proyek Selesai</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600">10+</div>
                  <div className="text-sm text-gray-600">Tahun Pengalaman</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-600">100%</div>
                  <div className="text-sm text-gray-600">Kepuasan Klien</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-2xl">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Shield className="h-8 w-8 text-emerald-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Kualitas Terjamin</h4>
                    <p className="text-gray-600">Standar kualitas tertinggi dalam setiap proyek</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Users className="h-8 w-8 text-emerald-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Tim Profesional</h4>
                    <p className="text-gray-600">Tenaga ahli berpengalaman di bidang konstruksi</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Award className="h-8 w-8 text-emerald-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Berkelanjutan</h4>
                    <p className="text-gray-600">Pendekatan ramah lingkungan dalam setiap pembangunan</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Layanan <span className="text-emerald-600">Kami</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Solusi konstruksi komprehensif untuk berbagai kebutuhan pembangunan gedung
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-xl transition-shadow border-0 shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                  <Building2 className="h-6 w-6 text-emerald-600" />
                </div>
                <CardTitle className="text-xl">Konstruksi Gedung</CardTitle>
                <CardDescription>
                  Pembangunan gedung perkantoran, komersial, dan industri dengan desain modern dan fungsional
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <ChevronRight className="h-4 w-4 text-emerald-600 mr-2" />
                    Gedung Perkantoran
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="h-4 w-4 text-emerald-600 mr-2" />
                    Pusat Komersial
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="h-4 w-4 text-emerald-600 mr-2" />
                    Fasilitas Industri
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-0 shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-emerald-600" />
                </div>
                <CardTitle className="text-xl">Renovasi & Restorasi</CardTitle>
                <CardDescription>
                  Peningkatan dan restorasi bangunan existing dengan mempertahankan integritas struktural
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <ChevronRight className="h-4 w-4 text-emerald-600 mr-2" />
                    Renovasi Total
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="h-4 w-4 text-emerald-600 mr-2" />
                    Restorasi Bersejarah
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="h-4 w-4 text-emerald-600 mr-2" />
                    Modernisasi Bangunan
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow border-0 shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                  <Award className="h-6 w-6 text-emerald-600" />
                </div>
                <CardTitle className="text-xl">Konsultasi Konstruksi</CardTitle>
                <CardDescription>
                  Layanan konsultasi profesional untuk perencanaan dan manajemen proyek konstruksi
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <ChevronRight className="h-4 w-4 text-emerald-600 mr-2" />
                    Perencanaan Proyek
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="h-4 w-4 text-emerald-600 mr-2" />
                    Manajemen Konstruksi
                  </li>
                  <li className="flex items-center">
                    <ChevronRight className="h-4 w-4 text-emerald-600 mr-2" />
                    Pengawasan Mutu
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-teal-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Siap Mewujudkan Proyek Konstruksi Anda?
          </h2>
          <p className="text-xl mb-8 text-emerald-50">
            Hubungi kami hari ini untuk konsultasi gratis dan penawaran terbaik untuk proyek Anda
          </p>
          <Button size="lg" className="bg-white text-emerald-700 hover:bg-gray-100">
            Mulai Konsultasi Gratis
          </Button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Hubungi <span className="text-emerald-600">Kami</span>
            </h2>
            <p className="text-xl text-gray-600">
              Tim kami siap membantu mewujudkan visi konstruksi Anda
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Informasi Kontak</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Building2 className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">CV RUMAH INOVASI SUSTAINABLE DEVELOPMENT</h4>
                    <p className="text-gray-600">Perusahaan Konstruksi Gedung Profesional</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Alamat</h4>
                    <p className="text-gray-600">
                      Jl. Dr. Sam Ratulangi No. 29, Kel. Pangkajene<br />
                      Kec. Maritengngae, Kab. Sidenreng Rappang<br />
                      Prov. Sulawesi Selatan
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Telepon</h4>
                    <p className="text-gray-600">0853-5387-6138</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Email</h4>
                    <p className="text-gray-600">info@rumahinovasi.co.id</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Card className="p-8">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-2xl">Kirim Pesan</CardTitle>
                  <CardDescription>
                    Isi form di bawah ini dan kami akan segera menghubungi Anda
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-0">
                  <form className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="Masukkan nama Anda"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="email@example.com"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subjek
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="Subjek pesan"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Pesan
                      </label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="Tuliskan pesan Anda di sini..."
                      />
                    </div>
                    
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                      Kirim Pesan
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center mb-4">
                <img src="/logo.png" alt="CV RUMAH INOVASI SUSTAINABLE DEVELOPMENT Logo" className="h-10 w-10 mr-3" />
                <div>
                  <h3 className="text-xl font-bold">CV RUMAH INOVASI</h3>
                  <p className="text-sm text-emerald-400">SUSTAINABLE DEVELOPMENT</p>
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                Perusahaan konstruksi terpercaya yang berkomitmen pada pembangunan berkelanjutan 
                dan inovatif di Sulawesi Selatan.
              </p>
              <div className="flex space-x-4">
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                  <Phone className="h-4 w-4 mr-2" />
                  0853-5387-6138
                </Button>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-emerald-400">Konstruksi Gedung</a></li>
                <li><a href="#" className="hover:text-emerald-400">Renovasi & Restorasi</a></li>
                <li><a href="#" className="hover:text-emerald-400">Konsultasi Konstruksi</a></li>
                <li><a href="#" className="hover:text-emerald-400">Manajemen Proyek</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-emerald-400">Tentang Kami</a></li>
                <li><a href="/privacy" className="hover:text-emerald-400">Kebijakan Privasi</a></li>
                <li><a href="/terms" className="hover:text-emerald-400">Syarat & Ketentuan</a></li>
                <li><a href="#" className="hover:text-emerald-400">Karir</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 CV RUMAH INOVASI SUSTAINABLE DEVELOPMENT. Hak Cipta Dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}