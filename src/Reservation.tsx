import { rooms } from "./data/rooms"
import { useState, useRef, useEffect } from "react"


const roomPrices: Record<string, number> =
  Object.fromEntries(
    rooms.map((room) => [room.name, room.price])
  )

const roomDetails = Object.fromEntries(
  rooms.map((room) => [
    room.name,
    {
      image: room.img,
      alt: room.alt,
      description: room.description,
    },
  ])
)

type ReservationProps = {
  selectedRoom: string
}

export default function Reservation({ selectedRoom }: ReservationProps) {
  const [arrival, setArrival] = useState("")
  const [departure, setDeparture] = useState("")
  const [guests, setGuests] = useState(2)
  const [showResults, setShowResults] = useState(false)
  const [confirmedRoom, setConfirmedRoom] = useState<string | null>(null)
  const [error, setError] = useState("")
  const now = new Date()

const today = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, "0"),
  String(now.getDate()).padStart(2, "0"),
].join("-")
  const resultsRef = useRef<HTMLDivElement>(null)
  const confirmationRef = useRef<HTMLDivElement>(null)
  const [room, setRoom] = useState(
  rooms.some((room) => room.name === selectedRoom)
    ? selectedRoom
    : ""
)

  useEffect(() => {
  if (showResults && !confirmedRoom) {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    const frame = requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      })
    })

    return () => cancelAnimationFrame(frame)
  }
}, [showResults, confirmedRoom])

useEffect(() => {
  if (confirmedRoom && confirmationRef.current) {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    confirmationRef.current.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    })
  }
}, [confirmedRoom])

  const pricePerNight = roomPrices[room] ?? 0
  
  const formatDate = (date: string): string => {
  if (!date) return ""

  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "fr-FR",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  )
}

  const calculateNights = (start: string, end: string): number => {
  if (!start || !end) return 0

  const startDate = new Date(`${start}T00:00:00Z`)
  const endDate = new Date(`${end}T00:00:00Z`)

  const difference = endDate.getTime() - startDate.getTime()

  return Math.max(0, Math.round(difference / (1000 * 60 * 60 * 24)))
}

const nights = calculateNights(arrival, departure)

const totalPrice = nights * pricePerNight

const roomsToDisplay = room
  ? Object.entries(roomPrices).filter(
      ([roomName]) => roomName === room
    )
  : Object.entries(roomPrices)

const resetSearch = () => {
  setShowResults(false)
  setConfirmedRoom(null)
  setError("")
}


const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault()

  setError("")
  setShowResults(false)
  setConfirmedRoom(null)

  if (!arrival || !departure) {
    setError("Veuillez renseigner vos dates de séjour.")
    return
  }

  if (arrival < today) {
    setError("La date d'arrivée ne peut pas être dans le passé.")
    return
  }

  if (departure <= arrival) {
    setError("La date de départ doit être après la date d'arrivée.")
    return
  }

  setShowResults(true)
}


const minimumDeparture = arrival
  ? new Date(
      Date.parse(`${arrival}T00:00:00Z`) + 86400000
    ).toISOString().slice(0, 10)
  : today

  return (
    <section className="min-h-screen bg-[#F7F3EA] px-4 py-8 sm:px-6 sm:py-12">
  <div className="mx-auto max-w-4xl">
        
<a
  href="/"
  className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-[#234D3C] transition-colors hover:text-[#AD5936]"
>
  <span aria-hidden="true">←</span>
  Retour à Casa Verde
</a>

<div className="mb-10 max-w-2xl">
  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#AD5936]">
    Casa Verde · Puerto Viejo
  </p>

  <h1 className="mb-4 font-serif text-4xl leading-tight text-[#234D3C] sm:text-5xl">
    Votre séjour commence ici
  </h1>

  <p className="text-base leading-relaxed text-[#53665C]">
    Choisissez vos dates et découvrez les chambres pour
    votre prochaine escapade au cœur de la nature.
  </p>
</div>


        <form
  noValidate      
  onSubmit={handleSearch}
  className="space-y-6 rounded-2xl border border-[#E5E9E2] bg-white p-5 shadow-sm sm:p-8"
>
  <div className="border-b border-[#E5E9E2] pb-5">
  <h2 className="font-serif text-2xl text-[#234D3C]">
    Votre recherche
  </h2>
  <p className="mt-1 text-sm text-[#64746B]">
    Renseignez les informations de votre séjour.
  </p>
</div>
          
<div>
  <label
    htmlFor="room"
    className="mb-2 block text-sm font-medium text-[#234D3C]"
  >
    Chambre
  </label>

  <select
    id="room"
    value={room}
    onChange={(e) => {
      setRoom(e.target.value)
      resetSearch()
    }}
    className="w-full min-h-12 rounded-lg border border-[#D7DDD5] bg-white px-4 py-3 text-base text-[#234D3C] transition-colors focus:border-[#234D3C] focus:outline-none focus:ring-2 focus:ring-[#234D3C]/20"
  >
    <option value="">Toutes les chambres</option>

    {Object.keys(roomPrices).map((roomName) => (
      <option key={roomName} value={roomName}>
        {roomName}
      </option>
    ))}
  </select>
</div>


<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="arrival" className="mb-2 block text-sm font-medium text-[#234D3C]">
              Date d'arrivée
            </label>
            <input
              id="arrival"
              type="date"
              min={today}
              required
              value={arrival}
              onChange={(e) => {
  const newArrival = e.target.value

  setArrival(newArrival)

  if (departure && departure <= newArrival) {
    setDeparture("")
  }

  resetSearch()
}}
              
className="w-full min-w-0 min-h-12 rounded-lg border border-[#D7DDD5] bg-white px-4 py-3 text-base text-[#234D3C] transition-colors focus:border-[#234D3C] focus:outline-none focus:ring-2 focus:ring-[#234D3C]/20"

            />
          </div>

          <div>
            <label htmlFor="departure" className="mb-2 block text-sm font-medium text-[#234D3C]">
              Date de départ
            </label>
            <input
              id="departure"
              type="date"
              required
              min={minimumDeparture}
              value={departure}
              onChange={(e) => {
  setDeparture(e.target.value)
  resetSearch()
}}
              
className="w-full min-w-0 min-h-12 rounded-lg border border-[#D7DDD5] bg-white px-4 py-3 text-base text-[#234D3C] transition-colors focus:border-[#234D3C] focus:outline-none focus:ring-2 focus:ring-[#234D3C]/20"

            />
          </div>
</div>

          <div>
            <label htmlFor="guests" className="mb-2 block text-sm font-medium text-[#234D3C]">
              Nombre de voyageurs
            </label>
            <select
              id="guests"
              value={guests}
              onChange={(e) => {
  setGuests(Number(e.target.value))
  resetSearch()
}}
              
className="w-full min-w-0 min-h-12 rounded-lg border border-[#D7DDD5] bg-white px-4 py-3 text-base text-[#234D3C] transition-colors focus:border-[#234D3C] focus:outline-none focus:ring-2 focus:ring-[#234D3C]/20"

            >
              <option value={1}>1 voyageur</option>
              <option value={2}>2 voyageurs</option>
            </select>
          </div>

          
{nights > 0 && pricePerNight > 0 && (
  <div className="rounded-lg border border-[#234D3C] p-5">
    <h2 className="mb-4 text-xl text-[#234D3C]">
      Estimation de votre séjour
    </h2>

    <div className="flex justify-between">
      <span>
        {nights} nuit{nights > 1 ? "s" : ""} × {pricePerNight} €
      </span>

      <strong>{totalPrice} €</strong>
    </div>

    <p className="mt-3 text-sm text-gray-600">
      Estimation indicative, hors taxes et frais éventuels.
      Aucune disponibilité réelle n'est vérifiée.
    </p>
  </div>
)}

{error && (
  <div
    role="alert"
    className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
  >
    {error}
  </div>
)}
          <button
            type="submit"
            className="w-full min-h-12 rounded-lg bg-[#AD5936] px-6 py-4 text-base font-medium text-white transition-colors duration-200 hover:bg-[#AD5936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234D3C]"
          >
            Rechercher les disponibilités
          </button>
        </form>


{showResults && !confirmedRoom && (
  <div
    ref={resultsRef}
    className="mt-12 scroll-mt-8 space-y-5"
  >
    <div>
      <h2 className="font-serif text-3xl text-[#234D3C]">
        Résultats de votre recherche
      </h2>

      <p className="mt-2 text-sm text-[#53665C]">
        {nights} nuit{nights > 1 ? "s" : ""} · {guests} voyageur{guests > 1 ? "s" : ""}
      </p>

      <p className="mt-2 text-xs text-gray-600">
        Simulation de réservation : les disponibilités
        présentées ne sont pas réelles.
      </p>
    </div>

    {roomsToDisplay.map(([roomName, price]) => (
      <article
        key={roomName}
        className="overflow-hidden rounded-2xl border border-[#E5E9E2] bg-white shadow-sm sm:grid sm:grid-cols-5"
      >
        <img
          src={roomDetails[roomName].image}
          alt={roomName}
          loading="lazy"
          className="h-56 w-full object-cover sm:col-span-2 sm:h-full"
        />

        <div className="p-5 sm:col-span-3 sm:p-6">
          <h3 className="font-serif text-2xl text-[#234D3C]">
            {roomName}
          </h3>

          <p className="mt-2 text-sm text-[#53665C]">
            {roomDetails[roomName].description}
          </p>

          <p className="mt-4 text-sm text-gray-600">
            {price} € / nuit
          </p>

          <div className="mt-4 border-t border-[#E5E9E2] pt-4">
            <p className="text-3xl font-semibold text-[#234D3C]">
              {nights * price} €
            </p>

            <p className="mt-1 text-sm text-gray-600">
              Total estimé pour {nights} nuit{nights > 1 ? "s" : ""}
            </p>
          </div>

          <button
            type="button"
            className="mt-5 w-full rounded-lg bg-[#AD5936] px-5 py-3 font-medium text-white transition-colors hover:bg-[#AD5936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234D3C]"
            onClick={() => setConfirmedRoom(roomName)}
          >
            Choisir cette chambre
          </button>
        </div>
      </article>
    ))}
  </div>
)}

 
{confirmedRoom && (
  <div
    ref={confirmationRef}
    className="mt-12 scroll-mt-8 overflow-hidden rounded-2xl border border-[#E5E9E2] bg-white shadow-sm"
  >
    <img
      src={roomDetails[confirmedRoom].image}
      alt={confirmedRoom}
      loading="lazy"
      className="h-48 w-full object-cover sm:h-64"
    />

    <div className="p-5 sm:p-8">
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#AD5936]">
        Votre séjour à Casa Verde
      </p>

      <h2 className="mb-3 font-serif text-3xl text-[#234D3C]">
        Récapitulatif de votre séjour
      </h2>

      <h3 className="text-xl font-medium text-[#234D3C]">
        {confirmedRoom}
      </h3>

      <div className="mt-6 grid grid-cols-2 gap-5 border-t border-[#E5E9E2] pt-6">
        <div>
          <p className="text-sm text-gray-600">Arrivée</p>
          <p className="mt-1 font-medium text-[#234D3C]">
            {formatDate(arrival)}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-600">Départ</p>
          <p className="mt-1 font-medium text-[#234D3C]">
            {formatDate(departure)}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-600">Voyageurs</p>
          <p className="mt-1 font-medium text-[#234D3C]">
            {guests} personne{guests > 1 ? "s" : ""}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-600">Durée du séjour</p>
          <p className="mt-1 font-medium text-[#234D3C]">
            {nights} nuit{nights > 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-xl bg-[#F7F3EA] p-5">
        <div className="flex justify-between gap-3 text-sm text-[#53665C]">
          <span>
            {nights} nuit{nights > 1 ? "s" : ""} × {roomPrices[confirmedRoom]} €
          </span>

          <span>
            {nights * roomPrices[confirmedRoom]} €
          </span>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#D7DDD5] pt-4 text-[#234D3C]">
          <span className="font-medium">Total estimé</span>

          <strong className="text-3xl">
            {nights * roomPrices[confirmedRoom]} €
          </strong>
        </div>

        <p className="mt-3 text-xs text-gray-600">
          Hors taxes et frais éventuels.
        </p>
      </div>

      <button
        type="button"
        onClick={() => setConfirmedRoom(null)}
        className="mt-6 w-full rounded-lg border border-[#234D3C] px-5 py-3 font-medium text-[#234D3C] transition-colors hover:bg-[#F7F3EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#234D3C]"
      >
        ← Retour aux résultats
      </button>

      <p className="mt-5 text-center text-xs leading-relaxed text-gray-600">
        Projet de démonstration — aucune réservation
        ni aucun paiement effectué.
      </p>
    </div>
  </div>
)}
  
      </div>
    </section>
  )
}