
window.addEventListener("DOMContentLoaded", function () {
        setTimeout(() => {
                document.body.classList.remove("no-scrolled");
        }, 2500);
})

async function getData(film_id) {
        let response = await fetch("https://tarouqa7med.github.io/MOVIXAGO/js/dreamworks_movies.json"),
                arr = await response.json();
        return arr[film_id];
}

async function openFilmDetails(film_id) {

        const data = await getData(film_id),
                directors = data.directors,
                voiceCast = data.voiceCast;

        document.body.classList.add("no-scrolled");

        splideModal.classList.add("active");
        setTimeout(() => {
                splideModal.classList.add("show");
        }, 20);
        setTimeout(() => {
                splideModalContainer.classList.add("show");
        }, 501);
        setTimeout(() => {
                splideModalContainer.innerHTML = `
                <i class="fa-solid fa-close text-black bg-white bg-opacity-50 d-flex justify-content-center align-items-center rounded-circle" onclick="closeFilmDetails()"></i>
                <div class="row bigRow">
                        <div class="image col-lg-4 pt-4 pt-lg-0">
                                <div class="item d-flex flex-column m-auto mb-4">
                                        <img class="img-fluid mb-4 rounded-4" src="./assests/images/portrait/${data.image}" alt="">
                                        <img class="img-fluid rounded-4 d-none d-lg-block" src="./assests/images/landscape/${data.image}" alt="">
                                </div>
                        </div>
                        <div class="col-lg-8">
                                <div class="item m-auto">
                                        <div class="head mb-5">
                                                <h6 class="fw-normal">MOVIXA FEATURED FILM</h6>
                                                <h1 class="fw-bolder">${data.title}</h1>
                                                <p>${data.synopsis}</p>
                                        </div>
                                        <div class="row row1">
                                                <div class="col-lg-6 mb-3">
                                                        <div class="item px-4 py-2">
                                                                <div class="d-flex justify-content-start align-items-center gap-2 mb-3 pt-2">
                                                                        <i class="fa-solid fa-calendar-days"></i>
                                                                        <span class="fw-bold">RELEASE DATE</span>
                                                                </div>
                                                                <h6>${data.releaseYear}</h6>
                                                        </div>
                                                </div>
                                                <div class="col-lg-6 mb-3">
                                                        <div class="item px-4 py-2">
                                                                <div class="d-flex justify-content-start align-items-center gap-2 mb-3 pt-2">
                                                                        <i class="fa-solid fa-clock"></i>
                                                                        <span class="fw-bold">RUNTIME</span>
                                                                </div>
                                                                <h6>${data.durationMinutes} minute</h6>
                                                        </div>
                                                </div>
                                                <div class="col-lg-6 mb-3">
                                                        <div class="item px-4 py-2">
                                                                <div class="d-flex justify-content-start align-items-center gap-2 mb-3 pt-2">
                                                                        <i class="fa-solid fa-ticket"></i>
                                                                        <span class="fw-bold">BOX OFFICE</span>
                                                                </div>
                                                                <h6>${data.boxOfficeRevenue}</h6>
                                                        </div>
                                                </div>
                                                <div class="col-lg-6 mb-3">
                                                        <div class="item px-4 py-2">
                                                                <div class="d-flex justify-content-start align-items-center gap-2 mb-3 pt-2">
                                                                        <i class="fa-solid fa-star"></i>
                                                                        <span class="fw-bold">AUDIENCE RATING </span>
                                                                </div>
                                                                <h6>${data.ratingOutOf10}/10</h6>
                                                        </div>
                                                </div>
                                        </div>
                                        <div class="row row2">
                                                <div class="col-12 mb-3">
                                                        <div class="item px-4 py-2">
                                                                <div class="d-flex justify-content-start align-items-center gap-2 mb-3 pt-2">
                                                                        <i class="fa-solid fa-clapperboard"></i>
                                                                        <span class="fw-bold">DIRECTOR</span>
                                                                </div>
                                                                <h6>${directors.join(", ")}</h6>
                                                        </div>
                                                </div>
                                                <div class="col-12 mb-3">
                                                        <div class="item px-4 py-2">
                                                                <div class="d-flex justify-content-start align-items-center gap-2 mb-3 pt-2">
                                                                        <i class="fa-solid fa-microphone-lines"></i>
                                                                        <span class="fw-bold">VOICE CAST</span>
                                                                </div>
                                                                <h6>${voiceCast.join(", ")}</h6>
                                                        </div>
                                                </div>
                                                <div class="col-12 d-block d-lg-none">
                                                        <div class="item border-0">
                                                                <img class="img-fluid rounded-4" src="./assests/images/landscape/${data.image}" alt="">
                                                        </div>
                                                </div>
                                        </div>
                                </div>
                        </div>
                </div>
        `
        }, 2000);
}

function closeFilmDetails() {

        splideModalContainer.innerHTML = "";

        splideModalContainer.classList.remove("show");
        setTimeout(() => {
                splideModal.classList.remove("show");
                document.body.classList.remove("no-scrolled");
        }, 1001);
        setTimeout(() => {
                splideModal.classList.remove("active");
        }, 1501);
}

// Toast.fire({
//         icon: "success",
//         title: "Signed in successfully"
// });
// playCinemaChime('pop');

