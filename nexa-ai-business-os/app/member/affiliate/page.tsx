import Link from "next/link";

export default function AffiliatePage() {
  return <main className="portal-page">
    <header className="portal-nav"><Link href="/" className="brand"><span className="brand-mark">N</span><span>NEXA<span className="brand-dot">.</span></span></Link><div><span className="portal-label">AFFILIATE CENTER</span><Link className="portal-nav-link" href="/member">Member dashboard</Link></div></header>
    <section className="portal-wrap">
      <div className="portal-eyebrow">NEXA PARTNER NETWORK</div><h1>Affiliate <em>Program</em></h1>
      <p className="portal-lead">Bagikan NEXA kepada jaringan Anda. Pantau referral, pendaftaran, dan komisi dari satu dashboard.</p>
      <div className="affiliate-hero"><div><span className="muted-label">YOUR REFERRAL LINK · DEMO PREVIEW</span><div className="referral-link">https://nexa.example/ref/DEMO-CODE</div><p>Contoh tautan. Kode referral unik akan dibuat setelah akun member dan sistem tracking aktif.</p></div><span className="affiliate-symbol">↗</span></div>
      <div className="portal-stats affiliate-stats">
        <article><span>Total klik</span><strong>—</strong><small>Tracking belum diaktifkan</small></article>
        <article><span>Referral terdaftar</span><strong>—</strong><small>Menunggu integrasi akun</small></article>
        <article><span>Komisi tertunda</span><strong>—</strong><small>Menunggu transaksi valid</small></article>
        <article><span>Komisi disetujui</span><strong>—</strong><small>Menunggu verifikasi admin</small></article>
      </div>
      <div className="member-bottom-grid">
        <article className="portal-panel"><span className="portal-eyebrow">HOW IT WORKS</span><h3>Cara mendapatkan komisi</h3><ol className="affiliate-steps"><li>Bagikan tautan referral pribadi.</li><li>Calon pelanggan mendaftar melalui tautan tersebut.</li><li>Pelanggan membeli paket dan pembayaran terverifikasi.</li><li>Komisi masuk status pending untuk pemeriksaan.</li><li>Admin menyetujui dan memproses pembayaran komisi.</li></ol></article>
        <article className="portal-panel"><span className="portal-eyebrow">PROGRAM RULES</span><h3>Ketentuan program</h3><ul className="affiliate-rules"><li>Komisi hanya dihitung dari transaksi yang valid dan lunas.</li><li>Refund, chargeback, transaksi sendiri, dan aktivitas fraud tidak memenuhi syarat.</li><li>Persentase komisi, masa atribusi referral, minimum payout, dan jadwal pembayaran ditentukan admin.</li><li>Affiliate wajib mengikuti aturan iklan, privasi, dan hukum negara masing-masing.</li></ul></article>
      </div>
      <div className="portal-panel commission-panel"><span className="portal-eyebrow">COMMISSION HISTORY</span><h3>Riwayat komisi</h3><div className="commission-empty"><span>◷</span><p>Belum ada data komisi.</p><small>Riwayat akan muncul setelah referral tracking dan payment verification aktif.</small></div></div>
      <div className="portal-notice">Affiliate dashboard ini masih berupa UI preview. Belum ada tautan referral yang dapat dilacak atau komisi yang dapat dicairkan. Semua komisi harus dihitung dari pembayaran terverifikasi dan disetujui admin.</div>
      <Link className="portal-back" href="/member">← Kembali ke Member Area</Link>
    </section>
  </main>;
}
