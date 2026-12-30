import type {
  SiteContent,
  ResearchIdea,
  CVPipelineStep,
  ResearchTheme,
  EngineeringStep,
} from '../types/content';

export const siteContent: SiteContent = {
  name: 'Linh Phuc Ngo',
  title: 'M.Sc. Student in AI & Machine Learning, TU Darmstadt · Research Assistant, Fraunhofer SIT',
  shortSummary:
    'M.Sc. student in Artificial Intelligence and Machine Learning at TU Darmstadt and Research Assistant at Fraunhofer SIT, working on trustworthy computer vision.',
  longAbout:
    'I work on trustworthy computer vision and ask when the evidence a model shows is the evidence it used. I test explanation methods and their metrics against model-free controls and planted evidence on object detectors and chest X-rays, build models whose evidence can be certified, and study how label noise shapes predicted uncertainty.',
  missionStatement:
    'An explanation should be tested on cases where the evidence is known before it is trusted on cases where it is not.',
  profileImage: '/profile.png',
  cvUrl: '/cv.pdf',
  location: 'Darmstadt, Germany',
  socialLinks: [
    { label: 'GitHub', url: 'https://github.com/sigango', icon: 'github' },
    {
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/linhngo1012/',
      icon: 'linkedin',
    },
    {
      label: 'Google Scholar',
      url: 'https://scholar.google.com/citations?user=oNDaKAQAAAAJ&hl=en',
      icon: 'scholar',
    },
    {
      label: 'ORCID',
      url: 'https://orcid.org/0009-0004-7433-0464',
      icon: 'orcid',
    },
    {
      label: 'Website',
      url: 'https://sigango.github.io',
      icon: 'website',
    },
    {
      label: 'Email',
      url: 'mailto:linhph.ngo@gmail.com',
      icon: 'email',
    },
  ],
  interests: [
    { label: 'Trustworthy Computer Vision' },
    { label: 'Explainable AI (XAI)' },
    { label: 'Object Detection' },
    { label: 'Medical Image Analysis' },
    { label: 'Uncertainty & Calibration' },
    { label: 'Robustness under Domain Shift' },
    { label: 'Physics-Informed ML' },
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'Technische Universität Darmstadt',
      degree: 'M.Sc. Artificial Intelligence and Machine Learning',
      period: '04.2024 – 10.2027 (expected)',
      location: 'Darmstadt, Germany',
      details: [
        'Focus: computer vision.',
        'Selected courses: Explainable AI for Computer Vision (1.0), Deep Learning for Medical Imaging (1.0), Computer Vision II (1.3), Continual Machine Learning (1.0).',
      ],
    },
    {
      id: 'edu-2',
      institution: 'Frankfurt University of Applied Sciences',
      degree: 'B.Sc. Informatik (Computer Science)',
      period: '10.2020 – 03.2024',
      location: 'Frankfurt am Main, Germany',
      details: ['Grade: 1.7'],
    },
    {
      id: 'edu-3',
      institution: 'Vietnamese-German University',
      degree: 'B.Sc. Computer Science',
      period: '10.2019 – 12.2023',
      location: 'Binh Duong, Vietnam',
      details: ['Grade: 9.0 / 10.0'],
    },
  ],
  academicEngagement: [
    {
      id: 'acad-1',
      program: 'AI Grid',
      role: 'Selected Member, Micro Focus Group: Computer Vision, Medical and Biological Imaging',
      period: '07.2026 – Present',
      location: 'Germany / Europe',
      details: [
        'Selected through a competitive process for AI Grid, a network linking emerging AI researchers with mentors and experts.',
      ],
    },
    {
      id: 'acad-2',
      program: 'DAAD Programme: Verantwortung und Perspektive',
      role: 'University Representative, Vietnamese-German University',
      period: '04.2026',
      location: 'Berlin, Germany',
      details: [
        'Represented VGU at “Transnationale Bildungsangebote im internationalen Vergleich”, Berlin-Brandenburg Academy of Sciences and Humanities.',
      ],
    },
    {
      id: 'acad-3',
      program: 'Unite! Research School 2025',
      role: 'Selected Participant, AI and Cybersecurity Research Bootcamp (Grade: 1.0)',
      period: '11.2025',
      location: 'Grenoble & Autrans, France',
      details: [
        'Developed a unified AI-based ransomware-detection framework in an interdisciplinary use-case team.',
      ],
    },
  ],
  experiences: [
    {
      id: 'exp-1',
      role: 'Research Assistant (Hilfswissenschaftler), AI and Security',
      organization: 'Fraunhofer Institute for Secure Information Technology SIT',
      location: 'Darmstadt, Germany',
      dateRange: '04.2026 – Present',
      achievements: [
        'Conduct reproducible computer-vision research for security (DeCNeC project), benchmarking YOLO and RF-DETR pipelines.',
        'Study age-aware visual recognition, focusing on dataset representation and performance gaps across age groups.',
      ],
      technologies: ['PyTorch', 'YOLO', 'RF-DETR', 'OpenCV', 'DeCNeC', 'Evaluation Benchmarks'],
    },
    {
      id: 'exp-2',
      role: 'Research Assistant',
      organization: 'Vietnamese-German University',
      location: 'Binh Duong, Vietnam',
      dateRange: '01.2024 – Present',
      achievements: [
        'Conduct applied AI research across computer vision, remote sensing, public health, and physics-informed machine learning.',
        'Led first-author research on deep-learning-based vector-control surveillance using multispectral UAV imagery.',
        'Contribute to benchmarking physics-informed calibration of dengue transmission models across outbreaks.',
      ],
      technologies: ['Remote Sensing', 'PINNs', 'U-Net', 'Multispectral UAV', 'PyTorch'],
    },
    {
      id: 'exp-3',
      role: 'AI Engineer & IT Staff (Working Student)',
      organization: 'Fun Work GmbH',
      location: 'Dreieich, Germany',
      dateRange: '10.2024 – 04.2026',
      achievements: [
        'Developed and deployed a production customer-service chatbot using retrieval-augmented generation and the ChatGPT API.',
        'Configured and maintained cloud and on-premise infrastructure supporting production services.',
      ],
      technologies: ['RAG', 'ChatGPT API', 'Cloud Infrastructure'],
    },
    {
      id: 'exp-4',
      role: 'Application Administration and Developer Intern',
      organization: 'Vietnamese-German University',
      location: 'Binh Duong, Vietnam',
      dateRange: '01.2023 – 05.2023',
      achievements: [
        'Reviewed, redesigned, and implemented a university website using PHP and WordPress.',
      ],
      technologies: ['PHP', 'WordPress'],
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Evaluating Explanations for Object Detectors',
      role: 'First Author, with University of New Brunswick',
      dateRange: '03.2026 – Present',
      status: 'Manuscript in Preparation',
      summary:
        'Tests explanation methods for object detectors, and the metrics that rank them, against model-free controls and planted evidence.',
      problem:
        'Saliency maps for object detectors are usually ranked by automatic metrics, and it is often unclear whether a high score reflects the evidence the detector used.',
      approach:
        'Explanation methods are compared with controls that never query the detector, and tested on detectors trained with planted cues, where the evidence is known.',
      techStack: ['PyTorch', 'Object Detection', 'Explainable AI', 'Faithfulness Metrics'],
      outcome:
        'A manuscript is in preparation. The benchmark and evaluator will be released with the paper.',
      categories: ['Computer Vision', 'Research'],
      githubUrl: '#',
      demoUrl: '#',
      caseStudy: true,
      learnings:
        'A faithfulness score needs a reference point: without a control, it is unclear how much of the score comes from the explanation.',
    },
    {
      id: 'proj-2',
      title: 'Saliency Checks and Shortcut Learning in Chest X-Rays',
      role: 'Team Research Project, TU Darmstadt',
      dateRange: '10.2026 – Present',
      status: 'Manuscript in Preparation',
      summary:
        'Studies how reliably checks on saliency maps reveal that a chest X-ray classifier relies on a shortcut instead of the pathology.',
      problem:
        'A classifier can reach high accuracy by using cues that merely accompany a disease, and a plausible saliency map does not rule this out.',
      approach:
        'Checks on saliency maps are evaluated on classifiers whose use of the pathology or of a shortcut has been verified.',
      techStack: ['PyTorch', 'Medical Imaging', 'Explainable AI', 'Shortcut Learning'],
      outcome: 'A manuscript is in preparation.',
      categories: ['Computer Vision', 'Research'],
      githubUrl: '#',
      demoUrl: '#',
      caseStudy: true,
      learnings:
        'Whether a check on saliency maps works can only be judged on models whose evidence is known.',
    },
    {
      id: 'proj-3',
      title: 'Faithfulness Metrics for Object Detectors',
      role: "Master's Thesis (planned from 04.2027), TU Darmstadt",
      dateRange: '2026 – Present',
      status: 'Ongoing',
      summary:
        'Studies which perturbation metric measures faithfulness for each output of a detection: the class and the box.',
      problem:
        'A detector predicts a class and a box, while most faithfulness metrics were designed for classification.',
      approach:
        'Perturbation metrics are compared against planted cues with a known role, first on convolutional detectors and then on DETR-family detectors.',
      techStack: ['PyTorch', 'Object Detection', 'DETR', 'Faithfulness Metrics'],
      outcome: 'The project is ongoing.',
      categories: ['Computer Vision', 'Research'],
      githubUrl: '#',
      demoUrl: '#',
      caseStudy: true,
      learnings:
        'The class and the box of one detection can depend on different evidence, so each output needs its own test.',
    },
    {
      id: 'proj-4',
      title: 'Label Noise and Uncertainty in Deep Regression',
      role: 'Research Project',
      dateRange: '2026 – Present',
      status: 'Ongoing',
      summary:
        'Models how localized label noise shapes predicted uncertainty and error spread in heteroscedastic regression.',
      problem:
        'Labels in regression tasks such as age estimation are noisier for some inputs than for others, and this affects the uncertainty a network predicts.',
      approach:
        'The effect is studied with theory and a synthetic benchmark with ground-truth uncertainty, and tested on facial age estimation with CNN and ViT backbones.',
      techStack: ['PyTorch', 'Uncertainty Estimation', 'Calibration', 'ViT'],
      outcome:
        'The project is ongoing. The resulting predictions are used to select labels for relabeling.',
      categories: ['Computer Vision', 'Research'],
      githubUrl: '#',
      demoUrl: '#',
    },
    {
      id: 'proj-5',
      title: 'Probabilistic Age Regression and Gender Estimation',
      role: 'Research Project, Second Author',
      dateRange: '2026 – Present',
      status: 'Ongoing',
      summary:
        'A single-stage model that detects faces and bodies jointly, predicts age as a distribution, and estimates gender.',
      problem:
        'Age estimation usually runs as a separate step after detection and returns a single number without its uncertainty.',
      approach:
        'Detection, age regression, and gender estimation are trained in one model, with age predicted as a distribution.',
      techStack: ['PyTorch', 'Object Detection', 'Probabilistic Regression'],
      outcome: 'The project is ongoing.',
      categories: ['Computer Vision', 'Research'],
      githubUrl: '#',
      demoUrl: '#',
    },
    {
      id: 'proj-6',
      title: 'Age-Aware Visual Recognition (DeCNeC)',
      role: 'Research Assistant, Fraunhofer SIT',
      dateRange: '04.2026 – Present',
      status: 'Ongoing',
      summary:
        'Reproducible computer-vision research for security within the DeCNeC project, with a focus on age groups that are underrepresented in training data.',
      problem:
        'Detectors perform unevenly across age groups when some of them are rare in the training data.',
      approach:
        'YOLO and RF-DETR pipelines are benchmarked, and performance gaps across age groups are related to dataset representation.',
      techStack: ['PyTorch', 'YOLO', 'RF-DETR', 'Benchmarking'],
      outcome: 'The project is ongoing.',
      categories: ['Computer Vision', 'Research'],
      githubUrl: '#',
      demoUrl: '#',
    },
    {
      id: 'proj-7',
      title: 'Physics-Informed Calibration of Dengue Transmission Models',
      role: 'Second Author, Vietnamese-German University',
      dateRange: '09.2025 – Present',
      status: 'Manuscript under Review',
      summary:
        'Benchmarks physics-informed calibration of a dengue transmission model across outbreaks.',
      problem:
        'Transmission models are useful for planning only when their parameters can be calibrated reliably from surveillance data.',
      approach:
        'Neural and physics-informed calibration methods are compared on a human–mosquito compartmental model across outbreaks.',
      techStack: ['Python', 'PyTorch', 'PINNs', 'Differential Equations'],
      outcome:
        'The manuscript was submitted to PLOS Computational Biology in November 2026.',
      categories: ['Forecasting', 'Research'],
      githubUrl: '#',
      demoUrl: '#',
    },
    {
      id: 'proj-8',
      title: 'Detection of Small Water Bodies for Vector Control (Springer 2025)',
      role: 'First Author',
      dateRange: 'Published 2025',
      status: 'Peer-Reviewed Paper',
      summary:
        'Deep learning framework integrating UAV multispectral imagery with custom U-Net architectures for automated mosquito breeding habitat surveillance in tropical conditions.',
      problem:
        'Manual surveillance of tropical vector-breeding sites is labor-intensive, hazardous, and covers limited geographical ground.',
      approach:
        'Deployed low-cost UAVs equipped with multispectral sensors, trained customized U-Net and MSNet semantic segmentation models, and evaluated pixel-level water body identification.',
      techStack: ['Python', 'PyTorch', 'U-Net', 'Multispectral UAV', 'Remote Sensing', 'OpenCV'],
      outcome:
        'Published in Discover Artificial Intelligence, 5. Springer Nature (DOI: 10.1007/s44163-025-00422-6). Demonstrated automated habitat surveillance with high spatial precision.',
      categories: ['Computer Vision', 'Research', 'Software Systems'],
      githubUrl: 'https://github.com/sigango',
      demoUrl: 'https://doi.org/10.1007/s44163-025-00422-6',
    },
    {
      id: 'proj-9',
      title: 'Cross-Modal Adversarial Robustness in Vision-Language Models (CLIPCap)',
      role: 'Research Exploration',
      dateRange: '2024',
      status: 'Completed',
      summary:
        'Adversarial study exploring data poisoning and cross-modal perturbation transfer on multimodal image captioning pipelines.',
      problem:
        'Multimodal vision-language models like CLIPCap are susceptible to subtle poisoned visual artifacts that skew linguistic generation.',
      approach:
        'Implemented targeted data poisoning strategies and analyzed feature drift in the cross-modal embedding space.',
      techStack: ['Python', 'PyTorch', 'CLIP', 'Transformers', 'OpenCV'],
      outcome:
        'Demonstrated targeted caption degradation mechanisms and proposed defense heuristics for robust multimodal representations.',
      categories: ['Multimodal AI', 'Computer Vision', 'Research'],
      githubUrl: 'https://github.com/sigango',
      demoUrl: '#',
    },
    {
      id: 'proj-10',
      title: 'Generative VAE Latent Modeling on MedMNIST',
      role: 'Deep Learning Project',
      dateRange: '2024',
      status: 'Completed',
      summary:
        'Variational Autoencoder trained across multiple medical imaging modalities for synthetic data generation and latent space interpolation.',
      problem:
        'Medical imaging datasets are often heavily restricted, bottlenecking downstream classifier training.',
      approach:
        'Trained deep convolutional VAE architectures with smooth latent manifold regularization and conditional generation controls.',
      techStack: ['Python', 'PyTorch', 'MedMNIST', 'Matplotlib', 'NumPy'],
      outcome:
        'Generated high-fidelity synthetic samples and validated that latent distance correlations match anatomical variation.',
      categories: ['Generative AI', 'Computer Vision', 'Research'],
      githubUrl: 'https://github.com/sigango',
      demoUrl: '#',
    },
  ],
  publications: [
    {
      title:
        'Detection of Small Water Bodies for Vector Control Using Deep Learning on Multispectral Imagery from Unmanned Aerial Vehicles',
      role: 'First author',
      authors:
        'Ngo, P. L., Pham, V. H., Bui, N. L., Phan, H. A. T., Vo, H. B., Velavan, T. P., & Tran, D. K.',
      label: 'Springer Nature · 2025',
      venue: 'Discover Artificial Intelligence, 5, Springer Nature, 2025',
      doi: '10.1007/s44163-025-00422-6',
      summary:
        'A deep learning framework integrating UAV multispectral remote sensing with modified U-Net and MSNet architectures to detect small-to-medium-sized water bodies for targeted arbovirus vector control in tropical environments.',
      url: 'https://doi.org/10.1007/s44163-025-00422-6',
    },
    {
      title: 'AMBER: A Columnar Framework for Agent-Based Modelling at Scale',
      role: 'Second author',
      label: 'Findings of AAMAS 2027 · Accepted',
      venue: 'Accepted to Findings of AAMAS 2027, December 2026',
      summary:
        'A Python framework for agent-based modeling that stores the whole population as a columnar table, so that agents are updated with vectorized operations.',
      url: 'https://github.com/a11to1n3/AMBER',
    },
  ],
  underReview: [
    'First-author manuscript on trustworthy visual recognition, under double-blind review. The title is withheld until the decision.',
    'Second-author manuscript “Benchmarking Physics-Informed Calibration of a Dengue Transmission Model Across Outbreaks”, submitted to PLOS Computational Biology, November 2026.',
  ],
  skillCategories: [
    {
      name: 'Research',
      skills: [
        'Trustworthy Computer Vision',
        'Explainable AI',
        'Object Detection',
        'Medical Image Analysis',
        'Uncertainty Estimation and Calibration',
        'Robustness under Domain Shift',
        'Physics-Informed ML',
      ],
    },
    {
      name: 'Machine Learning',
      skills: [
        'PyTorch',
        'TensorFlow',
        'OpenCV',
        'Pandas',
        'NumPy',
        'scikit-learn',
        'Matplotlib',
      ],
    },
    {
      name: 'Programming',
      skills: ['Python', 'C/C++', 'R', 'SQL', 'Bash'],
    },
    {
      name: 'Tools & Platforms',
      skills: ['Git', 'Docker', 'Linux', 'Jupyter', 'GPU-cluster workflows', 'ReactJS'],
    },
    {
      name: 'Languages',
      skills: ['Vietnamese (native)', 'English (C1)', 'German (B1)'],
    },
  ],
  contactEmail: 'linhph.ngo@gmail.com',
  contactMessage:
    'I am happy to discuss research in trustworthy computer vision, possible collaborations, and PhD positions. Feel free to reach out.',
};

export const researchIdeas: ResearchIdea[] = [
  {
    id: 'idea-1',
    title: 'Model-Free Controls for Explanations of Object Detectors',
    domain: 'Explainable AI',
    description:
      'Compare explanation methods with controls that never query the detector, and test them on detectors with planted cues, where the evidence is known.',
  },
  {
    id: 'idea-2',
    title: 'Minor-Inclusive Face and Person Detection Under Dataset Imbalance',
    domain: 'Computer Vision',
    description:
      'Pair face and body bounding boxes across fine-grained age demographics in RF-DETR and YOLO to evaluate demographic robustness in ethical security systems.',
  },
  {
    id: 'idea-3',
    title: 'Physics-Informed Neural Calibrator-Emulators (NEC–DINNs)',
    domain: 'Physics-Informed ML',
    description:
      'Embed SIR/SEIR compartmental dynamics into loss functions to simultaneously calibrate epidemiological parameters and emulate disease transmission trajectories.',
  },
  {
    id: 'idea-4',
    title: 'Cross-Modal Adversarial Perturbations in Vision-Language Models',
    domain: 'Adversarial Robustness',
    description:
      'Analyze how subtle visual poisoning transfers across textual representations in multimodal architectures like CLIP and develops certified defense boundaries.',
  },
  {
    id: 'idea-5',
    title: 'Multispectral UAV Semantic Segmentation for Vector Habitat Mapping',
    domain: 'Remote Sensing AI',
    description:
      'Combine near-infrared UAV imagery with specialized U-Net variants for real-time aerial vector-borne disease vector habitat detection in tropical zones.',
  },
  {
    id: 'idea-6',
    title: 'Generative Latent Manifold Interpolation for Medical Imaging',
    domain: 'Generative AI',
    description:
      'Train variational autoencoders on MedMNIST with controlled latent space constraints to generate synthetic data for rare pathological cases.',
  },
];

export const cvPipelineSteps: CVPipelineStep[] = [
  {
    id: 'step-1',
    title: 'Input Image',
    description:
      'High-resolution RGB or multispectral image captured from camera, UAV sensor, or video stream.',
    icon: '📷',
  },
  {
    id: 'step-2',
    title: 'Preprocessing & Augmentation',
    description:
      'Image normalization, resizing, color calibration, and photometric transformations to ensure uniform input dimensions.',
    icon: '⚙️',
  },
  {
    id: 'step-3',
    title: 'Feature Extraction Backbone',
    description:
      'Deep convolutional backbone (ResNet, YOLO backbone, RF-DETR transformer encoder) extracts multi-scale hierarchical feature maps.',
    icon: '🔬',
  },
  {
    id: 'step-4',
    title: 'Inference & Detection Head',
    description:
      'Task head processes spatial feature maps for bounding box regression, class probability distribution, and mask generation.',
    icon: '🧠',
  },
  {
    id: 'step-5',
    title: 'Explainability (XAI Verification)',
    description:
      'Grad-CAM, saliency maps, or perturbation attribution verify that the prediction relies on faithful object semantics rather than background artifacts.',
    icon: '🔍',
  },
  {
    id: 'step-6',
    title: 'Verified Prediction & Output',
    description:
      'Non-Maximum Suppression (NMS), confidence thresholding, and quality-verified predictions ready for production deployment.',
    icon: '✅',
  },
];

export const researchThemes: ResearchTheme[] = [
  {
    id: 'theme-1',
    title: 'Explainability and Shortcut Learning',
    description:
      'Testing explanation methods and their metrics against model-free controls and planted evidence, on object detectors and chest X-ray classifiers.',
    icon: '🔍',
    tags: ['Object Detection', 'Chest X-Rays', 'Faithfulness', 'Planted Evidence'],
  },
  {
    id: 'theme-2',
    title: 'Uncertainty and Reliability',
    description:
      'Studying how label noise shapes the uncertainty a model predicts, and how recognition performance differs across age groups.',
    icon: '🛡️',
    tags: ['Label Noise', 'Calibration', 'Age Estimation', 'DeCNeC'],
  },
  {
    id: 'theme-3',
    title: 'Physics-Informed Machine Learning',
    description:
      'Benchmarking physics-informed calibration of dengue transmission models across outbreaks.',
    icon: '⚛️',
    tags: ['PINNs', 'Dengue', 'Calibration', 'Dynamical Systems'],
  },
  {
    id: 'theme-4',
    title: 'Remote Sensing and Applied Vision',
    description:
      'Detecting small water bodies in multispectral UAV imagery to support vector control in tropical environments (Springer 2025).',
    icon: '🛰️',
    tags: ['Multispectral UAV', 'U-Net', 'Public Health', 'Springer 2025'],
  },
];

export const engineeringProcess: EngineeringStep[] = [
  {
    id: 'proc-1',
    step: '01',
    title: 'Problem Framing',
    description:
      'Translating ambiguous real-world research objectives into precise mathematical constraints, hypothesis benchmarks, and evaluation metrics.',
    icon: '🎯',
  },
  {
    id: 'proc-2',
    step: '02',
    title: 'Data & Representation',
    description:
      'Curating paired bounding-box annotations, multispectral imagery bands, and addressing dataset imbalances with systematic augmentation.',
    icon: '📊',
  },
  {
    id: 'proc-3',
    step: '03',
    title: 'Modeling & Experiments',
    description:
      'Iteratively training state-of-the-art vision architectures (YOLO, RF-DETR, U-Net, DINNs), tracking loss metrics, and benchmarking baselines.',
    icon: '🔬',
  },
  {
    id: 'proc-4',
    step: '04',
    title: 'Validation & Interpretation',
    description:
      'Auditing model behavior with post-hoc XAI tools (Grad-CAM, perturbation faithfulness, adversarial evaluation) to guarantee trustworthy decisions.',
    icon: '⚖️',
  },
  {
    id: 'proc-5',
    step: '05',
    title: 'Deployment & Reproduction',
    description:
      'Packaging code with Docker and reproducible pipelines for academic release, peer-reviewed publication, and production inference.',
    icon: '🚀',
  },
];
