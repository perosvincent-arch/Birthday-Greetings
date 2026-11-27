/* =================================
   BIRTHDAY LETTER CONTENT
   EDIT YOUR MESSAGE HERE!
================================= */

const letterPages = [

    {
        title: "Happy birthday gwapaaaaaa!^3^",
        paragraphs: [
            "First of all, happy birthday to you my cj!",
            "Today is your special day, and I hope you get all the happiness you deserve and may your day be filled with genuine smiles, beautiful memories, and lots of love.",
            "I wish you all the best in life, even tho og dili na ako imong love but still here I am loving you!",
        ],
        signature: ""
    },

    {
        title: "",
        paragraphs: [
            "I know things aren’t the same between us anymore, but I’m still grateful for everything we’ve shared.",
            " I’ll always appreciate the memories and the chance to have someone like you in my life.",
            "And I still love you with all my heart and soul, I hope soon that you'll gave me a achance again.",
            "But today is your special day man so dili sa lamn ta mag ngani2 sa bday message nimo HAHAHAHHAHAAHA",
        ],
        signature: ""
    },

    {
        title: "",
        paragraphs: [
            "As you enter this new chapter, I hope you achieve all your dreams and find happiness in the little things.",
            "Please be gentle with yourself, especially on difficult days nga wala na ko charr."
        ],
        signature: ""
    },

    {
        title: "",
        paragraphs: [
            "Lastly, enjoy your day to the fullest! Even if things have changed, I’ll always wish the best for you.",
            "I’ll always wish the best for you. Take care of yourself always, okay? You deserve all the good things in life. ",
            "Happy birthday again po cj!!. You deserve all the love and beautiful things in this world, I lovee you so muchh gwapaaa!"
        ],
        signature: "With all my love, ♡\nMr. Vin;)"
    }

];


/* =================================
   PAGE NAVIGATION
================================= */

function goToPage(pageNumber) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById("page" + pageNumber)
        .classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =================================
   COUNTDOWN -> CAKE -> BOUQUET
================================= */

let countdownTimer = null;
let cakeTimer = null;
let cakeSwiped = false;
let candleBlown = false;

function startSurprise() {

    clearInterval(countdownTimer);
    clearTimeout(cakeTimer);
    cakeSwiped = false;
    candleBlown = false;

    const celebration = document.getElementById("celebration");
    const countdownArea = document.getElementById("countdownArea");
    const cakePanel = document.getElementById("cakePanel");
    const cakeSwipeArea = document.getElementById("cakeSwipeArea");
    const bouquetPanel = document.getElementById("bouquetPanel");
    const cakeTopper = document.querySelector(".cake-18-topper");
    const cakeActionButton = document.getElementById("cakeActionButton");

    const number = document.getElementById("countdownNumber");
    const text = document.getElementById("celebrationText");
    const debutKicker = document.getElementById("debutKicker");
    const debutHappy = document.getElementById("debutHappy");

    celebration.classList.add("show");

    countdownArea.style.display = "flex";
    countdownArea.classList.remove("debut-reveal");
    debutKicker.hidden = true;
    debutHappy.hidden = true;
    cakePanel.classList.add("hidden");
    bouquetPanel.classList.add("hidden");
    cakeSwipeArea.classList.remove("swipe-left", "swipe-right");
    cakeTopper.classList.remove("candle-blown");
    cakeActionButton.textContent = "Tap here to blow out your candle! 🕯️";
    cakeActionButton.onclick = blowCandle;

    let count = 3;

    number.textContent = count;
    text.textContent = "GET READY!";

    countdownTimer = setInterval(() => {

        count--;

        if (count > 0) {

            number.textContent = count;

            number.style.animation = "none";
            void number.offsetWidth;
            number.style.animation = "countdownPop 0.8s ease";

        } else {

            clearInterval(countdownTimer);

            countdownArea.classList.add("debut-reveal");
            debutKicker.hidden = false;
            debutHappy.hidden = false;
            number.innerHTML = "18<sup>th</sup>";
            text.textContent = "BIRTHDAY";

            launchConfetti();

            // Show the 3-layered 18th birthday cake after celebration
            cakeTimer = setTimeout(() => {

                countdownArea.style.display = "none";
                cakePanel.classList.remove("hidden");

            }, 3500);

        }

    }, 1000);
}


/* =================================
   CAKE SWIPE GESTURE
================================= */

function revealBouquet(direction = "left") {

    if (cakeSwiped || !candleBlown) return;
    cakeSwiped = true;

    const cakePanel = document.getElementById("cakePanel");
    const cakeSwipeArea = document.getElementById("cakeSwipeArea");
    const bouquetPanel = document.getElementById("bouquetPanel");

    cakeSwipeArea.classList.add(
        direction === "right" ? "swipe-right" : "swipe-left"
    );

    setTimeout(() => {
        cakePanel.classList.add("hidden");
        bouquetPanel.classList.remove("hidden");
    }, 420);
}

function blowCandle() {

    if (candleBlown) return;
    candleBlown = true;

    document.querySelector(".cake-18-topper")
        .classList.add("candle-blown");

    const button = document.getElementById("cakeActionButton");
    button.textContent = "Next →";
    button.onclick = () => revealBouquet();
}

function setupCakeSwipe() {

    const swipeArea = document.getElementById("cakeSwipeArea");
    let startX = 0;
    let isDragging = false;

    // Mobile Touch Events
    swipeArea.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
    }, { passive: true });

    swipeArea.addEventListener("touchend", (e) => {
        const endX = e.changedTouches[0].clientX;
        const diffX = endX - startX;

        if (Math.abs(diffX) > 40) {
            revealBouquet(diffX > 0 ? "right" : "left");
        }
    });

    // Desktop Mouse Drag Events
    swipeArea.addEventListener("mousedown", (e) => {
        isDragging = true;
        startX = e.clientX;
    });

    window.addEventListener("mouseup", (e) => {
        if (!isDragging) return;
        isDragging = false;

        const diffX = e.clientX - startX;
        if (Math.abs(diffX) > 40) {
            revealBouquet(diffX > 0 ? "right" : "left");
        }
    });
}


/* =================================
   REALISTIC METALLIC CONFETTI & POPPERS
================================= */

function launchConfetti() {

    const container = document.getElementById("confettiContainer");
    container.innerHTML = "";

    const foilColors = [
        "linear-gradient(135deg, #ffd700, #fff3a1)",
        "linear-gradient(135deg, #ff5e9c, #ffb3d1)",
        "linear-gradient(135deg, #ffffff, #ffe3ee)",
        "linear-gradient(135deg, #f5b041, #fad7a0)",
        "linear-gradient(135deg, #e84393, #fd79a8)",
        "linear-gradient(135deg, #b96cff, #dfbcff)",
        "linear-gradient(135deg, #ff8fab, #ffc6d5)"
    ];

    // Extravagant falling metallic confetti, ribbons, and paper pieces
    for (let i = 0; i < 220; i++) {

        const piece = document.createElement("div");
        piece.className = "confetti-foil";

        const isRibbon = i % 5 === 0;
        const width = isRibbon ? 5 + Math.random() * 4 : 7 + Math.random() * 9;
        const height = isRibbon ? 22 + Math.random() * 28 : 8 + Math.random() * 14;

        piece.style.width = width + "px";
        piece.style.height = height + "px";
        piece.style.background = foilColors[Math.floor(Math.random() * foilColors.length)];
        piece.style.left = Math.random() * 100 + "%";
        piece.style.animationDelay = Math.random() * 1.8 + "s";
        piece.style.animationDuration = (2.8 + Math.random() * 2.4) + "s";
        piece.style.setProperty("--confetti-drift", (Math.random() * 180 - 90) + "px");
        piece.style.setProperty("--confetti-spin", (540 + Math.random() * 900) + "deg");
        piece.style.borderRadius = isRibbon ? "55% 8% 55% 8%" : (Math.random() > 0.7 ? "50%" : "2px");
        piece.style.opacity = (0.82 + Math.random() * 0.18).toString();

        container.appendChild(piece);
    }

    // Debut-style illustrated party poppers bursting from the edges
    const popperPositions = [
        { left: "-2%", top: "5%", flip: false, size: "170px", angle: "-12deg" },
        { left: "84%", top: "3%", flip: true, size: "170px", angle: "12deg" },
        { left: "-4%", top: "42%", flip: false, size: "185px", angle: "-8deg" },
        { left: "82%", top: "40%", flip: true, size: "185px", angle: "8deg" },
        { left: "3%", top: "74%", flip: false, size: "150px", angle: "-18deg" },
        { left: "78%", top: "72%", flip: true, size: "150px", angle: "18deg" },
        { left: "42%", top: "-3%", flip: false, size: "165px", angle: "0deg" }
    ];

    popperPositions.forEach((pos, idx) => {
        const popper = document.createElement("div");
        popper.className = "popper-svg";
        popper.style.left = pos.left;
        popper.style.top = pos.top;
        popper.style.width = pos.size;
        popper.style.height = pos.size;
        popper.style.animationDelay = (idx * 0.12) + "s";
        popper.style.rotate = pos.angle;

        const scaleX = pos.flip ? -1 : 1;

        popper.innerHTML = `
            <svg viewBox="0 0 100 100" style="transform: scaleX(${scaleX}); width: 100%; height: 100%;">
                <defs>
                    <linearGradient id="coneGrad${idx}" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stop-color="#ffb4cf"/>
                        <stop offset="28%" stop-color="#ff6ea6"/>
                        <stop offset="62%" stop-color="#ffd56b"/>
                        <stop offset="100%" stop-color="#b72565"/>
                    </linearGradient>
                    <radialGradient id="sparkGrad${idx}">
                        <stop offset="0%" stop-color="#fff"/>
                        <stop offset="45%" stop-color="#fff3a1"/>
                        <stop offset="100%" stop-color="#ffd700"/>
                    </radialGradient>
                </defs>
                <!-- Metallic cone -->
                <polygon points="12,88 43,34 66,57" fill="url(#coneGrad${idx})" stroke="#a51f57" stroke-width="1.8"/>
                <path d="M23,75 Q38,69 51,58" fill="none" stroke="#fff" stroke-opacity=".72" stroke-width="2"/>
                <ellipse cx="54" cy="45" rx="15" ry="7" transform="rotate(43 54 45)" fill="#93204f" stroke="#ffcfdf" stroke-width="1"/>
                <!-- Layered long curling streamers -->
                <path d="M57,39 C69,22 82,18 92,8" fill="none" stroke="#ffd700" stroke-width="3.2" stroke-linecap="round"/>
                <path d="M60,44 C74,36 82,28 96,34" fill="none" stroke="#ff4f9a" stroke-width="3.2" stroke-linecap="round"/>
                <path d="M51,35 C56,18 50,10 63,4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
                <path d="M63,49 C76,52 88,46 96,58" fill="none" stroke="#d7a6ff" stroke-width="3" stroke-linecap="round"/>
                <path d="M55,40 C63,28 69,20 76,14" fill="none" stroke="#ff9fc1" stroke-width="2" stroke-linecap="round"/>
                <path d="M57,43 C67,46 72,67 86,74" fill="none" stroke="#fff3a1" stroke-width="2.5" stroke-linecap="round"/>
                <!-- Confetti and sparkle shapes -->
                <rect x="81" y="12" width="5" height="10" rx="2" fill="#ff5e9c" transform="rotate(24 81 12)"/>
                <rect x="89" y="28" width="5" height="12" rx="2" fill="#ffd700" transform="rotate(-18 89 28)"/>
                <rect x="72" y="61" width="6" height="11" rx="2" fill="#ffffff" transform="rotate(35 72 61)"/>
                <circle cx="94" cy="48" r="3.5" fill="url(#sparkGrad${idx})"/>
                <circle cx="68" cy="8" r="3" fill="#ff7eb2"/>
                <circle cx="91" cy="76" r="2.8" fill="#d7a6ff"/>
                <path d="M79,20 l3,6 l6,3 l-6,3 l-3,6 l-3,-6 l-6,-3 l6,-3 Z" fill="#fff"/>
                <path d="M47,18 l2,4 l4,2 l-4,2 l-2,4 l-2,-4 l-4,-2 l4,-2 Z" fill="#ffd700"/>
            </svg>
        `;

        container.appendChild(popper);
    });
}


/* =================================
   OPEN CALENDAR AFTER BOUQUET
================================= */

function openCalendar() {

    document.getElementById("celebration")
        .classList.remove("show");

    document.getElementById("confettiContainer")
        .innerHTML = "";

    goToPage(2);
}


/* =================================
   VINTAGE BOOK LETTER
================================= */

let currentLetterPage = 0;

function displayLetterPage() {

    const page = letterPages[currentLetterPage];

    const bookPage = document.getElementById("bookPage");

    // Add page turning animation
    bookPage.classList.remove("turning");

    void bookPage.offsetWidth;

    bookPage.classList.add("turning");

    // Update page content
    const heading = document.getElementById("letterHeading");
    heading.textContent = page.title;
    heading.hidden = !page.title;

    document.getElementById("bookPageNumber").textContent =
        "Page " + (currentLetterPage + 1);

    document.getElementById("letterPageCount").textContent =
        (currentLetterPage + 1) + " / " + letterPages.length;

    // Display paragraphs
    const content = document.getElementById("letterContent");

    content.innerHTML = "";

    page.paragraphs.forEach(paragraph => {

        const p = document.createElement("p");

        p.textContent = paragraph;

        content.appendChild(p);

    });

    // Update signature
    document.getElementById("letterSignature").textContent =
        page.signature;

    // Previous button
    document.getElementById("previousLetter").disabled =
        currentLetterPage === 0;

    // Next button
    document.getElementById("nextLetter").disabled =
        currentLetterPage === letterPages.length - 1;

    // Scroll to top of letter
    bookPage.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}


/* =================================
   TURN BOOK PAGES
================================= */

function changeLetterPage(direction) {

    const newPage = currentLetterPage + direction;

    if (newPage < 0 || newPage >= letterPages.length) {
        return;
    }

    currentLetterPage = newPage;

    displayLetterPage();
}


/* =================================
   INITIALIZE
================================= */

document.addEventListener("DOMContentLoaded", function() {

    displayLetterPage();
    setupCakeSwipe();

});