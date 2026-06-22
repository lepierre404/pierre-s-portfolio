// --- Mise en évidence du lien actif dans la navigation ---
document.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("nav a");

    let index = sections.length;

    while (--index && window.scrollY + 100 < sections[index].offsetTop) {}

    navLinks.forEach(link => link.classList.remove("active"));
    navLinks[index].classList.add("active");
});

const canvas = document.getElementById('hologram-bg');
const ctx = canvas.getContext('2d');

// Ajuster la taille du canvas à l'écran
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Configuration des rectangles
const rectangles = [];
const rectCount = 40; // Nombre de rectangles en simultané

class HologramRect {
    constructor() {
        this.reset();
        // Assigner une position de départ aléatoire sur tout l'écran au premier chargement
        this.y = Math.random() * canvas.height;
    }

    reset() {
        this.width = Math.random() * 80 + 20;   // Largeur entre 20px et 100px
        this.height = Math.random() * 40 + 5;   // Hauteur entre 5px et 45px
        this.x = Math.random() * canvas.width;  // Position X aléatoire
        this.y = canvas.height + this.height;   // Part du bas de l'écran
        this.speed = Math.random() * 1.5 + 0.5; // Vitesse de montée
        this.maxOpacity = Math.random() * 0.15 + 0.02; // Très transparent (max 17% d'opacité)
        this.opacity = 0;
        this.fadeSpeed = 0.005; 
    }

    update() {
        this.y -= this.speed; // Déplacement vers le haut

        // Gestion du fondu (fade-in en bas, fade-out vers le haut)
        if (this.y > canvas.height * 0.8) {
            if (this.opacity < this.maxOpacity) this.opacity += this.fadeSpeed;
        } else if (this.y < canvas.height * 0.3) {
            if (this.opacity > 0) this.opacity -= this.fadeSpeed;
        } else {
            this.opacity = this.maxOpacity;
        }

        // Si le rectangle sort de l'écran ou devient invisible, on le réinitialise
        if (this.y + this.height < 0 || (this.y < canvas.height * 0.3 && this.opacity <= 0)) {
            this.reset();
        }
    }

    draw() {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.lineWidth = 1;
        ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity * 1.5})`;

        // Dessine le rectangle plein transparent
        ctx.fillRect(this.x, this.y, this.width, this.height);
        // Dessine les contours pour accentuer l'effet hologramme/matrice
        ctx.strokeRect(this.x, this.y, this.width, this.height);
    }
}

// Initialisation de la liste de rectangles
for (let i = 0; i < rectCount; i++) {
    rectangles.push(new HologramRect());
}

// Boucle d'animation
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Effet de balayage ligne "hologramme" horizontal (optionnel mais stylé)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.005)';
    for (let i = 0; i < canvas.height; i += 4) {
        ctx.fillRect(0, i, canvas.width, 1);
    }

    rectangles.forEach(rect => {
        rect.update();
        rect.draw();
    });

    requestAnimationFrame(animate);
}

// Lancement de l'animation
animate();
