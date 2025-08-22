const movies = [
  { title: "Inception", poster: "https://image.tmdb.org/t/p/w200/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg" },
  { title: "Interstellar", poster: "https://image.tmdb.org/t/p/w200/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg" },
  { title: "The Dark Knight", poster: "https://image.tmdb.org/t/p/w200/qJ2tW6WMUDux911r6m7haRef0WH.jpg" }
];

const container = document.getElementById("movie-container");

movies.forEach(movie => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `<img src=\"${movie.poster}\" alt=\"${movie.title}\"><h3>${movie.title}</h3>`;
  container.appendChild(card);
});
