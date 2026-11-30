export const roles = [
  "Full Stack Developer",
  "Computer Engineer",
  "ASP.NET Developer",
  "Angular Developer",
];

export const socials = [
  { label: "GitHub", href: "https://github.com/tarikonal" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tarikonal/" },
  { label: "X", href: "https://twitter.com/tarikonal" },
  { label: "Instagram", href: "https://www.instagram.com/onal.tarik/" },
  { label: "E-posta", href: "mailto:tarikonal@gmail.com" },
];

export const skills = [
  { name: "C# / .NET", group: "Backend" },
  { name: "ASP.NET Core", group: "Backend" },
  { name: "Microservices", group: "Backend" },
  { name: "Entity Framework", group: "Backend" },
  { name: "Angular", group: "Frontend" },
  { name: "TypeScript", group: "Frontend" },
  { name: "JavaScript", group: "Frontend" },
  { name: "React", group: "Frontend" },
  { name: "PostgreSQL", group: "Data" },
  { name: "MongoDB", group: "Data" },
  { name: "SQL Server", group: "Data" },
  { name: "Docker", group: "Ops" },
  { name: "Git", group: "Ops" },
  { name: "Azure", group: "Ops" },
  { name: "Java", group: "Other" },
];

export type Project = {
  title: string;
  blurb: string;
  stack: string[];
  href: string;
  secondaryHref?: string;
  tag: string;
};

export const projects: Project[] = [
  {
    title: "Lesson Management",
    blurb:
      "Özel ders öğretmenleri için öğrenci kaydı, aile bilgisi ve ders ücreti takibi. Angular arayüz + .NET Core API.",
    stack: [".NET Core", "Angular", "API"],
    href: "https://github.com/tarikonal/LessonManagement",
    secondaryHref: "https://github.com/tarikonal/lesson-management-frontend",
    tag: "Ürün",
  },
  {
    title: "Phone Book",
    blurb:
      "Rise Teknoloji projesi: telefon defteri uygulaması. .NET Core API ve mikroservis yaklaşımı ile geliştirildi.",
    stack: ["C#", "Mikroservis", "API"],
    href: "https://github.com/tarikonal/PhoneBook",
    tag: "Kurumsal",
  },
  {
    title: "RentACar",
    blurb:
      "Araç kiralama domain'i üzerine katmanlı .NET mimarisi, iş kuralları ve servis katmanı denemeleri.",
    stack: ["C#", ".NET", "Domain"],
    href: "https://github.com/tarikonal/RentACar",
    tag: "Öğrenme",
  },
  {
    title: "Udemy Microservices",
    blurb:
      "Dağıtık servisler, API gateway ve modern .NET mikroservis kalıpları üzerine eğitim projesi.",
    stack: ["C#", "Docker", "Microservices"],
    href: "https://github.com/tarikonal/UdemyMicroservices",
    tag: "Mimari",
  },
  {
    title: "Professional Art Book",
    blurb:
      "Sanat kitabı mobil uygulaması — liste, detay ve görsel odaklı Android deneyimi.",
    stack: ["Java", "Android"],
    href: "https://github.com/tarikonal/ProfessionalArtBook",
    tag: "Mobil",
  },
  {
    title: "DevArchitecture Sample",
    blurb:
      "DevArchitecture framework ile .NET Core backend ve Angular frontend örnek entegrasyonu.",
    stack: [".NET Core", "Angular"],
    href: "https://github.com/tarikonal/DevArchitecture_Sample_Project",
    tag: "Framework",
  },
];

export const interests = [
  "Aile zamanı",
  "Kitap okumak",
  "Sosyalleşmek",
  "Seyahat",
];

export const cvUrl =
  "https://drive.google.com/drive/folders/1vATFqG275Grw04FwqWxwP2GtE6BsiZhV";
