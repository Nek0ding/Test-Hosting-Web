const films = [
    { id: 1, title: "Avengers: Endgame (2019)", img: "avengers_endgame_poster_w__quantum_suits_by_maxuelzombie_dd2aksh-fullview.jpg", available: true },
    { id: 2, title: "Parasite", img: "OIP.webp", available: true },
    { id: 3, title: "Inside Out 2", img: "OSK.jpeg", available: false },
    { id: 4, title: "The Amazing Spiderman 2", img: "OIP (1).webp", available: true },
    { id: 5, title: "Avatar 2", img: "OIP (2).webp", available: true },
    { id: 6, title: "A Killer Paradox", img: "OIP (3).webp", available: false },
    { id: 7, title: "Shark Fest: Jaws", img: "MV5BMGYxMTJmYjgtYTIyYS00MDVhLWI0NDYtN2EyNGFhODliYjg3XkEyXkFqcGdeQXVyNDAxOTQxMjk@._V1_FMjpg_UX1000_.jpg", available: false },
    { id: 8, title: "Unbreakable", img: "OIP (4).webp", available: true },
    { id: 9, title: "A House Of Dynamite", img: "OSK (1).jpeg", available: true },
];

const state = {
    user: null,
    selectedFilm: null,
    selectedSeats: [],
    seatsTaken: {},
    showHasilTiket: {},
};

const el = (id) => document.getElementById(id);
const show = (id) => {
    document.querySelectorAll("section").forEach((s) => s.classList.add("hidden"));
    el(id).classList.remove("hidden");
};

document.addEventListener("DOMContentLoaded", () => {
    bindLogin();
    renderFilms();
    bindSeats();
    bindPayment();
    bindPrint();
});

function bindLogin() {
    el("btn-login").onclick = () => {
        const user = el("inp-username").value.trim();
        const pass = el("inp-password").value.trim();
        if (user && pass === "123") {
            state.user = user;
            el("userBadge").textContent = user;
            show("screen-films");
        } else el("login-error").style.display = "block";
    };

    el("btn-guest").onclick = () => {
        state.user = "Guest";
        el("userBadge").textContent = "Guest";
        show("screen-films");
    };
}

function renderFilms() {
    const c = el("filmsContainer");
    c.innerHTML = "";
    films.forEach((f) => {
        const div = document.createElement("div");
        div.className = "film";
        div.innerHTML = `
        <img src="${f.img}">
        <h3>${f.title}</h3>
        <button class="btn" ${!f.available ? "disabled" : ""} onclick="selectFilm(${f.id})">
          ${f.available ? "Pilih Kursi" : "Penuh"}
        </button>
      `;
        c.appendChild(div);
    });
}

function selectFilm(id) {
    const film = films.find((x) => x.id === id);
    state.selectedFilm = film;
    state.selectedSeats = [];
    show("screen-seats");
    renderSeats();
}

function renderSeats() {
    const grid = el("seatsGrid");
    grid.innerHTML = "";
    for (let i = 1; i <= 40; i++) {
        const seat = document.createElement("div");
        seat.className = "seat";
        seat.textContent = i;
        seat.onclick = () => {
            seat.classList.toggle("selected");
            const idx = state.selectedSeats.indexOf(i);
            if (idx >= 0) state.selectedSeats.splice(idx, 1);
            else state.selectedSeats.push(i);

            // TAMBAHAN UNTUK MENAMPILKAN KURSI YANG TERPILIH
            if (state.selectedSeats.length === 0) {
                el("selectedSeats").textContent = "-";
            } else {
                el("selectedSeats").textContent = state.selectedSeats.sort((a, b) => a - b).join(", ");
            }
            // TAMBAHAN UNTUK MENAMPILKAN KURSI YANG TERPILIH
        };
        grid.appendChild(seat);
    }

    // TAMBAHAN UNTUK MENAMPILKAN KURSI YANG TERPILIH
    if (state.selectedSeats.length === 0) {
        el("selectedSeats").textContent = "-";
    } else {
        el("selectedSeats").textContent = state.selectedSeats.sort((a, b) => a - b).join(", ");
    }
    // TAMBAHAN UNTUK MENAMPILKAN KURSI YANG TERPILIH
}

function bindSeats() {
    el("toPayment").onclick = () => {
        if (state.selectedSeats.length === 0) {
            el("seat-error").textContent = "Pilih minimal 1 kursi!";
            el("seat-error").style.display = "block";
            return;
        }
        el("seat-error").style.display = "none";
        el("pay-film").textContent = state.selectedFilm.title;
        el("pay-seats").textContent = state.selectedSeats.join(", ");
        el("pay-total").textContent = "Rp" + (state.selectedSeats.length * 50000).toLocaleString();
        show("screen-payment");
    };
}

function bindPayment() {
    el("doPay").onclick = () => {
        el("pay-status").textContent = "Memproses pembayaran...";
        setTimeout(() => {
            el("pay-status").textContent = "Pembayaran berhasil!";
            el("ticketMovieTitle").textContent = state.selectedFilm.title;
            el("ticketUser").textContent = state.user;
            el("ticketSeats").textContent = state.selectedSeats.join(", ");
            el("ticketPrice").textContent = "Rp" + (state.selectedSeats.length * 50000).toLocaleString();
            el("ticketTime").textContent = new Date().toLocaleString();
            show("screen-ticket");

        }, 1000);
    };
    el("orderAgain").onclick = () => {
        show("screen-films");
    };

}

//------------------------------------------TAMBAHAN UNTUK PRINT TIKET-----------------------------------------------
function bindPrint() {
    el("printTicket").onclick = () => {
        const film = state.selectedFilm;
        const seats = state.selectedSeats;
        const basePrice = 50000;
        const paymentMethod = el("pay-method").value;
        const totalTickets = seats.length;
        const price = totalTickets * basePrice;
        const total = price;
        el("ticket-poster").src = film.img;
        el("ticket-title").textContent = film.title;
        el("ticket-count").textContent = `${totalTickets} Tiket`;
        el("ticket-seats").textContent = seats.sort((a, b) => a - b).join(", ");
        el("ticket-price").textContent = "Rp. " + basePrice.toLocaleString(); 
        el("ticket-count-2").textContent = totalTickets;
        el("ticket-payment-method").textContent = paymentMethod;
        el("ticket-total").textContent = "Rp" + total.toLocaleString();
        show("screen-print-ticket");
    };
    el("orderLagi").onclick = () => {
        show("screen-films");
    };
}
//------------------------------------------TAMBAHAN UNTUK PRINT TIKET-----------------------------------------------