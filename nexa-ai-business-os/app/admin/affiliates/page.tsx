import Link from "next/link";

export default function AdminAffiliatesPage() {
  return <main className="portal-page">
    <header className="portal-nav"><Link href="/" className="brand"><span className="brand-mark">N</span><span>NEXA<span className="brand-dot">.</span></span></Link><div><span className="portal-label">ADMIN CONSOLE</span><Link className="portal-nav-link" href="/member">Member preview</Link></div></header>
    <section className="portal-wrap">
      <div className="portal-eyebrow">PROGRAM OPERATIONS</div><h1>Affiliate <em>Management</em></h1>
      <p className="portal-lead">Area rancangan admin untuk memeriksa referral, menetapkan aturan program, dan mengelola persetujuan komisi.</p>
      <div className="portal-stats"><article><span>Affiliate aktif</span><strong>—</strong><small>Belum terhubung database</small></article><article><span>Referral valid</span><strong>—</strong><small>Belum tersedia</small></article><article><span>Menunggu review</span><strong>—</strong><small>Belum tersedia</small></article><article><span>Komisi dibayar</span><strong>—</strong><small>Belum tersedia</small></article></div>
      <div className="member-bottom-grid">
        <article className="portal-panel"><span className="portal-eyebrow">PROGRAM SETTINGS</span><h3>Pengaturan affiliate</h3><p>Admin nantinya dapat menetapkan tingkat komisi, durasi atribusi referral, minimum pencairan, mata uang, dan jadwal payout.</p><span className="config-chip">Belum dikonfigurasi</span></article>
        <article className="portal-panel"><span className="portal-eyebrow">APPROVAL CONTROL</span><h3>Persetujuan komisi</h3><p>Setiap komisi diperiksa berdasarkan transaksi lunas, periode refund, fraud check, dan data penerima sebelum disetujui.</p><span className="config-chip">Approval wajib</span></article>
      </div>
      <div className="portal-panel commission-panel"><span className="portal-eyebrow">PENDING COMMISSIONS</span><h3>Antrean verifikasi</h3><div className="commission-empty"><span>✓</span><p>Belum ada komisi untuk ditinjau.</p><small>Data akan muncul setelah backend affiliate terhubung.</small></div></div>
      <div className="portal-notice">Keamanan: halaman admin ini belum dilindungi autentikasi/role-based access. Jangan gunakan untuk mengelola data produksi sebelum kontrol akses server-side diterapkan.</div>
    </section>
  </main>;
}
