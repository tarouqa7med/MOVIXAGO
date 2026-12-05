
window.addEventListener("DOMContentLoaded", function () {
        setTimeout(() => {
                document.body.classList.remove("no-scrolled")
        }, 2500);
})

function openFilmDetails(film_id) {
        splideModal.classList.add("active");
        setTimeout(() => {
                splideModal.classList.add("show");
        }, 1);
        setTimeout(() => {
                splideModalContainer.classList.add("active");
                setTimeout(() => {
                        splideModalContainer.classList.add("show");
                }, 1);
        }, 100);
}

function closeFilmDetails() {
        splideModalContainer.classList.remove("show");
        setTimeout(() => {
                splideModalContainer.classList.remove("active");
        }, 500);
        setTimeout(() => {
                splideModal.classList.remove("show");
        }, 1000);
        setTimeout(() => {
                splideModal.classList.remove("active");
        }, 1501);
}

// Toast.fire({
//         icon: "success",
//         title: "Signed in successfully"
// });
// playCinemaChime('pop');

