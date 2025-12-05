const promotions = [
    { titre: "Promo Été", description: "Réduction de 20% sur tous les produits d'été.", image: "images/promo1.png", lien: "#" },
    { titre: "Livraison Gratuite", description: "Livraison pour commandes +50€.", image: "images/promo2.jpg", lien: "#" },
    { titre: "Spécial Noël", description: "Packs cadeaux en réduction.", image: "images/promo3.jpg", lien: "#" }
];





let index = 0;

document.addEventListener("DOMContentLoaded", () => {
    renderNav();
    renderFooter();
    if (document.getElementById("promotions-container")) {
        afficherPromotions();
    }
    if (document.getElementById("avis-container")) {
        afficherAvis();
    }
    if (document.querySelector(".carousel-track") && document.getElementById("thumbnails")) {
        loadCarouselImages();
        setupCarouselControls();
    }
});





function afficherPromotions() {
    const container = document.getElementById("promotions-container");
    promotions.forEach(promo => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="${promo.image}" alt="${promo.titre}">
            <h3>${promo.titre}</h3>
            <p>${promo.description}</p>
            <button onclick="window.location='${promo.lien}'">Voir plus</button>
        `;
        container.appendChild(card);
    });
}

function afficherAvis() {
    const container = document.getElementById("avis-container");
    avis.forEach(a => {
        const li = document.createElement("li");
        li.className = "avis-item";
        li.innerHTML = `<h4>${a.nom} - ${a.note}/5 ⭐</h4><p>${a.commentaire}</p>`;
        container.appendChild(li);
    });
}

function loadCarouselImages() {
    const carouselTrack = document.querySelector(".carousel-track");
    const thumbnails = document.getElementById("thumbnails");
    imagesGalerie.forEach((src, i) => {
        const img = document.createElement("img");
        img.src = src;
        img.className = "carousel-slide";
        img.dataset.index = i;
        img.onclick = () => openLightbox(i);
        carouselTrack.appendChild(img);

        const t = document.createElement("img");
        t.src = src;
        t.dataset.index = i;
        t.onclick = () => goToSlide(i);
        thumbnails.appendChild(t);
    });
    showSlide(0);
}

function showSlide(i) {
    index = i;
    const slides = document.querySelectorAll(".carousel-slide");
    slides.forEach(s => s.classList.remove("active"));
    slides[index].classList.add("active");

    const thumbs = document.querySelectorAll(".thumbnails img");
    thumbs.forEach(t => t.classList.remove("active-thumb"));
    thumbs[index].classList.add("active-thumb");
}

function nextSlide() {
    showSlide((index + 1) % imagesGalerie.length);
}

function prevSlide() {
    showSlide((index - 1 + imagesGalerie.length) % imagesGalerie.length);
}

function goToSlide(i) {
    showSlide(i);
}

function openLightbox(i) {
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = imagesGalerie[i];
    index = i;
}

document.querySelector(".close-lightbox").onclick = () => {
    document.getElementById("lightbox").style.display = "none";
};

document.querySelector(".lightbox-prev").onclick = () => {
    prevSlide();
    document.getElementById("lightbox-img").src = imagesGalerie[index];
};

document.querySelector(".lightbox-next").onclick = () => {
    nextSlide();
    document.getElementById("lightbox-img").src = imagesGalerie[index];
};

document.getElementById("lightbox").onclick = (e) => {
    if (e.target.id === "lightbox") {
        e.target.style.display = "none";
    }
};

function setupCarouselControls() {
    document.querySelector(".prev").onclick = prevSlide;
    document.querySelector(".next").onclick = nextSlide;
    setInterval(nextSlide, 4000);
}