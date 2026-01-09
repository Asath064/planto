/**
 * IDENTITY MODULES
 * Personal data and content representation
 * Maps EEE background, IoT systems, automation, energy, and research
 */

const moduleData = {
    eee: {
        title: 'EEE Core Systems',
        description: 'Electrical and Electronics Engineering foundation with focus on embedded systems, circuit design, and power electronics. Experienced in hardware-software integration and real-time system development.',
        skills: [
            'Circuit Design & PCB Layout',
            'Embedded Systems (ARM, AVR, ESP32)',
            'Power Electronics',
            'Digital Signal Processing',
            'Microcontroller Programming',
            'FPGA/VHDL'
        ],
        projects: [
            'Smart Window Control System',
            'IoT-Based Energy Monitoring',
            'Real-Time Sensor Fusion',
            'Power Management Unit Design',
            'Embedded Linux Systems'
        ],
        stats: {
            metric1: '4+ Years',
            label1: 'Experience',
            metric2: '50+ Projects',
            label2: 'Completed'
        }
    },
    
    iot: {
        title: 'IoT & Connectivity',
        description: 'Design and implementation of Internet of Things systems with focus on smart automation, remote monitoring, and edge computing. Proficient in MQTT, REST APIs, and wireless communication protocols.',
        skills: [
            'MQTT & CoAP Protocols',
            'WiFi / BLE / LoRaWAN',
            'Edge Computing',
            'Cloud Platforms (AWS, Azure)',
            'Sensor Networks',
            'Real-Time Data Processing'
        ],
        projects: [
            'Smart Home Automation Hub',
            'Industrial IoT Gateway',
            'Remote Asset Monitoring',
            'Smart Agriculture System',
            'Connected Fleet Management'
        ],
        stats: {
            metric1: '100+ Devices',
            label1: 'Connected',
            metric2: '99.9%',
            label2: 'Uptime'
        }
    },
    
    automation: {
        title: 'Smart Automation',
        description: 'Development of intelligent automation systems using machine learning, computer vision, and sensor fusion. Focus on autonomous decision-making and adaptive control systems.',
        skills: [
            'PLC Programming',
            'SCADA Systems',
            'Computer Vision (OpenCV)',
            'Machine Learning',
            'Process Control',
            'Robotics Integration'
        ],
        projects: [
            'Automated Quality Control',
            'Robotic Arm Controller',
            'Intelligent Traffic System',
            'Predictive Maintenance',
            'Autonomous Navigation'
        ],
        stats: {
            metric1: '30%',
            label1: 'Efficiency Gain',
            metric2: '24/7',
            label2: 'Operation'
        }
    },
    
    energy: {
        title: 'Energy Optimization',
        description: 'Advanced energy management and optimization systems using AI/ML algorithms. Focus on renewable energy integration, smart grid solutions, and sustainability.',
        skills: [
            'Energy Analytics',
            'Smart Grid Technology',
            'Solar PV Systems',
            'Battery Management',
            'Load Balancing',
            'Carbon Footprint Analysis'
        ],
        projects: [
            'Classroom Energy AI',
            'Building Energy Management',
            'Solar Tracker System',
            'Smart Charging Infrastructure',
            'Energy Forecasting Model'
        ],
        stats: {
            metric1: '40%',
            label1: 'Energy Saved',
            metric2: '25%',
            label2: 'Cost Reduction'
        }
    },
    
    research: {
        title: 'Research & Innovation',
        description: 'Active research in cutting-edge technologies including gesture recognition, human-computer interaction, and next-generation interfaces. Published papers and conference presentations.',
        skills: [
            'Research Methodology',
            'Academic Writing',
            'Experimental Design',
            'Data Analysis',
            'Literature Review',
            'Prototyping'
        ],
        projects: [
            'Gesture-Controlled Interfaces',
            'Neural Interface Studies',
            'Human-Machine Interaction',
            'Adaptive Learning Systems',
            'Next-Gen UI/UX Research'
        ],
        stats: {
            metric1: '5+',
            label1: 'Publications',
            metric2: '3+',
            label2: 'Awards'
        }
    }
};

function getModuleData(moduleId) {
    return moduleData[moduleId] || null;
}

// Export data for external access
if (typeof module !== 'undefined' && module.exports) {
    module.exports = moduleData;
}
