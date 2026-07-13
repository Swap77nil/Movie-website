/* ==========================================================================
   CineVerse Main Application Script
   ========================================================================== */

// Movie Catalog Data
const movies = [
  {
    id: 1,
    title: "Cyberpunk 2099",
    genres: ["Sci-Fi", "Action"],
    rating: 9.3,
    overview: "In a neon-drenched dystopian metropolis, a cybernetically enhanced detective uncovers a massive corporate conspiracy that threatens to rewrite human consciousness.",
    runtime: "2h 18m",
    year: 2026,
    director: "Marcus Vance",
    cast: ["Kianu Reeves", "Aria Lin", "Devon Aoki"],
    poster: "assets/cyberpunk.png",
    backdrop: "assets/cyberpunk.png",
    trailerThumbnail: "assets/cyberpunk.png",
    popularity: 98
  },
  {
    id: 2,
    title: "Galactic Odyssey",
    genres: ["Sci-Fi", "Adventure"],
    rating: 9.1,
    overview: "A team of pioneering astronauts embarks on a high-stakes voyage through a newly discovered wormhole, seeking a habitable planet to save humanity from extinction.",
    runtime: "2h 45m",
    year: 2025,
    director: "Christopher Nolan",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    poster: "assets/galactic.png",
    backdrop: "assets/galactic.png",
    trailerThumbnail: "assets/galactic.png",
    popularity: 95
  },
  {
    id: 3,
    title: "Shadows in the Fog",
    genres: ["Thriller", "Mystery"],
    rating: 8.7,
    overview: "In the foggy streets of 1950s London, a weary detective races against time to solve a series of mysterious disappearances linked to a secretive secret society.",
    runtime: "1h 56m",
    year: 2024,
    director: "David Fincher",
    cast: ["Christian Bale", "Rosamund Pike", "Gary Oldman"],
    poster: "assets/shadows.png",
    backdrop: "assets/shadows.png",
    trailerThumbnail: "assets/shadows.png",
    popularity: 88
  },
  {
    id: 4,
    title: "The Whisper of Leaves",
    genres: ["Fantasy", "Drama"],
    rating: 8.9,
    overview: "An enchanting tale of a young botanist who discovers a hidden magical forest and must protect its ancient, whispering spirits from corporate expansion.",
    runtime: "2h 10m",
    year: 2026,
    director: "Guillermo del Toro",
    cast: ["Saoirse Ronan", "Timothée Chalamet", "Tilda Swinton"],
    poster: "assets/whisper.png",
    backdrop: "assets/whisper.png",
    trailerThumbnail: "assets/whisper.png",
    popularity: 92
  },
  {
    id: 5,
    title: "Velocity: Neon Rush",
    genres: ["Action", "Thriller"],
    rating: 8.4,
    overview: "Underground street racers in a futuristic city compete in a high-stakes virtual reality tournament where the cost of crashing is real-world elimination.",
    runtime: "1h 48m",
    year: 2025,
    director: "Justin Lin",
    cast: ["Vin Diesel", "Paul Walker Jr.", "Michelle Rodriguez"],
    poster: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=600&auto=format&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop",
    trailerThumbnail: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=600&auto=format&fit=crop",
    popularity: 85
  },
  {
    id: 6,
    title: "Laughter Therapy",
    genres: ["Comedy", "Drama"],
    rating: 8.1,
    overview: "Two rival marriage counselors are forced to share a tiny office suite, leading to a series of hilarious conflicts and an unexpected romantic spark.",
    runtime: "1h 42m",
    year: 2024,
    director: "Nancy Meyers",
    cast: ["Emma Stone", "Ryan Gosling", "Steve Carell"],
    poster: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=600&auto=format&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=1200&auto=format&fit=crop",
    trailerThumbnail: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=600&auto=format&fit=crop",
    popularity: 80
  },
  {
    id: 7,
    title: "The Silent Depths",
    genres: ["Action", "Adventure"],
    rating: 8.6,
    overview: "A deep-sea research submarine is trapped at the bottom of the Mariana Trench, forcing the crew to survive encounters with ancient, bioluminescent predators.",
    runtime: "2h 05m",
    year: 2025,
    director: "James Cameron",
    cast: ["Jason Statham", "Zoe Saldana", "Idris Elba"],
    poster: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?q=80&w=600&auto=format&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?q=80&w=1200&auto=format&fit=crop",
    trailerThumbnail: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?q=80&w=600&auto=format&fit=crop",
    popularity: 87
  },
  {
    id: 8,
    title: "Starlight Symphony",
    genres: ["Drama", "Comedy"],
    rating: 8.8,
    overview: "A brilliant classical pianist suffering from performance anxiety moves to a remote observatory, finding inspiration and love under the night sky.",
    runtime: "2h 12m",
    year: 2024,
    director: "Damien Chazelle",
    cast: ["Bradley Cooper", "Lady Gaga", "Sam Elliott"],
    poster: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=600&auto=format&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=1200&auto=format&fit=crop",
    trailerThumbnail: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=600&auto=format&fit=crop",
    popularity: 89
  }
];

// App State
let state = {
  watchlist: JSON.parse(localStorage.getItem("cineverse_watchlist")) || [],
  ratings: JSON.parse(localStorage.getItem("cineverse_ratings")) || {},
  currentHeroIndex: 0,
  activeGenre: "all",
  searchQuery: "",
  sortBy: "popular",
  heroAutoPlayTimer: null
};

// DOM Cache
const dom = {
  header: document.getElementById("main-header"),
  heroSlider: document.getElementById("hero-slider"),
  heroDots: document.getElementById("hero-dots-container"),
  heroPrevBtn: document.getElementById("hero-prev-btn"),
  heroNextBtn: document.getElementById("hero-next-btn"),
  moviesGrid: document.getElementById("movies-grid-container"),
  genreTabs: document.querySelectorAll(".genre-tab"),
  sortSelect: document.getElementById("sort-select"),
  searchInput: document.getElementById("search-input"),
  searchClearBtn: document.getElementById("search-clear-btn"),
  noResults: document.getElementById("no-results-message"),
  resetFiltersBtn: document.getElementById("reset-filters-btn"),
  watchlistDrawer: document.getElementById("watchlist-drawer-panel"),
  watchlistItems: document.getElementById("watchlist-items-container"),
  watchlistCountBadge: document.getElementById("watchlist-count"),
  watchlistTrigger: document.querySelector(".watchlist-trigger"),
  watchlistCloseBtn: document.getElementById("watchlist-close-btn"),
  watchlistOverlay: document.getElementById("watchlist-drawer-overlay"),
  movieModal: document.getElementById("movie-details-modal"),
  modalDetailsBody: document.getElementById("modal-details-body"),
  modalCloseBtn: document.getElementById("modal-close-btn"),
  modalBackdropClose: document.getElementById("modal-backdrop-close"),
  toast: document.getElementById("toast-notification"),
  toastText: document.getElementById("toast-message-text")
};

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
  initHeroSlider();
  renderCatalog();
  updateWatchlistBadge();
  setupEventListeners();
  
  // Header scroll class
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      dom.header.classList.add("scrolled");
    } else {
      dom.header.classList.remove("scrolled");
    }
  });
});

/* ==========================================================================
   Hero Slider Functions
   ========================================================================== */

function initHeroSlider() {
  // Use the first 4 movies as slider items
  const sliderMovies = movies.slice(0, 4);
  
  dom.heroSlider.innerHTML = "";
  dom.heroDots.innerHTML = "";
  
  sliderMovies.forEach((movie, index) => {
    // Create Slide
    const slide = document.createElement("div");
    slide.className = `hero-slide ${index === 0 ? "active" : ""}`;
    slide.dataset.index = index;
    
    // Star rating string
    const starsHtml = Array(5).fill(0).map((_, i) => `
      <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
    `).join("");

    slide.innerHTML = `
      <div class="hero-bg">
        <img src="${movie.backdrop}" alt="${movie.title} Backdrop">
      </div>
      <div class="hero-content">
        <div class="hero-badge">
          <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
          Featured Release
        </div>
        <h1 class="hero-title">${movie.title}</h1>
        <div class="hero-meta">
          <div class="hero-rating">
            ${starsHtml}
            <span>${movie.rating}</span>
          </div>
          <div class="hero-genres">
            ${movie.genres.map(g => `<span>${g}</span>`).join("")}
          </div>
          <div style="color: var(--text-secondary);">${movie.runtime}</div>
        </div>
        <p class="hero-overview">${movie.overview}</p>
        <div class="hero-buttons">
          <button class="btn btn-primary" onclick="window.CineVerse.openDetails(${movie.id})">
            <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            Watch Info
          </button>
          <button class="btn btn-secondary hero-watchlist-btn" data-id="${movie.id}">
            <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              ${state.watchlist.includes(movie.id) 
                ? '<polyline points="20 6 9 17 4 12"></polyline>' 
                : '<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>'}
            </svg>
            <span class="btn-text">${state.watchlist.includes(movie.id) ? "In Watchlist" : "Watchlist"}</span>
          </button>
        </div>
      </div>
    `;
    dom.heroSlider.appendChild(slide);
    
    // Create Dot
    const dot = document.createElement("button");
    dot.className = `slider-dot ${index === 0 ? "active" : ""}`;
    dot.dataset.index = index;
    dot.ariaLabel = `Go to slide ${index + 1}`;
    dom.heroDots.appendChild(dot);
  });

  startHeroAutoplay();
}

function startHeroAutoplay() {
  stopHeroAutoplay();
  state.heroAutoPlayTimer = setInterval(() => {
    changeSlide(1);
  }, 6000);
}

function stopHeroAutoplay() {
  if (state.heroAutoPlayTimer) {
    clearInterval(state.heroAutoPlayTimer);
  }
}

function changeSlide(direction) {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".slider-dot");
  if (slides.length === 0) return;
  
  slides[state.currentHeroIndex].classList.remove("active");
  dots[state.currentHeroIndex].classList.remove("active");
  
  state.currentHeroIndex = (state.currentHeroIndex + direction + slides.length) % slides.length;
  
  slides[state.currentHeroIndex].classList.add("active");
  dots[state.currentHeroIndex].classList.add("active");
}

function goToSlide(index) {
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".slider-dot");
  if (slides.length === 0) return;

  slides[state.currentHeroIndex].classList.remove("active");
  dots[state.currentHeroIndex].classList.remove("active");
  
  state.currentHeroIndex = index;
  
  slides[state.currentHeroIndex].classList.add("active");
  dots[state.currentHeroIndex].classList.add("active");
}

/* ==========================================================================
   Catalog Rendering & Filtering
   ========================================================================== */

function renderCatalog() {
  // Filter movies
  let filtered = movies.filter(movie => {
    const matchesGenre = state.activeGenre === "all" || movie.genres.includes(state.activeGenre);
    const matchesSearch = movie.title.toLowerCase().includes(state.searchQuery.toLowerCase()) || 
                          movie.genres.some(g => g.toLowerCase().includes(state.searchQuery.toLowerCase()));
    return matchesGenre && matchesSearch;
  });

  // Sort movies
  if (state.sortBy === "popular") {
    filtered.sort((a, b) => b.popularity - a.popularity);
  } else if (state.sortBy === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (state.sortBy === "year") {
    filtered.sort((a, b) => b.year - a.year);
  }

  // Render
  dom.moviesGrid.innerHTML = "";
  
  if (filtered.length === 0) {
    dom.noResults.style.display = "flex";
  } else {
    dom.noResults.style.display = "none";
    
    filtered.forEach(movie => {
      const isAdded = state.watchlist.includes(movie.id);
      
      const card = document.createElement("div");
      card.className = "movie-card";
      card.dataset.id = movie.id;
      
      card.innerHTML = `
        <div class="movie-poster-wrapper">
          <img class="movie-card-poster" src="${movie.poster}" alt="${movie.title} Poster" loading="lazy">
          <div class="movie-rating-badge">
            <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
            <span>${movie.rating}</span>
          </div>
          <div class="movie-quick-view">
            <p class="quick-view-desc">${movie.overview}</p>
            <div class="quick-view-btns">
              <button class="quick-view-btn quick-view-info" onclick="window.CineVerse.openDetails(${movie.id})">More Info</button>
              <button class="quick-view-btn quick-view-add ${isAdded ? 'added' : ''}" data-id="${movie.id}" aria-label="${isAdded ? 'Remove from Watchlist' : 'Add to Watchlist'}">
                ${isAdded ? '✓ Added' : '+ Watchlist'}
              </button>
            </div>
          </div>
        </div>
        <div class="movie-card-info">
          <h3 class="movie-card-title">${movie.title}</h3>
          <div class="movie-card-meta">
            <span>${movie.genres[0]}</span>
            <span>${movie.year}</span>
          </div>
        </div>
      `;
      
      // Card tilt effect logic
      setupTiltEffect(card);
      
      dom.moviesGrid.appendChild(card);
    });
  }
}

// 3D Card Hover Tilt Effect
function setupTiltEffect(card) {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within the element.
    const y = e.clientY - rect.top;  // y position within the element.
    
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    
    // Calculate angle of rotation (max 10 degrees)
    const angleX = (yc - y) / 15;
    const angleY = (x - xc) / 15;
    
    card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-8px) scale(1.02)`;
  });
  
  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)";
  });
}

/* ==========================================================================
   Watchlist Operations
   ========================================================================== */

function toggleWatchlist(movieId) {
  const index = state.watchlist.indexOf(movieId);
  let msg = "";
  
  if (index === -1) {
    state.watchlist.push(movieId);
    msg = `Added "${movies.find(m => m.id === movieId).title}" to watchlist.`;
    showToast(msg);
  } else {
    state.watchlist.splice(index, 1);
    msg = `Removed "${movies.find(m => m.id === movieId).title}" from watchlist.`;
    showToast(msg);
  }
  
  localStorage.setItem("cineverse_watchlist", JSON.stringify(state.watchlist));
  
  updateWatchlistBadge();
  renderCatalog();
  renderWatchlistItems();
  updateHeroButtons();
  
  // Also check if modal is open and update button there
  const modalWatchlistBtn = document.getElementById("modal-watchlist-toggle-btn");
  if (modalWatchlistBtn && parseInt(modalWatchlistBtn.dataset.id) === movieId) {
    const isAdded = state.watchlist.includes(movieId);
    modalWatchlistBtn.innerHTML = `
      <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        ${isAdded ? '<polyline points="20 6 9 17 4 12"></polyline>' : '<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>'}
      </svg>
      <span>${isAdded ? "In Watchlist" : "Add to Watchlist"}</span>
    `;
    modalWatchlistBtn.className = `btn ${isAdded ? 'btn-secondary' : 'btn-primary'}`;
  }
}

function updateWatchlistBadge() {
  dom.watchlistCountBadge.textContent = state.watchlist.length;
}

function updateHeroButtons() {
  const heroButtons = document.querySelectorAll(".hero-watchlist-btn");
  heroButtons.forEach(btn => {
    const id = parseInt(btn.dataset.id);
    const isAdded = state.watchlist.includes(id);
    btn.innerHTML = `
      <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
        ${isAdded ? '<polyline points="20 6 9 17 4 12"></polyline>' : '<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>'}
      </svg>
      <span class="btn-text">${isAdded ? "In Watchlist" : "Watchlist"}</span>
    `;
  });
}

function renderWatchlistItems() {
  dom.watchlistItems.innerHTML = "";
  
  if (state.watchlist.length === 0) {
    dom.watchlistItems.innerHTML = `
      <div class="watchlist-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
          <line x1="12" y1="18" x2="12" y2="12"></line>
          <line x1="12" y1="8" x2="12.01" y2="8"></line>
        </svg>
        <p>Your watchlist is empty.</p>
      </div>
    `;
    return;
  }
  
  state.watchlist.forEach(id => {
    const movie = movies.find(m => m.id === id);
    if (!movie) return;
    
    const item = document.createElement("div");
    item.className = "watchlist-item";
    
    item.innerHTML = `
      <img src="${movie.poster}" class="watchlist-item-img" alt="${movie.title}">
      <div class="watchlist-item-details">
        <div class="watchlist-item-title" onclick="window.CineVerse.openDetails(${movie.id})">${movie.title}</div>
        <div class="watchlist-item-meta">
          <span>${movie.genres[0]}</span>
          <span>${movie.year}</span>
        </div>
      </div>
      <button class="watchlist-item-remove" data-id="${movie.id}" aria-label="Remove from Watchlist">&times;</button>
    `;
    
    dom.watchlistItems.appendChild(item);
  });
}

function openWatchlistDrawer() {
  renderWatchlistItems();
  dom.watchlistDrawer.classList.add("open");
  dom.watchlistOverlay.classList.add("active");
  document.body.style.overflow = "hidden"; // Disable background scrolling
}

function closeWatchlistDrawer() {
  dom.watchlistDrawer.classList.remove("open");
  dom.watchlistOverlay.classList.remove("active");
  document.body.style.overflow = "auto";
}

/* ==========================================================================
   Details Modal & Rating System
   ========================================================================== */

function openDetailsModal(movieId) {
  const movie = movies.find(m => m.id === movieId);
  if (!movie) return;
  
  const isAdded = state.watchlist.includes(movie.id);
  const userRating = state.ratings[movie.id] || 0;
  
  // Set up detail markup
  dom.modalDetailsBody.innerHTML = `
    <div class="modal-hero">
      <div class="modal-hero-bg" style="background-image: url('${movie.backdrop}')"></div>
      <div class="modal-hero-content">
        <img class="modal-poster" src="${movie.poster}" alt="${movie.title} Poster">
        <div class="modal-hero-text">
          <div class="modal-genre-tags">
            ${movie.genres.map(g => `<span class="modal-genre-tag">${g}</span>`).join("")}
          </div>
          <h2 class="modal-title">${movie.title}</h2>
          <div class="modal-meta-row">
            <div class="modal-rating-badge">
              <svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              <span>${movie.rating}</span>
            </div>
            <span>${movie.runtime}</span>
            <span>${movie.year}</span>
          </div>
        </div>
      </div>
    </div>
    
    <div class="modal-details-grid">
      <div class="modal-main-content">
        <div class="modal-overview-section">
          <h4>Synopsis</h4>
          <p class="modal-synopsis">${movie.overview}</p>
        </div>
        
        <!-- Interactive User Rating Action -->
        <div class="rating-action-box">
          <div class="rating-action-title">Rate this Movie</div>
          <div class="star-rating-widget" id="modal-star-widget" data-id="${movie.id}">
            ${[1, 2, 3, 4, 5].map(star => `
              <button class="star-btn ${star <= userRating ? 'active' : ''}" data-value="${star}" aria-label="Rate ${star} Stars">★</button>
            `).join("")}
          </div>
          <div class="rating-status-text" id="modal-rating-status">
            ${userRating > 0 ? `You rated this ${userRating} Stars` : "Not rated yet"}
          </div>
        </div>

        <!-- Action buttons inside modal -->
        <div style="display: flex; gap: 1rem; margin-bottom: 2rem;">
          <button class="btn ${isAdded ? 'btn-secondary' : 'btn-primary'}" id="modal-watchlist-toggle-btn" data-id="${movie.id}">
            <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              ${isAdded ? '<polyline points="20 6 9 17 4 12"></polyline>' : '<line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line>'}
            </svg>
            <span>${isAdded ? "In Watchlist" : "Add to Watchlist"}</span>
          </button>
        </div>
      </div>
      
      <div class="modal-sidebar-info">
        <div class="modal-sidebar-section">
          <h4>Details</h4>
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <div>
              <div class="info-item-label">Director</div>
              <div class="info-item-value">${movie.director}</div>
            </div>
            <div>
              <div class="info-item-label">Cast</div>
              <div class="info-item-value">${movie.cast.join(", ")}</div>
            </div>
          </div>
        </div>
        
        <div class="trailer-section">
          <h4>Watch Trailer</h4>
          <div class="mock-player" id="mock-video-player">
            <img class="mock-player-poster" src="${movie.trailerThumbnail}" alt="Trailer thumbnail">
            <div class="player-overlay" onclick="window.CineVerse.playMockTrailer()">
              <div class="play-icon-btn">
                <svg viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
              </div>
              <span>Play Trailer</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  
  setupModalStarRatings(movie.id);
  
  dom.movieModal.classList.add("open");
  dom.movieModal.ariaHidden = "false";
  document.body.style.overflow = "hidden";
}

function closeDetailsModal() {
  dom.movieModal.classList.remove("open");
  dom.movieModal.ariaHidden = "true";
  if (!dom.watchlistDrawer.classList.contains("open")) {
    document.body.style.overflow = "auto";
  }
}

function setupModalStarRatings(movieId) {
  const widget = document.getElementById("modal-star-widget");
  if (!widget) return;
  
  const stars = widget.querySelectorAll(".star-btn");
  const statusText = document.getElementById("modal-rating-status");
  
  stars.forEach(btn => {
    btn.addEventListener("click", () => {
      const rating = parseInt(btn.dataset.value);
      state.ratings[movieId] = rating;
      localStorage.setItem("cineverse_ratings", JSON.stringify(state.ratings));
      
      // Update UI stars
      stars.forEach(s => {
        const val = parseInt(s.dataset.value);
        s.classList.toggle("active", val <= rating);
      });
      
      statusText.textContent = `You rated this ${rating} Stars!`;
      showToast(`Thank you! Rated ${movies.find(m => m.id === movieId).title} ${rating} stars.`);
    });
  });
}

function playMockTrailer() {
  const player = document.getElementById("mock-video-player");
  if (!player) return;
  
  player.innerHTML = `
    <div style="width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; background: #000; color: var(--accent-cyan);">
      <svg width="40" height="40" viewBox="0 0 50 50" style="animation: spin 1s linear infinite; margin-bottom: 1rem;">
        <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="31.4 31.4"></circle>
      </svg>
      <span style="font-size: 0.85rem; letter-spacing: 0.1em; color: #fff; text-transform: uppercase;">Streaming Trailer...</span>
    </div>
    <style>
      @keyframes spin { 100% { transform: rotate(360deg); } }
    </style>
  `;
  
  // Simulate video load and play
  setTimeout(() => {
    player.innerHTML = `
      <div style="width: 100%; height: 100%; position: relative; background: #000; overflow: hidden; display: flex; flex-direction: column; justify-content: flex-end; padding: 1.5rem;">
        <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: radial-gradient(circle at center, transparent 30%, rgba(0,0,0,0.9) 100%); z-index: 1;"></div>
        
        <!-- Glowing energy visualization representing the movie's cinematic atmosphere -->
        <div class="trailer-visual" style="position: absolute; top: -50%; left: -50%; width: 200%; height: 200%; background: linear-gradient(135deg, rgba(0, 242, 254, 0.25) 0%, rgba(155, 81, 224, 0.25) 50%, rgba(79, 172, 254, 0.25) 100%); animation: drift 15s linear infinite; z-index: 0;"></div>
        
        <div style="z-index: 2; position: relative;">
          <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
            <span style="background: red; border-radius: 4px; padding: 2px 6px; font-size: 0.65rem; font-weight: 800; text-transform: uppercase; color: #fff;">LIVE</span>
            <span style="font-size: 0.75rem; color: #c2c9e2; font-weight: 500;">Official Movie Teaser</span>
          </div>
          <div class="progress-bar" style="width: 100%; height: 4px; background: rgba(255,255,255,0.2); border-radius: 2px; margin-bottom: 0.5rem; position: relative; overflow: hidden;">
            <div class="progress-fill" style="width: 35%; height: 100%; background: var(--accent-cyan); border-radius: 2px; animation: progress-grow 10s linear infinite;"></div>
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-secondary);">
            <span>0:15 / 1:30</span>
            <span style="color: var(--accent-cyan); cursor: pointer;" onclick="window.CineVerse.resetTrailer()">Close Trailer</span>
          </div>
        </div>
      </div>
      <style>
        @keyframes drift {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes progress-grow {
          0% { width: 0%; }
          100% { width: 100%; }
        }
      </style>
    `;
  }, 1800);
}

function resetTrailer() {
  renderCatalog(); // Will trigger refresh if modal is re-opened, but let's just close and open details to reset, or re-render player.
  const modalOpenId = document.querySelector("#modal-watchlist-toggle-btn")?.dataset.id;
  if (modalOpenId) {
    openDetailsModal(parseInt(modalOpenId));
  }
}

/* ==========================================================================
   Helper Utilities
   ========================================================================== */

function showToast(message) {
  dom.toastText.textContent = message;
  dom.toast.classList.add("show");
  
  setTimeout(() => {
    dom.toast.classList.remove("show");
  }, 3000);
}

/* ==========================================================================
   Event Listeners Configuration
   ========================================================================== */

function setupEventListeners() {
  // Hero AutoPlay stop on hover
  dom.heroSlider.addEventListener("mouseenter", stopHeroAutoplay);
  dom.heroSlider.addEventListener("mouseleave", startHeroAutoplay);

  // Slider buttons
  dom.heroPrevBtn.addEventListener("click", () => {
    changeSlide(-1);
    startHeroAutoplay(); // Reset autoplay
  });
  dom.heroNextBtn.addEventListener("click", () => {
    changeSlide(1);
    startHeroAutoplay();
  });

  // Slider Dots click
  dom.heroDots.addEventListener("click", (e) => {
    if (e.target.classList.contains("slider-dot")) {
      const idx = parseInt(e.target.dataset.index);
      goToSlide(idx);
      startHeroAutoplay();
    }
  });

  // Hero section watchlist click delegator
  dom.heroSlider.addEventListener("click", (e) => {
    const watchlistBtn = e.target.closest(".hero-watchlist-btn");
    if (watchlistBtn) {
      const id = parseInt(watchlistBtn.dataset.id);
      toggleWatchlist(id);
    }
  });

  // Catalog item quick watchlist toggle click delegator
  dom.moviesGrid.addEventListener("click", (e) => {
    const addBtn = e.target.closest(".quick-view-add");
    if (addBtn) {
      const id = parseInt(addBtn.dataset.id);
      toggleWatchlist(id);
    }
  });

  // Genre tab filtering
  const tabsContainer = document.getElementById("genre-tabs-container");
  tabsContainer.addEventListener("click", (e) => {
    const tab = e.target.closest(".genre-tab");
    if (tab) {
      document.querySelector(".genre-tab.active").classList.remove("active");
      tab.classList.add("active");
      
      state.activeGenre = tab.dataset.genre;
      renderCatalog();
    }
  });

  // Sort Selection
  dom.sortSelect.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderCatalog();
  });

  // Search input typing
  dom.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    dom.searchClearBtn.style.display = e.target.value ? "block" : "none";
    renderCatalog();
  });

  // Search clear button
  dom.searchClearBtn.addEventListener("click", () => {
    dom.searchInput.value = "";
    state.searchQuery = "";
    dom.searchClearBtn.style.display = "none";
    renderCatalog();
  });

  // Watchlist drawer triggers
  dom.watchlistTrigger.addEventListener("click", (e) => {
    e.preventDefault();
    openWatchlistDrawer();
  });
  dom.watchlistCloseBtn.addEventListener("click", closeWatchlistDrawer);
  dom.watchlistOverlay.addEventListener("click", closeWatchlistDrawer);
  
  // Watchlist drawer remove item delegator
  dom.watchlistItems.addEventListener("click", (e) => {
    const removeBtn = e.target.closest(".watchlist-item-remove");
    if (removeBtn) {
      const id = parseInt(removeBtn.dataset.id);
      toggleWatchlist(id);
    }
  });

  // Modal details watchlist toggle
  dom.movieModal.addEventListener("click", (e) => {
    const toggleBtn = e.target.closest("#modal-watchlist-toggle-btn");
    if (toggleBtn) {
      const id = parseInt(toggleBtn.dataset.id);
      toggleWatchlist(id);
    }
  });

  // Modal close triggers
  dom.modalCloseBtn.addEventListener("click", closeDetailsModal);
  dom.modalBackdropClose.addEventListener("click", closeDetailsModal);
  
  // Close modal on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDetailsModal();
      closeWatchlistDrawer();
    }
  });

  // No Results reset button
  dom.resetFiltersBtn.addEventListener("click", () => {
    dom.searchInput.value = "";
    state.searchQuery = "";
    dom.searchClearBtn.style.display = "none";
    
    document.querySelector(".genre-tab.active").classList.remove("active");
    document.getElementById("btn-genre-all").classList.add("active");
    state.activeGenre = "all";
    
    renderCatalog();
  });
}

// Global scope registration for dynamic HTML calls
window.CineVerse = {
  openDetails: openDetailsModal,
  playMockTrailer: playMockTrailer,
  resetTrailer: resetTrailer
};
