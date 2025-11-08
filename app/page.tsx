'use client'

import { useState } from 'react'

interface ProjectIdea {
  title: string
  emoji: string
  tagline: string
  description: string
  techStack: string[]
  features: string[]
  innovationScore: number
  marketPotential: string
  challenges: string
}

const domains = [
  'Intelligence Artificielle',
  'Blockchain & Web3',
  'IoT & Hardware',
  'AR/VR/Metaverse',
  'BioTech & HealthTech',
  'FinTech',
  'CleanTech & Environnement',
  'EdTech',
  'Quantum Computing',
  'Robotique'
]

const complexities = [
  'Proof of Concept',
  'MVP Innovant',
  'Entreprise Scalable',
  'Research Breakthrough'
]

const projectTemplates = {
  'Intelligence Artificielle': [
    {
      title: 'Neural Dream Architect',
      emoji: '🧠',
      tagline: 'Créez des architectures neuronales par intention naturelle',
      description: 'Une plateforme qui utilise des LLMs pour générer automatiquement des architectures de réseaux neuronaux optimisées basées sur une description en langage naturel du problème. Le système teste et affine automatiquement les architectures via AutoML et evolutionary algorithms.',
      techStack: ['PyTorch', 'Transformers', 'Ray', 'MLflow', 'FastAPI', 'React', 'WebGPU'],
      features: [
        'Génération d\'architecture par prompt naturel',
        'Optimisation automatique via NAS (Neural Architecture Search)',
        'Visualisation interactive des réseaux',
        'Benchmarking automatique multi-datasets',
        'Export vers tous les frameworks majeurs',
        'Marketplace d\'architectures communautaires'
      ],
      innovationScore: 92,
      marketPotential: 'Démocratiser le deep learning pour les non-experts tout en accélérant la recherche pour les experts. Marché potentiel: équipes ML en entreprise, chercheurs, startups AI-first.',
      challenges: 'Optimisation computationnelle, garantir la qualité des architectures générées, gérer la diversité des use cases.'
    },
    {
      title: 'Cognitive Memory Mesh',
      emoji: '🕸️',
      tagline: 'Réseau de mémoire distribuée pour systèmes multi-agents',
      description: 'Infrastructure de mémoire partagée pour agents IA permettant l\'apprentissage collectif et la coordination. Utilise des embeddings vectoriels et des graphs de connaissances pour créer une "mémoire collective" accessible par tous les agents.',
      techStack: ['Vector DB (Qdrant)', 'Neo4j', 'Redis', 'gRPC', 'Kubernetes', 'Temporal', 'TypeScript'],
      features: [
        'Stockage de mémoire vectorielle distribuée',
        'Sync en temps réel entre agents',
        'Graph de connaissances évolutif',
        'Mécanismes d\'oubli sélectif',
        'APIs de consensus multi-agents',
        'Dashboard de visualisation de pensées collectives'
      ],
      innovationScore: 95,
      marketPotential: 'Critical pour les systèmes multi-agents autonomes. Applications: smart cities, supply chain autonome, gaming NPCs, assistants collaboratifs.',
      challenges: 'Scalabilité, consistency vs availability, gestion des conflits de connaissances, privacy entre agents.'
    }
  ],
  'Blockchain & Web3': [
    {
      title: 'Zero-Knowledge Reputation Oracle',
      emoji: '🔐',
      tagline: 'Réputation vérifiable sans révéler l\'identité',
      description: 'Protocole utilisant les ZK-SNARKs pour permettre aux utilisateurs de prouver leur réputation cross-platform sans révéler leur identité ou historique. On-chain reputation score basé sur des preuves vérifiables de comportements hors-chain.',
      techStack: ['Circom', 'Noir', 'Solidity', 'The Graph', 'IPFS', 'Next.js', 'ethers.js', 'Polygon'],
      features: [
        'Agrégation de réputation multi-plateformes',
        'Preuves ZK de comportements positifs',
        'Smart contracts de vérification on-chain',
        'Marketplace de credentials',
        'Intégration OAuth 2.0 pour sources de données',
        'API pour dApps'
      ],
      innovationScore: 94,
      marketPotential: 'Révolutionner l\'identité décentralisée. Applications: DeFi lending, DAOs governance, hiring platforms, social networks.',
      challenges: 'Complexité des circuits ZK, gas costs, adoption par les plateformes existantes, standardisation.'
    },
    {
      title: 'Autonomous DAO Coordinator',
      emoji: '🤖',
      tagline: 'Agent IA autonome pour gestion de DAO',
      description: 'Agent autonome qui analyse, propose et exécute des décisions pour une DAO basé sur les objectifs définis par la communauté. Utilise RL pour apprendre les préférences de gouvernance et optimiser la trésorerie.',
      techStack: ['Hardhat', 'OpenZeppelin', 'Chainlink', 'Python', 'TensorFlow', 'Subgraph', 'React'],
      features: [
        'Analyse automatique des propositions',
        'Optimisation de trésorerie via RL',
        'Détection d\'anomalies dans la gouvernance',
        'Simulation de votes et impacts',
        'Auto-exécution de décisions approuvées',
        'Reporting transparent on-chain'
      ],
      innovationScore: 91,
      marketPotential: 'Augmenter l\'efficacité des DAOs. Cible: protocoles DeFi, investment DAOs, protocol gouvernance.',
      challenges: 'Trust et sécurité, alignment avec volonté humaine, regulatory compliance, smart contract risks.'
    }
  ],
  'IoT & Hardware': [
    {
      title: 'Edge Intelligence Swarm',
      emoji: '📡',
      tagline: 'Réseau auto-organisé d\'appareils IoT intelligents',
      description: 'Plateforme permettant aux devices IoT de former des réseaux mesh intelligents qui s\'auto-organisent, partagent le compute, et prennent des décisions distribuées. Chaque device a un mini-LLM et communique via protocole custom.',
      techStack: ['Rust', 'TinyML', 'MQTT', 'LoRaWAN', 'EdgeDB', 'Tauri', 'WebAssembly', 'TensorFlow Lite'],
      features: [
        'Auto-découverte et formation de mesh networks',
        'Compute distribué sur edge devices',
        'Consensus distribué pour décisions',
        'Federated learning entre devices',
        'Protocole de communication ultra-low power',
        'Orchestration depuis cloud ou local'
      ],
      innovationScore: 93,
      marketPotential: 'Smart buildings, agriculture de précision, disaster response, environmental monitoring. Énorme potentiel B2B.',
      challenges: 'Power consumption, hétérogénéité des devices, security, latence de consensus.'
    }
  ],
  'AR/VR/Metaverse': [
    {
      title: 'Neural Reality Bridge',
      emoji: '🌐',
      tagline: 'Synchronisation d\'espaces virtuels via ondes cérébrales',
      description: 'Interface BCI (Brain-Computer Interface) qui permet de synchroniser des expériences VR/AR entre utilisateurs via l\'activité cérébrale. Crée des espaces partagés où les intentions et émotions influencent l\'environnement virtuel.',
      techStack: ['Unity', 'OpenBCI', 'Python', 'TensorFlow', 'WebRTC', 'Node.js', 'Three.js', 'WebXR'],
      features: [
        'Lecture d\'ondes cérébrales en temps réel',
        'Traduction EEG vers actions VR',
        'Synchronisation multi-utilisateurs',
        'Environnements réactifs aux émotions',
        'APIs pour créateurs de contenu',
        'Mode passthrough AR avec overlays neuronaux'
      ],
      innovationScore: 96,
      marketPotential: 'Nouveau paradigme d\'interaction. Applications: thérapie, meditation, creative collaboration, gaming immersif.',
      challenges: 'Précision BCI, latence, accessibilité hardware, regulatory (medical device?), privacy des pensées.'
    }
  ],
  'BioTech & HealthTech': [
    {
      title: 'Protein Folding Simulator',
      emoji: '🧬',
      tagline: 'Simulation et design de protéines en temps réel',
      description: 'Plateforme de simulation moléculaire utilisant des modèles d\'IA (AlphaFold-like) combinés avec molecular dynamics pour permettre le design interactif de protéines thérapeutiques. Interface 3D immersive pour manipuler les structures.',
      techStack: ['Python', 'PyTorch', 'OpenMM', 'RDKit', 'PostgreSQL', 'FastAPI', 'Three.js', 'WebGPU'],
      features: [
        'Prédiction de structure en secondes',
        'Simulation de dynamics moléculaires',
        'Design interactif de binders',
        'Scoring automatique de stabilité',
        'Prédiction d\'interactions protéine-protéine',
        'Export vers outils de recherche standard'
      ],
      innovationScore: 94,
      marketPotential: 'Accélérer drug discovery. Cible: pharma companies, research labs, biotech startups. Marché multi-milliards.',
      challenges: 'Précision des prédictions, validation expérimentale, computational costs, IP et brevets.'
    }
  ],
  'FinTech': [
    {
      title: 'Quantum Risk Analyzer',
      emoji: '💎',
      tagline: 'Portfolio optimization via quantum annealing',
      description: 'Plateforme d\'analyse de risque qui utilise quantum annealing (D-Wave, QAOA) pour résoudre des problèmes d\'optimisation de portfolio impossibles à résoudre classiquement. Détecte des patterns de risque cachés.',
      techStack: ['Qiskit', 'PennyLane', 'Python', 'PostgreSQL', 'Kafka', 'FastAPI', 'React', 'D3.js'],
      features: [
        'Optimisation de portfolio via quantum',
        'Détection d\'anomalies dans transactions',
        'Stress testing multi-scénarios',
        'Hedge recommendations automatiques',
        'Real-time risk monitoring',
        'Quantum-classical hybrid algorithms'
      ],
      innovationScore: 97,
      marketPotential: 'Hedge funds, asset managers, banques. Early adopters payeront premium pour quantum advantage.',
      challenges: 'Accès à hardware quantique, noise dans qubits, expertise rare, coûts computationnels.'
    }
  ],
  'CleanTech & Environnement': [
    {
      title: 'Carbon Intelligence Network',
      emoji: '🌍',
      tagline: 'IoT + blockchain pour tracking carbone granulaire',
      description: 'Réseau de sensors IoT qui trackent les émissions carbone en temps réel à travers toute une supply chain. Données immutables sur blockchain, avec NFTs représentant des carbon credits vérifiables.',
      techStack: ['Solidity', 'Raspberry Pi', 'MQTT', 'Polygon', 'IPFS', 'Python', 'Next.js', 'Chainlink'],
      features: [
        'Sensors CO2 deployables partout',
        'Smart contracts de carbon accounting',
        'Marketplace de carbon credits',
        'API pour corporate ESG reporting',
        'Alertes automatiques de dépassements',
        'Dashboard de visualisation géographique'
      ],
      innovationScore: 90,
      marketPotential: 'ESG reporting obligatoire arrive. Marché: toutes les entreprises avec supply chain complexe.',
      challenges: 'Coût des sensors, standardisation de mesures, regulatory acceptance, greenwashing prevention.'
    }
  ],
  'EdTech': [
    {
      title: 'Adaptive Learning Hivemind',
      emoji: '🎓',
      tagline: 'Plateforme d\'apprentissage qui évolue avec chaque étudiant',
      description: 'Système éducatif qui utilise RL et cognitive science pour créer des parcours d\'apprentissage personnalisés qui s\'adaptent en temps réel. Chaque interaction améliore le modèle global via federated learning.',
      techStack: ['Python', 'PyTorch', 'FastAPI', 'PostgreSQL', 'Redis', 'Next.js', 'D3.js', 'WebRTC'],
      features: [
        'Génération de contenu adaptatif',
        'Évaluation continue non-intrusive',
        'Détection de learning styles',
        'Peer learning automatique',
        'Prédiction de blocages cognitifs',
        'Teacher dashboard avec insights'
      ],
      innovationScore: 89,
      marketPotential: 'Education K-12, corporate training, universities. Market énorme et en croissance.',
      challenges: 'Qualité pédagogique, algorithmic bias, privacy d\'étudiants, teacher buy-in.'
    }
  ],
  'Quantum Computing': [
    {
      title: 'Quantum Algorithm Marketplace',
      emoji: '⚛️',
      tagline: 'AWS Lambda mais pour quantum computing',
      description: 'Plateforme cloud-native qui permet de déployer et monétiser des algorithmes quantiques comme des APIs. Abstraction complète du hardware, avec auto-scaling entre providers (IBM, Google, Amazon).',
      techStack: ['Qiskit', 'Cirq', 'Kubernetes', 'gRPC', 'PostgreSQL', 'Stripe', 'React', 'FastAPI'],
      features: [
        'API gateway pour quantum algorithms',
        'Multi-provider quantum routing',
        'Simulateurs pour dev/test',
        'Pay-per-query pricing',
        'Algorithm versioning et CI/CD',
        'Performance benchmarking'
      ],
      innovationScore: 95,
      marketPotential: 'Démocratiser quantum computing. Cible: researchers, quant funds, pharma, crypto, toute entreprise.',
      challenges: 'Hardware access, cost structure, quantum error correction, portabilité entre plateformes.'
    }
  ],
  'Robotique': [
    {
      title: 'Embodied Intelligence OS',
      emoji: '🤖',
      tagline: 'Système d\'exploitation pour robots généraux',
      description: 'OS open-source qui donne aux robots des capacités générales via des foundation models embodied. Le robot apprend par démonstration et transfert learning, pas par programming explicit.',
      techStack: ['ROS 2', 'PyTorch', 'Isaac Sim', 'OpenCV', 'gRPC', 'Rust', 'React Native', 'WebRTC'],
      features: [
        'Learning from demonstration',
        'Vision-language-action models',
        'Sim-to-real transfer',
        'Multi-robot coordination',
        'Safety guarantees formelles',
        'Remote monitoring et teleop'
      ],
      innovationScore: 98,
      marketPotential: 'Robotics revolution. Applications: warehouses, home assistance, healthcare, agriculture, construction.',
      challenges: 'Généralisation dans real world, safety certification, coût hardware, latence des models.'
    }
  ]
}

export default function Home() {
  const [domain, setDomain] = useState(domains[0])
  const [complexity, setComplexity] = useState(complexities[0])
  const [project, setProject] = useState<ProjectIdea | null>(null)

  const generateIdea = () => {
    const templates = projectTemplates[domain as keyof typeof projectTemplates] || projectTemplates['Intelligence Artificielle']
    const randomProject = templates[Math.floor(Math.random() * templates.length)]

    // Add some randomization to innovation score based on complexity
    const complexityBonus = complexities.indexOf(complexity) * 2
    const adjustedScore = Math.min(100, randomProject.innovationScore + complexityBonus)

    setProject({
      ...randomProject,
      innovationScore: adjustedScore
    })
  }

  return (
    <div className="container">
      <div className="header">
        <h1>🚀 Générateur de Projets Innovants</h1>
        <p>Découvrez des idées de projets tech avancés et disruptifs</p>
      </div>

      <div className="controls">
        <div className="select-group">
          <label>Domaine</label>
          <select value={domain} onChange={(e) => setDomain(e.target.value)}>
            {domains.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div className="select-group">
          <label>Complexité</label>
          <select value={complexity} onChange={(e) => setComplexity(e.target.value)}>
            {complexities.map(c => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <button className="generate-btn" onClick={generateIdea}>
          ✨ Générer une Idée
        </button>
      </div>

      {project && (
        <div className="project-card">
          <div className="project-title">
            <span className="project-emoji">{project.emoji}</span>
            <span>{project.title}</span>
          </div>

          <div className="project-tagline">
            {project.tagline}
          </div>

          <div className="section">
            <h3>📝 Description</h3>
            <p>{project.description}</p>
          </div>

          <div className="section">
            <h3>⚙️ Stack Technique</h3>
            <div className="tech-stack">
              {project.techStack.map((tech, i) => (
                <div key={i} className="tech-tag">{tech}</div>
              ))}
            </div>
          </div>

          <div className="section">
            <h3>✨ Fonctionnalités Clés</h3>
            <ul className="features-list">
              {project.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="section">
            <h3>💼 Potentiel Marché</h3>
            <p>{project.marketPotential}</p>
          </div>

          <div className="section">
            <h3>⚠️ Défis Techniques</h3>
            <p>{project.challenges}</p>
          </div>

          <div className="innovation-score">
            <span className="score-label">Score d'Innovation</span>
            <div className="score-bar">
              <div
                className="score-fill"
                style={{ width: `${project.innovationScore}%` }}
              />
            </div>
            <span className="score-value">{project.innovationScore}/100</span>
          </div>
        </div>
      )}
    </div>
  )
}
