// Three.js 3D Chocolate Ice Cream Animation
let scene, camera, renderer, iceCream, cone, chocolate, sprinkles = [];
let mouseX = 0, mouseY = 0;

function init() {
    const canvas = document.getElementById('canvas3d');
    const container = canvas.parentElement;

    // Scene setup
    scene = new THREE.Scene();

    // Camera
    camera = new THREE.PerspectiveCamera(
        45,
        container.offsetWidth / container.offsetHeight,
        0.1,
        1000
    );
    camera.position.z = 8;
    camera.position.y = 2;

    // Renderer
    renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        antialias: true,
        alpha: true
    });
    renderer.setSize(container.offsetWidth, container.offsetHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    const pointLight1 = new THREE.PointLight(0xff6b9d, 0.5);
    pointLight1.position.set(-5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xffa500, 0.5);
    pointLight2.position.set(5, 5, -5);
    scene.add(pointLight2);

    // Create ice cream cone
    createIceCream();

    // Add sparkles/particles
    createSparkles();

    // Mouse move listener
    document.addEventListener('mousemove', onMouseMove);

    // Window resize listener
    window.addEventListener('resize', onWindowResize);

    // Start animation
    animate();
}

function createIceCream() {
    iceCream = new THREE.Group();

    // Cone
    const coneGeometry = new THREE.ConeGeometry(1.2, 3, 32);
    const coneMaterial = new THREE.MeshStandardMaterial({
        color: 0xd2691e,
        roughness: 0.8,
        metalness: 0.2
    });
    cone = new THREE.Mesh(coneGeometry, coneMaterial);
    cone.position.y = -1.5;
    cone.castShadow = true;
    cone.receiveShadow = true;

    // Add waffle pattern to cone
    const waffleGeometry = new THREE.TorusGeometry(1.2, 0.05, 8, 6);
    const waffleMaterial = new THREE.MeshStandardMaterial({
        color: 0xa0522d,
        roughness: 0.9
    });

    for (let i = 0; i < 8; i++) {
        const waffle = new THREE.Mesh(waffleGeometry, waffleMaterial);
        waffle.rotation.x = Math.PI / 2;
        waffle.position.y = -0.2 - (i * 0.35);
        waffle.scale.set(1 - (i * 0.12), 1 - (i * 0.12), 1);
        cone.add(waffle);
    }

    iceCream.add(cone);

    // Chocolate ice cream scoops
    const chocolateMaterial = new THREE.MeshStandardMaterial({
        color: 0x4a2511,
        roughness: 0.4,
        metalness: 0.3,
        emissive: 0x2a1508,
        emissiveIntensity: 0.1
    });

    // Bottom scoop
    const scoop1Geometry = new THREE.SphereGeometry(1, 32, 32);
    const scoop1 = new THREE.Mesh(scoop1Geometry, chocolateMaterial);
    scoop1.position.y = 0.3;
    scoop1.castShadow = true;
    scoop1.receiveShadow = true;
    iceCream.add(scoop1);

    // Middle scoop
    const scoop2Geometry = new THREE.SphereGeometry(0.9, 32, 32);
    const scoop2 = new THREE.Mesh(scoop2Geometry, chocolateMaterial);
    scoop2.position.y = 1.5;
    scoop2.position.x = 0.2;
    scoop2.castShadow = true;
    scoop2.receiveShadow = true;
    iceCream.add(scoop2);

    // Top scoop
    const scoop3Geometry = new THREE.SphereGeometry(0.8, 32, 32);
    const scoop3 = new THREE.Mesh(scoop3Geometry, chocolateMaterial);
    scoop3.position.y = 2.5;
    scoop3.position.x = -0.1;
    scoop3.castShadow = true;
    scoop3.receiveShadow = true;
    iceCream.add(scoop3);

    // Add chocolate chips
    const chipMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a0a05,
        roughness: 0.9,
        metalness: 0.1
    });

    for (let i = 0; i < 30; i++) {
        const chipGeometry = new THREE.SphereGeometry(0.08, 8, 8);
        const chip = new THREE.Mesh(chipGeometry, chipMaterial);

        const angle = Math.random() * Math.PI * 2;
        const height = Math.random() * 3;
        const radius = 0.7 + Math.random() * 0.3;

        chip.position.x = Math.cos(angle) * radius;
        chip.position.y = height;
        chip.position.z = Math.sin(angle) * radius;

        chip.castShadow = true;
        iceCream.add(chip);
    }

    // Chocolate drip
    const dripGeometry = new THREE.CylinderGeometry(0.1, 0.15, 0.8, 8);
    const dripMaterial = new THREE.MeshStandardMaterial({
        color: 0x3d1f0f,
        roughness: 0.3,
        metalness: 0.4
    });

    for (let i = 0; i < 5; i++) {
        const drip = new THREE.Mesh(dripGeometry, dripMaterial);
        const angle = (i / 5) * Math.PI * 2;
        drip.position.x = Math.cos(angle) * 0.9;
        drip.position.y = -0.2;
        drip.position.z = Math.sin(angle) * 0.9;
        drip.rotation.x = 0.3;
        drip.rotation.z = angle;
        drip.castShadow = true;
        iceCream.add(drip);
    }

    // Cherry on top
    const cherryGeometry = new THREE.SphereGeometry(0.25, 16, 16);
    const cherryMaterial = new THREE.MeshStandardMaterial({
        color: 0xff0000,
        roughness: 0.2,
        metalness: 0.5,
        emissive: 0x880000,
        emissiveIntensity: 0.2
    });
    const cherry = new THREE.Mesh(cherryGeometry, cherryMaterial);
    cherry.position.y = 3.2;
    cherry.castShadow = true;
    iceCream.add(cherry);

    // Cherry stem
    const stemGeometry = new THREE.CylinderGeometry(0.03, 0.03, 0.4, 8);
    const stemMaterial = new THREE.MeshStandardMaterial({
        color: 0x228b22,
        roughness: 0.8
    });
    const stem = new THREE.Mesh(stemGeometry, stemMaterial);
    stem.position.y = 3.5;
    iceCream.add(stem);

    iceCream.rotation.y = 0.3;
    scene.add(iceCream);
}

function createSparkles() {
    const sparkleGeometry = new THREE.BufferGeometry();
    const sparkleCount = 100;
    const positions = new Float32Array(sparkleCount * 3);

    for (let i = 0; i < sparkleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 20;
        positions[i + 1] = (Math.random() - 0.5) * 20;
        positions[i + 2] = (Math.random() - 0.5) * 20;
    }

    sparkleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const sparkleMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.1,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });

    const sparkles = new THREE.Points(sparkleGeometry, sparkleMaterial);
    scene.add(sparkles);

    // Store for animation
    scene.userData.sparkles = sparkles;
}

function onMouseMove(event) {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
}

function onWindowResize() {
    const canvas = document.getElementById('canvas3d');
    const container = canvas.parentElement;

    camera.aspect = container.offsetWidth / container.offsetHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.offsetWidth, container.offsetHeight);
}

function animate() {
    requestAnimationFrame(animate);

    // Rotate ice cream
    if (iceCream) {
        iceCream.rotation.y += 0.005;

        // Gentle floating animation
        iceCream.position.y = Math.sin(Date.now() * 0.001) * 0.2;

        // Mouse interaction - tilt based on mouse position
        iceCream.rotation.x = mouseY * 0.2;
        iceCream.rotation.z = mouseX * 0.1;
    }

    // Animate sparkles
    if (scene.userData.sparkles) {
        scene.userData.sparkles.rotation.y += 0.001;
        scene.userData.sparkles.rotation.x += 0.0005;
    }

    renderer.render(scene, camera);
}

// Smooth scroll for navigation links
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

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.padding = '0.5rem 0';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.padding = '1rem 0';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }

    lastScroll = currentScroll;
});

// Intersection Observer for fade-in animations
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

// Observe flavor cards
document.querySelectorAll('.flavor-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Form submission handler
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
        contactForm.reset();
    });
}

// Button hover effects with sound (optional enhancement)
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-2px)';
    });

    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0)';
    });
});

// Initialize 3D scene when page loads
window.addEventListener('load', init);

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-text');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Random color animation for cherry
setInterval(() => {
    if (iceCream) {
        const cherry = iceCream.children.find(child =>
            child.geometry && child.geometry.type === 'SphereGeometry' &&
            child.position.y > 3
        );
        if (cherry && cherry.material) {
            const pulse = Math.sin(Date.now() * 0.003) * 0.2 + 0.2;
            cherry.material.emissiveIntensity = pulse;
        }
    }
}, 50);
