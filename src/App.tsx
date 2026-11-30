import { useEffect, useState } from "react"
import Reservation from "./Reservation"
import { rooms } from "./data/rooms"

function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    )
    if (!elements.length) return

    document.documentElement.classList.add("reveal-enabled")
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add("is-revealed")
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px" },
    )

    elements.forEach((element) => observer.observe(element))
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove("reveal-enabled")
    }
  }, [])
}

// ── Icons ──────────────────────────────────────────────────────────────────
const StarIcon = ({ filled = true }: { filled?: boolean }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill={filled ? "#AD5936" : "none"}
    stroke="#AD5936"
    strokeWidth="1.2"
  >
    <path d="M7 1l1.545 3.13 3.455.503-2.5 2.437.59 3.44L7 8.885l-3.09 1.625.59-3.44L2 4.633l3.455-.503L7 1z" />
  </svg>
)

const Stars = ({ count = 5 }: { count?: number }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: count }).map((_, i) => (
      <StarIcon key={i} />
    ))}
  </div>
)

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="7.5" stroke="#234D3C" />
    <path
      d="M4.5 8l2.5 2.5 4-4"
      stroke="#234D3C"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const ChevronIcon = ({ open }: { open: boolean }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    style={{
      transform: open ? "rotate(180deg)" : "rotate(0deg)",
      transition: "transform 0.25s ease",
    }}
  >
    <path
      d="M5 7.5l5 5 5-5"
      stroke="#234D3C"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

// ── PrimaryButton ──────────────────────────────────────────────────────────
function PrimaryButton({
  children,
  size = "md",
  className = "",
  room,
  onClick,
}: {
  children: React.ReactNode
  size?: "sm" | "md" | "lg"
  className?: string
  room?: string
  onClick?: () => void
}) {
  const sizes = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-7 py-3.5 text-sm",
    lg: "px-9 py-4 text-base",
  }
  const handleClick = () => {
    if (room) {
      const url = new URL(window.location.href)
      url.searchParams.set("chambre", room)
      url.hash = "reservation"
      window.history.replaceState({}, "", url)
    }
    onClick?.()
  }
  return (
    <a
      href={
      room
      ? `/?page=reservation&chambre=${encodeURIComponent(room)}`
      : "/?page=reservation"
      }
      className={`primary-button inline-flex min-h-11 items-center justify-center rounded-lg bg-terra font-medium tracking-wide text-cream transition-colors duration-200 select-none ${sizes[size]} ${className}`}
    >
      {children}
    </a>
  )
}

// ── Navigation ─────────────────────────────────────────────────────────────
function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navItems = [
    { label: "Chambres", href: "#chambres" },
    { label: "Expérience", href: "#experience" },
    { label: "Localisation", href: "#localisation" },
  ]

  return (
    <nav
      aria-label="Navigation principale"
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor: "rgba(247,243,234,0.95)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(163,149,113,0.15)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between">
        <a
          href="#accueil"
          aria-label="Casa Verde, retour à l'accueil"
          className="flex flex-col leading-none select-none"
        >
          <span
            className="font-serif text-2xl tracking-tight"
            style={{ color: "#234D3C" }}
          >
            Casa Verde
          </span>
          <span
            className="text-xs tracking-widest uppercase"
            style={{
              color: "#A8B8A0",
              fontFamily: "Inter, sans-serif",
              fontSize: "9px",
              letterSpacing: "0.14em",
            }}
          >
            Puerto Viejo · Costa Rica
          </span>
        </a>
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="nav-link text-sm transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
          <PrimaryButton size="sm">Vérifier les disponibilités</PrimaryButton>
        </div>
        <button
          type="button"
          className="menu-button md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">
            {menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          </span>
          <span aria-hidden="true" className="flex flex-col gap-1.5">
            <span
              className={`menu-line ${
                menuOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span className={`menu-line ${menuOpen ? "opacity-0" : ""}`} />
            <span
              className={`menu-line ${
                menuOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>
      <div
        id="mobile-menu"
        className={`mobile-menu md:hidden ${
          menuOpen ? "mobile-menu-open" : ""
        }`}
      >
        <div className="px-5 sm:px-8 pb-5 pt-2 flex flex-col gap-1">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="mobile-nav-link py-3 text-base"
            >
              {item.label}
            </a>
          ))}
          <PrimaryButton
            className="mt-2 w-full"
            onClick={() => setMenuOpen(false)}
          >
            Vérifier les disponibilités
          </PrimaryButton>
        </div>
      </div>
    </nav>
  )
}


<div className="bg-[#F7F3EA] px-4 py-2 text-center text-xs text-[#234D3C]">
  Projet de démonstration — hôtel fictif.
  Les avis, tarifs et disponibilités sont illustratifs.
</div>

// ── Hero ───────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="accueil"
      className="max-w-[1440px] mx-auto grid min-h-screen items-center gap-8 px-5 pt-[72px] sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12"
    >
      <div className="pt-14 pb-4 sm:pt-18 lg:py-20">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-6 h-px" style={{ backgroundColor: "#AD5936" }} />
          <span
            className="text-xs tracking-widest uppercase"
            style={{
              color: "#AD5936",
              fontFamily: "Inter, sans-serif",
              letterSpacing: "0.18em",
            }}
          >
            Hôtel de charme
          </span>
        </div>
        <h1
          className="font-serif mb-6 leading-tight"
          style={{
            fontSize: "clamp(38px, 3.2vw, 56px)",
            color: "#234D3C",
            lineHeight: 1.1,
          }}
        >
          Un hôtel paisible
          <br />
          au cœur de la nature
          <br />à Puerto Viejo
        </h1>
        <p
          className="mb-10 leading-relaxed"
          style={{
            fontSize: "17px",
            color: "#4a5148",
            fontFamily: "Inter, sans-serif",
            maxWidth: "440px",
            lineHeight: 1.7,
          }}
        >
          Profitez de chambres confortables, d'un petit-déjeuner inclus et de la
          plage à quelques minutes, au cœur d'un environnement tropical.
        </p>
        <PrimaryButton size="lg" className="w-full sm:w-auto">
          Vérifier les disponibilités
        </PrimaryButton>
      </div>
      <div className="pb-10 lg:py-12 h-full flex items-center">
        <div className="relative w-full h-[420px] sm:h-[540px] lg:h-[min(680px,80vh)]">
          <img
            src="https://images.unsplash.com/photo-1780283574760-e8d7fd944da5?w=900&h=1100&fit=crop&auto=format"
            alt="Jardin tropical luxuriant de Casa Verde avec piscine"
            className="w-full h-full object-cover"
            fetchPriority="high"
            decoding="async"
            style={{ borderRadius: "16px", objectPosition: "center" }}
          />
        </div>
      </div>
    </section>
  )
}

// ── Trust Bar ──────────────────────────────────────────────────────────────
function TrustBar() {
  const items = [
    {
      label: "4,8/5 — 320 avis Google",
      sub: "Excellente satisfaction",
    },
    {
      label: "Petit-déjeuner inclus",
      sub: "Chaque matin, 7h–10h",
    },
    {
      label: "Plage à 200 m",
      sub: "Accès à pied direct",
    },
  ]

  return (
    <div style={{ backgroundColor: "#234D3C" }}>
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-5 md:py-6">
        <div className="trust-grid grid md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.label}
              className="trust-item flex min-h-14 flex-col justify-center text-center"
            >
              <p
                className="text-sm font-medium"
                style={{
                  color: "#F7F3EA",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {item.label}
              </p>
              <p
                className="mt-0.5 text-xs"
                style={{
                  color: "#A8B8A0",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {item.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Benefit Card ───────────────────────────────────────────────────────────
function BenefitCard({
  img,
  alt,
  title,
  text,
}: {
  img: string
  alt: string
  title: string
  text: string
}) {
  return (
    <div
      className="card-hover flex flex-col overflow-hidden"
      data-reveal
      style={{
        borderRadius: "12px",
        backgroundColor: "#fff",
        boxShadow: "0 2px 16px rgba(35,77,60,0.07)",
      }}
    >
      <div
        className="overflow-hidden h-56 sm:h-60"
        style={{ backgroundColor: "#A8B8A0" }}
      >
        <img
          src={img}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="card-image w-full h-full object-cover transition-transform duration-500"
          style={{ objectPosition: "center" }}
        />
      </div>
      <div className="p-7">
        <h3
          className="font-serif mb-3"
          style={{ fontSize: "22px", color: "#234D3C", lineHeight: 1.2 }}
        >
          {title}
        </h3>
        <p
          className="text-sm leading-relaxed"
          style={{
            color: "#4a5148",
            fontFamily: "Inter, sans-serif",
            lineHeight: 1.7,
          }}
        >
          {text}
        </p>
      </div>
    </div>
  )
}

// ── Experience Section ─────────────────────────────────────────────────────
function Experience() {
  return (
    <section
      id="experience"
      className="max-w-[1440px] mx-auto scroll-mt-18 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="text-center mb-14" data-reveal>
        <p
          className="text-xs tracking-widest uppercase mb-3"
          style={{
            color: "#AD5936",
            fontFamily: "Inter, sans-serif",
            letterSpacing: "0.18em",
          }}
        >
          L'expérience
        </p>
        <h2
          className="font-serif mb-4"
          style={{ fontSize: "clamp(30px, 2.5vw, 42px)", color: "#234D3C" }}
        >
          Votre séjour à Casa Verde
        </h2>
        <p
          className="mx-auto text-base leading-relaxed"
          style={{
            color: "#4a5148",
            fontFamily: "Inter, sans-serif",
            maxWidth: "520px",
            lineHeight: 1.7,
          }}
        >
          Un environnement pensé pour profiter pleinement de Puerto Viejo
        </p>
      </div>
      <div className="reveal-group grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        <BenefitCard
          img="https://images.unsplash.com/photo-1730660338791-8d63548efc75?w=700&h=480&fit=crop&auto=format"
          alt="Jardin tropical de Casa Verde"
          title="Réveillez-vous au cœur de la nature"
          text="Profitez du calme de notre jardin tropical de 2 000 m², habité d'oiseaux et de végétation luxuriante."
        />
        <BenefitCard
          img="https://images.unsplash.com/photo-1728050829024-8113f4cd85ec?w=700&h=480&fit=crop&auto=format"
          alt="Petit-déjeuner tropical inclus"
          title="Commencez la journée en douceur"
          text="Profitez chaque matin d'un petit-déjeuner inclus avant de découvrir Puerto Viejo à votre rythme."
        />
        <BenefitCard
          img="https://images.unsplash.com/photo-1553391098-1080b545818e?w=700&h=480&fit=crop&auto=format"
          alt="Plage des Caraïbes à quelques minutes"
          title="La plage à quelques pas"
          text="Rejoignez la plage en quelques minutes à pied, sans voiture ni transport. L'accès le plus simple."
        />
      </div>
    </section>
  )
}

// ── Room Card ──────────────────────────────────────────────────────────────
function RoomCard({
  img,
  alt,
  name,
  price,
  features,
  highlighted = false,
  onSelect,
}: {
  img: string
  alt: string
  name: string
  price: number
  features: string[]
  highlighted?: boolean
  onSelect: (room: string) => void
}) {
  return (
    <div
      className={`card-hover room-card flex flex-col overflow-hidden relative ${
        highlighted ? "room-card-featured" : ""
      }`}
      data-reveal
      style={{
        borderRadius: "14px",
        border: highlighted
          ? "1.5px solid #234D3C"
          : "1.5px solid rgba(163,149,113,0.25)",
        backgroundColor: highlighted ? "#234D3C" : "#fff",
        boxShadow: highlighted
          ? "0 8px 40px rgba(35,77,60,0.18)"
          : "0 2px 16px rgba(35,77,60,0.06)",
      }}
    >
      {highlighted && (
        <div
          className="absolute top-4 right-4 z-10 px-3 py-1 text-xs font-medium rounded-full"
          style={{
            backgroundColor: "#AD5936",
            color: "#F7F3EA",
            fontFamily: "Inter, sans-serif",
            letterSpacing: "0.04em",
          }}
        >
          Populaire
        </div>
      )}
      <div
        className="h-60 sm:h-[260px] overflow-hidden"
        style={{ backgroundColor: "#A8B8A0" }}
      >
        <img
          src={img}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-7 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-6">
          <h3
            className="font-serif"
            style={{
              fontSize: "24px",
              color: highlighted ? "#F7F3EA" : "#234D3C",
              lineHeight: 1.1,
            }}
          >
            {name}
          </h3>
          <div className="text-right">
            <div
              className="text-xs mb-0.5"
              style={{
                color: highlighted ? "#A8B8A0" : "#6b7169",
                fontFamily: "Inter, sans-serif",
              }}
            >
              À partir de
            </div>
            <div
              className="font-serif"
              style={{ fontSize: "28px", color: "#AD5936", lineHeight: 1 }}
            >
              {price} €
              <span
                style={{
                  fontSize: "12px",
                  color: highlighted ? "#A8B8A0" : "#6b7169",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {" "}
                /nuit
              </span>
            </div>
          </div>
        </div>
        <ul className="flex flex-col gap-2.5 mb-8 flex-1">
          {features.map((f, i) => (
            <li key={i} className="flex items-center gap-2.5">
              <div className="shrink-0">
                {highlighted ? (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="7.5" stroke="#A8B8A0" />
                    <path
                      d="M4.5 8l2.5 2.5 4-4"
                      stroke="#A8B8A0"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <CheckIcon />
                )}
              </div>
              <span
                className="text-sm"
                style={{
                  color: highlighted ? "#c8d4c2" : "#4a5148",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {f}
              </span>
            </li>
          ))}
        </ul>
        <a
          href={`/?page=reservation&chambre=${encodeURIComponent(name)}`}
          onClick={() => onSelect(name)}
          className={`room-cta w-full min-h-11 py-3.5 text-center text-sm font-medium rounded-lg transition-colors duration-200 ${
            highlighted ? "room-cta-filled" : "room-cta-outline"
          }`}
          aria-label={`Vérifier les disponibilités pour ${name}`}
        >
          Vérifier les disponibilités
        </a>
      </div>
    </div>
  )
}

// ── Rooms Section ──────────────────────────────────────────────────────────
function Rooms({ onRoomSelect }: { onRoomSelect: (room: string) => void }) {
  return (
    <section
      id="chambres"
      className="scroll-mt-18"
      style={{ backgroundColor: "#F0EBE0" }}
    >
      <div className="max-w-[1440px] mx-auto px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="text-center mb-16" data-reveal>
          <p
            className="text-xs tracking-widest uppercase mb-3"
            style={{
              color: "#AD5936",
              fontFamily: "Inter, sans-serif",
              letterSpacing: "0.18em",
            }}
          >
            Hébergements
          </p>
          <h2
            className="font-serif mb-4"
            style={{ fontSize: "clamp(30px, 2.5vw, 42px)", color: "#234D3C" }}
          >
            Nos chambres
          </h2>
          <p
            className="mx-auto"
            style={{
              color: "#4a5148",
              fontFamily: "Inter, sans-serif",
              maxWidth: "420px",
              lineHeight: 1.7,
            }}
          >
            Trouvez la chambre qui vous correspond
          </p>
        </div>
        
<div className="reveal-group grid items-start gap-7 md:grid-cols-2 lg:grid-cols-3">
  {rooms.map((room) => (
    <RoomCard
      key={room.name}
      img={room.img}
      alt={room.alt}
      name={room.name}
      price={room.price}
      features={room.features}
      highlighted={room.highlighted}
      onSelect={onRoomSelect}
    />
  ))}
</div>

      </div>
    </section>
  )
}

// ── Review Card ────────────────────────────────────────────────────────────
function ReviewCard({
  text,
  author,
  country,
}: {
  text: string
  author: string
  country: string
}) {
  return (
    <div
      className="card-hover p-10"
      data-reveal
      style={{
        backgroundColor: "#fff",
        borderRadius: "14px",
        border: "1px solid rgba(163,149,113,0.2)",
        boxShadow: "0 2px 20px rgba(35,77,60,0.06)",
      }}
    >
      <Stars />
      <blockquote
        className="my-6 leading-relaxed font-serif"
        style={{
          fontSize: "20px",
          color: "#292D2A",
          lineHeight: 1.5,
          fontStyle: "italic",
        }}
      >
        "{text}"
      </blockquote>
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium"
          style={{
            backgroundColor: "#A8B8A0",
            color: "#234D3C",
            fontFamily: "Inter, sans-serif",
          }}
        >
          {author[0]}
        </div>
        <div>
          <div
            className="text-sm font-medium"
            style={{ color: "#292D2A", fontFamily: "Inter, sans-serif" }}
          >
            {author}
          </div>
          <div
            className="text-xs"
            style={{ color: "#6b7169", fontFamily: "Inter, sans-serif" }}
          >
            {country}
          </div>
        </div>
        <div
          className="ml-auto text-xs px-3 py-1 rounded-full"
          style={{
            backgroundColor: "#F0EBE0",
            color: "#234D3C",
            fontFamily: "Inter, sans-serif",
          }}
        >
          Google Avis ✓
        </div>
      </div>
    </div>
  )
}

// ── Social Proof ───────────────────────────────────────────────────────────
function SocialProof() {
  return (
    <section style={{ backgroundColor: "#F7F3EA" }}>
      <div className="max-w-[1440px] mx-auto px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="text-center mb-14" data-reveal>
          <p
            className="text-xs tracking-widest uppercase mb-3"
            style={{
              color: "#AD5936",
              fontFamily: "Inter, sans-serif",
              letterSpacing: "0.18em",
            }}
          >
            Avis clients
          </p>
          <h2
            className="font-serif mb-5"
            style={{ fontSize: "clamp(28px, 2.5vw, 40px)", color: "#234D3C" }}
          >
            Ce sont nos clients
            <br />
            qui en parlent le mieux
          </h2>
          <div className="flex items-center justify-center gap-3">
            <Stars />
            <span className="font-serif text-2xl" style={{ color: "#234D3C" }}>
              4,8/5
            </span>
            <span
              className="text-sm"
              style={{ color: "#6b7169", fontFamily: "Inter, sans-serif" }}
            >
              basé sur 320 avis
            </span>
          </div>
        </div>
        <div className="reveal-group grid gap-7 md:grid-cols-2">
          <ReviewCard
            text="Hôtel magnifique. Nous avons adoré le jardin et avons même vu des toucans depuis notre terrasse. Personnel très sympathique."
            author="Marie"
            country="France"
          />
          <ReviewCard
            text="Très calme malgré la proximité de Puerto Viejo. Nous allions à la plage à pied tous les matins. Chambre propre et confortable."
            author="Thomas"
            country="Allemagne"
          />
        </div>
      </div>
    </section>
  )
}

// ── Location Info ──────────────────────────────────────────────────────────
const WalkIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="3" r="1.5" fill="#234D3C" />
    <path
      d="M8 5v4l-2 3M8 9l2 3"
      stroke="#234D3C"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M5.5 8H10"
      stroke="#234D3C"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
)

const PinSmIcon = ({ color = "#AD5936" }: { color?: string }) => (
  <svg width="14" height="16" viewBox="0 0 14 16" fill="none">
    <path
      d="M7 1a5 5 0 010 10C4 8 2 6.5 2 6a5 5 0 015-5z"
      fill={color}
      opacity="0.15"
      stroke={color}
      strokeWidth="1.2"
    />
    <circle cx="7" cy="6" r="1.5" fill={color} />
  </svg>
)

function LocationInfo() {
  const walking = [
    { place: "Plage", dist: "200 m", note: "accès direct à pied" },
    { place: "Restaurants", dist: "< 10 min", note: "variété de cuisines" },
    { place: "Commerces", dist: "à proximité", note: "épicerie, pharmacie" },
  ]
  const attractions = [
    { place: "Centre de Puerto Viejo", dist: "1,5 km" },
    { place: "Jaguar Rescue Center", dist: "4 km" },
    { place: "Parc national de Cahuita", dist: "17 km" },
  ]
  return (
    <div className="flex flex-col gap-10">
      {/* Walking distance block */}
      <div>
        <div className="flex items-center gap-2.5 mb-6">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "#234D3C" }}
          >
            <WalkIcon />
          </div>
          <div>
            <div
              className="text-xs font-semibold tracking-widest uppercase"
              style={{
                color: "#234D3C",
                fontFamily: "Inter, sans-serif",
                letterSpacing: "0.12em",
              }}
            >
              À pied depuis l'hôtel
            </div>
            <div
              className="text-xs"
              style={{ color: "#6b7169", fontFamily: "Inter, sans-serif" }}
            >
              Sans voiture ni transport
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          {walking.map(({ place, dist, note }) => (
            <div
              key={place}
              className="flex items-center gap-4 px-4 py-3.5 rounded-xl"
              style={{
                backgroundColor: "rgba(247,243,234,0.7)",
                border: "1px solid rgba(163,149,113,0.2)",
              }}
            >
              <PinSmIcon color="#234D3C" />
              <div className="flex-1">
                <span
                  className="text-sm font-medium"
                  style={{ color: "#292D2A", fontFamily: "Inter, sans-serif" }}
                >
                  {place}
                </span>
                <span
                  className="text-xs ml-2"
                  style={{ color: "#6b7169", fontFamily: "Inter, sans-serif" }}
                >
                  {note}
                </span>
              </div>
              <span
                className="text-sm font-semibold tabular-nums"
                style={{
                  color: "#234D3C",
                  fontFamily: "Inter, sans-serif",
                  minWidth: "60px",
                  textAlign: "right",
                }}
              >
                {dist}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Attractions block */}
      <div>
        <div className="flex items-center gap-2.5 mb-6">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "rgba(200,111,74,0.12)" }}
          >
            <PinSmIcon color="#AD5936" />
          </div>
          <div>
            <div
              className="text-xs font-semibold tracking-widest uppercase"
              style={{
                color: "#AD5936",
                fontFamily: "Inter, sans-serif",
                letterSpacing: "0.12em",
              }}
            >
              Attractions proches
            </div>
            <div
              className="text-xs"
              style={{ color: "#6b7169", fontFamily: "Inter, sans-serif" }}
            >
              Accessibles facilement
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          {attractions.map(({ place, dist }) => (
            <div
              key={place}
              className="flex items-center gap-4 px-4 py-3.5 rounded-xl"
              style={{
                backgroundColor: "rgba(247,243,234,0.7)",
                border: "1px solid rgba(163,149,113,0.2)",
              }}
            >
              <PinSmIcon color="#AD5936" />
              <span
                className="flex-1 text-sm"
                style={{ color: "#292D2A", fontFamily: "Inter, sans-serif" }}
              >
                {place}
              </span>
              <span
                className="text-sm font-semibold tabular-nums"
                style={{
                  color: "#4a5148",
                  fontFamily: "Inter, sans-serif",
                  minWidth: "50px",
                  textAlign: "right",
                }}
              >
                {dist}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Location Map (stylized SVG) ────────────────────────────────────────────
function MapArea() {
  const pois = [
    { x: 52, y: 52, label: "Casa Verde", primary: true },
    { x: 52, y: 25, label: "Plage — 200m", primary: false },
    { x: 72, y: 48, label: "Restaurants", primary: false },
    { x: 38, y: 70, label: "Centre Puerto Viejo — 1,5km", primary: false },
    { x: 20, y: 60, label: "Jaguar Rescue — 4km", primary: false },
  ]
  return (
    <div
      className="relative w-full h-full rounded-2xl overflow-hidden"
      style={{ backgroundColor: "#D4E3D0", minHeight: "440px" }}
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Ocean */}
        <rect
          x="0"
          y="0"
          width="100"
          height="22"
          fill="#B8D4E0"
          opacity="0.7"
        />
        {/* Beach strip */}
        <rect
          x="0"
          y="20"
          width="100"
          height="4"
          fill="#DCC9A3"
          opacity="0.8"
        />
        {/* Vegetation fill */}
        <rect x="0" y="24" width="100" height="76" fill="#C2D4BC" />
        {/* Road */}
        <rect
          x="46"
          y="24"
          width="2.5"
          height="76"
          fill="#E8E0D0"
          opacity="0.9"
        />
        <rect
          x="0"
          y="57"
          width="100"
          height="2"
          fill="#E8E0D0"
          opacity="0.7"
        />
        {/* Tree patches */}
        {[
          [15, 35],
          [30, 42],
          [65, 30],
          [78, 50],
          [20, 75],
          [60, 65],
          [10, 55],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="6" fill="#A8C4A0" opacity="0.5" />
        ))}
        {/* Water label */}
        <text
          x="50"
          y="14"
          textAnchor="middle"
          fontSize="4"
          fill="#5B8FA8"
          fontFamily="Inter, sans-serif"
          opacity="0.8"
        >
          Mer des Caraïbes
        </text>
        {/* POI dots */}
        {pois.map((p, i) => (
          <g key={i}>
            <circle
              cx={p.x}
              cy={p.y}
              r={p.primary ? 3.5 : 2.2}
              fill={p.primary ? "#AD5936" : "#234D3C"}
            />
            {p.primary && (
              <circle cx={p.x} cy={p.y} r="5.5" fill="#AD5936" opacity="0.2" />
            )}
          </g>
        ))}
      </svg>
      {/* Labels */}
      {pois.map((p, i) => (
        <div
          key={i}
          className="absolute flex items-center gap-1.5 pointer-events-none"
          style={{
            left: `calc(${p.x}% + ${p.primary ? 8 : 6}px)`,
            top: `calc(${p.y}% - 8px)`,
          }}
        >
          <span
            className="text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap"
            style={{
              backgroundColor: p.primary ? "#AD5936" : "rgba(247,243,234,0.95)",
              color: p.primary ? "#fff" : "#234D3C",
              fontFamily: "Inter, sans-serif",
              fontSize: p.primary ? "11px" : "10px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
            }}
          >
            {p.label}
          </span>
        </div>
      ))}
    </div>
  )
}

// ── Location Section ───────────────────────────────────────────────────────
function Location() {
  return (
    <section
      id="localisation"
      className="scroll-mt-18"
      style={{ backgroundColor: "#F0EBE0" }}
    >
      <div className="max-w-[1440px] mx-auto px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="text-center mb-14" data-reveal>
          <p
            className="text-xs tracking-widest uppercase mb-3"
            style={{
              color: "#AD5936",
              fontFamily: "Inter, sans-serif",
              letterSpacing: "0.18em",
            }}
          >
            Localisation
          </p>
          <h2
            className="font-serif"
            style={{ fontSize: "clamp(28px, 2.5vw, 40px)", color: "#234D3C" }}
          >
            Profitez de Puerto Viejo à pied
          </h2>
        </div>
        <div className="reveal-group grid items-start gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div data-reveal>
            <LocationInfo />
          </div>
          <div data-reveal>
            <MapArea />
          </div>
        </div>
      </div>
    </section>
  )
}

// ── FAQ ────────────────────────────────────────────────────────────────────
const faqs = [
  {
    q: "À quelle heure sont le check-in et le check-out ?",
    a: "L'accueil s'effectue à partir de 14h00. Le départ est à 11h00. En cas de demande spéciale, nous ferons notre possible pour vous accommoder sous réserve de disponibilité.",
  },
  {
    q: "L'hôtel dispose-t-il d'un parking ?",
    a: "Oui, Casa Verde dispose d'un parking privé et sécurisé à disposition des clients, sans frais supplémentaires.",
  },
  {
    q: "Peut-on annuler gratuitement ?",
    a: "Les réservations peuvent être annulées gratuitement jusqu'à 72h avant l'arrivée. Au-delà, la première nuit est facturée. Consultez les conditions au moment de la réservation.",
  },
  {
    q: "Acceptez-vous les animaux ?",
    a: "Nous ne sommes malheureusement pas en mesure d'accueillir les animaux domestiques pour assurer le confort de l'ensemble de nos clients.",
  },
  {
    q: "Proposez-vous un transfert depuis l'aéroport ?",
    a: "Oui, nous proposons un service de transfert depuis l'aéroport de San José (SJO) et de Limón sur réservation. Contactez-nous pour plus d'informations et les tarifs.",
  },
]

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false)
  const answerId = `faq-answer-${index}`
  const buttonId = `faq-button-${index}`
  return (
    <div style={{ borderBottom: "1px solid rgba(163,149,113,0.22)" }}>
      <button
        className="w-full flex items-center justify-between py-5 text-left cursor-pointer group"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={answerId}
        id={buttonId}
      >
        <div className="flex items-center gap-4 pr-6">
          <span
            className="font-serif shrink-0 w-6 text-right"
            style={{ fontSize: "14px", color: "#A8B8A0" }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className="text-base"
            style={{
              color: open ? "#234D3C" : "#292D2A",
              fontFamily: "Inter, sans-serif",
              fontWeight: 450,
              transition: "color 0.2s",
            }}
          >
            {q}
          </span>
        </div>
        <div className="shrink-0" style={{ color: "#234D3C" }}>
          <ChevronIcon open={open} />
        </div>
      </button>
      <div
        id={answerId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!open}
        className={`faq-answer ${open ? "faq-answer-open" : ""}`}
      >
        <p
          className="pb-5 pl-10 pr-4 text-sm leading-relaxed"
          style={{
            color: "#4a5148",
            fontFamily: "Inter, sans-serif",
            lineHeight: 1.75,
          }}
        >
          {a}
        </p>
      </div>
    </div>
  )
}

function FAQ() {
  return (
    <section
      id="faq"
      className="scroll-mt-18"
      style={{ backgroundColor: "#EDE8DC" }}
    >
      <div className="max-w-[1440px] mx-auto px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-[5fr_8fr] lg:gap-24">
          {/* Left: intro */}
          <div className="lg:sticky lg:top-28" data-reveal>
            <p
              className="text-xs tracking-widest uppercase mb-4"
              style={{
                color: "#AD5936",
                fontFamily: "Inter, sans-serif",
                letterSpacing: "0.18em",
              }}
            >
              Informations pratiques
            </p>
            <h2
              className="font-serif mb-5"
              style={{
                fontSize: "clamp(26px, 2vw, 38px)",
                color: "#234D3C",
                lineHeight: 1.15,
              }}
            >
              Questions fréquentes
            </h2>
            <p
              className="text-sm leading-relaxed mb-8"
              style={{
                color: "#4a5148",
                fontFamily: "Inter, sans-serif",
                lineHeight: 1.75,
                maxWidth: "260px",
              }}
            >
              Tout ce qu'il faut savoir avant votre arrivée à Casa Verde.
            </p>
            <div
              className="p-5 rounded-xl"
              style={{
                backgroundColor: "rgba(35,77,60,0.06)",
                border: "1px solid rgba(35,77,60,0.1)",
              }}
            >
              <p
                className="text-xs font-medium mb-2"
                style={{
                  color: "#234D3C",
                  fontFamily: "Inter, sans-serif",
                  letterSpacing: "0.04em",
                }}
              >
                Une autre question ?
              </p>
              <a
                href="mailto:info@casaverde.cr"
                className="text-sm font-medium"
                style={{
                  color: "#234D3C",
                  fontFamily: "Inter, sans-serif",
                  borderBottom: "1px solid rgba(35,77,60,0.4)",
                  paddingBottom: "1px",
                }}
              >
                info@casaverde.cr
              </a>
              <p
                className="text-xs mt-3"
                style={{ color: "#6b7169", fontFamily: "Inter, sans-serif" }}
              >
                Réponse sous 24h · En français
              </p>
            </div>
          </div>

          {/* Right: accordion */}
          <div className="pt-1" data-reveal>
            {faqs.map((f, i) => (
              <FaqItem key={i} q={f.q} a={f.a} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Final CTA ──────────────────────────────────────────────────────────────
function FinalCTA({ selectedRoom }: { selectedRoom: string | null }) {
  const emailSubject = selectedRoom
    ? `Demande de disponibilités — ${selectedRoom}`
    : "Demande de disponibilités"
  const bookingHref = selectedRoom
    ? `/?page=reservation&chambre=${encodeURIComponent(selectedRoom)}`
    : "/?page=reservation"

  return (
    <section
      id="reservation"
      className="relative scroll-mt-18 overflow-hidden"
      style={{ minHeight: "560px" }}
    >
      {/* Background photo */}
      <img
        src="https://images.unsplash.com/photo-1757840354321-3a01f1ea0843?w=1800&h=900&fit=crop&auto=format&q=85"
        alt="Entrée de Casa Verde entourée de végétation tropicale"
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
        decoding="async"
        style={{ objectPosition: "center 60%" }}
      />
      {/* Layered overlay: subtle darkening toward center for text legibility, forest green tint */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(20,50,36,0.72) 0%, rgba(20,50,36,0.58) 50%, rgba(20,50,36,0.72) 100%)",
        }}
      />
      {/* Soft vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(10,30,22,0.45) 100%)",
        }}
      />

      {/* Content */}
      <div
        data-reveal
        className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col items-center justify-center text-center"
        style={{
          minHeight: "560px",
          paddingTop: "80px",
          paddingBottom: "80px",
        }}
      >
        <div
          className="w-12 h-px mb-8 mx-auto"
          style={{ backgroundColor: "#C86F4A" }}
        />
        <h2
          className="font-serif mb-6"
          style={{
            fontSize: "clamp(34px, 3.2vw, 56px)",
            color: "#F7F3EA",
            lineHeight: 1.1,
            maxWidth: "620px",
          }}
        >
          Un séjour paisible
          <br />à Puerto Viejo
        </h2>
        <p
          className="mb-10 leading-relaxed"
          style={{
            fontSize: "17px",
            color: "rgba(247,243,234,0.78)",
            fontFamily: "Inter, sans-serif",
            lineHeight: 1.75,
            maxWidth: "460px",
          }}
        >
          Profitez du calme, de la nature et de la plage pour découvrir Puerto
          Viejo à votre rythme.
        </p>
        <a
          href={bookingHref}
          className="primary-button inline-flex min-h-11 items-center justify-center rounded-lg bg-terra px-9 py-4 font-medium tracking-wide text-cream transition-colors duration-200"
        >
          Vérifier les disponibilités
        </a>
        <p
          className="mt-7 text-xs tracking-wide"
          style={{
            color: "rgba(168,184,160,0.8)",
            fontFamily: "Inter, sans-serif",
            letterSpacing: "0.06em",
          }}
        >
          {selectedRoom ? `${selectedRoom} sélectionnée · ` : ""}
          Annulation gratuite · Meilleur tarif garanti en direct
        </p>
      </div>
    </section>
  )
}

// ── Footer ─────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#1a3a2d",
        borderTop: "1px solid rgba(168,184,160,0.1)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">
          <div>
            <div
              className="font-serif text-xl mb-1"
              style={{ color: "#F7F3EA" }}
            >
              Casa Verde
            </div>
            <div
              className="text-xs mb-5"
              style={{
                color: "#A8B8A0",
                fontFamily: "Inter, sans-serif",
                letterSpacing: "0.08em",
              }}
            >
              Puerto Viejo · Costa Rica
            </div>
            <p
              className="text-sm leading-relaxed mb-5"
              style={{ color: "#6b8878", fontFamily: "Inter, sans-serif" }}
            >
              Hôtel de charme entouré de nature tropicale, à deux pas de la
              plage caribéenne.
            </p>
            <div className="flex gap-3">
              {["ig", "fb", "wa"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-medium transition-colors duration-150"
                  style={{
                    backgroundColor: "rgba(168,184,160,0.15)",
                    color: "#A8B8A0",
                    fontFamily: "Inter, sans-serif",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor =
                      "rgba(168,184,160,0.3)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor =
                      "rgba(168,184,160,0.15)")
                  }
                >
                  {s === "ig" ? "◻" : s === "fb" ? "f" : "w"}
                </a>
              ))}
            </div>
          </div>
          <div>
            <div
              className="text-xs font-semibold tracking-widest uppercase mb-5"
              style={{
                color: "#A8B8A0",
                fontFamily: "Inter, sans-serif",
                letterSpacing: "0.12em",
              }}
            >
              Hébergement
            </div>
            {rooms.map((room) => room.name).map((r) => (
              <a
                key={r}
                href="#chambres"
                className="block text-sm mb-3 transition-colors"
                style={{ color: "#6b8878", fontFamily: "Inter, sans-serif" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#F7F3EA")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#6b8878")}
              >
                {r}
              </a>
            ))}
          </div>
          <div>
            <div
              className="text-xs font-semibold tracking-widest uppercase mb-5"
              style={{
                color: "#A8B8A0",
                fontFamily: "Inter, sans-serif",
                letterSpacing: "0.12em",
              }}
            >
              L'hôtel
            </div>
            {[
              ["Expérience", "#experience"],
              ["Localisation", "#localisation"],
              ["FAQ", "#faq"],
              ["Contact", "mailto:info@casaverde.cr"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="block text-sm mb-3 transition-colors"
                style={{ color: "#6b8878", fontFamily: "Inter, sans-serif" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#F7F3EA")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#6b8878")}
              >
                {label}
              </a>
            ))}
          </div>
          <div>
            <div
              className="text-xs font-semibold tracking-widest uppercase mb-5"
              style={{
                color: "#A8B8A0",
                fontFamily: "Inter, sans-serif",
                letterSpacing: "0.12em",
              }}
            >
              Contact
            </div>
            <p
              className="text-sm mb-2"
              style={{ color: "#6b8878", fontFamily: "Inter, sans-serif" }}
            >
              info@casaverde.cr
            </p>
            <p
              className="text-sm mb-2"
              style={{ color: "#6b8878", fontFamily: "Inter, sans-serif" }}
            >
              +506 2750 0000
            </p>
            <p
              className="text-sm"
              style={{ color: "#6b8878", fontFamily: "Inter, sans-serif" }}
            >
              Puerto Viejo de Talamanca
              <br />
              Limón, Costa Rica
            </p>
          </div>
        </div>
        <div
          className="mt-12 pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderTop: "1px solid rgba(168,184,160,0.1)" }}
        >
          <p
            className="text-xs"
            style={{ color: "#3d5e4e", fontFamily: "Inter, sans-serif" }}
          >
            © 2025 Casa Verde · Puerto Viejo, Costa Rica
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {["Politique de confidentialité", "Mentions légales", "CGV"].map(
              (l) => (
                <a
                  key={l}
                  href="#"
                  className="text-xs transition-colors"
                  style={{ color: "#3d5e4e", fontFamily: "Inter, sans-serif" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#A8B8A0")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "#3d5e4e")
                  }
                >
                  {l}
                </a>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}

// ── App ────────────────────────────────────────────────────────────────────

export default function App() {
  useScrollReveal()

  const [selectedRoom, setSelectedRoom] = useState<string | null>(() =>
    new URLSearchParams(window.location.search).get("chambre"),
  )

  const isReservationPage =
    new URLSearchParams(window.location.search).get("page") === "reservation"

  if (isReservationPage) {
    return <Reservation selectedRoom={selectedRoom ?? ""} />
  }

  return (
    <div style={{ backgroundColor: "#F7F3EA" }}>
      <Navigation />
      <main>
        <Hero />
        <TrustBar />
        <Experience />
        <Rooms onRoomSelect={setSelectedRoom} />
        <SocialProof />
        <Location />
        <FAQ />
        <FinalCTA selectedRoom={selectedRoom} />
      </main>
      <Footer />
    </div>
  )
}
