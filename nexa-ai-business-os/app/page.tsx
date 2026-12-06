import Link from "next/link";

const wa = "https://wa.me/6285804072870?text=" + encodeURIComponent("Halo NEXA, saya ingin konsultasi dan informasi pemesanan platform NEXA.");

const features = [
  { n: "01", icon: "✳", title: "AI App Builder", desc: "Ubah ide menjadi rancangan aplikasi, alur fitur, struktur database, dan spesifikasi teknis yang siap dikembangkan." },
  { n: "02", icon: "⌕", title: "Product Intelligence", desc: "Riset peluang produk, tren, kompetitor, harga, target pasar, serta potensi risiko sebelum Anda mengambil keputusan." },
  { n: "03", icon: "◈", title: "AI Workforce", desc: "Delegasikan pekerjaan kepada AI specialist untuk riset, desain, pengembangan, konten, SEO, dan strategi bisnis." },
  { n: "04", icon: "↗", title: "Global Growth", desc: "Siapkan strategi pemasaran organik, materi iklan, landing page, email, dan kampanye lintas kanal." },
];

const plans = [
  { name: "Free Demo", tag: "Mulai eksplorasi", desc: "Kenali cara kerja NEXA sebelum memilih paket.", items: ["Akses demo terbatas", "Contoh AI App Builder", "Contoh Product Research", "Tanpa publikasi otomatis"], cta: "Coba demo" },
  { name: "Starter", tag: "Untuk memulai", desc: "Bangun fondasi bisnis digital dengan AI.", items: ["Workspace pribadi", "AI tools sesuai kuota", "Riset produk dasar", "Draft strategi pemasaran"], cta: "Konsultasi Starter" },
  { name: "Pro", tag: "Untuk bertumbuh", desc: "Lebih banyak kapasitas untuk tim dan proyek.", items: ["Fitur Starter", "Kuota AI lebih besar", "AI Workforce lanjutan", "Workflow dan approval"], cta: "Konsultasi Pro", featured: true },
  { name: "Business", tag: "Untuk operasional bisnis", desc: "Kelola beberapa proyek dan proses bisnis.", items: ["Fitur Pro", "Workspace bisnis", "Kontrol anggota dan akses", "Dukungan implementasi"], cta: "Konsultasi Business" },
];

export default function Home() {
  return (
    <main>
      <header className="nav-wrap">
        <nav className="nav container">
          <Link href="/" className="brand"><span className="brand-mark">N</span><span>NEXA<span className="brand-dot">.</span></span></Link>
          <div className="nav-links">
            <a href="#platform">Platform</a><a href="#cara-kerja">Cara kerja</a><a href="#payment">Pembayaran</a><a href="#harga">Paket</a><Link href="/member">Member Area</Link><Link href="/member/affiliate">Affiliate</Link>
          </div>
          <a className="nav-cta" href={wa} target="_blank" rel="noreferrer">Konsultasi WhatsApp <span>↗</span></a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-grid"></div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse"></span> AI BUSINESS OPERATING SYSTEM</div>
            <h1>Bangun bisnis.<br/><em>Kembangkan tanpa batas.</em></h1>
            <p className="hero-lead">Satu platform AI untuk membangun aplikasi, menemukan peluang produk, mengelola AI employees, dan menyiapkan pemasaran ke pasar Indonesia maupun dunia.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={wa} target="_blank" rel="noreferrer">Konsultasi & pemesanan <span>↗</span></a>
              <Link className="btn btn-ghost" href="/app-builder">Lihat demo platform <span>→</span></Link>
            </div>
            <div className="hero-note"><span>✓</span> Kendali tetap di tangan Anda — aksi penting memerlukan persetujuan.</div>
          </div>
          <div className="hero-visual" aria-label="Ilustrasi dashboard NEXA">
            <div className="visual-glow"></div>
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
            <div className="core"><span>N</span><i>✳</i></div>
            <div className="float-card card-top"><small>AI WORKFORCE</small><b><span className="mini-dot"></span> 12 specialist roles</b><div className="bars"><i></i><i></i><i></i><i></i><i></i></div></div>
            <div className="float-card card-bottom"><small>GLOBAL PRODUCT SIGNAL</small><b>Opportunity detected</b><span className="signal-line">↗ <strong>Market research</strong></span></div>
            <div className="visual-caption">ONE INTELLIGENT WORKSPACE <span>•</span> GLOBAL AMBITION</div>
          </div>
        </div>
        <div className="container hero-bottom"><span>CREATE</span><i></i><span>RESEARCH</span><i></i><span>DELEGATE</span><i></i><span>GROW</span></div>
      </section>

      <section className="trust-strip"><div className="container trust-inner"><span>DIDESAIN UNTUK</span><b>SOLO FOUNDERS</b><b>CREATORS</b><b>STARTUPS</b><b>DIGITAL BUSINESSES</b><b>GLOBAL SELLERS</b></div></section>

      <section className="section container" id="platform">
        <div className="section-head"><div><div className="eyebrow">THE NEXA ECOSYSTEM</div><h2>Semua mesin bisnis<br/><em>dalam satu tempat.</em></h2></div><p>Kurangi pekerjaan yang terpisah-pisah. Hubungkan ide, riset, eksekusi, dan pertumbuhan dalam satu alur kerja yang terukur.</p></div>
        <div className="feature-grid">{features.map(f => <article className="feature-card" key={f.n}><div className="feature-top"><span>{f.n}</span><b>{f.icon}</b></div><h3>{f.title}</h3><p>{f.desc}</p><a href={wa} target="_blank" rel="noreferrer">Pelajari lebih lanjut <span>↗</span></a></article>)}</div>
      </section>

      <section className="dark-band" id="cara-kerja"><div className="container process">
        <div><div className="eyebrow">FROM IDEA TO EXECUTION</div><h2>Dari ide menjadi<br/><em>aksi nyata.</em></h2><p>NEXA membantu menyiapkan pekerjaan. Anda meninjau, menyetujui, lalu menentukan kapan proses dijalankan.</p><a className="btn btn-primary" href={wa} target="_blank" rel="noreferrer">Diskusikan kebutuhan Anda ↗</a></div>
        <div className="steps">
          <div className="step"><span>01</span><div><b>Describe</b><p>Ceritakan ide aplikasi atau tujuan bisnis Anda.</p></div><i>✎</i></div>
          <div className="step"><span>02</span><div><b>Generate</b><p>AI menyiapkan rancangan, riset, dan rekomendasi.</p></div><i>✳</i></div>
          <div className="step"><span>03</span><div><b>Review & approve</b><p>Periksa hasil dan setujui tindakan penting.</p></div><i>✓</i></div>
          <div className="step"><span>04</span><div><b>Launch & grow</b><p>Lanjutkan pengembangan dan pemasaran sesuai kebutuhan.</p></div><i>↗</i></div>
        </div>
      </div></section>

      <section className="section container" id="payment">
        <div className="section-head"><div><div className="eyebrow">PAYMENTS WITHOUT BORDERS</div><h2>Pembayaran untuk<br/><em>Indonesia & dunia.</em></h2></div><p>Checkout dirancang agar pelanggan dapat melihat metode pembayaran yang tersedia di negara mereka. Metode aktif bergantung pada persetujuan merchant dan cakupan gateway.</p></div>
        <div className="payment-grid">
          <article className="payment-card"><div className="payment-icon">ID</div><div className="payment-title"><h3>Indonesia</h3><span className="status-pill">Jalur lokal</span></div><p>Metode Rupiah untuk pelanggan di Indonesia.</p><div className="method-list"><span>QRIS</span><span>Virtual Account</span><span>Transfer bank</span><span>E-wallet</span><span>Kartu</span><span>Retail payment</span></div><small>Contoh gateway: Midtrans / Xendit, sesuai kelayakan merchant.</small></article>
          <article className="payment-card payment-global"><div className="payment-icon">◎</div><div className="payment-title"><h3>International</h3><span className="status-pill">Global-ready design</span></div><p>Metode internasional dan pembayaran lokal lintas negara.</p><div className="method-list"><span>Visa & Mastercard</span><span>PayPal</span><span>Apple Pay</span><span>Google Pay</span><span>Bank transfer</span><span>Local methods</span></div><small>Contoh penyedia: Paddle atau gateway lain yang menyetujui bisnis.</small></article>
          <article className="payment-card payment-crypto"><div className="payment-icon">₿</div><div className="payment-title"><h3>Crypto</h3><span className="status-pill">Eligible markets only</span></div><p>Pilihan aset digital hanya di negara dan skema transaksi yang diizinkan.</p><div className="method-list"><span>Bitcoin</span><span>Ethereum</span><span>USDT / USDC</span><span>Other supported assets</span></div><small>Crypto tidak ditampilkan sebagai alat pembayaran domestik di Indonesia.</small></article>
        </div>
        <div className="payment-foot"><span>↗</span> Langganan diperpanjang secara manual melalui invoice baru. Aktivasi dilakukan setelah pembayaran terverifikasi.</div>
      </section>

      <section className="pricing-section" id="harga"><div className="container">
        <div className="section-head"><div><div className="eyebrow">SIMPLE & SCALABLE</div><h2>Pilih ruang untuk<br/><em>bertumbuh.</em></h2></div><p>Mulai dari demo, lalu pilih kapasitas yang sesuai. Harga, kuota AI, dan ketersediaan fitur dikonfirmasi saat pemesanan.</p></div>
        <div className="pricing-grid">{plans.map(p => <article className={"price-card" + (p.featured ? " featured" : "")} key={p.name}>{p.featured && <div className="popular">RECOMMENDED</div>}<div className="plan-tag">{p.tag}</div><h3>{p.name}</h3><p>{p.desc}</p><div className="price-contact">Hubungi kami <small>untuk penawaran paket</small></div><ul>{p.items.map(i => <li key={i}><span>✓</span>{i}</li>)}</ul><a className={p.featured ? "btn btn-primary" : "btn btn-outline"} href={wa} target="_blank" rel="noreferrer">{p.cta} ↗</a></article>)}</div>
      </div></section>

      <section className="cta-section"><div className="container cta-inner"><div className="eyebrow">LET'S BUILD WHAT'S NEXT</div><h2>Ide besar Anda<br/><em>dimulai dari sini.</em></h2><p>Konsultasikan kebutuhan, demo, paket, dan rencana implementasi NEXA melalui WhatsApp.</p><a className="btn btn-primary btn-large" href={wa} target="_blank" rel="noreferrer">Chat NEXA via WhatsApp <span>↗</span></a><div className="wa-number">0858 0407 2870</div></div></section>

      <footer className="footer"><div className="container footer-inner"><Link href="/" className="brand"><span className="brand-mark">N</span><span>NEXA<span className="brand-dot">.</span></span></Link><p>AI Business Operating System</p><div><a href="#platform">Platform</a><a href="#payment">Pembayaran</a><Link href="/member">Member Area</Link><Link href="/member/affiliate">Affiliate</Link><a href={wa} target="_blank" rel="noreferrer">WhatsApp</a></div><small>© 2026 NEXA. All rights reserved. AI recommendations require human review.</small></div></footer>
      <a className="floating-wa" href={wa} target="_blank" rel="noreferrer" aria-label="Konsultasi NEXA melalui WhatsApp"><span>◉</span> WhatsApp</a>
    </main>
  );
}
