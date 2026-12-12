import haajarPreview from '../assets/images/haajar-session.png'
import healthRiskPreview from '../assets/images/health-risk-dashboard.png'
import koonHousePreview from '../assets/images/koon-house-preview.webp'

export const completedProjects = [
  {
    id: 'haajar',
    name: 'Haajar App',
    category: 'Lab attendance system',
    summary: 'QR check-ins for campus labs.',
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
    summary: 'Compares heart disease risk models.',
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
    summary: 'Digital ballots and election results.',
    description: 'A web application with separate student and administrator sign-ins, candidate applications, digital ballots, and election results. The SQL schema stores elections, positions, candidates, votes, and result snapshots.',
    contribution: 'Built the admin interface for managing students, candidates, departments, elections, and results.',
    technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    repository: 'https://github.com/adithyadev75/college-online-voting-system',
  },
]

export const ongoingProjects = [
  {
    id: 'neurosleep',
    name: 'Neurosleep',
    category: 'Sleep',
    summary: 'An ongoing project focused on sleep.',
  },
  {
    id: 'the-koon-house',
    name: 'The Koon House',
    category: 'Storefront',
    summary: 'Shop mushrooms and grow kits.',
    status: 'Live',
    description: 'A responsive storefront for a mushroom grower. Customers can browse harvests and grow kits, build a cart, and start an order through WhatsApp.',
    technologies: ['HTML', 'Tailwind CSS', 'JavaScript'],
    preview: { src: koonHousePreview, alt: 'The Koon House storefront homepage' },
    repository: 'https://github.com/adithyadev75/koonhouse',
    demo: 'https://koonhouse.vercel.app/',
  },
  {
    id: 'weather-aware-aqi-forecasting',
    name: 'Weather-Aware AQI Forecasting',
    category: 'Air quality',
    summary: 'Forecasting air quality using weather data.',
  },
]
