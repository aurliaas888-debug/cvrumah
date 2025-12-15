'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, ArrowLeft, Shield, Eye, Database, Users, Lock } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPolicy() {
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
            
            <div className="flex items-center">
              <Link href="/">
                <Button variant="ghost" className="flex items-center space-x-2">
                  <ArrowLeft className="h-4 w-4" />
                  <span>Kembali ke Beranda</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Kebijakan Privasi
          </h1>
          <p className="text-xl text-gray-600">
            Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>

        <div className="space-y-8">
          {/* Introduction */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-6 w-6 text-emerald-600" />
                <span>Pendahuluan</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Selamat datang di Kebijakan Privasi <strong>CV RUMAH INOVASI SUSTAINABLE DEVELOPMENT</strong>. 
                Kami sangat menghargai privasi Anda dan berkomitmen untuk melindungi data pribadi yang Anda 
                berikan kepada kami. Dokumen ini menjelaskan bagaimana kami mengumpulkan, menggunakan, 
                melindungi, dan membagikan informasi Anda saat menggunakan layanan kami.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Dengan menggunakan layanan kami, Anda menyetujui praktik-praktik yang dijelaskan dalam 
                Kebijakan Privasi ini. Jika Anda tidak setuju dengan praktik ini, jangan gunakan layanan kami.
              </p>
            </CardContent>
          </Card>

          {/* Information Collection */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Database className="h-6 w-6 text-emerald-600" />
                <span>Informasi yang Kami Kumpulkan</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">Informasi Pribadi</h3>
                <p className="text-gray-700 mb-3">
                  Kami dapat mengumpulkan informasi pribadi berikut:
                </p>
                <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                  <li>Nama lengkap dan informasi identitas</li>
                  <li>Alamat email dan nomor telepon</li>
                  <li>Alamat fisik dan informasi lokasi</li>
                  <li>Informasi perusahaan atau organisasi</li>
                  <li>Informasi pembayaran dan faktur</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">Informasi Teknis</h3>
                <p className="text-gray-700 mb-3">
                  Kami juga mengumpulkan informasi teknis secara otomatis:
                </p>
                <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                  <li>Alamat IP dan informasi perangkat</li>
                  <li>Jenis browser dan sistem operasi</li>
                  <li>Informasi penggunaan website</li>
                  <li>Cookie dan data pelacakan</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Information Usage */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="h-6 w-6 text-emerald-600" />
                <span>Penggunaan Informasi</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Kami menggunakan informasi yang kami kumpulkan untuk:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li><strong>Layanan Konstruksi:</strong> Menyediakan layanan konsultasi dan konstruksi yang Anda minta</li>
                <li><strong>Komunikasi:</strong> Menghubungi Anda mengenai proyek, penawaran, dan pembaruan layanan</li>
                <li><strong>Penyempurnaan Layanan:</strong> Menganalisis penggunaan untuk meningkatkan kualitas layanan kami</li>
                <li><strong>Keamanan:</strong> Melindungi keamanan dan integritas sistem kami</li>
                <li><strong>Kepatuhan Hukum:</strong> Mematuhi kewajiban hukum dan peraturan yang berlaku</li>
                <li><strong>Marketing:</strong> Mengirimkan informasi tentang layanan dan promosi kami (dengan persetujuan Anda)</li>
              </ul>
            </CardContent>
          </Card>

          {/* Data Sharing */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-6 w-6 text-emerald-600" />
                <span>Pembagian Informasi</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Kami tidak menjual, memperdagangkan, atau menyewakan informasi pribadi Anda kepada pihak ketiga. 
                Kami hanya membagikan informasi Anda dalam keadaan berikut:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li><strong>Partner Layanan:</strong> Dengan kontraktor, supplier, dan partner terpercaya untuk melaksanakan proyek</li>
                <li><strong>Penyedia Layanan:</strong> Dengan penyedia layanan pihak ketiga yang membantu operasional kami</li>
                <li><strong>Kewajiban Hukum:</strong> Ketika diwajibkan oleh hukum atau untuk melindungi hak-hak kami</li>
                <li><strong>Transfer Bisnis:</strong> Dalam kasus merger, akuisisi, atau penjualan aset perusahaan</li>
              </ul>
            </CardContent>
          </Card>

          {/* Data Security */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Lock className="h-6 w-6 text-emerald-600" />
                <span>Keamanan Data</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                <strong>CV RUMAH INOVASI SUSTAINABLE DEVELOPMENT</strong> berkomitmen untuk melindungi 
                keamanan informasi pribadi Anda. Kami menerapkan langkah-langkah keamanan yang wajar termasuk:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Enkripsi data transmisi dan penyimpanan</li>
                <li>Akses terbatas ke informasi pribadi</li>
                <li>System monitoring dan audit keamanan reguler</li>
                <li>Pelatihan staf tentang privasi data</li>
                <li>Kebijakan retensi data yang terstruktur</li>
              </ul>
              <p className="text-gray-700">
                Namun, harap diingat bahwa tidak ada metode transmisi internet atau penyimpanan elektronik 
                yang 100% aman.
              </p>
            </CardContent>
          </Card>

          {/* Your Rights */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-6 w-6 text-emerald-600" />
                <span>Hak Anda</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Anda memiliki hak terhadap informasi pribadi Anda, termasuk:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li><strong>Akses:</strong> Meminta salinan informasi pribadi yang kami simpan tentang Anda</li>
                <li><strong>Koreksi:</strong> Memperbaiki informasi yang tidak akurat atau tidak lengkap</li>
                <li><strong>Penghapusan:</strong> Meminta penghapusan informasi pribadi Anda (dengan batasan tertentu)</li>
                <li><strong>Pembatasan:</strong> Membatasi pemrosesan informasi pribadi Anda</li>
                <li><strong>Portabilitas:</strong> Menerima informasi dalam format terstruktur dan dapat digunakan</li>
                <li><strong>Penolakan:</strong> Menolak pemrosesan informasi pribadi Anda</li>
              </ul>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="shadow-lg bg-emerald-50 border-emerald-200">
            <CardHeader>
              <CardTitle className="text-emerald-800">Hubungi Kami</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini atau ingin menggunakan hak Anda, 
                silakan hubungi kami:
              </p>
              <div className="space-y-2 text-gray-700">
                <p><strong>CV RUMAH INOVASI SUSTAINABLE DEVELOPMENT</strong></p>
                <p>Jl. Dr. Sam Ratulangi No. 29, Kel. Pangkajene</p>
                <p>Kec. Maritengngae, Kab. Sidenreng Rappang</p>
                <p>Prov. Sulawesi Selatan</p>
                <p>Email: privacy@rumahinovasi.co.id</p>
                <p>Telepon: 0853-5387-6138</p>
              </div>
            </CardContent>
          </Card>

          {/* Changes to Policy */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Perubahan Kebijakan</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">
                Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu untuk mencerminkan 
                perubahan dalam praktik kami atau karena alasan operasional, hukum, atau peraturan. 
                Perubahan akan diberitahukan melalui website atau email Anda.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <img src="/logo.png" alt="CV RUMAH INOVASI SUSTAINABLE DEVELOPMENT Logo" className="h-10 w-10 mr-3" />
            <div>
              <h3 className="text-xl font-bold">CV RUMAH INOVASI</h3>
              <p className="text-sm text-emerald-400">SUSTAINABLE DEVELOPMENT</p>
            </div>
          </div>
          <p className="text-gray-400">
            &copy; 2024 CV RUMAH INOVASI SUSTAINABLE DEVELOPMENT. Hak Cipta Dilindungi.
          </p>
        </div>
      </footer>
    </div>
  );
}