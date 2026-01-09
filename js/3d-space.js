/**
 * 3D INTERACTION SPACE
 * Three.js scene setup with neon aesthetics
 * Handles 3D objects, camera, and scene management
 */

class Space3D {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.objects = [];
        this.gridHelper = null;
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        
        // Camera controls
        this.cameraAngle = 0;
        this.cameraDistance = 15;
        this.cameraHeight = 8;
        this.targetCameraAngle = 0;
        this.targetCameraDistance = 15;
        this.targetCameraHeight = 8;
        
        // Interaction state
        this.selectedObject = null;
        this.isRotating = false;
        this.rotationSpeed = 0;
        
        // Effects
        this.particles = [];
        this.fxMode = false;
        
        // Performance
        this.clock = new THREE.Clock();
        this.fps = 0;
        this.frameCount = 0;
        this.lastFpsUpdate = 0;
        
        this.init();
    }
    
    init() {
        log('INIT', 'Initializing 3D space...');
        
        // Create scene
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x0a0a1a);
        this.scene.fog = new THREE.Fog(0x0a0a1a, 20, 50);
        
        // Create camera
        this.camera = new THREE.PerspectiveCamera(
            60,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.updateCameraPosition();
        
        // Create renderer
        const canvas = document.getElementById('three-canvas');
        this.renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            antialias: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        
        // Add lighting
        this.addLighting();
        
        // Add neon grid
        this.createNeonGrid();
        
        // Create initial modular objects
        this.createInitialObjects();
        
        // Add ambient particles
        this.createParticles();
        
        // Handle resize
        window.addEventListener('resize', this.onWindowResize.bind(this));
        
        log('SUCCESS', '3D space initialized');
    }
    
    addLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
        this.scene.add(ambientLight);
        
        // Main directional light (cyan)
        const mainLight = new THREE.DirectionalLight(0x00f0ff, 1);
        mainLight.position.set(10, 20, 10);
        this.scene.add(mainLight);
        
        // Secondary light (magenta)
        const secondaryLight = new THREE.DirectionalLight(0xff00ff, 0.5);
        secondaryLight.position.set(-10, 10, -10);
        this.scene.add(secondaryLight);
        
        // Point lights for neon glow effects
        const pointLight1 = new THREE.PointLight(0x00f0ff, 1, 30);
        pointLight1.position.set(0, 10, 0);
        this.scene.add(pointLight1);
        
        const pointLight2 = new THREE.PointLight(0xff00ff, 0.5, 20);
        pointLight2.position.set(5, 5, 5);
        this.scene.add(pointLight2);
    }
    
    createNeonGrid() {
        // Create grid helper with neon color
        this.gridHelper = new THREE.GridHelper(40, 40, 0x00f0ff, 0x004444);
        this.gridHelper.position.y = -2;
        this.scene.add(this.gridHelper);
        
        // Add glowing lines to grid
        const gridMaterial = new THREE.LineBasicMaterial({
            color: 0x00f0ff,
            transparent: true,
            opacity: 0.3
        });
        
        // Create additional grid plane
        const gridGeometry = new THREE.PlaneGeometry(40, 40, 20, 20);
        const gridLines = new THREE.LineSegments(
            new THREE.WireframeGeometry(gridGeometry),
            gridMaterial
        );
        gridLines.rotation.x = -Math.PI / 2;
        gridLines.position.y = -1.9;
        this.scene.add(gridLines);
    }
    
    createInitialObjects() {
        // Create modular floating objects representing skills/projects
        const objectConfigs = [
            { type: 'cube', color: 0x00f0ff, position: [-4, 0, 0], scale: 1.5 },
            { type: 'sphere', color: 0xff00ff, position: [-2, 2, -2], scale: 1.2 },
            { type: 'octahedron', color: 0x00ff00, position: [0, 0, -3], scale: 1.3 },
            { type: 'icosahedron', color: 0xffff00, position: [2, 1, -2], scale: 1.1 },
            { type: 'torus', color: 0xff6600, position: [4, 0, 0], scale: 1.4 }
        ];
        
        objectConfigs.forEach((config, index) => {
            const obj = this.createObject(config.type, config.color, config.position, config.scale);
            obj.userData = {
                id: index,
                type: config.type,
                originalPosition: new THREE.Vector3(...config.position),
                floatOffset: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.02
            };
            this.objects.push(obj);
            this.scene.add(obj);
        });
    }
    
    createObject(type, color, position = [0, 0, 0], scale = 1) {
        let geometry;
        
        switch (type) {
            case 'cube':
                geometry = new THREE.BoxGeometry(1, 1, 1);
                break;
            case 'sphere':
                geometry = new THREE.SphereGeometry(0.6, 32, 32);
                break;
            case 'octahedron':
                geometry = new THREE.OctahedronGeometry(0.6);
                break;
            case 'icosahedron':
                geometry = new THREE.IcosahedronGeometry(0.6);
                break;
            case 'torus':
                geometry = new THREE.TorusGeometry(0.5, 0.2, 16, 100);
                break;
            default:
                geometry = new THREE.BoxGeometry(1, 1, 1);
        }
        
        // Create material with neon glow effect
        const material = new THREE.MeshPhongMaterial({
            color: color,
            emissive: color,
            emissiveIntensity: 0.3,
            shininess: 100,
            transparent: true,
            opacity: 0.9
        });
        
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(...position);
        mesh.scale.set(scale, scale, scale);
        
        // Add wireframe overlay
        const wireframeMaterial = new THREE.MeshBasicMaterial({
            color: color,
            wireframe: true,
            transparent: true,
            opacity: 0.3
        });
        const wireframe = new THREE.Mesh(geometry, wireframeMaterial);
        mesh.add(wireframe);
        
        return mesh;
    }
    
    createParticles() {
        const particleCount = 200;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        
        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 40;
            positions[i + 1] = Math.random() * 20;
            positions[i + 2] = (Math.random() - 0.5) * 40;
        }
        
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        
        const material = new THREE.PointsMaterial({
            color: 0x00f0ff,
            size: 0.1,
            transparent: true,
            opacity: 0.6
        });
        
        const particles = new THREE.Points(geometry, material);
        this.particles.push(particles);
        this.scene.add(particles);
    }
    
    updateCameraPosition() {
        const x = Math.sin(this.cameraAngle) * this.cameraDistance;
        const z = Math.cos(this.cameraAngle) * this.cameraDistance;
        this.camera.position.set(x, this.cameraHeight, z);
        this.camera.lookAt(0, 0, 0);
    }
    
    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    animate() {
        requestAnimationFrame(this.animate.bind(this));
        
        const delta = this.clock.getDelta();
        const time = this.clock.getElapsedTime();
        
        // Update FPS
        this.frameCount++;
        if (time - this.lastFpsUpdate >= 1) {
            this.fps = this.frameCount;
            this.frameCount = 0;
            this.lastFpsUpdate = time;
            updateFPS(this.fps);
        }
        
        // Smooth camera movement
        this.cameraAngle += (this.targetCameraAngle - this.cameraAngle) * 0.05;
        this.cameraDistance += (this.targetCameraDistance - this.cameraDistance) * 0.05;
        this.cameraHeight += (this.targetCameraHeight - this.cameraHeight) * 0.05;
        this.updateCameraPosition();
        
        // Animate objects
        this.objects.forEach(obj => {
            // Floating animation
            obj.position.y = obj.userData.originalPosition.y + 
                            Math.sin(time * 2 + obj.userData.floatOffset) * 0.3;
            
            // Rotation
            if (!this.selectedObject || this.selectedObject !== obj) {
                obj.rotation.x += obj.userData.rotationSpeed;
                obj.rotation.y += obj.userData.rotationSpeed * 1.5;
            }
            
            // FX mode: glow intensity pulse
            if (this.fxMode) {
                obj.material.emissiveIntensity = 0.5 + Math.sin(time * 5) * 0.3;
            } else {
                obj.material.emissiveIntensity = 0.3;
            }
        });
        
        // Animate grid
        if (this.gridHelper) {
            this.gridHelper.position.z = (time * 0.5) % 2;
        }
        
        // Animate particles
        this.particles.forEach(p => {
            p.rotation.y += 0.001;
        });
        
        // Render
        this.renderer.render(this.scene, this.camera);
    }
    
    // Gesture-based interactions
    
    setMode(mode) {
        switch (mode) {
            case 'ROTATE':
                this.isRotating = true;
                this.rotationSpeed = 0.02;
                break;
            case 'RESET':
                this.resetScene();
                break;
            case 'NAVIGATE':
                this.isRotating = false;
                this.targetCameraDistance = 15;
                this.targetCameraHeight = 8;
                break;
            case 'GRAB':
                this.targetCameraDistance = 10;
                this.targetCameraHeight = 5;
                break;
            case 'CREATE':
                this.createObjectAtRandomPosition();
                break;
            case 'FX':
                this.fxMode = true;
                break;
            default:
                this.isRotating = false;
                this.fxMode = false;
        }
    }
    
    updateHandPosition(handPosition) {
        if (!handPosition) return;
        
        // Map hand position to camera controls
        // handPosition.x: 0 to 1 (left to right)
        // handPosition.y: 0 to 1 (top to bottom)
        
        if (this.isRotating) {
            this.targetCameraAngle = handPosition.x * Math.PI * 2;
        }
        
        // Adjust camera height based on hand Y
        this.targetCameraHeight = 2 + (1 - handPosition.y) * 10;
        
        // Adjust distance based on hand Z
        if (handPosition.z) {
            this.targetCameraDistance = 8 + handPosition.z * 10;
        }
    }
    
    resetScene() {
        log('INFO', 'Resetting scene...');
        
        // Reset objects to original positions
        this.objects.forEach(obj => {
            obj.position.copy(obj.userData.originalPosition);
            obj.rotation.set(0, 0, 0);
            obj.material.emissiveIntensity = 0.3;
        });
        
        // Reset camera
        this.targetCameraAngle = 0;
        this.targetCameraDistance = 15;
        this.targetCameraHeight = 8;
        
        this.selectedObject = null;
        this.fxMode = false;
    }
    
    createObjectAtRandomPosition() {
        const types = ['cube', 'sphere', 'octahedron', 'icosahedron', 'torus'];
        const colors = [0x00f0ff, 0xff00ff, 0x00ff00, 0xffff00, 0xff6600];
        
        const type = types[Math.floor(Math.random() * types.length)];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        const position = [
            (Math.random() - 0.5) * 10,
            Math.random() * 4,
            (Math.random() - 0.5) * 10
        ];
        
        const obj = this.createObject(type, color, position, 0.8 + Math.random() * 0.4);
        obj.userData = {
            id: this.objects.length,
            type: type,
            originalPosition: new THREE.Vector3(...position),
            floatOffset: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.02,
            isDynamic: true
        };
        
        this.objects.push(obj);
        this.scene.add(obj);
        
        log('SUCCESS', `Created ${type} object`);
    }
    
    removeObject(obj) {
        const index = this.objects.indexOf(obj);
        if (index > -1) {
            this.objects.splice(index, 1);
            this.scene.remove(obj);
            log('INFO', 'Removed object');
        }
    }
    
    explodeObjects() {
        log('INFO', 'Expoding objects...');
        
        this.objects.forEach(obj => {
            const direction = new THREE.Vector3()
                .subVectors(obj.position, new THREE.Vector3(0, 0, 0))
                .normalize();
            
            // Animate explosion
            const animateExplosion = () => {
                obj.position.add(direction.clone().multiplyScalar(0.1));
                obj.material.opacity -= 0.02;
                
                if (obj.material.opacity > 0) {
                    requestAnimationFrame(animateExplosion);
                } else {
                    this.removeObject(obj);
                }
            };
            
            animateExplosion();
        });
    }
}

// Global instance
let space3D = null;

function initSpace3D() {
    if (!space3D) {
        space3D = new Space3D();
    }
    return space3D;
}

function getSpace3D() {
    return space3D;
}
