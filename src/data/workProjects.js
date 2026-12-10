import haajarPreview from '../assets/images/haajar-session.png'
import healthRiskPreview from '../assets/images/health-risk-dashboard.png'
import koonHousePreview from '../assets/images/koon-house-preview.webp'

export const workProjects = [
  {
    id: 'haajar',
    name: 'Haajar',
    category: 'Lab attendance system',
    description: 'A desktop kiosk that records lab check-in and check-out from QR codes or barcodes. Faculty can schedule sessions, filter attendance records, and export them to Excel or PDF.',
    contribution: 'Built session management, the scanner workflow, registry exports, and login with per-user data access.',
    technologies: ['Python', 'Tkinter', 'SQLAlchemy', 'OpenCV'],
    preview: { src: haajarPreview, alt: 'Haajar desktop app showing the lab session setup screen' },
    repository: 'https://github.com/adithyadev75/haajar-app',
  },
  {
    id: 'health-risk-assessment',
    name: 'Health Risk Assessment',
    category: 'Machine learning',
    status: 'Academic prototype',
    description: 'An academic project that compares decision tree, random forest, and XGBoost classifiers on a shared heart-disease risk dataset. It also explores K-means clustering in Weka and presents model evaluation in a Streamlit dashboard.',
    contribution: 'Contributed the decision tree training and evaluation notebook.',
    technologies: ['Python', 'scikit-learn', 'XGBoost', 'Weka', 'Streamlit'],
    preview: { src: healthRiskPreview, alt: 'Streamlit dashboard comparing the three classifiers on the project test set' },
    repository: 'https://github.com/adithyadev75/Health-Risk-Assessment-ML',
  },
  {
    id: 'voteease',
    name: 'VoteEase',
    category: 'College election management',
    description: 'A web application with separate student and administrator sign-ins, candidate applications, digital ballots, and election results. The SQL schema stores elections, positions, candidates, votes, and result snapshots.',
    contribution: 'Built the admin interface for managing students, candidates, departments, elections, and results.',
    technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    repository: 'https://github.com/adithyadev75/college-online-voting-system',
  },
  {
    id: 'the-koon-house',
    name: 'The Koon House',
    category: 'Storefront',
    status: 'Live',
    description: 'A responsive storefront for a mushroom grower. Customers can browse harvests and grow kits, build a cart, and start an order through WhatsApp.',
    technologies: ['HTML', 'Tailwind CSS', 'JavaScript'],
    preview: { src: koonHousePreview, alt: 'The Koon House storefront homepage' },
    repository: 'https://github.com/adithyadev75/koonhouse',
    demo: 'https://koonhouse.vercel.app/',
  },
]
