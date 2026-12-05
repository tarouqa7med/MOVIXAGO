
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
                splideModalContainer.classList.add("show");
        }, 501);

        
}

function closeFilmDetails() {
        splideModalContainer.classList.remove("show");
        setTimeout(() => {
                splideModal.classList.remove("show");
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

