function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// POPUP CONTACT
function openPopup(type) {
    document.getElementById(type + '-popup').style.display = 'flex';
}

function closePopup(type) {
    document.getElementById(type + '-popup').style.display = 'none';
}

// LIGHTBOX CERTIFICATE
let currentIndex = 0;

const images = [
    {
        src: "foto.img/Network Fundamental.jpg.jpg",
        caption: "Network Fundamental - Aguna Course"
    },
    {
        src: "foto.img/Linux Fundamental.jpg.jpg",
        caption: "Linux Fundamental - Aguna Course"
    },
    {
        src: "foto.img/Virtual Machine Fundamental.jpg.jpg",
        caption: "Virtual Machine Fundamental - Aguna Course"
    },
    {
        src: "foto.img/Python Fundamental.jpg.jpg",
        caption: "Python Fundamental - Aguna Course"
    },
    {
        src: "foto.img/Simulasi Jaringan dengan PNETLab.jpg.jpg",
        caption: "Simulasi Jaringan dengan PNETLab - Aguna Course"
    },
    {
        src: "foto.img/IDNID.jpg.jpg",
        caption: "IDN Academy Goes to School Network - ID-Networkers"
    }
];

function openLightbox(index) {
    currentIndex = index;
    document.getElementById('lightbox').style.display = 'flex';
    displayImage();
}

function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
}

function changeImage(direction) {
    currentIndex += direction;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    } else if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    displayImage();
}

function displayImage() {
    const imgElement = document.getElementById('lightbox-img');
    const captionElement = document.getElementById('lightbox-caption');

    imgElement.src = images[currentIndex].src;
    captionElement.textContent = images[currentIndex].caption;
}
