/**
 * GESTURE ENGINE
 * MediaPipe Hands integration + Custom gesture recognition logic
 * Rule-based gesture detection with debouncing
 */

class GestureEngine {
    constructor() {
        this.hands = null;
        this.camera = null;
        this.leftHandLandmarks = null;
        this.rightHandLandmarks = null;
        this.leftGesture = 'NONE';
        this.rightGesture = 'NONE';
        this.previousLeftGesture = 'NONE';
        this.previousRightGesture = 'NONE';
        this.gestureStabilityCounter = { left: 0, right: 0 };
        this.stabilityThreshold = 5;
        this.isInitialized = false;
        
        // Gesture states
        this.currentMode = 'NONE';
        this.gestureHoldTimer = null;
        this.gestureHoldDuration = 1500; // 1.5 seconds to confirm
        this.isHolding = false;
        
        // Callbacks
        this.onGestureDetected = null;
        this.onModeChanged = null;
        
        // Debug/visualization
        this.videoElement = document.getElementById('webcam');
        this.handCanvas = document.getElementById('hand-canvas');
        this.handCtx = this.handCanvas ? this.handCanvas.getContext('2d') : null;
        
        this.init();
    }
    
    async init() {
        try {
            log('INIT', 'Initializing MediaPipe Hands...');
            
            // Initialize MediaPipe Hands
            this.hands = new Hands({
                locateFile: (file) => {
                    return `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240/${file}`;
                }
            });
            
            this.hands.setOptions({
                maxNumHands: 2,
                modelComplexity: 1,
                minDetectionConfidence: 0.7,
                minTrackingConfidence: 0.5
            });
            
            this.hands.onResults(this.onResults.bind(this));
            
            // Setup camera
            this.camera = new Camera(this.videoElement, {
                onFrame: async () => {
                    await this.hands.send({ image: this.videoElement });
                },
                width: 640,
                height: 480
            });
            
            log('SUCCESS', 'MediaPipe Hands initialized');
            this.isInitialized = true;
            
        } catch (error) {
            log('ERROR', `Failed to initialize gesture engine: ${error.message}`);
        }
    }
    
    start() {
        if (this.camera) {
            this.camera.start();
            this.videoElement.classList.add('active');
            this.handCanvas.classList.add('active');
            log('INFO', 'Biometric camera started');
        }
    }
    
    onResults(results) {
        // Clear previous drawings
        if (this.handCtx) {
            this.handCtx.clearRect(0, 0, this.handCanvas.width, this.handCanvas.height);
        }
        
        // Store landmarks for each hand
        this.leftHandLandmarks = null;
        this.rightHandLandmarks = null;
        
        if (results.multiHandLandmarks && results.multiHandedness) {
            for (let i = 0; i < results.multiHandLandmarks.length; i++) {
                const landmarks = results.multiHandLandmarks[i];
                const handedness = results.multiHandedness[i];
                
                // Draw hand skeleton
                this.drawHandSkeleton(landmarks);
                
                // Store landmarks
                if (handedness.label === 'Left') {
                    this.leftHandLandmarks = landmarks;
                } else {
                    this.rightHandLandmarks = landmarks;
                }
            }
        }
        
        // Detect gestures
        this.detectGestures();
        
        // Update UI
        this.updateUI();
    }
    
    drawHandSkeleton(landmarks) {
        if (!this.handCtx) return;
        
        const ctx = this.handCtx;
        const width = this.handCanvas.width;
        const height = this.handCanvas.height;
        
        // Define connections for hand skeleton
        const connections = [
            [0, 1], [1, 2], [2, 3], [3, 4],           // Thumb
            [0, 5], [5, 6], [6, 7], [7, 8],           // Index
            [0, 9], [9, 10], [10, 11], [11, 12],     // Middle
            [0, 13], [13, 14], [14, 15], [15, 16],   // Ring
            [0, 17], [17, 18], [18, 19], [19, 20],   // Pinky
            [5, 9], [9, 13], [13, 17]                // Palm
        ];
        
        // Draw connections
        ctx.strokeStyle = '#00f0ff';
        ctx.lineWidth = 2;
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 10;
        
        connections.forEach(([start, end]) => {
            const startPoint = landmarks[start];
            const endPoint = landmarks[end];
            
            ctx.beginPath();
            ctx.moveTo(startPoint.x * width, startPoint.y * height);
            ctx.lineTo(endPoint.x * width, endPoint.y * height);
            ctx.stroke();
        });
        
        // Draw landmarks
        landmarks.forEach((landmark, index) => {
            ctx.beginPath();
            ctx.arc(landmark.x * width, landmark.y * height, 4, 0, 2 * Math.PI);
            ctx.fillStyle = index === 0 ? '#ff00ff' : '#00f0ff';
            ctx.fill();
        });
    }
    
    detectGestures() {
        // Detect left hand gesture
        const leftGesture = this.detectSingleGesture(this.leftHandLandmarks);
        const rightGesture = this.detectSingleGesture(this.rightHandLandmarks);
        
        // Apply stability check (debouncing)
        if (leftGesture === this.previousLeftGesture) {
            this.gestureStabilityCounter.left++;
        } else {
            this.gestureStabilityCounter.left = 0;
            this.previousLeftGesture = leftGesture;
        }
        
        if (rightGesture === this.previousRightGesture) {
            this.gestureStabilityCounter.right++;
        } else {
            this.gestureStabilityCounter.right = 0;
            this.previousRightGesture = rightGesture;
        }
        
        // Update gestures if stable
        if (this.gestureStabilityCounter.left >= this.stabilityThreshold) {
            if (this.leftGesture !== leftGesture) {
                this.leftGesture = leftGesture;
                if (this.onGestureDetected) {
                    this.onGestureDetected('LEFT', leftGesture);
                }
            }
        }
        
        if (this.gestureStabilityCounter.right >= this.stabilityThreshold) {
            if (this.rightGesture !== rightGesture) {
                this.rightGesture = rightGesture;
                if (this.onGestureDetected) {
                    this.onGestureDetected('RIGHT', rightGesture);
                }
            }
        }
        
        // Determine current mode based on combined gestures
        this.determineMode();
    }
    
    detectSingleGesture(landmarks) {
        if (!landmarks || landmarks.length < 21) return 'NONE';
        
        // Key landmark indices
        // 0: wrist
        // 4: thumb tip, 8: index tip, 12: middle tip, 16: ring tip, 20: pinky tip
        // 3: thumb IP, 6: index PIP, 10: middle PIP, 14: ring PIP, 18: pinky PIP
        
        const wrist = landmarks[0];
        const thumbTip = landmarks[4];
        const indexTip = landmarks[8];
        const middleTip = landmarks[12];
        const ringTip = landmarks[16];
        const pinkyTip = landmarks[20];
        
        const indexPIP = landmarks[6];
        const middlePIP = landmarks[10];
        const ringPIP = landmarks[14];
        const pinkyPIP = landmarks[18];
        
        const thumbIP = landmarks[3];
        
        // Check if fingers are extended
        const isIndexExtended = indexTip.y < indexPIP.y;
        const isMiddleExtended = middleTip.y < middlePIP.y;
        const isRingExtended = ringTip.y < ringPIP.y;
        const isPinkyExtended = pinkyTip.y < pinkyPIP.y;
        
        // Check thumb (horizontal distance from wrist)
        const isThumbExtended = Math.abs(thumbTip.x - wrist.x) > Math.abs(thumbIP.x - wrist.x);
        
        // Count extended fingers
        const extendedFingers = [
            isThumbExtended,
            isIndexExtended,
            isMiddleExtended,
            isRingExtended,
            isPinkyExtended
        ].filter(Boolean).length;
        
        // Gesture Detection Logic
        
        // OPEN PALM: All 5 fingers extended
        if (isThumbExtended && isIndexExtended && isMiddleExtended && 
            isRingExtended && isPinkyExtended) {
            return 'OPEN_PALM';
        }
        
        // FIST: All fingers folded (0 or 1 extended)
        if (extendedFingers <= 1) {
            return 'FIST';
        }
        
        // PINCH: Only index and thumb touching, others folded
        const pinchDistance = Math.sqrt(
            Math.pow(thumbTip.x - indexTip.x, 2) + 
            Math.pow(thumbTip.y - indexTip.y, 2)
        );
        
        if (pinchDistance < 0.05 && !isMiddleExtended && !isRingExtended && !isPinkyExtended) {
            return 'PINCH';
        }
        
        // VICTORY (Peace sign): Index and middle extended, others folded
        if (isIndexExtended && isMiddleExtended && !isRingExtended && !isPinkyExtended) {
            return 'VICTORY';
        }
        
        // THREE FINGERS: Index, middle, ring extended
        if (isIndexExtended && isMiddleExtended && isRingExtended && !isPinkyExtended) {
            return 'THREE_FINGERS';
        }
        
        // FOUR FINGERS: All but thumb extended
        if (isIndexExtended && isMiddleExtended && isRingExtended && isPinkyExtended && !isThumbExtended) {
            return 'FOUR_FINGERS';
        }
        
        // THUMBS UP: Only thumb extended (pointing up)
        if (isThumbExtended && !isIndexExtended && !isMiddleExtended && 
            !isRingExtended && !isPinkyExtended && thumbTip.y < wrist.y) {
            return 'THUMBS_UP';
        }
        
        return 'NONE';
    }
    
    determineMode() {
        const left = this.leftGesture;
        const right = this.rightGesture;
        
        let newMode = 'NONE';
        
        // Two FISTS: System Reset
        if (left === 'FIST' && right === 'FIST') {
            newMode = 'RESET';
        }
        // Two OPEN PALMS: Rotate Scene
        else if (left === 'OPEN_PALM' && right === 'OPEN_PALM') {
            newMode = 'ROTATE';
        }
        // At least one FIST: Grab/Move
        else if (left === 'FIST' || right === 'FIST') {
            newMode = 'GRAB';
        }
        // At least one PINCH: Create Object
        else if (left === 'PINCH' || right === 'PINCH') {
            newMode = 'CREATE';
        }
        // At least one VICTORY: FX Mode
        else if (left === 'VICTORY' || right === 'VICTORY') {
            newMode = 'FX';
        }
        // At least one OPEN PALM: Navigate
        else if (left === 'OPEN_PALM' || right === 'OPEN_PALM') {
            newMode = 'NAVIGATE';
        }
        
        if (newMode !== this.currentMode) {
            this.currentMode = newMode;
            log('INFO', `Mode changed: ${newMode}`);
            
            if (this.onModeChanged) {
                this.onModeChanged(newMode);
            }
        }
    }
    
    getHandPosition(hand) {
        const landmarks = hand === 'LEFT' ? this.leftHandLandmarks : this.rightHandLandmarks;
        if (!landmarks || landmarks.length < 1) return null;
        
        // Use wrist position (landmark 0) as hand position
        const wrist = landmarks[0];
        return {
            x: wrist.x,
            y: wrist.y,
            z: wrist.z
        };
    }
    
    updateUI() {
        // Update left hand status
        const leftStatus = document.getElementById('left-hand-status');
        if (leftStatus) {
            leftStatus.textContent = this.formatGesture(this.leftGesture);
            leftStatus.className = 'hand-status ' + this.getGestureClass(this.leftGesture);
        }
        
        // Update right hand status
        const rightStatus = document.getElementById('right-hand-status');
        if (rightStatus) {
            rightStatus.textContent = this.formatGesture(this.rightGesture);
            rightStatus.className = 'hand-status ' + this.getGestureClass(this.rightGesture);
        }
        
        // Update current mode
        const modeElement = document.getElementById('current-mode');
        if (modeElement) {
            modeElement.textContent = this.currentMode;
        }
        
        // Highlight active instruction
        this.highlightInstructions();
    }
    
    formatGesture(gesture) {
        const mapping = {
            'NONE': '---',
            'OPEN_PALM': 'PALM',
            'FIST': 'FIST',
            'PINCH': 'PINCH',
            'VICTORY': 'VICTORY',
            'THREE_FINGERS': '3-FINGERS',
            'FOUR_FINGERS': '4-FINGERS',
            'THUMBS_UP': 'THUMB'
        };
        return mapping[gesture] || gesture;
    }
    
    getGestureClass(gesture) {
        if (gesture === 'NONE') return '';
        return gesture.toLowerCase();
    }
    
    highlightInstructions() {
        const instructions = document.querySelectorAll('.instruction-row');
        instructions.forEach(inst => inst.classList.remove('active'));
        
        const modeToInstruction = {
            'NAVIGATE': 0,
            'GRAB': 1,
            'CREATE': 2,
            'ROTATE': 3,
            'RESET': 4,
            'FX': 5
        };
        
        if (modeToInstruction[this.currentMode] !== undefined) {
            instructions[modeToInstruction[this.currentMode]].classList.add('active');
        }
    }
}

// Global instance
let gestureEngine = null;

function initGestureEngine() {
    if (!gestureEngine) {
        gestureEngine = new GestureEngine();
    }
    return gestureEngine;
}

function getGestureEngine() {
    return gestureEngine;
}
