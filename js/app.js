const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const caption = document.getElementById("caption");
const closeBtn = document.getElementById("closeBtn");
const galleryImages = document.querySelectorAll(".gallery img");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

const filterButtons = document.querySelectorAll(".filter-btn");
const searchBar = document.getElementById("searchBar");

let currentIndex = 0;
let activeCategory = "all";
let searchQuery = "";

// Function to update gallery with filters + search
function updateGallery() {
  galleryImages.forEach(img => {
    const category = img.getAttribute("data-category");
    const altText = img.alt.toLowerCase();
    const matchesCategory = (activeCategory === "all" || category === activeCategory);
    const matchesSearch = altText.includes(searchQuery);

    if (matchesCategory && matchesSearch) {
      img.style.display = "block";
      img.style.opacity = "1";
      img.style.transform = "scale(1)";
    } else {
      img.style.display = "none";
      img.style.opacity = "0";
      img.style.transform = "scale(0.95)";
    }
  });
}

// Category filter
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.getAttribute("data-category");
    updateGallery();
  });
});

// Modal Open
galleryImages.forEach((img, index) => {
  img.addEventListener("click", () => {
    modal.style.display = "block";
    modalImg.src = img.src;
    caption.textContent = img.alt;
    currentIndex = index;
  });
});

// Modal Close
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Navigate Next/Prev
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % galleryImages.length;
  showImage(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
  showImage(currentIndex);
});

function showImage(index) {
  modalImg.src = galleryImages[index].src;
  caption.textContent = galleryImages[index].alt;
}

// Close on outside click
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// Keyboard Navigation
document.addEventListener("keydown", (e) => {
  if (modal.style.display === "block") {
    if (e.key === "ArrowRight") nextBtn.click();
    if (e.key === "ArrowLeft") prevBtn.click();
    if (e.key === "Escape") modal.style.display = "none";
  }
});

// Initialize on load
updateGallery();
