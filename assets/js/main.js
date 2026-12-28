/* ==========================================================================
   Portofolio Interaktif Rizky Maulana Saputra, S.Kom. — v8
   Fitur: Dual-Language (ID/EN + localStorage), Mobile Drawer, Accordion BNSP,
          Filter Tech & Business Skills (Lucide Icons), Galeri 9 Foto PKM PPPL,
          Filter 11 Sertifikat PDF, Smart Contact (ID/EN)
   ========================================================================== */

// 1. Data Dokumentasi 9 Foto PKM PPPL Kelurahan Manggarai Selatan
const pkmPhotos = [
    {
        src: "assets/img/pkm/pkm-01-presentasi-kelurahan.jpg",
        date_id: "24 Okt 2025 • Kelurahan Manggarai Selatan",
        date_en: "Oct 24, 2025 • Manggarai Selatan Sub-District",
        title_id: "Memimpin Presentasi & Paparan Sistem di Kantor Kelurahan",
        title_en: "Leading System Presentation at Manggarai Selatan Sub-District Office",
        desc_id: "Sebagai Project Manager, memaparkan langsung alur Sistem Informasi Pelayanan Publik & Pengumuman di hadapan jajaran pejabat dan staf Kelurahan Manggarai Selatan, Tebet, Jakarta Selatan.",
        desc_en: "As Project Manager, presenting the Public Service & Announcement Information System workflow directly to Manggarai Selatan Sub-District officials in Tebet, South Jakarta."
    },
    {
        src: "assets/img/pkm/pkm-02-pembukaan-diskusi-pm.jpg",
        date_id: "24 Okt 2025 • Ruang Rapat Kelurahan",
        date_en: "Oct 24, 2025 • Sub-District Meeting Room",
        title_id: "Pembukaan Diskusi & Analisis Kebutuhan (System Analysis)",
        title_en: "Opening Stakeholder Consultation & System Analysis Session",
        desc_id: "Menginisiasi sesi diskusi kebutuhan operasional bersama pihak kelurahan dan memimpin tim pengembang Universitas Gunadarma.",
        desc_en: "Initiating operational requirement discussions with sub-district officials while leading the Universitas Gunadarma development team."
    },
    {
        src: "assets/img/pkm/pkm-03-konsultasi-dokumen-analisis.jpg",
        date_id: "24 Okt 2025 • Manggarai Selatan, Tebet",
        date_en: "Oct 24, 2025 • Manggarai Selatan, Tebet",
        title_id: "Verifikasi Dokumen Spesifikasi & Tanda Tangan Mitra",
        title_en: "System Specification Review & Stakeholder Sign-Off",
        desc_id: "Berdiskusi langsung secara tatap muka dengan pejabat kelurahan untuk meninjau dokumen rancangan sistem dan berita acara pelaksanaan PKM.",
        desc_en: "Direct one-on-one consultation with sub-district officials to review system design documentation and official project implementation records."
    },
    {
        src: "assets/img/pkm/pkm-04-demo-aplikasi-kelurahan.jpg",
        date_id: "Okt – Des 2025 • Demo Aplikasi Web",
        date_en: "Oct – Dec 2025 • Live Web Demo",
        title_id: "Demonstrasi Antarmuka Website Kelurahan Manggarai Selatan",
        title_en: "Live Demonstration of the Manggarai Selatan Web Application",
        desc_id: "Menampilkan antarmuka website Sistem Informasi Pengumuman Kegiatan dan Pelayanan publik yang telah dibangun bersama tim di depan pihak kelurahan.",
        desc_en: "Showcasing the live web interface of the Public Service and Activity Announcement Information System together with sub-district staff."
    },
    {
        src: "assets/img/pkm/pkm-05-serah-terima-berita-acara.jpg",
        date_id: "Okt – Des 2025 • Serah Terima Dokumen",
        date_en: "Oct – Dec 2025 • Official Handover",
        title_id: "Penyerahan Dokumen Resmi & Berita Acara PKM",
        title_en: "Official Project Handover & Documentation Signing",
        desc_id: "Momen penyerahan surat dan berita acara proyek Pengabdian Kepada Masyarakat (PKM) antara Project Manager dan perwakilan pimpinan Kelurahan Manggarai Selatan.",
        desc_en: "Official handover of Community Service (PKM) project documents between the Project Manager and Manggarai Selatan Sub-District leadership."
    },
    {
        src: "assets/img/pkm/pkm-06-foto-bersama-perangkat-kelurahan.jpg",
        date_id: "24 Okt 2025 • Kolaborasi Kampus & Pemerintah",
        date_en: "Oct 24, 2025 • University & Local Gov",
        title_id: "Foto Bersama Jajaran Pejabat Kelurahan Manggarai Selatan",
        title_en: "Group Photo with Manggarai Selatan Sub-District Officials",
        desc_id: "Kolaborasi erat antara tim mahasiswa S1 Informatika Universitas Gunadarma dengan perangkat Kelurahan Manggarai Selatan.",
        desc_en: "Strong collaboration between the Universitas Gunadarma Informatics team and Manggarai Selatan Sub-District officials."
    },
    {
        src: "assets/img/pkm/pkm-07-tim-ppid-manggarai-selatan.jpg",
        date_id: "Okt – Des 2025 • PPID Manggarai Selatan",
        date_en: "Oct – Dec 2025 • PPID Manggarai Selatan",
        title_id: "Sinergi Bersama PPID (Pejabat Pengelola Informasi & Dokumentasi)",
        title_en: "Synergy with PPID (Information & Documentation Office)",
        desc_id: "Mendukung keterbukaan informasi publik dan digitalisasi pengumuman warga di lingkungan PPID Kelurahan Manggarai Selatan.",
        desc_en: "Supporting public information transparency and digital citizen announcements at PPID Manggarai Selatan."
    },
    {
        src: "assets/img/pkm/pkm-08-tim-pengembang-pppl-gunadarma.jpg",
        date_id: "Des 2025 • Universitas Gunadarma",
        date_en: "Dec 2025 • Universitas Gunadarma",
        title_id: "Tim Pengembang Proyek Mata Kuliah PPPL",
        title_en: "PPPL Course Software Development Team",
        desc_id: "Foto tim pengembang bersama tampilan sistem informasi kelurahan yang diproyeksikan saat sesi pemaparan hasil akhir proyek.",
        desc_en: "The development team posing in front of the projected sub-district information system interface during the final project showcase."
    },
    {
        src: "assets/img/pkm/pkm-09-evaluasi-presentasi-kelas-pppl.jpg",
        date_id: "Des 2025 • Evaluasi Dosen PPPL",
        date_en: "Dec 2025 • PPPL Academic Evaluation",
        title_id: "Presentasi & Evaluasi Akademik Mata Kuliah PPPL",
        title_en: "Academic Presentation & Evaluation in PPPL Course",
        desc_id: "Mempresentasikan laporan manajemen proyek, arsitektur sistem, serta hasil implementasi aplikasi di hadapan dosen pengampu mata kuliah Pengelolaan Proyek Perangkat Lunak (PPPL).",
        desc_en: "Presenting project management reports, system architecture, and implementation results before the Software Project Management (PPPL) lecturer."
    }
];

// 2. Data 8 Unit Kompetensi Nasional LSP Junior Web Programmer
const lspUnits = [
    { code: "J.620100.004.02", id: "Menggunakan struktur data", en: "Using Data Structures", date_id: "10 Jun 2026", date_en: "Jun 10, 2026" },
    { code: "J.620100.005.02", id: "Mengimplementasikan User Interface", en: "Implementing User Interface (UI)", date_id: "10 Jun 2026", date_en: "Jun 10, 2026" },
    { code: "J.620100.011.01", id: "Melakukan Instalasi Software Tools Pemrograman", en: "Installing Software Programming Tools", date_id: "10 Jun 2026", date_en: "Jun 10, 2026" },
    { code: "J.620100.016.01", id: "Menulis Kode Dengan Prinsip Sesuai Guidelines Dan Best Practices", en: "Writing Code According to Guidelines & Best Practices", date_id: "10 Jun 2026", date_en: "Jun 10, 2026" },
    { code: "J.620100.017.02", id: "Mengimplementasikan Pemrograman Terstruktur", en: "Implementing Structured Programming", date_id: "10 Jun 2026", date_en: "Jun 10, 2026" },
    { code: "J.620100.019.02", id: "Menggunakan Library Atau Komponen Pre-Existing", en: "Utilizing Pre-Existing Libraries or Components", date_id: "10 Jun 2026", date_en: "Jun 10, 2026" },
    { code: "J.620100.023.02", id: "Membuat Dokumen Kode Program", en: "Creating Program Code Documentation", date_id: "10 Jun 2026", date_en: "Jun 10, 2026" },
    { code: "J.620100.025.02", id: "Melakukan Debugging", en: "Performing Application Debugging", date_id: "10 Jun 2026", date_en: "Jun 10, 2026" }
];

// 3. Data 11 Sertifikat Resmi (Yureka Education Center & Universitas Gunadarma)
const certificatesData = [
    {
        cat: "net",
        issuer: "Yureka Education Center",
        verified_id: "Terverifikasi QR Code",
        verified_en: "QR Code Verified",
        badge_id: "Bahasa Inggris Teknis (Skor: 96/100)",
        badge_en: "Technical English (Score: 96/100)",
        title_id: "Basic English Online Course for Programmer",
        title_en: "Basic English Online Course for Programmer",
        date_id: "26 Oktober 2026 (30 Jam)",
        date_en: "October 26, 2026 (30 Hours)",
        topics_id: "Essential English Tenses, Positive & Negative Statements, Daily Professional Expressions, Technical CV & Cover Letter Writing",
        topics_en: "Essential English Tenses, Positive & Negative Statements, Daily Professional Expressions, Technical CV & Cover Letter Writing",
        file: "assets/certificates/11_Basic_English_for_Programmer_Yureka_2026.pdf"
    },
    {
        cat: "web",
        badge_id: "Pelatihan Pengembangan Web",
        badge_en: "Web Development Training",
        title_id: "Dasar Pembuatan Aplikasi Web",
        title_en: "Basic Web Application Development",
        date_id: "25 Mei – 06 Juni 2026",
        date_en: "May 25 – June 6, 2026",
        topics_id: "Pengenalan Tools, Pembuatan Sistem, Implementasi Database, Implementasi User Interface, Implementasi Bahasa Pemrograman",
        topics_en: "Tools Introduction, System Development, Database Implementation, UI Implementation, Programming Implementation",
        file: "assets/certificates/02_Dasar_Pembuatan_Aplikasi_Web_2026.pdf"
    },
    {
        cat: "web",
        badge_id: "Pelatihan Analisis & Desain Web",
        badge_en: "Web Design & Analysis Training",
        title_id: "Dasar Perancangan Aplikasi Web",
        title_en: "Basic Web Application Design",
        date_id: "22 – 27 September 2025",
        date_en: "September 22 – 27, 2025",
        topics_id: "Pengenalan Aplikasi Web, Analisis Sistem, Perancangan Database, Perancangan User Interface, Penggunaan PHP & XAMPP",
        topics_en: "Web App Introduction, System Analysis, Database Design, User Interface Design, Using PHP & XAMPP",
        file: "assets/certificates/03_Dasar_Perancangan_Aplikasi_Web_2025.pdf"
    },
    {
        cat: "web",
        badge_id: "Pelatihan Backend & Bahasa Go",
        badge_en: "Backend & Golang Training",
        title_id: "Pemrograman Go untuk Tingkat Menengah",
        title_en: "Go-Lang for Intermediate",
        date_id: "18 Agustus 2025",
        date_en: "August 18, 2025",
        topics_id: "TDD & Unit Test, Function & Method, SQL pada Go, HTTP Request pada Go, Polymer Data Binding & Layout, Deployment",
        topics_en: "Unit Test & TDD, Function & Method, SQL in Go, HTTP Request in Go, Polymer Data Binding & Styling, Deployment",
        file: "assets/certificates/04_Pemrograman_Go_Tingkat_Menengah_2025.pdf"
    },
    {
        cat: "web",
        badge_id: "Pelatihan Pemrograman Go",
        badge_en: "Golang Programming Training",
        title_id: "Pemrograman Go untuk Tingkat Pemula",
        title_en: "Go-Lang for Beginner",
        date_id: "19 Agustus 2024",
        date_en: "August 19, 2024",
        topics_id: "Konsep Dasar Go, Variabel & Tipe Data, Perulangan & Kondisi, Struct/Pointer/Slice/Map, Go Web Server, JSON & Polymer",
        topics_en: "Fundamental Go Concepts, Variables & Data Types, Loops & Conditions, Struct/Pointer/Slice/Map, Go Web Server & JSON",
        file: "assets/certificates/06_Pemrograman_Go_Tingkat_Pemula_2024.pdf"
    },
    {
        cat: "web",
        badge_id: "Pelatihan Fundamental Web",
        badge_en: "Web Fundamental Training",
        title_id: "Dasar Pemrograman Berbasis Web",
        title_en: "Fundamental Web Programming",
        date_id: "21 Agustus 2023",
        date_en: "August 21, 2023",
        topics_id: "Pengantar Pemrograman Web & Go, Struktur Kontrol Go, J2EE/Servlet/JSP, .NET Framework & C#, ASP.NET & Application State",
        topics_en: "Web & Go Introduction, Go Control Structures, J2EE/Servlet/JSP, .NET Framework & C#, ASP.NET & Application State",
        file: "assets/certificates/09_Dasar_Pemrograman_Berbasis_Web_2023.pdf"
    },
    {
        cat: "db",
        badge_id: "Pelatihan Database Enterprise",
        badge_en: "Enterprise Database Training",
        title_id: "Oracle untuk Tingkat Menengah",
        title_en: "Oracle for Intermediate",
        date_id: "24 Februari 2025",
        date_en: "February 24, 2025",
        topics_id: "Mengelola Tabel, Penanganan Constraint, Membuat View, Multi-Table Query, Sub Query, Explicit Cursors, Handling Exception",
        topics_en: "Create & Manage Tables, Constraints, Views, Multi-Table Queries, Subqueries, Explicit Cursors, Exception Handling",
        file: "assets/certificates/05_Oracle_Tingkat_Menengah_2025.pdf"
    },
    {
        cat: "db",
        badge_id: "Pelatihan Database & PL/SQL",
        badge_en: "Database & PL/SQL Training",
        title_id: "Oracle untuk Tingkat Pemula",
        title_en: "Oracle for Beginner",
        date_id: "19 Februari 2024",
        date_en: "February 19, 2024",
        topics_id: "Instalasi Oracle 11g, Pembuatan Database & User, Single-Row Functions, Pengenalan PL/SQL, Variabel & Interaksi Server",
        topics_en: "Oracle 11g Installation, Database & User Creation, Single-Row Functions, PL/SQL Intro, Variables & Server Interaction",
        file: "assets/certificates/08_Oracle_Tingkat_Pemula_2024.pdf"
    },
    {
        cat: "db",
        badge_id: "Pelatihan RDBMS Multi-Platform",
        badge_en: "Multi-Platform RDBMS Training",
        title_id: "Dasar Sistem Manajemen Basis Data",
        title_en: "Fundamental DBMS",
        date_id: "20 Februari 2023",
        date_en: "February 20, 2023",
        topics_id: "Konsep Database Relasional, DDL/DML & Select pada MySQL, DDL/DML pada SQL Server, serta DDL/DML pada Oracle",
        topics_en: "Relational Database Concepts, DDL/DML & Select in MySQL, DDL/DML in SQL Server, and DDL/DML in Oracle",
        file: "assets/certificates/10_Dasar_Sistem_Manajemen_Basis_Data_2023.pdf"
    },
    {
        cat: "net",
        badge_id: "Workshop Jaringan & IT Support",
        badge_en: "Networking & IT Support Workshop",
        title_id: "Instalasi LAN Nirkabel (Wireless LAN)",
        title_en: "Introduction to Wireless LAN Installation",
        date_id: "16 Mei 2024",
        date_en: "May 16, 2024",
        topics_id: "Pengenalan LAN, Pengenalan Teknologi Nirkabel (Wireless), Pengenalan Protokol TCP/IP, Konfigurasi & Instalasi LAN Nirkabel",
        topics_en: "Introduction to LAN, Wireless Technology Fundamentals, TCP/IP Protocol Basics, Wireless LAN Configuration & Installation",
        file: "assets/certificates/07_Workshop_Instalasi_LAN_Nirkabel_2024.pdf"
    },
    {
        cat: "net",
        badge_id: "Evaluasi Potensi Akademik",
        badge_en: "Cognitive & Aptitude Assessment",
        title_id: "Sertifikat Aptitude Test Universitas Gunadarma",
        title_en: "Universitas Gunadarma Aptitude Test Certificate",
        date_id: "09 Juli 2026",
        date_en: "July 9, 2026",
        topics_id: "Evaluasi Kemampuan Berpikir Abstrak, Penalaran Logika, dan Kemampuan Mengaplikasikan Aturan Logis untuk Kesimpulan",
        topics_en: "Assessment of Abstract Thinking, Logical Reasoning, and Analytical Conclusion Formulation",
        file: "assets/certificates/01_Sertifikat_Aptitude_Test_2026.pdf"
    }
];

// 4. Data Keahlian Bisnis & Teknis (Lucide Icons)
const techSkills = [
    // Business Analysis, QA & Networking
    { name: "Salesforce CRM", category: "analysis", level: "Active Use", desc_id: "Testing Pengembangan, Migrasi & Validasi Data", desc_en: "In-Dev Testing, Data Migration & Validation", icon: "cloud", accent: "emerald" },
    { name: "SIT, UAT & Functional Testing", category: "analysis", level: "Advanced", desc_id: "Skenario Uji, Defect Logging & Validasi SDLC", desc_en: "Test Cases, Defect Logging & SDLC Validation", icon: "shield-check", accent: "emerald" },
    { name: "Business & System Analysis", category: "analysis", level: "Advanced", desc_id: "Pemetaan Alur Bisnis, Requirement, UML & ERD", desc_en: "Workflow Mapping, Requirements, UML & ERD", icon: "git-branch", accent: "emerald" },
    { name: "Project Management", category: "analysis", level: "Advanced", desc_id: "Kepemimpinan Tim, Timeline & Presentasi Klien", desc_en: "Team Leadership, Timelines & Client Pitching", icon: "clipboard-list", accent: "emerald" },
    { name: "Microsoft Excel", category: "analysis", level: "Advanced", desc_id: "Pemetaan, Rekonsiliasi & Validasi Data", desc_en: "Data Mapping, Reconciliation & Validation", icon: "table-2", accent: "emerald" },
    { name: "Wireless LAN & TCP/IP", category: "analysis", level: "Intermediate", desc_id: "Konfigurasi Jaringan Komputer & IT Support", desc_en: "Computer Networking & IT Technical Support", icon: "wifi", accent: "emerald" },

    // Backend
    { name: "PHP (8+ / PDO)", category: "backend", level: "Advanced", desc_id: "Pengembangan Backend Utama & OOP", desc_en: "Core Backend Development & OOP", icon: "server", accent: "indigo" },
    { name: "Laravel", category: "backend", level: "Advanced", desc_id: "Full Stack MVC Web Framework", desc_en: "Full Stack MVC Web Framework", icon: "layers", accent: "indigo" },
    { name: "Go (Golang)", category: "backend", level: "Intermediate", desc_id: "REST HTTP, SQL & Unit Testing (TDD)", desc_en: "REST HTTP, SQL & Unit Testing (TDD)", icon: "terminal", accent: "indigo" },
    { name: "REST API & Gemini API", category: "backend", level: "Advanced", desc_id: "Integrasi JSON, Endpoint & Layanan AI", desc_en: "JSON Endpoints & AI API Integration", icon: "plug-zap", accent: "indigo" },

    // Frontend
    { name: "JavaScript (ES6+)", category: "frontend", level: "Advanced", desc_id: "DOM, Fetch API & Interaktivitas Web", desc_en: "DOM, Fetch API & Web Interactivity", icon: "zap", accent: "cyan" },
    { name: "React.js", category: "frontend", level: "Intermediate", desc_id: "Pengembangan Antarmuka Berbasis Komponen", desc_en: "Component-Based UI Engineering", icon: "atom", accent: "cyan" },
    { name: "Next.js", category: "frontend", level: "Intermediate", desc_id: "Framework React Modern & Routing", desc_en: "Modern React Framework & Routing", icon: "layout-grid", accent: "cyan" },
    { name: "HTML5 & CSS3", category: "frontend", level: "Advanced", desc_id: "Semantic Web & Mobile Usability", desc_en: "Semantic Web & Mobile Usability", icon: "code-2", accent: "cyan" },
    { name: "Tailwind CSS", category: "frontend", level: "Advanced", desc_id: "Utility-First Modern UI Styling", desc_en: "Utility-First Modern UI Styling", icon: "wind", accent: "cyan" },
    { name: "Bootstrap 5", category: "frontend", level: "Advanced", desc_id: "Responsive Grid & Komponen UI", desc_en: "Responsive Grid & UI Components", icon: "columns-3", accent: "cyan" },

    // Database
    { name: "MySQL", category: "database", level: "Advanced", desc_id: "Relational DB, Normalisasi & Query", desc_en: "Relational DB, Normalization & Querying", icon: "database", accent: "indigo" },
    { name: "Oracle (PL/SQL)", category: "database", level: "Intermediate", desc_id: "Views, Multi-Table Query, Cursors & Exception", desc_en: "Views, Multi-Table Queries, Cursors & Exceptions", icon: "hard-drive", accent: "indigo" },
    { name: "SQL Server", category: "database", level: "Intermediate", desc_id: "DDL, DML & Relasional Enterprise", desc_en: "DDL, DML & Enterprise Relational Schema", icon: "server-cog", accent: "indigo" },
    { name: "phpMyAdmin & XAMPP", category: "database", level: "Advanced", desc_id: "Local Server & Administrasi Basis Data", desc_en: "Local Server & DB Administration", icon: "wrench", accent: "indigo" },

    // Tools & Design
    { name: "Git & GitHub", category: "tools", level: "Advanced", desc_id: "Version Control & Kolaborasi Kode", desc_en: "Version Control & Code Collaboration", icon: "git-merge", accent: "slate" },
    { name: "Postman", category: "tools", level: "Advanced", desc_id: "Pengujian & Debugging REST API", desc_en: "REST API Testing & Debugging", icon: "send", accent: "slate" },
    { name: "Draw.io & Figma", category: "tools", level: "Intermediate", desc_id: "Flowchart, Struktur Navigasi & Mockup UI", desc_en: "Flowcharts, Navigation Flows & UI Mockups", icon: "pen-tool", accent: "slate" },
    { name: "Visual Studio Code", category: "tools", level: "Advanced", desc_id: "Lingkungan Pengembangan & Debugging", desc_en: "Development & Debugging Environment", icon: "laptop", accent: "slate" },
    { name: "Google AI Studio", category: "tools", level: "Advanced", desc_id: "Prompt Engineering & Integrasi AI", desc_en: "Prompt Engineering & AI Integration", icon: "sparkles", accent: "slate" }
];

let currentLang = localStorage.getItem("portfolio_lang") === "en" ? "en" : "id";
let activeSkillCat = "all";
let activeCertCat = "all";
let currentLightboxIdx = 0;

// Helper warna ikon skill
function getAccentClasses(accent) {
    if (accent === "emerald") return "bg-emerald-500/15 border-emerald-500/30 text-emerald-400";
    if (accent === "cyan") return "bg-cyan-500/15 border-cyan-500/30 text-cyan-400";
    if (accent === "indigo") return "bg-indigo-500/15 border-indigo-500/30 text-indigo-400";
    return "bg-slate-800/90 border-slate-700/80 text-slate-200";
}

// Render Skill Filter Buttons dengan hitungan dinamis
function renderSkillFilters() {
    const bar = document.getElementById("skills-filter-bar");
    if (!bar) return;

    const counts = {
        all: techSkills.length,
        analysis: techSkills.filter(s => s.category === "analysis").length,
        backend: techSkills.filter(s => s.category === "backend").length,
        frontend: techSkills.filter(s => s.category === "frontend").length,
        database: techSkills.filter(s => s.category === "database").length,
        tools: techSkills.filter(s => s.category === "tools").length
    };

    const categories = [
        { key: "all", label_id: `Semua (${counts.all})`, label_en: `All (${counts.all})` },
        { key: "analysis", label_id: `Bisnis, QA & Jaringan (${counts.analysis})`, label_en: `Business, QA & Net (${counts.analysis})` },
        { key: "backend", label_id: `Backend (${counts.backend})`, label_en: `Backend (${counts.backend})` },
        { key: "frontend", label_id: `Frontend (${counts.frontend})`, label_en: `Frontend (${counts.frontend})` },
        { key: "database", label_id: `Database (${counts.database})`, label_en: `Database (${counts.database})` },
        { key: "tools", label_id: `Tools & Desain (${counts.tools})`, label_en: `Tools & Design (${counts.tools})` }
    ];

    bar.innerHTML = categories.map(c => `
        <button onclick="filterSkills('${c.key}')" type="button"
            class="skill-filter-btn filter-btn ${activeSkillCat === c.key ? "active" : ""} px-3.5 py-1.5 rounded-full text-xs font-semibold border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 transition-all">
            ${currentLang === "id" ? c.label_id : c.label_en}
        </button>
    `).join("");
}

// Render Tech & Business Skills Grid
function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;
    const filtered = activeSkillCat === "all"
        ? techSkills
        : techSkills.filter(s => s.category === activeSkillCat);

    grid.innerHTML = filtered.map(skill => `
        <div class="bento-card p-4 flex items-start gap-3.5 group">
            <div class="w-11 h-11 rounded-xl border ${getAccentClasses(skill.accent)} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                <i data-lucide="${skill.icon}" class="w-5 h-5"></i>
            </div>
            <div class="min-w-0 flex-1">
                <div class="flex items-start justify-between gap-2">
                    <h4 class="font-bold text-white text-sm leading-snug">${skill.name}</h4>
                    <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${skill.level === "Active Use" ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30" : "bg-indigo-500/15 text-indigo-300 border border-indigo-500/30"}">
                        ${skill.level}
                    </span>
                </div>
                <p class="text-xs text-slate-400 mt-1 leading-relaxed">
                    ${currentLang === "id" ? skill.desc_id : skill.desc_en}
                </p>
            </div>
        </div>
    `).join("");
    if (window.lucide) lucide.createIcons();
}

// Render 8 Additional PKM Documentation Photos Grid (Index 1..8 — tanpa duplikasi foto #1)
function renderPkmGallery() {
    const container = document.getElementById("pkm-gallery-grid");
    if (!container) return;

    const additionalPhotos = pkmPhotos.slice(1);
    container.innerHTML = additionalPhotos.map((item, offset) => {
        const realIdx = offset + 1;
        return `
        <div onclick="openLightbox(${realIdx})" class="gallery-thumb rounded-xl border border-slate-800 bg-slate-900/60 aspect-[4/3] group">
            <img src="${item.src}" alt="${currentLang === "id" ? item.title_id : item.title_en}" loading="lazy" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/35 to-transparent p-3 flex flex-col justify-end opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                <span class="text-[10px] font-semibold text-emerald-400 uppercase tracking-wider line-clamp-1">
                    ${currentLang === "id" ? item.date_id : item.date_en}
                </span>
                <h5 class="text-[11px] font-bold text-white leading-snug mt-0.5 line-clamp-2">
                    ${currentLang === "id" ? item.title_id : item.title_en}
                </h5>
            </div>
        </div>
        `;
    }).join("");
}

// Lightbox Functions
window.openLightbox = function (index) {
    currentLightboxIdx = index;
    updateLightboxContent();
    const modal = document.getElementById("lightbox-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
};

window.closeLightbox = function () {
    const modal = document.getElementById("lightbox-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "auto";
};

window.handleLightboxBackdrop = function (e) {
    if (e.target && e.target.id === "lightbox-modal") {
        closeLightbox();
    }
};

window.changeLightboxSlide = function (step) {
    currentLightboxIdx = (currentLightboxIdx + step + pkmPhotos.length) % pkmPhotos.length;
    updateLightboxContent();
};

function updateLightboxContent() {
    const item = pkmPhotos[currentLightboxIdx];
    document.getElementById("lightbox-img").src = item.src;
    const dateLabel = currentLang === "id" ? item.date_id : item.date_en;
    document.getElementById("lightbox-date").textContent = `${dateLabel}  •  (${currentLightboxIdx + 1} / ${pkmPhotos.length})`;
    document.getElementById("lightbox-title").textContent = currentLang === "id" ? item.title_id : item.title_en;
    document.getElementById("lightbox-desc").textContent = currentLang === "id" ? item.desc_id : item.desc_en;
}

// Accordion Toggle for 8 SKKNI Units
window.toggleLspUnits = function () {
    const panel = document.getElementById("lsp-units-panel");
    const btn = document.getElementById("lsp-accordion-btn");
    const icon = document.getElementById("lsp-accordion-icon");
    const label = document.getElementById("lsp-accordion-label");
    if (!panel || !btn) return;

    const isHidden = panel.classList.toggle("hidden");
    btn.setAttribute("aria-expanded", String(!isHidden));
    if (icon) icon.style.transform = isHidden ? "rotate(0deg)" : "rotate(180deg)";
    if (label) {
        if (isHidden) {
            label.setAttribute("data-id", "Lihat Rincian 8 Unit Kompetensi SKKNI");
            label.setAttribute("data-en", "View Details of 8 SKKNI Competency Units");
            label.textContent = currentLang === "id"
                ? "Lihat Rincian 8 Unit Kompetensi SKKNI"
                : "View Details of 8 SKKNI Competency Units";
        } else {
            label.setAttribute("data-id", "Sembunyikan Rincian 8 Unit Kompetensi SKKNI");
            label.setAttribute("data-en", "Hide Details of 8 SKKNI Competency Units");
            label.textContent = currentLang === "id"
                ? "Sembunyikan Rincian 8 Unit Kompetensi SKKNI"
                : "Hide Details of 8 SKKNI Competency Units";
        }
    }
};

// Render LSP 8 Units Table
function renderLspUnits() {
    const tbody = document.getElementById("lsp-units-tbody");
    if (!tbody) return;
    tbody.innerHTML = lspUnits.map((u, i) => `
        <tr class="border-b border-slate-800/80 hover:bg-slate-800/40 transition-colors">
            <td class="py-2.5 px-3 text-xs text-slate-400 font-mono">${i + 1}</td>
            <td class="py-2.5 px-3 text-xs font-mono text-indigo-300 font-semibold">${u.code}</td>
            <td class="py-2.5 px-3 text-xs text-slate-200">${currentLang === "id" ? u.id : u.en}</td>
            <td class="py-2.5 px-3 text-xs text-slate-400 hidden sm:table-cell">${currentLang === "id" ? u.date_id : u.date_en}</td>
            <td class="py-2.5 px-3 text-right">
                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    ✓ ${currentLang === "id" ? "Kompeten" : "Competent"}
                </span>
            </td>
        </tr>
    `).join("");
}

// Render Certificate Filter Buttons dengan hitungan dinamis
function renderCertFilters() {
    const bar = document.getElementById("certs-filter-bar");
    if (!bar) return;

    const counts = {
        all: certificatesData.length,
        web: certificatesData.filter(c => c.cat === "web").length,
        db: certificatesData.filter(c => c.cat === "db").length,
        net: certificatesData.filter(c => c.cat === "net").length
    };

    const categories = [
        { key: "all", label_id: `Semua (${counts.all} PDF)`, label_en: `All (${counts.all} PDFs)` },
        { key: "web", label_id: `Web & Golang (${counts.web})`, label_en: `Web & Golang (${counts.web})` },
        { key: "db", label_id: `Oracle & DBMS (${counts.db})`, label_en: `Oracle & DBMS (${counts.db})` },
        { key: "net", label_id: `Bahasa Inggris, LAN & Aptitude (${counts.net})`, label_en: `English, LAN & Aptitude (${counts.net})` }
    ];

    bar.innerHTML = categories.map(c => `
        <button onclick="filterCerts('${c.key}')" type="button"
            class="cert-filter-btn filter-btn ${activeCertCat === c.key ? "active" : ""} px-3.5 py-1.5 rounded-full text-xs font-semibold border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 transition-all">
            ${currentLang === "id" ? c.label_id : c.label_en}
        </button>
    `).join("");
}

// Render 11 Official Certificates Grid
function renderCertificates() {
    const container = document.getElementById("certificates-grid");
    if (!container) return;
    const filtered = activeCertCat === "all"
        ? certificatesData
        : certificatesData.filter(c => c.cat === activeCertCat);

    container.innerHTML = filtered.map(cert => `
        <div class="bento-card p-5 flex flex-col justify-between">
            <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                    <span class="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                        ${currentLang === "id" ? cert.badge_id : cert.badge_en}
                    </span>
                    <span class="text-[11px] font-mono text-slate-400">
                        ${currentLang === "id" ? "Sertifikat Resmi" : "Official PDF"}
                    </span>
                </div>
                <h4 class="text-base font-bold text-white leading-snug">
                    ${currentLang === "id" ? cert.title_id : cert.title_en}
                </h4>
                <p class="text-xs text-emerald-400 font-medium mt-1">
                    ${cert.issuer || "Universitas Gunadarma"} • ${currentLang === "id" ? cert.date_id : cert.date_en}
                </p>
                <p class="text-xs text-slate-400 mt-3 leading-relaxed">
                    <strong class="text-slate-300">${currentLang === "id" ? "Materi:" : "Subjects:"}</strong>
                    ${currentLang === "id" ? cert.topics_id : cert.topics_en}
                </p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <span class="text-[11px] text-slate-400 inline-flex items-center gap-1">
                    <i data-lucide="shield-check" class="w-3.5 h-3.5 text-emerald-400"></i>
                    ${currentLang === "id" ? (cert.verified_id || "Tersertifikasi Elektronik") : (cert.verified_en || "Digitally Signed")}
                </span>
                <a href="${cert.file}" target="_blank" class="text-xs font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1.5 transition-colors">
                    <span>${currentLang === "id" ? "Lihat PDF Asli" : "View Official PDF"}</span>
                    <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                </a>
            </div>
        </div>
    `).join("");
    if (window.lucide) lucide.createIcons();
}

// Language Switcher Logic (ID <-> EN + localStorage)
window.setLanguage = function (lang) {
    currentLang = lang === "en" ? "en" : "id";
    localStorage.setItem("portfolio_lang", currentLang);
    document.documentElement.lang = currentLang;

    const btnId = document.getElementById("lang-btn-id");
    const btnEn = document.getElementById("lang-btn-en");
    if (btnId && btnEn) {
        if (currentLang === "id") {
            btnId.className = "px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-600 text-white transition-all";
            btnEn.className = "px-2.5 py-1 rounded-full text-xs font-semibold text-slate-400 hover:text-white transition-all";
        } else {
            btnEn.className = "px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-600 text-white transition-all";
            btnId.className = "px-2.5 py-1 rounded-full text-xs font-semibold text-slate-400 hover:text-white transition-all";
        }
    }

    document.querySelectorAll("[data-id]").forEach(el => {
        const text = currentLang === "id" ? el.getAttribute("data-id") : el.getAttribute("data-en");
        if (text !== null) {
            el.innerHTML = text;
        }
    });

    document.querySelectorAll("[data-placeholder-id]").forEach(el => {
        el.placeholder = currentLang === "id"
            ? el.getAttribute("data-placeholder-id")
            : el.getAttribute("data-placeholder-en");
    });

    renderSkillFilters();
    renderSkills();
    renderPkmGallery();
    renderLspUnits();
    renderCertFilters();
    renderCertificates();
    if (window.lucide) lucide.createIcons();
};

// Filter Handlers
window.filterSkills = function (cat) {
    activeSkillCat = cat;
    renderSkillFilters();
    renderSkills();
};

window.filterCerts = function (cat) {
    activeCertCat = cat;
    renderCertFilters();
    renderCertificates();
};

// Mobile Menu Drawer Handlers
window.toggleMobileMenu = function (e) {
    if (e) e.stopPropagation();
    const menu = document.getElementById("mobile-menu");
    if (!menu) return;
    menu.classList.toggle("hidden");
};

window.closeMobileMenu = function () {
    const menu = document.getElementById("mobile-menu");
    if (menu && !menu.classList.contains("hidden")) {
        menu.classList.add("hidden");
    }
};

// Toggle CV Dropdown
window.toggleCvMenu = function (e) {
    e.stopPropagation();
    const menu = document.getElementById("cv-dropdown-menu");
    if (menu) menu.classList.toggle("hidden");
};

document.addEventListener("click", (e) => {
    const cvMenu = document.getElementById("cv-dropdown-menu");
    if (cvMenu && !cvMenu.classList.contains("hidden")) {
        cvMenu.classList.add("hidden");
    }
    const mobileMenu = document.getElementById("mobile-menu");
    const mobileBtn = document.getElementById("mobile-menu-btn");
    if (mobileMenu && !mobileMenu.classList.contains("hidden") && !mobileMenu.contains(e.target) && (!mobileBtn || !mobileBtn.contains(e.target))) {
        mobileMenu.classList.add("hidden");
    }
});

// Copy Email Helper
window.copyEmailAddress = function () {
    navigator.clipboard.writeText("rizkyms123@gmail.com");
    const toast = document.getElementById("copy-toast");
    if (!toast) return;
    toast.classList.remove("hidden");
    setTimeout(() => {
        toast.classList.add("hidden");
    }, 2600);
};

// Smart Contact Form Handler (ID / EN Localized)
window.handleContactSubmit = function (e) {
    e.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const company = document.getElementById("contact-company").value.trim();
    const role = document.getElementById("contact-role").value;
    const message = document.getElementById("contact-message").value.trim();
    const channel = document.querySelector('input[name="send_channel"]:checked').value;

    const subject = currentLang === "id"
        ? `[Portofolio Web] Diskusi ${role} - ${name} (${company || "Personal"})`
        : `[Portfolio Web] ${role} Opportunity - ${name} (${company || "Personal"})`;

    const bodyText = currentLang === "id"
        ? `Halo Rizky Maulana Saputra,\n\nSaya ${name}${company ? " dari " + company : ""}.\nTopik / Posisi: ${role}\n\nPesan:\n${message}\n\nTerima kasih.`
        : `Hello Rizky Maulana Saputra,\n\nMy name is ${name}${company ? " from " + company : ""}.\nTopic / Role: ${role}\n\nMessage:\n${message}\n\nBest regards.`;

    if (channel === "whatsapp") {
        const waUrl = `https://wa.me/6285697992400?text=${encodeURIComponent(bodyText)}`;
        window.open(waUrl, "_blank");
    } else {
        const mailtoUrl = `mailto:rizkyms123@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
        window.location.href = mailtoUrl;
    }
};

// Initialize on DOM Content Loaded
document.addEventListener("DOMContentLoaded", () => {
    setLanguage(currentLang);

    // Keyboard navigation for Lightbox
    document.addEventListener("keydown", (e) => {
        const modal = document.getElementById("lightbox-modal");
        if (modal && !modal.classList.contains("hidden")) {
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowRight") changeLightboxSlide(1);
            if (e.key === "ArrowLeft") changeLightboxSlide(-1);
        }
    });
});
