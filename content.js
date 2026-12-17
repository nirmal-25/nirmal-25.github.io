/*
 * ============================================================
 *  content.js  --  EVERYTHING ON THE SITE LIVES IN THIS FILE
 * ============================================================
 *  Edit text here, save, refresh the browser. No build step.
 *  - Plain strings. You may use simple HTML inside strings
 *    (<strong>, <em>, <a href="...">) if you want.
 *  - To hide an item without deleting it, comment it out with // or /* ... *\/.
 *  - Order on the page = order in the arrays below.
 */
window.SITE = {
  /* ---------- Identity ---------- */
  name: "Nirmal Amirthalingam",
  shortName: "Nirmal",
  role: "Senior Data Engineer",
  location: "Chicago, IL",
  email: "nirmalamirth99@gmail.com",
  photo: "assets/img/nirmal.jpg",
  resume: "assets/Resume_NirmalAmirthalingam.pdf",
  links: {
    linkedin: "https://www.linkedin.com/in/nirmal-amirth/",
    github: "https://github.com/nirmal-25",
  },

  /* ---------- Hero ---------- */
  availability:
    "Open to Forward Deployed, AI, Data Engineering and Data Science roles",
  headline:
    "I build production data pipelines and automation for healthcare, and own them end to end.",
  intro: [
    "I'm a Senior Data Engineer at Scriptology, where I'm the sole data engineer behind a clinical medication-management platform. I own the pipelines that bring EMR, pharmacy and claims data in over FHIR, HL7 v2 and C-CDA, the automation that onboards patients and schedules pharmacist consults, and the quality gates that decide what reaches care teams.",
    "Before that I built clinical ETL and hospitalization-risk models at RxLive, and did deep-learning research on document AI at Virginia Tech, where I did my master's in computer engineering.",
  ],

  /* ---------- Impact strip (shown under the intro) ----------
   * Hidden while the list is empty. To bring it back, uncomment the lines.
   */
  metrics: [
    // { value: "~80%", label: "of manual onboarding work hours removed by automation" },
    // { value: "65M+", label: "rows in a production medication-history table I maintain" },
    // { value: "125K+", label: "patients covered by clinical and claims ETL across 14 organizations" },
    // { value: "50K", label: "theses served by a document-AI search system" },
  ],

  /* ---------- Selected work (case studies) ----------
   * context = the problem, built = what you did, outcome = the result
 *   (a string, or a list of strings for several outcome lines).
   * featured: true makes the card span the full width.
   * image (optional) shows a picture on the left of a featured card.
   */
  work: [
    {
      featured: true,
      tag: "Automation · Scriptology",
      title: "Population operations, without the spreadsheets",
      context:
        "The operations team onboarded patients, reconciled who had joined or left, and booked pharmacist consults from CSVs they edited by hand.",
      built:
        "Automated that weekday workflow for the largest program on the platform, about 470,000 patients. Inbound rosters are reconciled for who is new, changed or gone, patients are deactivated and reactivated, and a current panel is passed to onboarding and consult booking.",
      outcome: [
        "Roughly 70-80% of the manual work hours removed.",
        "Consult booking runs off the reconciled panel instead of a hand-edited spreadsheet.",
      ],
      stack: ["Python", "SQL", "AWS"],
    },
    {
      tag: "Data platform · Scriptology",
      title: "Two cloud migrations with quality gates",
      context:
        "Production pipelines behind risk scoring, list processing and clinical exports had to keep running while the platform moved clouds, twice.",
      built:
        "Moved list processing from AWS to Azure Function Apps and Logic Apps, then re-platformed the clinical export to AWS on ECS Fargate (CloudFormation, EventBridge, S3, Secrets Manager, CloudWatch). The weekday job writes the clinical files only when medication-history coverage holds. Below 80% it fails closed, before care or billing can use the file.",
      outcome: [
        "Risk scoring and list processing stayed available through the move to Azure.",
        "Patient selection stops when medication-history coverage drops below 80%.",
      ],
      stack: ["AWS", "Azure", "ECS Fargate", "CloudFormation", "EventBridge"],
    },
    {
      tag: "Machine learning · RxLive",
      title: "Hospitalization-risk scores in pharmacist scheduling",
      context:
        "Pharmacists needed to know which patients to call first, and customer teams needed the same ranking in the dashboards they already used.",
      built:
        "Worked with the data science lead to put XGBoost hospitalization-risk and risk-reduction scores into production. I maintained the scoring pipeline, joined the scores to the office-visit workflow I built for recurring consults, and published them on customer-facing Domo dashboards. Selection also follows program rules such as HEDIS adherence and office-visit type.",
      outcome: [
        "Recurring pharmacist consultations are scheduled from the risk score and the office-visit workflow.",
        "Business users read the same scores on production Domo dashboards.",
      ],
      stack: ["Python", "XGBoost", "SQL", "Domo"],
    },
    {
      featured: true,
      tag: "Document AI · Virginia Tech",
      title: "Parsing 50K theses into searchable structure",
      image: "assets/img/projects/etd.jpg",
      context:
        "Virginia Tech's electronic theses and dissertations were PDFs with no machine-readable structure for figures or text regions.",
      built:
        "An end-to-end layout pipeline with YOLOv7 and Faster R-CNN (Detectron2) that parses detections into structured XML, served through PostgreSQL APIs and a Dockerized retrieval and search service with CI/CD.",
      outcome:
        "Text and figure regions from up to 50K theses became structured data that the repository's retrieval and search system could serve.",
      stack: ["PyTorch", "YOLOv7", "Detectron2", "Transformers", "Docker", "PostgreSQL"],
    },

    /* ---- Parked for later (uncomment to show) ----
    {
      tag: "Agentic AI · Scriptology",
      title: "Agentic roster ingestion and a clinical rules engine",
      context: "Payer roster reconciliation, onboarding and deactivation ran through notebooks, one file at a time.",
      built: "An agentic ingestion workflow and a clinical rules engine with a FastAPI backend and React front end.",
      outcome: "Notebook-driven roster work replaced by a repeatable service.",
      stack: ["Python", "FastAPI", "React", "Agentic workflows"],
    },
    {
      tag: "Data at scale · Scriptology",
      title: "Keeping a 65M-row medication history trustworthy",
      context: "A Surescripts medication-history table (RxNorm, NCPDP) inside a 200+ table production clinical database kept growing.",
      built: "Archival, deduplication and reconciled deletes, alongside daily list-processing jobs on AWS (S3, Glue, Lambda, EventBridge) for datasets up to 70M rows.",
      outcome: "Medication lists and model features hold their quality as history grows.",
      stack: ["SQL", "PostgreSQL", "AWS Glue", "Lambda", "Surescripts"],
    },
    */
  ],

  /* ---------- Experience ----------
   * `roles` lets one company show several titles (one line each).
   * Optional `show: N` hides bullets after the Nth behind a "more" toggle.
   */
  experience: [
    {
      company: "Scriptology",
      location: "Atlanta, GA (Remote)",
      roles: [{ title: "Senior Data Engineer", dates: "Sep 2024 – Present" }],
      bullets: [
        "Sole data engineer for a clinical medication-management platform, ingesting EMR, Surescripts and Health Gorilla data over FHIR, HL7 v2 and C-CDA.",
        "Maintain a 65M+ row medication-history table in a 200+ table production clinical database.",
      ],
    },
    {
      company: "RxLive",
      location: "St. Petersburg, FL (Remote)",
      roles: [{ title: "Data Engineer", dates: "Jul 2023 – Sep 2024" }],
      bullets: [
        "Automated ETL for 7+ clinical and claims file types across 14 healthcare organizations and 125K+ patients.",
        "Ran a difference-in-differences analysis of adverse drug events, associated with a 15% reduction in readmissions.",
      ],
    },
    {
      company: "Virginia Tech · Digital Library Research Laboratory",
      location: "Blacksburg, VA",
      roles: [{ title: "Deep Learning Researcher", dates: "Aug 2022 – May 2023" }],
      bullets: [
        "Applied transformer-based document understanding and self-supervised text-image pre-training to the lab's thesis corpus.",
      ],
    },
    {
      company: "AreaProbe",
      location: "Washington, DC",
      roles: [{ title: "Machine Learning Intern", dates: "May 2022 – Aug 2022" }],
      bullets: [
        "Deployed a YOLOv5 detection and tracking model on 35 live camera feeds, paired with a gunshot-audio detector for real-time alerts.",
      ],
    },
    {
      company: "Virginia Tech · Electrical and Computer Engineering",
      location: "Blacksburg, VA",
      roles: [{ title: "Graduate Teaching Assistant", dates: "Aug 2021 – May 2023" }],
      bullets: [
        "TA for Digital Image Processing, Advanced Computer Vision, and AI Innovation and Machine Learning.",
      ],
    },
    {
      company: "Makerdemy",
      location: "Chennai, India",
      roles: [{ title: "IoT Intern", dates: "Jan 2021 – May 2021" }],
      bullets: [
        "Built an openHAB and MQTT home-automation system on ESP32 and Raspberry Pi boards.",
      ],
    },
  ],

  /* ---------- Projects ----------
   * type drives the filter chips. image (optional) shows a picture on the card;
   * imagePosition (optional, e.g. "top") picks which part of the picture to keep.
   * wide: true makes the tile two columns wide (picture left, text right).
   * linkLabel (optional) adds a text link to `url` at the bottom of the tile.
   */
  projects: [
    {
      title: "CarePulse: Predicting Patient Fall Risk",
      wide: true,
      type: ["AI/ML", "Data"],
      year: "2025",
      image: "assets/img/projects/carepulse.jpg",
      desc: "Falls are a leading cause of injury in hospitals, and they lengthen stays and delay discharge. Most hospitals still score fall risk with static checklists like the Morse Fall Scale, which ignore what is already in the EHR. CarePulse predicts fall risk and length of stay from those hidden signals: blood-pressure volatility, polypharmacy, opioid dose, therapy delays and prior falls, trained on the MU clinical falls dataset (about 50K patients, 1.5M encounters). SHAP turns each prediction into plain-language reasons, and the results are served through a FastAPI service, a Streamlit dashboard, an LLM assistant that answers patient-specific questions, and a patient-portal mock-up for clinicians.",
      stack: ["Python", "XGBoost", "scikit-learn", "SHAP", "Clinical-BERT", "Dask", "FastAPI", "Streamlit", "LangChain", "Ollama (Mistral)"],
      github: "",
      // Paste the Google Drive share link for the demo screenshots here:
      url: "",
      linkLabel: "Demo screenshots",
    },
    {
      title: "Text-to-Image GANs",
      type: ["AI/ML"],
      year: "2022",
      image: "assets/img/projects/text-to-image-gan.jpg",
      imagePosition: "top",
      desc: "A lightweight text-to-image GAN using deep fusion and text-guided image manipulation to cut parameters, evaluated on COCO and CUB with FID and IS.",
      stack: ["PyTorch", "GANs", "COCO", "CUB"],
      github: "https://github.com/nirmal-25/Text-to-Image-GAN",
      url: "",
    },
    {
      title: "Feature-based Monocular Visual Odometry",
      type: ["Vision"],
      year: "2021",
      image: "assets/img/projects/visual-odometry.jpg",
      desc: "A simplified monocular VO pipeline comparing feature detector-descriptors (ORB, BRISK, SURF, FAST, SIFT) on the KITTI benchmark.",
      stack: ["OpenCV", "SIFT", "SLAM", "KITTI"],
      github: "https://github.com/nirmal-25/Feature-based-Monocular-Visual-Odometry",
      url: "https://nirmal-25.github.io/Feature-based-Monocular-Visual-Odometry/",
    },
    {
      title: "Advanced Driver Assistance Systems",
      type: ["Vision"],
      year: "2020",
      image: "assets/img/projects/adas.jpg",
      desc: "Bachelor's thesis: one training pipeline for traffic-light detection, traffic-sign detection and stereo-vision distance estimation across 3 datasets and 50+ classes.",
      stack: ["TensorFlow", "Faster R-CNN", "YOLO", "SGBM"],
      github: "https://github.com/nirmal-25/Advanced-Driver-Assistance-Systems-ADAS",
      url: "",
    },
    {
      title: "Trending YouTube Video Analytics",
      type: ["Data"],
      year: "2022",
      image: "assets/img/projects/youtube-analytics.jpg",
      imagePosition: "left top",
      desc: "Sentiment on trending videos across countries: raw JSON preprocessed with AWS Lambda and Spark, loaded to S3 with Glue ETL, visualized in D3.js, Tableau and QuickSight.",
      stack: ["Spark", "AWS Glue", "Lambda", "D3.js", "Tableau"],
      github: "https://github.com/nirmal-25/YouTube-Analytics-and-Sentiment-Analysis",
      url: "",
    },
    {
      title: "Few-Shot Learning in Non-Euclidean Space",
      type: ["AI/ML"],
      year: "2022",
      desc: "Few-shot image classification in non-Euclidean space, comparing Stiefel, hyperbolic and Riemannian optimizers on Omniglot and mini-ImageNet.",
      stack: ["PyTorch", "TensorFlow", "Meta-learning"],
      github: "https://github.com/nirmal-25/Few-Shot-Classification-Meta",
      url: "",
    },
    {
      title: "Image Captioning with RNNs",
      type: ["AI/ML", "Vision"],
      year: "2021",
      desc: "An LSTM captioning model on VizWiz-Captions using GloVe embeddings and an ImageNet-pretrained Inception V3.",
      stack: ["TensorFlow", "LSTM", "GloVe"],
      github: "https://github.com/nirmal-25/Image-Captioning-RNN",
      url: "",
    },
    {
      title: "Multiresolution CNNs for Video Classification",
      type: ["AI/ML", "Vision"],
      year: "2021",
      desc: "Video classification on Sports-1M with a multiresolution CNN that speeds up training without losing important information.",
      stack: ["TensorFlow", "Keras", "Sports-1M"],
      github: "https://github.com/nirmal-25/Multi-Res-CNN",
      url: "https://drive.google.com/file/d/1n2KZ_OYeLOjsug2Xxu1PU89S4t61TeWJ/view",
    },
    {
      title: "UHF RFID Sterile Garment Tracking",
      type: ["IoT/Hardware"],
      year: "2019",
      desc: "Led a team of six to win the Smart India Hackathon 2019, earning a 10 lakh INR incubation grant under Sanofi.",
      stack: ["RFID", "ESP8266", "nRF24L01"],
      github: "",
      url: "https://drive.google.com/file/d/14tZWhhqBOTfrWrfwQgtUMuzqx5tljV59/view",
    },
  ],

  /* ---------- Publications ---------- */
  publications: [
    {
      title: "Evaluating the Scalability of a Multi-Object Detector Trained with Multiple Datasets",
      venue: "IEEE",
      date: "May 2021",
      url: "https://ieeexplore.ieee.org/document/9432350",
    },
    {
      title: "A Combined Wavelet and Variational Mode Decomposition Approach for Denoising Texture Images",
      venue: "Springer, CVIP 2020 (CCIS vol. 1377)",
      date: "Dec 2020",
      url: "https://link.springer.com/chapter/10.1007/978-981-16-1092-9_5",
    },
    {
      title: "A Comparative Study between State-of-the-Art Object Detectors for Traffic Light Detection",
      venue: "IEEE ic-ETITE 2020",
      date: "Feb 2020",
      url: "https://ieeexplore.ieee.org/document/9077813",
    },
  ],

  /* ---------- Skills ---------- */
  skills: [
    { group: "Languages", items: ["Python", "SQL", "Spark SQL", "TypeScript", "JavaScript", "Shell"] },
    { group: "AI / ML", items: ["LLMs", "RAG", "Agentic workflows", "Transformers", "PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "Detectron2", "OpenCV"] },
    { group: "Data", items: ["Spark", "PySpark", "Airflow", "Kafka", "dbt", "Snowflake", "Redshift", "Databricks", "PostgreSQL", "MySQL", "MongoDB"] },
    { group: "AWS", items: ["S3", "Glue", "Lambda", "EventBridge", "ECS Fargate", "CloudFormation", "CloudWatch", "SageMaker", "RDS", "Athena", "SQS"] },
    { group: "Azure", items: ["Functions", "Logic Apps", "Data Factory", "ADLS Gen2", "ML Studio"] },
    { group: "Backend & DevOps", items: ["FastAPI", "Flask", "React", "Docker", "CI/CD", "Git", "GitHub", "GitLab"] },
    { group: "Healthcare data", items: ["FHIR", "HL7 v2", "C-CDA", "Surescripts", "Health Gorilla", "RxNorm", "NCPDP", "HEDIS", "Medicare claims"] },
    { group: "Analytics & BI", items: ["Domo", "Tableau", "Power BI", "QuickSight", "D3.js"] },
  ],

  /* ---------- Education & credentials ---------- */
  education: [
    {
      school: "Virginia Tech",
      degree: "Master of Engineering, Computer Engineering",
      detail: "GPA 3.96 / 4 · Advanced ML, Deep Learning, Computer Vision, Data Analytics, Information Retrieval",
      dates: "2021 – 2023",
    },
    {
      school: "Amrita Vishwa Vidyapeetham",
      degree: "Bachelor of Technology, Electronics Engineering",
      detail: "GPA 8.57 / 10 · Image Processing, Pattern Recognition, Soft Computing, Optimization Techniques",
      dates: "2016 – 2020",
    },
  ],
  // Each credential: { text, url }. Leave url "" for no link.
  credentials: [
    { text: "AWS Certified Cloud Practitioner", url: "https://cp.certmetrics.com/amazon/en/public/verify/credential/55b5279149d64cb79db23be0f8c77bb6" },
    { text: "Winner, Smart India Hackathon 2019", url: "https://drive.google.com/file/d/1m76CQKyKU6ZZ80ql2kz16JW1PsXJvUkp/view" },
    { text: "Introduction to openHAB 3.0 (Udemy, Teachable)", url: "https://www.udemy.com/course/introduction-to-openhab-3/" },
  ],

  /* ---------- Contact ---------- */
  contactBlurb: "Feel free to reach out via mail or LinkedIn!",
};
