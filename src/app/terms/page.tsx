'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, ArrowLeft, FileText, Shield, AlertTriangle, Clock, Users } from 'lucide-react';
import Link from 'next/link';

export default function TermsAndConditions() {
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
            Syarat dan Ketentuan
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
                <FileText className="h-6 w-6 text-emerald-600" />
                <span>Pendahuluan</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Selamat datang di <strong>CV RUMAH INOVASI SUSTAINABLE DEVELOPMENT</strong>. 
                Syarat dan Ketentuan ini mengatur penggunaan layanan konstruksi dan konsultasi yang 
                kami sediakan. Dengan menggunakan layanan kami, Anda setuju untuk terikat oleh 
                syarat dan ketentuan ini.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Jika Anda tidak setuju dengan bagian mana pun dari syarat dan ketentuan ini, 
                jangan gunakan layanan kami.
              </p>
            </CardContent>
          </Card>

          {/* Services */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Building2 className="h-6 w-6 text-emerald-600" />
                <span>Layanan Kami</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                <strong>CV RUMAH INOVASI SUSTAINABLE DEVELOPMENT</strong> menyediakan layanan:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li><strong>Konstruksi Gedung:</strong> Pembangunan gedung perkantoran, komersial, dan industri</li>
                <li><strong>Renovasi & Restorasi:</strong> Peningkatan dan restorasi bangunan existing</li>
                <li><strong>Konsultasi Konstruksi:</strong> Perencanaan dan manajemen proyek konstruksi</li>
                <li><strong>Desain Arsitektur:</strong> Desain bangunan yang berkelanjutan dan inovatif</li>
                <li><strong>Supervisi Proyek:</strong> Pengawasan mutu dan kemajuan proyek</li>
              </ul>
              <p className="text-gray-700">
                Kami berhak menolak atau menghentikan layanan kepada siapa pun dengan atau tanpa alasan kapan saja.
              </p>
            </CardContent>
          </Card>

          {/* Client Responsibilities */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-6 w-6 text-emerald-600" />
                <span>Tanggung Jawab Klien</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Sebagai klien, Anda setuju untuk:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Memberikan informasi yang akurat dan lengkap untuk keperluan proyek</li>
                <li>Menyediakan akses ke lokasi proyek sesuai kesepakatan</li>
                <li>Memperoleh izin dan perizinan yang diperlukan untuk konstruksi</li>
                <li>Melakukan pembayaran sesuai jadwal dan ketentuan yang disepakati</li>
                <li>Memberikan keputusan tepat waktu untuk material dan desain</li>
                <li>Memastikan lingkungan kerja yang aman bagi tim kami</li>
                <li>Melaporkan masalah atau kekhawatiran segera kepada kami</li>
              </ul>
            </CardContent>
          </Card>

          {/* Payment Terms */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-6 w-6 text-emerald-600" />
                <span>Syarat Pembayaran</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">Struktur Pembayaran</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li><strong>Uang Muka (DP):</strong> Minimal 30% dari total nilai kontrak</li>
                  <li><strong>Pembayaran Progresif:</strong> Sesuai tahapan penyelesaian proyek</li>
                  <li><strong>Pelunasan:</strong> 100% setelah proyek selesai dan serah terima</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">Metode Pembayaran</h3>
                <p className="text-gray-700 mb-3">
                  Kami menerima pembayaran melalui:
                </p>
                <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                  <li>Transfer Bank (BCA, Mandiri, BNI)</li>
                  <li>Cek atau Giro</li>
                  <li>Tunai (untuk jumlah tertentu)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">Keterlambatan Pembayaran</h3>
                <p className="text-gray-700">
                  Keterlambatan pembayaran akan dikenakan bunga sebesar 2% per bulan dari jumlah yang 
                  terhutang. Jika keterlambatan melebihi 30 hari, kami berhak menghentikan sementara 
                  pekerjaan proyek.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Project Timeline */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-6 w-6 text-emerald-600" />
                <span>Jadwal Proyek</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Mengenai jadwal proyek:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li><strong>Estimasi Waktu:</strong> Kami memberikan estimasi waktu penyelesaian yang realistis</li>
                <li><strong>Force Majeure:</strong> Keterlambatan karena cuaca buruk, bencana alam, atau 
                faktor di luar kendali kami tidak menjadi tanggung jawab kami</li>
                <li><strong>Perubahan Desain:</strong> Perubahan desain dari klien dapat mempengaruhi jadwal</li>
                <li><strong>Izin Perizinan:</strong> Keterlambatan perizinan dari pihak berwenang dapat 
                mempengaruhi timeline proyek</li>
                <li><strong>Ketersediaan Material:</strong> Kelangkaan material dapat menyebabkan penyesuaian jadwal</li>
              </ul>
            </CardContent>
          </Card>

          {/* Warranty and Liability */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-6 w-6 text-emerald-600" />
                <span>Garansi dan Tanggung Jawab</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">Garansi</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                  <li><strong>Struktural:</strong> Garansi 10 tahun untuk kerusakan struktural</li>
                  <li><strong>Kebocoran:</strong> Garansi 5 tahun untuk masalah kebocoran atap dan dinding</li>
                  <li><strong>Finishing:</strong> Garansi 1 tahun untuk cat dan finishing</li>
                  <li><strong>Instalasi:</strong> Garansi 2 tahun untuk instalasi listrik dan plumbing</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">Batasan Tanggung Jawab</h3>
                <p className="text-gray-700">
                  Tanggung jawab kami dibatasi hingga jumlah nilai kontrak. Kami tidak bertanggung 
                  jawab atas kerugian tidak langsung, konsekuensial, atau hukuman yang timbul dari 
                  penggunaan layanan kami.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Intellectual Property */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-6 w-6 text-emerald-600" />
                <span>Hak Kekayaan Intelektual</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Semua desain, gambar teknis, dan dokumen yang dibuat oleh <strong>CV RUMAH INOVASI 
                SUSTAINABLE DEVELOPMENT</strong> merupakan hak kekayaan intelektual kami. Klien 
                mendapatkan hak penggunaan untuk proyek tertentu setelah pembayaran penuh.
              </p>
              <p className="text-gray-700">
                Penggunaan desain atau dokumen untuk proyek lain tanpa izin tertulis dari kami 
                merupakan pelanggaran hak cipta.
              </p>
            </CardContent>
          </Card>

          {/* Dispute Resolution */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-6 w-6 text-emerald-600" />
                <span>Penyelesaian Sengketa</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Setiap sengketa yang timbul dari atau berhubungan dengan syarat dan ketentuan ini 
                akan diselesaikan melalui:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-gray-700 ml-4">
                <li><strong>Negosiasi:</strong> Upaya penyelesaian secara damiah antara kedua belah pihak</li>
                <li><strong>Mediasi:</strong> Melalui mediator profesional jika negosiasi gagal</li>
                <li><strong>Arbitrase:</strong> Melalui Badan Arbitrase Nasional Indonesia (BANI)</li>
                <li><strong>Pengadilan:</strong> Pengadilan Negeri Sidenreng Rappang sebagai yurisdiksi terakhir</li>
              </ol>
            </CardContent>
          </Card>

          {/* Termination */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-6 w-6 text-emerald-600" />
                <span>Terminasi Kontrak</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                Kontrak dapat dihentikan dalam kondisi berikut:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li><strong>Kesepakatan Bersama:</strong> Dengan persetujuan tertulis dari kedua belah pihak</li>
                <li><strong>Pelanggaran Kontrak:</strong> Jika salah satu pihak melanggar ketentuan material</li>
                <li><strong>Kebangkrutan:</strong> Jika salah satu pihak dinyatakan pailit</li>
                <li><strong>Force Majeure:</strong> Kondisi di luar kendali yang membuat kontrak tidak dapat dilaksanakan</li>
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
                Jika Anda memiliki pertanyaan tentang Syarat dan Ketentuan ini, silakan hubungi kami:
              </p>
              <div className="space-y-2 text-gray-700">
                <p><strong>CV RUMAH INOVASI SUSTAINABLE DEVELOPMENT</strong></p>
                <p>Jl. Dr. Sam Ratulangi No. 29, Kel. Pangkajene</p>
                <p>Kec. Maritengngae, Kab. Sidenreng Rappang</p>
                <p>Prov. Sulawesi Selatan</p>
                <p>Email: legal@rumahinovasi.co.id</p>
                <p>Telepon: 0853-5387-6138</p>
              </div>
            </CardContent>
          </Card>

          {/* Agreement */}
          <Card className="shadow-lg border-emerald-200 bg-emerald-50">
            <CardHeader>
              <CardTitle className="text-emerald-800">Persetujuan</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">
                Dengan menggunakan layanan <strong>CV RUMAH INOVASI SUSTAINABLE DEVELOPMENT</strong>, 
                Anda menyatakan bahwa Anda telah membaca, memahami, dan setuju untuk terikat oleh 
                Syarat dan Ketentuan ini.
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