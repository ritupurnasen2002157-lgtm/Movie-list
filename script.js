
    (function(){
        // ALL MOVIES WITH WORKING POSTER URLs AND VERIFIED TRAILER IDs
        const movies = [
            // ========== HOLLYWOOD (12 movies with posters) ==========
            { 
                title: "Oppenheimer", 
                year: 2023, 
                imdb: 8.5, 
                stars: 4.5, 
                genre: "Hollywood", 
                poster: "https://m.media-amazon.com/images/M/MV5BMDBmYTZjNjUtN2M1MS00MTQ2LTk2ODgtNzc2M2QyZGE5NTVjXkEyXkFqcGdeQXVyNzAwMjU2MTY@._V1_FMjpg_UX1000_.jpg", 
                trailerId: "uYPbbksJxIg" 
            },
            { 
                title: "Barbie", 
                year: 2023, 
                imdb: 7.0, 
                stars: 4.0, 
                genre: "Hollywood", 
                poster: "https://m.media-amazon.com/images/M/MV5BNjU3N2QxNzYtMjk1NC00MTc4LTk1NTQtMmUxNTljM2I0NDA5XkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_FMjpg_UX1000_.jpg", 
                trailerId: "pBk4NYhWNMM" 
            },
            { 
                title: "Dune Part Two", 
                year: 2024, 
                imdb: 8.7, 
                stars: 4.8, 
                genre: "Hollywood", 
                poster: "https://m.media-amazon.com/images/M/MV5BN2QyZGU4ZDctOWMzMy00NTc5LThlOGQtODhmNDI1NmY5YzAwXkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_FMjpg_UX1000_.jpg", 
                trailerId: "Way9Dexny3w" 
            },
            { 
                title: "Poor Things", 
                year: 2023, 
                imdb: 8.0, 
                stars: 4.2, 
                genre: "Hollywood", 
                poster: "https://m.media-amazon.com/images/S/pv-target-images/9fb2eb4085e1ef0217f5120c8262710843916e01b90d90c4fd0c27b542b89f39.jpg", 
                trailerId: "RlbR5N6veqw" 
            },
            { 
                title: "Killers of the Flower Moon", 
                year: 2023, 
                imdb: 8.2, 
                stars: 4.5, 
                genre: "Hollywood", 
                poster: "https://resizing.flixster.com/GGQKtXozu58SHWKH0Cz-5jQ9U38=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzZhOWE1N2ZkLTY4MzgtNDA3Yi05MDEwLWQzN2QwMTFkZDdmNS5qcGc=", 
                trailerId: "EP34Yoxs3FQ" 
            },
            { 
                title: "Mission Impossible 7", 
                year: 2023, 
                imdb: 8.0, 
                stars: 4.4, 
                genre: "Hollywood", 
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/e/ed/Mission-_Impossible_%E2%80%93_Dead_Reckoning_Part_One_poster.jpg/250px-Mission-_Impossible_%E2%80%93_Dead_Reckoning_Part_One_poster.jpg", 
                trailerId: "avz06PDqDbM" 
            },
            { 
                title: "John Wick 4", 
                year: 2023, 
                imdb: 7.8, 
                stars: 4.4, 
                genre: "Hollywood", 
                poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSp9RLoMk8KgYH4332d7wjs_zbYBQUsHbby3g&s",
                trailerId: "qEVUtrk8_B4" 
            },
            { 
                title: "Guardians of Galaxy 3", 
                year: 2023, 
                imdb: 7.9, 
                stars: 4.5, 
                genre: "Hollywood", 
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/7/74/Guardians_of_the_Galaxy_Vol._3_poster.jpg/250px-Guardians_of_the_Galaxy_Vol._3_poster.jpg", 
                trailerId: "u3V5KDHRQvk" 
            },
            { 
                title: "Spider-Verse", 
                year: 2023, 
                imdb: 8.6, 
                stars: 4.9, 
                genre: "Hollywood", 
                poster: "https://m.media-amazon.com/images/M/MV5BNThiZjA3MjItZGY5Ni00ZmJhLWEwN2EtOTBlYTA4Y2E0M2ZmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", 
                trailerId: "shW9i6k8cB0" 
            },
            { 
                title: "The Little Mermaid", 
                year: 2023, 
                imdb: 7.2, 
                stars: 4.0, 
                genre: "Hollywood", 
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f4/The_Little_Mermaid_%282023_film%29.png/250px-The_Little_Mermaid_%282023_film%29.png", 
                trailerId: "https://www.youtube.com/watch?v=kpGo2_d3oYE&list=RDkpGo2_d3oYE&start_radio=1" 
            },
            { 
                title: "Wonka", 
                year: 2023, 
                imdb: 7.1, 
                stars: 4.0, 
                genre: "Hollywood", 
                poster: "https://m.media-amazon.com/images/M/MV5BM2Y1N2ZhNjctYjVhZC00MDg2LWFhNTItMzI3ZjAwZDhjYmFiXkEyXkFqcGc@._V1_.jpg", 
                trailerId: "otNh9bTjXWg" 
            },
            { 
                title: "Napoleon", 
                year: 2023, 
                imdb: 6.5, 
                stars: 3.5, 
                genre: "Hollywood", 
                poster: "https://upload.wikimedia.org/wikipedia/en/2/2e/Napoleon_Film_poster.jpg", 
                trailerId: "OAZWXUkrjPc" 
            },
            
            // ========== BOLLYWOOD (12 movies with posters) ==========
            { 
                title: "Jawan", 
                year: 2023, 
                imdb: 7.2, 
                stars: 4.3, 
                genre: "Bollywood", 
                poster: "https://assets.gadgets360cdn.com/pricee/assets/product/202206/Jawan-poster_1655912386.jpg", 
                trailerId: "MWOlnZSnXJo" 
            },
            { 
                title: "Animal", 
                year: 2023, 
                imdb: 7.5, 
                stars: 4.1, 
                genre: "Bollywood", 
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/9/90/Animal_%282023_film%29_poster.jpg/250px-Animal_%282023_film%29_poster.jpg", 
                trailerId: "" 
            },
            { 
                title: "Rocky rani ki prem kahani", 
                year: 2023, 
                imdb: 7.0, 
                stars: 4.0, 
                genre: "Bollywood", 
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/6/65/Rocky_Aur_Rani_Ki_Prem_Kahani.jpg/250px-Rocky_Aur_Rani_Ki_Prem_Kahani.jpg", 
                trailerId: "" 
            },
            { 
                title: "Fighter", 
                year: 2024, 
                imdb: 6.8, 
                stars: 3.9, 
                genre: "Bollywood", 
                poster: "https://upload.wikimedia.org/wikipedia/en/d/df/Fighter_film_teaser.jpg", 
                trailerId: "" 
            },
            { 
                title: "Pathaan", 
                year: 2023, 
                imdb: 7.0, 
                stars: 4.0, 
                genre: "Bollywood", 
                poster: "https://upload.wikimedia.org/wikipedia/en/c/c3/Pathaan_film_poster.jpg", 
                trailerId: "" 
            },
            { 
                title: "Gadar 2", 
                year: 2023, 
                imdb: 6.9, 
                stars: 3.8, 
                genre: "Bollywood", 
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/6/62/Gadar_2_film_poster.jpg/250px-Gadar_2_film_poster.jpg", 
                trailerId: "" 
            },
            { 
                title: "Brahmastra", 
                year: 2022, 
                imdb: 6.5, 
                stars: 3.8, 
                genre: "Bollywood", 
                poster: "https://upload.wikimedia.org/wikipedia/en/e/ea/Brahmastra_Part_One_Shiva.jpg", 
                trailerId: "" 
            },
            { 
                title: "Kashmir Files", 
                year: 2022, 
                imdb: 8.1, 
                stars: 4.5, 
                genre: "Bollywood", 
                poster: "https://m.media-amazon.com/images/M/MV5BYTUwZTNjY2MtNmRjOC00YmI1LThlNWUtZTFkMDgzNTc5ODAwXkEyXkFqcGc@._V1_.jpg", 
                trailerId: "" 
            },
            { 
                title: "Drishyam 2", 
                year: 2022, 
                imdb: 8.2, 
                stars: 4.6, 
                genre: "Bollywood", 
                poster: "https://resizing.flixster.com/xuDDnS7s-nZAIs-1-EUzZNNZ084=/fit-in/705x460/v2/https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p23271406_v_v9_aa.jpg", 
                trailerId: "" 
            },
            { 
                title: "Bhool Bhulaiyaa 2", 
                year: 2022, 
                imdb: 6.8, 
                stars: 3.9, 
                genre: "Bollywood", 
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/2/23/Bhool_Bhulaiyaa_2_film_poster.jpg/250px-Bhool_Bhulaiyaa_2_film_poster.jpg", 
                trailerId: "" 
            },
            { 
                title: "Satyaprem ki katha", 
                year: 2023, 
                imdb: 6.7, 
                stars: 3.8, 
                genre: "Bollywood", 
                poster: "https://m.media-amazon.com/images/S/pv-target-images/3f658f1927275b086df81aae86b82635fad204a38a49bdd6d4972527b47ceb14.jpg", 
                trailerId: "" 
            },
            { 
                title: "Zara hatke zara bachke", 
                year: 2023, 
                imdb: 6.9, 
                stars: 4.0, 
                genre: "Bollywood", 
                poster: "https://data1.ibtimes.co.in/en/full/786067/zara-hatke-zara-bachke.jpg", 
                trailerId: "" 
            },
            
            // ========== SOUTH INDIAN (12 movies with posters) ==========
            { 
                title: "Salaar", 
                year: 2023, 
                imdb: 7.6, 
                stars: 4.4, 
                genre: "South", 
                poster: "https://upload.wikimedia.org/wikipedia/en/a/a6/Salaar_Part_1_%E2%80%93_Ceasefire.jpg",
                trailerId: "4GPvYMKtrtI" 
            },
            { 
                title: "KGF Chapter 2", 
                year: 2022, 
                imdb: 8.3, 
                stars: 4.7, 
                genre: "South", 
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d0/K.G.F_Chapter_2.jpg/250px-K.G.F_Chapter_2.jpg", 
                trailerId: "JKa05nyUmuQ" 
            },
            { 
                title: "RRR", 
                year: 2022, 
                imdb: 8.8, 
                stars: 4.9, 
                genre: "South", 
                poster: "https://m.media-amazon.com/images/M/MV5BODUwNDNjYzctODUxNy00ZTA2LWIyYTEtMDc5Y2E5ZjBmNTMzXkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_FMjpg_UX1000_.jpg", 
                trailerId:"" 
            },
            { 
                title: "Jailer", 
                year: 2023, 
                imdb: 7.4, 
                stars: 4.2, 
                genre: "South", 
                poster: "https://upload.wikimedia.org/wikipedia/en/c/cb/Jailer_2023_Tamil_film_poster.jpg", 
                trailerId: "" 
            },
            { 
                title: "Pushpa", 
                year: 2022, 
                imdb: 7.6, 
                stars: 4.3, 
                genre: "South", 
                poster: "https://upload.wikimedia.org/wikipedia/en/7/75/Pushpa_-_The_Rise_%282021_film%29.jpg", 
                trailerId: "" 
            },
            { 
                title: "Kantara", 
                year: 2022, 
                imdb: 8.4, 
                stars: 4.7, 
                genre: "South", 
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/8/84/Kantara_poster.jpeg/250px-Kantara_poster.jpeg", 
                trailerId: "" 
            },
            { 
                title: "Vikram", 
                year: 2022, 
                imdb: 8.3, 
                stars: 4.6, 
                genre: "South", 
                poster: "https://m.media-amazon.com/images/M/MV5BNDEyMWQ0ZDktNTY0MC00YWRkLWFlMjQtMDUxMjRlMDhmMmRlXkEyXkFqcGc@._V1_.jpg", 
                trailerId: "" 
            },
            { 
                title: "Ponniyin Selvan", 
                year: 2022, 
                imdb: 7.5, 
                stars: 4.2, 
                genre: "South", 
                poster: "https://m.media-amazon.com/images/S/pv-target-images/48abd05d574de48330378d4bd184e71c84b74ece5ddb1c3240fc7fa5a2878e10.jpg", 
                trailerId: "" 
            },
            { 
                title: "Devara", 
                year: 2024, 
                imdb: 7.8, 
                stars: 4.3, 
                genre: "South", 
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/f/f0/Devara_Part_1.jpg/250px-Devara_Part_1.jpg", 
                trailerId: "" 
            },
            { 
                title: "Dasara", 
                year: 2023, 
                imdb: 7.1, 
                stars: 4.0, 
                genre: "South", 
                poster: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/dasara-et00316318-1679638362.jpg", 
                trailerId: "" 
            },
            { 
                title: "Waltair veerayya", 
                year: 2023, 
                imdb: 6.9, 
                stars: 3.9, 
                genre: "South", 
                poster: "https://m.media-amazon.com/images/M/MV5BNmExZjk3NTAtMWM0ZC00NjM0LWExY2ItZGZjYWY0ZDI2NWM3XkEyXkFqcGc@._V1_.jpg", 
                trailerId: "" 
            },
            { 
                title: "Veera simha reddy", 
                year: 2023, 
                imdb: 6.8, 
                stars: 3.8, 
                genre: "South", 
                poster: "https://m.media-amazon.com/images/M/MV5BYmJjZDJmZjgtZjM3Zi00N2JkLWI0NzAtZWVjMGE2NWNjNDA1XkEyXkFqcGc@._V1_.jpg", 
                trailerId: "" 
            },
            
            // ========== ANIME (12 movies with posters) ==========
            { 
                title: "Suzume", 
                year: 2022, 
                imdb: 7.9, 
                stars: 4.5, 
                genre: "Anime", 
                poster: "https://i0.wp.com/stewarthotston.com/wp-content/uploads/2024/10/images.jpeg?fit=452%2C678&ssl=1", 
                trailerId: "5pTcio2hTSw" 
            },
            { 
                title: "Demon Slayer", 
                year: 2024, 
                imdb: 8.4, 
                stars: 4.8, 
                genre: "Anime", 
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/a/ae/Kimetsu_No_Yaiba_Mugen_Jyo-hen_theatrical_poster.jpg/250px-Kimetsu_No_Yaiba_Mugen_Jyo-hen_theatrical_poster.jpg", 
                trailerId: "" 
            },
            { 
                title: "Jujutsu Kaisen 0", 
                year: 2022, 
                imdb: 7.9, 
                stars: 4.5, 
                genre: "Anime", 
                poster: "https://m.media-amazon.com/images/M/MV5BZmRlYzE5YTAtOTMyOS00MTY3LTg2MmYtMTU5Y2E2ODg5ZjNiXkEyXkFqcGc@._V1_.jpg", 
                trailerId: "" 
            },
            { 
                title: "One Piece Red", 
                year: 2022, 
                imdb: 7.7, 
                stars: 4.3, 
                genre: "Anime", 
                poster: "https://upload.wikimedia.org/wikipedia/en/thumb/4/44/One_Piece_Film_Red_Visual_Poster.jpg/250px-One_Piece_Film_Red_Visual_Poster.jpg", 
                trailerId: "" 
            },
            { 
                title: "Spy x Family", 
                year: 2023, 
                imdb: 7.9, 
                stars: 4.5, 
                genre: "Anime", 
                poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnEE0xzJwWneqO1YmAJsw24gS7-vs99TVYPw&s", 
                trailerId: "" 
            },
            { 
                title: "Slam Dunk", 
                year: 2022, 
                imdb: 8.2, 
                stars: 4.7, 
                genre: "Anime", 
                poster: "https://m.media-amazon.com/images/M/MV5BNjIyYjg4YWUtNTM2OS00YTc3LWE5NTEtZTdmMDdiMzE1OGJjXkEyXkFqcGc@._V1_.jpg", 
                trailerId: "" 
            },
            { 
                title: "Blue Giant", 
                year: 2023, 
                imdb: 7.8, 
                stars: 4.4, 
                genre: "Anime", 
                poster: "https://m.media-amazon.com/images/M/MV5BYzZmMWNiZjYtYzBiMy00ZDRkLWE4MjYtOTYxNmU3YWEyZTBjXkEyXkFqcGc@._V1_.jpg", 
                trailerId: "" 
            },
            { 
                title: "Dragon Ball Super", 
                year: 2022, 
                imdb: 7.6, 
                stars: 4.2, 
                genre: "Anime", 
                poster: "https://m.media-amazon.com/images/M/MV5BYTgyMzA5MjEtNDY3Ny00ZDkyLWJhYzEtYzI2Nzk5Mzc3ZDk1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", 
                trailerId: "" 
            },
            { 
                title: "Belle", 
                year: 2022, 
                imdb: 7.4, 
                stars: 4.1, 
                genre: "Anime", 
                poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDc0LoOy0l7pDZWy4f32MJVUUsSzZSWi9m5g&s", 
                trailerId: "" 
            },
            { 
                title: "The Boy and the Heron", 
                year: 2023, 
                imdb: 7.8, 
                stars: 4.4, 
                genre: "Anime", 
                poster: "https://m.media-amazon.com/images/M/MV5BMzA5Zjg3MTAtM2FhZS00NTNjLTg3NjEtNWQ4MTRhZjhiNzVmXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", 
                trailerId: "" 
            },
            { 
                title: "Detective Conan", 
                year: 2023, 
                imdb: 7.5, 
                stars: 4.2, 
                genre: "Anime", 
                poster: "https://m.media-amazon.com/images/M/MV5BNGNjMjVmODYtMGMzZi00MWUyLTk1ZDQtYzI2ZTk2MmYzYTZiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", 
                trailerId: "" 
            },
            { 
                title: "Haikyuu", 
                year: 2024, 
                imdb: 8.1, 
                stars: 4.6, 
                genre: "Anime", 
                poster: "https://m.media-amazon.com/images/M/MV5BYjYxMWFlYTAtYTk0YS00NTMxLWJjNTQtM2E0NjdhYTRhNzE4XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", 
                trailerId: "" 
            }
        ];

        const grid = document.getElementById('movieGrid');
        const searchInput = document.getElementById('searchInput');
        const genreChips = document.querySelectorAll('.genre-chip');
        const lightbox = document.getElementById('trailerLightbox');
        const ytPlayer = document.getElementById('ytPlayer');
        const closeBtn = document.getElementById('closeLightbox');

        let activeGenre = 'all';
        let searchQuery = '';

        function renderStars(rating) {
            const full = Math.floor(rating);
            const half = rating % 1 >= 0.5 ? 1 : 0;
            let stars = '';
            for (let i = 0; i < full; i++) stars += '★';
            if (half) stars += '½';
            const empty = 5 - full - half;
            for (let i = 0; i < empty; i++) stars += '☆';
            return stars;
        }

        function filterMovies() {
            return movies.filter(movie => {
                const matchesGenre = activeGenre === 'all' || movie.genre === activeGenre;
                if (!matchesGenre) return false;
                if (!searchQuery) return true;
                const q = searchQuery.toLowerCase();
                return movie.title.toLowerCase().includes(q);
            });
        }

        function render() {
            const filtered = filterMovies();
            if (filtered.length === 0) {
                grid.innerHTML = `<div class="no-results">✨ No movies found</div>`;
                return;
            }

            let html = '';
            filtered.forEach(m => {
                const starStr = renderStars(m.stars);
                html += `
                    <div class="movie-card" data-trailerid="${m.trailerId}">
                        <div class="poster">
                            <img src="${m.poster}" alt="${m.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x450/1a1a1a/ffffff?text=${encodeURIComponent(m.title)}'">
                            ${m.trailerId ? '<span class="trailer-badge">trailer</span>' : ''}
                        </div>
                        <div class="card-details">
                            <div class="movie-title">${m.title}</div>
                            <div class="movie-meta">
                                <span class="imdb">⭐ <span>${m.imdb.toFixed(1)}</span></span>
                                <span class="stars">${starStr}</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <span class="year">${m.year}</span>
                                <span class="genre-tag">${m.genre}</span>
                            </div>
                        </div>
                    </div>
                `;
            });
            grid.innerHTML = html;
        }

        // Click handler for trailers
       grid.addEventListener('click', (e) => {
    const card = e.target.closest('.movie-card');
    if (!card) return;

    let trailerId = card.getAttribute("data-trailerid");

    // Clean spaces if any
    trailerId = trailerId ? trailerId.trim() : "";

    if (trailerId.length > 5) {
        ytPlayer.src = "https://www.youtube.com/embed/" + trailerId + "?autoplay=1&rel=0";
        lightbox.classList.add('active');
    } else {
        alert("Trailer not available");
    }
});
        function closeLightbox() {
            lightbox.classList.remove('active');
            ytPlayer.src = '';
        }
        
        closeBtn.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
        });

        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value.trim();
            render();
        });

        genreChips.forEach(chip => {
            chip.addEventListener('click', () => {
                genreChips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                activeGenre = chip.dataset.genre;
                render();
            });
        });

        render();
    })();
