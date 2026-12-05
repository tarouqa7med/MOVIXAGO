
(async function () {

        try {
                let response = await fetch("https://tarouqa7med.github.io/MOVIXAGO/js/dreamworks_movies.json"),
                        filmsArr = await response.json();

                let slidesHTML = "";
                let id = 1;

                for (let film of filmsArr) {
                        slidesHTML += `
                                <li class="splide__slide" data-film-index="${film.id}">
                                        <div class="card rounded-4 overflow-hidden bg-transparent">
                                                <div class="front rounded-4 overflow-hidden">
                                                        <img src="./assests/images/portrait/${film.image}" class="img-fluid w-100 h-100" alt="${film.title}">
                                                </div>
                                                <div class="back rounded-4">
                                                        <img src="./assests/images/portrait/${film.image}" class="img-fluid w-100 h-100" alt="${film.title}">
                                                        <div class="details w-100 fw-bolder d-flex flex-column px-4">
                                                                <span class="filmYear">${film.releaseYear}</span>
                                                                <span class="filmName text-white">${film.title}</span>
                                                                <button class="filmDetailsBtn btn btn-glow overflow-hidden text-white border-0 px-4 py-2 fw-bold" onclick="openFilmDetails(${film.id})">View Details <i class="fa-solid fa-arrow-right"></i></button>
                                                        </div>
                                                </div>
                                        </div>
                                </li>
                        `;
                }

                $(".splide__list").html(slidesHTML);

                new Splide(".splide", {
                        type: "loop",
                        perPage: 1,
                        gap: "1.5rem",
                        autoScroll: {
                                speed: 1,
                        },
                }).mount(window.splide.Extensions);

        } catch (error) {
                console.error("Error: ", error);
        }
})();