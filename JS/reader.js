// ========================================
// RAZEN READER
// ========================================

const urlParams = new URLSearchParams(window.location.search);
const issueId = urlParams.get("id") || "001";

// ========================================
// ISSUE DATABASE
// ========================================

const issueDatabase = {

    "001": {
        title: "Drawn In Smoke",
        pages: 16,
        pdf: "issues/001/issue.pdf"
    }

};

// ========================================
// ELEMENTS
// ========================================

const flipbook = document.getElementById("flipbook");
const pageCounter = document.getElementById("pageCounter");
const downloadBtn = document.getElementById("downloadBtn");
const nextBtn = document.getElementById("nextPage");
const prevBtn = document.getElementById("prevPage");

// ========================================
// ISSUE CHECK
// ========================================

if (!issueDatabase[issueId]) {

    flipbook.innerHTML = `
        <div style="
            color:white;
            text-align:center;
            padding:50px;
            font-size:1.5rem;
        ">
            Issue not found.
        </div>
    `;

} else {

    const issue = issueDatabase[issueId];

    // PDF DOWNLOAD

    downloadBtn.href = issue.pdf;

    // CREATE PAGES

    for (let i = 1; i <= issue.pages; i++) {

        let fileName;

        if (i === 1) {

            fileName = `ISSUE-${issueId}.jpg`;

        } else {

            fileName = `ISSUE-${issueId}${i}.jpg`;

        }

        const page = document.createElement("div");

        page.classList.add("page");

        page.innerHTML = `
            <img
                src="issues/${issueId}/${fileName}"
                alt="${fileName}"
                draggable="false">
        `;

        flipbook.appendChild(page);
    }

    // ========================================
    // A4 PORTRAIT SIZE
    // ========================================

    function getBookSize() {

        if (window.innerWidth > 1600) {

            return {
                width: 900,
                height: 1273
            };

        }

        if (window.innerWidth > 1200) {

            return {
                width: 800,
                height: 1131
            };

        }

        if (window.innerWidth > 768) {

            const width = window.innerWidth * 0.6;

            return {
                width: width,
                height: width * 1.414
            };

        }

        const width = window.innerWidth * 0.85;

        return {
            width: width,
            height: width * 1.414
        };

    }

    const size = getBookSize();

    // ========================================
    // TURN.JS INIT
    // ========================================

    $("#flipbook").turn({

        width: size.width,
        height: size.height,

        display: "single",

        autoCenter: true,

        gradients: true,

        acceleration: true,

        elevation: 50,

        duration: 700

    });

    // ========================================
    // PAGE COUNTER
    // ========================================

    pageCounter.textContent =
        `Page 1 / ${issue.pages}`;

    $("#flipbook").bind("turned", function (event, page) {

        pageCounter.textContent =
            `Page ${page} / ${issue.pages}`;

    });

}

// ========================================
// BUTTONS
// ========================================

nextBtn.addEventListener("click", () => {

    $("#flipbook").turn("next");

});

prevBtn.addEventListener("click", () => {

    $("#flipbook").turn("previous");

});

// ========================================
// KEYBOARD
// ========================================

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowRight") {

        $("#flipbook").turn("next");

    }

    if (e.key === "ArrowLeft") {

        $("#flipbook").turn("previous");

    }

});

// ========================================
// MOBILE SWIPE
// ========================================

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener("touchstart", (e) => {

    touchStartX = e.changedTouches[0].screenX;

});

document.addEventListener("touchend", (e) => {

    touchEndX = e.changedTouches[0].screenX;

    const distance = touchEndX - touchStartX;

    if (distance > 50) {

        $("#flipbook").turn("previous");

    }

    if (distance < -50) {

        $("#flipbook").turn("next");

    }

});

// ========================================
// RESIZE
// ========================================

window.addEventListener("resize", () => {

    if (!$("#flipbook").data().turn) return;

    const size = getBookSize();

    $("#flipbook").turn(
        "size",
        size.width,
        size.height
    );

});