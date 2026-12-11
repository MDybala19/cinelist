// Sample movie data for Phase 1 (no external API yet).
// "colors" draw the poster gradient, so no image files are needed.
export const movies = [
  { id: "inception", title: "Inception", year: 2010, genre: "Sci-Fi", runtime: 148, rating: 8.8, colors: ["#1e3a5f", "#0b1320"], summary: "A thief who steals secrets through dreams is given one last job: planting an idea instead." },
  { id: "the-dark-knight", title: "The Dark Knight", year: 2008, genre: "Action", runtime: 152, rating: 9.0, colors: ["#2b2b2b", "#0a0a0a"], summary: "Batman faces the Joker, a criminal who wants to watch Gotham fall into chaos." },
  { id: "spirited-away", title: "Spirited Away", year: 2001, genre: "Animation", runtime: 125, rating: 8.6, colors: ["#3f7d6e", "#14302a"], summary: "A young girl wanders into a world of spirits and must work to free herself and her parents." },
  { id: "parasite", title: "Parasite", year: 2019, genre: "Thriller", runtime: 132, rating: 8.5, colors: ["#5a4a2f", "#1c170e"], summary: "A poor family schemes its way into the lives of a wealthy household, with unexpected results." },
  { id: "interstellar", title: "Interstellar", year: 2014, genre: "Sci-Fi", runtime: 169, rating: 8.7, colors: ["#4a3b2a", "#0d0b08"], summary: "Explorers travel through a wormhole looking for a new home for humanity." },
  { id: "coco", title: "Coco", year: 2017, genre: "Animation", runtime: 105, rating: 8.4, colors: ["#b5532a", "#3a1309"], summary: "A boy who dreams of music ends up in the Land of the Dead and uncovers his family's story." },
  { id: "mad-max-fury-road", title: "Mad Max: Fury Road", year: 2015, genre: "Action", runtime: 120, rating: 8.1, colors: ["#c2702a", "#3b1d07"], summary: "In a desert wasteland, a drifter and a rebel warrior flee a tyrant across the sand." },
  { id: "the-grand-budapest-hotel", title: "The Grand Budapest Hotel", year: 2014, genre: "Comedy", runtime: 99, rating: 8.1, colors: ["#c25b7a", "#3d1624"], summary: "A legendary concierge and his lobby boy get caught up in the theft of a priceless painting." },
  { id: "get-out", title: "Get Out", year: 2017, genre: "Thriller", runtime: 104, rating: 7.8, colors: ["#3c4a3a", "#0f140f"], summary: "A weekend visit to his girlfriend's family turns into something far more sinister." },
  { id: "la-la-land", title: "La La Land", year: 2016, genre: "Drama", runtime: 128, rating: 8.0, colors: ["#4b3d8f", "#150f2e"], summary: "A jazz pianist and an aspiring actress fall in love while chasing their dreams in Los Angeles." },
  { id: "superbad", title: "Superbad", year: 2007, genre: "Comedy", runtime: 113, rating: 7.6, colors: ["#d18b1f", "#3d2706"], summary: "Two best friends try to make the most of their last weeks before graduation." },
  { id: "the-shawshank-redemption", title: "The Shawshank Redemption", year: 1994, genre: "Drama", runtime: 142, rating: 9.3, colors: ["#5b6b78", "#161b20"], summary: "Two prisoners form a lasting friendship while finding hope inside Shawshank prison." },
];

export const genres = ["All", ...new Set(movies.map((m) => m.genre))];
