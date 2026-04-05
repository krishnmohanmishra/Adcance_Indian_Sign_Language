// ============================================================
//  EDIT THIS FILE to customize your research website
// ============================================================

// -----------------------------------------------------------
//  YOUR TEAM — update names, photos, emails, bios, education
// -----------------------------------------------------------
export const TEAM = [
  {
    id: "student",
    name: "Your Full Name",           // <-- Replace
    role: "Research Student",
    dept: "Computer Science & Engineering",
    university: "Your University Name", // <-- Replace
    // photo: "/images/student.jpg",   // <-- Uncomment & add your photo to /public/images/
    photo: null,
    initials: "YN",                    // <-- Replace with your initials
    color: "#00b4d8",
    email: "your.email@university.edu",// <-- Replace
    bio: "Passionate about assistive technology and deep learning. This research is part of my final year project focused on breaking communication barriers for approximately 63 million hearing-impaired individuals in India.",
    education: [
      {
        degree: "B.Tech / M.Tech in Computer Science & Engineering",
        institution: "Your University Name",
        year: "2020 – 2024",
      },
      {
        degree: "Higher Secondary (XII) – Science (PCM)",
        institution: "Your School / Junior College Name",
        year: "2020",
      },
    ],
  },
  {
    id: "professor",
    name: "Prof. Full Name",           // <-- Replace
    role: "Project Guide / Professor",
    dept: "Department of Computer Science & Engineering",
    university: "Your University Name", // <-- Replace
    // photo: "/images/professor.jpg", // <-- Uncomment & add professor's photo to /public/images/
    photo: null,
    initials: "PN",                    // <-- Replace with professor's initials
    color: "#2d9e70",
    email: "professor@university.edu", // <-- Replace
    bio: "Expert in Computer Vision and Machine Learning with 15+ years of research experience. Committed to guiding impactful research that addresses real-world social challenges through innovative AI solutions.",
    education: [
      {
        degree: "Ph.D. in Computer Science",
        institution: "XYZ University",
        year: "2005",
      },
      {
        degree: "M.Tech in Artificial Intelligence & Machine Learning",
        institution: "ABC University",
        year: "2001",
      },
      {
        degree: "B.E. in Electronics & Communication",
        institution: "DEF College of Engineering",
        year: "1999",
      },
    ],
  },
];

// -----------------------------------------------------------
//  PAPER INFO — update with your actual research details
// -----------------------------------------------------------
export const PAPER_INFO = {
  title: "Indian Sign Language Recognition Using Deep Learning",
  subtitle: "Bridging Communication Gaps for the Deaf & Mute Community",
  journal: "International Journal of Computer Science & Engineering", // <-- Replace
  conference: "",   // e.g. "IEEE ICCCNT 2024" — leave empty if journal paper
  year: "2024",
  doi: "10.XXXX/XXXXXX",             // <-- Replace with actual DOI
  keywords: [
    "Indian Sign Language",
    "Convolutional Neural Network",
    "Computer Vision",
    "Gesture Recognition",
    "Assistive Technology",
    "Deep Learning",
    "Real-time Recognition",
  ],
  abstract: `This research presents a novel approach to recognizing Indian Sign Language (ISL) gestures using Convolutional Neural Networks (CNN). The proposed system captures hand gestures through a standard webcam and classifies them into corresponding alphabets and words of the ISL vocabulary. We curated a dataset of over 10,000 images spanning 36 ISL classes (A–Z and 0–9), achieving a recognition accuracy of 94.7% on the test set. The system operates in real-time with an average inference time of 23ms per frame, making it practical for live communication assistance. This work aims to reduce the communication barriers faced by approximately 63 million hearing-impaired individuals in India by providing an accessible, low-cost, software-only solution that requires no specialized hardware.`,

  // Key result metrics shown on homepage
  results: [
    { metric: "Accuracy",   value: "94.7%", desc: "On test dataset" },
    { metric: "Precision",  value: "93.2%", desc: "Weighted average" },
    { metric: "Recall",     value: "94.1%", desc: "Macro average" },
    { metric: "Inference",  value: "23 ms", desc: "Per frame (real-time)" },
    { metric: "Dataset",    value: "10K+",  desc: "Training images" },
    { metric: "Classes",    value: "36",    desc: "ISL alphabets & digits" },
  ],

  // Step-by-step research methodology
  methodology: [
    {
      step: "01",
      title: "Data Collection",
      desc: "Captured 10,000+ hand gesture images from 50 diverse subjects across varied lighting and background conditions, covering all 36 ISL classes (A–Z, 0–9).",
    },
    {
      step: "02",
      title: "Preprocessing",
      desc: "Applied skin segmentation, background subtraction, histogram equalization, and data augmentation (rotation, flipping, zoom) to enhance dataset quality and generalization.",
    },
    {
      step: "03",
      title: "CNN Architecture",
      desc: "Designed a custom 7-layer CNN with Conv2D, MaxPooling, Batch Normalization, and Dropout layers — optimized for ISL gesture classification on limited compute.",
    },
    {
      step: "04",
      title: "Training & Validation",
      desc: "Trained on 80% data split using the Adam optimizer with cross-entropy loss, achieving convergence within 50 epochs. Validation on 10% split monitored for overfitting.",
    },
    {
      step: "05",
      title: "Real-time Inference",
      desc: "Integrated OpenCV pipeline for live webcam feed processing, with sliding-window hand segmentation and smoothed temporal prediction for stable output.",
    },
    {
      step: "06",
      title: "Evaluation",
      desc: "Evaluated on 10% held-out test set achieving 94.7% accuracy with a full confusion matrix analysis and comparison against prior ISL recognition benchmarks.",
    },
  ],
};

// -----------------------------------------------------------
//  ISL SIGNS — shown in the interactive demo on homepage
//  Add more letters/words as needed
// -----------------------------------------------------------
export const ISL_SIGNS = [
  { letter: "A", gesture: "✊", description: "Closed fist, thumb placed beside index finger" },
  { letter: "B", gesture: "🖐️", description: "Four fingers extended upward, thumb tucked inward" },
  { letter: "C", gesture: "🤏", description: "Curved hand forming a C-shape, fingers together" },
  { letter: "D", gesture: "☝️", description: "Index finger pointing up, others curled to thumb" },
  { letter: "E", gesture: "✋", description: "All fingers bent at knuckles toward palm" },
  { letter: "F", gesture: "👌", description: "Index & thumb touching forming a circle, others up" },
  { letter: "G", gesture: "👈", description: "Index & thumb pointing sideways horizontally" },
  { letter: "H", gesture: "🤞", description: "Index & middle fingers extended horizontally side-by-side" },
  { letter: "I", gesture: "🤙", description: "Pinky finger extended upward, others curled" },
  { letter: "J", gesture: "✌️", description: "J shape traced in air with pinky, same start as I" },
  { letter: "K", gesture: "🖖", description: "Index and middle up with thumb between them" },
  { letter: "L", gesture: "👆", description: "L-shape: thumb horizontal, index finger vertical" },
  { letter: "M", gesture: "✊", description: "Three fingers folded over thumb" },
  { letter: "N", gesture: "✌️", description: "Two fingers folded over thumb" },
  { letter: "O", gesture: "👌", description: "All fingers curved to meet thumb forming O-shape" },
  { letter: "P", gesture: "🤙", description: "Middle finger pointing down, index and thumb out" },
];

// -----------------------------------------------------------
//  EXAMPLE ISL SENTENCES shown on homepage
// -----------------------------------------------------------
export const EXAMPLE_SENTENCES = [
  {
    isl:     "NAMASTE + I + NAME + WHAT",
    meaning: "Hello! What is your name?",
    emoji:   "👋",
    context: "Common greeting used in daily conversation",
  },
  {
    isl:     "HELP + ME + PLEASE",
    meaning: "Please help me",
    emoji:   "🙏",
    context: "Emergency or assistance request",
  },
  {
    isl:     "WATER + WANT + I",
    meaning: "I want water",
    emoji:   "💧",
    context: "Basic needs communication",
  },
  {
    isl:     "HAPPY + TODAY + I",
    meaning: "I am happy today",
    emoji:   "😊",
    context: "Expressing emotions",
  },
  {
    isl:     "SCHOOL + GO + I",
    meaning: "I am going to school",
    emoji:   "🏫",
    context: "Describing daily activities",
  },
  {
    isl:     "DOCTOR + NEED + I + URGENT",
    meaning: "I urgently need a doctor",
    emoji:   "🏥",
    context: "Medical emergency communication",
  },
];

// -----------------------------------------------------------
//  STATS — facts shown in the community impact section
// -----------------------------------------------------------
export const IMPACT_STATS = [
  { value: "63M+",  label: "Hearing-impaired individuals in India" },
  { value: "3.6M+", label: "People use ISL as primary language" },
  { value: "500+",  label: "ISL signs in standard vocabulary" },
  { value: "94.7%", label: "Recognition accuracy achieved" },
];
