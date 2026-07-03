document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll("section").forEach((sec) => {
    sec.classList.add("fade-in");
    observer.observe(sec);
});

const galleryModal = document.getElementById("galleryModal");
const closeGalleryModal = document.getElementById("closeGalleryModal");
const galleryTitle = document.getElementById("galleryTitle");
const galleryCurrentImage = document.getElementById("galleryCurrentImage");
const galleryDots = document.getElementById("galleryDots");
const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");

const projectGalleries = {
    receitas: {
        title: "Nossas Receitas - Screenshots",
        images: [
            "img/1.png",
            "img/2.png",
            "img/3.png",
            "img/4.png",
            "img/5.png",
            "img/6.png",
            "img/7.png",
            "img/8.png"
        ]
    },
    weather: {
        title: "Weather Forecast - Screenshots",
        images: [
            "img/w1.png",
            "img/w2.png",
            "img/w3.png"
        ]
    },
    mfencing: {
        title: "M Fencing & More - Admin Screenshots",
        images: [
            "img/mf1.png",
            "img/mf2.png",
            "img/mf3.png",
            "img/mf4.png",
            "img/mf5.png"
        ]
    }
};

let currentGallery = [];
let currentIndex = 0;

function renderGalleryImage() {
    if (!currentGallery.length) return;

    galleryCurrentImage.src = currentGallery[currentIndex];
    galleryCurrentImage.alt = `${galleryTitle.textContent} image ${currentIndex + 1}`;

    renderDots();
}

function renderDots() {
    galleryDots.innerHTML = currentGallery.map((_, index) => {
        return `
            <button
                class="gallery-dot ${index === currentIndex ? "active" : ""}"
                type="button"
                aria-label="Go to image ${index + 1}"
                data-index="${index}">
            </button>
        `;
    }).join("");

    document.querySelectorAll(".gallery-dot").forEach((dot) => {
        dot.addEventListener("click", () => {
            currentIndex = Number(dot.dataset.index);
            renderGalleryImage();
        });
    });
}

function openGallery(projectKey) {
    const project = projectGalleries[projectKey];
    if (!project) return;

    currentGallery = project.images;
    currentIndex = 0;
    galleryTitle.textContent = project.title;

    renderGalleryImage();

    galleryModal.classList.remove("hidden");
    galleryModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeGallery() {
    galleryModal.classList.add("hidden");
    galleryModal.setAttribute("aria-hidden", "true");
    galleryCurrentImage.src = "";
    galleryDots.innerHTML = "";
    document.body.style.overflow = "";
}

function showNextImage() {
    if (!currentGallery.length) return;

    currentIndex = (currentIndex + 1) % currentGallery.length;
    renderGalleryImage();
}

function showPrevImage() {
    if (!currentGallery.length) return;

    currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
    renderGalleryImage();
}

document.querySelectorAll(".open-gallery-btn").forEach((button) => {
    button.addEventListener("click", () => {
        openGallery(button.dataset.project);
    });
});

closeGalleryModal.addEventListener("click", closeGallery);
nextSlide.addEventListener("click", showNextImage);
prevSlide.addEventListener("click", showPrevImage);

galleryModal.addEventListener("click", (event) => {
    if (event.target === galleryModal) {
        closeGallery();
    }
});

document.addEventListener("keydown", (event) => {
    if (galleryModal.classList.contains("hidden")) return;

    if (event.key === "Escape") {
        closeGallery();
    }

    if (event.key === "ArrowRight") {
        showNextImage();
    }

    if (event.key === "ArrowLeft") {
        showPrevImage();
    }
});