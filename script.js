// Three.js 3D Ice Cream Animation
let scene, camera, renderer, iceCream, cone;
let mouseX = 0, mouseY = 0;

function init3D() {
    const canvas = document.getElementById('iceCreamCanvas');
    const container = canvas.parentElement;

    // Scene setup
    scene = new THREE.Scene();

    // Camera setup
    camera = new THREE.PerspectiveCamera(
        75,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );
    camera.position.z = 5;

    // Renderer setup
    renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    const pointLight = new THREE.PointLight(0xff6b9d, 1, 100);
    pointLight.position.set(-5, 5, 5);
    scene.add(pointLight);

    // Create ice cream group
    const iceCreamGroup = new THREE.Group();

    // Create cone
    const coneGeometry = new THREE.ConeGeometry(1, 2.5, 32);
    const coneMaterial = new THREE.MeshStandardMaterial({
        color: 0xd4a574,
        roughness: 0.8,
        metalness: 0.2
    });
    cone = new THREE.Mesh(coneGeometry, coneMaterial);
    cone.position.y = -1.5;

    // Add waffle pattern to cone
    const lineGeometry = new THREE.EdgesGeometry(coneGeometry);
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x8b6f47 });
    const wireframe = new THREE.LineSegments(lineGeometry, lineMaterial);
    cone.add(wireframe);

    iceCreamGroup.add(cone);

    // Create chocolate ice cream scoops
    // Bottom scoop
    const scoop1Geometry = new THREE.SphereGeometry(1, 32, 32);
    const chocolateMaterial = new THREE.MeshStandardMaterial({
        color: 0x3d2817,
        roughness: 0.4,
        metalness: 0.3
    });
    const scoop1 = new THREE.Mesh(scoop1Geometry, chocolateMaterial);
    scoop1.position.y = 0.2;
    scoop1.scale.set(1, 0.95, 1);
    iceCreamGroup.add(scoop1);

    // Middle scoop
    const scoop2 = new THREE.Mesh(scoop1Geometry, chocolateMaterial.clone());
    scoop2.material.color.setHex(0x4a2f1a);
    scoop2.position.y = 1.2;
    scoop2.scale.set(0.9, 0.88, 0.9);
    iceCreamGroup.add(scoop2);

    // Top scoop
    const scoop3 = new THREE.Mesh(scoop1Geometry, chocolateMaterial.clone());
    scoop3.material.color.setHex(0x5c3a21);
    scoop3.position.y = 2;
    scoop3.scale.set(0.75, 0.75, 0.75);
    iceCreamGroup.add(scoop3);

    // Add chocolate chips
    const chipGeometry = new THREE.SphereGeometry(0.08, 16, 16);
    const chipMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a0f0a,
        roughness: 0.2,
        metalness: 0.5
    });

    for (let i = 0; i < 20; i++) {
        const chip = new THREE.Mesh(chipGeometry, chipMaterial);
        const angle = Math.random() * Math.PI * 2;
        const height = Math.random() * 2.5;
        const radius = 0.7 + Math.random() * 0.3;

        chip.position.x = Math.cos(angle) * radius;
        chip.position.y = height;
        chip.position.z = Math.sin(angle) * radius;

        if (height < 0.8) {
            scoop1.add(chip);
        } else if (height < 1.8) {
            scoop2.add(chip.clone());
        } else {
            scoop3.add(chip.clone());
        }
    }

    // Add dripping chocolate effect
    const drips = [];
    for (let i = 0; i < 3; i++) {
        const dripGeometry = new THREE.CylinderGeometry(0.08, 0.05, 0.5, 8);
        const dripMaterial = new THREE.MeshStandardMaterial({
            color: 0x3d2817,
            roughness: 0.3,
            metalness: 0.4
        });
        const drip = new THREE.Mesh(dripGeometry, dripMaterial);
        const angle = (i / 3) * Math.PI * 2;
        drip.position.x = Math.cos(angle) * 0.9;
        drip.position.y = -0.1;
        drip.position.z = Math.sin(angle) * 0.9;
        drips.push(drip);
        iceCreamGroup.add(drip);
    }

    iceCream = iceCreamGroup;
    scene.add(iceCream);

    // Mouse move interaction
    document.addEventListener('mousemove', onMouseMove);

    // Handle window resize
    window.addEventListener('resize', onWindowResize);

    // Start animation
    animate();
}

function onMouseMove(event) {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
}

function onWindowResize() {
    const container = document.getElementById('iceCreamCanvas').parentElement;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
}

function animate() {
    requestAnimationFrame(animate);

    // Smooth rotation
    iceCream.rotation.y += 0.005;

    // Mouse interaction
    iceCream.rotation.x += (mouseY * 0.3 - iceCream.rotation.x) * 0.05;
    iceCream.rotation.y += (mouseX * 0.5 - iceCream.rotation.y) * 0.05;

    // Floating animation
    iceCream.position.y = Math.sin(Date.now() * 0.001) * 0.2;

    renderer.render(scene, camera);
}

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animation
document.addEventListener('DOMContentLoaded', () => {
    // Initialize 3D
    init3D();

    // Add scroll animations
    const animateOnScroll = document.querySelectorAll('.feature-card, .flavor-card, .stat, .contact-item');
    animateOnScroll.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Form submission
    const form = document.querySelector('.contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
        form.reset();
    });

    // Flavor cards hover effect
    const flavorCards = document.querySelectorAll('.flavor-card');
    flavorCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // CTA button effect
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('click', () => {
        document.querySelector('#sabores').scrollIntoView({ behavior: 'smooth' });
    });

    // Parallax effect for hero
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero && scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // Add sparkle effect to ice cream on click
    const canvas = document.getElementById('iceCreamCanvas');
    canvas.addEventListener('click', () => {
        // Add a temporary brightness boost
        if (iceCream) {
            const originalY = iceCream.position.y;
            iceCream.position.y = originalY + 0.3;
            setTimeout(() => {
                iceCream.position.y = originalY;
            }, 300);
        }
    });
});

// Loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});

// Easter egg: double click logo
document.querySelector('.logo').addEventListener('dblclick', () => {
    const colors = ['#ff6b9d', '#c44569', '#3d2817', '#ffeaa7', '#74b9ff'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.documentElement.style.setProperty('--primary-color', randomColor);
});
