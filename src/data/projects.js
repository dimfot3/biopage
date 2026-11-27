// src/data/projects.js

export const PROJECTS = [
  {
    id: 'dcube-anomaly-fm',
    title: 'Anomaly Foundation Model for Aluminum Profile Inspection',
    subtitle: 'D-cube · 2025–Present',
    desc: 'I develop a large-scale anomaly detection model for aluminum profile inspection, built to generalize across many profile types and adapt to new ones without retraining. I optimized it with TensorRT and deployed it in production on NVIDIA Triton Inference Server for real-time inspection.',
    featured: true,
    image: `${import.meta.env.BASE_URL}images/dcube.png`,
    tags: ['Foundation Model', 'Anomaly Detection', 'Production Deployment'],
    tech: ['PyTorch', 'TensorRT', 'Triton', 'Docker']
  },
  {
    id: 'autonomous-thetis',
    title: 'Thetis · First Greek Autonomous Formula Student Vehicle',
    desc: "I built cone detection and 6D pose estimation with YOLO and Perspective-n-Point, optimized inference in C++ with CUDA and TensorRT, and implemented Kalman-based sensor fusion, all integrated as ROS2 nodes in the car's autonomy stack. I also built a Gazebo simulation of the vehicle for testing perception and localization before track runs.",
    result: 'The team achieved 3rd in Skidpad and 4th in Dynamic Events at FS East with Greece’s first Formula Student autonomous vehicle.',
    featured: true,
    image: `${import.meta.env.BASE_URL}images/aristurtle.jpg`,
    website: 'https://www.aristurtle.gr/garage/#thetisdv',
    tags: ['Autonomous Driving', 'Sensor Fusion'],
    tech: ['C++', 'ROS2', 'YOLO', 'TensorRT', 'CUDA', 'Gazebo']
  },
  {
    id: 'robofirefusenet',
    title: 'RoboFireFuseNet',
    desc: 'I designed and developed a real-time RGB-infrared fusion network for flame and smoke segmentation on drones in the EU TEMA project. It combines SwinV2 Transformer blocks with a PIDNet backbone and a detail-preserving decoder, staying robust when smoke hides fire from the RGB camera.',
    result: 'First author · Pattern Recognition Letters, 2026 · State-of-the-art 88.2% mIoU on FLAME2 with 29.5M parameters.',
    featured: true,
    paper: 'https://doi.org/10.1016/j.patrec.2026.04.024',
    image: `${import.meta.env.BASE_URL}images/projects/robofirefusenet.webp`,
    demo: null,
    github: 'https://github.com/dimfot3/RoboFireFuseNet',
    tags: ['Multimodal Fusion', 'RGB-IR', 'Semantic Segmentation', 'Wildfire'],
    tech: ['Python', 'PyTorch', 'Transformers']
  },
  {
    id: 'thesis-detection',
    title: 'LiDAR-Based 3D Indoor Reconstruction & Human Segmentation',
    desc: 'For my diploma thesis, I developed a robust plane-detection algorithm and trained PointNet/PointNet++ segmentors for real-time human detection and pose estimation on 3D LiDAR point clouds.',
    result: 'Validated indoor reconstruction and human perception in ROS2, Gazebo, and Blender simulations.',
    image: `${import.meta.env.BASE_URL}images/projects/detection_thesis.webp`,
    demo: null,
    github: 'https://github.com/dimfot3/LiDAR-Based-Indoor-Reconstruction-Human-Detection',
    tags: ['LiDAR', '3D Segmentation', 'DNN'],
    tech: ['Python', 'PointNet++' ,'HDBSCAN']
  },
  
  {
    id: 'inverse-insid3',
    title: 'Inverse INSID3',
    image: `${import.meta.env.BASE_URL}images/projects/inverse-insid3.png`,
    eyebrow: 'New · 2026',
    desc: 'I built a training-free method that uses DINOv3 and background examples to isolate foreground objects.',
    result: 'Tested on road obstacles, fire and smoke, and bbox-to-mask conversion.',
    github: 'https://github.com/dimfot3/Inverse-INSID3',
    tags: ['Segmentation', 'Training-Free'],
    tech: ['Python', 'DINOv3']
  },
  {
    id: 'thesis-simulation',
    title: 'Realistic LiDAR Simulation for Indoor Reconstruction Human Perception',
    desc: 'I built indoor simulation scenes with animated humans and integrated ROS2 and Docker to make LiDAR perception experiments reproducible.',
    image: `${import.meta.env.BASE_URL}images/projects/simulation_thesis.webp`,
    demo: null,
    github: 'https://github.com/dimfot3/Realistic-LiDAR-Simulation-for-Indoor-Reconstruction-Human-Perception',
    tags: ['Simulation', '3D graphics', 'Robotics'],
    tech: ['C++', 'ROS2', 'Gazebo']
  },
  {
    id: 'vp-tree-knn',
    title: 'HPC-Optimized VP-Trees & Parallel KNN Search',
    desc: 'I implemented and tested sequential and parallel VP-tree construction and KNN search to explore shared-memory and distributed nearest-neighbor processing.',
    image: `${import.meta.env.BASE_URL}images/projects/knn_vnt.webp`,
    demo: null,
    github: 'https://github.com/dimfot3/HPC-Optimized-VP-Trees-Parallel-KNN-Search',
    tags: ['Algorithms', 'Parallel'],
    tech: ['C', 'OpenMP', 'MPI', 'Python']
  },
  {
    id: 'cuda-ising',
    title: 'GPU-Accelerated Ising Model with CUDA',
    desc: 'I implemented multiple CUDA kernels for Ising model simulation and built benchmarks to compare GPU execution strategies.',
    image: `${import.meta.env.BASE_URL}images/projects/ising.webp`,
    demo: null,
    github: 'https://github.com/dimfot3/GPU-Accelerated-Ising-Model-with-CUDA',
    tags: ['HPC', 'GPU'],
    tech: ['CUDA', 'C/C++', 'CMake']
  },
  {
    id: 'constellation',
    title: 'Modulation Classification via Deep Learning',
    desc: 'I built a CNN-based framework to classify modulation schemes in digital communications without prior knowledge of the transmitted modulation.',
    image: `${import.meta.env.BASE_URL}images/projects/constellation.webp`,
    demo: null,
    github: 'https://github.com/dimfot3/Modulation-Classification-via-Deep-Learning',
    tags: ['Deep Learning', 'DSP', 'DNN'],
    tech: ['Python', 'C/C++', 'PyTorch']
  },
  {
    id: 'triangle-counting',
    title: 'High-Performance Triangle Counting in Large Graphs',
    desc: 'I implemented masked matrix-based triangle counting in C and Julia, exploring parallel execution with pthreads, OpenMP, and OpenCilk.',
    image: `${import.meta.env.BASE_URL}images/projects/triangle_counting.webp`,
    demo: null,
    github: 'https://github.com/dimfot3/High-Performance-Triangle-Counting-in-Large-Graphs',
    tags: ['Graphs', 'Parallel'],
    tech: ['C', 'OpenMP', 'OpenCilk', 'Julia']
  },
  {
    id: 'deduplicator',
    title: 'C++ Concurrent File Deduplicator',
    desc: 'I built a multithreaded C++20 utility to identify duplicate files across file systems.',
    image: `${import.meta.env.BASE_URL}images/projects/deduplication.webp`,
    demo: null,
    github: 'https://github.com/dimfot3/CPP-Concurrent-File-Deduplicator',
    tags: ['File Systems', 'Parallelization', 'C++'],
    tech: ['C++', 'Threads']
  },
  {
    id: 'custom_mp3',
    title: 'Handcrafted MP3 Codec',
    desc: 'I implemented an audio compression engine, combining MDCT, psychoacoustic modeling, and quantization into a handcrafted codec.',
    image: `${import.meta.env.BASE_URL}images/projects/mp3.webp`,
    demo: null,
    github: 'https://github.com/dimfot3/Audio-Compression-Handcrafted-MP3-Codec',
    tags: ['Audio', 'Codec', 'Signal Processing'],
    tech: ['Python']
  },
  {
    id: 'mpi-median',
    title: 'Recursive Median-Based Data Distribution with MPI',
    desc: 'I implemented parallel Quickselect with MPI to distribute data by median across processes.',
    image: `${import.meta.env.BASE_URL}images/projects/parallel_quickselect.webp`,
    demo: null,
    github: 'https://github.com/dimfot3/MPI_Proj',
    tags: ['Distributed Computing', 'MPI'],
    tech: ['MPI', 'C/C++', 'CMake']
  },
  {
    id: 'workadu-csv-invoicer',
    title: 'Workadu CSV Invoicer',
    desc: 'I built a Python utility that turns CSV records into batch invoices through Workadu and AADE MyData REST APIs.',
    image: `${import.meta.env.BASE_URL}images/projects/workadu_mydata.webp`,
    demo: null,
    github: 'https://github.com/dimfot3/Workadu-CSV2MyData',
    tags: ['Automation', 'FinTech'],
    tech: ['Python', 'REST API']
  },
  {
    id: 'elorus-csv-invoicer',
    title: 'Elorus CSV Invoicer',
    desc: 'I built CSV-to-invoice automation for Elorus with field mapping, validation, and a dry-run mode to check batches before submission.',
    image: `${import.meta.env.BASE_URL}images/projects/csv_elorus_mydata.webp`,
    demo: null,
    github: 'https://github.com/dimfot3/Elorus-CSV2MyData',
    tags: ['Automation', 'FinTech'],
    tech: ['Python', 'REST API']
  }
];
