export type SkillFilterGroup = 'all' | 'networking' | 'operations' | 'security' | 'cloud';

export interface SkillCategory {
  id: string;
  title: string;
  group: Exclude<SkillFilterGroup, 'all'>;
  items: string[];
}

export interface InternshipItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  mode: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  designation: string;
  domain: string;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  shortCode: string;
  kind: string;
}

export const RESUME_DATA = {
  fullName: 'Sundaraguru S M',
  headline: 'L1 Network Engineer · NOC Operation · Network Monitoring · Incident Response',
  rawHeadline: 'L1 Network Engineer - NOC Operation - Network Monitoring - Incident Response',
  contact: {
    phone: '+91 9080866204',
    phoneHref: 'tel:+919080866204',
    email: 'sundaragurumuthuraj@gmail.com',
    emailHref: 'mailto:sundaragurumuthuraj@gmail.com',
    linkedinDisplay: 'linkedin.com/in/sundaraguru-s-m',
    linkedinUrl: 'https://www.linkedin.com/in/sundaraguru-s-m',
    githubDisplay: 'github.com/Sundaragurumsd',
    githubUrl: 'https://github.com/Sundaragurumsd',
    dob: '10/04/2005',
    resumePdfUrl: '/assets/aistudio/Sundaraguru_S_M_Network_Engineer_L1__31f95597.pdf',
    resumeDownloadFilename: 'Sundaraguru_S_M_Network_Engineer_L1_Resume.pdf',
  },
  summary:
    'IT graduate and Cisco Certified Network Associate (CCNA) with a strong foundation in networking, TCP/IP troubleshooting, routing, switching, and security-focused network analysis. Skilled in using tools such as Nmap and Wireshark to analyze network traffic, identify potential issues, and support security assessments. Also have a background in cybersecurity and penetration testing, with knowledge of DNS, DHCP, connectivity troubleshooting, and common network security risks. Familiar with incident documentation, structured troubleshooting, issue prioritization, and escalation procedures. Seeking an opportunity as an L1 Network Engineer where I can apply my networking and security knowledge, strengthen my practical skills, and contribute to reliable and secure network operations.',
  internships: [
    {
      id: 'hackuptechnology',
      organization: 'hackuptechnology',
      role: 'Cybersecurity Intern',
      period: 'Feb 2026 – May 2026',
      mode: 'Internship',
    },
    {
      id: 'deloitte',
      organization: 'Deloitte',
      role: 'Cyber Job Simulation Intern — Virtual',
      period: 'Aug 2025 – Sep 2025',
      mode: 'Virtual Job Simulation',
    },
  ] satisfies InternshipItem[],
  skillFilterTabs: [
    { id: 'all', label: 'All Categories' },
    { id: 'networking', label: 'Networking & Routing' },
    { id: 'operations', label: 'NOC & Operations' },
    { id: 'security', label: 'Diagnostics & Security' },
    { id: 'cloud', label: 'IaC, Cloud & OS' },
  ] satisfies { id: SkillFilterGroup; label: string }[],
  skillCategories: [
    {
      id: 'networking-protocols',
      title: 'Networking & Protocols',
      group: 'networking',
      items: [
        'OSI Model',
        'TCP/IP Stack',
        'IP Addressing & Subnetting (CIDR/VLSM)',
        'DNS',
        'DHCP',
        'ARP & ICMP',
        'HTTP/S',
      ],
    },
    {
      id: 'routing-switching',
      title: 'Routing & Switching',
      group: 'networking',
      items: [
        'Cisco Routers & Switches',
        'VLANs',
        'Trunking (802.1Q)',
        'Inter-VLAN Routing',
        'OSPF',
        'STP/RSTP',
        'EtherChannel',
        'ACLs',
        'NAT/PAT',
        'DHCP',
        'WLAN Fundamentals',
        'LAN/WAN Infrastructure',
      ],
    },
    {
      id: 'network-management',
      title: 'Network Management',
      group: 'operations',
      items: [
        'Network Monitoring',
        'Incident Escalation',
        'SLA Based Prioritization',
        'NOC Operations',
        'Fault Isolation',
        'Configuration Management',
      ],
    },
    {
      id: 'monitoring-diagnostic-tools',
      title: 'Monitoring & Diagnostic Tools',
      group: 'security',
      items: ['Nmap', 'Wireshark', 'Nessus', 'Nuclei', 'Nikto'],
    },
    {
      id: 'security-tools',
      title: 'Security Tools',
      group: 'security',
      items: ['Metasploit', 'Burp Suite', 'OWASP ZAP', 'SQLMap'],
    },
    {
      id: 'automation-iac',
      title: 'Automation & IaC',
      group: 'cloud',
      items: ['Terraform', 'Ansible'],
    },
    {
      id: 'cloud-basics',
      title: 'Cloud Basics',
      group: 'cloud',
      items: ['IAM', 'EC2', 'S3'],
    },
    {
      id: 'operating-systems',
      title: 'Operating Systems',
      group: 'cloud',
      items: ['Linux (Kali)', 'Windows Server'],
    },
    {
      id: 'professional-skills',
      title: 'Professional Skills',
      group: 'operations',
      items: [
        'Strategic Planning',
        'Technical Documentation',
        'Client Communication',
        'Escalation Handling',
      ],
    },
  ] satisfies SkillCategory[],
  projects: [
    {
      id: 'enterprise-security-posture',
      title: 'Enterprise Security Posture Assessment & Simulated Attack',
      designation: 'Technical Project',
      domain: 'Network & Enterprise Security Assessment',
    },
    {
      id: 'ai-passive-recon-kit',
      title: 'AI-Powered Passive Reconnaissance Kit',
      designation: 'Final Year Project',
      domain: 'Security Reconnaissance & Analysis',
    },
  ] satisfies ProjectItem[],
  certifications: [
    {
      id: 'ccna',
      issuer: 'Cisco Networking Academy',
      title: 'Cisco Certified Network Associate (CCNA)',
      shortCode: 'CCNA',
      kind: 'Industry Certification',
    },
    {
      id: 'crtom',
      issuer: 'Red Team Leaders',
      title: 'Certified Red Team Operations Management (CRTOM)',
      shortCode: 'CRTOM',
      kind: 'Security Certification',
    },
    {
      id: 'udemy-python-flask-html',
      issuer: 'Udemy',
      title: 'Python Complete Course and Flask Framework, HTML Essentials',
      shortCode: 'Training',
      kind: 'Technical Coursework',
    },
  ] satisfies CertificationItem[],
  education: {
    degree: 'B.Tech in Information Technology (IT)',
    institution: 'Kongunadu College of Engineering and Technology (KNCET)',
    graduationYear: '2026',
  },
} as const;
