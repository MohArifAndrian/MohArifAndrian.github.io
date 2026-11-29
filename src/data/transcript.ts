export const transcriptCourses = [
  { name: "Administrasi Basis Data", nameEn: "Database Administration", sks: 4 },
  { name: "Administrasi Sistem", nameEn: "System Administration", sks: 4 },
  { name: "Agama Islam", nameEn: "Islam Religion", sks: 2, general: true },
  { name: "Algoritma & Struktur Data", nameEn: "Data Structures and Algorithms", sks: 4 },
  { name: "Arsitektur dan Organisasi Komputer", nameEn: "Computer Architecture and Organization", sks: 3 },
  { name: "Bahasa Indonesia", nameEn: "Indonesian Language", sks: 3, general: true },
  { name: "Bahasa Inggris", nameEn: "English", sks: 3, general: true },
  { name: "Dasar Basis Data", nameEn: "Database Fundamentals", sks: 4 },
  { name: "Data Warehouse", nameEn: "Data Warehouse", sks: 3 },
  { name: "Desain Web", nameEn: "Web Design", sks: 4 },
  { name: "Desain dan Pengembangan E-learning", nameEn: "Development of E-learning", sks: 3, education: true },
  { name: "Etika Profesi", nameEn: "Professional Ethics", sks: 3, general: true },
  {
    name: "Evaluasi Pembelajaran Teknologi Informasi",
    nameEn: "Evaluation of Information Technology Education",
    sks: 3,
    education: true,
  },
  { name: "Induksi Riset", nameEn: "Research Induction", sks: 3 },
  { name: "Interaksi Manusia Komputer", nameEn: "Human-Computer Interaction", sks: 3 },
  { name: "Jaringan Komputer", nameEn: "Computer Networks", sks: 4 },
  { name: "Kapita Selekta", nameEn: "Capita Selecta", sks: 3 },
  { name: "Kewarganegaraan", nameEn: "Civics", sks: 2, general: true },
  { name: "Kewirausahaan", nameEn: "Entrepreneurship", sks: 3, general: true },
  {
    name: "Kurikulum Pendidikan Teknologi Informasi",
    nameEn: "Information Technology Education Curriculum",
    sks: 3,
    education: true,
  },
  {
    name: "Manajemen Industri Teknologi Informasi",
    nameEn: "Industrial Management of Information Technology",
    sks: 3,
  },
  {
    name: "Manajemen dan Pengembangan Sistem Informasi",
    nameEn: "Development and Management of Information System",
    sks: 3,
  },
  { name: "Matematika Komputasi", nameEn: "Computational Mathematics", sks: 4 },
  {
    name: "Metodologi Penelitian Teknologi Informasi",
    nameEn: "Research Methods in Information Technology",
    sks: 3,
  },
  { name: "PPL", nameEn: "Teaching Practice", sks: 3, education: true },
  { name: "Pembelajaran Mikro", nameEn: "Micro Teaching", sks: 3, education: true },
  { name: "Pemrograman Basis Data", nameEn: "Database Programming", sks: 3 },
  { name: "Pemrograman Berorientasi Objek", nameEn: "Object-oriented Programming", sks: 5 },
  { name: "Pemrograman Dasar", nameEn: "Basic Programming", sks: 5 },
  { name: "Pemrograman Integratif", nameEn: "Integrated Programming", sks: 3 },
  { name: "Pemrograman Visual", nameEn: "Visual Programming", sks: 3 },
  { name: "Pemrograman Web", nameEn: "Web Programming", sks: 4 },
  { name: "Pendidikan Pancasila", nameEn: "Pancasila", sks: 2, general: true },
  { name: "Penelitian Tindakan Kelas", nameEn: "Class Action Research", sks: 3, education: true },
  {
    name: "Pengantar Filsafat Ilmu Pendidikan",
    nameEn: "Introduction to Philosophy of Pedagogy",
    sks: 3,
    education: true,
  },
  { name: "Pengantar Geoinformatika", nameEn: "Geoinformatics", sks: 3 },
  {
    name: "Pengantar Teknologi Informasi dan Ilmu Komputer",
    nameEn: "Introduction to Information Technology and Computer Science",
    sks: 3,
  },
  {
    name: "Pengembangan Aplikasi Perangkat Bergerak",
    nameEn: "Mobile Application Development",
    sks: 3,
  },
  { name: "Pengembangan Sumber Belajar", nameEn: "Learning Resource", sks: 3, education: true },
  { name: "Perencanaan Pembelajaran", nameEn: "Instructional Education", sks: 3, education: true },
  { name: "Perkembangan Peserta Didik", nameEn: "Learner Development", sks: 3, education: true },
  { name: "Praktek Kerja Lapangan", nameEn: "Community Service", sks: 3, general: true },
  { name: "Rekayasa Perangkat Lunak", nameEn: "Software Engineering", sks: 4 },
  { name: "Sistem Digital", nameEn: "Digital Systems", sks: 4 },
  { name: "Sistem Operasi", nameEn: "Operating Systems", sks: 4 },
  { name: "Skripsi", nameEn: "Final Project", sks: 6 },
  { name: "Statistika", nameEn: "Statistics", sks: 3 },
  { name: "Teori Belajar dan Pembelajaran", nameEn: "Theory of Teaching and Learning", sks: 4, education: true },
] as const;

export const transcriptSksTotal = transcriptCourses.reduce((total, course) => total + course.sks, 0);

export const transcriptEducationSks = transcriptCourses.reduce(
  (total, course) => total + ("education" in course && course.education ? course.sks : 0),
  0,
);

export const transcriptGeneralSks = transcriptCourses.reduce(
  (total, course) => total + ("general" in course && course.general ? course.sks : 0),
  0,
);

export const transcriptComputingSks =
  transcriptSksTotal - transcriptEducationSks - transcriptGeneralSks;

export function formatSksShare(part: number, total: number) {
  return ((part / total) * 100).toLocaleString("en-US", { maximumFractionDigits: 2 });
}
