/* ==========================================================================
   DỮ LIỆU 7 ĐỒ ÁN TRÍCH XUẤT TỪ THƯ MỤC assets/Exported/
   ========================================================================== */
export const PROJECTS = [
  {
    id: "threat-hunting-wazuh",
    categoryKey: "security",
    categoryLabel: "An ninh mạng",
    course:
      "Môn: Săn lùng các mối đe dọa (Threat Hunting) • GVHD: ThS. Phan Gia Lượng",
    period: "08/2026",
    title: "Săn lùng mối đe dọa & Phát hiện khai thác CVE-2019-11043",
    shortDesc:
      "Tái hiện lỗ hổng RCE CVE-2019-11043 trên Nginx/PHP-FPM trong lab cô lập, thu thập log bằng Wazuh SIEM/XDR, viết Hunting Query và Custom Detection Rule ánh xạ MITRE ATT&CK.",
    image: "assets/project-4.svg",
    tags: [
      "Wazuh SIEM/XDR",
      "Threat Hunting",
      "MITRE ATT&CK",
      "Nginx / PHP-FPM",
      "Docker",
      "Ubuntu / Kali"
    ],
    pdfFile: "Báo Cáo Đồ Án - - Săn lùng mối đe dọa - final.pdf",
    github: "",
    demo: "",
    objective:
      "Xây dựng quy trình Threat Hunting chủ động theo giả thuyết (hypothesis-driven) kết hợp Detection Engineering nhằm phát hiện dấu vết khai thác thực thi mã từ xa (RCE) CVE-2019-11043 qua Web Server Logs và backend PHP-FPM.",
    steps: [
      "Dựng môi trường lab cô lập trên VMware Workstation gồm máy Kali Linux (Attacker) và Ubuntu Server chạy Nginx/PHP-FPM + Wazuh (Agent, Manager, Indexer, Dashboard) bằng Docker.",
      "Bind mount Nginx access.log/error.log ra Ubuntu host, cấu hình Wazuh Agent (/var/ossec/etc/ossec.conf) thu thập và giải mã bằng web-accesslog decoder.",
      "Thực nghiệm kiểm tra và tái hiện CVE-2019-11043 bằng phuip-fpizdam; truy vấn dấu vết URL-encode, tham số PHP_VALUE/%0A trên Wazuh Discover và đối chiếu timestamp với PHP-FPM log.",
      "Xây dựng 3 Custom Detection Rules (ID 100110, 100111, 100112) kèm rule correlation theo tần suất (5 lần/60s cùng IP) và ánh xạ MITRE ATT&CK T1190 & T1059.004, xác minh Confirmed Threat."
    ]
  },
  {
    id: "client-browser-security",
    categoryKey: "security",
    categoryLabel: "An ninh mạng",
    course: "Môn: Bảo mật người dùng cuối • GVHD: ThS. Đỗ Phi Hưng",
    period: "29/07/2026",
    title: "Bảo mật trình duyệt và ứng dụng web phía Client",
    shortDesc:
      "Phân tích và thực nghiệm 3 kịch bản tấn công phía Client: Reflected XSS trên DVWA, Chrome Extension Manifest V3 thu thập lịch sử duyệt web ngầm và đánh cắp Session Cookie thiếu cờ HttpOnly.",
    image: "assets/project-3.svg",
    tags: [
      "Web Security / XSS",
      "Chrome Manifest V3",
      "Cookie (HttpOnly/SameSite)",
      "CSP",
      "DVWA",
      "Group Policy"
    ],
    pdfFile: "Báo Cáo Đồ Án - Bảo mật người dùng cuối.pdf",
    github: "",
    demo: "https://youtu.be/BwyXI3NRFZo?si=RIijpFCswfNSotVc",
    demoLabel: "Video Demo ↗",
    objective:
      "Làm rõ cơ chế rủi ro bảo mật phía trình duyệt và Client-side (XSS, lạm dụng quyền Browser Extension, rò rỉ Session Cookie), từ đó xây dựng bộ giải pháp phòng thủ nhiều lớp cho cá nhân và doanh nghiệp.",
    steps: [
      "Triển khai DVWA trên Kali Linux và máy nạn nhân Windows 10 trong mạng lab ảo VMware; chứng minh khai thác Reflected XSS thực thi mã JavaScript trái phép.",
      "Xây dựng Chrome Extension PoC chuẩn Manifest V3 (manifest.json + background.js) khai báo quyền history để trích xuất ngầm toàn bộ lịch sử duyệt web của người dùng.",
      "Mô phỏng đánh cắp PHPSESSID Cookie qua payload XSS gửi về listener Netcat (port 8000) khi ứng dụng web không cấu hình cờ HttpOnly.",
      "Đề xuất và tổng hợp biện pháp bảo vệ: Context-aware Output Encoding, Content Security Policy (CSP), cờ HttpOnly/Secure/SameSite, nguyên tắc Least Privilege và Group Policy Whitelist."
    ]
  },
  {
    id: "cloud-photo-sharing",
    categoryKey: "cloud",
    categoryLabel: "Cloud",
    course: "Môn: Điện toán đám mây • GVHD: ThS. Cao Tiến Thành",
    period: "30/07/2026",
    title: "Ứng dụng Cloud Computing xây dựng Website chia sẻ ảnh",
    shortDesc:
      "Hệ thống lưu trữ và phân phối hình ảnh theo kiến trúc 3 lớp sử dụng Amazon S3 (Private Bucket), CloudFront CDN (OAC), AWS IAM, Node.js/ExpressJS trên Render và MongoDB Atlas.",
    image: "assets/project-7.svg",
    tags: [
      "AWS S3",
      "CloudFront (OAC)",
      "AWS IAM",
      "Node.js / Express",
      "MongoDB Atlas",
      "JWT / RBAC"
    ],
    pdfFile: "Báo Cáo Đồ Án - Cloud Computing.pdf",
    github: "https://github.com/bruhitissosucc/CloudComputingProject",
    demo: "https://cloudcomputingproject-csnt.onrender.com/",
    demoLabel: "Live Web ↗",
    objective:
      "Thiết kế và triển khai hoàn chỉnh website chia sẻ ảnh áp dụng mô hình lưu trữ đối tượng bảo mật trên AWS Cloud, tách biệt tầng lưu trữ và phân phối nội dung nhằm tối ưu tốc độ, chi phí và an toàn truy cập.",
    steps: [
      "Thiết lập Amazon S3 Bucket ở chế độ riêng tư (Block Public Access), phân quyền tối thiểu qua AWS IAM và cấu hình Amazon CloudFront CDN với Origin Access Control (OAC) làm đầu mối HTTPS duy nhất.",
      "Xây dựng RESTful API bằng Node.js/ExpressJS (triển khai trên Render PaaS), dùng Multer đọc ảnh qua Memory Buffer và đẩy thẳng lên S3 bằng AWS SDK v3.",
      "Kết nối MongoDB Atlas (SCRAM-SHA-256) lưu metadata người dùng, ảnh và album cá nhân; tích hợp xác thực JWT + băm mật khẩu bcryptjs + phân quyền RBAC (User/Admin) chống lỗ hổng IDOR.",
      "Hoàn thiện giao diện web HTML/CSS/JS thuần (Minimalist Masonry Grid, thích ảnh, tạo album) và bàn giao sản phẩm chạy trực tuyến trên Internet."
    ]
  },
  {
    id: "security-policy-smb",
    categoryKey: "security",
    categoryLabel: "An ninh mạng",
    course: "Môn: Quản trị hệ thống bảo mật • GVHD: ThS. Đinh Xuân Lâm",
    period: "11/2025",
    title: "Xây dựng chính sách bảo mật cho doanh nghiệp nhỏ",
    shortDesc:
      "Thiết kế hạ tầng mạng phân hoạch IP theo bộ phận, thiết lập VPN Site-to-Site IPsec, đồng bộ dữ liệu DFS Replication với Access-Based Enumeration, phân quyền NTFS và Group Policy.",
    image: "assets/project-5.svg",
    tags: [
      "VPN IPsec",
      "Group Policy (GPO)",
      "NTFS / Share Permissions",
      "DFS & ABE",
      "Active Directory",
      "Subnetting"
    ],
    pdfFile: "Báo Cáo Đồ Án - Quản Trị Hệ Thống Bảo Mật - Final.pdf",
    github: "",
    demo: "",
    objective:
      "Xây dựng mô hình hạ tầng và chính sách bảo mật thực tiễn cho doanh nghiệp bán lẻ quy mô nhỏ (vừa bán trực tiếp vừa bán online), đảm bảo an toàn dữ liệu nội bộ, kiểm soát truy cập theo vai trò và tính sẵn sàng.",
    steps: [
      "Khảo sát quy trình vận hành (Quản lý, Bán hàng POS, Kho, Marketing, Camera IP) và phân hoạch dải IP tĩnh/động rõ ràng trên subnet /24.",
      "Cấu hình định tuyến và đường hầm VPN Site-to-Site IPsec (ISAKMP/AES-256) bảo vệ dữ liệu truyền giữa trụ sở và chi nhánh.",
      "Triển khai hai Domain Controller (DC1/DC2), cấu hình DFS Namespace & Replication kèm bật Access-Based Enumeration (ABE) để ẩn thư mục không thuộc quyền.",
      "Áp dụng kết hợp Share Permission + NTFS Permission và Group Policy (khóa tài khoản sau 3 lần đăng nhập sai trong 30 phút, chuẩn hóa giao diện làm việc)."
    ]
  },
  {
    id: "network-vpn-fault-tolerance",
    categoryKey: "network",
    categoryLabel: "Mạng & Hệ thống",
    course: "Môn: Quản trị mạng • GVHD: ThS. Đinh Xuân Lâm",
    period: "11/2025",
    title: "Dịch vụ VPN & Hệ thống Fault Tolerance đa chi nhánh",
    shortDesc:
      "Mô phỏng hạ tầng mạng doanh nghiệp 60 máy trạm (TP.HCM – Đà Lạt) trên GNS3 & VMware: triển khai VPN Site-to-Site IPsec, Multi-WAN Failover, Active-Active DC và DFS Replication.",
    image: "assets/project-6.svg",
    tags: [
      "Fault Tolerance",
      "VPN Site-to-Site IPsec",
      "GNS3 / Cisco IOS",
      "Multi-WAN Failover",
      "Windows Server DC",
      "DFS Replication"
    ],
    pdfFile: "Báo Cáo Đồ Án - Quản Trị Mạng - Final.pdf",
    github: "",
    demo: "",
    objective:
      "Nghiên cứu và triển khai đồng bộ giải pháp kết nối bảo mật (VPN Site-to-Site) kết hợp cơ chế chịu lỗi (Fault Tolerance / High Availability) giúp hệ thống doanh nghiệp nhiều chi nhánh hoạt động liên tục 24/7.",
    steps: [
      "Thiết kế sơ đồ mạng vật lý và logic cho công ty giả lập (Ân Nhân Tech — 2 chi nhánh TP.HCM & Đà Lạt, 60 máy trạm, 2 đường WAN dự phòng và 2 Domain Controller).",
      "Cấu hình định tuyến và thiết lập đường hầm VPN Site-to-Site IPsec (IKE/ESP AES-256) trên router Cisco IOS trong GNS3, kiểm thử ping thông suốt giữa DC HCM và DC Đà Lạt.",
      "Triển khai Active Directory Domain Services trên DC1 & DC2 đồng bộ Active-Active, kết hợp DFS Management & Replication lập lịch băng thông nhân bản dữ liệu.",
      "Xây dựng kịch bản kiểm thử (Test case) dự phòng đường truyền, bảo mật phân quyền NTFS/Sharing (ẩn share $) và Group Policy."
    ]
  },
  {
    id: "network-design-rangdong",
    categoryKey: "network",
    categoryLabel: "Mạng & Hệ thống",
    course: "Môn: Thiết kế hệ thống mạng • GVHD: ThS. Đinh Xuân Lâm",
    period: "08/2026",
    title: "Thiết kế hệ thống chia sẻ dữ liệu đa chi nhánh bằng IPsec VPN",
    shortDesc:
      "Thiết kế kiến trúc vật lý/logic, dự toán hạ tầng và triển khai lab cho Công ty Rạng Đông (Q.10 – Đà Lạt) với Cisco IOS IPsec VPN, Windows Server 2022 AD DS/DNS và File Server SMB.",
    image: "assets/project-1.svg",
    tags: [
      "Cisco IOS (GNS3)",
      "IPsec (IKE Phase 1/2)",
      "Windows Server 2022",
      "AD DS / DNS / SMB",
      "Windows Firewall",
      "Wireshark"
    ],
    pdfFile: "Báo Cáo Đồ Án - Thiết kệ hệ thông mạng - Final.pdf",
    github: "",
    demo: "",
    objective:
      "Xây dựng giải pháp chia sẻ dữ liệu nội bộ an toàn, tiết kiệm chi phí thay thế đường truyền Leased Line giữa Trụ sở Q.10 (50 nhân sự) và Chi nhánh Đà Lạt (15 nhân sự) cho Công ty Rạng Đông.",
    steps: [
      "Khảo sát mặt bằng, lập sơ đồ vật lý/logic chi tiết, phân hoạch địa chỉ IP và bảng ước tính chi phí phần cứng triển khai thực tế (~114 triệu VNĐ).",
      "Mô phỏng mạng WAN/LAN trên GNS3 với Router_Q10 và Router_DaLat; cấu hình NAT Exemption (loại trừ lưu lượng nội bộ khỏi NAT) và IKE Phase 1 / IPsec Phase 2 (ESP Tunnel Mode).",
      "Triển khai tách biệt 2 máy chủ Windows Server 2022 tại HQ: DC1 (AD DS/DNS cho domain rangdong.com) và FileServer (SMB Share + NTFS theo nhóm GG_KeToan, GG_KinhDoanh, GG_NhanSu).",
      "Cấu hình Windows Firewall cho phép TCP 445 trong hai subnet nội bộ, kiểm thử client Windows 10 Pro tại Đà Lạt join domain, phân giải hostname và xác minh ma trận phân quyền."
    ]
  },
  {
    id: "linux-mail-server-modoboa",
    categoryKey: "network",
    categoryLabel: "Mạng & Hệ thống",
    course: "Môn: Hệ điều hành mạng • GVHD: ThS. Cao Tiến Thành",
    period: "22/07/2025",
    title: "Nghiên cứu và triển khai máy chủ thư Linux: Modoboa",
    shortDesc:
      "Triển khai hệ thống Email tự lưu trữ (self-hosted) trên Ubuntu Server 24.04 LTS tích hợp Modoboa, Postfix (SMTP), Dovecot (IMAP/POP3), PostgreSQL, SpamAssassin và Roundcube Webmail.",
    image: "assets/project-2.svg",
    tags: [
      "Ubuntu 24.04 LTS",
      "Modoboa",
      "Postfix / Dovecot",
      "PostgreSQL",
      "SpamAssassin",
      "SSL/TLS & Nginx"
    ],
    pdfFile: "Báo Cáo Đồ Án - Hệ điều hành mạng .pdf",
    github: "",
    demo: "https://youtu.be/nCDSQfTV7tE?si=AY8aGDUhD1ssPdgp",
    demoLabel: "Video Cài đặt ↗",
    objective:
      "Xây dựng nền tảng máy chủ thư điện tử mã nguồn mở an toàn, có giao diện quản trị web trực quan trên hệ điều hành Ubuntu Linux nhằm hiểu sâu cơ chế MTA/MDA, DNS MX và bảo mật truyền tải thư.",
    steps: [
      "Chuẩn bị máy chủ Ubuntu Server 24.04 LTS, cài đặt Python 3, virtualenv và tải mã nguồn Modoboa-installer.",
      "Cấu hình tệp installer.cfg (hostname modoboa.local, database PostgreSQL cục bộ) và chạy triển khai tự động tích hợp Postfix, Dovecot, Amavis, SpamAssassin và ClamAV.",
      "Truy cập bảng điều khiển quản trị web HTTPS, khởi tạo tên miền email nội bộ và tạo danh tính/hộp thư người dùng.",
      "Kiểm thử thực tế tính năng gửi/nhận email hai chiều qua giao diện Webmail (Roundcube) và ghi hình quy trình cài đặt."
    ]
  }
];

/**
 * Tạo đường dẫn URL an toàn cho các tệp PDF có dấu cách và tiếng Việt có dấu.
 */
export function getPdfUrl(pdfFile) {
  return encodeURI(`assets/Exported/${pdfFile}`);
}
