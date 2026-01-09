/**
 * UI / HUD SYSTEM
 * Manages all interface elements, status displays, and visual feedback
 */

class UIHUD {
    constructor() {
        this.logContainer = document.getElementById('system-log');
        this.systemStatus = document.getElementById('system-status');
        this.bioStatus = document.getElementById('bio-status');
        this.fpsCounter = document.getElementById('fps-counter');
        this.progressRing = document.getElementById('progress-ring');
        this.progressFill = document.getElementById('progress-fill');
        this.progressText = document.getElementById('progress-text');
        
        // Module detail panel
        this.detailPanel = document.getElementById('detail-panel');
        this.detailTitle = document.getElementById('detail-title');
        this.detailContent = document.getElementById('detail-content');
        this.closeDetailBtn = document.getElementById('close-detail');
        
        this.isInitialized = false;
        
        this.init();
    }
    
    init() {
        // Setup detail panel close button
        if (this.closeDetailBtn) {
            this.closeDetailBtn.addEventListener('click', () => {
                this.hideDetailPanel();
            });
        }
        
        // Setup module node clicks
        this.setupModuleInteractions();
        
        this.isInitialized = true;
        log('SUCCESS', 'HUD system initialized');
    }
    
    setupModuleInteractions() {
        const moduleNodes = document.querySelectorAll('.module-node');
        moduleNodes.forEach(node => {
            node.addEventListener('click', () => {
                const moduleId = node.dataset.module;
                this.showModuleDetail(moduleId);
            });
        });
    }
    
    showModuleDetail(moduleId) {
        const moduleData = getModuleData(moduleId);
        if (!moduleData) return;
        
        // Set title
        this.detailTitle.textContent = moduleData.title;
        
        // Build content
        let contentHTML = '';
        
        // Description section
        contentHTML += `
            <div class="detail-section">
                <h3>System Description</h3>
                <p>${moduleData.description}</p>
            </div>
        `;
        
        // Skills/Technologies section
        if (moduleData.skills && moduleData.skills.length > 0) {
            contentHTML += `
                <div class="detail-section">
                    <h3>Core Technologies</h3>
                    <ul>
                        ${moduleData.skills.map(skill => `<li>${skill}</li>`).join('')}
                    </ul>
                </div>
            `;
        }
        
        // Projects/Experience section
        if (moduleData.projects && moduleData.projects.length > 0) {
            contentHTML += `
                <div class="detail-section">
                    <h3>Project Modules</h3>
                    <ul>
                        ${moduleData.projects.map(project => `<li>${project}</li>`).join('')}
                    </ul>
                </div>
            `;
        }
        
        // Stats section
        if (moduleData.stats) {
            contentHTML += `
                <div class="detail-section">
                    <h3>System Metrics</h3>
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
                        <div>
                            <span style="color: #00f0ff;">${moduleData.stats.metric1 || 'N/A'}</span>
                            <br>
                            <small>${moduleData.stats.label1 || ''}</small>
                        </div>
                        <div>
                            <span style="color: #00f0ff;">${moduleData.stats.metric2 || 'N/A'}</span>
                            <br>
                            <small>${moduleData.stats.label2 || ''}</small>
                        </div>
                    </div>
                </div>
            `;
        }
        
        this.detailContent.innerHTML = contentHTML;
        this.detailPanel.classList.add('active');
        
        log('INFO', `Opened module: ${moduleId}`);
    }
    
    hideDetailPanel() {
        this.detailPanel.classList.remove('active');
        log('INFO', 'Closed module detail');
    }
    
    updateSystemStatus(status) {
        if (this.systemStatus) {
            this.systemStatus.textContent = status;
            
            if (status === 'ONLINE') {
                this.systemStatus.classList.add('online');
            }
        }
    }
    
    updateBioStatus(status) {
        if (this.bioStatus) {
            this.bioStatus.textContent = status;
            
            if (status === 'ACTIVE') {
                this.bioStatus.classList.add('active');
            }
        }
    }
    
    updateFPS(fps) {
        if (this.fpsCounter) {
            this.fpsCounter.textContent = fps;
        }
    }
    
    showProgressRing(onComplete = null) {
        if (!this.progressRing) return;
        
        this.progressRing.style.display = 'block';
        let progress = 0;
        const circumference = 2 * Math.PI * 54; // r=54
        
        const interval = setInterval(() => {
            progress += 2;
            const offset = circumference - (progress / 100) * circumference;
            
            if (this.progressFill) {
                this.progressFill.style.strokeDashoffset = offset;
            }
            
            if (this.progressText) {
                this.progressText.textContent = `${progress}%`;
            }
            
            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    this.hideProgressRing();
                    if (onComplete) onComplete();
                }, 200);
            }
        }, 30); // ~1.5 seconds to complete
    }
    
    hideProgressRing() {
        if (this.progressRing) {
            this.progressRing.style.display = 'none';
            // Reset progress
            const circumference = 2 * Math.PI * 54;
            if (this.progressFill) {
                this.progressFill.style.strokeDashoffset = circumference;
            }
        }
    }
    
    addLogEntry(message, type = 'info') {
        if (!this.logContainer) return;
        
        const timestamp = new Date().toLocaleTimeString('en-US', { 
            hour12: false, 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit' 
        });
        
        const logEntry = document.createElement('div');
        logEntry.className = `log-entry ${type}`;
        logEntry.innerHTML = `<span class="timestamp">[${timestamp}]</span> ${message}`;
        
        this.logContainer.appendChild(logEntry);
        
        // Auto-scroll to bottom
        this.logContainer.scrollTop = this.logContainer.scrollHeight;
        
        // Limit log entries
        while (this.logContainer.children.length > 50) {
            this.logContainer.removeChild(this.logContainer.firstChild);
        }
    }
}

// Global instance
let uiHUD = null;

function initUIHUD() {
    if (!uiHUD) {
        uiHUD = new UIHUD();
    }
    return uiHUD;
}

function getUIHUD() {
    return uiHUD;
}

// Helper function to update FPS
function updateFPS(fps) {
    if (uiHUD) {
        uiHUD.updateFPS(fps);
    }
}
