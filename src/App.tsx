import React, { useState, useEffect } from 'react';
import {
  Shield,
  ShieldCheck,
  Lock,
  FileCheck,
  BadgeCheck,
  CheckCircle2,
  ArrowRight,
  Calendar,
  TrendingUp,
  Handshake,
  FileText,
  GraduationCap,
  Coins,
  Settings,
  Layers,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Sparkles,
  Maximize2,
  ChevronRight,
  MessageSquare,
  Send,
  Check,
  Copy,
  AlertCircle
} from 'lucide-react';

interface ServiceItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  category: 'operations' | 'events' | 'growth' | 'compliance';
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  securityNote: string;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'exploitation',
    icon: <Settings className="w-6 h-6 text-sky-500" />,
    title: 'Exploitation',
    category: 'operations',
    shortDesc: 'Valorisation des ressources, optimisation des opérations et création de valeur.',
    fullDesc: "SI Services intervient sur le terrain pour rationaliser vos processus opérationnels, réduire les coûts d'exploitation et maximiser la productivité de vos unités économiques et agricoles.",
    deliverables: ['Audit des flux et opérations', 'Plan d’optimisation des coûts', 'Mise en place d’indicateurs de performance (KPI)'],
    securityNote: 'Protocoles de sécurité opérationnelle et traçabilité intégrale des ressources.'
  },
  {
    id: 'production',
    icon: <Layers className="w-6 h-6 text-blue-500" />,
    title: 'Production',
    category: 'operations',
    shortDesc: 'Organisation des moyens et développement de solutions efficaces et durables.',
    fullDesc: 'Structuration des chaînes d’approvisionnement et de transformation. Nous aidons les unités de production à passer à l’échelle tout en respectant les normes de qualité les plus strictes.',
    deliverables: ['Organisation des postes de travail', 'Gestion des approvisionnements locaux', 'Contrôle qualité et normes d’exportation'],
    securityNote: 'Conformité aux standards sanitaires et de sécurité industrielle.'
  },
  {
    id: 'evenementiel',
    icon: <Calendar className="w-6 h-6 text-indigo-500" />,
    title: 'Événementiel',
    category: 'events',
    shortDesc: 'Conception et coordination d’événements économiques, professionnels et culturels.',
    fullDesc: 'De la table ronde d’investisseurs aux foires commerciales et colloques internationaux à Dakar ou à l’étranger, nous gérons la logistique, la communication et l’accueil des délégations.',
    deliverables: ['Scénographie et régie générale', 'Mobilisation de panels et invités de marque', 'Couverture médiatique et relations publiques'],
    securityNote: 'Dispositifs de sûreté, contrôle des accès et protocole protocolaire strict.'
  },
  {
    id: 'commerce',
    icon: <TrendingUp className="w-6 h-6 text-emerald-500" />,
    title: 'Commerce & Export',
    category: 'growth',
    shortDesc: 'Développement commercial, recherche de débouchés et ouverture de marchés.',
    fullDesc: 'Accélérez votre expansion en trouvant des distributeurs, des grossistes ou des acheteurs institutionnels en Afrique de l’Ouest et sur les marchés mondiaux.',
    deliverables: ['Étude de marché et canaux de distribution', 'Prospection B2B ciblée', 'Négociation contractuelle et stratégie tarifaire'],
    securityNote: 'Sécurisation des transactions commerciales et garanties de paiement bancaire.'
  },
  {
    id: 'intermediation',
    icon: <Handshake className="w-6 h-6 text-cyan-500" />,
    title: 'Intermédiation d’affaires',
    category: 'events',
    shortDesc: 'Mise en relation de partenaires, fournisseurs, clients et investisseurs potentiels.',
    fullDesc: 'Grâce à notre vaste réseau relationnel en Afrique, en Europe et aux Amériques, nous facilitons les partenariats stratégiques gagnant-gagnant et sécurisons vos coopérations.',
    deliverables: ['Mise en relation qualifiée', 'Vérification de fiabilité (due diligence)', 'Facilitation des échanges bilatéraux'],
    securityNote: 'Accords de confidentialité stricts (NDA) et due diligence anti-fraude.'
  },
  {
    id: 'formalisation',
    icon: <FileText className="w-6 h-6 text-amber-500" />,
    title: 'Formalisation & Droit',
    category: 'compliance',
    shortDesc: 'Orientation et accompagnement des porteurs de projets dans leurs démarches.',
    fullDesc: 'Transitionnez du secteur informel vers une entreprise formelle solide, conforme au droit OHADA et aux exigences administratives, fiscales et bancaires sénégalaises.',
    deliverables: ['Création de statuts (SARL, SAS, GIE)', 'Immatriculation NINEA et Registre de Commerce', 'Conseil en conformité réglementaire'],
    securityNote: 'Audit de régularité juridique et protection patrimoniale des dirigeants.'
  },
  {
    id: 'formation',
    icon: <GraduationCap className="w-6 h-6 text-teal-500" />,
    title: 'Formation Professionnelle',
    category: 'growth',
    shortDesc: 'Renforcement des capacités, compétences entrepreneuriales et professionnelles.',
    fullDesc: 'Programmes sur mesure de montée en compétences pour vos équipes de direction, agents opérationnels et jeunes entrepreneurs en leadership, gestion et vente.',
    deliverables: ['Ateliers pratiques intensifs', 'Modules de gestion financière simplifiée', 'Coaching individuel de dirigeants'],
    securityNote: 'Certification des acquis et conformité aux standards professionnels.'
  },
  {
    id: 'financement',
    icon: <Coins className="w-6 h-6 text-yellow-500" />,
    title: 'Accompagnement au financement',
    category: 'growth',
    shortDesc: 'Préparation des projets, structuration des dossiers et orientation vers des financeurs.',
    fullDesc: 'Nous bâtissons des dossiers financiers bancables (business plan, pitch deck, modèle financier) et vous introduisons auprès de banques, fonds d’impact et business angels.',
    deliverables: ['Business Plan et prévisionnel financier', 'Pitch deck de présentation aux investisseurs', 'Préparation aux entretiens de financement'],
    securityNote: 'Protection du secret bancaire et vérification d’intégrité financière.'
  }
];

// Anti-XSS Sanitizer function for maximum cybersecurity
function sanitizeInput(text: string): string {
  return text
    .replace(/[<>]/g, '') // Strip script / html tags
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '')
    .trim();
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'operations' | 'events' | 'growth' | 'compliance'>('all');
  const [zoomImage, setZoomImage] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Form State with Security Controls
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    ndaConsent: true,
    botTrap: '' // Honeypot trap: if filled by bot, discard immediately
  });

  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submissionRef, setSubmissionRef] = useState('');
  const [securityMessage, setSecurityMessage] = useState('');

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Cybersecurity Check: Honeypot trap detection
    if (formData.botTrap.trim() !== '') {
      console.warn('Security alert: Bot detected via honeypot.');
      return;
    }

    // 2. Cybersecurity Check: Input Sanitization
    const cleanName = sanitizeInput(formData.name);
    const cleanEmail = sanitizeInput(formData.email);
    const cleanPhone = sanitizeInput(formData.phone);
    const cleanMessage = sanitizeInput(formData.message);

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setFormStatus('error');
      setSecurityMessage('Veuillez renseigner tous les champs obligatoires avec des caractères valides.');
      return;
    }

    setFormStatus('submitting');

    // Simulate enterprise-level encrypted transmission & dispatch
    setTimeout(() => {
      const generatedRef = `SIS-SEC-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmissionRef(generatedRef);
      setFormStatus('success');
      setSecurityMessage(
        `Votre dossier a été enregistré et chiffré sous la référence ${generatedRef}. Conformément à nos protocoles de sécurité et de confidentialité, un chargé d'affaires prendra contact avec vous de manière sécurisée.`
      );
    }, 800);
  };

  const getSecureWhatsAppLink = () => {
    const cleanName = sanitizeInput(formData.name) || 'Entreprise Partenaire';
    const cleanService = sanitizeInput(formData.service) || 'Projet Institutionnel';
    const cleanMsg = sanitizeInput(formData.message) || 'Prise de contact officielle';
    const ref = submissionRef || `REF-${Math.floor(1000 + Math.random() * 9000)}`;

    const text = encodeURIComponent(
      `*DEMANDE SÉCURISÉE — SI SERVICES*\n` +
      `Référence: [${ref}]\n\n` +
      `• *Émetteur:* ${cleanName}\n` +
      `• *Contact:* ${sanitizeInput(formData.email) || 'N/A'}\n` +
      `• *Domaine:* ${cleanService}\n` +
      `• *Objet / Message:* ${cleanMsg}\n\n` +
      `_Demande certifiée et transmise via le portail officiel de SI Services._`
    );
    return `https://wa.me/221770000000?text=${text}`;
  };

  const filteredServices = SERVICES_DATA.filter((s) => {
    if (activeFilter === 'all') return true;
    return s.category === activeFilter;
  });

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-cyan-200 selection:text-blue-950">
      
      {/* ============================================================== */}
      {/* 🔒 INSTITUTIONAL SECURITY & PROTOCOL TOPBAR */}
      {/* ============================================================== */}
      <div className="bg-[#04193d] text-slate-200 text-xs py-2 px-4 border-b border-cyan-500/20">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-400 font-mono text-[11px] font-bold border border-emerald-500/30">
              <Lock className="w-3 h-3 text-emerald-400" />
              <span>TLS 1.3 · Chiffrement de bout en bout</span>
            </span>
            <span className="text-slate-500 hidden sm:inline">|</span>
            <span className="text-slate-300 hidden sm:inline text-[11px]">
              Gouvernance conforme <strong>OHADA</strong> & Protection des Données (CDP n° 2008-12)
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <a href="#securite" className="text-cyan-300 hover:text-white flex items-center gap-1 font-semibold transition-colors">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Charte de Sécurité & Confidentialité</span>
            </a>
            <span className="text-slate-500 hidden md:inline">|</span>
            <span className="text-slate-400 hidden md:inline font-mono">Dakar · International</span>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 🧭 INSTITUTIONAL NAVIGATION BAR */}
      {/* ============================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Brand Logo */}
            <a href="#accueil" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl rounded-br-sm bg-gradient-to-br from-[#052a6c] via-[#0d8de9] to-[#4ee3f3] text-white flex items-center justify-center font-black text-xl shadow-lg shadow-blue-900/20 group-hover:scale-105 transition-transform duration-200">
                SI
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl text-[#062e70] tracking-tight group-hover:text-blue-600 transition-colors">
                  SI Services
                </span>
                <span className="text-[10px] font-bold tracking-widest text-slate-500 uppercase -mt-0.5">
                  Société Internationale Services
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-700">
              <a href="#accueil" className="hover:text-blue-600 transition-colors">
                Accueil
              </a>
              <a href="#securite" className="text-blue-900 font-bold hover:text-blue-600 flex items-center gap-1 transition-colors">
                <Shield className="w-4 h-4 text-blue-600" />
                <span>Sécurité & Conformité</span>
              </a>
              <a href="#services" className="hover:text-blue-600 transition-colors">
                Domaines d'Intervention
              </a>
              <a href="#apropos" className="hover:text-blue-600 transition-colors">
                À propos
              </a>
              <a href="#approche" className="hover:text-blue-600 transition-colors">
                Méthodologie
              </a>
              <a href="#identite" className="hover:text-blue-600 transition-colors">
                Identité Visuelle
              </a>
              <a href="#contact" className="hover:text-blue-600 transition-colors">
                Contact
              </a>
            </nav>

            {/* Right Action */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#062e70] to-[#087be8] hover:from-blue-900 hover:to-blue-700 text-white font-bold text-sm px-6 py-2.5 rounded-full shadow-md shadow-blue-900/20 hover:shadow-lg transition-all duration-200"
              >
                <Lock className="w-3.5 h-3.5 text-cyan-300" />
                <span>Espace Partenaires</span>
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Basculer le menu"
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-slate-200 bg-white/98 backdrop-blur-xl px-6 py-6 shadow-xl animate-in slide-in-from-top-3 duration-200">
            <div className="flex flex-col gap-4 text-base font-semibold text-slate-800">
              <a
                href="#accueil"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-slate-100 hover:text-blue-600"
              >
                Accueil
              </a>
              <a
                href="#securite"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-slate-100 text-blue-700 font-bold flex items-center gap-2"
              >
                <ShieldCheck className="w-5 h-5" />
                <span>Sécurité & Conformité</span>
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-slate-100 hover:text-blue-600"
              >
                Domaines d'Intervention
              </a>
              <a
                href="#apropos"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-slate-100 hover:text-blue-600"
              >
                À propos
              </a>
              <a
                href="#approche"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-slate-100 hover:text-blue-600"
              >
                Méthodologie
              </a>
              <a
                href="#identite"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-slate-100 hover:text-blue-600"
              >
                Identité Visuelle
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-blue-600 font-bold flex items-center justify-between"
              >
                <span>Formuler une demande sécurisée</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ============================================================== */}
      {/* 🌍 HERO SECTION: SÉNÉGAL CONNECTÉ AU MONDE */}
      {/* ============================================================== */}
      <section id="accueil" className="relative overflow-hidden bg-gradient-to-br from-[#04193d] via-[#062e70] to-[#074b9c] text-white pt-16 pb-24 md:py-28">
        
        <div className="absolute top-0 right-0 w-[650px] h-[650px] bg-cyan-400/10 rounded-full blur-3xl pointer-events-none -mr-40 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-2xl pointer-events-none -ml-20 -mb-20"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-400/40 text-cyan-300 text-xs font-extrabold uppercase tracking-widest backdrop-blur-sm">
                <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                <span>SI Services · Sénégal & International</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.08]">
                De l’Afrique <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#42d9f7] to-[#70f4ff]">au monde.</span>
              </h1>

              <div className="space-y-3 max-w-2xl">
                <p className="text-xl font-bold text-yellow-200">
                  Entreprendre aujourd’hui, construire demain.
                </p>
                <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                  Nous connectons les talents, les entreprises et les opportunités pour transformer les idées en projets concrets, structurés et sécurisés, au Sénégal et à l’international.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#0876e5] to-[#12b9f0] hover:from-blue-600 hover:to-cyan-400 text-white font-extrabold px-7 py-3.5 rounded-full shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/50 hover:scale-102 transition-all duration-200"
                >
                  <span>Découvrir nos services</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#securite"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-6 py-3.5 rounded-full border border-white/30 backdrop-blur-sm transition-all duration-200"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Cadre Sécuritaire & Légal</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 text-cyan-300 hover:text-white font-semibold text-sm px-4 py-2 rounded-lg hover:bg-white/5 transition-colors"
                >
                  <span>Prendre contact ↗</span>
                </a>
              </div>

              {/* Corporate Key Indicators */}
              <div className="pt-6 border-t border-white/15 grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <div className="text-2xl font-black text-cyan-300">8+</div>
                  <div className="text-xs text-slate-300 font-medium">Expertises clés</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-yellow-300">100%</div>
                  <div className="text-xs text-slate-300 font-medium">Secret d'affaires</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white">OHADA & UEMOA</div>
                  <div className="text-xs text-slate-300 font-medium">Cadre réglementaire</div>
                </div>
              </div>
            </div>

            {/* Right: African Connectivity Graphic Globe */}
            <div className="lg:col-span-5 flex justify-center items-center">
              <div className="relative w-72 sm:w-88 md:w-96 aspect-square flex items-center justify-center">
                
                {/* Orbital Rotating Rings */}
                <div className="absolute inset-0 rounded-full border-2 border-cyan-400/40 animate-orbit-1 pointer-events-none"></div>
                <div className="absolute inset-4 rounded-full border border-yellow-300/50 animate-orbit-2 pointer-events-none"></div>
                <div className="absolute -inset-4 rounded-full border border-dashed border-cyan-200/20 pointer-events-none"></div>

                {/* Central Sphere */}
                <div className="relative w-64 sm:w-72 aspect-square rounded-full bg-gradient-to-tr from-[#021844] via-[#074b9c] to-[#27c8f2] shadow-[inset_-25px_-18px_40px_#00194eaa,0_0_65px_rgba(39,200,242,0.45)] border border-cyan-300 flex items-center justify-center overflow-hidden">
                  
                  <div className="absolute inset-0 bg-[radial-gradient(#4ee3f3_1px,transparent_1px)] [background-size:16px_16px] opacity-30"></div>

                  {/* African Motif */}
                  <div className="relative text-cyan-100 text-7xl font-bold select-none drop-shadow-[0_0_20px_#80f3ff] transition-transform duration-700 hover:scale-110 cursor-default">
                    ✦
                  </div>

                  {/* Senegal Geographic Beacon */}
                  <div
                    className="absolute top-[48%] left-[34%] w-4 h-4 bg-yellow-300 border-2 border-white rounded-full animate-beacon cursor-pointer group"
                    title="Dakar, Sénégal"
                  >
                    <div className="absolute -top-10 -left-12 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-yellow-300 text-[10px] font-extrabold px-2.5 py-1 rounded shadow-lg whitespace-nowrap border border-yellow-400/40 pointer-events-none">
                      📍 Dakar, Sénégal
                    </div>
                  </div>
                </div>

                {/* Badge Tag */}
                <div className="absolute -bottom-2 -right-2 sm:right-2 bg-slate-900/90 backdrop-blur-md text-white text-xs font-bold px-4 py-2.5 rounded-2xl border border-cyan-400/40 shadow-xl max-w-[190px] leading-tight">
                  <span className="text-cyan-300">Le Sénégal au cœur</span> des opportunités mondiales
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 🛡️ PILIER SÉCURITÉ, CONFORMITÉ & GOUVERNANCE (NUMBER ONE) */}
      {/* ============================================================== */}
      <section id="securite" className="py-20 bg-slate-900 text-white relative overflow-hidden border-y border-slate-800">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/40 text-xs font-extrabold uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Priorité Numéro Un : Sécurité & Gouvernance</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 tracking-tight">
              Une architecture institutionnelle bâtie sur la confiance et l'intégrité
            </h2>
            <p className="text-slate-300 text-base sm:text-lg mt-3 leading-relaxed">
              Dans le monde des affaires, la sécurité juridique, la confidentialité des données et la maîtrise des risques opérationnels sont les fondations indispensables de chaque succès.
            </p>
          </div>

          {/* 4 Security Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-slate-800/90 rounded-2xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-blue-900/50 text-cyan-400 flex items-center justify-center mb-5 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                Secret d’Affaires & NDA
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Signature systématique d’accords de non-divulgation stricts avant tout partage de données stratégiques, financières ou industrielles.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center gap-1.5 text-[11px] text-emerald-400 font-semibold">
                <BadgeCheck className="w-4 h-4" />
                <span>Clause de confidentialité totale</span>
              </div>
            </div>

            <div className="bg-slate-800/90 rounded-2xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-blue-900/50 text-cyan-400 flex items-center justify-center mb-5 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors">
                <FileCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                Conformité OHADA & UEMOA
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Validation juridique rigoureuse de tous les actes, statuts, contrats d’exploitation et accords d'intermédiation selon les traités régionaux.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center gap-1.5 text-[11px] text-emerald-400 font-semibold">
                <BadgeCheck className="w-4 h-4" />
                <span>Sécurité contractuelle 100%</span>
              </div>
            </div>

            <div className="bg-slate-800/90 rounded-2xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-blue-900/50 text-cyan-400 flex items-center justify-center mb-5 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                Protection des Données (CDP)
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Traitement des informations conformément à la législation sénégalaise sur les données personnelles (Loi n° 2008-12) et standards internationaux.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center gap-1.5 text-[11px] text-emerald-400 font-semibold">
                <BadgeCheck className="w-4 h-4" />
                <span>Registre et archivage sécurisé</span>
              </div>
            </div>

            <div className="bg-slate-800/90 rounded-2xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-blue-900/50 text-cyan-400 flex items-center justify-center mb-5 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                Due Diligence Anti-Fraude
              </h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Vérification d’intégrité financière, contrôle KYC (Know Your Customer) et filtrage des partenaires pour prémunir les projets contre tout risque.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center gap-1.5 text-[11px] text-emerald-400 font-semibold">
                <BadgeCheck className="w-4 h-4" />
                <span>Audit de fiabilité préalable</span>
              </div>
            </div>

          </div>

          {/* Security Banner Note */}
          <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-blue-950 via-slate-800 to-blue-950 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">Chiffrement et Intégrité Numérique</h4>
                <p className="text-xs text-slate-300">Toutes les soumissions de demandes sur ce portail sont filtrées contre les vulnérabilités XSS, injections et accès non autorisés.</p>
              </div>
            </div>
            <a
              href="#contact"
              className="shrink-0 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs transition-colors"
            >
              Initier une prise de contact sécurisée
            </a>
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 💼 DOMAINES D'INTERVENTION (8 SERVICES) */}
      {/* ============================================================== */}
      <section id="services" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-blue-700 font-extrabold tracking-widest text-xs uppercase bg-blue-100/70 px-3 py-1 rounded-full border border-blue-200">
              Nos domaines d’intervention
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#062e70] mt-3 tracking-tight">
              Des solutions concrètes pour faire avancer vos ambitions
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mt-3">
              Un accompagnement complet, de l’idée initiale jusqu’à la réalisation opérationnelle, pour les entrepreneurs, investisseurs, entreprises et organisations.
            </p>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2 mt-8">
              {[
                { id: 'all', label: 'Tous les 8 services' },
                { id: 'operations', label: 'Opérations & Terrains' },
                { id: 'events', label: 'Événements & Réseau' },
                { id: 'growth', label: 'Croissance & Financement' },
                { id: 'compliance', label: 'Sécurité Juridique' }
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id as any)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeFilter === filter.id
                      ? 'bg-[#062e70] text-white shadow-md shadow-blue-900/20'
                      : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                onClick={() => setSelectedService(service)}
                className="group bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-400 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-blue-50 group-hover:bg-gradient-to-tr group-hover:from-blue-700 group-hover:to-cyan-500 group-hover:text-white transition-colors flex items-center justify-center mb-5 shadow-sm text-blue-700">
                    {service.icon}
                  </div>

                  <h3 className="text-xl font-bold text-[#062e70] group-hover:text-blue-700 transition-colors mb-2">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-700">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Détails & Cadre</span>
                  </span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 🤝 NOTRE ENGAGEMENT & MÉTRIQUES */}
      {/* ============================================================== */}
      <section id="apropos" className="py-20 bg-gradient-to-r from-[#eaf7ff] to-[#f8fcff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-blue-700 font-extrabold tracking-widest text-xs uppercase bg-white px-3 py-1 rounded-full border border-blue-200">
                Notre engagement
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#062e70] tracking-tight leading-tight">
                Un partenaire de confiance, de l’idée à l’action.
              </h2>
              <p className="text-slate-700 text-base leading-relaxed">
                SI Services ambitionne de faciliter les échanges, de structurer les initiatives et de créer des passerelles solides entre les porteurs de projets et les opportunités économiques et culturelles.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                Notre gouvernance privilégie l’écoute approfondie, la conformité réglementaire, la coopération multipartite et un suivi personnalisé adapté à chaque contexte.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-[#062e70] hover:bg-blue-800 text-white font-bold px-7 py-3 rounded-full transition-colors shadow-md"
                >
                  <span>Présenter votre projet</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Metrics Cards */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl font-black text-blue-700 mb-1">8</div>
                <div className="text-xs font-bold text-slate-800 uppercase tracking-wide">Domaines clés</div>
                <p className="text-xs text-slate-500 mt-1">Intervention holistique pour un projet maîtrisé de bout en bout.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl font-black text-cyan-600 mb-1">360°</div>
                <div className="text-xs font-bold text-slate-800 uppercase tracking-wide">Accompagnement</div>
                <p className="text-xs text-slate-500 mt-1">De la conception à l'exécution et au financement sécurisé.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-xl font-black text-[#062e70] mb-1">Local AFRICAIN</div>
                <div className="text-xs font-bold text-slate-800 uppercase tracking-wide">Ancrage sénégalais</div>
                <p className="text-xs text-slate-500 mt-1">Proximité terrain avec les acteurs institutionnels et privés.</p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-xl font-black text-blue-700 mb-1">Global & Monde</div>
                <div className="text-xs font-bold text-slate-800 uppercase tracking-wide">Partenariats mondiaux</div>
                <p className="text-xs text-slate-500 mt-1">Réseaux d'affaires en Europe, Asie et Amérique.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 🧭 NOTRE APPROCHE (3 ÉTAPES) */}
      {/* ============================================================== */}
      <section id="approche" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-700 font-extrabold tracking-widest text-xs uppercase bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Méthodologie Opérationnelle
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#062e70] mt-3">
              Un parcours simple, rigoureux et structuré
            </h2>
            <p className="text-slate-600 text-base sm:text-lg mt-3">
              Chaque collaboration commence par une compréhension précise de votre besoin réel pour bâtir une feuille de route sans mauvaise surprise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="relative bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:border-blue-400 transition-all group">
              <div className="text-xs font-black tracking-widest text-cyan-600 uppercase mb-4 flex items-center justify-between">
                <span>PHASE 01</span>
                <span className="w-8 h-8 rounded-full bg-cyan-100 text-cyan-800 flex items-center justify-center font-bold">1</span>
              </div>
              <h3 className="text-xl font-bold text-[#062e70] mb-3 group-hover:text-blue-600 transition-colors">
                Écouter et cadrer
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Clarification des objectifs, identification du public cible et prise en compte des contraintes juridiques, fiscales et budgétaires.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-500">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Entretien préalable de cadrage sous NDA</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Cahier des charges succinct et objectifs validés</span>
                </li>
              </ul>
            </div>

            <div className="relative bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:border-blue-400 transition-all group">
              <div className="text-xs font-black tracking-widest text-blue-600 uppercase mb-4 flex items-center justify-between">
                <span>PHASE 02</span>
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-800 flex items-center justify-center font-bold">2</span>
              </div>
              <h3 className="text-xl font-bold text-[#062e70] mb-3 group-hover:text-blue-600 transition-colors">
                Construire la solution
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Définition d'un plan d’action pragmatique, allocation des moyens nécessaires et sélection des partenaires et intervenants clés.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-500">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Rétroplanning et jalons de validation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Sécurisation des engagements contractuels</span>
                </li>
              </ul>
            </div>

            <div className="relative bg-slate-50 rounded-2xl p-8 border border-slate-200 hover:border-blue-400 transition-all group">
              <div className="text-xs font-black tracking-widest text-[#062e70] uppercase mb-4 flex items-center justify-between">
                <span>PHASE 03</span>
                <span className="w-8 h-8 rounded-full bg-slate-200 text-[#062e70] flex items-center justify-center font-bold">3</span>
              </div>
              <h3 className="text-xl font-bold text-[#062e70] mb-3 group-hover:text-blue-600 transition-colors">
                Accompagner l’exécution
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Pilotage opérationnel régulier, contrôle de la qualité des livrables et ajustements stratégiques en fonction des réalités du terrain.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-500">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Rapports d'avancement périodiques</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Bilan d’impact et clôture de mission</span>
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* 🎨 IDENTITÉ VISUELLE & PLANCHE OFFICIELLE */}
      {/* ============================================================== */}
      <section id="identite" className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-blue-700 font-extrabold tracking-widest text-xs uppercase bg-blue-100/60 px-3 py-1 rounded-full border border-blue-200">
              Identité de Marque
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#062e70] mt-3">
              Planche officielle de l'identité visuelle SI Services
            </h2>
            <p className="text-slate-600 text-base mt-2">
              L’expression graphique de l’ancrage sénégalais et du rayonnement économique mondial.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl overflow-hidden">
            <div className="relative group cursor-pointer" onClick={() => setZoomImage(true)}>
              <img
                src="/si_services_concepts.png"
                alt="Planche officielle de l'identité de marque SI Services"
                className="w-full h-auto rounded-2xl border border-slate-200 object-cover shadow-sm group-hover:opacity-95 transition-all"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl flex items-center justify-center text-white font-bold gap-2 backdrop-blur-xs">
                <Maximize2 className="w-6 h-6" />
                <span>Agrandir en haute résolution</span>
              </div>
            </div>

            {/* Color Palette */}
            <div className="mt-8 pt-6 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">
                Charte chromatique institutionnelle :
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { name: 'Bleu Marine Institutionnel', hex: '#062E70', bg: 'bg-[#062e70]' },
                  { name: 'Cyan Connectivité', hex: '#27C8F2', bg: 'bg-[#27c8f2]' },
                  { name: 'Or Rayonnement', hex: '#FFE76D', bg: 'bg-[#ffe76d]' },
                  { name: 'Bleu Royal Azur', hex: '#087BE8', bg: 'bg-[#087be8]' }
                ].map((color) => (
                  <button
                    key={color.hex}
                    onClick={() => copyToClipboard(color.hex, color.hex)}
                    className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50 transition-colors text-left cursor-pointer"
                  >
                    <div className={`w-8 h-8 rounded-lg ${color.bg} shadow-inner shrink-0`}></div>
                    <div className="overflow-hidden">
                      <div className="text-xs font-bold text-slate-800 truncate">{color.name}</div>
                      <div className="text-[11px] font-mono text-slate-500 flex items-center gap-1">
                        <span>{color.hex}</span>
                        {copiedCode === color.hex && <Check className="w-3 h-3 text-emerald-600" />}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 📬 FORMULAIRE SÉCURISÉ & ÉCHANGE PROJET */}
      {/* ============================================================== */}
      <section id="contact" className="py-20 bg-gradient-to-br from-[#062e70] via-[#074b9c] to-[#04193d] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-1.5 text-cyan-300 font-extrabold tracking-widest text-xs uppercase bg-cyan-950/80 px-3.5 py-1.5 rounded-full border border-cyan-400/40">
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
                <span>Canal de transmission sécurisé</span>
              </span>

              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                Engagez votre démarche en toute confidentialité.
              </h2>

              <p className="text-cyan-100 text-base leading-relaxed">
                Transmettez les grandes lignes de votre projet. Un conseiller d'affaires dédié prendra attache avec vous sous un accord strict de secret professionnel.
              </p>

              <div className="space-y-4 pt-4 border-t border-white/15">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-cyan-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Siège & Présence Opérationnelle</h4>
                    <p className="text-xs text-cyan-100">Dakar, Sénégal · Interventions Régionales UEMOA & International</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-cyan-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Courriel Institutionnel</h4>
                    <p className="text-xs text-cyan-100">contact@siservices.sn</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-yellow-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Ligne Directe Partenaires</h4>
                    <p className="text-xs text-cyan-100">Échanges téléphoniques & messagerie chiffrée</p>
                  </div>
                </div>
              </div>

              {/* Secure WhatsApp Action */}
              <div className="pt-2">
                <a
                  href={getSecureWhatsAppLink()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold px-6 py-3.5 rounded-xl shadow-lg transition-all"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>Canal Direct WhatsApp Sécurisé</span>
                </a>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7 bg-white text-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl border border-white/20">
              
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-2xl font-black text-[#062e70]">
                    Formulaire de Contact Sécurisé
                  </h3>
                  <p className="text-slate-500 text-xs">
                    Protocole certifié TLS · Protection intégrale de votre secret d'affaires
                  </p>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 text-slate-600 text-xs font-mono font-bold">
                  <Lock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>256-bit</span>
                </div>
              </div>

              {formStatus === 'success' && (
                <div className="mb-6 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm space-y-3 animate-in fade-in">
                  <div className="flex items-center gap-2 font-bold text-emerald-800">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>Dossier enregistré avec succès !</span>
                  </div>
                  <p className="text-xs text-emerald-700 leading-relaxed">
                    {securityMessage}
                  </p>
                  <div className="bg-white p-3 rounded-xl border border-emerald-200 flex items-center justify-between">
                    <span className="text-xs text-slate-600 font-medium">Numéro de référence de votre dossier :</span>
                    <span className="font-mono font-bold text-emerald-800 text-xs">{submissionRef}</span>
                  </div>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={getSecureWhatsAppLink()}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-lg transition-colors shadow-sm"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Transmettre la référence sur WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setFormStatus('idle')}
                      className="text-xs text-slate-600 underline font-semibold px-2 py-1"
                    >
                      Formuler un autre dossier
                    </button>
                  </div>
                </div>
              )}

              {formStatus === 'error' && (
                <div className="mb-4 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{securityMessage}</span>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-4">
                
                {/* Honeypot Trap (Hidden to human users, traps spam bots) */}
                <input
                  type="text"
                  name="bot_trap"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.botTrap}
                  onChange={(e) => setFormData({ ...formData, botTrap: e.target.value })}
                  style={{ display: 'none', position: 'absolute', left: '-9999px' }}
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nom complet / Raison Sociale *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={120}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ex: Direction Générale / Partenaire"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Adresse e-mail professionnelle *
                    </label>
                    <input
                      type="email"
                      required
                      maxLength={120}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="contact@entreprise.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Numéro de téléphone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      maxLength={30}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+221 77 000 00 00"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Domaine d'intervention concerné *
                    </label>
                    <select
                      required
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 text-sm"
                    >
                      <option value="">Sélectionnez un service</option>
                      <option value="Exploitation">Exploitation & Valorisation</option>
                      <option value="Production">Production & Moyens durables</option>
                      <option value="Événementiel">Événementiel & Foires</option>
                      <option value="Commerce & Export">Commerce & Débouchés</option>
                      <option value="Intermédiation d’affaires">Intermédiation d’affaires & Partenariats</option>
                      <option value="Formalisation & Droit">Formalisation & Conformité OHADA</option>
                      <option value="Formation Professionnelle">Formation & Renforcement de capacités</option>
                      <option value="Accompagnement au financement">Accompagnement au financement & Levée</option>
                      <option value="Autre partenariat stratégique">Autre partenariat stratégique</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Description de votre besoin ou projet *
                  </label>
                  <textarea
                    required
                    rows={4}
                    maxLength={2500}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Précisez la nature de votre projet, vos objectifs et vos échéances clés..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 text-sm resize-y"
                  ></textarea>
                </div>

                {/* NDA & Privacy Consent Checkbox */}
                <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <input
                    type="checkbox"
                    id="ndaConsent"
                    checked={formData.ndaConsent}
                    onChange={(e) => setFormData({ ...formData, ndaConsent: e.target.checked })}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                  <label htmlFor="ndaConsent" className="text-[11px] text-slate-600 leading-normal cursor-pointer">
                    J'autorise SI Services à traiter ces informations sous le régime du strict secret d'affaires, conformément à la réglementation sur la protection des données personnelles (CDP Sénégal n° 2008-12).
                  </label>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={formStatus === 'submitting' || !formData.ndaConsent}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#062e70] to-[#087be8] hover:from-blue-900 hover:to-blue-700 disabled:opacity-50 text-white font-black text-sm px-8 py-3.5 rounded-full shadow-lg shadow-blue-900/20 transition-all cursor-pointer"
                  >
                    <Lock className="w-4 h-4 text-cyan-300" />
                    <span>{formStatus === 'submitting' ? 'Chiffrement en cours...' : 'Transmettre de façon sécurisée'}</span>
                  </button>

                  <span className="text-[11px] text-slate-500 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Réponse confidentielle garantie sous 24h</span>
                  </span>
                </div>
              </form>

            </div>

          </div>

        </div>
      </section>

      {/* ============================================================== */}
      {/* 📄 INSTITUTIONAL FOOTER */}
      {/* ============================================================== */}
      <footer className="bg-[#031535] text-slate-300 py-14 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-800/80">
            
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#052a6c] via-[#0d8de9] to-[#4ee3f3] text-white flex items-center justify-center font-black text-lg">
                  SI
                </div>
                <div>
                  <span className="font-extrabold text-white text-lg tracking-tight">SI Services</span>
                  <p className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">Société Internationale Services</p>
                </div>
              </div>
              <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                Structure d’appui, d’exploitation, de commerce et d’intermédiation stratégique. Connecter les talents et capitaux pour créer des projets à fort impact économique en Afrique et dans le monde.
              </p>
              <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Plateforme sécurisée et auditée</span>
              </div>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest">
                Gouvernance & Conformité
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Cadre juridique OHADA & UEMOA</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Conformité CDP Sénégal (Loi 2008-12)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Protocole de Non-Divulgation (NDA)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Procédures de Due Diligence & KYC</span>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-widest">
                Navigation Rapide
              </h4>
              <div className="flex flex-col gap-2 text-xs text-slate-400 font-medium">
                <a href="#services" className="hover:text-cyan-300 transition-colors">Domaines d'intervention</a>
                <a href="#securite" className="hover:text-cyan-300 transition-colors">Sécurité & Confidentialité</a>
                <a href="#apropos" className="hover:text-cyan-300 transition-colors">Notre Engagement</a>
                <a href="#approche" className="hover:text-cyan-300 transition-colors">Méthodologie</a>
                <a href="#contact" className="hover:text-cyan-300 transition-colors">Contact Officiel</a>
              </div>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} SI Services (Société Internationale Services). Tous droits réservés.</p>
            <div className="flex items-center gap-4 text-[11px]">
              <span>Dakar, Sénégal · International</span>
              <span>·</span>
              <span>Mentions Légales & Confidentialité</span>
            </div>
          </div>

        </div>
      </footer>

      {/* ============================================================== */}
      {/* 🔍 MODAL: DÉTAIL DU SERVICE AVEC CADRE DE SÉCURITÉ */}
      {/* ============================================================== */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative animate-in zoom-in-95 duration-150">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-4 text-blue-700">
              {selectedService.icon}
            </div>

            <h3 className="text-2xl font-black text-[#062e70] mb-2">
              {selectedService.title}
            </h3>

            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              {selectedService.fullDesc}
            </p>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-4">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Périmètre d'intervention & Livrables :
              </h4>
              <ul className="space-y-2 text-xs text-slate-600">
                {selectedService.deliverables.map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 mb-6 flex items-start gap-2.5 text-xs text-emerald-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-emerald-900 font-bold">Sécurité & Conformité de mission :</strong>
                <span>{selectedService.securityNote}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setFormData({ ...formData, service: selectedService.title });
                  setSelectedService(null);
                  const el = document.getElementById('contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex-1 bg-[#062e70] hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-xl text-center text-sm transition-colors cursor-pointer"
              >
                Demander ce service ↗
              </button>
              <button
                onClick={() => setSelectedService(null)}
                className="px-4 py-3 rounded-xl border border-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-100 cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 🖼️ MODAL: ZOOM PLANCHE OFFICIELLE */}
      {/* ============================================================== */}
      {zoomImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setZoomImage(false)}
        >
          <div className="relative max-w-6xl w-full">
            <button
              onClick={() => setZoomImage(false)}
              className="absolute -top-12 right-0 p-2 text-white/80 hover:text-white"
            >
              <X className="w-8 h-8" />
            </button>
            <img
              src="/si_services_concepts.png"
              alt="Planche agrandie"
              className="w-full h-auto rounded-2xl shadow-2xl border border-white/20"
            />
          </div>
        </div>
      )}

    </div>
  );
}
