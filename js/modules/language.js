const STORAGE_KEY = "portfolio-language";

const translations = {
  vi: {
    "meta.title": "Phạm Thanh Nhân | System/Network Admin & SOC Analyst",
    "meta.description": "Portfolio cá nhân của Phạm Thanh Nhân — Chuyên ngành An ninh mạng HUFLIT, định hướng System/Network Admin & SOC Analyst.",
    "app.noscript": "Vui lòng bật JavaScript để hiển thị các thành phần của trang portfolio.",
    "app.fileNotice": "Dự án sử dụng ES Modules và các thành phần HTML tách rời. Vui lòng chạy qua máy chủ HTTP thay vì mở trực tiếp bằng file://.",
    "nav.home": "Trang chủ",
    "nav.projects": "Dự án",
    "nav.skills": "Kỹ năng",
    "nav.about": "Giới thiệu",
    "nav.contact": "Liên hệ",
    "nav.aria": "Điều hướng chính",
    "theme.switch": "Chuyển đổi giao diện Sáng/Tối",
    "theme.title": "Chuyển đổi Sáng/Tối",
    "language.switch": "Chuyển ngôn ngữ sang English",
    "mobile.open": "Mở menu điều hướng",
    "hero.greeting": "Xin chào, tôi là",
    "hero.role": "Quản trị Hệ thống/Mạng & SOC Analyst",
    "hero.edu": "Khoa Công nghệ Thông tin — Chuyên ngành An ninh mạng • Đại học Ngoại ngữ - Tin học TP.HCM (HUFLIT)",
    "hero.bio": "Sinh viên chuyên ngành An ninh mạng tại HUFLIT, định hướng System / Network Administration. Có kinh nghiệm thực hành về VPN, thiết kế mạng, Windows/Linux services và Threat Hunting với Wazuh SIEM/XDR, đồng thời quan tâm đến vai trò SOC Analyst.",
    "hero.projects": "Xem dự án",
    "hero.contact": "Liên hệ",
    "hero.socials": "Liên kết mạng xã hội",
    "hero.avatarAlt": "Ảnh đại diện của Phạm Thanh Nhân",
    "highlights.eyebrow": "Technical Highlights",
    "highlights.title": "Năng lực trọng tâm",
    "highlights.primary": "Primary",
    "highlights.primaryTitle": "System & Network Administration",
    "highlights.primaryText": "Thiết kế mạng, VPN, routing, Windows/Linux services và phân quyền truy cập.",
    "highlights.secondary": "Secondary",
    "highlights.secondaryTitle": "Security Operations / SOC",
    "highlights.secondaryText": "Thu thập log, threat hunting, phân tích sự kiện và detection engineering.",
    "highlights.cross": "Cross-cutting",
    "highlights.crossTitle": "An ninh hệ thống",
    "highlights.crossText": "Áp dụng nguyên tắc least privilege, kiểm tra cấu hình và phân tích khả năng truy cập.",
    "projects.eyebrow": "Hạ tầng · SOC · Dự án thực hành",
    "projects.title": "Dự án",
    "projects.desc": "Hai dự án được trình bày nổi bật, cùng các đồ án khác trong Project Archive.",
    "projects.filterAria": "Lọc đồ án theo lĩnh vực",
    "projects.all": "Tất cả",
    "projects.security": "An ninh mạng",
    "projects.network": "Mạng & Hệ thống",
    "projects.cloud": "Cloud",
    "projects.featuredEyebrow": "Featured Projects",
    "projects.featuredTitle": "Dự án nổi bật",
    "projects.archiveEyebrow": "Project Archive",
    "projects.archiveTitle": "Các dự án khác",
    "projects.overview": "Xem tổng quan",
    "projects.report": "Báo cáo PDF ↗",
    "projects.imageAlt": "Sơ đồ minh họa cho dự án",
    "skills.eyebrow": "Skills Matrix",
    "skills.title": "Kỹ năng & Công nghệ",
    "skills.desc": "Danh mục công nghệ dựa trên nội dung đồ án và lab đã thực hành.",
    "skills.socTitle": "SOC & An ninh mạng",
    "skills.networkTitle": "Mạng & Hạ tầng doanh nghiệp",
    "skills.systemTitle": "Quản trị Hệ thống (Linux & Windows)",
    "skills.cloudTitle": "Cloud & Phát triển Web",
    "skills.practiced": "Đã thực hành",
    "about.eyebrow": "About & Education",
    "about.title": "Định hướng học thuật và nghề nghiệp",
    "about.p1": "Phạm Thanh Nhân là sinh viên chuyên ngành An ninh mạng tại HUFLIT, tập trung phát triển năng lực cho hệ thống mạng, quản trị hệ thống và vận hành an ninh thông tin.",
    "about.p2": "Mục tiêu nghề nghiệp chính là System / Network Administration. Security Operations / SOC là hướng phát triển bổ sung, dựa trên thực hành Threat Hunting và phân tích log.",
    "about.school": "Trường",
    "about.faculty": "Khoa",
    "about.major": "Chuyên ngành",
    "about.id": "MSSV",
    "about.schoolValue": "Đại học Ngoại ngữ - Tin học TP.HCM (HUFLIT)",
    "about.facultyValue": "Công nghệ Thông tin",
    "about.majorValue": "An ninh mạng",
    "contact.eyebrow": "Kết nối công việc",
    "contact.title": "Liên hệ với tôi",
    "contact.desc": "Sẵn sàng trao đổi về cơ hội thực tập / làm việc ở vị trí System & Network Admin hoặc SOC Analyst.",
    "contact.direct": "Thông tin trực tiếp",
    "contact.text": "Phạm Thanh Nhân — MSSV: 23DH112416, Chuyên ngành An ninh mạng (HUFLIT). Bạn có thể liên hệ trực tiếp qua các kênh bên dưới.",
    "contact.email": "Email",
    "contact.github": "GitHub",
    "contact.copy": "Sao chép",
    "contact.copyAria": "Sao chép địa chỉ email",
    "contact.copied": "Đã sao chép!",
    "contact.copyFailed": "Không thể sao chép",
    "contact.actionTitle": "Gửi email trực tiếp",
    "contact.actionText": "Trao đổi về cơ hội thực tập, tuyển dụng hoặc các dự án kỹ thuật qua địa chỉ email được xác nhận bên dưới.",
    "footer.copy": "HUFLIT An ninh mạng.",
    "footer.top": "Lên đầu trang ↑",
    "modal.categoryYear": "Thời gian:",
    "modal.objective": "Mục tiêu",
    "modal.tags": "Công nghệ",
    "modal.steps": "Các bước thực nghiệm",
    "modal.pdf": "Xem báo cáo PDF",
    "modal.github": "Mã nguồn GitHub",
    "modal.close": "Đóng cửa sổ chi tiết"
  },
  en: {
    "meta.title": "Pham Thanh Nhan | System/Network Admin & SOC Analyst",
    "meta.description": "Personal portfolio of Pham Thanh Nhan — HUFLIT Cybersecurity, with a focus on System/Network Administration and SOC Analyst work.",
    "app.noscript": "Please enable JavaScript to display the portfolio components.",
    "app.fileNotice": "This project uses ES Modules and separate HTML components. Run it through an HTTP server instead of opening with file://.",
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.aria": "Primary navigation",
    "theme.switch": "Switch light/dark theme",
    "theme.title": "Switch light/dark theme",
    "language.switch": "Switch language to Vietnamese",
    "mobile.open": "Open navigation menu",
    "hero.greeting": "Hello, I'm",
    "hero.role": "System/Network Administrator & SOC Analyst",
    "hero.edu": "Faculty of Information Technology — Cybersecurity • Ho Chi Minh City University of Foreign Languages and Information Technology (HUFLIT)",
    "hero.bio": "Cybersecurity student at HUFLIT with a primary focus on System/Network Administration. Hands-on experience includes VPN, network design, Windows/Linux services and Threat Hunting with Wazuh SIEM/XDR, alongside an interest in SOC Analyst work.",
    "hero.projects": "View projects",
    "hero.contact": "Contact",
    "hero.socials": "Social links",
    "hero.avatarAlt": "Profile photo of Pham Thanh Nhan",
    "highlights.eyebrow": "Technical Highlights",
    "highlights.title": "Core strengths",
    "highlights.primary": "Primary",
    "highlights.primaryTitle": "System & Network Administration",
    "highlights.primaryText": "Network design, VPN, routing, Windows/Linux services and access control.",
    "highlights.secondary": "Secondary",
    "highlights.secondaryTitle": "Security Operations / SOC",
    "highlights.secondaryText": "Log collection, threat hunting, event analysis and detection engineering.",
    "highlights.cross": "Cross-cutting",
    "highlights.crossTitle": "System Security",
    "highlights.crossText": "Applying least privilege, reviewing configurations and analyzing access capabilities.",
    "projects.eyebrow": "Infrastructure · SOC · Practical projects",
    "projects.title": "Projects",
    "projects.desc": "Two featured projects, followed by other work in the Project Archive.",
    "projects.filterAria": "Filter projects by category",
    "projects.all": "All",
    "projects.security": "Cybersecurity",
    "projects.network": "Network & Systems",
    "projects.cloud": "Cloud",
    "projects.featuredEyebrow": "Featured Projects",
    "projects.featuredTitle": "Featured projects",
    "projects.archiveEyebrow": "Project Archive",
    "projects.archiveTitle": "Other projects",
    "projects.overview": "View overview",
    "projects.report": "PDF Report ↗",
    "projects.imageAlt": "Illustrative diagram for",
    "skills.eyebrow": "Skills Matrix",
    "skills.title": "Skills & Technologies",
    "skills.desc": "Technical areas based on completed projects and practical labs.",
    "skills.socTitle": "SOC & Cybersecurity",
    "skills.networkTitle": "Network & Enterprise Infrastructure",
    "skills.systemTitle": "System Administration (Linux & Windows)",
    "skills.cloudTitle": "Cloud & Web Development",
    "skills.practiced": "Practical experience",
    "about.eyebrow": "About & Education",
    "about.title": "Academic and career direction",
    "about.p1": "Pham Thanh Nhan is a Cybersecurity student at HUFLIT, developing practical skills in networking, system administration and security operations.",
    "about.p2": "The primary career goal is System/Network Administration. Security Operations/SOC is a complementary direction based on threat hunting and log analysis experience.",
    "about.school": "University",
    "about.faculty": "Faculty",
    "about.major": "Major",
    "about.id": "Student ID",
    "about.schoolValue": "Ho Chi Minh City University of Foreign Languages and Information Technology (HUFLIT)",
    "about.facultyValue": "Information Technology",
    "about.majorValue": "Cybersecurity",
    "contact.eyebrow": "Professional connection",
    "contact.title": "Contact Me",
    "contact.desc": "Open to internship and employment opportunities in System/Network Administration or SOC Analyst roles.",
    "contact.direct": "Direct information",
    "contact.text": "Pham Thanh Nhan — Student ID: 23DH112416, Cybersecurity at HUFLIT. You can reach me through the channels below.",
    "contact.email": "Email",
    "contact.github": "GitHub",
    "contact.copy": "Copy",
    "contact.copyAria": "Copy email address",
    "contact.copied": "Copied!",
    "contact.copyFailed": "Could not copy",
    "contact.actionTitle": "Send an Email",
    "contact.actionText": "Discuss internship opportunities, recruitment or technical projects through the confirmed email address below.",
    "footer.copy": "HUFLIT Cybersecurity.",
    "footer.top": "Back to top ↑",
    "modal.categoryYear": "Period:",
    "modal.objective": "Objective",
    "modal.tags": "Technologies",
    "modal.steps": "Implementation and Testing",
    "modal.pdf": "View PDF report",
    "modal.github": "GitHub source",
    "modal.close": "Close details"
  }
};

export function getCurrentLanguage() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "en" ? "en" : "vi";
}

export function getTranslation(key) {
  const language = getCurrentLanguage();
  return translations[language][key] || translations.vi[key] || key;
}

export function applyLanguage(root = document) {
  const language = getCurrentLanguage();
  document.documentElement.lang = language === "vi" ? "vi" : "en";
  document.title = getTranslation("meta.title");
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", getTranslation("meta.description"));

  if (window.location.protocol === "file:") {
    const appError = document.getElementById("app-error");
    if (appError) {
      appError.hidden = false;
      appError.textContent = getTranslation("app.fileNotice");
    }
  }

  root.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = getTranslation(key);
  });

  root.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = getTranslation(element.dataset.i18nPlaceholder);
  });

  root.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", getTranslation(element.dataset.i18nAria));
  });

  root.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.setAttribute("title", getTranslation(element.dataset.i18nTitle));
  });

  root.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = getTranslation(element.dataset.i18nAlt);
  });

  const languageButton = document.getElementById("language-toggle");
  if (languageButton) {
    languageButton.textContent = language === "vi" ? "EN" : "VI";
    languageButton.setAttribute("aria-label", getTranslation("language.switch"));
    languageButton.setAttribute("title", getTranslation("language.switch"));
  }
}

export function setLanguage(language) {
  const next = language === "en" ? "en" : "vi";
  localStorage.setItem(STORAGE_KEY, next);
  applyLanguage();
  window.dispatchEvent(new CustomEvent("languagechange", { detail: { language: next } }));
}

export function initLanguage() {
  applyLanguage();

  const languageButton = document.getElementById("language-toggle");
  if (languageButton) {
    languageButton.addEventListener("click", () => {
      setLanguage(getCurrentLanguage() === "vi" ? "en" : "vi");
    });
  }
}

const projectTranslations = {
  "threat-hunting-wazuh": {
    categoryLabel: "Cybersecurity",
    course: "Course: Threat Hunting • Instructor: MSc. Phan Gia Luong",
    title: "Threat Hunting & CVE-2019-11043 RCE Detection",
    shortDesc: "An isolated lab combining Nginx/PHP-FPM and Wazuh for log collection, exploitation tracing and detection-rule development.",
    objective: "Practise hypothesis-driven Threat Hunting with log analysis and Detection Engineering to investigate CVE-2019-11043 evidence.",
    tags: ["Wazuh SIEM/XDR", "Threat Hunting", "MITRE ATT&CK", "Nginx / PHP-FPM"],
    steps: [
      "Participated in an isolated lab using Kali Linux, Ubuntu, Nginx/PHP-FPM and Wazuh.",
      "Collected and analysed Nginx access, error and PHP-FPM logs.",
      "Practised querying suspicious events in Wazuh and correlating timestamps.",
      "Participated in building custom detection rules and mapping activity to MITRE ATT&CK.",
      "Documented false-positive limitations and additional testing needs."
    ]
  },
  "network-vpn-fault-tolerance": {
    categoryLabel: "Network & Systems",
    course: "Course: Network Administration • Instructor: MSc. Dinh Xuan Lam",
    title: "VPN & Multi-Branch Fault Tolerance",
    shortDesc: "Designed network topology and test cases for a multi-branch VPN/IPsec environment; WAN failover validation is not confirmed.",
    objective: "Design and simulate a two-branch network with Site-to-Site VPN, physical/logical topology and testing scenarios.",
    tags: ["VPN Site-to-Site IPsec", "GNS3 / Cisco IOS", "NTFS / Sharing"],
    steps: [
      "Designed physical and logical topology for a simulated company with two branches.",
      "Completed the VPN/Fault Tolerance work assigned to the owner in the report.",
      "Designed test cases for connectivity and file-sharing security.",
      "Handled the NTFS and Sharing tasks recorded in the responsibility table.",
      "Report conclusions are retained without claiming validated WAN failover."
    ]
  },
  "client-browser-security": {
    categoryLabel: "Cybersecurity",
    course: "Course: End-User Security",
    title: "Browser and Client-Side Web Security",
    shortDesc: "Client-side security work covering XSS, browser extension permissions and session cookie risks.",
    objective: "Understand client-side attack paths and evaluate practical defensive controls.",
    tags: ["Web Security / XSS", "Browser Extensions", "Cookie / CSP", "DVWA"],
    steps: ["Reviewed browser and client-side security scenarios.", "Analysed practical attack and mitigation concepts.", "Compiled defensive recommendations."]
  },
  "cloud-photo-sharing": {
    categoryLabel: "Cloud",
    course: "Course: Cloud Computing",
    title: "Cloud Photo-Sharing Website",
    shortDesc: "A photo-sharing application using object storage, CDN delivery and a Node.js web API.",
    objective: "Build and deploy a photo-sharing service with separated storage, application and database layers.",
    tags: ["AWS S3", "CloudFront", "AWS IAM", "Node.js / MongoDB"],
    steps: ["Configured private object storage and CDN delivery.", "Built the application API and database integration.", "Deployed and tested the web application."]
  },
  "security-policy-smb": {
    categoryLabel: "Cybersecurity",
    course: "Course: Security System Administration",
    title: "SMB Enterprise Security Policy",
    shortDesc: "Internal draft: the source report contains inconsistent pages and is not ready for public case-study rendering.",
    objective: "The source report is review-needed and has not been independently verified.",
    tags: ["VPN IPsec", "Group Policy", "NTFS", "DFS & ABE"],
    steps: ["Public case-study rendering is unavailable until the source report is corrected."]
  },
  "network-design-rangdong": {
    categoryLabel: "Network & Systems",
    course: "Course: Network System Design",
    title: "Multi-Branch IPsec VPN Data-Sharing Design",
    shortDesc: "A two-branch network design using Cisco IOS, IPsec VPN and Windows Server services.",
    objective: "Design secure data sharing between two branch locations.",
    tags: ["Cisco IOS", "IPsec", "Windows Server", "AD DS / SMB"],
    steps: ["Designed physical and logical topology.", "Configured a simulated IPsec VPN environment.", "Documented Windows Server and file-sharing implementation."]
  },
  "linux-mail-server-modoboa": {
    categoryLabel: "Network & Systems",
    course: "Course: Network Operating Systems",
    title: "Linux Mail Server with Modoboa",
    shortDesc: "A self-hosted mail platform using Ubuntu, Postfix, Dovecot and Modoboa.",
    objective: "Study and deploy a practical self-hosted mail server.",
    tags: ["Ubuntu 24.04", "Modoboa", "Postfix / Dovecot", "PostgreSQL"],
    steps: ["Prepared the Ubuntu server.", "Configured Modoboa, Postfix and Dovecot.", "Tested sending and receiving mail."]
  }
};

export function getLocalizedProject(project) {
  if (getCurrentLanguage() === "vi") return project;
  const translation = projectTranslations[project.id];
  if (!translation) return project;
  return {
    ...project,
    categoryLabel: translation.categoryLabel || project.categoryLabel,
    course: translation.course || project.course,
    title: translation.title || project.title,
    shortDesc: translation.shortDesc || project.shortDesc,
    objective: translation.objective || project.objective,
    tags: translation.tags || project.tags,
    steps: translation.steps || project.steps
  };
}
