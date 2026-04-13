import Image from "next/image";

export default function Home() {
  const services = [
    {
      title: "Strategi dan Pengembangan",
      description:
        "Membantu bisnis menata arah pertumbuhan melalui perencanaan, positioning, dan prioritas kerja yang jelas.",
    },
    {
      title: "Operasional dan Koordinasi",
      description:
        "Menjaga setiap proses berjalan efisien lewat ritme kerja, pembagian tugas, dan eksekusi yang terukur.",
    },
    {
      title: "Brand dan Komunikasi",
      description:
        "Membangun identitas yang konsisten agar pesan bisnis tampil profesional di hadapan klien dan partner.",
    },
  ];

  const values = [
    "Profesionalisme yang terlihat dari detail kerja dan hasil akhir.",
    "Kolaborasi sehat yang membuat tim bergerak dalam arah yang sama.",
    "Integritas dalam komunikasi, proses, dan pengambilan keputusan.",
    "Pengembangan berkelanjutan agar bisnis tetap relevan dan bertumbuh.",
  ];

  const organization = [
    {
      name: "Nadia Pramesti",
      role: "Founder / Direktur Utama",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
      description:
        "Menentukan arah bisnis, membangun relasi strategis, dan menjaga kualitas keputusan utama perusahaan.",
    },
    {
      name: "Arif Mahendra",
      role: "Manajer Operasional",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
      description:
        "Menghubungkan strategi dengan pelaksanaan harian agar seluruh tim bekerja dengan ritme yang terkoordinasi.",
    },
    {
      name: "Raka Aditya",
      role: "Business Development",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
      description:
        "Membuka peluang kerja sama, memperluas jaringan, dan menumbuhkan hubungan jangka panjang dengan partner.",
    },
    {
      name: "Dewi Larasati",
      role: "Marketing & Communication",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=900&q=80",
      description:
        "Mengelola narasi brand, kampanye komunikasi, dan kanal promosi yang memperkuat kepercayaan pasar.",
    },
    {
      name: "Kevin Pratama",
      role: "Creative & Content",
      image:
        "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=900&q=80",
      description:
        "Menerjemahkan identitas Luma ke dalam visual, presentasi, dokumentasi, dan materi komunikasi bisnis.",
    },
    {
      name: "Salma Azzahra",
      role: "Finance & Administration",
      image:
        "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=900&q=80",
      description:
        "Menjaga ketertiban anggaran, administrasi, pelaporan, dan dokumentasi pendukung operasional.",
    },
  ];

  const founder = organization[0];
  const leadership = organization.slice(1);

  const gallery = [
    {
      src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
      alt: "Tim bisnis berdiskusi di ruang kerja modern",
    },
    {
      src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
      alt: "Kolaborasi tim di ruang rapat dengan laptop",
    },
    {
      src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80",
      alt: "Sesi meeting organisasi dengan suasana profesional",
    },
  ];

  const stats = [
    { label: "Fokus kerja", value: "Strategis" },
    { label: "Pendekatan", value: "Kolaboratif" },
    { label: "Organisasi", value: "Terstruktur" },
  ];

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4 px-3 py-3 text-[15px] md:gap-6 md:px-6 md:py-6">
      <section className="section-shell overflow-hidden rounded-[1.75rem] md:rounded-[2rem]">
        <div className="grid gap-8 px-4 py-4 sm:px-6 sm:py-6 md:grid-cols-[1.15fr_0.85fr] md:gap-10 md:px-10 md:py-10">
          <div className="flex flex-col gap-8">
            <header className="flex flex-col gap-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="serif-display text-3xl font-semibold text-[var(--brand)]">
                    Luma
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    Profil bisnis dan organisasi modern
                  </p>
                </div>
                <nav className="hidden gap-5 text-sm text-[var(--muted)] md:flex">
                  <a href="#tentang">Tentang</a>
                  <a href="#layanan">Layanan</a>
                  <a href="#organisasi">Organisasi</a>
                  <a href="#kontak">Kontak</a>
                </nav>
                <details className="nav-details relative md:hidden">
                  <summary className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-white/80 text-[var(--brand)]">
                    <span className="sr-only">Buka menu</span>
                    <span className="flex flex-col gap-1.5">
                      <span className="block h-0.5 w-5 rounded-full bg-current" />
                      <span className="block h-0.5 w-5 rounded-full bg-current" />
                      <span className="block h-0.5 w-5 rounded-full bg-current" />
                    </span>
                  </summary>
                  <div className="absolute right-0 top-14 z-20 min-w-44 rounded-[1.25rem] border border-[var(--line)] bg-[var(--surface)] p-2 shadow-[0_18px_45px_rgba(42,45,37,0.12)]">
                    <a
                      href="#tentang"
                      className="block rounded-xl px-4 py-3 text-sm text-[var(--muted)] hover:bg-white"
                    >
                      Tentang
                    </a>
                    <a
                      href="#layanan"
                      className="block rounded-xl px-4 py-3 text-sm text-[var(--muted)] hover:bg-white"
                    >
                      Layanan
                    </a>
                    <a
                      href="#organisasi"
                      className="block rounded-xl px-4 py-3 text-sm text-[var(--muted)] hover:bg-white"
                    >
                      Organisasi
                    </a>
                    <a
                      href="#kontak"
                      className="block rounded-xl px-4 py-3 text-sm text-[var(--muted)] hover:bg-white"
                    >
                      Kontak
                    </a>
                  </div>
                </details>
              </div>
              <div className="max-w-3xl">
                <p className="eyebrow mb-4 text-xs font-semibold">Mitra Bisnis</p>
                <h1 className="serif-display text-4xl leading-tight font-semibold text-balance sm:text-5xl md:text-7xl">
                  Luma tumbuh dengan organisasi yang rapi, arah yang jelas, dan
                  layanan yang terasa profesional.
                </h1>
                <p className="mt-5 max-w-2xl text-[15px] leading-7 text-[var(--muted)] md:text-lg md:leading-8">
                  Kami membantu menghadirkan langkah bisnis yang lebih tertata
                  melalui strategi, koordinasi operasional, komunikasi brand,
                  dan budaya kerja yang berfokus pada kualitas hasil.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#kontak"
                  className="rounded-full bg-[var(--brand)] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[var(--brand-soft)]"
                >
                  Konsultasi Sekarang
                </a>
                <a
                  href="#organisasi"
                  className="rounded-full border border-[var(--line)] px-6 py-3 text-center text-sm font-semibold text-[var(--foreground)] transition hover:bg-white/60"
                >
                  Lihat Struktur Tim
                </a>
              </div>
            </header>

            <div className="grid gap-4 sm:grid-cols-3">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.5rem] border border-[var(--line)] bg-white/70 px-5 py-4"
                >
                  <p className="text-sm text-[var(--muted)]">{item.label}</p>
                  <p className="mt-2 text-2xl font-semibold text-[var(--brand)]">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

            <div className="grid gap-4">
              <div className="overflow-hidden rounded-[1.75rem] border border-[var(--line)] md:rounded-[2rem]">
                <Image
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80"
                  alt="Ruang kerja bisnis modern untuk Luma"
                  width={1400}
                  height={1000}
                  className="h-full min-h-[240px] w-full object-cover md:min-h-[280px]"
                  priority
                />
              </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--brand)] p-5 text-white">
                <p className="text-sm uppercase tracking-[0.18em] text-white/70">
                  Visi
                </p>
                <p className="mt-3 text-lg leading-8">
                  Menjadi bisnis yang dipercaya karena kualitas kerja, integritas
                  tim, dan dampak yang nyata.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface-strong)] p-5">
                <p className="text-sm uppercase tracking-[0.18em] text-[var(--brand)]">
                  Ritme
                </p>
                <p className="mt-3 text-lg leading-8 text-[var(--foreground)]">
                  Cepat mengambil keputusan, tetap teliti di proses, dan nyaman
                  diajak berkolaborasi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="tentang"
        className="section-shell rounded-[1.75rem] px-4 py-6 sm:px-6 sm:py-8 md:rounded-[2rem] md:px-10 md:py-10"
      >
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow text-xs font-semibold">Tentang Luma</p>
            <h2 className="serif-display mt-4 text-3xl font-semibold sm:text-4xl md:text-5xl">
              Fondasi bisnis yang kuat dimulai dari struktur kerja yang sehat.
            </h2>
          </div>
          <div className="space-y-5 text-[15px] leading-7 text-[var(--muted)] md:text-base md:leading-8">
            <p>
              Luma adalah profil bisnis yang dibangun untuk menghadirkan layanan
              profesional dengan fondasi organisasi yang kuat, tim yang terarah,
              dan semangat kolaborasi yang berkelanjutan.
            </p>
            <p>
              Kami percaya pertumbuhan yang sehat lahir dari kerja yang rapi,
              komunikasi yang jelas, dan komitmen tinggi terhadap kualitas.
              Karena itu, setiap divisi di Luma bergerak dengan fungsi yang
              saling terhubung, dari perencanaan hingga pelaksanaan.
            </p>
          </div>
        </div>
      </section>

      <section
        id="layanan"
        className="section-shell rounded-[1.75rem] px-4 py-6 sm:px-6 sm:py-8 md:rounded-[2rem] md:px-10 md:py-10"
      >
        <div className="flex max-w-3xl flex-col gap-4">
          <p className="eyebrow text-xs font-semibold">Apa yang Kami Kerjakan</p>
          <h2 className="serif-display text-3xl font-semibold sm:text-4xl md:text-5xl">
            Layanan yang membantu ide berubah menjadi langkah kerja nyata.
          </h2>
          <p className="text-[15px] leading-7 text-[var(--muted)] md:text-base md:leading-8">
            Luma berfokus pada layanan dan pengembangan bisnis yang
            mengutamakan kualitas eksekusi, komunikasi yang efektif, dan hasil
            yang terukur.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-[1.75rem] border border-[var(--line)] bg-white/70 p-6"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--brand-soft)]">
                Layanan
              </p>
              <h3 className="mt-4 text-2xl font-semibold">{service.title}</h3>
              <p className="mt-4 leading-8 text-[var(--muted)]">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:gap-6 md:grid-cols-[0.9fr_1.1fr]">
        <div className="section-shell rounded-[1.75rem] px-4 py-6 sm:px-6 sm:py-8 md:rounded-[2rem] md:px-8 md:py-10">
          <p className="eyebrow text-xs font-semibold">Nilai Perusahaan</p>
          <h2 className="serif-display mt-4 text-3xl font-semibold sm:text-4xl">
            Cara kami bekerja sama pentingnya dengan hasil yang kami capai.
          </h2>
          <div className="mt-8 space-y-4">
            {values.map((value) => (
              <div
                key={value}
                className="rounded-[1.25rem] border border-[var(--line)] bg-white/70 px-5 py-4 text-[var(--muted)]"
              >
                {value}
              </div>
            ))}
          </div>
        </div>

        <div
          id="organisasi"
          className="section-shell rounded-[1.75rem] px-4 py-6 sm:px-6 sm:py-8 md:rounded-[2rem] md:px-8 md:py-10"
        >
          <p className="eyebrow text-xs font-semibold">Struktur Organisasi</p>
          <h2 className="serif-display mt-4 text-3xl font-semibold sm:text-4xl">
            Organisasi yang mendukung keputusan cepat dan koordinasi yang rapi.
          </h2>
          <div className="mt-8 rounded-[1.5rem] border border-[var(--line)] bg-[var(--surface-strong)] px-3 py-4 sm:px-4 sm:py-6 md:rounded-[1.75rem] md:px-6">
            <p className="text-center text-sm font-semibold uppercase tracking-[0.16em] text-[var(--brand)]">
              Susunan Tim Inti Luma
            </p>

            <div className="mt-6 flex justify-center">
              <article className="w-full max-w-sm rounded-[1.5rem] border border-[var(--line)] bg-white/90 p-4 text-center shadow-[0_18px_45px_rgba(42,45,37,0.08)] sm:p-5 md:rounded-[1.75rem]">
                <Image
                  src={founder.image}
                  alt={founder.name}
                  width={320}
                  height={320}
                  className="mx-auto h-24 w-24 rounded-full object-cover sm:h-28 sm:w-28"
                />
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-soft)]">
                  Pimpinan Utama
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-[var(--brand)]">
                  {founder.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
                  {founder.role}
                </p>
                <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                  {founder.description}
                </p>
              </article>
            </div>

            <div className="mx-auto h-6 w-px bg-[var(--brand-soft)]/50 sm:h-8" />
            <div className="mx-auto hidden h-px w-[78%] bg-[var(--brand-soft)]/50 md:block" />

            <div className="mt-6 flex flex-wrap justify-center gap-3 sm:gap-4">
              {leadership.map((item) => (
                <article
                  key={item.role}
                  className="w-full rounded-[1.35rem] border border-[var(--line)] bg-white/85 p-4 text-center shadow-[0_18px_45px_rgba(42,45,37,0.06)] sm:w-[calc(50%-0.5rem)] sm:max-w-[20rem] sm:p-5 sm:rounded-[1.5rem] xl:w-[calc(33.333%-1rem)] xl:max-w-[18.5rem]"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={240}
                    height={240}
                    className="mx-auto h-20 w-20 rounded-full object-cover sm:h-24 sm:w-24"
                  />
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--brand-soft)]">
                    Divisi
                  </p>
                  <h3 className="mt-2 text-lg leading-6 font-semibold text-[var(--brand)] break-words">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[var(--foreground)] break-words">
                    {item.role}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-[1.5rem] border border-[var(--line)] bg-white/70 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--brand-soft)]">
              Alur Struktur
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              Founder memimpin arah utama perusahaan. Di bawahnya, Manajer
              Operasional menjaga ritme kerja internal, sementara Business
              Development, Marketing & Communication, Creative & Content, serta
              Finance & Administration menjalankan fungsi inti bisnis secara
              terhubung.
            </p>
          </div>
        </div>
      </section>

      <section className="section-shell rounded-[1.75rem] px-4 py-6 sm:px-6 sm:py-8 md:rounded-[2rem] md:px-10 md:py-10">
        <div className="flex max-w-3xl flex-col gap-4">
          <p className="eyebrow text-xs font-semibold">Galeri Aktivitas</p>
          <h2 className="serif-display text-3xl font-semibold sm:text-4xl md:text-5xl">
            Budaya kerja yang aktif, hangat, dan bertanggung jawab.
          </h2>
          <p className="text-[15px] leading-7 text-[var(--muted)] md:text-base md:leading-8">
            Foto-foto ini memperlihatkan nuansa kerja Luma: kolaboratif,
            profesional, dan selalu bergerak dengan arah yang jelas.
          </p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {gallery.map((item) => (
            <figure
              key={item.src}
              className="overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-white/70"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={900}
                height={720}
                className="h-72 w-full object-cover"
              />
              <figcaption className="px-5 py-4 text-sm leading-7 text-[var(--muted)]">
                {item.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section
        id="kontak"
        className="section-shell rounded-[1.75rem] px-4 py-6 sm:px-6 sm:py-8 md:rounded-[2rem] md:px-10 md:py-10"
      >
        <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-end">
          <div>
            <p className="eyebrow text-xs font-semibold">Mari Terhubung</p>
            <h2 className="serif-display mt-4 text-3xl font-semibold sm:text-4xl md:text-5xl">
              Luma siap membuka percakapan untuk kolaborasi yang tumbuh bersama.
            </h2>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-[var(--muted)] md:text-base md:leading-8">
              Kami terbuka untuk diskusi, peluang kerja sama, dan pengembangan
              bisnis yang sejalan dengan visi pertumbuhan bersama.
            </p>
          </div>
          <div className="rounded-[1.75rem] border border-[var(--line)] bg-[var(--brand)] p-6 text-white">
            <p className="text-sm uppercase tracking-[0.16em] text-white/70">
              Kontak
            </p>
            <p className="mt-4 text-2xl font-semibold">hello@luma.id</p>
            <p className="mt-2 text-white/80">+62 812 3456 7890</p>
            <p className="mt-6 text-sm leading-7 text-white/80">
              Jakarta, Indonesia
              <br />
              Senin - Jumat, 09.00 - 18.00
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
