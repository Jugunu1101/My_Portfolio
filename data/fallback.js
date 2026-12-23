/* Offline / file:// fallback mirror of data/*.json.
   Over HTTP/HTTPS, script.js always fetches data/*.json first and only uses this fallback if fetch fails. */
window.__PORTFOLIO_DATA__ = {
  about: {
    title: "About Me.",
    bioParagraph1: "I'm deeply passionate about cybersecurity — from understanding how systems get compromised to building defenses that keep digital infrastructure safe. My journey started with curiosity about how networks work, and it quickly evolved into a focused pursuit of ethical hacking and security analysis.",
    bioParagraph2: "Whether it's performing network reconnaissance with Nmap, analyzing packets with Wireshark, finding web application vulnerabilities, or scripting automation tools in Python, I'm constantly sharpening my skills through hands-on labs and real-world projects.",
    stats: [
      { label: "Projects", count: 4 },
      { label: "Certifications", count: 10 }
    ],
    keywords: [
      "Network Security", "Ethical Hacking", "Problem Solving", "Critical Thinking", "Continuous Learning"
    ]
  },
  skills: [
    {
      category: "Security Tools",
      icon: "fa-solid fa-shield-halved",
      items: [
        { name: "Nmap", proficiency: 75 },
        { name: "Wireshark", proficiency: 70 },
        { name: "Burp Suite", proficiency: 65 },
        { name: "Hydra & John the Ripper", proficiency: 70 }
      ]
    },
    {
      category: "Programming & Core CS",
      icon: "fa-solid fa-code",
      items: [
        { name: "Python", proficiency: 80 },
        { name: "C++", proficiency: 65 },
        { name: "Java", proficiency: 60 },
        { name: "Data Structures", proficiency: 65 }
      ]
    },
    {
      category: "Networking",
      icon: "fa-solid fa-network-wired",
      items: [
        { name: "TCP/IP & Ports", proficiency: 75 },
        { name: "Protocol Analysis", proficiency: 70 }
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      school: "Kumaun University",
      location: "Nainital Uttarakhand",
      period: "Aug 2024 – June 2027",
      status: "Pursuing",
      isActive: true
    },
    {
      degree: "12th Grade – PCM",
      school: "GIC Kalron",
      location: "Almora, Uttarakhand",
      period: "Completed",
      status: "Passed",
      isActive: false
    }
  ],
  certifications: [
    {
      name: "HackIndia Spark 10 (Certificate of Participation)",
      issuer: "HackIndia",
      image: "assets/images/cert_hackindia_spark10.jpg"
    },
    {
      name: "AWS Academy Cloud Foundations",
      issuer: "AWS Academy",
      image: "assets/images/cert_aws.jpeg"
    },
    {
      name: "Google AI Essentials",
      issuer: "Coursera & Google",
      image: "assets/images/cert_google_ai.jpg"
    },
    {
      name: "Cybersecurity Job Simulation",
      issuer: "Forage & Mastercard",
      image: "assets/images/cert_forage_mastercard.jpg"
    },
    {
      name: "CyberOps Associate",
      issuer: "NIIT Foundation",
      image: "assets/images/cert_cyberops.jpg"
    },
    {
      name: "Introduction to Cryptography for Beginners",
      issuer: "Simplilearn",
      image: "assets/images/cert_simplilearn_crypto.jpg"
    },
    {
      name: "Introduction to Cybersecurity",
      issuer: "Cisco Networking Academy",
      image: "assets/images/cert_intro_cyber_v2.jpg"
    },
    {
      name: "Networking Basics",
      issuer: "Cisco Networking Academy",
      image: "assets/images/cert_networking_basics.jpg"
    },
    {
      name: "Python Essentials 1",
      issuer: "Python Institute & Cisco",
      image: "assets/images/cert_python_essentials.jpg"
    },
    {
      name: "LeetCode Profile & Stats",
      issuer: "LeetCode",
      image: "assets/images/leetcode_stats.jpg"
    }
  ],
  projects: [
    {
      title: "Network Scanning & Vulnerability Assessment",
      category: "Offensive Security",
      icon: "fa-solid fa-radar",
      color: "from-emerald-500/15 to-teal-500/10",
      badge: "Nmap + Lab",
      badgeColor: "text-emerald-500",
      bullets: [
        "Performed network scanning using Nmap to identify open ports and running services.",
        "Analyzed potential vulnerabilities in a controlled environment."
      ],
      tags: ["NMAP", "NETWORKING", "VULNERABILITY"],
      github: "https://github.com/Jugunu1101",
      image: ""
    },
    {
      title: "Password Security Testing",
      category: "Cryptography & Auth",
      icon: "fa-solid fa-lock",
      color: "from-blue-500/15 to-indigo-500/10",
      badge: "Hydra + JTR",
      badgeColor: "text-blue-500",
      bullets: [
        "Used Hydra and John the Ripper to test password strength.",
        "Performed brute-force testing in a controlled, isolated environment."
      ],
      tags: ["HYDRA", "JOHN THE RIPPER", "SECURITY"],
      github: "https://github.com/Jugunu1101",
      image: ""
    },
    {
      title: "Network Traffic Analysis",
      category: "Network Forensics",
      icon: "fa-solid fa-wifi",
      color: "from-violet-500/15 to-purple-500/10",
      badge: "Wireshark",
      badgeColor: "text-violet-500",
      bullets: [
        "Captured and inspected network packets using Wireshark.",
        "Identified suspicious traffic patterns and common protocol behavior."
      ],
      tags: ["WIRESHARK", "FORENSICS", "PACKETS"],
      github: "https://github.com/Jugunu1101",
      image: ""
    },
    {
      title: "Ai Lab Management System",
      category: "Web Development",
      icon: "fa-solid fa-laptop-code",
      color: "from-violet-500/15 to-purple-500/10",
      badge: "Web App",
      badgeColor: "text-violet-500",
      bullets: [
        "Developed an AI-powered platform to monitor student coding performance and identify weak programming concepts.",
        "Implemented automated code analysis, AI-generated quizzes, personalized learning paths, and instructor analytics."
      ],
      tags: ["AI", "Web3"],
      github: "https://github.com/Jugunu1101/Ai-Lab-Management-System",
      image: ""
    }
  ],
  contact: {
    eyebrow: "// Get In Touch",
    heading: "Let's talk security.",
    description: "I'm actively seeking cybersecurity internships and entry-level security roles. Feel free to connect — let's discuss how I can contribute to your security team!",
    email: "nitinnegi7505@gmail.com",
    formEndpoint: "https://formsubmit.co/ajax/nitinnegi7505@gmail.com",
    linkedin: {
      url: "https://linkedin.com/in/nitin-negi-123a4b339",
      display: "Nitin Negi"
    },
    github: {
      url: "https://github.com/Jugunu1101",
      display: "github.com/Jugunu1101"
    }
  }
};
