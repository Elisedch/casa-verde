
export type Room = {
  name: string
  price: number
  img: string
  alt: string
  description: string
  features: string[]
  highlighted: boolean
}

export const rooms: Room[] = [
  {
    name: "Chambre Jungle",
    price: 75,
    img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=700&h=520&fit=crop&auto=format",
    alt: "Chambre Jungle avec vue sur jardin",
    description: "Un cocon naturel au cœur de la végétation tropicale.",
    features: [
      "2 personnes",
      "Lit queen-size",
      "Terrasse sur jardin",
      "Climatisation",
    ],
    highlighted: false,
  },
  {
    name: "Chambre Tropicale",
    price: 95,
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=700&h=520&fit=crop&auto=format",
    alt: "Chambre Tropicale confortable",
    description: "Une atmosphère lumineuse et chaleureuse.",
    features: [
      "2 personnes",
      "Lit king-size",
      "Terrasse privée",
      "Vue jardin",
      "Climatisation",
      "Petit réfrigérateur",
    ],
    highlighted: true,
  },
  {
    name: "Suite Verde",
    price: 125,
    img: "https://images.unsplash.com/photo-1576354302919-96748cb8299e?w=700&h=520&fit=crop&auto=format",
    alt: "Suite Verde spacieuse",
    description: "Une escapade privilégiée entre confort et nature.",
    features: [
      "2 personnes",
      "Lit king-size",
      "Grande terrasse",
      "Coin salon",
      "Vue jardin",
      "Climatisation",
      "Réfrigérateur",
    ],
    highlighted: false,
  },
]
