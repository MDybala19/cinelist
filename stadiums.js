// One entry per club. To add a club, add an object here - no other file changes needed.
//
// image: a stadium photo you are allowed to use, saved in /public/stadiums
// audio: an anthem clip you are allowed to use, saved in /public/audio
// If either file is missing the card still works (colour panel / "no audio yet").
export const stadiums = [
  {
    id: "real-madrid",
    club: "Real Madrid",
    stadium: "Santiago Bernabéu",
    city: "Madrid, Spain",
    opened: 1947,
    anthem: "Hala Madrid y nada más",
    image: "/stadiums/real-madrid.jpg",
    audio: "/audio/real-madrid.mp3",
    color: "#febe10",
  },
  {
    id: "barcelona",
    club: "FC Barcelona",
    stadium: "Camp Nou",
    city: "Barcelona, Spain",
    opened: 1957,
    anthem: "Cant del Barça",
    image: "/stadiums/barcelona.jpg",
    audio: "/audio/barcelona.mp3",
    color: "#a50044",
  },
  {
    id: "chelsea",
    club: "Chelsea",
    stadium: "Stamford Bridge",
    city: "London, England",
    opened: 1877,
    anthem: "Blue Is the Colour",
    image: "/stadiums/chelsea.jpg",
    audio: "/audio/chelsea.mp3",
    color: "#034694",
  },
  {
    id: "man-united",
    club: "Manchester United",
    stadium: "Old Trafford",
    city: "Manchester, England",
    opened: 1910,
    anthem: "Glory Glory Man United",
    image: "/stadiums/man-united.jpg",
    audio: "/audio/man-united.mp3",
    color: "#da291c",
  },
  {
    id: "liverpool",
    club: "Liverpool",
    stadium: "Anfield",
    city: "Liverpool, England",
    opened: 1884,
    anthem: "You'll Never Walk Alone",
    image: "/stadiums/liverpool.jpg",
    audio: "/audio/liverpool.mp3",
    color: "#c8102e",
  },
];
