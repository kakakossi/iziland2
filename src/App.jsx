import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MousePointer2, ArrowRight, Activity, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const mainRef = useRef(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Navbar morphing
      ScrollTrigger.create({
        trigger: "#hero-section",
        start: "bottom top",
        onEnter: () => {
          gsap.to("#navbar", { backgroundColor: "rgba(240, 239, 244, 0.6)", backdropFilter: "blur(16px)", color: "#18181B", borderColor: "rgba(24, 24, 27, 0.1)", duration: 0.5 });
        },
        onLeaveBack: () => {
          gsap.to("#navbar", { backgroundColor: "transparent", backdropFilter: "blur(0px)", color: "#F0EFF4", borderColor: "transparent", duration: 0.5 });
        }
      });

      // Hero animations
      gsap.from(".hero-text", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.08,
        ease: "power3.out"
      });

      // Philosophie
      gsap.from(".philo-line", {
        scrollTrigger: {
          trigger: "#philosophie",
          start: "top 60%"
        },
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out"
      });

      // Protocole Stacking
      const cards = gsap.utils.toArray('.protocole-card');
      cards.slice(0, -1).forEach((card, i) => {
        gsap.to(card, {
          scale: 0.9,
          filter: "blur(10px)",
          opacity: 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: cards[i + 1],
            start: "top bottom",
            end: "top top",
            scrub: true,
          }
        });
      });
      
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="relative w-full selection:bg-accent/30 selection:text-accent">
      <div className="noise-overlay"></div>
      
      {/* A. NAVBAR */}
      <nav id="navbar" className="fixed top-6 left-1/2 -translate-x-1/2 z-50 rounded-full px-8 py-4 flex items-center justify-between w-11/12 max-w-5xl border border-transparent text-background transition-colors">
        <div className="font-title font-bold text-xl tracking-tight">LivrExpress</div>
        <div className="hidden md:flex items-center gap-8 font-title text-sm">
          <a href="#features" className="hover:-translate-y-px transition-transform">Fonctionnalités</a>
          <a href="#protocole" className="hover:-translate-y-px transition-transform">Protocole</a>
          <a href="#contact" className="hover:-translate-y-px transition-transform">Contact</a>
        </div>
        <button onClick={() => setIsContactOpen(true)} className="bg-accent text-background font-title font-semibold px-6 py-2 rounded-full overflow-hidden relative group hover:scale-105 transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]">
          <span className="relative z-10">Nous Contacter</span>
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </button>
      </nav>

      {/* B. HERO */}
      <section id="hero-section" className="relative h-[100dvh] w-full flex items-end p-6 md:p-16 overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img src="/delivery-bg.png" alt="Livreur de colis LivrExpress" className="w-full h-full object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-4xl pb-10">
          <h1 className="flex flex-col gap-2">
            <span className="hero-text font-title font-bold text-3xl md:text-5xl tracking-tight text-background uppercase">LivrExpress</span>
            <span className="hero-text font-drama italic text-6xl md:text-8xl text-accent leading-none mt-2">Vos livraisons, garanties.</span>
          </h1>
          <p className="hero-text mt-8 text-background/80 font-title max-w-xl text-lg md:text-xl">
            Le service de livraison dédié aux entreprises, e-commerçants et professionnels à Lomé. Nous récupérons et distribuons vos colis, documents et produits de manière rapide, sécurisée et totalement traçable.
          </p>
          <div className="hero-text mt-10">
            <button onClick={() => setIsContactOpen(true)} className="bg-accent text-background font-title text-lg px-8 py-4 rounded-full flex items-center gap-2 hover:scale-105 transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]">
              Nous contacter <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* C. FONCTIONNALITES */}
      <section id="features" className="py-32 px-6 md:px-16 bg-background w-full">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="font-title font-bold text-4xl text-primary tracking-tight mb-6">Nos services de livraison</h2>
          <p className="font-title text-lg text-darktext/70">
            Nous ne faisons pas que déplacer des boîtes. Nous offrons une véritable extension logistique à votre entreprise pour que vos clients à Lomé soient toujours satisfaits.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Card 1: Melangeur Diagnostique */}
          <DiagMixerCard />
          {/* Card 2: Machine a Ecrire */}
          <TypewriterCard />
          {/* Card 3: Planificateur Curseur */}
          <PlannerCard />
        </div>
      </section>

      {/* D. PHILOSOPHIE */}
      <section id="philosophie" className="relative py-40 px-6 md:px-16 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1604076913837-52ab5629fba9?q=80&w=2000&auto=format&fit=crop" alt="Texture Marbre" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center gap-12">
          <p className="philo-line font-title text-xl text-background/60">
            La plupart des services de livraison se concentrent sur : le mouvement basique et la logistique manuelle.
          </p>
          <h2 className="philo-line font-drama italic text-5xl md:text-7xl text-background leading-tight">
            Nous nous concentrons sur : la <span className="text-accent">satisfaction de vos clients</span>.
          </h2>
          <p className="font-title text-lg text-background/80 max-w-2xl mx-auto mt-4">
            Une livraison en retard ou un produit abîmé, c'est votre image de marque qui en pâtit. Chez LivrExpress, notre mission est de protéger votre réputation en offrant un service de livraison irréprochable et transparent.
          </p>
        </div>
      </section>

      {/* E. PROTOCOLE */}
      <section id="protocole" className="bg-background">
        <div className="relative">
          <ProtocoleCard 
            step="01" 
            title="Collecte Rapide" 
            desc="Dès que vous avez une commande, notre livreur vient récupérer le produit directement à votre boutique ou bureau à Lomé." 
            Visual={ProtoVis1} 
            color="#C9A84C" 
          />
          <ProtocoleCard 
            step="02" 
            title="Transit Sécurisé" 
            desc="Le produit est acheminé avec le plus grand soin. Nos chauffeurs évitent le trafic pour garantir une livraison express." 
            Visual={ProtoVis2} 
            color="#2A2A35" 
          />
          <ProtocoleCard 
            step="03" 
            title="Remise & Preuve" 
            desc="Votre client reçoit son colis en main propre. Vous êtes instantanément notifié de la réussite de la course." 
            Visual={ProtoVis3} 
            color="#C9A84C" 
          />
        </div>
      </section>

      {/* F. CTA */}
      <section id="contact" className="relative z-20 py-40 px-6 md:px-16 bg-background flex flex-col items-center text-center">
        <h2 className="font-title font-bold text-5xl md:text-6xl text-primary mb-8 tracking-tight">Externalisez votre logistique</h2>
        <p className="font-title text-xl text-darktext/70 mb-12 max-w-2xl">
          Libérez-vous des contraintes de transport. Confiez vos livraisons à des experts et concentrez-vous sur vos ventes.
        </p>
        <button onClick={() => setIsContactOpen(true)} className="bg-accent text-background font-title text-xl px-12 py-5 rounded-full hover:scale-105 transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] flex items-center gap-3 shadow-xl">
          Obtenir un devis personnalisé <ArrowRight />
        </button>
      </section>

      {/* G. PIED DE PAGE */}
      <footer className="bg-primary text-background pt-24 pb-12 px-6 md:px-16 rounded-t-[4rem]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-background/10 pb-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-title font-bold text-3xl mb-4">LivrExpress</h3>
            <p className="font-title text-background/60 mb-8 max-w-sm">Votre partenaire de livraison express. La logistique du futur à Lomé.</p>
            <div className="flex items-center gap-3 font-mono text-sm text-green-400 bg-green-400/10 w-fit px-4 py-2 rounded-full border border-green-400/20">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              Système Opérationnel
            </div>
          </div>
          <div>
            <h4 className="font-title font-bold mb-6 text-accent">Navigation</h4>
            <ul className="space-y-4 font-title text-background/80">
              <li><a href="#features" className="hover:text-background transition-colors">Fonctionnalités</a></li>
              <li><a href="#protocole" className="hover:text-background transition-colors">Protocole</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-title font-bold mb-6 text-accent">Légal</h4>
            <ul className="space-y-4 font-title text-background/80">
              <li><a href="#" className="hover:text-background transition-colors">Confidentialité</a></li>
              <li><a href="#" className="hover:text-background transition-colors">Conditions</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto flex justify-between font-mono text-xs text-background/40">
          <p>© 2026 LivrExpress. Tous droits réservés.</p>
          <p>CODE: VPR-04</p>
        </div>
      </footer>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}

// ---- COMPOSANTS CARTES ----

function DiagMixerCard() {
  const [items, setItems] = useState(["Fiabilité Maximale", "Rapidité Garantie", "Optimisation Continue"]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prev => {
        const next = [...prev];
        const last = next.pop();
        next.unshift(last);
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white border border-darktext/10 rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col h-[400px]">
      <h3 className="font-title text-xl mb-2 text-primary">Distribution Éclair</h3>
      <p className="font-title text-sm text-darktext/60 mb-4">Fiabilité & Rapidité</p>
      <p className="font-title text-xs text-darktext/80 mb-8">
        Vos produits sont précieux. Nos livreurs assurent le ramassage et la livraison dans des délais stricts, garantissant que la commande arrive intacte.
      </p>
      
      <div className="flex-1 relative flex flex-col justify-center gap-4">
        {items.map((item, i) => (
          <div 
            key={item} 
            className="absolute w-full bg-background rounded-2xl p-4 border border-darktext/5 font-mono text-sm flex items-center justify-between"
            style={{
              top: `${50 + (i - 1) * 30}%`,
              transform: 'translateY(-50%)',
              opacity: i === 1 ? 1 : 0.4,
              scale: i === 1 ? 1 : 0.95,
              zIndex: i === 1 ? 10 : 1,
              transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
            }}
          >
            <span className="text-primary">{item}</span>
            <Activity size={16} className={i === 1 ? 'text-accent' : 'text-darktext/40'} />
          </div>
        ))}
      </div>
    </div>
  );
}

function TypewriterCard() {
  const fullText = "> Connexion au satellite... OK\n> Suivi de colis #994A... ACTIF\n> Position: Latitude 6.13, Longitude 1.21\n> Statut: En transit (Vitesse: 45km/h)";
  const [text, setText] = useState("");
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        setTimeout(() => { i = 0; }, 4000); // restart after pause
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-primary border border-accent/30 rounded-[2rem] p-8 shadow-xl flex flex-col h-[400px] text-background relative overflow-hidden group hover:border-accent/60 transition-colors">
      <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="flex justify-between items-center mb-8 relative z-10">
        <div className="max-w-[60%]">
          <h3 className="font-title text-xl mb-2 text-background">Traçabilité</h3>
          <p className="font-title text-xs text-background/60">
            Suivez le parcours exact de vos marchandises, du point de collecte jusqu'aux mains de votre client final.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-accent/20 px-3 py-1 rounded-full border border-accent/40">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
          <span className="font-mono text-xs text-accent">Flux en Direct</span>
        </div>
      </div>
      
      <div className="flex-1 bg-black/50 rounded-xl p-4 font-mono text-xs text-accent/80 whitespace-pre-wrap flex flex-col justify-end overflow-hidden border border-accent/10 relative z-10 shadow-inner">
        <p>{text}<span className="inline-block w-2 h-4 bg-accent animate-pulse ml-1 align-middle"></span></p>
      </div>
    </div>
  );
}

function PlannerCard() {
  const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const [activeDay, setActiveDay] = useState(2);
  const cursorRef = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
      tl.to(cursorRef.current, { x: 100, y: 40, duration: 1, ease: "power2.inOut" })
        .to(cursorRef.current, { scale: 0.8, duration: 0.1 })
        .call(() => setActiveDay(2))
        .to(cursorRef.current, { scale: 1, duration: 0.1 })
        .to(cursorRef.current, { x: 200, y: 120, duration: 1, ease: "power2.inOut" })
        .to(cursorRef.current, { scale: 0.8, duration: 0.1 })
        .to(cursorRef.current, { scale: 1, duration: 0.1 })
        .to(cursorRef.current, { opacity: 0, duration: 0.5 });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-white border border-darktext/10 rounded-[2rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col h-[400px] relative overflow-hidden">
      <h3 className="font-title text-xl mb-2 text-primary">Partenariat B2B</h3>
      <p className="font-title text-sm text-darktext/60 mb-4">Livreur assigné (&gt;7 livr/jour)</p>
      <p className="font-title text-xs text-darktext/80 mb-8">
        Pour les commerçants ayant un fort volume de commandes, nous assignons un coursier dédié. Un seul interlocuteur pour une logistique simplifiée.
      </p>
      
      <div className="flex-1 flex flex-col gap-6 relative">
        <div className="flex justify-between relative">
          {days.map((d, i) => (
            <div key={i} className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-mono text-xs md:text-sm transition-colors duration-300 ${activeDay === i ? 'bg-accent text-white' : 'bg-background text-darktext/60'}`}>
              {d}
            </div>
          ))}
        </div>
        
        <div className="mt-auto flex justify-end">
          <button className="bg-primary text-background font-title text-sm px-6 py-2 rounded-full shadow-lg">
            Sauvegarder
          </button>
        </div>

        <MousePointer2 
          ref={cursorRef} 
          className="absolute text-primary w-6 h-6 z-10 drop-shadow-md" 
          style={{ top: 0, left: 0 }} 
          fill="currentColor"
        />
      </div>
    </div>
  );
}

// ---- COMPOSANTS PROTOCOLE ----

function ProtocoleCard({ step, title, desc, Visual, color }) {
  return (
    <div className="protocole-card h-[100dvh] w-full flex items-center justify-center sticky top-0 bg-background overflow-hidden px-6">
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-6">
          <div className="font-mono text-accent text-2xl">_{step}</div>
          <h2 className="font-title font-bold text-5xl md:text-7xl text-primary tracking-tight">{title}</h2>
          <p className="font-title text-xl text-darktext/70 max-w-md leading-relaxed">{desc}</p>
        </div>
        <div className="h-[400px] md:h-[600px] relative rounded-[3rem] bg-white border border-darktext/5 shadow-[0_20px_50px_rgb(0,0,0,0.05)] flex items-center justify-center overflow-hidden">
          <Visual color={color} />
        </div>
      </div>
    </div>
  );
}

function ProtoVis1({ color }) {
  const ref = useRef(null);
  useEffect(() => {
    gsap.to(ref.current, { rotation: 360, duration: 20, repeat: -1, ease: "none" });
  }, []);
  return (
    <svg ref={ref} width="300" height="300" viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth="0.5">
      <circle cx="50" cy="50" r="40" strokeDasharray="4 4" />
      <circle cx="50" cy="50" r="30" strokeDasharray="2 6" />
      <circle cx="50" cy="50" r="20" strokeWidth="1" />
      <path d="M50 10 L50 90 M10 50 L90 50" opacity="0.3" />
    </svg>
  );
}

function ProtoVis2({ color }) {
  const ref = useRef(null);
  useEffect(() => {
    gsap.to(ref.current, { y: 200, duration: 2, yoyo: true, repeat: -1, ease: "power1.inOut" });
  }, []);
  return (
    <div className="w-full h-full p-12 relative flex flex-wrap gap-4 overflow-hidden">
      {Array.from({length: 48}).map((_, i) => (
        <div key={i} className="w-8 h-8 rounded-full border border-darktext/10" />
      ))}
      <div ref={ref} className="absolute left-0 w-full h-[2px] bg-accent/80 shadow-[0_0_10px_rgba(123,97,255,0.8)]" style={{ top: '20%' }} />
    </div>
  );
}

function ProtoVis3({ color }) {
  const ref = useRef(null);
  useEffect(() => {
    gsap.to(ref.current, { strokeDashoffset: 0, duration: 2, repeat: -1, ease: "none" });
  }, []);
  return (
    <svg width="300" height="150" viewBox="0 0 300 150" fill="none" stroke={color} strokeWidth="3">
      <path ref={ref} d="M0 75 L100 75 L120 25 L150 125 L180 75 L300 75" strokeDasharray="500" strokeDashoffset="500" />
    </svg>
  );
}

function ContactModal({ isOpen, onClose }) {
  const modalRef = useRef(null);
  const scanRef = useRef(null);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      gsap.fromTo(modalRef.current, 
        { y: 50, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }
      );
      
      gsap.fromTo(".form-element",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: "power2.out", delay: 0.1 }
      );

      if (scanRef.current) {
        gsap.to(scanRef.current, { top: "100%", duration: 3, repeat: -1, ease: "none" });
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-primary/90 backdrop-blur-md" onClick={onClose}></div>
      <div ref={modalRef} className="relative w-full max-w-5xl rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-accent/20 bg-[#0D0D12]">
        
        {/* Left: Location Visual */}
        <div className="hidden md:flex relative w-1/2 bg-[#0A0A0E] overflow-hidden items-center justify-center border-r border-accent/10">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#C9A84C 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
          
          <div ref={scanRef} className="absolute top-0 left-0 w-full h-[2px] bg-accent/50 shadow-[0_0_15px_#C9A84C]" style={{ top: '-10%' }}></div>
          
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative mb-8">
              <div className="w-24 h-24 bg-accent/20 rounded-full animate-ping absolute -top-8 -left-8"></div>
              <div className="w-12 h-12 bg-accent/30 rounded-full animate-pulse absolute -top-2 -left-2"></div>
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center relative z-10 shadow-[0_0_20px_#C9A84C]">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
              </div>
            </div>
            
            <div className="text-center form-element">
              <div className="font-mono text-accent text-sm tracking-widest mb-2 border border-accent/30 bg-accent/10 px-3 py-1 rounded-full inline-block">SATELLITE LINK OK</div>
              <div className="font-title text-background text-3xl mt-2 font-bold tracking-tight">Lomé, Togo</div>
              <div className="font-mono text-background/50 text-xs mt-3 flex flex-col gap-1">
                <span>LAT: 06°07'55.0"N</span>
                <span>LNG: 01°13'22.0"E</span>
                <span className="text-green-400/70 mt-2">Réseau Opérationnel</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative">
          <button onClick={onClose} className="absolute top-6 right-6 text-background/50 hover:text-accent transition-colors z-10">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          
          <h2 className="form-element font-title font-bold text-3xl text-background mb-2">Discutons de vos besoins.</h2>
          <p className="form-element font-title text-sm text-background/50 mb-8">Renseignez vos coordonnées, notre équipe d'experts logistiques vous recontacte sous 2 heures.</p>
          
          <form className="flex flex-col gap-5 font-title" onSubmit={(e) => { e.preventDefault(); alert("Demande reçue. Connexion établie."); onClose(); }}>
            <div className="form-element flex flex-col gap-1">
              <label className="text-[10px] font-mono text-accent uppercase tracking-widest">Nom complet</label>
              <input type="text" required className="w-full bg-[#13131A] border border-background/10 text-background rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-background/20" placeholder="Jean Dupont" />
            </div>
            
            <div className="form-element flex flex-col gap-1">
              <label className="text-[10px] font-mono text-accent uppercase tracking-widest">Entreprise</label>
              <input type="text" required className="w-full bg-[#13131A] border border-background/10 text-background rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-background/20" placeholder="Nom de votre société" />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="form-element flex flex-col gap-1">
                <label className="text-[10px] font-mono text-accent uppercase tracking-widest">Email</label>
                <input type="email" required className="w-full bg-[#13131A] border border-background/10 text-background rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-background/20" placeholder="jean@exemple.com" />
              </div>
              <div className="form-element flex flex-col gap-1">
                <label className="text-[10px] font-mono text-accent uppercase tracking-widest">Téléphone</label>
                <input type="tel" required className="w-full bg-[#13131A] border border-background/10 text-background rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-background/20" placeholder="+228 90 00 00 00" />
              </div>
            </div>
            
            <div className="form-element flex flex-col gap-1">
              <label className="text-[10px] font-mono text-accent uppercase tracking-widest">Détails de la demande</label>
              <textarea required className="w-full bg-[#13131A] border border-background/10 text-background rounded-xl px-4 py-3 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all min-h-[100px] resize-none placeholder:text-background/20" placeholder="Volume estimé, type de marchandises, fréquence..."></textarea>
            </div>
            
            <button type="submit" className="form-element mt-4 bg-accent text-primary font-bold text-lg px-8 py-4 rounded-xl w-full hover:bg-white hover:text-primary transition-all duration-300 shadow-[0_0_20px_rgba(201,168,76,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]">
              Initialiser le contact
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
