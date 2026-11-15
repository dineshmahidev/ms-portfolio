import { useState, useEffect, useRef } from 'react'
import './App.css'

const PHONE_NUMBER = '+91 63791 38533'
const PHONE_RAW = '916379138533'
const ADDRESS = 'Thandam Palayam, Sivagiri, Erode – 638109, Tamil Nadu, India.'
const WHATSAPP_LINK = `https://wa.me/${PHONE_RAW}?text=Hi%20MS%20INFOTECH%2C%20I%20need%20IT%20Support%20%2F%20App%20Development%20services`

// Professional Indian Man in Yellow Shirt (Hero Character)
const realPhotos = {
  heroIndianYellow: '/images/hero-engineer.jpg',
  heroIndianAlt: '/images/hero-engineer.jpg',
  heroHardware: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80',
  heroNetwork: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80',
  heroServer: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
  heroApp: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
  heroOffice: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  aboutTeam: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80',
  laptopSupport: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80',
  cctvSecurity: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80',
  appCode: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
  officeModern: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1000&q=80',
}

// Mobile Horizontal Swipeable Container with Interactive Dot Indicators (Mobile Only)
function MobileScrollTrack({ children, className = "" }) {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [childCount, setChildCount] = useState(0);

  useEffect(() => {
    if (scrollRef.current) {
      const items = Array.from(scrollRef.current.children);
      setChildCount(items.length);
    }
  }, [children]);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const el = scrollRef.current;
    const items = Array.from(el.children);
    if (!items.length) return;

    const scrollLeft = el.scrollLeft;
    const containerCenter = scrollLeft + el.clientWidth / 2;

    let closest = 0;
    let minDiff = Infinity;
    items.forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const diff = Math.abs(containerCenter - childCenter);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });

    setActiveIndex(closest);
  };

  const scrollToSlide = (idx) => {
    if (!scrollRef.current) return;
    const el = scrollRef.current;
    const items = Array.from(el.children);
    if (items[idx]) {
      items[idx].scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      });
      setActiveIndex(idx);
    }
  };

  return (
    <div className="by-mobile-carousel-wrap">
      <div 
        ref={scrollRef} 
        className={`${className} by-mobile-snap-track`}
        onScroll={handleScroll}
      >
        {children}
      </div>
      {childCount > 1 && (
        <div className="by-mobile-dots-indicator" aria-hidden="true">
          {Array.from({ length: childCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`by-mobile-dot-btn ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => scrollToSlide(idx)}
              aria-label={`Slide ${idx + 1} of ${childCount}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Authentic MS Official Vector Logo (Transparent Background + Solid Black Theme)
const MSLogoGraphic = ({ width = 56, height = 40, color = "#0A0A0A", swooshColor = "#0A0A0A", accentColor = "#0A0A0A", className = "" }) => (
  <svg 
    viewBox="0 0 100 70" 
    width={width} 
    height={height} 
    className={className} 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    style={{ display: 'block' }}
  >
    {/* Elliptical Swoosh Orbit Ring */}
    <path
      d="M 10 54 C 5 62, 16 66, 32 64 C 58 61, 84 42, 90 20 C 92 14, 87 10, 78 11 C 60 13, 35 28, 22 42 C 15 48, 12 52, 10 54 Z"
      fill="none"
      stroke={swooshColor}
      strokeWidth="4"
      strokeLinecap="round"
    />

    {/* Tech Digital Square Particles at Top Right */}
    <rect x="80" y="8" width="4.2" height="4.2" rx="0.8" fill={color} />
    <rect x="86" y="6" width="4.8" height="4.8" rx="0.8" fill={accentColor || color} />
    <rect x="86" y="13" width="4.2" height="4.2" rx="0.8" fill={color} />
    <rect x="92" y="11" width="3.8" height="3.8" rx="0.8" fill={accentColor || color} />

    {/* Bold Letters 'MS' */}
    {/* Letter 'M' */}
    <path
      d="M 14 53 L 14 20 L 23 20 L 32 38 L 41 20 L 50 20 L 50 53 L 41.5 53 L 41.5 32.5 L 34.5 45.5 L 29.5 45.5 L 22.5 32.5 L 22.5 53 Z"
      fill={color}
    />
    {/* Letter 'S' */}
    <path
      d="M 54 47 C 55 51, 59 54, 65 54 C 70.5 54, 75 51.5, 75 48 C 75 44.5, 72 43, 65 41.5 L 61 40.5 C 53.5 39, 49 34.5, 49 28.5 C 49 22, 55 18.5, 64 18.5 C 72 18.5, 78 22, 79 28 L 70.5 29 C 70 26, 67.5 24.5, 64 24.5 C 60.5 24.5, 57.5 26, 57.5 28.5 C 57.5 31, 59.5 32.5, 65 33.5 L 69 34.5 C 78 36.5, 83 40.5, 83 47.5 C 83 55, 75.5 59.5, 65 59.5 C 54 59.5, 47 54, 46 47 Z"
      fill={color}
    />
  </svg>
);

// Attractive Vector Icons (Replacing all emojis with clean SVGs)
const Icons = {
  phone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67Z"/>
    </svg>
  ),
  checkShield: (
    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
    </svg>
  ),
  bolt: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),
  pin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  ),
  laptop: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
      <line x1="2" y1="20" x2="22" y2="20"/>
    </svg>
  ),
  network: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
      <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
      <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
      <line x1="12" y1="20" x2="12.01" y2="20"/>
    </svg>
  ),
  server: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/>
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
      <line x1="6" y1="6" x2="6.01" y2="6"/>
      <line x1="6" y1="18" x2="6.01" y2="18"/>
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <polyline points="16 18 22 12 16 6"/>
      <polyline points="8 6 2 12 8 18"/>
    </svg>
  ),
  mobile: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
      <line x1="12" y1="18" x2="12.01" y2="18"/>
    </svg>
  ),
  briefcase: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
    </svg>
  ),
  cart: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <circle cx="9" cy="21" r="1"/>
      <circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>
  ),
  chat: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
    </svg>
  ),
  rocket: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
      <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
    </svg>
  ),
  target: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <circle cx="12" cy="12" r="10"/>
      <circle cx="12" cy="12" r="6"/>
      <circle cx="12" cy="12" r="2"/>
    </svg>
  ),
  database: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
    </svg>
  ),
  cog: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  ),
  penTool: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <path d="M12 19l7-7 3 3-7 7-3-3z"/>
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
      <path d="M2 2l7.586 7.586"/>
      <circle cx="11" cy="11" r="2"/>
    </svg>
  ),
  diamond: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <path d="M6 3h12l4 6-10 12L2 9z"/>
    </svg>
  ),
  map: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
      <line x1="8" y1="2" x2="8" y2="18"/>
      <line x1="16" y1="6" x2="16" y2="22"/>
    </svg>
  ),
  building: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
      <line x1="18" y1="20" x2="18" y2="10"/>
      <line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  ),
}

const itServicesList = [
  {
    num: '01',
    title: 'Desktop & Laptop Support',
    desc: 'Professional troubleshooting, hardware repair, software installation, and performance optimization for desktops and laptops.',
    image: realPhotos.heroHardware,
    category: 'Hardware & OS',
    badge: 'On-site & Remote',
  },
  {
    num: '02',
    title: 'Network & Wi-Fi Setup',
    desc: 'Secure and reliable network installation, Wi-Fi configuration, connectivity troubleshooting, and network maintenance.',
    image: realPhotos.heroNetwork,
    category: 'Networking',
    badge: 'Enterprise Mesh',
  },
  {
    num: '03',
    title: 'Server Installation & Maintenance',
    desc: 'Windows Server setup, configuration, updates, monitoring, and ongoing maintenance.',
    image: realPhotos.heroServer,
    category: 'Servers',
    badge: '99.9% Uptime',
  },
  {
    num: '04',
    title: 'Firewall Configuration & Support',
    desc: 'Protect your network with proper firewall configuration, security management, and network protection solutions.',
    image: realPhotos.cctvSecurity,
    category: 'Cybersecurity',
    badge: 'Intrusion Guard',
  },
  {
    num: '05',
    title: 'Printer & Hardware Support',
    desc: 'Printer installation, hardware troubleshooting, device configuration, and driver support.',
    image: realPhotos.laptopSupport,
    category: 'Peripherals',
    badge: 'Quick Setup',
  },
  {
    num: '06',
    title: 'Backup & Data Protection',
    desc: 'Reliable data backup solutions to protect important business information and prevent data loss.',
    image: realPhotos.heroOffice,
    category: 'Data Storage',
    badge: 'Encrypted Cloud',
  },
  {
    num: '07',
    title: 'Antivirus / Endpoint Security',
    desc: 'Protection against viruses, malware, and online threats through antivirus and endpoint security solutions.',
    image: realPhotos.aboutTeam,
    category: 'Endpoint Security',
    badge: 'Real-time Shield',
  },
  {
    num: '08',
    title: 'Microsoft 365 & Windows Support',
    desc: 'Microsoft 365 installation, Windows configuration, troubleshooting, and user support.',
    image: realPhotos.appCode,
    category: 'Cloud Office',
    badge: 'Licensed & Managed',
  },
  {
    num: '09',
    title: 'IT Infrastructure Setup',
    desc: 'Complete IT infrastructure planning, installation, configuration, and setup for businesses.',
    image: realPhotos.heroServer,
    category: 'Infrastructure',
    badge: 'Turnkey Solution',
  },
  {
    num: '10',
    title: 'Annual Maintenance Contract (AMC)',
    desc: 'Cost-effective Annual Maintenance Contract plans for continuous IT support and maintenance.',
    image: realPhotos.officeModern,
    category: 'AMC Contracts',
    badge: 'Priority Support',
  },
]

const devServicesList = [
  {
    num: '01',
    title: 'Web Applications',
    desc: 'Responsive, lightning-fast web applications designed to support and scale your business operations.',
    icon: Icons.code,
    tag: 'Web & Cloud',
  },
  {
    num: '02',
    title: 'Desktop Applications',
    desc: 'High-performance desktop software for Windows and macOS with offline support, local database, and system-level integrations.',
    icon: Icons.laptop,
    tag: 'Windows • macOS',
  },
  {
    num: '03',
    title: 'Laravel Backend & APIs',
    desc: 'Robust and scalable Laravel REST APIs, Sanctum authentication, MySQL/PostgreSQL databases, and cloud integrations.',
    icon: Icons.database,
    tag: 'Laravel • REST APIs',
  },
  {
    num: '04',
    title: 'React Native & Expo Apps',
    desc: 'High-performance cross-platform mobile apps for iOS and Android with unified codebase and instant OTA updates.',
    icon: Icons.mobile,
    tag: 'React Native • Expo',
  },
  {
    num: '05',
    title: 'Custom Software Development',
    desc: 'Tailored enterprise software, ERP, and CRM solutions engineered around your exact workflow requirements.',
    icon: Icons.cog,
    tag: 'Bespoke Systems',
  },
  {
    num: '06',
    title: 'UI/UX Design',
    desc: 'Modern, intuitive, and user-centric interfaces created in Figma with production-ready design systems.',
    icon: Icons.penTool,
    tag: 'Figma & Design Systems',
  },
]

const appTypes = [
  { title: 'Business Applications', subtitle: 'Work Smarter', desc: 'Custom enterprise software and workflow automation tools designed to maximize company productivity.', icon: Icons.briefcase },
  { title: 'E-Commerce Applications', subtitle: 'Sell Online', desc: 'High-conversion online stores with integrated payment gateways, product catalogs, and order management.', icon: Icons.cart },
  { title: 'Social & Chat Applications', subtitle: 'Stay Connected', desc: 'Secure real-time messaging, community platforms, and audio-video communication channels.', icon: Icons.chat },
  { title: 'Location-Based Applications', subtitle: 'Find & Explore', desc: 'GPS-enabled delivery tracking, geo-fencing, navigation, and service booking applications.', icon: Icons.pin },
  { title: 'Custom Applications', subtitle: 'Built Around Your Ideas', desc: 'Bespoke software built from concept to launch to turn your distinctive vision into digital reality.', icon: Icons.rocket },
]

const whyChoosePillars = [
  {
    title: 'On-site Support',
    desc: 'Convenient IT support delivered at your doorstep across Tamil Nadu with fast technician dispatch.',
    icon: Icons.pin,
    metric: 'Doorstep Service',
  },
  {
    title: 'Quick Response',
    desc: 'Timely assistance and rapid turnaround to resolve critical IT downtime without delays.',
    icon: Icons.bolt,
    metric: '< 30 Min Response',
  },
  {
    title: 'Professional Service',
    desc: 'Certified and experienced technicians equipped with standardized diagnostics and industry tools.',
    icon: Icons.shield,
    metric: 'Certified Pros',
  },
  {
    title: 'Affordable AMC Plans',
    desc: 'Cost-effective Annual Maintenance Contract plans designed for continuous, worry-free support.',
    icon: Icons.diamond,
    metric: 'Zero Hidden Costs',
  },
]

const approachSteps = [
  {
    num: '01',
    title: 'Understand Your Needs',
    desc: 'We understand your requirements and identify the right technology solution tailored to your operational scale.',
    tag: 'Analysis',
  },
  {
    num: '02',
    title: 'Plan & Strategize',
    desc: 'We plan the appropriate solution based on your business needs, budgets, and security prerequisites.',
    tag: 'Architecture',
  },
  {
    num: '03',
    title: 'Implement & Develop',
    desc: 'We deliver the required IT services or develop your digital solution with meticulous testing and verification.',
    tag: 'Execution',
  },
  {
    num: '04',
    title: 'Support & Maintain',
    desc: 'We provide ongoing support and maintenance to keep your systems running smoothly 365 days a year.',
    tag: 'Continuous AMC',
  },
]

// Real Client Testimonials & Proven Case Studies
const clientCaseStudies = [
  {
    id: 'krishi-lab',
    name: 'Krishi Analytical Laboratory',
    tagline: 'Water, Soil & Agricultural Testing Lab Portal',
    link: 'https://krishilab25.in',
    displayUrl: 'krishilab25.in',
    hasLiveLink: true,
    highlight: '25+ Clients in 1st Month',
    category: 'Laboratory Website & Custom CMS Billing',
    rating: 5,
    metricValue: '25+ New Clients',
    metricLabel: 'Acquired Within 30 Days of Launch',
    scope: 'Responsive Landing Page + Lab CMS + Test Parameter Calculations + Custom Billing',
    review: 'MS INFOTECH developed our complete laboratory web portal krishilab25.in with a modern landing page, comprehensive test catalog CMS, customizable billing, and automated test parameter calculation formulas. Within just one month of launching the website, our client secured 25+ new clients! Exceptional development speed and continuous technical support.',
    deliverables: [
      'Modern High-Conversion Landing Page',
      'Laboratory CMS & Sample Management',
      'Custom Test Parameter Calculation Engine',
      'Automated & Customizable Bill Generation',
      'Mobile-Friendly Reports & Client Portal'
    ],
    verifiedTag: 'Live Production Website'
  },
  {
    id: 'shree-laxmi',
    name: 'Shree Laxmi Enterprises',
    tagline: 'Trading, Supply Chain & Commercial Operations',
    link: 'https://shreelaxmi.in',
    displayUrl: 'shreelaxmi.in',
    hasLiveLink: true,
    highlight: 'Automated Stock & Settlement Bills',
    category: 'Inventory Tracking & Settlement Billing Engine',
    rating: 5,
    metricValue: '100% Automated',
    metricLabel: 'Daily Stock Reconciliation & Settlements',
    scope: 'Corporate Landing Page + Real-Time Inventory Tracking + Settlement Bill Generation Engine',
    review: 'For shreelaxmi.in, MS INFOTECH built a professional landing page coupled with real-time inventory tracking and automated settlement bill generation. Our team previously spent hours reconciling stock and generating settlement invoices manually. Everything is now instant, accurate, and completely automated.',
    deliverables: [
      'Brand Landing Page & Product Showcase',
      'Real-Time Inventory & Stock Tracking Ledger',
      'Automated Settlement Bill Generation Engine',
      'Vendor & Client Accounting Balances',
      'Instant GST Invoices & Export Reports'
    ],
    verifiedTag: 'Live Production Platform'
  },
  {
    id: 'kangeyam-weighbridge',
    name: 'Kangeyam Industrial Weighbridge Stations',
    tagline: '2 Heavy-Duty Industrial Units in Kangeyam',
    link: null,
    displayUrl: 'Deployed in Kangeyam, Tamil Nadu',
    hasLiveLink: false,
    highlight: 'Dual App Sync (Mobile + Desktop)',
    category: 'Hardware IoT Sync, Desktop Software & Mobile App',
    rating: 5,
    metricValue: '2 Centers',
    metricLabel: 'Synchronized Desktop & Mobile Operations',
    scope: 'RS232 Weighbridge Hardware Integration + Windows Desktop Billing App + Real-Time Mobile App',
    review: 'We required a robust solution for 2 weighbridge stations in Kangeyam. MS INFOTECH integrated serial hardware sensors to capture truck weights directly, created a lightning-fast Windows desktop slip billing application, and built a cloud-synced mobile app allowing owners to monitor live weighment operations remotely.',
    deliverables: [
      'Deployed for 2 Weighbridge Centers in Kangeyam',
      'RS232 Serial Port Hardware Weight Sensor Sync',
      'High-Speed Windows Desktop Slip Billing Software',
      'Real-Time Mobile App for Remote Truck Weight Monitoring',
      'Daily Tare, Gross & Net Weight Automated Ledgers'
    ],
    verifiedTag: '2 On-Site Deployments'
  }
]

// Service Diagnostic Questions & Dynamic Device Mockup Data
const serviceBookingQuestions = {
  'Desktop & Laptop Support': {
    eyebrow: 'Doorstep Computer Diagnostics',
    tagline: 'Troubleshooting, Chip-level Repair & OS Tuning',
    deviceScreenImage: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=900&q=80',
    deviceBadge: 'Hardware Diagnostic Suite',
    questions: [
      {
        id: 'device',
        title: 'Select Your Device Type',
        options: ['Windows Laptop', 'Desktop / All-in-One PC', 'Apple MacBook / iMac', 'Custom Assembled Rig']
      },
      {
        id: 'issue',
        title: 'What is the primary issue?',
        options: ['Extremely Slow / Freezing', 'OS Boot Failure / Blue Screen', 'Screen / Keyboard / Hinge Broken', 'Virus / Ransomware Attack', 'SSD / RAM Hardware Upgrade']
      },
      {
        id: 'mode',
        title: 'Preferred Service Mode',
        options: ['On-site Doorstep Visit', 'Remote Online Diagnostics', 'Pick-up & Express Repair']
      }
    ]
  },
  'Network & Wi-Fi Setup': {
    eyebrow: 'Enterprise & Home Networking',
    tagline: 'High-speed Structured Cabling, Routers & Mesh Wi-Fi',
    deviceScreenImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=80',
    deviceBadge: 'Gigabit Network Console',
    questions: [
      {
        id: 'locationType',
        title: 'Where do you need the setup?',
        options: ['Commercial Office / Co-working', 'Residential Home / Villa', 'Industrial Factory / Warehouse', 'Retail Store / Showroom']
      },
      {
        id: 'requirement',
        title: 'Network Requirement',
        options: ['Full CAT6 Structured Cabling', 'Wi-Fi Dead Zone Mesh Coverage', 'Router & Switch Configuration', 'Internet Speed & Drop Troubleshooting']
      },
      {
        id: 'userCount',
        title: 'Estimated Connected Devices',
        options: ['1 - 10 Devices', '11 - 30 Devices', '31 - 75 Devices', '75+ Enterprise Endpoints']
      }
    ]
  },
  'Server Installation & Maintenance': {
    eyebrow: 'Server & Active Directory Infrastructure',
    tagline: 'Windows Server, Hyper-V, Storage & 24/7 Monitoring',
    deviceScreenImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
    deviceBadge: 'Windows Server 2025 Live',
    questions: [
      {
        id: 'serverOs',
        title: 'Server Operating System',
        options: ['Windows Server 2022 / 2025', 'Linux (Ubuntu / RHEL)', 'Virtualization (Hyper-V / VMware)', 'Need New Server Recommendation']
      },
      {
        id: 'serviceScope',
        title: 'Scope of Service',
        options: ['Brand New Server Setup', 'Active Directory & Domain Migration', 'Server Maintenance & Security Patching', 'RAID / Storage Expansion']
      },
      {
        id: 'urgency',
        title: 'Project Urgency',
        options: ['Immediate Downtime Rescue', 'Within 24-48 Hours', 'Planned Infrastructure Project']
      }
    ]
  },
  'Firewall Configuration & Support': {
    eyebrow: 'Perimeter Network Security',
    tagline: 'Hardware Firewall, VPN Gateway & Threat Mitigation',
    deviceScreenImage: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=900&q=80',
    deviceBadge: 'Hardware Firewall Active',
    questions: [
      {
        id: 'firewallBrand',
        title: 'Firewall Device / Appliance',
        options: ['Sophos / Fortinet / SonicWall', 'Cisco / MikroTik Router', 'pfSense / Open-Source Firewall', 'Need Guidance / Purchase Advice']
      },
      {
        id: 'purpose',
        title: 'Primary Goal',
        options: ['Site-to-Site VPN / Remote Work', 'Block Malicious Websites & Social Media', 'Bandwidth Control & Dual-WAN Failover', 'Annual Security Audit']
      }
    ]
  },
  'Printer & Hardware Support': {
    eyebrow: 'Office Peripherals & Devices',
    tagline: 'Multi-function Printers, Scanners & Network Sharing',
    deviceScreenImage: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=900&q=80',
    deviceBadge: 'Network Print Server',
    questions: [
      {
        id: 'deviceType',
        title: 'Device Type',
        options: ['LaserJet / All-in-One Printer', 'Continuous InkTank Printer', 'Barcode / Thermal Receipt Printer', 'Network Scanner / Biometric Terminal']
      },
      {
        id: 'problem',
        title: 'Issue Encountered',
        options: ['Printer Offline / Network Sharing Issue', 'Paper Jam / Roller Feeding Failure', 'Driver Installation & PC Sync', 'Smudge / Faded Print Quality']
      }
    ]
  },
  'Backup & Data Protection': {
    eyebrow: 'Disaster Recovery & Redundancy',
    tagline: 'Automated Local NAS, Tally Data & Encrypted Cloud Backup',
    deviceScreenImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
    deviceBadge: 'Encrypted Cloud Sync',
    questions: [
      {
        id: 'dataType',
        title: 'What data needs protection?',
        options: ['Tally / ERP Accounting Files', 'Confidential Business Documents', 'Entire Database / Server System Image', 'Accidental Deleted File Recovery']
      },
      {
        id: 'destination',
        title: 'Preferred Backup Storage',
        options: ['Automated Cloud Backup', 'On-Premises NAS / External Drive', 'Hybrid (Local + Cloud Dual-Copy)']
      }
    ]
  },
  'Antivirus / Endpoint Security': {
    eyebrow: 'Endpoint Protection',
    tagline: 'Next-Gen Endpoint Antivirus, Ransomware Shield & Centralized Dashboard',
    deviceScreenImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
    deviceBadge: 'Zero-Threat Endpoint',
    questions: [
      {
        id: 'seats',
        title: 'Number of Computers to Secure',
        options: ['1 to 5 Computers', '6 to 20 Computers', '21 to 50 Computers', '50+ Enterprise Endpoints']
      },
      {
        id: 'threatLevel',
        title: 'Current Situation',
        options: ['Active Virus / Ransomware Infection', 'Annual License Expiry & Renewal', 'New Central Management Setup']
      }
    ]
  },
  'Microsoft 365 & Windows Support': {
    eyebrow: 'Cloud Productivity & OS',
    tagline: 'Official Licensing, Outlook Exchange, Teams & Windows 11 Enterprise',
    deviceScreenImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    deviceBadge: 'M365 Cloud Admin',
    questions: [
      {
        id: 'serviceType',
        title: 'Service Required',
        options: ['Microsoft 365 Email & Teams Setup', 'Outlook Mailbox Migration & Sync', 'Genuine Windows 11 Pro Licensing', 'User Permission & Office Troubleshooting']
      },
      {
        id: 'userCount',
        title: 'Number of User Accounts',
        options: ['1 Individual User', '2 to 10 Users', '11 to 30 Users', '30+ Enterprise Accounts']
      }
    ]
  },
  'IT Infrastructure Setup': {
    eyebrow: 'End-to-End IT Architecture',
    tagline: 'Turnkey Office Setup: Systems, Racks, Power, Wi-Fi & Security',
    deviceScreenImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
    deviceBadge: 'Turnkey Data Rack',
    questions: [
      {
        id: 'projectScale',
        title: 'Project Scale',
        options: ['New Office Opening (5-20 seats)', 'Medium Business Setup (20-50 seats)', 'Branch Office Expansion', 'Complete IT Overhaul']
      },
      {
        id: 'components',
        title: 'Required Components',
        options: ['Complete Turnkey (Workstations + Server + Wi-Fi)', 'Networking & Server Rack Only', 'Power Backup UPS & PC Deployment']
      }
    ]
  },
  'Annual Maintenance Contract (AMC)': {
    eyebrow: 'Priority Business IT AMC',
    tagline: 'Unlimited Support, Preventive Health Checks & SLA Guarantees',
    deviceScreenImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=80',
    deviceBadge: '24/7 SLA Protected',
    questions: [
      {
        id: 'planType',
        title: 'Contract Preference',
        options: ['Comprehensive (Labor + Free Part Replacement)', 'Non-Comprehensive (Service & Labor Only)', 'Need Free On-site IT Audit First']
      },
      {
        id: 'pcCount',
        title: 'Approximate System Count',
        options: ['5 to 15 Systems', '16 to 35 Systems', '36 to 60 Systems', '60+ Enterprise Workstations']
      },
      {
        id: 'slaSpeed',
        title: 'Desired SLA Response Speed',
        options: ['Standard (< 4 Hours)', 'Critical Priority (< 1-2 Hours Doorstep)']
      }
    ]
  },
  'Web Applications': {
    eyebrow: 'Custom Web Engineering',
    tagline: 'High-speed React, Vite, Node/Laravel Web Solutions',
    deviceScreenImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    deviceBadge: 'Modern Web Stack',
    questions: [
      {
        id: 'appType',
        title: 'What type of web application?',
        options: ['Business SaaS / Customer Portal', 'E-Commerce / Online Store', 'Internal ERP / Inventory Tool', 'High-conversion Landing Website']
      },
      {
        id: 'timeline',
        title: 'Target Launch Timeline',
        options: ['Urgent (2-3 Weeks)', '1 to 2 Months', 'In Planning / Need Consultation']
      }
    ]
  },
  'Desktop Applications': {
    eyebrow: 'Cross-Platform Desktop Apps',
    tagline: 'Windows & macOS High-Performance Local Software',
    deviceScreenImage: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=900&q=80',
    deviceBadge: 'Native OS Engine',
    questions: [
      {
        id: 'platform',
        title: 'Target Operating System',
        options: ['Windows 10 / 11 (Primary)', 'Windows & macOS Both', 'Offline Billing & POS Terminal']
      },
      {
        id: 'storage',
        title: 'Database & Sync Preference',
        options: ['100% Offline Local Database (SQLite)', 'Cloud Synced Real-time Database', 'Hybrid Offline-First Sync']
      }
    ]
  },
  'Laravel Backend & APIs': {
    eyebrow: 'Cloud Architecture & APIs',
    tagline: 'Scalable REST APIs, Sanctum Auth & High-speed MySQL',
    deviceScreenImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
    deviceBadge: 'Laravel 11 REST Core',
    questions: [
      {
        id: 'projectScope',
        title: 'Backend Need',
        options: ['Brand New API for Mobile/Web App', 'Legacy PHP to Modern Laravel Migration', 'Payment Gateway & WhatsApp API Integration', 'High-traffic Database Tuning']
      }
    ]
  },
  'React Native & Expo Apps': {
    eyebrow: 'Cross-Platform Mobile Apps',
    tagline: 'iOS & Android Native Performance from Unified Codebase',
    deviceScreenImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
    deviceBadge: 'iOS + Android Native',
    questions: [
      {
        id: 'platform',
        title: 'Target App Stores',
        options: ['Both Android & iOS (Recommended)', 'Android Google Play First', 'Apple iOS App Store First']
      },
      {
        id: 'stage',
        title: 'Current Project Stage',
        options: ['Concept / Idea Stage', 'Figma UI Wireframes Ready', 'Existing App Needs Overhaul / Bug Fixes']
      }
    ]
  },
  'Custom Software Development': {
    eyebrow: 'Tailor-Made Enterprise Solutions',
    tagline: 'Bespoke Business Workflow & Automation Software',
    deviceScreenImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=900&q=80',
    deviceBadge: 'Bespoke ERP Engine',
    questions: [
      {
        id: 'industry',
        title: 'Your Business Sector',
        options: ['Textile / Manufacturing / Export', 'Retail / Wholesale Distribution', 'Healthcare / Education / Hospital', 'Logistics / Fleet Services']
      },
      {
        id: 'need',
        title: 'Key Requirement',
        options: ['Inventory & Order Workflow', 'Custom GST Billing & Invoicing', 'Field Staff GPS Tracking', 'Complete All-in-One ERP']
      }
    ]
  },
  'UI/UX Design': {
    eyebrow: 'Product Design & Prototyping',
    tagline: 'Figma UI/UX, Design Systems & Clickable Prototypes',
    deviceScreenImage: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
    deviceBadge: 'Figma Prototype HD',
    questions: [
      {
        id: 'designTarget',
        title: 'What needs designing?',
        options: ['Mobile App (iOS & Android)', 'Web Application / SaaS Dashboard', 'High-Conversion Landing Page', 'Complete Enterprise Design System']
      }
    ]
  }
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  // Close dropdown on outside click or escape key
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesDropdownOpen(false)
      }
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setServicesDropdownOpen(false)
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('touchstart', handleClickOutside)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('touchstart', handleClickOutside)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])
  const [activeTab, setActiveTab] = useState('all')

  // Quick Service Callback State
  const [searchPhone, setSearchPhone] = useState('')
  const [selectedService, setSelectedService] = useState('Desktop & Laptop Support')
  const [searchSuccess, setSearchSuccess] = useState(false)

  // Contact Form State
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formName, setFormName] = useState('')
  const [formPhone, setFormPhone] = useState('')
  const [formService, setFormService] = useState('Desktop & Laptop Support')
  const [formMsg, setFormMsg] = useState('')

  // Interactive Service Booking Modal State
  const [bookingModalOpen, setBookingModalOpen] = useState(false)
  const [currentBookingService, setCurrentBookingService] = useState(null)
  const [bookingStep, setBookingStep] = useState(1) // 1: Questions, 2: Contact Info, 3: Confirmation
  const [bookingAnswers, setBookingAnswers] = useState({})
  const [bookingCustomer, setBookingCustomer] = useState({ name: '', phone: '', email: '', notes: '' })
  const [bookingSubmitting, setBookingSubmitting] = useState(false)
  const [bookingError, setBookingError] = useState('')
  const [bookingSuccessData, setBookingSuccessData] = useState(null)

  const handleOpenBooking = (serviceTitle, serviceObj = null) => {
    const config = serviceBookingQuestions[serviceTitle] || {
      eyebrow: 'Specialized IT Service',
      tagline: 'Professional On-site & Remote Assistance',
      deviceScreenImage: serviceObj?.image || realPhotos.heroHardware,
      deviceBadge: 'MS Verified Support',
      questions: [
        {
          id: 'urgency',
          title: 'Preferred Turnaround',
          options: ['Immediate Doorstep Visit', 'Within 24 Hours', 'Plan Consultation']
        },
        {
          id: 'mode',
          title: 'Service Delivery',
          options: ['On-site Doorstep Service', 'Remote Online Session', 'Direct Phone Consultation']
        }
      ]
    }

    const initialAnswers = {}
    if (config.questions) {
      config.questions.forEach((q) => {
        initialAnswers[q.title] = q.options[0]
      })
    }

    setCurrentBookingService({
      title: serviceTitle,
      desc: serviceObj?.desc || config.tagline,
      image: config.deviceScreenImage || serviceObj?.image || realPhotos.heroHardware,
      eyebrow: config.eyebrow,
      tagline: config.tagline,
      deviceBadge: config.deviceBadge,
      questions: config.questions || []
    })
    setBookingAnswers(initialAnswers)
    setBookingCustomer({ name: '', phone: '', email: '', notes: '' })
    setBookingStep(1)
    setBookingError('')
    setBookingSuccessData(null)
    setBookingModalOpen(true)
  }

  const handleSelectOption = (questionTitle, optionVal) => {
    setBookingAnswers(prev => ({
      ...prev,
      [questionTitle]: optionVal
    }))
  }

  const handleBookingSubmit = async (e) => {
    e.preventDefault()
    if (!bookingCustomer.name.trim()) {
      setBookingError('Please enter your Name.')
      return
    }
    if (!bookingCustomer.phone.trim() || bookingCustomer.phone.trim().length < 10) {
      setBookingError('Please enter a valid 10-digit Contact Phone Number.')
      return
    }
    if (!bookingCustomer.email.trim() || !bookingCustomer.email.includes('@')) {
      setBookingError('Please enter a valid Gmail / Email address.')
      return
    }

    setBookingSubmitting(true)
    setBookingError('')
    const generatedId = 'MS-' + Math.floor(100000 + Math.random() * 900000)

    try {
      const res = await fetch('/api/send-booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingId: generatedId,
          serviceName: currentBookingService?.title || 'IT Service',
          customerName: bookingCustomer.name,
          phone: bookingCustomer.phone,
          email: bookingCustomer.email,
          notes: bookingCustomer.notes,
          answers: bookingAnswers,
        })
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Failed to dispatch email')
      }

      setBookingSuccessData({ bookingId: generatedId, emailSent: true })
      setBookingStep(3)
    } catch (err) {
      console.warn('Booking API notification:', err)
      setBookingSuccessData({ bookingId: generatedId, emailSent: false, error: err.message })
      setBookingStep(3)
    } finally {
      setBookingSubmitting(false)
    }
  }

  const handleQuickLookup = (e) => {
    e.preventDefault()
    if (!searchPhone.trim()) return
    setSearchSuccess(true)
    setTimeout(() => {
      setSearchSuccess(false)
      setSearchPhone('')
    }, 5000)
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    setFormSubmitted(true)
    setTimeout(() => {
      setFormSubmitted(false)
      setFormName('')
      setFormPhone('')
      setFormMsg('')
    }, 6000)
  }

  const filteredServices = activeTab === 'all'
    ? itServicesList
    : itServicesList.filter((s) => s.category.toLowerCase().includes(activeTab.toLowerCase()))

  return (
    <div className="by-app">
      {/* ---------------------------------------------------------------- NAVBAR (FLEXIBLE, SERVICES DROPDOWN, BALANCED SPACING) */}
      <header className="by-header">
        <div className="by-header-inner">
          <a href="#home" className="by-brand">
            <div className="by-brand-logo-wrap">
              <img 
                src="/images/ms-official-logo.png" 
                alt="MS INFOTECH Logo" 
                className="by-brand-logo-img"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/images/ms-official-logo-transparent.png';
                }}
              />
            </div>
            <div className="by-brand-titles">
              <span className="by-brand-name">MS INFOTECH</span>
              <span className="by-brand-tagline">YOUR IT PARTNER</span>
            </div>
          </a>

          <nav className={`by-nav-menu ${mobileMenuOpen ? 'is-open' : ''}`}>
            <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
            
            {/* Services Dropdown */}
            <div 
              ref={dropdownRef}
              className={`by-nav-dropdown-wrap ${servicesDropdownOpen ? 'is-active' : ''}`}
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button 
                type="button" 
                className={`by-nav-dropdown-trigger ${servicesDropdownOpen ? 'active' : ''}`}
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                aria-expanded={servicesDropdownOpen}
              >
                <span>Services</span>
                <svg className={`by-dropdown-arrow ${servicesDropdownOpen ? 'open' : ''}`} viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"/>
                </svg>
              </button>

              {servicesDropdownOpen && (
                <div className="by-nav-dropdown-menu">
                  <div className="by-dropdown-group-title">IT SOLUTIONS &amp; SERVICES</div>
                  <a href="#services" className="by-dropdown-item" onClick={() => { setMobileMenuOpen(false); setServicesDropdownOpen(false) }}>
                    <span className="by-dropdown-item-icon">{Icons.laptop}</span>
                    <div className="by-dropdown-item-text">
                      <span className="by-dropdown-item-title">Desktop &amp; Laptop Support</span>
                      <span className="by-dropdown-item-desc">Hardware repair, OS optimization &amp; setup</span>
                    </div>
                  </a>
                  <a href="#services" className="by-dropdown-item" onClick={() => { setMobileMenuOpen(false); setServicesDropdownOpen(false) }}>
                    <span className="by-dropdown-item-icon">{Icons.network}</span>
                    <div className="by-dropdown-item-text">
                      <span className="by-dropdown-item-title">Network &amp; Wi-Fi Setup</span>
                      <span className="by-dropdown-item-desc">Secure cabling, routers &amp; Wi-Fi coverage</span>
                    </div>
                  </a>
                  <a href="#services" className="by-dropdown-item" onClick={() => { setMobileMenuOpen(false); setServicesDropdownOpen(false) }}>
                    <span className="by-dropdown-item-icon">{Icons.server}</span>
                    <div className="by-dropdown-item-text">
                      <span className="by-dropdown-item-title">Server Installation &amp; Maintenance</span>
                      <span className="by-dropdown-item-desc">Windows Server, updates &amp; active monitoring</span>
                    </div>
                  </a>
                  
                  <div className="by-dropdown-divider"></div>
                  <div className="by-dropdown-group-title">SOFTWARE &amp; APPS</div>
                  <a href="#app-dev" className="by-dropdown-item" onClick={() => { setMobileMenuOpen(false); setServicesDropdownOpen(false) }}>
                    <span className="by-dropdown-item-icon">{Icons.mobile}</span>
                    <div className="by-dropdown-item-text">
                      <span className="by-dropdown-item-title">iOS &amp; Android Apps</span>
                      <span className="by-dropdown-item-desc">React Native (RN) &amp; Expo mobile engineering</span>
                    </div>
                  </a>
                  <a href="#app-dev" className="by-dropdown-item" onClick={() => { setMobileMenuOpen(false); setServicesDropdownOpen(false) }}>
                    <span className="by-dropdown-item-icon">{Icons.database}</span>
                    <div className="by-dropdown-item-text">
                      <span className="by-dropdown-item-title">Laravel Backend &amp; APIs</span>
                      <span className="by-dropdown-item-desc">Secure, high-scale cloud REST APIs</span>
                    </div>
                  </a>
                  <a href="#app-dev" className="by-dropdown-item" onClick={() => { setMobileMenuOpen(false); setServicesDropdownOpen(false) }}>
                    <span className="by-dropdown-item-icon">{Icons.laptop}</span>
                    <div className="by-dropdown-item-text">
                      <span className="by-dropdown-item-title">Desktop Applications</span>
                      <span className="by-dropdown-item-desc">High-performance Windows &amp; Mac desktop apps</span>
                    </div>
                  </a>

                  <div className="by-dropdown-divider"></div>
                  <div className="by-dropdown-group-title">FOR BUSINESS</div>
                  <a href="#business-amc" className="by-dropdown-item" onClick={() => { setMobileMenuOpen(false); setServicesDropdownOpen(false) }}>
                    <span className="by-dropdown-item-icon">{Icons.diamond}</span>
                    <div className="by-dropdown-item-text">
                      <span className="by-dropdown-item-title">Annual Maintenance Contract (AMC)</span>
                      <span className="by-dropdown-item-desc">Continuous priority support &amp; maintenance</span>
                    </div>
                  </a>
                </div>
              )}
            </div>

            <a href="#why-choose" onClick={() => setMobileMenuOpen(false)}>Why Choose Us</a>
            <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Case Studies</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>About Us</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </nav>

          <div className="by-nav-actions">
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="by-btn-whatsapp" title="WhatsApp Chat">
              {Icons.whatsapp}
              <span>WhatsApp</span>
            </a>
            <a href={`tel:${PHONE_RAW}`} className="by-btn-yellow">
              {Icons.phone}
              <span>Call Support</span>
            </a>
            <button
              className="by-hamburger"
              aria-label="Toggle navigation"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* ---------------------------------------------------------------- 1. HERO SECTION (WHITE BG + LITE BLACK SHADED GRID + YELLOW SHIRT INDIAN MAN) */}
        <section className="by-hero" id="home">
          <div className="by-hero-grid-bg"></div>

          <div className="by-container by-hero-layout">
            
            {/* Left Hero Column: Bold Thick Black Headline & Quick Request Box */}
            <div className="by-hero-left">
              <div className="by-hero-badge">
                <span className="by-badge-dot"></span>
                <span>IT SOLUTIONS | SERVICES | SUPPORT</span>
              </div>

              <h1 className="by-hero-title">
                Your Complete IT Partner for <span className="by-highlight-yellow">Home &amp; Business</span>
              </h1>

              <p className="by-hero-subtitle">
                We provide reliable and professional IT support, solutions, and services to keep you connected, secure, and productive. From computer maintenance and networking to IT infrastructure and custom application development, MS INFOTECH is your trusted partner for all your technology needs.
              </p>

              {/* Quick Request Callback Bar (Black, White & Yellow) */}
              <div className="by-lookup-card">
                <div className="by-lookup-header">
                  <div className="by-lookup-label">
                    <span className="by-yellow-icon">{Icons.bolt}</span>
                    <strong>Instant Service Request &amp; Callback</strong>
                  </div>
                  <span className="by-lookup-coverage">
                    {Icons.pin} Serving Across Tamil Nadu
                  </span>
                </div>

                <form className="by-lookup-form" onSubmit={handleQuickLookup}>
                  <div className="by-lookup-select-wrap">
                    <select
                      className="by-lookup-select"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                    >
                      <option value="Desktop & Laptop Support">Desktop &amp; Laptop Support</option>
                      <option value="Network & Wi-Fi Setup">Network &amp; Wi-Fi Setup</option>
                      <option value="Server Installation & Maintenance">Server Installation &amp; Maint.</option>
                      <option value="Firewall Configuration">Firewall &amp; Endpoint Security</option>
                      <option value="React Native & Expo Apps">React Native &amp; Expo Mobile Apps</option>
                      <option value="Laravel Backend & APIs">Laravel Backend &amp; APIs</option>
                      <option value="Annual Maintenance Contract (AMC)">Annual Maintenance Contract (AMC)</option>
                    </select>
                  </div>

                  <div className="by-lookup-input-wrap">
                    <span className="by-lookup-flag">IN +91</span>
                    <input
                      type="tel"
                      className="by-lookup-input"
                      placeholder="Enter mobile number"
                      value={searchPhone}
                      onChange={(e) => setSearchPhone(e.target.value)}
                      required
                    />
                  </div>

                  <button type="submit" className="by-btn-yellow by-btn-submit">
                    <span>Request Callback</span>
                    <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"/>
                    </svg>
                  </button>
                </form>

                {searchSuccess && (
                  <div className="by-lookup-alert">
                    {Icons.checkShield}
                    <span>Request Received! Our engineer will call you shortly on <strong>+91 {searchPhone}</strong> for {selectedService}.</span>
                  </div>
                )}

                <div className="by-lookup-footer">
                  <span className="by-muted-txt">Quick Links:</span>
                  <a href="#services">Laptop Repair</a> • 
                  <a href="#services">Wi-Fi Setup</a> • 
                  <a href="#services">Windows Server</a> • 
                  <a href="#app-dev">React Native / Expo</a> •
                  <a href="#app-dev">Laravel Backend</a>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="by-hero-ctas">
                <a href="#services" className="by-btn-yellow by-btn-lg">
                  Explore Our Services
                </a>
                <a href="#contact" className="by-btn-black by-btn-lg">
                  Contact Us
                </a>
                <a href={`tel:${PHONE_RAW}`} className="by-hero-direct-call">
                  <span className="by-call-circle">{Icons.phone}</span>
                  <div className="by-call-meta">
                    <small>Direct Helpline</small>
                    <strong>{PHONE_NUMBER}</strong>
                  </div>
                </a>
              </div>

              <div className="by-hero-trust-row">
                <div className="by-trust-item">
                  <span className="by-trust-icon">{Icons.bolt}</span>
                  <span>Quick Response</span>
                </div>
                <div className="by-trust-item">
                  <span className="by-trust-icon">{Icons.pin}</span>
                  <span>On-site Across TN</span>
                </div>
                <div className="by-trust-item">
                  <span className="by-trust-icon">{Icons.shield}</span>
                  <span>Data Security</span>
                </div>
              </div>
            </div>

            {/* Right Hero Column: Professional Indian Male in Yellow Shirt Photo */}
            <div className="by-hero-right">
              <div className="by-char-frame-wrap">
                
                {/* Floating Tech Badge Top Left */}
                <div className="by-floating-badge by-float-top">
                  <div className="by-badge-icon-box">
                    {Icons.shield}
                  </div>
                  <div>
                    <span className="by-badge-tag">EXPERT SUPPORT</span>
                    <strong>MS INFOTECH Partner</strong>
                  </div>
                </div>

                {/* Main Character Image Card */}
                <div className="by-char-card">
                  <img
                    src={realPhotos.heroIndianYellow}
                    alt="Professional Indian IT Engineer wearing yellow shirt"
                    className="by-char-image"
                  />
                  <div className="by-char-overlay-gradient"></div>
                  
                  <div className="by-char-bottom-info">
                    <div className="by-char-status">
                      <span className="by-live-pulse"></span>
                      <span>Ready for On-site Dispatch</span>
                    </div>
                    <h4>Tamil Nadu IT Support &amp; App Development</h4>
                    <p>Doorstep computer repair, network setup &amp; custom software engineering.</p>
                  </div>
                </div>

                {/* Floating Tech Badge Bottom Right */}
                <div className="by-floating-badge by-float-bottom">
                  <div className="by-badge-icon-box by-badge-yellow">
                    {Icons.bolt}
                  </div>
                  <div>
                    <span className="by-badge-tag">&lt; 30 MIN DISPATCH</span>
                    <strong>Prompt On-site Assistance</strong>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* ---------------------------------------------------------------- TRUST / NUMBERS BANNER */}
        <section className="by-stats-banner">
          <div className="by-container">
            <div className="by-stats-grid">
              <div className="by-stat-card">
                <div className="by-stat-number">45+</div>
                <div className="by-stat-label">Projects Completed</div>
                <div className="by-stat-sub">Web, Mobile, Desktop &amp; Hardware</div>
              </div>
              <div className="by-stat-card">
                <div className="by-stat-number">25+</div>
                <div className="by-stat-label">Clients in 1st Month</div>
                <div className="by-stat-sub">Proven Growth (krishilab25.in)</div>
              </div>
              <div className="by-stat-card">
                <div className="by-stat-number">&lt; 30m</div>
                <div className="by-stat-label">Rapid Response Time</div>
                <div className="by-stat-sub">Fast Technician Turnaround</div>
              </div>
              <div className="by-stat-card">
                <div className="by-stat-number">24/7</div>
                <div className="by-stat-label">Support &amp; Maintenance</div>
                <div className="by-stat-sub">Continuous AMC Peace of Mind</div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- 2. ABOUT US SECTION */}
        <section className="by-section by-about-section" id="about">
          <div className="by-container">
            <div className="by-about-grid">
              <div className="by-about-image-wrap">
                <img
                  src={realPhotos.aboutTeam}
                  alt="MS INFOTECH certified engineering team"
                  className="by-about-img"
                />
                <div className="by-about-badge-card">
                  <div className="by-badge-check-icon">{Icons.checkShield}</div>
                  <div>
                    <strong>Your Trusted Technology Partner</strong>
                    <p>Delivering dependable IT solutions across Tamil Nadu</p>
                  </div>
                </div>
              </div>

              <div className="by-about-text">
                <div className="by-section-eyebrow">ABOUT MS INFOTECH</div>
                <h2 className="by-section-title">
                  Dedicated to Delivering Dependable IT Support &amp; Innovative Solutions
                </h2>
                <p className="by-section-desc">
                  MS INFOTECH is an IT solutions and technology service provider dedicated to delivering reliable IT support, professional services, and innovative software solutions.
                </p>
                <p className="by-section-desc">
                  We help individuals and businesses simplify their technology needs through computer support, networking, server maintenance, cybersecurity, IT infrastructure, and application development. Our goal is to provide dependable technology solutions that help our customers stay connected, secure, and productive.
                </p>

                <div className="by-mission-vision-grid">
                  <div className="by-mv-card">
                    <div className="by-mv-icon">{Icons.target}</div>
                    <div className="by-mv-body">
                      <h3>Our Mission</h3>
                      <p>To deliver reliable, affordable, and professional IT solutions that empower individuals and businesses through technology.</p>
                    </div>
                  </div>

                  <div className="by-mv-card">
                    <div className="by-mv-icon">{Icons.rocket}</div>
                    <div className="by-mv-body">
                      <h3>Our Vision</h3>
                      <p>To become a trusted technology partner by providing innovative IT services and digital solutions for a better tomorrow.</p>
                    </div>
                  </div>
                </div>

                <div className="by-about-action-row">
                  <a href="#services" className="by-btn-yellow">Explore Services</a>
                  <a href={`tel:${PHONE_RAW}`} className="by-btn-black">Call Our Team</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- 3. IT SOLUTIONS & SERVICES */}
        <section className="by-section by-services-section" id="services">
          <div className="by-container">
            <div className="by-section-header-center">
              <span className="by-section-eyebrow">IT SOLUTIONS &amp; SERVICES</span>
              <h2 className="by-section-title">Complete IT Solutions for Your Business</h2>
              <p className="by-section-desc">
                We provide comprehensive IT support and maintenance services to keep your systems running smoothly.
              </p>

              {/* Service Filter Tabs */}
              <div className="by-category-tabs">
                {['all', 'hardware', 'networking', 'server', 'security', 'amc'].map((tab) => (
                  <button
                    key={tab}
                    className={`by-tab-btn ${activeTab === tab ? 'is-active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab === 'all' && 'All 10 Services'}
                    {tab === 'hardware' && 'Hardware & Support'}
                    {tab === 'networking' && 'Network & Wi-Fi'}
                    {tab === 'server' && 'Servers & Cloud'}
                    {tab === 'security' && 'Security & Backup'}
                    {tab === 'amc' && 'AMC Contracts'}
                  </button>
                ))}
              </div>
            </div>

            <MobileScrollTrack className="by-services-grid">
              {filteredServices.map((service) => (
                <div key={service.num} className="by-service-card">
                  <div className="by-service-media">
                    <img src={service.image} alt={service.title} />
                    <span className="by-service-num">{service.num}</span>
                    <span className="by-service-tag">{service.badge}</span>
                  </div>
                  <div className="by-service-content">
                    <h3 className="by-service-heading">{service.title}</h3>
                    <p className="by-service-paragraph">{service.desc}</p>
                    <div className="by-service-footer">
                      <span className="by-service-category">{service.category}</span>
                      <button 
                        type="button" 
                        className="by-service-link by-service-btn"
                        onClick={() => handleOpenBooking(service.title, service)}
                      >
                        Book Now &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </MobileScrollTrack>
          </div>
        </section>

        {/* ---------------------------------------------------------------- 4. APP DEVELOPMENT SECTION (IOS, ANDROID, REACT NATIVE, EXPO, LARAVEL) */}
        <section className="by-section by-appdev-section" id="app-dev">
          <div className="by-container">
            <div className="by-appdev-hero-card">
              <div className="by-appdev-badge">Android + iOS + Web | All Types of Apps</div>
              <h2 className="by-appdev-title">
                Turning Your Ideas Into Powerful Apps for a Better Tomorrow
              </h2>
              <p className="by-appdev-lead">
                We transform your ideas into powerful digital products with modern design, reliable development, and scalable technology. From business applications to e-commerce platforms, we develop solutions that help businesses grow in the digital world.
              </p>
            </div>

            {/* Mobile App Development Trio (iOS, Android, React Native & Expo) */}
            <MobileScrollTrack className="by-mobile-trio-grid">
              <div className="by-trio-card">
                <div className="by-trio-icon-box">{Icons.mobile}</div>
                <h3>Android App Development</h3>
                <p>Custom Android applications designed to meet your business requirements using native Kotlin and React Native / Expo with full Play Store optimization.</p>
                <div className="by-trio-tags">
                  <span className="by-pill-tag">Android SDK</span>
                  <span className="by-pill-tag">React Native</span>
                  <span className="by-pill-tag">Expo</span>
                </div>
              </div>

              <div className="by-trio-card by-trio-featured">
                <div className="by-trio-badge">React Native &amp; Expo Leader</div>
                <div className="by-trio-icon-box by-icon-yellow">{Icons.code}</div>
                <h3>Cross-Platform App Development</h3>
                <p>Build once and deploy simultaneously on both iOS and Android using React Native (RN) and Expo SDK with shared logic, OTA updates, and native speed.</p>
                <div className="by-trio-tags">
                  <span className="by-pill-tag by-pill-yellow">React Native (RN)</span>
                  <span className="by-pill-tag by-pill-yellow">Expo SDK</span>
                  <span className="by-pill-tag by-pill-yellow">iOS + Android</span>
                </div>
              </div>

              <div className="by-trio-card">
                <div className="by-trio-icon-box">{Icons.laptop}</div>
                <h3>iOS App Development</h3>
                <p>Modern iOS applications with smooth fluid experiences and Apple Human Interface compliance using Swift, SwiftUI, React Native and Expo.</p>
                <div className="by-trio-tags">
                  <span className="by-pill-tag">iOS / iPhone / iPad</span>
                  <span className="by-pill-tag">Swift</span>
                  <span className="by-pill-tag">React Native</span>
                </div>
              </div>
            </MobileScrollTrack>

            {/* Core Tech Stack Banner (iOS, Android, React Native, Expo, Laravel Backend) */}
            <div className="by-tech-stack-banner">
              <div className="by-tech-stack-header">
                <span className="by-tech-badge">PRODUCTION TECH STACK</span>
                <h3>Engineered with Modern Industry Standards</h3>
                <p>High performance mobile frontends paired with robust, secure backend architectures.</p>
              </div>

              <MobileScrollTrack className="by-tech-items-grid">
                <div className="by-tech-item">
                  <div className="by-tech-icon-wrap">{Icons.code}</div>
                  <div>
                    <strong>React Native &amp; Expo</strong>
                    <span>iOS &amp; Android Cross-Platform Apps</span>
                  </div>
                </div>

                <div className="by-tech-item">
                  <div className="by-tech-icon-wrap">{Icons.database}</div>
                  <div>
                    <strong>Laravel Backend</strong>
                    <span>Scalable REST APIs, Sanctum &amp; Queues</span>
                  </div>
                </div>

                <div className="by-tech-item">
                  <div className="by-tech-icon-wrap">{Icons.mobile}</div>
                  <div>
                    <strong>iOS &amp; Android Native</strong>
                    <span>Camera, Bluetooth, Push Notifications &amp; GPS</span>
                  </div>
                </div>

                <div className="by-tech-item">
                  <div className="by-tech-icon-wrap">{Icons.server}</div>
                  <div>
                    <strong>MySQL &amp; Cloud Infra</strong>
                    <span>High-Concurrency Data &amp; Secure Backups</span>
                  </div>
                </div>
              </MobileScrollTrack>
            </div>

            {/* 6 Development Services */}
            <div className="by-sub-heading-wrap">
              <h3 className="by-sub-heading">Our Development Services</h3>
              <p className="by-sub-text">End-to-end software engineering built for performance, security, and scale.</p>
            </div>

            <MobileScrollTrack className="by-dev-services-grid">
              {devServicesList.map((item) => (
                <div key={item.num} className="by-dev-card">
                  <div className="by-dev-card-top">
                    <span className="by-dev-icon">{item.icon}</span>
                    <span className="by-dev-num">{item.num}</span>
                  </div>
                  <h4 className="by-dev-title">{item.title}</h4>
                  <p className="by-dev-desc">{item.desc}</p>
                  <div className="by-dev-footer">
                    <span className="by-dev-tag">{item.tag}</span>
                    <button 
                      type="button" 
                      className="by-dev-book-btn"
                      onClick={() => handleOpenBooking(item.title, item)}
                    >
                      Book &rarr;
                    </button>
                  </div>
                </div>
              ))}
            </MobileScrollTrack>

            {/* Types of Applications We Develop */}
            <div className="by-sub-heading-wrap" style={{ marginTop: '3.5rem' }}>
              <h3 className="by-sub-heading">Types of Applications We Develop</h3>
              <p className="by-sub-text">From Concept to Launch – We Turn Your Ideas Into Reality.</p>
            </div>

            <MobileScrollTrack className="by-app-types-grid">
              {appTypes.map((app, idx) => (
                <div key={idx} className="by-app-type-card">
                  <div className="by-app-type-icon">{app.icon}</div>
                  <div className="by-app-type-body">
                    <h4>{app.title}</h4>
                    <span className="by-app-type-sub">{app.subtitle}</span>
                    <p>{app.desc}</p>
                  </div>
                </div>
              ))}
            </MobileScrollTrack>

            <div className="by-appdev-banner-cta">
              <div>
                <h3>Ready to build your next mobile or web application?</h3>
                <p>Schedule a free technical architecture consultation with our engineering team.</p>
              </div>
              <a href="#contact" className="by-btn-yellow by-btn-lg">
                Discuss Your Project &rarr;
              </a>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- B2B / AMC SECTION (BLACK & YELLOW HIGHLIGHT) */}
        <section className="by-section by-business-section" id="business-amc">
          <div className="by-container">
            <div className="by-business-box">
              <div className="by-business-content">
                <span className="by-business-tag">MS INFOTECH FOR BUSINESS</span>
                <h2 className="by-business-title">
                  Enterprise IT Infrastructure &amp; Annual Maintenance Contracts (AMC)
                </h2>
                <p className="by-business-desc">
                  Keep your company running with zero unplanned interruptions. Our AMC plans cover regular hardware health audits, server monitoring, automatic backup verification, network security, and on-site emergency dispatch.
                </p>
                <div className="by-business-points">
                  <div className="by-bpoint">
                    <span className="by-bcheck">{Icons.checkShield}</span>
                    <div>
                      <strong>Dedicated Account Technicians</strong>
                      <p>Single point of contact for all your office systems.</p>
                    </div>
                  </div>
                  <div className="by-bpoint">
                    <span className="by-bcheck">{Icons.checkShield}</span>
                    <div>
                      <strong>Scheduled Preventive Maintenance</strong>
                      <p>Routine hardware inspection and software patching.</p>
                    </div>
                  </div>
                  <div className="by-bpoint">
                    <span className="by-bcheck">{Icons.checkShield}</span>
                    <div>
                      <strong>Priority Service Level Agreement (SLA)</strong>
                      <p>Guaranteed fast on-site support across Tamil Nadu.</p>
                    </div>
                  </div>
                </div>
                <div className="by-business-actions">
                  <a href={`tel:${PHONE_RAW}`} className="by-btn-yellow">
                    Get an AMC Quote
                  </a>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="by-btn-outline-white">
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              <div className="by-business-image">
                <img
                  src={realPhotos.heroServer}
                  alt="Enterprise IT Server and Network rack maintenance"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- 5. WHY CHOOSE US? SECTION */}
        <section className="by-section by-why-section" id="why-choose">
          <div className="by-container">
            <div className="by-section-header-center">
              <span className="by-section-eyebrow">WHY CHOOSE US?</span>
              <h2 className="by-section-title">Your Success, Our Support</h2>
              <p className="by-section-desc">
                We are committed to delivering dependable IT solutions and professional services.
              </p>
            </div>

            <MobileScrollTrack className="by-pillars-grid">
              {whyChoosePillars.map((pillar, idx) => (
                <div key={idx} className="by-pillar-card">
                  <div className="by-pillar-icon-box">{pillar.icon}</div>
                  <h3 className="by-pillar-title">{pillar.title}</h3>
                  <p className="by-pillar-desc">{pillar.desc}</p>
                  <div className="by-pillar-metric">{pillar.metric}</div>
                </div>
              ))}
            </MobileScrollTrack>
          </div>
        </section>

        {/* ---------------------------------------------------------------- 6. OUR APPROACH SECTION */}
        <section className="by-section by-approach-section" id="approach">
          <div className="by-container">
            <div className="by-section-header-center">
              <span className="by-section-eyebrow">OUR APPROACH</span>
              <h2 className="by-section-title">Technology Solutions Made Simple</h2>
              <p className="by-section-desc">
                A structured four-step methodology to assess, execute, and sustain your technological operations.
              </p>
            </div>

            <MobileScrollTrack className="by-approach-grid">
              {approachSteps.map((step) => (
                <div key={step.num} className="by-approach-card">
                  <div className="by-approach-top">
                    <span className="by-step-badge">{step.num}</span>
                    <span className="by-step-tag">{step.tag}</span>
                  </div>
                  <h3 className="by-approach-title">{step.title}</h3>
                  <p className="by-approach-desc">{step.desc}</p>
                  <div className="by-approach-bar"></div>
                </div>
              ))}
            </MobileScrollTrack>
          </div>
        </section>

        {/* ---------------------------------------------------------------- 6.5 CLIENT TESTIMONIALS & CASE STUDIES */}
        <section className="by-section by-testimonials-section" id="testimonials">
          <div className="by-container">
            <div className="by-section-header-center">
              <span className="by-section-eyebrow">CLIENT RESULTS &amp; CASE STUDIES</span>
              <h2 className="by-section-title">Trusted By Real Businesses Across Tamil Nadu</h2>
              <p className="by-section-desc">
                From specialized lab diagnostic platforms to corporate inventory systems and industrial weighbridge dual apps — explore our verified delivered projects.
              </p>
              
              <div className="by-testi-headline-stat">
                <span className="by-stat-highlight-chip">45+ Projects Completed</span>
                <span className="by-stat-highlight-divider">•</span>
                <span className="by-stat-highlight-text">Proven Growth &amp; 100% On-Time Delivery</span>
              </div>
            </div>

            <MobileScrollTrack className="by-testimonials-grid">
              {clientCaseStudies.map((cs) => (
                <div key={cs.id} className="by-testi-card">
                  <div className="by-testi-header">
                    <div className="by-testi-meta-top">
                      <span className="by-testi-badge">{cs.highlight}</span>
                      <span className="by-testi-verified-pill">✓ {cs.verifiedTag}</span>
                    </div>

                    <div className="by-testi-stars">
                      {[...Array(cs.rating)].map((_, i) => (
                        <svg key={i} viewBox="0 0 20 20" fill="#FFD200" width="18" height="18">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    <h3 className="by-testi-name">{cs.name}</h3>
                    <p className="by-testi-tagline">{cs.tagline}</p>
                    <span className="by-testi-category-pill">{cs.category}</span>
                  </div>

                  <div className="by-testi-metric-callout">
                    <div className="by-testi-metric-number">{cs.metricValue}</div>
                    <div className="by-testi-metric-desc">{cs.metricLabel}</div>
                  </div>

                  <p className="by-testi-review-quote">
                    &ldquo;{cs.review}&rdquo;
                  </p>

                  <div className="by-testi-deliverables-box">
                    <span className="by-testi-deliverables-title">Key Capabilities Delivered:</span>
                    <ul className="by-testi-deliverables-list">
                      {cs.deliverables.map((item, idx) => (
                        <li key={idx}>
                          <span className="by-testi-check">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="by-testi-card-action">
                    {cs.hasLiveLink ? (
                      <a 
                        href={cs.link} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="by-btn-yellow by-testi-visit-btn"
                      >
                        <span>Visit {cs.displayUrl}</span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                          <polyline points="15 3 21 3 21 9"></polyline>
                          <line x1="10" y1="14" x2="21" y2="3"></line>
                        </svg>
                      </a>
                    ) : (
                      <div className="by-testi-onsite-notice">
                        <span className="by-onsite-dot"></span>
                        <span>{cs.displayUrl}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </MobileScrollTrack>

            {/* Bottom Project CTA Banner */}
            <div className="by-testi-cta-banner">
              <div className="by-testi-cta-info">
                <span className="by-testi-cta-tag">ENTERPRISE &amp; MSME SOLUTIONS</span>
                <h3 className="by-testi-cta-heading">Want a high-impact website, customized billing CMS, or mobile/desktop application?</h3>
                <p className="by-testi-cta-sub">Join 45+ companies that chose MS INFOTECH as their long-term technology development &amp; IT partner.</p>
              </div>
              <div className="by-testi-cta-action">
                <a href="#contact" className="by-btn-yellow by-testi-primary-btn">
                  <span>Discuss Your Project</span>
                  <span>&rarr;</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- 7. CONTACT US SECTION */}
        <section className="by-section by-contact-section" id="contact">
          <div className="by-container">
            <div className="by-contact-grid">
              
              <div className="by-contact-info-col">
                <span className="by-section-eyebrow">CONTACT US</span>
                <h2 className="by-section-title">Let&apos;s Build Your Digital Future Together!</h2>
                <p className="by-section-desc">
                  Looking for reliable IT support, professional technology services, or custom application development? Get in touch with MS INFOTECH. We are ready to help you with your technology needs.
                </p>

                <div className="by-contact-cards-stack">
                  <div className="by-contact-detail-card">
                    <div className="by-detail-icon">{Icons.phone}</div>
                    <div>
                      <small>Direct Phone Support</small>
                      <a href={`tel:${PHONE_RAW}`} className="by-detail-link">
                        {PHONE_NUMBER}
                      </a>
                      <p className="by-detail-note">Available for emergency &amp; regular queries</p>
                    </div>
                  </div>

                  <div className="by-contact-detail-card">
                    <div className="by-detail-icon">{Icons.building}</div>
                    <div>
                      <small>Registered Office Address</small>
                      <address className="by-detail-addr">
                        {ADDRESS}
                      </address>
                    </div>
                  </div>

                  <div className="by-contact-detail-card">
                    <div className="by-detail-icon">{Icons.map}</div>
                    <div>
                      <small>Service Coverage</small>
                      <strong className="by-detail-coverage">Tamil Nadu (All Areas)</strong>
                      <p className="by-detail-note">On-site doorstep support &amp; remote assistance</p>
                    </div>
                  </div>
                </div>

                <div className="by-direct-action-buttons">
                  <a href={`tel:${PHONE_RAW}`} className="by-btn-yellow">
                    Call Now
                  </a>
                  <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="by-btn-whatsapp-full">
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Interactive Inquiry Form */}
              <div className="by-contact-form-col">
                <div className="by-form-card">
                  <div className="by-form-header">
                    <h3>Get In Touch / Discuss Your Project</h3>
                    <p>Fill out this form and our support engineer will contact you immediately.</p>
                  </div>

                  {formSubmitted ? (
                    <div className="by-form-success">
                      <div className="by-success-check">{Icons.checkShield}</div>
                      <h4>Thank You!</h4>
                      <p>Your message has been delivered to MS INFOTECH. Our team will contact you shortly.</p>
                    </div>
                  ) : (
                    <form className="by-form" onSubmit={handleFormSubmit}>
                      <div className="by-form-field">
                        <label>Your Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Ramesh Kumar"
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                        />
                      </div>

                      <div className="by-form-field">
                        <label>Your Phone Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 98765 43210"
                          value={formPhone}
                          onChange={(e) => setFormPhone(e.target.value)}
                        />
                      </div>

                      <div className="by-form-field">
                        <label>Service Needed *</label>
                        <select
                          value={formService}
                          onChange={(e) => setFormService(e.target.value)}
                        >
                          <option value="Desktop & Laptop Support">Desktop &amp; Laptop Support</option>
                          <option value="Network & Wi-Fi Setup">Network &amp; Wi-Fi Setup</option>
                          <option value="Server Installation & Maintenance">Server Installation &amp; Maintenance</option>
                          <option value="Firewall Configuration & Support">Firewall Configuration &amp; Support</option>
                          <option value="Printer & Hardware Support">Printer &amp; Hardware Support</option>
                          <option value="Backup & Data Protection">Backup &amp; Data Protection</option>
                          <option value="Antivirus / Endpoint Security">Antivirus / Endpoint Security</option>
                          <option value="Microsoft 365 & Windows Support">Microsoft 365 &amp; Windows Support</option>
                          <option value="IT Infrastructure Setup">IT Infrastructure Setup</option>
                          <option value="Annual Maintenance Contract (AMC)">Annual Maintenance Contract (AMC)</option>
                          <option value="React Native & Expo Apps">React Native &amp; Expo Apps (iOS + Android)</option>
                          <option value="Laravel Backend & APIs">Laravel Backend &amp; APIs</option>
                          <option value="Custom Software Development">Custom Software Development</option>
                        </select>
                      </div>

                      <div className="by-form-field">
                        <label>Project Details / Message</label>
                        <textarea
                          rows={3}
                          placeholder="Tell us about your requirement or problem..."
                          value={formMsg}
                          onChange={(e) => setFormMsg(e.target.value)}
                        ></textarea>
                      </div>

                      <button type="submit" className="by-form-submit-btn">
                        Submit Inquiry &rarr;
                      </button>
                    </form>
                  )}
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      {/* ---------------------------------------------------------------- 8. FOOTER CONTENT */}
      <footer className="by-footer">
        <div className="by-container">
          <div className="by-footer-main-grid">
            
            {/* Brand column */}
            <div className="by-footer-brand-col">
              <div className="by-footer-brand">
                <div className="by-brand-logo-wrap by-footer-logo-wrap">
                  <img 
                    src="/images/ms-official-logo-white.png" 
                    alt="MS INFOTECH Logo" 
                    className="by-footer-logo-img"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/ms-official-logo.png';
                    }}
                  />
                </div>
                <div>
                  <span className="by-brand-name by-white">MS INFOTECH</span>
                  <p className="by-brand-tagline">YOUR IT PARTNER</p>
                </div>
              </div>
              
              <p className="by-footer-about-text">
                Your Complete IT Partner for Home &amp; Business. We provide reliable IT support, networking, infrastructure, security, and professional application development services across Tamil Nadu.
              </p>

              <div className="by-footer-direct-contact">
                <a href={`tel:${PHONE_RAW}`} className="by-footer-phone-badge">
                  {Icons.phone}
                  <strong>{PHONE_NUMBER}</strong>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="by-footer-col">
              <h4 className="by-footer-title">Quick Links</h4>
              <ul className="by-footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#services">IT Services</a></li>
                <li><a href="#app-dev">App Development</a></li>
                <li><a href="#business-amc">Business AMC</a></li>
                <li><a href="#why-choose">Why Choose Us</a></li>
                <li><a href="#testimonials">Case Studies &amp; Reviews</a></li>
                <li><a href="#approach">Our Approach</a></li>
                <li><a href="#contact">Contact Us</a></li>
              </ul>
            </div>

            {/* IT Services */}
            <div className="by-footer-col">
              <h4 className="by-footer-title">Our Services</h4>
              <ul className="by-footer-links">
                <li><a href="#services">Computer &amp; Laptop Support</a></li>
                <li><a href="#services">Network &amp; Wi-Fi Solutions</a></li>
                <li><a href="#services">Server Maintenance</a></li>
                <li><a href="#services">Cybersecurity &amp; Firewall</a></li>
                <li><a href="#services">IT Infrastructure</a></li>
                <li><a href="#services">Backup &amp; Data Protection</a></li>
                <li><a href="#services">Annual Maintenance Contract</a></li>
              </ul>
            </div>

            {/* App Development & Office Info */}
            <div className="by-footer-col">
              <h4 className="by-footer-title">App Development</h4>
              <ul className="by-footer-links">
                <li><a href="#app-dev">React Native &amp; Expo Apps</a></li>
                <li><a href="#app-dev">Laravel Backend Architecture</a></li>
                <li><a href="#app-dev">iOS &amp; Android Native</a></li>
                <li><a href="#app-dev">Web Applications</a></li>
                <li><a href="#app-dev">UI/UX Design</a></li>
              </ul>

              <h4 className="by-footer-title" style={{ marginTop: '1.5rem' }}>Office Address</h4>
              <address className="by-footer-address">
                {ADDRESS}
              </address>
            </div>

          </div>

          <div className="by-footer-bottom">
            <p className="by-footer-slogan">Your IT Partner for a Better Tomorrow.</p>
            <p className="by-footer-copyright">
              &copy; 2026 MS INFOTECH. All Rights Reserved. Serving Across Tamil Nadu.
            </p>
          </div>
        </div>
      </footer>

      {/* ================================================================
          DYNAMIC SERVICE BOOKING MODAL (INTERACTIVE QUESTIONS + AUTO RESEND EMAIL)
          ================================================================ */}
      {bookingModalOpen && currentBookingService && (
        <div className="by-modal-overlay" onClick={() => setBookingModalOpen(false)}>
          <div className="by-modal-card" onClick={(e) => e.stopPropagation()}>
            
            {/* Modal Top Header with Dynamic Device Screen Mockup */}
            <div className="by-modal-hero">
              <button 
                type="button" 
                className="by-modal-close-btn"
                onClick={() => setBookingModalOpen(false)}
                aria-label="Close"
              >
                ✕
              </button>

              <div className="by-modal-hero-left">
                <span className="by-modal-eyebrow">{currentBookingService.eyebrow}</span>
                <h3 className="by-modal-title">{currentBookingService.title}</h3>
                <p className="by-modal-tagline">{currentBookingService.tagline}</p>
                <div className="by-modal-dispatch-badge">
                  <span className="by-live-pulse"></span>
                  <span>Doorstep &amp; Remote Support Active</span>
                </div>
              </div>

              {/* Dynamic Screen Device Mockup */}
              <div className="by-modal-device-frame">
                <div className="by-device-screen-bar">
                  <span className="by-dot by-dot-red"></span>
                  <span className="by-dot by-dot-yellow"></span>
                  <span className="by-dot by-dot-green"></span>
                  <span className="by-device-title-text">{currentBookingService.deviceBadge}</span>
                </div>
                <div className="by-device-screen-inner">
                  <img 
                    src={currentBookingService.image} 
                    alt={currentBookingService.title} 
                    className="by-device-screen-img"
                  />
                  <div className="by-device-overlay-tag">
                    {currentBookingService.deviceBadge}
                  </div>
                </div>
              </div>
            </div>

            {/* Stepper Progress Bar */}
            <div className="by-modal-stepper">
              <div className={`by-step-item ${bookingStep >= 1 ? 'is-active' : ''} ${bookingStep > 1 ? 'is-completed' : ''}`}>
                <div className="by-step-circle">{bookingStep > 1 ? '✓' : '1'}</div>
                <div className="by-step-text">
                  <strong>Requirements</strong>
                  <span>Diagnostic Questions</span>
                </div>
              </div>

              <div className={`by-step-line ${bookingStep >= 2 ? 'is-active' : ''}`}></div>

              <div className={`by-step-item ${bookingStep >= 2 ? 'is-active' : ''} ${bookingStep > 2 ? 'is-completed' : ''}`}>
                <div className="by-step-circle">{bookingStep > 2 ? '✓' : '2'}</div>
                <div className="by-step-text">
                  <strong>Contact Details</strong>
                  <span>Phone &amp; Gmail</span>
                </div>
              </div>

              <div className={`by-step-line ${bookingStep === 3 ? 'is-active' : ''}`}></div>

              <div className={`by-step-item ${bookingStep === 3 ? 'is-active' : ''}`}>
                <div className="by-step-circle">{bookingStep === 3 ? '✓' : '3'}</div>
                <div className="by-step-text">
                  <strong>Confirmation</strong>
                  <span>Email Dispatched</span>
                </div>
              </div>
            </div>

            {/* Step Body */}
            <div className="by-modal-body">
              {/* STEP 1: Meaningful Interactive Questions with Choice Cards */}
              {bookingStep === 1 && (
                <div className="by-step-content">
                  <div className="by-questions-list">
                    {currentBookingService.questions.map((q, qIdx) => (
                      <div key={q.id || qIdx} className="by-question-group">
                        <label className="by-question-label">
                          <span className="by-question-num">{qIdx + 1}</span>
                          <span>{q.title}</span>
                        </label>
                        <div className="by-options-grid">
                          {q.options.map((opt) => {
                            const isSelected = bookingAnswers[q.title] === opt
                            return (
                              <button
                                key={opt}
                                type="button"
                                className={`by-option-chip ${isSelected ? 'is-selected' : ''}`}
                                onClick={() => handleSelectOption(q.title, opt)}
                              >
                                <span className="by-option-indicator">
                                  {isSelected ? '✓' : '○'}
                                </span>
                                <span className="by-option-text">{opt}</span>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="by-modal-actions">
                    <button
                      type="button"
                      className="by-btn-yellow by-btn-next"
                      onClick={() => setBookingStep(2)}
                    >
                      <span>Next: Enter Contact &amp; Gmail Details</span>
                      <span>&rarr;</span>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Contact Form (Phone & Gmail Mandatory) */}
              {bookingStep === 2 && (
                <form className="by-step-content" onSubmit={handleBookingSubmit}>
                  {/* Selected summary chips */}
                  <div className="by-selection-summary">
                    <span className="by-summary-title">Selected Customizations:</span>
                    <div className="by-summary-chips">
                      {Object.entries(bookingAnswers).map(([k, v]) => (
                        <span key={k} className="by-summary-chip">
                          <strong>{k}:</strong> {v}
                        </span>
                      ))}
                    </div>
                  </div>

                  {bookingError && (
                    <div className="by-modal-error-banner">
                      ⚠️ {bookingError}
                    </div>
                  )}

                  <div className="by-form-grid">
                    <div className="by-input-field">
                      <label>Your Full Name <span className="by-req">*</span></label>
                      <input
                        type="text"
                        placeholder="e.g. Ramesh Kumar"
                        value={bookingCustomer.name}
                        onChange={(e) => setBookingCustomer({ ...bookingCustomer, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="by-input-field">
                      <label>Contact Phone / Mobile <span className="by-req">*</span></label>
                      <input
                        type="tel"
                        placeholder="10-digit mobile (e.g. 9876543210)"
                        value={bookingCustomer.phone}
                        onChange={(e) => setBookingCustomer({ ...bookingCustomer, phone: e.target.value })}
                        required
                      />
                    </div>

                    <div className="by-input-field by-field-full">
                      <label>Gmail / Email Address <span className="by-req">* (Required for Auto-confirmation)</span></label>
                      <input
                        type="email"
                        placeholder="yourname@gmail.com"
                        value={bookingCustomer.email}
                        onChange={(e) => setBookingCustomer({ ...bookingCustomer, email: e.target.value })}
                        required
                      />
                    </div>

                    <div className="by-input-field by-field-full">
                      <label>Doorstep Address / Specific Issue Notes (Optional)</label>
                      <textarea
                        rows={2}
                        placeholder="Street address, area, landmark (e.g. Erode / Sivagiri / Perundurai)"
                        value={bookingCustomer.notes}
                        onChange={(e) => setBookingCustomer({ ...bookingCustomer, notes: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="by-modal-actions by-modal-actions-split">
                    <button
                      type="button"
                      className="by-btn-outline"
                      onClick={() => setBookingStep(1)}
                      disabled={bookingSubmitting}
                    >
                      &larr; Back to Questions
                    </button>

                    <button
                      type="submit"
                      className="by-btn-yellow by-btn-submit"
                      disabled={bookingSubmitting}
                    >
                      {bookingSubmitting ? (
                        <span>Sending Booking to Service Desk...</span>
                      ) : (
                        <>
                          <span>Confirm &amp; Dispatch Booking ⚡</span>
                          <span>&rarr;</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 3: Auto Confirmation & Resend Email Sent */}
              {bookingStep === 3 && (
                <div className="by-step-content by-success-step">
                  <div className="by-success-badge-icon">✓</div>
                  
                  <h3 className="by-success-title">Service Booking Dispatched!</h3>
                  <div className="by-booking-ref-badge">
                    Booking Reference ID: <strong>#{bookingSuccessData?.bookingId}</strong>
                  </div>

                  <p className="by-success-desc">
                    Thank you, <strong>{bookingCustomer.name}</strong>! An automated booking notification has been delivered directly to MS INFOTECH service desk (<strong>msinfotecherode@gmail.com</strong>) with reply-to set to <strong>{bookingCustomer.email}</strong>.
                  </p>

                  <div className="by-success-highlight-box">
                    <div className="by-highlight-row">
                      <span>Service:</span>
                      <strong>{currentBookingService.title}</strong>
                    </div>
                    <div className="by-highlight-row">
                      <span>Callback Phone:</span>
                      <strong>{bookingCustomer.phone}</strong>
                    </div>
                    <div className="by-highlight-row">
                      <span>Customer Email:</span>
                      <strong>{bookingCustomer.email}</strong>
                    </div>
                    <div className="by-highlight-row">
                      <span>Delivery Target:</span>
                      <strong>Within &lt; 30 Mins Doorstep Dispatch</strong>
                    </div>
                  </div>

                  <div className="by-success-buttons">
                    <a
                      href={`https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(
                        `Hi MS INFOTECH, I booked *${currentBookingService.title}* (ID: #${bookingSuccessData?.bookingId}).\nName: ${bookingCustomer.name}\nPhone: ${bookingCustomer.phone}\nGmail: ${bookingCustomer.email}`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="by-btn-whatsapp by-success-action"
                    >
                      {Icons.whatsapp}
                      <span>Instant WhatsApp Follow-up</span>
                    </a>

                    <a href={`tel:${PHONE_RAW}`} className="by-btn-yellow by-success-action">
                      {Icons.phone}
                      <span>Call Support (+91 63791 38533)</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    className="by-btn-close-modal"
                    onClick={() => setBookingModalOpen(false)}
                  >
                    Done / Close Window
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  )
}

export default App
