export type ActivityGroupId = "organization" | "assistant" | "committee" | "participation";
export type ActivityRole = "head" | "member" | "chair" | "deputy" | "participant";
export type ActivityLevel = "department" | "faculty" | "university";

export type Activity = {
  name: string;
  nameEn: string;
  role: ActivityRole;
  year: string;
  level: ActivityLevel;
  points: number;
  group: ActivityGroupId;
};

export const nonAcademicActivities: Activity[] = [
  {
    name: "Eksekutif Mahasiswa Pendidikan Teknologi Informasi",
    nameEn: "Student Executive Board of Information Technology Education",
    role: "head",
    year: "2018",
    level: "department",
    points: 600,
    group: "organization",
  },
  {
    name: "Dewan Perwakilan Mahasiswa Fakultas Ilmu Komputer",
    nameEn: "Student Representative Council, Faculty of Computer Science",
    role: "head",
    year: "2016–2017",
    level: "faculty",
    points: 600,
    group: "organization",
  },
  {
    name: "Asisten Praktikum Pemrograman Dasar",
    nameEn: "Lab assistant, Basic Programming",
    role: "member",
    year: "2016",
    level: "faculty",
    points: 250,
    group: "assistant",
  },
  {
    name: "Asisten Praktikum Administrasi Sistem",
    nameEn: "Lab assistant, System Administration",
    role: "member",
    year: "2018",
    level: "faculty",
    points: 250,
    group: "assistant",
  },
  {
    name: "Asisten Praktikum Dasar Basis Data",
    nameEn: "Lab assistant, Basic Databases",
    role: "member",
    year: "2018",
    level: "faculty",
    points: 250,
    group: "assistant",
  },
  {
    name: "Asisten Praktikum Jaringan Komputer",
    nameEn: "Lab assistant, Computer Networks",
    role: "member",
    year: "2018",
    level: "faculty",
    points: 250,
    group: "assistant",
  },
  {
    name: "Asisten Praktikum Administrasi Basis Data",
    nameEn: "Lab assistant, Database Administration",
    role: "member",
    year: "2018",
    level: "faculty",
    points: 250,
    group: "assistant",
  },
  {
    name: "Asisten Praktikum Rekayasa Perangkat Lunak",
    nameEn: "Lab assistant, Software Engineering",
    role: "member",
    year: "2018",
    level: "faculty",
    points: 250,
    group: "assistant",
  },
  {
    name: "Evaluasi Tengah Periode Badan Eksekutif Mahasiswa Fakultas Ilmu Komputer",
    nameEn: "Mid-term evaluation of the Faculty of Computer Science Student Executive Board",
    role: "chair",
    year: "2017",
    level: "faculty",
    points: 200,
    group: "committee",
  },
  {
    name: "Seminar Information Technology Education",
    nameEn: "Seminar on Information Technology Education",
    role: "chair",
    year: "2018",
    level: "faculty",
    points: 200,
    group: "committee",
  },
  {
    name: "RAJA BRAWIJAYA — Pengenalan Kehidupan Kampus Mahasiswa Universitas",
    nameEn: "RAJA BRAWIJAYA — Campus life introduction for university students",
    role: "deputy",
    year: "2016",
    level: "university",
    points: 500,
    group: "committee",
  },
  {
    name: "RAJA BRAWIJAYA — Pembinaan Budi Pekerti dan Kepemimpinan",
    nameEn: "RAJA BRAWIJAYA — Character and leadership development",
    role: "deputy",
    year: "2016",
    level: "university",
    points: 500,
    group: "committee",
  },
  {
    name: "RAJA BRAWIJAYA — Open House Lembaga Kedaulatan Mahasiswa",
    nameEn: "RAJA BRAWIJAYA — Student organization open house",
    role: "deputy",
    year: "2016",
    level: "university",
    points: 500,
    group: "committee",
  },
  {
    name: "Pengenalan Kehidupan Kampus Mahasiswa Baru — Program Teknologi Informasi dan Ilmu Komputer",
    nameEn: "New-student campus life introduction — Information Technology and Computer Science",
    role: "participant",
    year: "2015",
    level: "faculty",
    points: 100,
    group: "participation",
  },
];

export const nonAcademicGroupOrder: ActivityGroupId[] = [
  "organization",
  "assistant",
  "committee",
  "participation",
];

export const nonAcademicPointsTotal = nonAcademicActivities.reduce(
  (total, activity) => total + activity.points,
  0,
);

export function nonAcademicGroupPoints(group: ActivityGroupId) {
  return nonAcademicActivities
    .filter((activity) => activity.group === group)
    .reduce((total, activity) => total + activity.points, 0);
}

export function formatPoints(value: number, locale: "id" | "en") {
  return value.toLocaleString(locale === "en" ? "en-US" : "id-ID");
}
