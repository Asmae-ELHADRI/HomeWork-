// Array of favorite movies
const favoriteMovies = [
  {
    title: "Inception",
    year: 2010,
    director: "Christopher Nolan",
    image: "images/Inception.jpg",
    description: "A thief who enters the dreams of others to steal secrets gets one last chance at redemption.",
    genre: "Science-Fiction",
    duration: "148 min",
  },
  {
    title: "Interstellar",
    year: 2014,
    director: "Christopher Nolan",
    image: "images/Interstellar.jpg",
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity’s survival.",
    genre: "Science-Fiction",
    duration: "169 min",
  },
  {
    title: "The Matrix",
    year: 1999,
    director: "Wachowski Sisters",
    image: "images/The Matrix.png",
    description: "A computer hacker learns that his world is a simulated reality and joins a rebellion.",
    genre: "Action",
    duration: "136 min",
  },
  {
    title: "Pulp Fiction",
    year: 1994,
    director: "Quentin Tarantino",
    image: "images/Pulp Fiction.jpg",
    description: "Les vies de deux tueurs à gages, d'un boxeur, d'un gangster et de sa femme s'entremêlent dans quatre histoires de violence et de rédemption.",
    genre: "Crime",
    duration: "154 min",
  },
  {
    title: "The Dark Knight",
    year: 2008,
    director: "Christopher Nolan",
    image: "images/The Dark Knight.jpg",
    description: "Batman doit accepter l'un des plus grands tests psychologiques et physiques de sa capacité à lutter contre l'injustice.",
    genre: "Action",
    duration: "152 min",
  },
  {
    title: "Forrest Gump",
    year: 1994,
    director: "Robert Zemeckis",
    image: "images/Forrest Gump.jpg",
    description: "L'histoire de la vie de Forrest Gump, un homme simple d'esprit mais au grand cœur, qui vit des aventures extraordinaires.",
    genre: "Drame",
    duration: "142 min",
  },
  
  {
    title: "Avatar",
    year: 2009,
    director: "James Cameron",
    image: "images/Avatar.jpeg",
    description: "Un marine paraplégique est envoyé sur une lune extraterrestre pour une mission unique.",
    genre: "Science-Fiction",
    duration: "162 min",
   
  },
  {
    title: "Titanic",
    year: 1997,
    director: "James Cameron",
    image: "images/titanic.jpeg",
    description: "Une histoire d'amour tragique à bord du RMS Titanic lors de son voyage inaugural.",
    genre: "Drame",
    duration: "194 min",
    
  },

];

// Reference to container
const container = document.getElementById('movie-container');

// Generate movie cards dynamically
favoriteMovies.forEach((movie, index) => {
  const card = document.createElement('div');
  card.classList.add('movie-card');

  const liked = localStorage.getItem(`liked-${index}`) === 'true';

  card.innerHTML = `
    <img src="${movie.image}" alt="${movie.title}">
    <h3>${movie.title}</h3>
    <p><strong>Year:</strong> ${movie.year}</p>
    <p><strong>Director:</strong> ${movie.director}</p>

    <p><strong>genre:</strong>${movie.genre}</p>
    <button id="like-${index}" class="${liked ? 'liked' : ''}">
      ${liked ? '❤️ Liked' : '🤍 Like'}
    </button>
  `;

  container.appendChild(card);

  const btn = document.getElementById(`like-${index}`);
  btn.addEventListener('click', () => {
    const isLiked = btn.classList.toggle('liked');
    btn.textContent = isLiked ? '❤️ Liked' : '🤍 Like';
    localStorage.setItem(`liked-${index}`, isLiked);
  });
});






// Ouvre le modal pour un film donné
function openMovieModal(index) {
  const movie = favoriteMovies[index];

  // Récup état like
  const likedKey = `liked-${index}`;
  const isLiked = localStorage.getItem(likedKey) === 'true';

  // Overlay
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal-bg" style="background-image:url('${movie.image}')"></div>
    <div class="modal-card">
      <div class="modal-hero">
        <img class="modal-poster" src="${movie.image}" alt="${movie.title}">
        <div>
          <h2 class="modal-title">${movie.title}</h2>
          <div class="meta">
            <span class="pill">Année: ${movie.year}</span>
            <span class="pill">Réalisateur: ${movie.director}</span>
            </div>
            <div class="meta">
            ${movie.duration ? `<span class="pill">Durée: ${movie.duration}</span>` : ''}
            <span class="pill">${movie.genre}</span>
          </div>
          <div class="modal-body">
            <p>${movie.description || "Aucune description fournie."}</p>
          </div>
        </div>
      </div>
      <div class="modal-actions">
        <button class="modal-btn like ${isLiked ? 'liked' : ''}" id="modal-like">
          ${isLiked ? '❤️ Aimé' : '🤍 Aimer'}
        </button>
        <button class="modal-btn dislike" id="modal-dislike">👎 Dislike</button>
        <button class="modal-btn close" id="modal-close">✖ Fermer</button>
      </div>
    </div>
  `;

  // Fermer si on clique en dehors de la carte
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) document.body.removeChild(overlay);
  });

  // Ajout au DOM
  document.body.appendChild(overlay);

  // Actions
  const likeBtn = overlay.querySelector('#modal-like');
  const dislikeBtn = overlay.querySelector('#modal-dislike');
  const closeBtn = overlay.querySelector('#modal-close');

  likeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const nowLiked = !likeBtn.classList.contains('liked');
    likeBtn.classList.toggle('liked', nowLiked);
    likeBtn.textContent = nowLiked ? '❤️ Aimé' : '🤍 Aimer';
    localStorage.setItem(likedKey, nowLiked);
  });

  dislikeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    likeBtn.classList.remove('liked');
    likeBtn.textContent = '🤍 Aimer';
    localStorage.setItem(likedKey, false);
  });





  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    document.body.removeChild(overlay);
  });
}

// Intégration: ouvrir le modal quand on clique une carte (hors bouton like existant)
function enableCardsToOpenModal() {
  const cards = document.querySelectorAll('.movie-card');
  cards.forEach((card, index) => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
      // Ne pas ouvrir si on clique sur le bouton like de la carte
      if (e.target.closest('button')) return;
      openMovieModal(index);
    });
  });
}

// Appeler APRES avoir généré les cartes
enableCardsToOpenModal();