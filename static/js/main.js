
import * as THREE from "three";

// ======================================
// KAVIARASAN 3D PORTFOLIO
// THREE.JS NEURAL SPHERE
// ======================================

const canvas = document.getElementById("heroCanvas");

if (canvas) {

    // 1. CREATE SCENE
    const scene = new THREE.Scene();

    // 2. CREATE CAMERA
    const camera = new THREE.PerspectiveCamera(
        45,
        1,
        0.1,
        100
    );

    camera.position.z = 7;

    // 3. CREATE RENDERER
    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    // 4. LIGHTING
    const ambientLight = new THREE.AmbientLight(
        0x8899ff,
        1.5
    );

    scene.add(ambientLight);

    const purpleLight = new THREE.PointLight(
        0x9955ff,
        25,
        15
    );

    purpleLight.position.set(3, 3, 4);
    scene.add(purpleLight);

    const blueLight = new THREE.PointLight(
        0x22bbff,
        20,
        15
    );

    blueLight.position.set(-3, -2, 3);
    scene.add(blueLight);


    // 5. MAIN NEURAL SPHERE
    const neuralGroup = new THREE.Group();

    scene.add(neuralGroup);

    const sphereGeometry = new THREE.IcosahedronGeometry(
        1.45,
        3
    );

    const sphereMaterial = new THREE.MeshStandardMaterial({
        color: 0x4734a8,
        metalness: 0.65,
        roughness: 0.3,
        emissive: 0x21104f,
        emissiveIntensity: 0.8,
        wireframe: true
    });

    const neuralSphere = new THREE.Mesh(
        sphereGeometry,
        sphereMaterial
    );

    neuralGroup.add(neuralSphere);


    // 6. INNER GLOWING CORE
    const coreGeometry = new THREE.SphereGeometry(
        0.85,
        32,
        32
    );

    const coreMaterial = new THREE.MeshBasicMaterial({
        color: 0x392078,
        transparent: true,
        opacity: 0.45
    });

    const core = new THREE.Mesh(
        coreGeometry,
        coreMaterial
    );

    neuralGroup.add(core);


    // 7. PARTICLE FIELD
    const particleCount = 1800;

    const positions = new Float32Array(
        particleCount * 3
    );

    for (let i = 0; i < particleCount; i++) {

        const radius = 2.0 + Math.random() * 1.7;

        const theta = Math.random() * Math.PI * 2;

        const phi = Math.acos(
            2 * Math.random() - 1
        );

        positions[i * 3] =
            radius * Math.sin(phi) * Math.cos(theta);

        positions[i * 3 + 1] =
            radius * Math.sin(phi) * Math.sin(theta);

        positions[i * 3 + 2] =
            radius * Math.cos(phi);
    }

    const particleGeometry = new THREE.BufferGeometry();

    particleGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
        color: 0x8b8cff,
        size: 0.025,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const particles = new THREE.Points(
        particleGeometry,
        particleMaterial
    );

    neuralGroup.add(particles);


    // 8. OUTER ORBIT RINGS
    const ringGeometry = new THREE.TorusGeometry(
        2.15,
        0.008,
        8,
        120
    );

    const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x5599ff,
        transparent: true,
        opacity: 0.5
    });

    const ringOne = new THREE.Mesh(
        ringGeometry,
        ringMaterial
    );

    ringOne.rotation.x = Math.PI / 2.7;

    neuralGroup.add(ringOne);

    const ringTwo = new THREE.Mesh(
        ringGeometry,
        new THREE.MeshBasicMaterial({
            color: 0xa855f7,
            transparent: true,
            opacity: 0.35
        })
    );

    ringTwo.rotation.x = Math.PI / 1.8;
    ringTwo.rotation.y = Math.PI / 3;

    neuralGroup.add(ringTwo);


    // 9. MOUSE INTERACTION
    let mouseX = 0;
    let mouseY = 0;

    let targetX = 0;
    let targetY = 0;

    const heroVisual = canvas.parentElement;

    heroVisual.addEventListener("pointermove", (event) => {

        const rect = heroVisual.getBoundingClientRect();

        mouseX = (
            (event.clientX - rect.left) / rect.width
        ) * 2 - 1;

        mouseY = (
            (event.clientY - rect.top) / rect.height
        ) * 2 - 1;

        targetX = mouseY * 0.35;
        targetY = mouseX * 0.55;
    });

    heroVisual.addEventListener("pointerleave", () => {
        targetX = 0;
        targetY = 0;
    });


    // 10. RESPONSIVE RESIZE
    function resizeScene() {

        const width = Math.max(
            heroVisual.clientWidth,
            1
        );

        const height = Math.max(
            heroVisual.clientHeight,
            1
        );

        camera.aspect = width / height;

        camera.position.z = width < 500 ? 8 : 7;

        camera.updateProjectionMatrix();

        renderer.setSize(width, height, false);
    }

    resizeScene();

    const resizeObserver = new ResizeObserver(resizeScene);

    resizeObserver.observe(heroVisual);


    // 11. ANIMATION LOOP
    const clock = new THREE.Clock();

    let animationFrame;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function animate() {

        animationFrame = requestAnimationFrame(animate);

        const time = clock.getElapsedTime();

        if (!reducedMotion) {

            // Smooth automatic rotation
            neuralGroup.rotation.y += 0.0025;
            neuralGroup.rotation.x += 0.0008;

            // Mouse-controlled movement
            neuralGroup.rotation.x +=
                (targetX - neuralGroup.rotation.x) * 0.025;

            neuralGroup.rotation.y +=
                (targetY - neuralGroup.rotation.y) * 0.025;

            // Orbital motion
            ringOne.rotation.z = time * 0.12;
            ringTwo.rotation.z = -time * 0.1;

            // Breathing effect
            const pulse = 1 + Math.sin(time * 1.5) * 0.025;

            neuralSphere.scale.setScalar(pulse);

            core.scale.setScalar(
                1 + Math.sin(time * 2) * 0.035
            );

            particles.rotation.y = -time * 0.025;
        }

        renderer.render(scene, camera);
    }

    animate();

    // Release GPU resources if the page is unloaded
    window.addEventListener("pagehide", () => {

        cancelAnimationFrame(animationFrame);

        resizeObserver.disconnect();

        sphereGeometry.dispose();
        sphereMaterial.dispose();
        coreGeometry.dispose();
        coreMaterial.dispose();
        particleGeometry.dispose();
        particleMaterial.dispose();
        ringGeometry.dispose();
        ringMaterial.dispose();
        renderer.dispose();

    }, { once: true });

}


// ======================================
// MOBILE NAVIGATION
// ======================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.textContent = "☰";

        });

    });

}


// ======================================
// SCROLL REVEAL ANIMATION
// ======================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observerInstance.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        observer.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


// ======================================
// FOOTER YEAR
// ======================================

const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

console.log("Kaviarasan 3D Portfolio Initialized");


// CONTACT: COPY EMAIL

const copyEmailButton = document.getElementById("copyEmailButton");
const copyEmailStatus = document.getElementById("copyEmailStatus");

if (copyEmailButton) {
    copyEmailButton.addEventListener("click", async () => {
        const email = copyEmailButton.dataset.email;

        try {
            await navigator.clipboard.writeText(email);
            copyEmailStatus.textContent = "Email copied successfully!";
        } catch (error) {
            copyEmailStatus.textContent =
                "Copy unavailable. Please select the email address manually.";
        }
    });
}
