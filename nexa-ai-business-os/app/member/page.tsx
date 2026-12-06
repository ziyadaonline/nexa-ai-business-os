import Link from "next/link";

const modules = [
  { href: "/app-builder", icon: "✳", name: "AI App Builder", desc: "Rancang aplikasi dan siapkan spesifikasi proyek." },
  { href: "/research", icon: "⌕", name: "Product Research", desc: "Temukan dan evaluasi peluang produk." },
  { href: "/workforce", icon: "◈", name: "AI Workforce", desc: "Delegasikan pekerjaan ke AI specialist." },
  { href: "/campaigns", icon: "↗", name: "Global Campaigns", desc: "Siapkan materi dan strategi pemasaran." },
  { href: "/approvals", icon: "✓", name: "Approval Center", desc: "Tinjau pekerjaan sebelum tindakan dijalankan." },
];

export default function MemberPage() {
  return <main className="portal-page">
    <header className="portal-nav"><Link href="/" className="brand"><span className="brand-mark">N</span><span>NEXA<span className="brand-dot">.</span></span></Link><div><span className="portal-label">MEMBER WORKSPACE</span><Link className="portal-nav-link" href="/member/affiliate">Affiliate program ↗</Link><Link className="portal-nav-link" href="/">Kembali ke website</Link></div></header>
    <section className="portal-wrap">
      <div className="portal-eyebrow">YOUR BUSINESS COMMAND CENTER</div>
      <h1>Member <em>Dashboard</em></h1>
      <p className="portal-lead">Satu ruang untuk mengelola proyek, menggunakan AI tools, memantau paket, dan mengembangkan bisnis Anda.</p>
      <div className="member-welcome"><div><span className="muted-label">SELAMAT DATANG DI NEXA</span><h2>Bangun sesuatu yang besar.</h2><p>Dashboard ini merupakan tampilan awal. Hubungkan autentikasi dan database sebelum digunakan untuk akun pelanggan sungguhan.</p></div><span className="member-avatar">N</span></div>
      <div className="portal-stats">
        <article><span>Paket aktif</span><strong>Demo</strong><small>Menunggu aktivasi paket</small></article>
        <article><span>Proyek</span><strong>—</strong><small>Data akan tampil setelah login terhubung</small></article>
        <article><span>AI credits</span><strong>—</strong><small>Kuota mengikuti paket</small></article>
        <article><span>Approval</span><strong>—</strong><small>Tindakan penting perlu persetujuan</small></article>
      </div>
      <div className="portal-section-head"><div><span className="portal-eyebrow">YOUR TOOLS</span><h2>Workspace tools</h2></div><Link href="/member/affiliate">Kelola referral ↗</Link></div>
      <div className="member-tools">{modules.map(m=><Link href={m.href} className="member-tool" key={m.href}><span className="tool-icon">{m.icon}</span><div><h3>{m.name}</h3><p>{m.desc}</p></div><b>→</b></Link>)}</div>
      <div className="member-bottom-grid">
        <article className="portal-panel"><span className="portal-eyebrow">SUBSCRIPTION</span><h3>Paket & billing</h3><p>Lihat detail paket, invoice, pembayaran, dan status perpanjangan setelah sistem billing diaktifkan.</p><Link className="portal-button" href="/#harga">Lihat pilihan paket ↗</Link></article>
        <article className="portal-panel affiliate-highlight"><span className="portal-eyebrow">GROW WITH NEXA</span><h3>Rekomendasikan NEXA</h3><p>Ajak kreator dan pemilik bisnis bergabung melalui tautan referral Anda. Komisi mengikuti ketentuan program.</p><Link className="portal-button" href="/member/affiliate">Buka affiliate dashboard ↗</Link></article>
      </div>
      <div className="portal-notice">Catatan: halaman ini adalah UI awal. Login, data privat, paket, kuota, transaksi, referral tracking, dan pencairan komisi belum aktif sampai backend, database, autentikasi, dan payment provider dikonfigurasi.</div>
    </section>
  </main>;
}
