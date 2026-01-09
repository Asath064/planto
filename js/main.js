/**
 * MAIN ORCHESTRATION
 * Initializes and coordinates all system modules
 * CTO-NEURO // NEURAL INTERFACE v1.0
 */

// System state
const systemState = {
    isInitialized: false,
    isLoading: true,
    gestureEngine: null,
    space3D: null,
    uiHUD: null
};

/**
 * Main initialization function
 */
async function initializeSystem() {
    log('INIT', '=== CTO-NEURO SYSTEM BOOT ===');
    log('INIT', 'Initializing neural interface...');
    
    // Initialize loading screen
    await simulateLoading();
    
    // Initialize UI HUD first
    systemState.uiHUD = initUIHUD();
    
    // Initialize 3D space
    systemState.space3D = initSpace3D();
    
    // Initialize gesture engine
    systemState.gestureEngine = initGestureEngine();
    
    // Setup gesture callbacks
    if (systemState.gestureEngine) {
        systemState.gestureEngine.onGestureDetected = handleGestureDetected;
        systemState.gestureEngine.onModeChanged = handleModeChanged;
    }
    
    // Start gesture camera
    if (systemState.gestureEngine) {
        systemState.gestureEngine.start();
    }
    
    // Start 3D rendering
    if (systemState.space3D) {
        systemState.space3D.animate();
    }
    
    // Update system status
    if (systemState.uiHUD) {
        systemState.uiHUD.updateSystemStatus('ONLINE');
    }
    
    // Hide loading screen
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
        systemState.isLoading = false;
        log('SUCCESS', 'System fully operational');
    }, 500);
    
    systemState.isInitialized = true;
    
    // Start main loop
    mainLoop();
}

/**
 * Simulate loading process
 */
function simulateLoading() {
    return new Promise((resolve) => {
        const loadingProgress = document.getElementById('loading-progress');
        const loadingStatus = document.getElementById('loading-status');
        
        const stages = [
            { progress: 20, status: 'Loading core modules...' },
            { progress: 40, status: 'Initializing 3D space...' },
            { progress: 60, status: 'Calibrating gesture engine...' },
            { progress: 80, status: 'Loading identity data...' },
            { progress: 100, status: 'System ready' }
        ];
        
        let currentStage = 0;
        
        const progressInterval = setInterval(() => {
            if (currentStage < stages.length) {
                const stage = stages[currentStage];
                loadingProgress.style.width = `${stage.progress}%`;
                loadingStatus.textContent = stage.status;
                currentStage++;
            } else {
                clearInterval(progressInterval);
                resolve();
            }
        }, 400);
    });
}

/**
 * Main system loop
 */
function mainLoop() {
    if (!systemState.isInitialized) {
        requestAnimationFrame(mainLoop);
        return;
    }
    
    // Get hand position from gesture engine
    if (systemState.gestureEngine && systemState.space3D) {
        const leftHandPos = systemState.gestureEngine.getHandPosition('LEFT');
        const rightHandPos = systemState.gestureEngine.getHandPosition('RIGHT');
        
        // Use primary hand position (prefer right, fallback to left)
        const handPos = rightHandPos || leftHandPos;
        
        if (handPos) {
            systemState.space3D.updateHandPosition(handPos);
        }
    }
    
    requestAnimationFrame(mainLoop);
}

/**
 * Handle gesture detection
 */
function handleGestureDetected(hand, gesture) {
    log('INFO', `${hand} hand: ${gesture}`);
}

/**
 * Handle mode changes
 */
function handleModeChanged(mode) {
    log('INFO', `System mode: ${mode}`);
    
    // Update 3D space
    if (systemState.space3D) {
        systemState.space3D.setMode(mode);
    }
    
    // Show progress ring for certain actions
    if (mode === 'RESET' && systemState.uiHUD) {
        systemState.uiHUD.showProgressRing(() => {
            log('SUCCESS', 'System reset complete');
        });
    }
    
    if (mode === 'CREATE' && systemState.uiHUD) {
        systemState.uiHUD.showProgressRing(() => {
            log('SUCCESS', 'Object created');
        });
    }
}

/**
 * Global log function
 */
function log(type, message) {
    console.log(`[${type}] ${message}`);
    
    if (systemState.uiHUD) {
        const logType = type.toLowerCase();
        systemState.uiHUD.addLogEntry(message, logType);
    }
}

/**
 * System reset function (can be called externally)
 */
function resetSystem() {
    log('INFO', 'Manual system reset initiated...');
    
    if (systemState.space3D) {
        systemState.space3D.resetScene();
    }
    
    log('SUCCESS', 'System reset complete');
}

/**
 * Initialize system when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    // Small delay to ensure all scripts are loaded
    setTimeout(initializeSystem, 100);
});

/**
 * Handle window visibility change (pause when hidden)
 */
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        log('INFO', 'System paused (window hidden)');
    } else {
        log('INFO', 'System resumed');
    }
});

/**
 * Export system functions for external access
 */
window.CTONeuro = {
    initialize: initializeSystem,
    reset: resetSystem,
    getState: () => systemState,
    log: log
};
