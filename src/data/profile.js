export const profile = {
  name: 'Salman Faris N', email: 'salmanfaris.n@gmail.com', phone: '+91 8921301690',
  location: 'Kochi, Kerala, India', github: 'https://github.com/Salmaan-Faaris',
  linkedin: 'https://linkedin.com/in/salmaanfaaris', resume: '/documents/Salman_Faris_CV.pdf', graduation: 'April 2027',
};
export const experience = [
  {
    company: 'Aonz.ai', role: 'AI Intern', period: 'Jul 2026 — Present', location: 'Kochi', current: true,
    intro: 'Working across AI workflows, backend services, and the infrastructure that connects them.',
    contributions: [
      'Developed the backend workflow for Aadhaar masking: prepared and annotated data, trained and tested the model, and integrated inference with FastAPI.',
      'Created multilingual document-processing workflows using OCR, LLMs, prompt engineering, and validation to extract structured information from legal and financial files.',
      'Contributed to an AI voice-agent pipeline combining STT, LLMs, RAG, and TTS; implemented and tested outbound calls using self-hosted LiveKit, Plivo SIP, and Docker.',
      'Worked on containerized deployment and cloud infrastructure using Docker, Caddy, GitLab CI/CD, Terraform, AWS, Oracle Cloud, and Linux.',
    ],
    technologies: ['FastAPI', 'OCR & LLMs', 'LiveKit', 'Docker', 'Terraform', 'CI/CD'],
    references: [
      { label: 'LiveKit reference', url: 'https://docs.livekit.io/intro/overview/' },
    ],
  },
  {
    company: 'PixDynamics Pvt. Ltd.', role: 'AI Intern', period: 'May — Jun 2024', location: 'Infopark, Kochi',
    intro: 'Hands-on work with document extraction and the data behind it.',
    contributions: [
      'Developed GLiNER-based named entity recognition workflows to extract predefined entities from unstructured text.',
      'Implemented driving-license extraction with PaddleOCR and annotated object-detection datasets using LabelImg.',
    ], technologies: ['Python', 'GLiNER', 'PaddleOCR', 'LabelImg'],
    references: [
      { label: 'Internship certificate', url: '/documents/Internship Certificate.pdf' },
    ],
  },
];

// Restored from the original portfolio; no school scores were supplied.
export const schoolEducation = [
  { title: 'Higher Secondary · Class 12', institution: 'M.E.S Raja Residential School', detail: 'Science Stream', period: '2020 — 2022' },
  { title: 'Secondary School · Class 10', institution: 'MEMS International School', detail: 'School education through Class 10', period: '2010 — 2020' },
];
