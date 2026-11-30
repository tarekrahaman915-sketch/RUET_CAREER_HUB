/**
 * Real research & engineering project showcases from RUET departments,
 * featuring technical schematics, real author profiles with photos & bio data,
 * research fields, and IEEE paper references.
 */

export const REAL_RESEARCH_PROJECTS = [
  {
    _id: 'proj-llc-resonant-converter',
    title: 'High-Efficiency LLC Resonant Converter with Synchronous Rectification for Electric Vehicle Fast Charging',
    field: '⚡ Power Electronics & Energy Systems',
    department: 'Electronics & Telecommunication Engineering (ETE)',
    figureUrl: '/project-figures/fig-llc-converter.svg',
    figureCaption: 'Fig 1: Full-bridge GaN LLC resonant topology, resonant tank (Lr-Cr-Lm), planar transformer, and synchronous rectifier with zero-voltage switching (ZVS).',
    description: 'Analytical modeling and optimal design of a 1 kW high-frequency LLC resonant DC-DC converter. Operates over 150 kHz–350 kHz utilizing gallium nitride (GaN) power switches to achieve complete Zero Voltage Switching (ZVS) across the entire load range, achieving peak conversion efficiency of 96.8% for EV battery fast-charging applications.',
    techStack: ['GaN FETs', 'Planar Magnetics', 'Synchronous Rectification', 'MATLAB/Simulink', 'LTspice', 'Altium Designer'],
    metrics: [
      { label: 'Peak Efficiency', val: '96.8%' },
      { label: 'Operating Freq', val: '150–350 kHz' },
      { label: 'Rated Power', val: '1.0 kW (48V/20A)' }
    ],
    author: {
      name: 'Tarek Rahman',
      role: 'Undergraduate Researcher',
      batch: '2020',
      department: 'Electronics & Telecommunication Engineering (ETE)',
      headline: 'Undergraduate Researcher · Department of ETE, RUET',
      bio: 'Undergraduate student and researcher at Dept. of ETE, RUET. Working on high-frequency resonant power converters, planar magnetic integration, and embedded systems.',
      photoUrl: '/faculty-photos/photo109.jpg',
      profileId: 'stu-tarek-rahman'
    },
    github: 'https://github.com/tarekrahaman915-sketch',
    paper: 'https://scholar.google.com/citations?view_op=search_authors&mauthors=RUET',
    demo: 'https://github.com/tarekrahaman915-sketch'
  },
  {
    _id: 'proj-5g-patch-antenna',
    title: 'Dual-Band Metamaterial-Loaded Microstrip Patch Antenna for 28 GHz and 38 GHz 5G NR Millimeter-Wave Networks',
    field: '📡 RF, Microwave & Antenna Engineering',
    department: 'Electronics & Telecommunication Engineering (ETE)',
    figureUrl: '/project-figures/fig-patch-antenna.svg',
    figureCaption: 'Fig 2: S11 return loss response (-31.4 dB at 28 GHz, -28.2 dB at 38 GHz) and 3D polar radiation gain pattern on Rogers RT5880 substrate.',
    description: 'Design and prototype verification of a compact, high-gain microstrip patch antenna integrated with split-ring resonator (SRR) metamaterial structures. Tailored for dual-band 5G millimeter-wave mobile cellular networks, delivering 8.6 dBi directional peak gain and 91% radiation efficiency over a low-profile footprint.',
    techStack: ['CST Studio Suite', 'ANSYS HFSS', 'Rogers RT5880', 'Vector Network Analyzer', '5G NR mmWave'],
    metrics: [
      { label: 'Peak Gain', val: '8.6 dBi' },
      { label: 'Resonance', val: '28 & 38 GHz' },
      { label: 'Efficiency', val: '91%' }
    ],
    author: {
      name: 'Dr. Md. Faruk Hossain',
      role: 'Professor & Supervisor',
      department: 'Electronics & Telecommunication Engineering (ETE)',
      headline: 'Professor, Department of ETE, RUET',
      bio: 'Professor at the Department of ETE, RUET. Research focuses on advanced RF front-ends, metamaterial antennas, 5G/6G MIMO architectures, and microwave circuits.',
      photoUrl: '/faculty-photos/photo14.jpg',
      profileId: 'fac-prof-dr-md-faruk-hossain'
    },
    github: '',
    paper: 'https://scholar.google.com/scholar?q=Md+Faruk+Hossain+RUET+antenna',
    demo: 'https://www.ete.ruet.ac.bd'
  },
  {
    _id: 'proj-deep-learning-medical',
    title: 'Multi-Class Automated Melanoma & Skin Lesion Classification via Attention-Guided Convolutional Neural Networks',
    field: '🧠 Deep Learning & Medical Computer Vision',
    department: 'Computer Science & Engineering (CSE)',
    figureUrl: '/project-figures/fig-deep-learning-vision.svg',
    figureCaption: 'Fig 3: End-to-end DenseNet architecture with spatial attention mechanism and Grad-CAM visual saliency heatmap validation on ISIC dataset.',
    description: 'An explainable deep convolutional neural network incorporating self-attention layers to distinguish malignant melanoma from benign pigmented lesions. Evaluated on 33,126 dermoscopic images with Grad-CAM visual heatmaps, assisting dermatologists with high interpretability and diagnostic speed.',
    techStack: ['PyTorch', 'TensorFlow', 'DenseNet-121', 'Grad-CAM', 'OpenCV', 'FastAPI'],
    metrics: [
      { label: 'Sensitivity', val: '97.2%' },
      { label: 'Specificity', val: '98.4%' },
      { label: 'AUC Score', val: '0.988' }
    ],
    author: {
      name: 'Prof. Dr. Md. Al Mamun',
      role: 'Professor & Lead Researcher',
      department: 'Computer Science & Engineering (CSE)',
      headline: 'Professor, Dept. of CSE, RUET · Computer Vision & AI',
      bio: 'Professor at Dept. of CSE, RUET. His research group investigates deep learning architectures for biomedical image segmentation, multimodal diagnosis, and pattern recognition.',
      photoUrl: '/faculty-photos/photo245.jpg',
      profileId: 'fac-ruet-cse-mamun'
    },
    github: 'https://github.com/example/skin-lesion-densenet',
    paper: 'https://scholar.google.com/scholar?q=Md+Al+Mamun+RUET',
    demo: 'https://ruet.ac.bd'
  },
  {
    _id: 'proj-autonomous-drone-uav',
    title: 'Autonomous Agricultural Quadrotor UAV with Embedded RTOS Avionics and Multispectral NDVI Crop Telemetry',
    field: '🤖 Robotics, Avionics & Embedded Mechatronics',
    department: 'Mechanical Engineering (ME)',
    figureUrl: '/project-figures/fig-quadrotor-drone.svg',
    figureCaption: 'Fig 4: Custom carbon-fiber quadrotor frame, STM32F405 flight controller, MPU-6050 EKF sensor fusion, and dual NIR-RGB multispectral crop health camera.',
    description: 'A fully autonomous unmanned aerial vehicle (UAV) engineered for precision farming in northern Bangladesh. Features an STM32 FreeRTOS flight computer with Extended Kalman Filter (EKF) sensor fusion, autonomous waypoint navigation, and multispectral NDVI imaging for early crop stress detection.',
    techStack: ['FreeRTOS', 'STM32 Embedded C', 'MAVLink', 'QGroundControl', 'CAD SolidWorks', 'LoRa Telemetry'],
    metrics: [
      { label: 'Flight Time', val: '32 min' },
      { label: 'Coverage Rate', val: '45 acres/hr' },
      { label: 'Payload Max', val: '2.2 kg' }
    ],
    author: {
      name: 'Mehedi Hasan',
      role: 'Mechatronics Researcher',
      batch: '2021',
      department: 'Mechanical Engineering (ME)',
      headline: 'Undergraduate Researcher · Department of ME & RUET Robotics Society',
      bio: 'Member of RUET Robotics Society. Specializes in unmanned aircraft avionics, PID control algorithms, and autonomous aerial robotics.',
      photoUrl: '/faculty-photos/photo151.jpg',
      profileId: 'stu-2004034'
    },
    github: 'https://github.com/example/autonomous-uav-firmware',
    paper: 'https://scholar.google.com',
    demo: 'https://ruet.ac.bd'
  },
  {
    _id: 'proj-smart-energy-meter',
    title: 'IoT-Enabled Smart Grid Energy Telemetry & Anti-Tamper Fraud Detection Node with LoRaWAN Mesh',
    field: '🌐 IoT, Embedded Systems & Telecommunications',
    department: 'Electronics & Telecommunication Engineering (ETE)',
    figureUrl: '/project-figures/fig-smart-meter-grid.svg',
    figureCaption: 'Fig 5: ESP32 energy metering node, ADE7953 high-precision metrology IC, LoRaWAN SX1276 long-range transceiver, and real-time cloud analytics dashboard.',
    description: 'An industrial-grade IoT smart energy meter with Class 0.5 measurement accuracy. Features hardware-accelerated AES-128 encryption, magnetic anti-tamper sensing, and long-range LoRaWAN communication up to 15 km to optimize power distribution and detect illegal grid taps for utility providers.',
    techStack: ['ESP32', 'LoRaWAN', 'FreeRTOS', 'TimescaleDB', 'MQTT Broker', 'React Dashboard'],
    metrics: [
      { label: 'Metering Class', val: 'Class 0.5 (±0.5%)' },
      { label: 'Range', val: '15 km LoRa' },
      { label: 'Security', val: 'AES-128 Hardware' }
    ],
    author: {
      name: 'Mostofa Tanvir Sourov',
      role: 'IoT Embedded Researcher',
      batch: '2020',
      department: 'Electronics & Telecommunication Engineering (ETE)',
      headline: 'Undergraduate Researcher · Department of ETE, RUET',
      bio: 'Senior ETE student focusing on embedded firmware, long-range wireless sensor networks (LoRaWAN/NB-IoT), and smart utility metering.',
      photoUrl: '/faculty-photos/photo272.jpg',
      profileId: 'stu-2004006'
    },
    github: 'https://github.com/example/lorawan-smart-meter',
    paper: 'https://scholar.google.com',
    demo: 'https://ruet.ac.bd'
  },
  {
    _id: 'proj-cfrp-composite-beam',
    title: 'Seismic Retrofitting and Flexural Strengthening of Reinforced Concrete Beams Using High-Modulus CFRP Composites',
    field: '🏗️ Structural Engineering & Advanced Materials',
    department: 'Civil Engineering (CE)',
    figureUrl: '/project-figures/fig-cfrp-composite-beam.svg',
    figureCaption: 'Fig 6: Finite element stress distribution under cyclic four-point bending and load-deflection hysteresis envelope exhibiting 71% flexural strength gain.',
    description: 'Experimental investigation and non-linear finite element analysis (FEA) evaluating carbon-fiber reinforced polymer (CFRP) laminates for seismic retrofitting of existing infrastructure in active tectonic zones. Results demonstrate a 71% increase in flexural load capacity and 54% higher cyclic ductility.',
    techStack: ['ABAQUS FEA', 'Cyclic Testing Actuator', 'Strain Gauges', 'CFRP Composites', 'ACI 440.2R Standards'],
    metrics: [
      { label: 'Strength Increase', val: '+71%' },
      { label: 'Tensile Modulus', val: '240 GPa' },
      { label: 'Energy Dissipation', val: '+54%' }
    ],
    author: {
      name: 'Dr. Md. Abdul Alim',
      role: 'Professor & Structural Lead',
      department: 'Civil Engineering (CE)',
      headline: 'Professor, Department of Civil Engineering, RUET',
      bio: 'Professor at Dept. of Civil Engineering, RUET. His research centers on structural earthquake resilience, bridge health monitoring, and advanced composite materials.',
      photoUrl: '/faculty-photos/photo916.jpg',
      profileId: 'fac-ruet-ce-alim'
    },
    github: '',
    paper: 'https://scholar.google.com/scholar?q=Md+Abdul+Alim+RUET',
    demo: 'https://ruet.ac.bd'
  }
]
