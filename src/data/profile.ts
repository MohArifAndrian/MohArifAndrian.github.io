export const profile = {
  name: "Moh. Arif Andrian",
  firstName: "Moh. Arif",
  lastName: "Andrian",
  initials: "MAA",
  photo: "/pas-foto.webp",
  title: "Software Engineer | Backend Developer",
  location: "Bojonegoro, Jawa Timur",
  email: "moharifandrian@gmail.com",
  phone: "+6285733453969",
  phoneDisplay: "0857 3345 3969",
  github: "https://github.com/MohArifAndrian/",
  linkedin: "https://linkedin.com/in/moh-arif-andrian",
  blog: "https://moharifandrian.blogspot.com",
  cv: "/CV_Moh_Arif_Andrian_2026.pdf",
  cvEn: "/CV_Moh_Arif_Andrian_2026_EN.pdf",
  greeting: "Perkenalkan, saya Moh. Arif Andrian.",
  headline: [
    "Software Engineer",
    "Backend Developer",
    "System Integration • Cloud Infrastructure • IT Consultant",
  ],
  tagline: "Saya mengembangkan sistem yang mendukung aktivitas kerja sehari-hari.",
  bio: [
    "Saya merupakan software engineer dengan pengalaman lebih dari tujuh tahun dalam pengembangan backend, arsitektur sistem, API, basis data, CMS, e-commerce, dan CRM. Saya lulusan S1 Pendidikan Teknologi Informasi, Fakultas Ilmu Komputer, Universitas Brawijaya, dengan predikat cumlaude dan IPK 3,85.",
    "Dalam pekerjaan sehari-hari, saya merancang alur data, mengintegrasikan pembayaran dan layanan pihak ketiga, memelihara server, serta berkolaborasi dengan tim. Minat utama saya meliputi pengembangan backend, perancangan arsitektur sistem, dan penerapan AI pada proses bisnis.",
  ],
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Resume" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skill" },
  { id: "work", label: "Portfolio" },
  { id: "contact", label: "Contact" },
] as const;

export const aboutHighlights = [
  "System Architecture",
  "API Development",
  "Database Design",
  "Payment Integration",
  "Server Management",
  "CMS & WordPress",
  "AI Integration",
  "Sistem Informasi Geospasial",
  "Data Analytics",
  "Business Analyst & Quality Assurance",
] as const;

export const services = [
  {
    no: "01",
    title: "Backend Development",
    description:
      "Merancang arsitektur backend dan REST API, menata skema basis data, serta mengintegrasikan pembayaran dan layanan pihak ketiga agar sistem tetap stabil.",
    stack: [
      "PHP",
      "Java",
      "Node.js",
      "C#",
      "REST API",
      "MySQL",
      "PostgreSQL",
      "Oracle",
      "Redis",
    ],
  },
  {
    no: "02",
    title: "CMS & E-commerce",
    description:
      "Mengembangkan CMS, WordPress, CRM, dan platform e-commerce sesuai kebutuhan organisasi.",
    stack: [
      "WordPress",
      "PHP",
      "Next.js",
      "React.js",
      "CRM",
      "Stripe",
      "Square",
      "GMO",
      "MySQL",
    ],
  },
  {
    no: "03",
    title: "AI & Integrasi Sistem",
    description:
      "Mengintegrasikan OCR, otomasi, layanan AWS, payment gateway, dan AI ke dalam proses yang telah berjalan.",
    stack: [
      "OpenAI",
      "Gemini",
      "OCR",
      "AWS",
      "AWS Lambda",
      "REST API",
      "Node.js",
      "Stripe",
    ],
  },
  {
    no: "04",
    title: "Server Management & DevOps",
    description:
      "Mengelola infrastruktur server, konfigurasi environment, deployment aplikasi, serta pemeliharaan layanan untuk memastikan sistem berjalan stabil, aman, dan optimal.",
    stack: [
      "Linux",
      "AWS EC2",
      "AWS Lightsail",
      "EFS",
      "Nginx",
      "Apache",
      "Redis",
      "PM2",
      "CI/CD",
    ],
  },
] as const;

export const skillCards = [
  { name: "React.js", group: "Frontend" },
  { name: "Next.js", group: "Frontend" },
  { name: "JavaScript", group: "Frontend" },
  { name: "HTML", group: "Frontend" },
  { name: "CSS", group: "Frontend" },
  { name: "PrimeFaces", group: "Frontend" },
  { name: "PHP", group: "Backend" },
  { name: "Java", group: "Backend" },
  { name: "JSF", group: "Backend" },
  { name: "Node.js", group: "Backend" },
  { name: "C#", group: "Backend" },
  { name: "MySQL", group: "Database" },
  { name: "PostgreSQL", group: "Database" },
  { name: "Oracle", group: "Database" },
  { name: "DB2", group: "Database" },
  { name: "Redis", group: "Database" },
  { name: "AWS", group: "Cloud" },
  { name: "Stripe", group: "Payment" },
  { name: "Square", group: "Payment" },
  { name: "GMO", group: "Payment" },
  { name: "WordPress", group: "CMS" },
  { name: "REST API", group: "Backend" },
  { name: "Git", group: "Tools" },
  { name: "Figma", group: "Tools" },
  { name: "Jira", group: "Tools" },
  { name: "GIS", group: "Geospatial" },
  { name: "Data Analyst", group: "Analytics" },
  { name: "BA & QA", group: "Quality" },
] as const;

export const skills = {
  Frontend: [
    "JavaScript",
    "React.js",
    "Next.js",
    "HTML5",
    "CSS3",
    "PrimeFaces",
    "Material UI",
  ],
  Backend: [
    "PHP",
    "Java",
    "JSF (JavaServer Faces)",
    "C#",
    "C++",
    "REST API",
    "Backend Development",
    "System Integration",
    "CMS Development",
    "Payment Gateway",
    "Stripe",
    "Square",
    "GMO",
  ],
  Tools: [
    "Git & GitHub",
    "Figma",
    "Jira",
    "AWS",
    "Amazon SES",
    "AWS Lambda",
    "EventBridge",
    "Amazon EFS",
    "MySQL",
    "PostgreSQL",
    "Oracle",
    "DB2",
    "Redis",
    "MAMP",
    "WordPress",
    "Stripe",
    "Square",
    "GMO",
    "Elementor",
    "Ollama",
    "AI Integration",
    "GIS",
    "Data Analytics",
    "Business Analyst & Quality Assurance",
    "Jaringan Komputer",
  ],
} as const;

export type SkillGroup = keyof typeof skills;

export const experience = [
  {
    company: "PT. Global Coding Indonesia (Gloding Inc.)",
    role: "Web Developer",
    type: "Purnawaktu",
    location: "Kota Malang, Jawa Timur",
    period: "Juni 2021 — Sekarang",
    points: [
      "Mengembangkan dan memelihara aplikasi web, CMS, e-commerce, serta CRM sesuai kebutuhan klien.",
      "Mengintegrasikan sistem dengan API, layanan pihak ketiga, payment gateway, dan AWS.",
      "Menangani pemeliharaan sistem, perbaikan kesalahan, dan kolaborasi dengan tim dalam implementasi fitur.",
    ],
  },
  {
    company:
      "Dinas Perumahan Rakyat dan Kawasan Permukiman, Cipta Karya dan Tata Ruang Kota Surabaya",
    role: "Asisten Analisis Proyek · IT Staff",
    type: "Kontrak",
    location: "Surabaya, Jawa Timur",
    period: "Maret 2021 — Mei 2021",
    points: [
      "Mengembangkan aplikasi untuk mendukung proses administrasi dan pemantauan kegiatan di dalam dinas.",
      "Memberikan dukungan teknis, termasuk perbaikan perangkat IT apabila terjadi permasalahan.",
    ],
  },
  {
    company: "PT. Sinergi Informatika Semen Indonesia (SISI)",
    role: "Application Development",
    type: "Pekerja Lepas",
    location: "Gresik, Jawa Timur",
    period: "Agustus 2019 — Februari 2021",
    points: [
      "Mengembangkan sistem informasi untuk kebutuhan internal Semen Indonesia Group maupun mitra eksternal.",
      "Terlibat dalam analisis kebutuhan, implementasi fitur, serta pemeliharaan sistem operasional yang telah berjalan.",
    ],
  },
  {
    company: "Dinas Komunikasi dan Informatika Kota Batu",
    role: "Programmer (IT Staff)",
    type: "Magang",
    location: "Batu, Jawa Timur",
    period: "Juni 2018 — Agustus 2018",
    points: [
      "Mengembangkan website instansi sebagai media penyampaian informasi publik.",
      "Membangun sistem manajemen inventaris untuk pencatatan, pemantauan, dan pelaporan aset dinas.",
    ],
  },
] as const;

export type Project = {
  name: string;
  description: string;
  stack: string[];
  url: string | null;
  featured?: boolean;
  thumbnail?: string;
  thumbnailAlt?: string;
  org?: string;
  fullWidth?: boolean;
  caseStudy?: {
    problem: string;
    contribution: string;
    outcome: string;
  };
};

export const glodingProjects: Project[] = [
  {
    name: "TONOOKASHOTEN",
    description:
      "Sistem untuk memproses pesanan lewat pembacaan dokumen dengan OCR dan AI, lalu mencocokkan data produk ke katalog secara otomatis. Sebelumnya pencocokan masih mengandalkan pembacaan manual, sehingga lambat dan rentan salah. Alurnya mengekstrak informasi dari dokumen pesanan, memetakannya ke data produk, dan memasukkannya ke sistem agar pesanan dapat ditangani lebih cepat dengan data yang lebih konsisten dalam satu platform.",
    stack: ["Node.js", "React.js", "AWS", "OpenAI", "Gemini"],
    url: "https://tonookashoten.com",
    featured: true,
    thumbnail: "/projects/tonookashoten.webp",
    thumbnailAlt: "Cuplikan antarmuka Tonookashoten",
  },
  {
    name: "OTSUKA",
    description:
      "Aplikasi kesehatan digital yang terintegrasi dengan ekosistem Docomo, dengan REST API pada Node.js dan antarmuka React serta Next.js. Fitur mencakup pemeriksaan kesehatan, pemeriksaan fisik, latihan, saran makan dan kesehatan, program perbaikan, serta avatar AI sebagai pendamping pengguna. Pengembangan ini menyatukan alur tersebut dalam satu aplikasi agar pengguna dapat mengakses pendampingan kesehatan digital tanpa berpindah antar layanan yang terpisah.",
    stack: ["Node.js", "React.js", "Next.js", "REST API"],
    url: "http://olc.training/",
    thumbnail: "/projects/otsuka.webp",
    thumbnailAlt: "Cuplikan aplikasi kesehatan OTSUKA",
  },
  {
    name: "DRAMATIC CAREERS",
    description:
      "Aplikasi web untuk mencari pekerjaan dan magang bagi profesional. Pengguna masuk dengan Google OAuth sehingga tidak perlu membuat akun baru terlebih dahulu, yang sering menghambat proses pencarian. Platform ini mengintegrasikan autentikasi dan layanan API di Google Cloud Platform agar lowongan dan alur masuk dapat diakses setelah login, dengan pengalaman yang lebih sederhana bagi pencari kerja dan magang.",
    stack: ["Google OAuth", "GCP", "API"],
    url: "https://dramatic.careers",
    thumbnail: "/projects/dramatic-careers.webp",
    thumbnailAlt: "Cuplikan halaman Dramatic Careers",
  },
  {
    name: "MAHASU",
    description:
      "MAHASU (kmahasu) adalah layanan kursus skill-up untuk orang tua di Jepang yang membantu mereka menjadi figur “orang tua yang dikagumi”—memahami tantangan mengasuh, menumbuhkan potensi anak, serta mempraktikkan keterampilan komunikasi dan saling membantu dalam keluarga. Melalui situs web, keluarga mengenal pendekatan program, mengikuti materi praktis, dan menghubungi layanan bila perlu. CRM dan REST API pada backend beserta basis data menata data peserta, aktivitas program, dan informasi kursus agar tim program dapat mengoperasikan layanan parenting secara terstruktur dari satu sistem.",
    stack: ["CRM", "Backend Development", "REST API", "Database"],
    url: "https://parents.kmahasu.com/",
    thumbnail: "/projects/mahasu.webp",
    thumbnailAlt: "Cuplikan layanan MAHASU untuk orang tua",
  },
  {
    name: "SPORTIC",
    description:
      "SPORTICS adalah platform pelatihan dan coaching olahraga yang menggabungkan sesi online dan tatap muka, menghubungkan atlet serta pengguna fitness dengan pelatih profesional. Melalui situs web dan aplikasi mobile, pengguna dapat mengikuti rencana latihan yang dipersonalisasi, memanfaatkan konten video untuk panduan gerakan, serta memulai lewat konseling. Antarmuka web dan REST API berbasis JavaScript mendukung registrasi anggota, verifikasi akun, dasbor, serta pengelolaan poin dan data operasional agar layanan coaching hybrid berjalan terintegrasi dalam satu ekosistem digital.",
    stack: ["JavaScript", "REST API"],
    url: "https://sportic.pro",
    thumbnail: "/projects/sportic.webp",
    thumbnailAlt: "Cuplikan landing SPORTICS",
  },
  {
    name: "SHASHUSHO",
    description:
      "Shashusho adalah platform kursus kaligrafi Jepang (shodo) daring yang menghubungkan pengajar dan pelajar tanpa batas wilayah—tempat mereka yang ingin mengajar dan belajar dapat berkumpul dalam satu lingkungan online. Pengajar membuka kelas dan mengelola cabang secara fleksibel; pelajar mencari guru dan gaya yang cocok, belajar lewat perangkat mobile, serta menerima umpan balik lewat Zoom atau pesan dari level pemula hingga mahir. Sistem berbasis Java di AWS, termasuk Amazon SES dan pemrosesan gambar, dioptimalkan agar email, konten tugas, dan layanan operasional kursus berjalan terintegrasi.",
    stack: ["Java", "AWS", "SES"],
    url: "http://shashusho.com/",
    thumbnail: "/projects/shashusho.webp",
    thumbnailAlt: "Cuplikan platform kaligrafi Shashusho",
  },
];

export const sisiProjects: Project[] = [
  {
    name: "CRM Retail SMIG",
    description:
      "Pengembangan sistem Customer Relationship Management (CRM) Retail untuk Semen Indonesia Group sebagai sistem internal. CRM ini dibangun dengan PHP dan Oracle agar data pelanggan ritel dan proses penjualan dapat dikelola secara terpusat di tingkat grup. Pengelolaan hubungan pelanggan ritel perlu diseragamkan antar unit operasional. Sistem membantu tim mencatat, memantau, dan mengelola pelanggan serta alur ritel dalam satu platform internal yang konsisten untuk kebutuhan SMIG.",
    stack: ["PHP", "Oracle"],
    url: null,
    thumbnail: "/projects/crm-retail-smig.webp",
    thumbnailAlt: "Mockup dasbor CRM Retail SMIG berbahasa Indonesia",
  },
  {
    name: "E-DEMS",
    description:
      "Implementasi Electronic Design Engineering Management Systems (E-DEMS) untuk layanan SMIG Jasa pada PHP dan Oracle. Sistem internal ini mendokumentasikan pengelolaan rekayasa dan desain secara elektronik agar dokumen dan proses lebih mudah ditelusuri. Tim engineering dapat mengelola dokumen desain, alur kerja, dan proses terkait dalam satu platform tanpa bergantung pada pencatatan yang tersebar. E-DEMS menata dokumentasi desain engineering secara terpusat untuk operasional jasa SMIG.",
    stack: ["PHP", "Oracle"],
    url: null,
    thumbnail: "/projects/e-dems.webp",
    thumbnailAlt: "Mockup dasbor E-DEMS rekayasa desain berbahasa Indonesia",
  },
  {
    name: "MSC — PT SBI",
    description:
      "Pengembangan sistem Marketing & Supply Chain (MSC) di PT Solusi Bangun Indonesia (PT SBI) menggunakan PHP dan Oracle. Sistem internal ini menyatukan proses pemasaran dan rantai pasok agar data operasional lebih mudah dikelola dan dipantau. Alur pemasaran dan pasokan yang sebelumnya berjalan terpisah dapat dilihat dalam satu layanan terintegrasi. MSC mendukung operasional perusahaan dalam memonitor aktivitas pemasaran, distribusi, dan data terkait rantai pasok secara terstruktur.",
    stack: ["PHP", "Oracle"],
    url: null,
    thumbnail: "/projects/msc-sbi.webp",
    thumbnailAlt: "Mockup dasbor MSC pemasaran dan rantai pasok berbahasa Indonesia",
  },
  {
    name: "Quality Management",
    description:
      "Pengembangan fitur Quality Management pada sistem SMIG Jasa. Mendukung pencatatan, pemantauan, dan alur quality control layanan engineering secara terintegrasi dengan PHP dan Oracle.",
    stack: ["PHP", "Oracle"],
    url: null,
    thumbnail: "/projects/quality-management.webp",
    thumbnailAlt: "Mockup modul Quality Management SMIG Jasa",
  },
  {
    name: "Solusi Anggaran PTPN VI",
    description:
      "Optimalisasi solusi anggaran untuk PT Perkebunan Nusantara VI. Sistem internal PHP dan Oracle untuk perencanaan, monitoring, dan pelaporan anggaran unit perkebunan yang lebih terstruktur.",
    stack: ["PHP", "Oracle"],
    url: null,
    thumbnail: "/projects/ptpn-vi-budget.webp",
    thumbnailAlt: "Mockup solusi anggaran PTPN VI",
  },
];

export const glodingMoreProjects: Project[] = [
  {
    name: "JHIA",
    description:
      "Sistem terintegrasi operasional kursus kerajinan tangan dan handwriting di Jepang. Data peserta, administrasi kelas, dan proses bisnis dikelola dari satu aplikasi Java dengan JSF, PrimeFaces, dan MySQL.",
    stack: ["Java", "JSF", "PrimeFaces", "MySQL"],
    url: "http://jhia.org/",
    thumbnail: "/projects/jhia.webp",
    thumbnailAlt: "Mockup dasbor operasional kursus JHIA",
  },
  {
    name: "AMIMONO",
    description:
      "Web magazine Jepang tentang merajut (編み物): artikel, komunitas, karya pembaca, dan database benang. CMS WordPress untuk publikasi editorial dan konten yang terhubung ke ekosistem Nihon Vogue.",
    stack: ["PHP", "WordPress", "MySQL", "E-commerce"],
    url: "https://amimono.me/",
    thumbnail: "/projects/amimono.webp",
    thumbnailAlt: "Cuplikan web magazine amimono",
  },
  {
    name: "ROCK CHOCOLATE",
    description:
      "CMS internal pesanan dan pengiriman cokelat di Jepang. Pembacaan dokumen, pencocokan produk berbantuan AI, dan pemantauan operasional dalam satu alur Node.js, React, Redis, dan OpenAI.",
    stack: ["Node.js", "React.js", "Redis", "OpenAI"],
    url: "https://cms.rock-chocolate.co.jp/login",
    thumbnail: "/projects/rock-chocolate.webp",
    thumbnailAlt: "Mockup CMS pesanan Rock Chocolate",
  },
  {
    name: "LIFECARE",
    description:
      "Web app dan CMS layanan lansia di platform jijity. Mengelola konten edukasi perawatan, informasi layanan, dan data operasional melalui backend terintegrasi.",
    stack: ["Web Development", "CMS", "Backend Development", "Database"],
    url: "https://cms.jijity.com",
    thumbnail: "/projects/lifecare.webp",
    thumbnailAlt: "Mockup CMS layanan LIFECARE",
  },
  {
    name: "UM",
    description:
      "Platform edukasi hukum Jepang untuk ujian dan latihan soal. CMS React dan API Node.js dengan bank materi, berita, serta analisis AI untuk berbagai tipe soal dan kemiripan soal historis.",
    stack: ["React.js", "Node.js", "REST API", "AI"],
    url: null,
    thumbnail: "/projects/um-law.webp",
    thumbnailAlt: "Mockup platform edukasi hukum UM",
  },
  {
    name: "ANDRACE",
    description:
      "Pemeliharaan situs WordPress korporat di Jepang: konten, tema, plugin, performa, keamanan, dan infrastruktur AWS agar situs tetap stabil dan mudah dikelola.",
    stack: ["WordPress", "PHP", "AWS"],
    url: "https://andrace.jp",
    thumbnail: "/projects/andrace.webp",
    thumbnailAlt: "Mockup situs WordPress ANDRACE",
  },
];

export const surabayaProjects: Project[] = [
  {
    name: "E-Monitoring Project",
    description:
      "Aplikasi untuk mendukung pemantauan dan administrasi proyek di dalam dinas.",
    stack: ["PHP", "MySQL"],
    url: "https://emonitoring-pkp.cktr.web.id",
  },
  {
    name: "Sistem Penomoran Surat",
    description:
      "Aplikasi untuk mendukung proses administrasi dan penomoran surat di dalam dinas.",
    stack: ["PHP", "MySQL"],
    url: null,
  },
];

export const personalProjects: Project[] = [
  {
    name: "El-MaHiDa",
    org: "Bagian Administrasi Kesejahteraan Rakyat dan Sosial · Pemerintah Kota Batu",
    description:
      "El-MaHiDa (Elektronik Manajemen Hibah Daerah) merupakan aplikasi untuk mempermudah manajemen hibah daerah dengan mengedepankan transparansi, efisiensi, dan akuntabilitas. Aplikasi ini menyediakan akses terhadap daftar penerima hibah pada berbagai sektor, seperti tempat ibadah, lembaga pendidikan, organisasi keagamaan, serta yayasan yang membantu anak yatim piatu dan dhuafa. Seluruh proses hibah dikelola secara terintegrasi, mulai dari pengajuan, pencairan dana, hingga pertanggungjawaban penggunaan dana.",
    stack: ["Sistem Informasi", "Pemerintahan"],
    url: null,
    caseStudy: {
      problem:
        "Proses hibah daerah masih sulit dilacak secara terbuka, dari pengajuan hingga pertanggungjawaban dana.",
      contribution:
        "Mengembangkan El-MaHiDa agar daftar penerima, pengajuan, pencairan, dan pertanggungjawaban hibah dikelola dalam satu sistem.",
      outcome:
        "Manajemen hibah daerah menjadi lebih transparan, terintegrasi, dan mudah diawasi.",
    },
  },
  {
    name: "SMARTLBM",
    org: "Yayasan Lembaga Bakti Muslim Al Falah Sragen",
    description:
      "Platform pembelajaran virtual berkarakter Islami sekaligus sistem informasi manajemen sekolah. Dikembangkan bersama Yayasan Lembaga Bakti Muslim Al Falah Sragen untuk membangun media pembelajaran daring berstandar Sekolah Islam Terpadu, serta mengintegrasikan sekolah, siswa, orang tua, dan mitra pendidikan dalam satu platform SMARTLBM.",
    stack: ["E-learning", "SIM Sekolah"],
    url: null,
    caseStudy: {
      problem:
        "Sekolah, siswa, orang tua, dan mitra pendidikan belum terhubung dalam satu media pembelajaran yang terstandar.",
      contribution:
        "Mengembangkan platform e-learning dan sistem informasi manajemen sekolah bersama Yayasan Al Falah Sragen.",
      outcome:
        "Pembelajaran daring dan komunikasi antarpihak sekolah dapat berlangsung dalam satu platform SMARTLBM.",
    },
  },
  {
    name: "SIM-APPS",
    org: "SMK Negeri 5 Malang",
    description:
      "Sistem informasi manajemen administrasi perangkat pembelajaran dan supervisi (SIM-APPS) dikembangkan untuk membantu pengelolaan perangkat pembelajaran dan supervisi penilaian kinerja guru di SMK Negeri 5 Malang. Sistem ini mendukung guru dalam menyusun perangkat pembelajaran, memantau kinerja melalui supervisi, serta menjembatani supervisor dengan guru yang dinilai.",
    stack: ["Sistem Informasi", "Pendidikan"],
    url: null,
    caseStudy: {
      problem:
        "Penyusunan perangkat pembelajaran dan supervisi kinerja guru di SMKN 5 Malang masih sulit dipantau secara terpusat.",
      contribution:
        "Mengembangkan SIM-APPS untuk penyusunan perangkat, pemantauan supervisi, dan penghubungan guru dengan supervisor.",
      outcome:
        "Administrasi perangkat pembelajaran dan penilaian kinerja guru dapat dikelola dalam satu sistem.",
    },
  },
  {
    name: "SnorDive",
    org: "UPT PPP · Dinas Kelautan dan Perikanan Provinsi Jawa Timur",
    description:
      "Sistem informasi geografis berbasis web yang menyediakan informasi sebaran dan potensi spot snorkeling dan diving, serta kondisi ekologi di pesisir selatan Kabupaten Malang. Dikembangkan dalam naungan UPT Pelabuhan Perikanan Pantai di bawah Dinas Kelautan dan Perikanan Provinsi Jawa Timur.",
    stack: ["GIS", "Web"],
    url: null,
    caseStudy: {
      problem:
        "Informasi sebaran dan potensi spot snorkeling serta diving di pesisir selatan Kabupaten Malang belum mudah diakses secara spasial.",
      contribution:
        "Membangun sistem informasi geografis berbasis web untuk memetakan spot, potensi, dan kondisi ekologi di bawah naungan UPT PPP.",
      outcome:
        "Sebaran lokasi dan informasi ekologi dapat ditelusuri melalui peta digital.",
    },
  },
  {
    name: "Web Profile MAN 2 Lamongan",
    org: "MAN 2 Lamongan",
    description:
      "Website profil Madrasah Aliyah Negeri 2 Lamongan sebagai media informasi publik sekolah. Situs ini menampilkan profil lembaga, program pendidikan, berita, dan kegiatan madrasah agar informasi lebih mudah diakses oleh siswa, orang tua, dan masyarakat.",
    stack: ["Web Design", "Pendidikan"],
    url: null,
    caseStudy: {
      problem:
        "Informasi profil, program, dan kegiatan madrasah belum mudah diakses oleh siswa, orang tua, dan masyarakat.",
      contribution:
        "Mengembangkan website profil MAN 2 Lamongan sebagai media informasi publik sekolah.",
      outcome:
        "Profil lembaga, berita, dan kegiatan madrasah dapat diakses secara daring.",
    },
  },
  {
    name: "Heliport Simulator",
    org: "Politeknik Penerbangan Jayapura (Poltekbang Jayapura)",
    description:
      "LMS untuk pembelajaran desain heliport bagi admin, dosen, dan mahasiswa, dengan pemeriksaan dimensi terhadap standar ICAO dan FAA.",
    stack: ["Next.js", "Tailwind", "Express", "Prisma", "MySQL"],
    url: null,
    caseStudy: {
      problem:
        "Mahasiswa perlu merancang heliport sesuai standar, sementara pengecekan dimensi masih sulit dilakukan secara manual.",
      contribution:
        "Membangun LMS dengan kanvas Fabric dan Three.js, peran admin-dosen-mahasiswa, pemeriksaan ICAO Annex 14 Vol II, Doc 9261, dan FAA AC 150/5390-2D, serta pengumpulan PDF.",
      outcome:
        "Tugas desain dapat dikerjakan, diperiksa terhadap standar, dan dinilai dalam satu alur pembelajaran.",
    },
  },
  {
    name: "OneEduPlus",
    org: "PERSONAL",
    description:
      "CMS dan LMS manajemen sekolah multi-tenant untuk yayasan dengan beberapa unit, dari SD/MI hingga SMA/SMK/MA.",
    stack: ["Next.js", "Express", "BullMQ", "MySQL", "Redis"],
    url: null,
    fullWidth: true,
    caseStudy: {
      problem:
        "Yayasan dengan banyak unit sekolah membutuhkan satu sistem untuk akademik, LMS, keuangan, dan portal, tanpa membangun aplikasi terpisah per sekolah.",
      contribution:
        "Merancang CMS/LMS multi-tenant: data induk, RBAC, penilaian Kurikulum Merdeka dan K13, SPP, SPMB, portal wali/siswa, serta API Node.js dengan Next.js, BullMQ, MySQL, dan Redis.",
      outcome:
        "Beberapa unit SD/MI hingga SMA/SMK/MA dapat dikelola dalam satu platform.",
    },
  },
  {
    name: "Tour Travel Wisata",
    org: "CV SENDIKO TOUR (Omah Sopir Sendiko) JOGJA",
    description:
      "Website profil dan pemesanan paket wisata CV. Sendiko Tour Jogja. Situs ini menampilkan katalog paket wisata ke Yogyakarta dan sekitarnya, layanan tour serta sewa transportasi, profil perusahaan, testimoni pelanggan, syarat pemesanan, dan formulir kontak agar calon wisatawan dapat memilih paket dan menghubungi biro tour dalam satu tempat.",
    stack: ["PHP", "MySQL"],
    url: null,
    fullWidth: true,
    caseStudy: {
      problem:
        "Informasi paket wisata, layanan tour, dan pemesanan CV. Sendiko Jogja belum terangkum dalam satu situs yang mudah diakses calon wisatawan.",
      contribution:
        "Mengembangkan website katalog dan pemesanan paket wisata, termasuk layanan tour, sewa transportasi, profil perusahaan, dan formulir kontak.",
      outcome:
        "Calon wisatawan dapat melihat paket, layanan, dan menghubungi biro tour secara daring.",
    },
  },
];

export const batuProjects: Project[] = [
  {
    name: "Website PPID Kota Batu",
    description:
      "Pengembangan website Pejabat Pengelola Informasi dan Dokumentasi sebagai media informasi publik.",
    stack: ["PHP", "MySQL", "Web Design"],
    url: "https://ppid.batukota.go.id/",
  },
  {
    name: "Sistem Manajemen Inventaris",
    description:
      "Pengembangan sistem pencatatan dan pengelolaan barang inventaris Diskominfo Kota Batu, mencakup data aset, mutasi, dan laporan stok agar pemantauan aset dinas lebih tertata.",
    stack: ["PHP", "MySQL"],
    url: null,
  },
];

const projectTotal =
  glodingProjects.length +
  glodingMoreProjects.length +
  sisiProjects.length +
  surabayaProjects.length +
  batuProjects.length +
  personalProjects.length;

export const stats = [
  { value: "7+", label: "Tahun pengalaman" },
  { value: `${skillCards.length}`, label: "Skill" },
  { value: `${projectTotal}`, label: "Proyek" },
  { value: "3.85", label: "IPK cumlaude" },
] as const;

export const teaching = {
  intro:
    "Saya menjadi asisten praktikum di Fakultas Ilmu Komputer Universitas Brawijaya pada lima mata kuliah.",
  courses: [
    "Pemrograman Dasar",
    "Jaringan Komputer",
    "Administrasi Sistem",
    "Basis Data",
    "Rekayasa Perangkat Lunak",
  ],
  note: "Gelar S1 Pendidikan Teknologi Informasi membuat peran itu bagian dari pendidikan, bukan pekerjaan terpisah.",
} as const;

export const education = {
  institution: "Universitas Brawijaya",
  faculty: "Fakultas Ilmu Komputer (FILKOM)",
  program: "S1 Pendidikan Teknologi Informasi",
  years: "2015 — 2019",
  gpa: "3.85",
  predicate: "Cumlaude",
} as const;

export const certifications = [
  {
    year: "2023",
    title: "Business Analyst & Quality Assurance",
    org: "Digital Talent Scholarship Kominfo",
  },
  {
    year: "2022",
    title: "Google Sertifikat Analisis Data",
    org: "Digital Talent Scholarship Kominfo",
  },
  {
    year: "2019",
    title: "Internet of Things",
    org: "Digital Talent Scholarship Kominfo",
  },
] as const;

export const awards = [
  {
    year: "2019",
    title: "Microsoft Office Application, Gold",
    org: "Excellent",
  },
  {
    year: "2017",
    title: "Best Grade Point Average",
    org: "BEM FILKOM UB",
  },
  {
    year: "2015",
    title: "Finalis iFest 2.0",
    org: "Fakultas Ilmu Komputer UB",
  },
] as const;

export const research = [
  {
    year: "2019",
    title:
      "Sistem informasi administrasi perangkat pembelajaran dan supervisi guru di SMKN 5 Malang.",
  },
  {
    year: "2018",
    title: "Prediksi nilai dan penempatan PRAKERIN siswa SMK, studi di SMKN 4 Malang.",
  },
  {
    year: "2017",
    title:
      "Optimasi penempatan PRAKERIN dengan algoritma genetika, studi di SMKN 3 Malang.",
  },
] as const;
