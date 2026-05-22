if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}


const movies = [
    { id: "thebride",       title: "THE BRIDE! (2026)",         desc: "Frankenstein meets his mate in Maggie Gyllenhaal's adaptation",      img: "Images/TB.jpg",  basePric: 799 },
    { id: "projecthailmary",title: "PROJECT HAIL MARY",         desc: "The fate of Earth rests in the hands of spaceman Ryan Gosling",       img: "images/PHM.jpg", basePric: 849 },
    { id: "martysupreme",   title: "MARTY SUPREME",             desc: "Timothée Chalamet portrays a table tennis prodigy",                   img: "Images/MS.jpg",  basePric: 749 },
    { id: "hoppers",        title: "HOPPERS",                   desc: "Scientists discover how to put human consciousness into robotic animals", img: "Images/H.jpg",  basePric: 699 },
    { id: "jurassicpark",   title: "JURASSIC PARK",             desc: "It's not just a walk in the park at our interactive movie party",      img: "Images/JP.jpg",  basePric: 649 },
];


let currentCurrency = "INR"; 
const exrate = 91.94;

function formatPrice(inrValue) {
    if (currentCurrency === "USD") {
        return "$" + (inrValue / exrate).toFixed(2);
    }
    return "₹" + inrValue;
}

function refreshAllPrices() {
    document.querySelectorAll(".pric").forEach(el => {
        const base = parseFloat(el.dataset.pric);
        el.textContent = formatPrice(base);
    });
    updateGcTotal();
    updateSnackTotal();
    updateSeatTotal();
}

{
    const locationbtn = document.getElementById("locationbtn");
    const locationdropdown = document.getElementById("locationdropdown");

    locationbtn.addEventListener("click", () => {
        locationdropdown.classList.toggle("show");
        locationbtn.classList.toggle("active");
    });

    document.addEventListener("click", (e) => {
        if (!locationbtn.contains(e.target) && !locationdropdown.contains(e.target)) {
            locationdropdown.classList.remove("show");
            locationbtn.classList.remove("active");
        }
    });

    document.getElementById("india").onclick = function() {
        locationbtn.textContent = "INDIA ▾";
        locationdropdown.classList.remove("show");
        locationbtn.classList.remove("active");
        currentCurrency = "INR";
        refreshAllPrices();
        localStorage.setItem("currency", "INR");
    };

    document.getElementById("usa").onclick = function() {
        locationbtn.textContent = "USA ▾";
        locationdropdown.classList.remove("show");
        locationbtn.classList.remove("active");
        currentCurrency = "USD";
        refreshAllPrices();
        localStorage.setItem("currency", "USD");
    };


    const savedCurrency = localStorage.getItem("currency");
    if (savedCurrency === "USD") {
        currentCurrency = "USD";
        locationbtn.textContent = "USA ▾";
        refreshAllPrices();
    }
}


{
    const moviebtn = document.getElementById("moviebtn");
    const moviedropdown = document.getElementById("moviedropdown");

    moviebtn.addEventListener("click", () => {
        moviedropdown.classList.toggle("show");
        moviebtn.classList.toggle("active");
    });

    document.addEventListener("click", (e) => {
        if (!moviebtn.contains(e.target) && !moviedropdown.contains(e.target)) {
            moviedropdown.classList.remove("show");
            moviebtn.classList.remove("active");
        }
    });

    document.getElementById("nsbtn").onclick = function() {
        closeMovieModal();
        moviedropdown.classList.remove("show");
        moviebtn.classList.remove("active");
        location.href = "#nowshowing";
    };

    document.getElementById("csbtn").onclick = function() {
        closeMovieModal();
        moviedropdown.classList.remove("show");
        moviebtn.classList.remove("active");
        location.href = "#comingsoon";
    };
}



    const signinbtn = document.getElementById("signin");
    const signinmodalcontainer = document.getElementById("signinmodalcontainer");
    const signinmodal = document.getElementById("signinmodal");
    const sibutton = document.getElementById("sibutton");
    const joinbutton = document.getElementById("joinbutton");
    const signinform = document.getElementById("signinform");
    const joinform = document.getElementById("joinform");


    const siEmail = document.getElementById("si-email");
    const siPass = document.getElementById("si-password");
    const joinEmail = document.getElementById("join-email");
    const joinPass = document.getElementById("join-password");
    const sisubmitbtn = document.getElementById("sisubmitbtn");
    const joinsubmitbtn = document.getElementById("joinsubmitbtn");
    const siRemember = document.getElementById("si-remember");


    const savedEmail = localStorage.getItem("rememberedEmail");
    if (savedEmail && siEmail) {
        siEmail.value = savedEmail;
        sisubmitbtn.disabled = false;
    }

    function isValidEmail(val) {
        return val.includes("@") && val.includes(".");
    }

    function checkSiBtn() {
        const emailOk = isValidEmail(siEmail.value.trim());
        const passOk = siPass.value.length >= 4;
        sisubmitbtn.disabled = !(emailOk && passOk);
    }
    function checkJoinBtn() {
        const emailOk = isValidEmail(joinEmail.value.trim());
        const passOk = joinPass.value.length >= 4;
        joinsubmitbtn.disabled = !(emailOk && passOk);
    }

    siEmail.addEventListener("input", checkSiBtn);
    siPass.addEventListener("input", checkSiBtn);
    joinEmail.addEventListener("input", checkJoinBtn);
    joinPass.addEventListener("input", checkJoinBtn);

    signinbtn.onclick = function() {
        signinmodalcontainer.classList.toggle("show");
        document.body.classList.toggle("noscroll");
    };

    document.addEventListener("click", (e) => {
        if (!signinmodal.contains(e.target) && !signinbtn.contains(e.target)) {
            signinmodalcontainer.classList.remove("show");
            document.body.classList.remove("noscroll");
        }
    });

    joinbutton.onclick = function() {
        joinform.classList.add("show");
        signinform.classList.add("remove");
        sibutton.classList.add("notactive");
        joinbutton.classList.add("active");
        signinmodal.classList.add("join");
    };

    sibutton.onclick = function() {
        joinform.classList.remove("show");
        signinform.classList.remove("remove");
        sibutton.classList.remove("notactive");
        joinbutton.classList.remove("active");
        signinmodal.classList.remove("join");
    };

    sisubmitbtn.addEventListener("click", function(e) {
        e.preventDefault();
        if (siRemember.checked) {
            localStorage.setItem("rememberedEmail", siEmail.value.trim());
        } else {
            localStorage.removeItem("rememberedEmail");
        }
        const user = { email: siEmail.value.trim() };
        sessionStorage.setItem("loggedInUser", JSON.stringify(user));
        signinbtn.textContent = siEmail.value.trim().split("@")[0].toUpperCase();
        signinmodalcontainer.classList.remove("show");
        document.body.classList.remove("noscroll");
    });

    joinsubmitbtn.addEventListener("click", function(e) {
        e.preventDefault();
        const fname = document.getElementById("firstname").value.trim();
        const lname = document.getElementById("lastname").value.trim();
        const user = { email: joinEmail.value.trim(), name: fname + " " + lname };
        localStorage.setItem("registeredUser", JSON.stringify(user));
        if (document.getElementById("join-remember").checked) {
            localStorage.setItem("rememberedEmail", joinEmail.value.trim());
        }
        sessionStorage.setItem("loggedInUser", JSON.stringify(user));
        signinbtn.textContent = (fname || joinEmail.value.trim().split("@")[0]).toUpperCase();
        signinmodalcontainer.classList.remove("show");
        document.body.classList.remove("noscroll");
    });


    const sessionUser = sessionStorage.getItem("loggedInUser");
    if (sessionUser) {
        const u = JSON.parse(sessionUser);
        const displayName = u.name ? u.name.split(" ")[0] : u.email.split("@")[0];
        signinbtn.textContent = displayName.toUpperCase();
    }


{
    const searchicon = document.getElementById("searchicon");
    const searchmodalcontainer = document.getElementById("searchmodalcontainer");
    const searchmodal = document.getElementById("searchmodal");
    const searchinput = document.getElementById("searchinput");
    const searchresults = document.getElementById("searchresults");

    searchicon.onclick = function(e) {
        e.stopPropagation();
        searchmodalcontainer.classList.add("show");
        setTimeout(() => searchinput.focus(), 50);
    };

    document.addEventListener("click", (e) => {
        if (!searchmodal.contains(e.target) && !searchicon.contains(e.target)) {
            searchmodalcontainer.classList.remove("show");
            searchresults.innerHTML = "";
            searchinput.value = "";
        }
    });

    searchinput.addEventListener("input", function() {
        const q = this.value.trim().toLowerCase();
        searchresults.innerHTML = "";

        if (q.length < 1) return;

        const results = movies.filter(m =>
            m.title.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q)
        );

        if (results.length === 0) {
            searchresults.innerHTML = '<p class="search-noresult">No movies found.</p>';
            return;
        }

        results.forEach(movie => {
            const item = document.createElement("div");
            item.className = "search-result-item";
            item.innerHTML = `
                <img src="${movie.img}" alt="${movie.title}">
                <div>
                    <div class="search-result-title">${movie.title}</div>
                    <div class="search-result-desc">${movie.desc}</div>
                </div>
            `;
            item.addEventListener("click", () => {
                searchmodalcontainer.classList.remove("show");
                searchresults.innerHTML = "";
                searchinput.value = "";
                openMovieModal(movie.id);
                location.href = "#nowshowing";
            });
            searchresults.appendChild(item);
        });
    });

    searchinput.addEventListener("keydown", function(e) {
        if (e.key === "Enter") {
            const first = searchresults.querySelector(".search-result-item");
            if (first) first.click();
        }
    });
}


let currentMovieId = null;

function openMovieModal(movieId) {
    currentMovieId = movieId;
    const moviemodal = document.getElementById("moviemodal");
    moviemodal.classList.add("show");
    document.body.classList.add("noscroll");
    document.documentElement.classList.add("noscroll");


    document.querySelectorAll(".moviemodalotherstuff").forEach(el => {
        if (el.dataset.movie === movieId) {
            el.classList.add("show");
        } else {
            el.classList.remove("show");
        }
    });


    clearAllSeats();
    updateSeatTotal();
}

function closeMovieModal() {
    const moviemodal = document.getElementById("moviemodal");
    moviemodal.classList.remove("show");
    document.body.classList.remove("noscroll");
    document.documentElement.classList.remove("noscroll");
    document.querySelectorAll(".moviemodalotherstuff").forEach(el => el.classList.remove("show"));
    clearAllSeats();
    updateSeatTotal();
    currentMovieId = null;
}

function clearAllSeats() {
    document.querySelectorAll(".avseat.sel, .disseat.sel, .avsofa.sel").forEach(el => {
        el.classList.remove("sel");
    });
}

{
    const buybuttons = document.querySelectorAll(".buybutton");
    buybuttons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const movieId = btn.dataset.movie;
            openMovieModal(movieId);
        });
    });

    document.getElementById("moviemodalclose").addEventListener("click", closeMovieModal);
}


const rowPricing = { 1: 0, 2: 0, 3: 50, 4: 100, 5: 150, 6: 200, 7: 400 };

function getSeatPrice(el) {
    const row = parseInt(el.dataset.row) || 1;
    const isSofa = el.dataset.type === "sofa";
    const movie = movies.find(m => m.id === currentMovieId);
    const base = movie ? movie.basePric : 699;
    const rowAdder = rowPricing[row] || 0;
    const sofaAdder = isSofa ? 400 : 0;
    return base + rowAdder + sofaAdder;
}

function updateSeatTotal() {
    const selected = document.querySelectorAll(".avseat.sel, .disseat.sel, .avsofa.sel");
    let total = 0;
    selected.forEach(el => {
        total += getSeatPrice(el);
    });
    const label = document.getElementById("seat-total-label");
    if (selected.length === 0) {
        label.textContent = "";
    } else {
        label.textContent = `${selected.length} seat${selected.length > 1 ? "s" : ""} — ${formatPrice(total)}`;
    }
}

const tooltip = document.getElementById("seattooltip");

function showTooltip(e, text) {
    tooltip.textContent = text;
    tooltip.classList.add("visible");
    moveTooltip(e);
}
function moveTooltip(e) {
    tooltip.style.left = (e.clientX + 12) + "px";
    tooltip.style.top = (e.clientY - 28) + "px";
}
function hideTooltip() {
    tooltip.classList.remove("visible");
}

function doRipple(el) {
    const ripple = document.createElement("div");
    ripple.className = "seat-ripple";
    el.parentElement.appendChild(ripple);
    setTimeout(() => ripple.remove(), 450);
}

function attachSeatEvents(selector) {
    document.querySelectorAll(selector).forEach(seat => {
        seat.addEventListener("click", function() {
            this.classList.toggle("sel");
            doRipple(this);
            updateSeatTotal();
        });
        seat.addEventListener("mouseenter", function(e) {
            const price = getSeatPrice(this);
            const label = this.dataset.type === "sofa" ? "Sofa" : "Standard";
            showTooltip(e, `${label} — ${formatPrice(price)}`);
        });
        seat.addEventListener("mousemove", moveTooltip);
        seat.addEventListener("mouseleave", hideTooltip);
    });
}

attachSeatEvents(".avseat");
attachSeatEvents(".disseat");
attachSeatEvents(".avsofa");


document.getElementById("next").addEventListener("click", function() {
    const selected = document.querySelectorAll(".avseat.sel, .disseat.sel, .avsofa.sel");
    if (selected.length === 0) {
        alert("Please select at least one seat.");
        return;
    }

    const movie = movies.find(m => m.id === currentMovieId) || { title: "Movie", basePric: 699 };

    let seatTotal = 0;
    const seatLines = Array.from(selected).map(el => {
        const price = getSeatPrice(el);
        seatTotal += price;
        const row = el.dataset.row || "?";
        const col = el.dataset.col || "?";
        const type = el.dataset.type === "sofa" ? "Sofa" : "Standard";
        return { label: `Row ${row}, Seat ${col} (${type})`, price };
    });


    const summarydetails = document.getElementById("summarydetails");
    summarydetails.innerHTML = "";


    const movieLine = document.createElement("div");
    movieLine.className = "summary-line";
    movieLine.innerHTML = `<span>${movie.title}</span><span></span>`;
    summarydetails.appendChild(movieLine);


    seatLines.forEach(s => {
        const line = document.createElement("div");
        line.className = "summary-line";
        line.innerHTML = `<span>${s.label}</span><span>${formatPrice(s.price)}</span>`;
        summarydetails.appendChild(line);
    });


    const totalLine = document.createElement("div");
    totalLine.className = "summary-line total";
    totalLine.innerHTML = `<span>TOTAL</span><span>${formatPrice(seatTotal)}</span>`;
    summarydetails.appendChild(totalLine);


    sessionStorage.setItem("lastBooking", JSON.stringify({
        movie: movie.title,
        seats: seatLines.length,
        total: seatTotal
    }));


    const savedCard = localStorage.getItem("savedCardName");
    const savedNum = localStorage.getItem("savedCardNum");
    if (savedCard) document.getElementById("cardname").value = savedCard;
    if (savedNum) document.getElementById("cardnumber").value = savedNum;

    document.getElementById("paymentpage").classList.add("show");
});


document.getElementById("cardnumber").addEventListener("input", function() {
    let val = this.value.replace(/\D/g, "").slice(0, 16);
    this.value = val.replace(/(.{4})/g, "$1 ").trim();
});

document.getElementById("cardexpiry").addEventListener("input", function() {
    let val = this.value.replace(/\D/g, "").slice(0, 4);
    if (val.length > 2) val = val.slice(0, 2) + "/" + val.slice(2);
    this.value = val;
});

document.getElementById("confirmpay").addEventListener("click", function() {
    const num = document.getElementById("cardnumber").value.trim();
    const name = document.getElementById("cardname").value.trim();
    const expiry = document.getElementById("cardexpiry").value.trim();
    const cvv = document.getElementById("cardcvv").value.trim();

    if (num.replace(/\s/g, "").length < 16) { alert("Please enter a valid card number."); return; }
    if (!name) { alert("Please enter the name on the card."); return; }
    if (expiry.length < 5) { alert("Please enter a valid expiry date."); return; }
    if (cvv.length < 3) { alert("Please enter a valid CVV."); return; }


    if (document.getElementById("save-card").checked) {
        localStorage.setItem("savedCardName", name);
        localStorage.setItem("savedCardNum", num);
    }


    document.getElementById("confirmpay").textContent = "PROCESSING...";
    document.getElementById("confirmpay").disabled = true;

    setTimeout(() => {
        document.getElementById("confirmpay").textContent = "CONFIRM PAYMENT";
        document.getElementById("confirmpay").disabled = false;

        const booking = JSON.parse(sessionStorage.getItem("lastBooking") || "{}");
        document.getElementById("paysuccessmsg").textContent =
            `You've booked ${booking.seats || "your"} seat(s) for ${booking.movie || "your movie"}. Enjoy the show!`;

        document.getElementById("paysuccess").classList.add("show");
    }, 1800);
});

document.getElementById("paymentclose").addEventListener("click", function() {
    document.getElementById("paymentpage").classList.remove("show");
});

document.getElementById("paysuccessclose").addEventListener("click", function() {
    document.getElementById("paysuccess").classList.remove("show");
    document.getElementById("paymentpage").classList.remove("show");
    closeMovieModal();
});


const gcPrices = { classic: 2000, premium: 5000, ultra: 10000 };
const gcQtys = { classic: 0, premium: 0, ultra: 0 };

function updateGcTotal() {
    const total = Object.keys(gcQtys).reduce((sum, id) => sum + gcPrices[id] * gcQtys[id], 0);
    document.getElementById("gc-total").textContent = formatPrice(total);
}

document.querySelectorAll(".gc-qty-btn").forEach(btn => {
    btn.addEventListener("click", function() {
        const id = this.dataset.id;
        const action = this.dataset.action;
        if (action === "inc") {
            gcQtys[id]++;
        } else if (action === "dec" && gcQtys[id] > 0) {
            gcQtys[id]--;
        }
        document.getElementById("qty-" + id).textContent = gcQtys[id];
        updateGcTotal();
    });
});

document.getElementById("gc-checkout-btn").addEventListener("click", function() {
    const total = Object.keys(gcQtys).reduce((sum, id) => sum + gcPrices[id] * gcQtys[id], 0);
    if (total === 0) { alert("Please add at least one gift card."); return; }
    alert(`Gift cards ordered! Total: ${formatPrice(total)}`);
});

{
    const gcb = document.getElementById("gcb");
    const gc = document.getElementById("gc");

    gcb.addEventListener("click", (e) => {
        e.stopPropagation();
        gc.classList.toggle("show");
        if (gc.classList.contains("show")) {
            document.body.classList.add("noscroll");
        } else {
            document.body.classList.remove("noscroll");
        }
    });

    document.addEventListener("click", (e) => {
        if (!gcb.contains(e.target) && !gc.contains(e.target)) {
            gc.classList.remove("show");
            document.body.classList.remove("noscroll");
        }
    });
}


const snackPrices = {
    "salted-popcorn": 350,
    "butter-popcorn": 380,
    "caramel-popcorn": 420,
    "soda": 180,
    "water": 80,
    "nachos": 450
};
const snackQtys = {
    "salted-popcorn": 0,
    "butter-popcorn": 0,
    "caramel-popcorn": 0,
    "soda": 0,
    "water": 0,
    "nachos": 0
};

function updateSnackTotal() {
    const total = Object.keys(snackQtys).reduce((sum, id) => sum + snackPrices[id] * snackQtys[id], 0);
    document.getElementById("snack-total").textContent = formatPrice(total);
}

document.querySelectorAll(".snack-qty-btn").forEach(btn => {
    btn.addEventListener("click", function() {
        const id = this.dataset.id;
        const action = this.dataset.action;
        if (action === "inc") {
            snackQtys[id]++;
        } else if (action === "dec" && snackQtys[id] > 0) {
            snackQtys[id]--;
        }
        document.getElementById("qty-" + id).textContent = snackQtys[id];
        updateSnackTotal();
    });
});

document.getElementById("snack-add-btn").addEventListener("click", function() {
    const total = Object.keys(snackQtys).reduce((sum, id) => sum + snackPrices[id] * snackQtys[id], 0);
    if (total === 0) { alert("Please add at least one item."); return; }
    alert(`Snacks added to your order! Total: ${formatPrice(total)}`);
    const me = document.getElementById("me");
    me.classList.remove("show");
    document.body.classList.remove("noscroll");
});

{
    const meb = document.getElementById("meb");
    const me = document.getElementById("me");

    meb.addEventListener("click", (e) => {
        e.stopPropagation();
        me.classList.toggle("show");
        if (me.classList.contains("show")) {
            document.body.classList.add("noscroll");
        } else {
            document.body.classList.remove("noscroll");
        }
    });

    document.addEventListener("click", (e) => {
        if (!meb.contains(e.target) && !me.contains(e.target)) {
            me.classList.remove("show");
            document.body.classList.remove("noscroll");
        }
    });
}
