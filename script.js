const PDF_DATABASE_NAME = 'dataVersePdfLibrary';
const PDF_DATABASE_VERSION = 2;
const PDF_STORE_NAME = 'modulePdfs';
const PROJECT_FILE_STORE_NAME = 'projectFiles';
const LEGACY_PDF_STORAGE_KEY = 'dataVerseModule1Pdfs';
const PDF_MODULE_STORAGE_KEYS = {
  '1': 'module1PDFs',
  '2': 'module2PDFs',
  '3': 'module3PDFs',
  '4': 'module4PDFs',
  '5': 'module5PDFs'
};
const RESOURCE_STORAGE_KEY = 'dataVerseResources';
const THEME_STORAGE_KEY = 'dataOrbitTheme';
const LEARNING_TRACK_STORAGE_KEY = 'dataOrbitLearningTrack';
const UNIT_PROGRESS_STORAGE_KEY = 'dataOrbitUnitProgress';
const UNIT_NOTES_STORAGE_KEY = 'dataOrbitUnitNotes';
const CAREER_SKILLS_STORAGE_KEY = 'dataOrbitCareerSkills';
const PROJECT_STORAGE_KEY = 'savedProjects';
const FOLDER_STORAGE_KEY = 'projectFolders';
const EDITOR_STORAGE_KEY = 'dataOrbitLabDraft';
const THEMES = {
  'buttermilk-pageant-blue': {
    name: 'Buttermilk + Pageant Blue',
    light: '#FCEEA8',
    background: '#FCEEA8',
    dark: '#1F2C43',
    secondary: '#1F2C43',
    button: '#1F2C43',
    card: '#FFFFFF',
    muted: '#536078'
  },
  'rosewood-ebony': {
    name: 'RoseWood + Ebony',
    light: '#F7EFEA',
    background: '#F7EFEA',
    dark: '#AE5369',
    secondary: '#515335',
    button: '#AE5369',
    card: '#FFFFFF',
    muted: '#62545A'
  },
  'chocolate-sodalite': {
    name: 'Chocolate Brown + Sodalite Blue',
    light: '#F5EFE6',
    background: '#F5EFE6',
    dark: '#4B2E2B',
    secondary: '#27496D',
    button: '#27496D',
    card: '#FFFFFF',
    muted: '#675A55'
  }
};
const DEFAULT_THEME = 'buttermilk-pageant-blue';
const MODULE_NAMES = {
  '1': 'Data Science Skills, Tools and Data Analysis',
  '2': 'Data Extraction',
  '3': 'Data Visualization',
  '4': 'Statistical Thinking',
  '5': 'Dimensionality Reduction'
};
const MODULE_VIDEOS = {
  1: [
    ['Data Analysis for Beginners', 'Learn the basic workflow for exploring and analyzing data.', 'Data+Analysis+for+Beginners'],
    ['Data Analysis with Python', 'See how Python supports practical data analysis.', 'Data+Analysis+with+Python'],
    ['Exploratory Data Analysis', 'Explore patterns and summarize a dataset before modeling.', 'Exploratory+Data+Analysis']
  ],
  2: [
    ['Data Interpretation', 'Turn analysis results into meaningful conclusions.', 'Data+Interpretation+Data+Analysis'],
    ['Exploratory Data Analysis in Python', 'Use Python to explore and understand a dataset.', 'Exploratory+Data+Analysis+in+Python'],
    ['Data Storytelling', 'Communicate evidence and insight with a clear narrative.', 'Data+Storytelling']
  ],
  3: [
    ['Feature Selection in Machine Learning', 'Select useful features for simpler, stronger models.', 'Feature+Selection+in+Machine+Learning'],
    ['Decision Tree Explained', 'Understand how decision trees split data and make predictions.', 'Decision+Tree+Explained'],
    ['Decision Tree in Python', 'Build and evaluate a decision tree with Python.', 'Decision+Tree+in+Python']
  ],
  4: [
    ['Ensemble Learning Explained', 'Combine multiple models to improve prediction quality.', 'Ensemble+Learning+Explained'],
    ['Random Forest Tutorial', 'Learn how random forests aggregate decision trees.', 'Random+Forest+Tutorial'],
    ['Bagging and Boosting', 'Compare two common ensemble learning strategies.', 'Bagging+and+Boosting']
  ],
  5: [
    ['Dimensionality Reduction Explained', 'Reduce feature count while preserving useful structure.', 'Dimensionality+Reduction+Explained'],
    ['PCA Tutorial', 'Understand principal component analysis step by step.', 'PCA+Tutorial'],
    ['PCA in Python', 'Apply PCA to data using Python.', 'PCA+in+Python']
  ]
};
let pdfDatabasePromise;
let pdfBookReady = false;
let pdfDocument;
let pdfObjectUrl;
let pdfZoom = 1;
let pdfBookDimensions;
let pdfResizeTimer;
const modalTriggers = new Map();
let selectedLearningTrack = 'data-science';
let selectedSubjectView = 'modules';
let selectedToolCategory = 'All';

const resources = [
  { title: 'Python Official Documentation', topic: 'Python', type: 'Documentation', url: 'https://docs.python.org/3/' },
  { title: 'Pandas Official Documentation', topic: 'Pandas', type: 'Documentation', url: 'https://pandas.pydata.org/docs/' },
  { title: 'NumPy Official Documentation', topic: 'NumPy', type: 'Documentation', url: 'https://numpy.org/doc/stable/' },
  { title: 'Matplotlib Documentation', topic: 'Data Visualization', type: 'Documentation', url: 'https://matplotlib.org/stable/' },
  { title: 'Seaborn Documentation', topic: 'Data Visualization', type: 'Documentation', url: 'https://seaborn.pydata.org/' },
  { title: 'PyTorch Official Tutorials', topic: 'PyTorch', type: 'Course', url: 'https://pytorch.org/tutorials/' },
  { title: 'Kaggle Learn', topic: 'Machine Learning', type: 'Course', url: 'https://www.kaggle.com/learn' },
  { title: 'freeCodeCamp Data Analysis with Python', topic: 'Python', type: 'Course', url: 'https://www.freecodecamp.org/learn/data-analysis-with-python/' },
  { title: 'StatQuest YouTube Channel', topic: 'Statistics', type: 'YouTube', url: 'https://www.youtube.com/user/joshstarmer' },
  { title: 'Corey Schafer Python Tutorials', topic: 'Python', type: 'YouTube', url: 'https://www.youtube.com/user/Coreyms' },
  { title: 'SQL for Data Science', topic: 'SQL for Data Science', type: 'Course', url: 'https://www.w3schools.com/sql/' },
  { title: 'Machine Learning Crash Course', topic: 'Machine Learning', type: 'Course', url: 'https://developers.google.com/machine-learning/crash-course' }
];

const cloudResources = [
  { title: 'AWS Skill Builder', topic: 'AWS Cloud Learning', type: 'Course', url: 'https://skillbuilder.aws/' },
  { title: 'AWS Documentation', topic: 'Cloud Architecture', type: 'Documentation', url: 'https://docs.aws.amazon.com/' },
  { title: 'Microsoft Learn: Azure', topic: 'Microsoft Azure', type: 'Course', url: 'https://learn.microsoft.com/training/azure/' },
  { title: 'Google Cloud Training', topic: 'Google Cloud', type: 'Course', url: 'https://cloud.google.com/learn/training' },
  { title: 'Docker Get Started', topic: 'Containers', type: 'Documentation', url: 'https://docs.docker.com/get-started/' },
  { title: 'Kubernetes Basics', topic: 'Container Orchestration', type: 'Course', url: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/' },
  { title: 'Terraform Tutorials', topic: 'Infrastructure as Code', type: 'Course', url: 'https://developer.hashicorp.com/terraform/tutorials' },
  { title: 'Cloudflare Learning Center', topic: 'Cloud Networking and Security', type: 'Documentation', url: 'https://www.cloudflare.com/learning/' }
];

const subjectAssignments = {
  'cloud-computing': [
    { title: 'Design a Highly Available Web App', description: 'Sketch a multi-zone architecture, explain its traffic flow, and identify likely failure points.', problemStatement: 'Design a resilient web application for a small online store. Show how traffic reaches the application, how data is stored, and how the design responds to a zone failure. Include a short explanation of security and cost trade-offs.', skills: ['Cloud architecture', 'Networking', 'Reliability'] },
    { title: 'Build a Least-Privilege IAM Plan', description: 'Create a role-and-policy plan for a small team and explain how it limits access.', problemStatement: 'Create access roles for a developer, operator, and auditor. Give each role only the permissions needed for its work, and explain how you would review and monitor access over time.', skills: ['IAM', 'Security', 'Risk analysis'] },
    { title: 'Containerize a Sample Service', description: 'Package a small application with Docker and document how you would deploy and scale it.', problemStatement: 'Choose a small web service and describe its container image, configuration, health check, and deployment approach. Include how you would roll out an update and respond to a failing instance.', skills: ['Docker', 'Containers', 'Deployment'] },
    { title: 'Automate a Repeatable Environment', description: 'Model a basic network and compute environment with Infrastructure as Code.', problemStatement: 'Create an Infrastructure-as-Code plan for a simple development environment. Include a network boundary, one compute service, configurable inputs, and a safe cleanup approach. Document how a teammate can reproduce it.', skills: ['Terraform', 'Automation', 'Version control'] },
    { title: 'Create a Cloud Operations Runbook', description: 'Write a concise monitoring, backup, incident, and cost-review checklist for a service.', problemStatement: 'Prepare an operations runbook for a small cloud-hosted service. Define health signals, backup checks, first incident-response steps, escalation information, and a regular cost review.', skills: ['Observability', 'Operations', 'Cost awareness'] }
  ],
  'data-science': [
    { title: 'Explore and Clean a Dataset', description: 'Choose a public dataset, document quality issues, and create a reproducible cleaning workflow.', problemStatement: 'Select a public dataset and inspect its shape, field types, missing values, and duplicates. Create a repeatable cleaning workflow, explain each decision, and save a clean output with a short data dictionary.', skills: ['Python', 'Pandas', 'Data quality'], pdf: 'pdfs/assignments/data-science/ds-assignment-1.pdf' },
    { title: 'Tell a Story with Data', description: 'Build a focused visualization and communicate the evidence and limitations behind one insight.', problemStatement: 'Use a dataset to answer one specific question. Select an appropriate chart, add clear labels, and write a short explanation of the evidence, audience, and limitations behind your conclusion.', skills: ['Visualization', 'Analysis', 'Communication'], pdf: 'pdfs/assignments/data-science/ds-assignment-2.pdf' },
    { title: 'Compare Classification Models', description: 'Train a baseline and a decision-tree model, then evaluate them using appropriate metrics.', problemStatement: 'Choose a classification dataset, split it appropriately, and compare a simple baseline with a decision-tree model. Report suitable metrics, discuss class balance, and identify at least one limitation of the result.', skills: ['Scikit-learn', 'Evaluation', 'Modeling'], pdf: 'pdfs/assignments/data-science/ds-assignment-3.pdf' },
    { title: 'Investigate a Statistical Question', description: 'Frame a testable question, summarize the data, and explain uncertainty without overstating results.', problemStatement: 'Formulate a testable question from a public dataset. Summarize the relevant variables, select a suitable statistical approach, and explain the uncertainty and assumptions in plain language.', skills: ['Statistics', 'Inference', 'Critical thinking'], pdf: 'pdfs/assignments/data-science/ds-assignment-4.pdf' },
    { title: 'Build a Small End-to-End Portfolio Project', description: 'Combine data preparation, analysis, a clear result, and a README that lets another person reproduce it.', problemStatement: 'Create a compact project from raw data to a clear finding. Include reproducible preparation and analysis, one meaningful result, a project README, and an honest note about limitations or next steps.', skills: ['Python', 'GitHub', 'Storytelling'], pdf: 'pdfs/assignments/data-science/ds-assignment-5.pdf' }
  ]
};

const certificationDomains = [
  {
    name: 'Cloud Computing',
    icon: 'fa-solid fa-cloud',
    certifications: [
      { title: 'AWS Certified Cloud Practitioner', organization: 'Amazon Web Services', difficulty: 'Beginner', skills: ['Cloud fundamentals', 'AWS services', 'Security and billing'], url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/' },
      { title: 'AWS Certified Solutions Architect – Associate', organization: 'Amazon Web Services', difficulty: 'Intermediate', skills: ['Architecture', 'Resilience', 'Security'], url: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/' },
      { title: 'Associate Cloud Engineer', organization: 'Google Cloud', difficulty: 'Intermediate', skills: ['Cloud setup', 'Operations', 'Deployment'], url: 'https://cloud.google.com/learn/certification/cloud-engineer' },
      { title: 'Azure Fundamentals (AZ-900)', organization: 'Microsoft', difficulty: 'Beginner', skills: ['Azure services', 'Cloud concepts', 'Governance'], url: 'https://learn.microsoft.com/credentials/certifications/azure-fundamentals/' },
      { title: 'Comprehensive DevOps and CI/CD Tools Mastery: From Git to Kubernetes', organization: 'Certificate of completion', difficulty: 'Completed', skills: ['Git', 'CI/CD', 'Docker', 'Kubernetes'], url: 'assets/certificates/devops-ci-cd-tools-mastery.pdf', earned: true },
      { title: 'AWS Student Community Day', organization: 'Amazon Web Services', difficulty: 'Participation', skills: ['AWS community', 'Cloud learning'], url: 'assets/certificates/aws-student-community-day.pdf', earned: true }
    ]
  },
  {
    name: 'Data Science',
    icon: 'fa-solid fa-chart-line',
    certifications: [
      { title: 'IBM Data Science Professional Certificate', organization: 'IBM', difficulty: 'Beginner', skills: ['Python', 'SQL', 'Data visualization'], url: 'https://www.coursera.org/professional-certificates/ibm-data-science' },
      { title: 'Professional Data Engineer', organization: 'Google Cloud', difficulty: 'Advanced', skills: ['Data pipelines', 'Analytics', 'Machine learning systems'], url: 'https://cloud.google.com/learn/certification/data-engineer' },
      { title: 'IBM Datathon 2026 Campus Ambassador', organization: 'IBM', difficulty: 'Recognition', skills: ['Data science community', 'Datathon outreach'], url: 'assets/certificates/ibm-datathon-2026-campus-ambassador.pdf', earned: true },
      { title: 'Modelling Minds 2.0', organization: 'Modelling Minds', difficulty: 'Participation', skills: ['Modelling', 'Analytical thinking'], url: 'assets/certificates/modelling-minds-2-certificate.pdf', earned: true }
    ]
  },
  {
    name: 'Generative AI',
    icon: 'fa-solid fa-wand-magic-sparkles',
    certifications: [
      { title: 'Generative AI Leader', organization: 'Google Cloud', difficulty: 'Beginner', skills: ['Generative AI concepts', 'Use cases', 'Responsible AI'], url: 'https://cloud.google.com/learn/certification/generative-ai-leader' },
      { title: 'IBM Generative AI Engineering Professional Certificate', organization: 'IBM', difficulty: 'Intermediate', skills: ['Foundation models', 'Prompting', 'AI application development'], url: 'https://www.coursera.org/professional-certificates/ibm-generative-ai-engineering' },
      { title: '5-Day AI Agents Intensive Course with Google', organization: 'Google', difficulty: 'Course completion', skills: ['AI agents', 'Generative AI'], url: 'assets/certificates/google-ai-agents-intensive-course.png', earned: true },
      { title: 'Generative AI — Google Cloud', organization: 'Google Cloud', difficulty: 'Course completion', skills: ['Generative AI', 'Google Cloud'], url: 'assets/certificates/genai-google-cloud-certificate.pdf', earned: true }
    ]
  },
  {
    name: 'Core Programming',
    icon: 'fa-solid fa-code',
    certifications: [
      { title: 'PCEP – Certified Entry-Level Python Programmer', organization: 'Python Institute', difficulty: 'Beginner', skills: ['Python syntax', 'Data types', 'Control flow'], url: 'https://pythoninstitute.org/pcep' },
      { title: 'Java SE 17 Developer', organization: 'Oracle', difficulty: 'Intermediate', skills: ['Java language', 'Object-oriented programming', 'Java platform APIs'], url: 'https://education.oracle.com/java-se-17-developer/pexam_1Z0-829' },
      { title: 'Ideaverse Hackathon', organization: 'Ideaverse', difficulty: 'Participation', skills: ['Hackathon collaboration', 'Problem solving'], url: 'assets/certificates/ideaverse-hackathon-certificate.pdf', earned: true },
      { title: 'TechClash Hackathon', organization: 'TechClash', difficulty: 'Participation', skills: ['Hackathon collaboration', 'Project building'], url: 'assets/certificates/techclash-hackathon.png', earned: true },
      { title: 'B. S. Sana Afia Certificate', organization: 'See certificate', difficulty: 'Achievement', skills: ['See certificate for details'], url: 'assets/certificates/b-s-sana-afia-certificate.pdf', earned: true }
    ]
  }
];

const careerRoles = [
  { category: 'cloud', title: 'Cloud Architect', overview: 'Designs secure, resilient cloud environments that meet product and business needs.', dayToDay: 'Translate requirements into architecture, review designs, guide migrations, and balance reliability, security, and cost.', companies: ['Amazon Web Services', 'Microsoft', 'Google Cloud', 'TCS', 'Infosys', 'Accenture'], expectations: 'Show architecture diagrams and a documented deployment; expect system-design, networking, security, and trade-off discussions. Entry-level candidates often start in cloud engineering roles.', skills: ['Cloud fundamentals', 'Networking', 'IAM', 'Architecture', 'Communication'], certifications: ['AWS Solutions Architect – Associate', 'Azure Administrator Associate'], roadmap: 'Learn Linux, networking, and one cloud platform; deploy a monitored, multi-tier demo; document security and cost decisions; practice architecture scenarios.' },
  { category: 'cloud', title: 'DevOps Engineer', overview: 'Improves how teams build, test, deploy, and operate software reliably.', dayToDay: 'Maintain CI/CD pipelines, automate infrastructure, improve observability, and collaborate on incident response.', companies: ['Amazon', 'Microsoft', 'Google', 'Wipro', 'HCLTech', 'Cognizant'], expectations: 'Bring a working CI/CD or IaC portfolio project; interviews commonly cover Linux, scripting, Git, containers, deployment workflows, and troubleshooting.', skills: ['Linux', 'Git', 'CI/CD', 'Docker', 'Terraform', 'Teamwork'], certifications: ['AWS SysOps Administrator – Associate', 'HashiCorp Terraform Associate'], roadmap: 'Practice command-line fundamentals and scripting; containerize an app; automate deployment with CI/CD and IaC; add logs, metrics, and a clear runbook.' },
  { category: 'cloud', title: 'Cloud Security Engineer', overview: 'Protects cloud workloads by reducing identity, configuration, network, and data risks.', dayToDay: 'Review access controls, monitor findings, harden cloud configurations, and help teams respond to security events.', companies: ['Amazon', 'Google', 'Microsoft', 'Deloitte', 'IBM', 'Palo Alto Networks'], expectations: 'Demonstrate secure lab configurations and threat-aware reasoning; expect IAM, network boundaries, encryption, logging, and incident scenarios.', skills: ['IAM', 'Cloud security', 'Networking', 'Threat modeling', 'Attention to detail'], certifications: ['AWS Security – Specialty (later-career)', 'Microsoft Security, Compliance, and Identity Fundamentals'], roadmap: 'Build cloud and networking foundations; practice least-privilege policies in a sandbox; enable audit logging; publish a redacted security review and remediation plan.' },
  { category: 'data', title: 'Data Scientist', overview: 'Uses statistics, programming, and domain context to answer questions and build useful predictive models.', dayToDay: 'Explore data, formulate hypotheses, build and evaluate models, and explain results and limitations to stakeholders.', companies: ['Google', 'Amazon', 'Microsoft', 'Flipkart', 'Swiggy', 'Fractal Analytics'], expectations: 'Show reproducible projects with sound evaluation and clear communication; interviews often include Python, SQL, statistics, experimentation, and case studies.', skills: ['Python', 'SQL', 'Statistics', 'Machine learning', 'Storytelling'], certifications: ['IBM Data Science Professional Certificate', 'Google Professional Data Engineer'], roadmap: 'Strengthen Python, SQL, and statistics; complete an end-to-end project with a baseline and honest evaluation; publish code, findings, and limitations; practice case interviews.' },
  { category: 'data', title: 'Machine Learning Engineer', overview: 'Builds and maintains production-ready machine-learning systems and their data and evaluation pipelines.', dayToDay: 'Prepare data, train and validate models, package inference, monitor performance, and collaborate with product and platform teams.', companies: ['Google', 'Amazon', 'Microsoft', 'Adobe', 'NVIDIA', 'TCS'], expectations: 'Present a deployed model or reproducible pipeline; interviews focus on Python, model evaluation, software fundamentals, data pipelines, and production trade-offs.', skills: ['Python', 'Model evaluation', 'Scikit-learn', 'APIs', 'MLOps', 'Collaboration'], certifications: ['AWS Machine Learning Engineer – Associate', 'Google Professional Machine Learning Engineer'], roadmap: 'Build strong Python and ML fundamentals; ship a tested inference API; add versioning and monitoring; explain model choices and failure cases.' },
  { category: 'data', title: 'Data Analyst', overview: 'Turns business data into reliable metrics, dashboards, and actionable insights.', dayToDay: 'Query and validate data, maintain dashboards, investigate trends, and present concise recommendations.', companies: ['Amazon', 'Google', 'Accenture', 'Deloitte', 'Walmart Global Tech', 'Infosys'], expectations: 'Bring a clear SQL analysis and dashboard portfolio; expect SQL, spreadsheets, data interpretation, metric definitions, and stakeholder scenarios.', skills: ['SQL', 'Excel', 'Power BI', 'Data cleaning', 'Communication'], certifications: ['Microsoft Power BI Data Analyst Associate', 'Google Data Analytics Professional Certificate'], roadmap: 'Practice SQL and spreadsheet analysis; build a dashboard from a public dataset; define metrics; write a short insight brief and explain data-quality decisions.' },
  { category: 'data', title: 'AI Engineer', overview: 'Integrates machine-learning and generative-AI capabilities into useful, evaluated applications.', dayToDay: 'Prototype model-backed features, build data and retrieval workflows, evaluate quality and safety, and collaborate on deployment.', companies: ['Microsoft', 'Google', 'Amazon', 'IBM', 'Infosys', 'Accenture'], expectations: 'Show a tested AI application with documented evaluation, limitations, and privacy choices; interviews may cover Python, APIs, ML basics, retrieval, and system design.', skills: ['Python', 'APIs', 'Machine learning', 'Evaluation', 'Responsible AI', 'Problem solving'], certifications: ['Google Cloud Generative AI Leader', 'IBM Generative AI Engineering Professional Certificate'], roadmap: 'Learn Python, APIs, and ML concepts; build a focused AI application; measure quality with representative cases; document privacy, safety, and fallback behavior.' }
];

const tools = [
  { name: 'Python', category: 'Programming', purpose: 'Programming and automation', useCase: 'Automation, scripting, and data workflows', icon: 'fa-brands fa-python', url: 'https://www.python.org/' },
  { name: 'Jupyter Notebook', category: 'Programming', purpose: 'Interactive coding and documentation', useCase: 'Exploration and classroom learning', icon: 'fa-solid fa-book-open', url: 'https://jupyter.org/' },
  { name: 'Google Colab', category: 'Productivity', purpose: 'Cloud-based Python coding with GPU', useCase: 'Training models without local setup', icon: 'fa-solid fa-cloud', url: 'https://colab.research.google.com/' },
  { name: 'Anaconda', category: 'Programming', purpose: 'Python environment and package management', useCase: 'Reproducible data science projects', icon: 'fa-solid fa-cube', url: 'https://www.anaconda.com/' },
  { name: 'Pandas', category: 'Data Analysis', purpose: 'Data cleaning and analysis', useCase: 'Exploring and transforming tabular data', icon: 'fa-solid fa-table', url: 'https://pandas.pydata.org/' },
  { name: 'NumPy', category: 'Data Analysis', purpose: 'Numerical computing', useCase: 'Array operations and scientific calculations', icon: 'fa-solid fa-calculator', url: 'https://numpy.org/' },
  { name: 'Matplotlib', category: 'Visualization', purpose: 'Data visualization', useCase: 'Creating static charts and plots', icon: 'fa-solid fa-chart-line', url: 'https://matplotlib.org/' },
  { name: 'Seaborn', category: 'Visualization', purpose: 'Statistical visualization', useCase: 'Insightful statistical charts', icon: 'fa-solid fa-chart-pie', url: 'https://seaborn.pydata.org/' },
  { name: 'Scikit-learn', category: 'Machine Learning', purpose: 'Machine learning', useCase: 'Model training and evaluation', icon: 'fa-solid fa-brain', url: 'https://scikit-learn.org/' },
  { name: 'TensorFlow', category: 'Deep Learning', purpose: 'Deep learning', useCase: 'Building neural networks at scale', icon: 'fa-solid fa-network-wired', url: 'https://www.tensorflow.org/' },
  { name: 'PyTorch', category: 'Deep Learning', purpose: 'Deep learning and neural networks', useCase: 'Research and production ML systems', icon: 'fa-solid fa-microchip', url: 'https://pytorch.org/' },
  { name: 'SQL', category: 'Databases', purpose: 'Database queries', useCase: 'Extracting insights from relational data', icon: 'fa-solid fa-database', url: 'https://www.w3schools.com/sql/' },
  { name: 'Power BI', category: 'Productivity', purpose: 'Business intelligence dashboards', useCase: 'Creating executive reporting dashboards', icon: 'fa-solid fa-chart-column', url: 'https://powerbi.microsoft.com/' },
  { name: 'Tableau', category: 'Visualization', purpose: 'Data visualization dashboards', useCase: 'Interactive business analytics', icon: 'fa-solid fa-chart-simple', url: 'https://www.tableau.com/' },
  { name: 'Git & GitHub', category: 'Productivity', purpose: 'Version control and project sharing', useCase: 'Collaboration and code management', icon: 'fa-brands fa-github', url: 'https://github.com/' },
  { name: 'VS Code', category: 'Productivity', purpose: 'Code editing and development', useCase: 'Writing and debugging scripts efficiently', icon: 'fa-solid fa-code', url: 'https://code.visualstudio.com/' },
  { name: 'SciPy', category: 'Statistics', purpose: 'Scientific and statistical computing', useCase: 'Statistical tests, optimization, and scientific workflows', icon: 'fa-solid fa-calculator', url: 'https://docs.scipy.org/doc/scipy/' },
  { name: 'Statsmodels', category: 'Statistics', purpose: 'Statistical modeling and inference', useCase: 'Regression, hypothesis tests, and statistical summaries', icon: 'fa-solid fa-chart-line', url: 'https://www.statsmodels.org/stable/index.html' },
  { name: 'ydata-profiling', category: 'Exploratory Data Analysis', purpose: 'Generate exploratory data analysis reports', useCase: 'Quickly inspecting dataset quality and patterns', icon: 'fa-solid fa-magnifying-glass-chart', url: 'https://docs.profiling.ydata.ai/latest/' },
  { name: 'JupyterLab', category: 'Notebooks', purpose: 'Work with notebooks, code, and data in one environment', useCase: 'Interactive data exploration and reproducible analysis', icon: 'fa-solid fa-book-open', url: 'https://jupyter.org/' }
];

const cloudTools = [
  { name: 'AWS Management Console', category: 'Cloud Platforms', purpose: 'Manage AWS cloud services through a web console', useCase: 'Learning cloud services and managing resources', icon: 'fa-brands fa-aws', url: 'https://aws.amazon.com/console/' },
  { name: 'Microsoft Azure', category: 'Cloud Platforms', purpose: 'Build and manage cloud applications and infrastructure', useCase: 'Exploring Azure services and architecture', icon: 'fa-brands fa-microsoft', url: 'https://azure.microsoft.com/' },
  { name: 'Google Cloud', category: 'Cloud Platforms', purpose: 'Access Google Cloud infrastructure and managed services', useCase: 'Learning cloud-native and data platform services', icon: 'fa-brands fa-google', url: 'https://cloud.google.com/' },
  { name: 'AWS Architecture Center', category: 'Cloud Architecture', purpose: 'Explore reference architectures and cloud design guidance', useCase: 'Designing secure, resilient cloud workloads', icon: 'fa-solid fa-diagram-project', url: 'https://aws.amazon.com/architecture/' },
  { name: 'VirtualBox', category: 'Virtualization', purpose: 'Create and run virtual machines locally', useCase: 'Practicing operating systems and virtualization', icon: 'fa-solid fa-computer', url: 'https://www.virtualbox.org/' },
  { name: 'Docker', category: 'Containers', purpose: 'Build, ship, and run applications in containers', useCase: 'Packaging applications and their dependencies', icon: 'fa-brands fa-docker', url: 'https://docs.docker.com/' },
  { name: 'Kubernetes', category: 'Containers', purpose: 'Orchestrate and scale containerized applications', useCase: 'Managing container deployments and services', icon: 'fa-solid fa-cubes', url: 'https://kubernetes.io/docs/home/' },
  { name: 'AWS IAM', category: 'Identity & Security', purpose: 'Manage users, roles, permissions, and policies', useCase: 'Applying least-privilege access controls', icon: 'fa-solid fa-user-shield', url: 'https://docs.aws.amazon.com/iam/' },
  { name: 'AWS Lambda', category: 'Serverless', purpose: 'Run event-driven code without managing servers', useCase: 'Building serverless functions and event workflows', icon: 'fa-solid fa-bolt', url: 'https://docs.aws.amazon.com/lambda/' },
  { name: 'AWS CLI', category: 'CLI & Infrastructure as Code', purpose: 'Manage AWS resources from scripts and terminals', useCase: 'Automating repeatable cloud operations', icon: 'fa-solid fa-terminal', url: 'https://docs.aws.amazon.com/cli/' },
  { name: 'Terraform', category: 'CLI & Infrastructure as Code', purpose: 'Provision infrastructure using declarative configuration', useCase: 'Versioning and reproducing cloud environments', icon: 'fa-solid fa-code-branch', url: 'https://developer.hashicorp.com/terraform/docs' },
  { name: 'Prometheus', category: 'Monitoring & Operations', purpose: 'Collect and query metrics from applications and infrastructure', useCase: 'Monitoring cloud workloads and service health', icon: 'fa-solid fa-chart-line', url: 'https://prometheus.io/docs/' }
];

const subjectTracks = {
  'cloud-computing': {
    name: 'Cloud Computing',
    description: 'Learn cloud foundations, architecture, infrastructure, and operations through five practical units.',
    units: [
      {
        id: 'cloud-unit-1',
        title: 'Cloud Foundations and Service Models',
        description: 'Understand the core concepts, service models, and deployment choices behind cloud computing.',
        topics: ['Cloud concepts', 'IaaS / PaaS / SaaS', 'Public / private / hybrid', 'Regions and availability zones'],
        syllabus: ['Cloud characteristics and shared responsibility', 'Service and deployment models', 'Regions, availability zones, and edge locations', 'Choosing a cloud provider and service']
      },
      {
        id: 'cloud-unit-2',
        title: 'Cloud Architecture and Networking',
        description: 'Design connected, resilient cloud workloads using networks and architecture principles.',
        topics: ['VPC / VNet', 'Subnets and routing', 'DNS and load balancing', 'High availability'],
        syllabus: ['Well-architected design principles', 'Virtual networks, subnets, and route tables', 'Gateways, DNS, and load balancers', 'Fault tolerance and high availability']
      },
      {
        id: 'cloud-unit-3',
        title: 'Virtualization, Containers, and Kubernetes',
        description: 'Compare virtual machines and containers, then learn the basics of container orchestration.',
        topics: ['Hypervisors and VMs', 'Docker images and containers', 'Kubernetes', 'Deployments and services'],
        syllabus: ['Virtual machine concepts and lifecycle', 'Container images, registries, and Docker workflows', 'Kubernetes pods, deployments, and services', 'When to choose VMs, containers, or managed orchestration']
      },
      {
        id: 'cloud-unit-4',
        title: 'Storage, IAM, and Serverless',
        description: 'Select cloud storage, apply identity controls, and build event-driven serverless workloads.',
        topics: ['Object / block / file storage', 'IAM and RBAC', 'Least privilege', 'Functions and events'],
        syllabus: ['Cloud object, block, and file storage', 'Identity, roles, policies, and least privilege', 'Serverless functions and event triggers', 'Managed databases, queues, and messaging']
      },
      {
        id: 'cloud-unit-5',
        title: 'CLI, Infrastructure as Code, and Operations',
        description: 'Automate provisioning and operations with command-line tools, IaC, monitoring, and cost controls.',
        topics: ['Cloud CLI', 'Terraform and IaC', 'CI/CD', 'Monitoring and cost management'],
        syllabus: ['Cloud command-line interfaces and scripting', 'Infrastructure as Code with Terraform', 'Deployment pipelines and configuration management', 'Logging, monitoring, security, reliability, and cost optimization']
      }
    ]
  },
  'data-science': {
    name: 'Data Science',
    description: 'Explore your existing Data Science units, notes, PDFs, and learning progress.',
    units: [
      {
        id: 'data-unit-1',
        title: 'Data Science Skills, Tools and Data Analysis',
        description: 'Inspect, clean, summarize, and communicate insights from real-world data.',
        topics: ['Data cleaning', 'Exploratory analysis', 'Python analysis', 'Communicating insights'],
        syllabus: ['Data science workflow and data types', 'Python and core data science tools', 'Data cleaning and preparation', 'Summary statistics, exploration, and communicating findings'],
        href: 'module1.html'
      },
      {
        id: 'data-unit-2',
        title: 'Data Extraction and Interpretation',
        description: 'Interpret patterns and communicate useful, evidence-based findings.',
        topics: ['Data extraction', 'Data interpretation', 'Exploratory analysis', 'Data storytelling'],
        syllabus: ['Data sources and extraction methods', 'Exploratory analysis and identifying patterns', 'Interpreting results with evidence', 'Data storytelling and clear conclusions'],
        href: 'module2.html'
      },
      {
        id: 'data-unit-3',
        title: 'Data Visualization and Modeling',
        description: 'Select informative features and build interpretable decision tree models.',
        topics: ['Data visualization', 'Feature selection', 'Decision trees', 'Model evaluation'],
        syllabus: ['Choosing charts for data and audience', 'Feature selection and model focus', 'Decision tree structure and splitting', 'Model evaluation and interpretation'],
        href: 'module3.html'
      },
      {
        id: 'data-unit-4',
        title: 'Statistical Thinking and Machine Learning',
        description: 'Reason about data and compare models for reliable predictions.',
        topics: ['Descriptive statistics', 'Statistical inference', 'Ensemble methods', 'Random forests'],
        syllabus: ['Descriptive statistics and distributions', 'Sampling, uncertainty, and inference', 'Ensemble methods: bagging and boosting', 'Random forests and model evaluation'],
        href: 'module4.html'
      },
      {
        id: 'data-unit-5',
        title: 'Advanced Data Science and Dimensionality Reduction',
        description: 'Apply advanced methods and simplify high-dimensional data while preserving useful patterns.',
        topics: ['Advanced applications', 'Feature reduction', 'PCA and LDA', 'Data interpretation'],
        syllabus: ['Advanced data science applications', 'Dimensionality reduction concepts', 'Principal component and linear discriminant analysis', 'Interpreting and communicating reduced representations'],
        href: 'module5.html'
      }
    ]
  }
};

const sampleCode = {
  Python: 'print("Hello, Data Science!")',
  Pandas: 'import pandas as pd\n\ndata = {"Name": ["Sana", "Riya"], "Marks": [90, 85]}\ndf = pd.DataFrame(data)\nprint(df)',
  PyTorch: 'import torch\n\nx = torch.tensor([1.0, 2.0, 3.0])\nprint(x)',
  Java: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, Java!");\n  }\n}',
  C: '#include <stdio.h>\n\nint main() {\n  printf("Hello, C!\\n");\n  return 0;\n}',
  'C++': '#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Hello, C++!" << endl;\n  return 0;\n}'
};
const cloudSampleCode = {
  Python: 'print("Hello, Cloud Computing!")',
  Pandas: 'import pandas as pd\n\nusage = {"service": ["compute", "storage"], "monthly_cost": [42, 18]}\nprint(pd.DataFrame(usage))',
  PyTorch: 'print("Cloud-hosted machine learning workload ready")',
  Java: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Cloud service ready");\n  }\n}',
  C: '#include <stdio.h>\n\nint main() {\n  printf("Cloud service ready\\n");\n  return 0;\n}',
  'C++': '#include <iostream>\nusing namespace std;\n\nint main() {\n  cout << "Cloud service ready" << endl;\n  return 0;\n}'
};

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function readStorage(key) {
  try {
    const value = localStorage.getItem(key);
    if (!value) return [];
    const parsed = JSON.parse(value);
    if (!Array.isArray(parsed)) throw new Error('Stored data is not a list.');
    return parsed;
  } catch (error) {
    showToast('Saved data could not be read. Clear this site’s storage and try again.', 'error');
    return [];
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

function readLearningRecord(key, label) {
  try {
    const stored = localStorage.getItem(key);
    if (!stored) return {};
    const parsed = JSON.parse(stored);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('Saved data has an invalid format.');
    }
    return parsed;
  } catch (error) {
    showToast(`Could not read saved ${label}: ${error.message}`, 'error');
    return {};
  }
}

function writeLearningRecord(key, value, label) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    showToast(`Could not save ${label}: ${error.message}`, 'error');
    return false;
  }
}

function loadLearningTrack() {
  try {
    const savedTrack = localStorage.getItem(LEARNING_TRACK_STORAGE_KEY);
    return Object.prototype.hasOwnProperty.call(subjectTracks, savedTrack) ? savedTrack : 'data-science';
  } catch (error) {
    showToast(`Could not read your selected subject: ${error.message}`, 'error');
    return 'data-science';
  }
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  if (!modal.classList.contains('visible')) modalTriggers.set(modalId, document.activeElement);
  modal.classList.add('visible');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  const trigger = modalTriggers.get(modalId);
  if (modal.contains(document.activeElement)) document.activeElement.blur();
  modal.classList.remove('visible');
  modal.setAttribute('aria-hidden', 'true');
  if (trigger && typeof trigger.focus === 'function') trigger.focus();
  modalTriggers.delete(modalId);
}

function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  if (!toast) {
    window.alert(message);
    return;
  }
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => toast.classList.remove('show'), 3000);
}

function ensureModulePdfLayout() {
  const moduleNumber = document.body.dataset.moduleNumber;
  const detail = document.querySelector('.module-detail');
  if (!moduleNumber || !detail) return;

  detail.classList.add('module-detail-layout');
  const moduleCard = detail.querySelector('.module-detail-card');
  if (!moduleCard) return;
  let primaryColumn = detail.querySelector('.module-primary-column');
  if (!primaryColumn) {
    primaryColumn = document.createElement('div');
    primaryColumn.className = 'module-primary-column';
    detail.insertBefore(primaryColumn, moduleCard);
    primaryColumn.appendChild(moduleCard);
  }
  let viewer = document.getElementById('pdfBookViewer');
  if (!viewer) viewer = document.createElement('section');
  viewer.id = 'pdfBookViewer';
  viewer.className = 'pdf-book-viewer glass-card';
  viewer.setAttribute('aria-label', 'PDF flipbook viewer');
  viewer.hidden = true;
  viewer.innerHTML = `
    <div class="pdf-viewer-header">
      <div><span class="eyebrow">Unit ${escapeHTML(moduleNumber)} Reading</span><h2 id="pdfViewerTitle">PDF Flipbook</h2></div>
      <button class="viewer-icon-btn" id="closePdfViewerBtn" aria-label="Close flipbook"><i class="fa-solid fa-xmark"></i></button>
    </div>
    <div class="pdf-viewer-toolbar">
      <button class="viewer-control-btn" id="prevBtn" aria-label="Previous page" disabled><i class="fa-solid fa-chevron-left"></i><span>Previous</span></button>
      <span id="pdfPageNumber" class="pdf-page-number" aria-live="polite">Page 1 of 1</span>
      <button class="viewer-control-btn" id="nextBtn" aria-label="Next page" disabled><span>Next</span><i class="fa-solid fa-chevron-right"></i></button>
      <div class="pdf-zoom-controls"><button class="viewer-icon-btn" id="zoomOutPdfBtn" aria-label="Zoom out"><i class="fa-solid fa-magnifying-glass-minus"></i></button><button class="viewer-icon-btn" id="zoomInPdfBtn" aria-label="Zoom in"><i class="fa-solid fa-magnifying-glass-plus"></i></button><button class="viewer-icon-btn" id="togglePdfViewerBtn" aria-label="Expand PDF viewer" title="Expand PDF viewer"><i class="fa-solid fa-expand"></i></button></div>
      <a class="viewer-control-btn pdf-download-btn" id="downloadPdfBtn" href="#" download><i class="fa-solid fa-download"></i><span>Download PDF</span></a>
    </div>
    <p id="pdfViewerStatus" class="pdf-viewer-status" role="status">Select a PDF to begin reading.</p>
    <div id="pdfFlipbookStage" class="pdf-flipbook-stage" aria-label="Interactive PDF pages"></div>`;
  if (!viewer.parentElement) primaryColumn.appendChild(viewer);

  const resources = MODULE_VIDEOS[moduleNumber] || MODULE_VIDEOS[1];
  let aside = detail.querySelector('.youtube-resources');
  if (!aside) {
    aside = document.createElement('aside');
    aside.className = 'youtube-resources glass-card';
    detail.appendChild(aside);
  }
  aside.setAttribute('aria-labelledby', 'youtubeResourcesHeading');
  aside.innerHTML = `<details class="youtube-resources-disclosure">
    <summary class="youtube-resources-summary">
      <span class="youtube-resources-heading"><span class="eyebrow">Watch &amp; Learn</span><span class="youtube-resources-title" id="youtubeResourcesHeading">Related YouTube Resources</span></span>
      <i class="fa-solid fa-chevron-down youtube-resources-toggle" aria-hidden="true"></i>
    </summary>
    <div class="youtube-resource-list">${resources.map(([title, description, query]) => `
    <article class="youtube-resource-card">
      <div class="youtube-resource-icon"><i class="fa-brands fa-youtube"></i></div>
      <h3>${escapeHTML(title)}</h3><p>${escapeHTML(description)}</p>
      <a class="youtube-watch-link" href="https://www.youtube.com/results?search_query=${query}" target="_blank" rel="noopener noreferrer">Watch on YouTube <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
    </article>`).join('')}</div>
  </details>`;
  const moduleName = MODULE_NAMES[moduleNumber];
  if (moduleName) {
    document.body.dataset.moduleTitle = moduleName;
    document.title = `Unit ${moduleNumber}: ${moduleName} | DataOrbit`;
    const heading = document.querySelector('.page-heading h1');
    if (heading) heading.textContent = moduleName;
    const eyebrow = document.querySelector('.page-heading .eyebrow');
    if (eyebrow) eyebrow.textContent = `Unit ${moduleNumber}`;
  }
}

function openPdfDatabase() {
  if (!('indexedDB' in window)) {
    return Promise.reject(new Error('This browser does not support IndexedDB.'));
  }
  if (!pdfDatabasePromise) {
    pdfDatabasePromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(PDF_DATABASE_NAME, PDF_DATABASE_VERSION);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains(PDF_STORE_NAME)) {
          database.createObjectStore(PDF_STORE_NAME, { keyPath: 'id' });
        }
        if (!database.objectStoreNames.contains(PROJECT_FILE_STORE_NAME)) {
          database.createObjectStore(PROJECT_FILE_STORE_NAME, { keyPath: 'id' });
        }
      };
      request.onsuccess = () => {
        const database = request.result;
        database.onversionchange = () => database.close();
        migrateLegacyPDFs(database)
          .then(() => resolve(database))
          .catch((error) => {
            showToast('Could not migrate older saved PDFs. They are still available in this browser’s previous storage.', 'error');
            resolve(database);
            console.error('Legacy PDF migration failed:', error);
          });
      };
      request.onerror = () => reject(request.error || new Error('Could not open PDF storage.'));
      request.onblocked = () => reject(new Error('PDF storage is busy in another tab. Close other DataOrbit tabs and retry.'));
    });
    pdfDatabasePromise.catch(() => {
      pdfDatabasePromise = undefined;
    });
  }
  return pdfDatabasePromise;
}

async function migrateLegacyPDFs(database) {
  let legacyItems;
  try {
    const stored = localStorage.getItem(LEGACY_PDF_STORAGE_KEY);
    if (!stored) return;
    legacyItems = JSON.parse(stored);
  } catch (error) {
    throw new Error('Previously saved PDFs could not be read.');
  }
  if (!Array.isArray(legacyItems) || legacyItems.length === 0) return;

  const converted = await Promise.all(legacyItems
    .filter((item) => item && typeof item.data === 'string')
    .map(async (item) => {
      const response = await fetch(item.data);
      if (!response.ok) throw new Error('A previously saved PDF could not be converted.');
      return {
        id: item.id || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        title: item.title || 'Saved Unit 1 PDF',
        moduleNumber: '1',
        moduleName: 'Module 1: Introduction to Data Science',
        fileName: item.fileName || `${item.title || 'module-1'}.pdf`,
        file: await response.blob()
      };
    }));
  if (!converted.length) return;

  await new Promise((resolve, reject) => {
    const transaction = database.transaction(PDF_STORE_NAME, 'readwrite');
    const store = transaction.objectStore(PDF_STORE_NAME);
    converted.forEach((item) => store.put(item));
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error || new Error('Could not migrate older PDFs.'));
    transaction.onabort = () => reject(transaction.error || new Error('Migrating older PDFs was cancelled.'));
  });
  writeStoredPdfIds('1', converted.map((item) => item.id));
  localStorage.removeItem(LEGACY_PDF_STORAGE_KEY);
}

async function getStoredPDFs() {
  const moduleNumber = document.body.dataset.moduleNumber;
  let pdfs = await fetchModulePdfList(moduleNumber);
  const migrated = 'indexedDB' in window && await migrateBrowserStoredPDFs(moduleNumber, pdfs);
  if (migrated) pdfs = await fetchModulePdfList(moduleNumber);
  writeStoredPdfIds(moduleNumber, pdfs.map((pdf) => pdf.id));
  return pdfs;
}

async function saveStoredPDF(pdf) {
  const savedPdf = await uploadPdfToServer(pdf);
  writeStoredPdfIds(pdf.moduleNumber, [...readStoredPdfIds(pdf.moduleNumber), savedPdf.id]);
  return savedPdf;
}

async function fetchModulePdfList(moduleNumber) {
  const response = await fetchApi(`/api/modules/${encodeURIComponent(moduleNumber)}/pdfs`);
  if (!response.ok) {
    throw new Error(await getApiErrorMessage(response, 'Could not load saved PDFs.'));
  }
  const pdfs = await response.json();
  if (!Array.isArray(pdfs)) throw new Error('The PDF service returned an invalid list.');
  return pdfs;
}

async function uploadPdfToServer(pdf) {
  const formData = new FormData();
  formData.append('title', pdf.title);
  formData.append('pdf', pdf.file, pdf.fileName);
  const response = await fetchApi(`/api/modules/${encodeURIComponent(pdf.moduleNumber)}/pdfs`, {
    method: 'POST',
    body: formData
  });
  if (!response.ok) {
    throw new Error(await getApiErrorMessage(response, 'Could not save this PDF.'));
  }
  return response.json();
}

async function fetchApi(url, options) {
  try {
    return await fetch(url, options);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('The PDF server is unavailable. Start it with "npm start" and open this site at http://127.0.0.1:3000.');
    }
    throw error;
  }
}

async function migrateBrowserStoredPDFs(moduleNumber, serverPdfs) {
  let localPdfs;
  try {
    const database = await openPdfDatabase();
    localPdfs = await new Promise((resolve, reject) => {
      const transaction = database.transaction(PDF_STORE_NAME, 'readonly');
      const request = transaction.objectStore(PDF_STORE_NAME).getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Could not read browser-saved PDFs.'));
    });
  } catch (error) {
    showPdfStorageError(error);
    return false;
  }
  const serverIds = new Set(serverPdfs.map((pdf) => pdf.id));
  const localModulePdfs = localPdfs.filter((pdf) => pdf.file instanceof Blob && (
    pdf.moduleNumber === moduleNumber
    || (!pdf.moduleNumber && moduleNumber === '1' && pdf.moduleName === 'Module 1: Introduction to Data Science')
  ));
  let migrated = false;
  for (const pdf of localModulePdfs) {
    if (serverIds.has(pdf.id)) continue;
    try {
      const saved = await uploadPdfToServer({
        title: pdf.title || pdf.fileName || `Unit ${moduleNumber} PDF`,
        moduleNumber,
        fileName: pdf.fileName || 'saved.pdf',
        file: pdf.file
      });
      serverIds.add(saved.id);
      await removeBrowserStoredPDF(pdf.id);
      migrated = true;
    } catch (error) {
      showToast(`A PDF saved in this browser could not be copied to the server: ${error.message}`, 'error');
      console.error('Browser PDF migration failed:', error);
    }
  }
  return migrated;
}

async function removeBrowserStoredPDF(id) {
  const database = await openPdfDatabase();
  await new Promise((resolve, reject) => {
    const transaction = database.transaction(PDF_STORE_NAME, 'readwrite');
    transaction.objectStore(PDF_STORE_NAME).delete(id);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error || new Error('Could not remove the migrated browser PDF.'));
    transaction.onabort = () => reject(transaction.error || new Error('Removing the migrated browser PDF was cancelled.'));
  });
}

async function removeStoredPDF(id) {
  const moduleNumber = document.body.dataset.moduleNumber;
  const response = await fetchApi(`/api/modules/${encodeURIComponent(moduleNumber)}/pdfs/${encodeURIComponent(id)}`, {
    method: 'DELETE'
  });
  if (!response.ok) {
    throw new Error(await getApiErrorMessage(response, 'Could not delete this PDF.'));
  }
  writeStoredPdfIds(moduleNumber, readStoredPdfIds(moduleNumber).filter((savedId) => savedId !== id));
}

async function getApiErrorMessage(response, fallback) {
  try {
    const payload = await response.json();
    if (payload && typeof payload.error === 'string') return payload.error;
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
  }
  return fallback;
}

function pdfIdsStorageKey(moduleNumber) {
  const key = PDF_MODULE_STORAGE_KEYS[moduleNumber];
  if (!key) throw new Error(`No PDF storage key is configured for Unit ${moduleNumber}.`);
  return key;
}

function readStoredPdfIds(moduleNumber) {
  const key = pdfIdsStorageKey(moduleNumber);
  let parsed;
  try {
    const stored = localStorage.getItem(key);
    parsed = stored ? JSON.parse(stored) : [];
  } catch (error) {
    throw new Error(`The saved PDF list for Unit ${moduleNumber} could not be read.`);
  }
  if (!Array.isArray(parsed) || parsed.some((id) => typeof id !== 'string')) {
    throw new Error(`The saved PDF list for Unit ${moduleNumber} is invalid.`);
  }
  return parsed;
}

function writeStoredPdfIds(moduleNumber, ids) {
  const key = pdfIdsStorageKey(moduleNumber);
  try {
    localStorage.setItem(key, JSON.stringify([...new Set(ids)]));
  } catch (error) {
    throw new Error(`The saved PDF list for Unit ${moduleNumber} could not be updated. Free browser storage and try again.`);
  }
}

function showPdfStorageError(error) {
  if (error && (error.name === 'QuotaExceededError' || error.name === 'NS_ERROR_DOM_QUOTA_REACHED')) {
    showToast('Browser storage is full. Remove saved PDFs or free space and try again.', 'error');
    return;
  }
  showToast(error && error.message ? error.message : 'Could not access PDF storage. Please try again.', 'error');
}

function showPdfServerNotice() {
  if (window.location.protocol !== 'file:') return;
  const hint = document.querySelector('#pdfModal .form-hint');
  if (hint) {
    hint.innerHTML = 'PDF upload needs the local server. Open <a href="http://127.0.0.1:3000/module'
      + escapeHTML(document.body.dataset.moduleNumber)
      + '.html">this module from DataOrbit</a>, then select the PDF again.';
  }
}

function isGitHubPages() {
  return window.location.hostname.endsWith('.github.io');
}

async function isPdfUploadApiAvailable() {
  let response;
  try {
    response = await fetch('api/health');
  } catch (error) {
    if (error instanceof TypeError) return false;
    throw error;
  }
  if (response.status === 404 || !response.headers.get('content-type')?.includes('application/json')) return false;
  if (!response.ok) throw new Error('Could not check whether the PDF upload server is available.');
  const health = await response.json();
  if (!health || health.status !== 'ok') throw new Error('The PDF upload server returned an invalid health response.');
  return true;
}

function setupPublishedPdfCatalog() {
  const addButton = document.getElementById('addModulePdfBtn');
  if (isGitHubPages() && addButton) addButton.hidden = true;
  const actions = document.querySelector('.module-detail-actions');
  if (isGitHubPages() && actions) {
    const hint = document.createElement('p');
    hint.className = 'form-hint';
    hint.textContent = 'To add PDFs on GitHub Pages, place them in the pdfs folder and add them to pdfs.json in the GitHub repository.';
    actions.insertAdjacentElement('afterend', hint);
  }
}

async function getPublishedModulePDFs(moduleNumber) {
  const response = await fetch('pdfs.json');
  if (!response.ok) throw new Error('Could not load the published PDF list.');
  const catalog = await response.json();
  const modulePdfs = catalog && catalog[moduleNumber];
  if (!Array.isArray(modulePdfs)) throw new Error('The published PDF list has an invalid format.');
  return modulePdfs.map((pdf) => {
    if (!pdf || typeof pdf.title !== 'string' || !pdf.title.trim()
      || typeof pdf.path !== 'string'
      || !new RegExp(`^pdfs/module${moduleNumber}/[A-Za-z0-9][A-Za-z0-9._-]*\\.pdf$`, 'i').test(pdf.path)) {
      throw new Error(`The published PDF list for Unit ${moduleNumber} contains an invalid entry.`);
    }
    const fileName = pdf.path.split('/').pop();
    return {
      id: `published-${moduleNumber}-${fileName}`,
      title: pdf.title,
      fileName,
      path: pdf.path,
      readOnly: true
    };
  });
}

async function viewPDFs() {
  const content = document.getElementById('pdfListContent');
  const moduleNumber = document.body.dataset.moduleNumber;
  content.innerHTML = '<div class="empty-state">Loading saved PDFs…</div>';
  openModal('pdfListModal');
  let pdfs;
  let showUploadServerNotice = false;
  try {
    const publishedPdfs = await getPublishedModulePDFs(moduleNumber);
    if (isGitHubPages() || !await isPdfUploadApiAvailable()) {
      pdfs = publishedPdfs;
      showUploadServerNotice = !isGitHubPages();
    } else {
      const uploadedPdfs = (await getStoredPDFs()).filter((pdf) =>
        pdf.moduleNumber === moduleNumber
        || (!pdf.moduleNumber && moduleNumber === '1' && pdf.moduleName === 'Module 1: Introduction to Data Science')
      );
      pdfs = [...publishedPdfs, ...uploadedPdfs];
    }
  } catch (error) {
    content.innerHTML = '<div class="empty-state">Could not load saved PDFs.</div>';
    showPdfStorageError(error);
    return;
  }
  const notice = showUploadServerNotice
    ? '<p class="form-hint">Showing published PDFs. User-uploaded PDFs require the DataOrbit server.</p>'
    : '';
  content.innerHTML = notice + (pdfs.length ? pdfs.map((pdf) => `
    <article class="list-item">
      <div><h4>${escapeHTML(pdf.title)}</h4><small>${pdf.readOnly ? 'Published · read-only' : escapeHTML(pdf.fileName || 'PDF')}</small></div>
      <div class="list-actions">${pdf.readOnly
        ? `<button class="open-pdf-btn" data-action="open-pdf" data-id="${escapeHTML(pdf.id)}">Read in Flipbook</button>`
        : `<button class="open-pdf-btn" data-action="open-pdf" data-id="${escapeHTML(pdf.id)}">Read PDF</button><button class="delete-pdf-btn" data-action="delete-pdf" data-id="${escapeHTML(pdf.id)}">Delete PDF</button>`}</div>
    </article>`).join('') : '<div class="empty-state">No PDFs added yet.</div>');
  openModal('pdfListModal');
}

async function deletePDF(id) {
  try {
    await removeStoredPDF(id);
    await viewPDFs();
    showToast('PDF deleted.');
  } catch (error) {
    showPdfStorageError(error);
  }
}

async function openPDF(id) {
  if (document.body.dataset.moduleNumber) {
    await openPdfFlipbook(id);
    return;
  }
  const pdfWindow = window.open('', '_blank');
  if (!pdfWindow) {
    showToast('Allow pop-ups to open the PDF in a new tab.', 'error');
    return;
  }
  try {
    const pdf = (await getStoredPDFs()).find((item) => item.id === id);
    if (!pdf || !(pdf.file instanceof Blob)) {
      pdfWindow.close();
      showToast('This PDF could not be found in saved storage.', 'error');
      return;
    }
    const objectUrl = URL.createObjectURL(pdf.file);
    pdfWindow.location.replace(objectUrl);
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
  } catch (error) {
    pdfWindow.close();
    showToast('The saved PDF could not be opened.', 'error');
  }
}

function updatePdfPageNumber(pageIndex) {
  const count = pdfDocument ? pdfDocument.numPages : 0;
  const pageNumber = document.getElementById('pdfPageNumber');
  const currentPage = Math.min(pageIndex + 1, count);
  if (pageNumber) pageNumber.textContent = `Page ${currentPage} of ${count}`;
  const previousButton = document.getElementById('prevBtn');
  const nextButton = document.getElementById('nextBtn');
  if (previousButton) previousButton.disabled = !pdfBookReady || currentPage <= 1;
  if (nextButton) nextButton.disabled = !pdfBookReady || currentPage >= count;
}

function getPdfBookLayout() {
  if (!pdfBookDimensions) return undefined;
  const stage = document.getElementById('pdfFlipbookStage');
  const mobile = window.matchMedia('(max-width: 760px)').matches;
  const display = pdfDocument.numPages === 1 || mobile ? 'single' : 'double';
  const pageCountAcross = display === 'double' ? 2 : 1;
  const stageStyle = window.getComputedStyle(stage);
  const availableWidth = Math.max(stage.clientWidth - parseFloat(stageStyle.paddingLeft) - parseFloat(stageStyle.paddingRight) - 2, 1);
  const availableHeight = Math.max(stage.clientHeight - parseFloat(stageStyle.paddingTop) - parseFloat(stageStyle.paddingBottom) - 2, 1);
  const scale = Math.min(
    1,
    availableWidth / (pdfBookDimensions.width * pageCountAcross),
    availableHeight / pdfBookDimensions.height
  ) * pdfZoom;
  return {
    display,
    scale,
    width: Math.max(1, Math.round(pdfBookDimensions.width * pageCountAcross * scale)),
    height: Math.max(1, Math.round(pdfBookDimensions.height * scale))
  };
}

function resizePdfBook() {
  if (!pdfBookDimensions) return;
  const layout = getPdfBookLayout();
  const book = document.getElementById('flipbook');
  if (!book) return;
  book.querySelectorAll('.pdf-book-page').forEach((page) => {
    page.style.width = `${pdfBookDimensions.width * layout.scale}px`;
    page.style.height = `${pdfBookDimensions.height * layout.scale}px`;
    const canvas = page.querySelector('canvas');
    canvas.style.width = `${Number(canvas.dataset.pageWidth) * layout.scale}px`;
    canvas.style.height = `${Number(canvas.dataset.pageHeight) * layout.scale}px`;
  });
  if (pdfBookReady && window.jQuery) {
    jQuery('#flipbook').turn('display', layout.display);
    jQuery('#flipbook').turn('size', layout.width, layout.height);
  }
}

function closePdfFlipbook() {
  const viewer = document.getElementById('pdfBookViewer');
  if (!viewer) return;
  setPdfViewerExpanded(false);
  pdfBookReady = false;
  const previousButton = document.getElementById('prevBtn');
  const nextButton = document.getElementById('nextBtn');
  if (previousButton) previousButton.disabled = true;
  if (nextButton) nextButton.disabled = true;
  if (pdfDocument) {
    pdfDocument.destroy();
    pdfDocument = undefined;
  }
  if (pdfObjectUrl) {
    URL.revokeObjectURL(pdfObjectUrl);
    pdfObjectUrl = undefined;
  }
  document.getElementById('pdfFlipbookStage').innerHTML = '';
  viewer.hidden = true;
  pdfZoom = 1;
  pdfBookDimensions = undefined;
}

function setPdfViewerExpanded(expanded) {
  const viewer = document.getElementById('pdfBookViewer');
  const button = document.getElementById('togglePdfViewerBtn');
  if (!viewer || !button) return;
  viewer.classList.toggle('is-expanded', expanded);
  button.setAttribute('aria-label', expanded ? 'Collapse PDF viewer' : 'Expand PDF viewer');
  button.title = expanded ? 'Collapse PDF viewer' : 'Expand PDF viewer';
  button.innerHTML = `<i class="fa-solid fa-${expanded ? 'compress' : 'expand'}"></i>`;
  window.requestAnimationFrame(() => resizePdfBook());
}

async function openPdfFlipbook(id) {
  const viewer = document.getElementById('pdfBookViewer');
  const status = document.getElementById('pdfViewerStatus');
  const stage = document.getElementById('pdfFlipbookStage');
  closePdfFlipbook();
  viewer.hidden = false;
  status.textContent = 'Loading your PDF…';
  closeModal('pdfListModal');

  try {
    if (!window.pdfjsLib || !window.jQuery || !jQuery.fn.turn) {
      throw new Error('The PDF reader could not load. Check your internet connection and reload the page.');
    }
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const moduleNumber = document.body.dataset.moduleNumber;
    const publishedPdf = (await getPublishedModulePDFs(moduleNumber)).find((item) => item.id === id);
    const downloadLink = document.getElementById('downloadPdfBtn');
    let pdf;
    let pdfFile;
    if (publishedPdf) {
      pdf = publishedPdf;
      downloadLink.hidden = true;
      const fileResponse = await fetch(publishedPdf.path);
      if (!fileResponse.ok) throw new Error('The published PDF file could not be loaded.');
      pdfFile = await fileResponse.blob();
    } else {
      pdf = (await getStoredPDFs()).find((item) => item.id === id);
      if (!pdf) throw new Error('This PDF could not be found in saved storage.');
      downloadLink.hidden = false;
      const fileResponse = await fetchApi(`/api/modules/${encodeURIComponent(moduleNumber)}/pdfs/${encodeURIComponent(id)}/file`);
      if (!fileResponse.ok) {
        throw new Error(await getApiErrorMessage(fileResponse, 'The saved PDF file could not be loaded.'));
      }
      pdfFile = await fileResponse.blob();
    }
    document.getElementById('pdfViewerTitle').textContent = pdf.title;
    if (pdfFile.type !== 'application/pdf' || pdfFile.size === 0) {
      throw new Error('The server returned an invalid or empty PDF file.');
    }
    pdfObjectUrl = URL.createObjectURL(pdfFile);
    if (!publishedPdf) {
      downloadLink.href = pdfObjectUrl;
      downloadLink.download = pdf.fileName || `${pdf.title}.pdf`;
    }

    pdfDocument = await pdfjsLib.getDocument({ data: await pdfFile.arrayBuffer() }).promise;
    status.textContent = `Rendering ${pdfDocument.numPages} PDF pages…`;
    const pages = [];
    pdfBookDimensions = { width: 0, height: 0 };
    for (let index = 0; index < pdfDocument.numPages; index += 1) {
      status.textContent = `Rendering page ${index + 1} of ${pdfDocument.numPages}…`;
      const pdfPage = await pdfDocument.getPage(index + 1);
      const viewport = pdfPage.getViewport({ scale: 1 });
      pdfBookDimensions.width = Math.max(pdfBookDimensions.width, viewport.width);
      pdfBookDimensions.height = Math.max(pdfBookDimensions.height, viewport.height);
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      canvas.dataset.pageWidth = String(viewport.width);
      canvas.dataset.pageHeight = String(viewport.height);
      await pdfPage.render({
        canvasContext: canvas.getContext('2d'),
        viewport
      }).promise;
      const pageElement = document.createElement('div');
      pageElement.className = 'pdf-book-page';
      pageElement.setAttribute('aria-label', `PDF page ${index + 1}`);
      pageElement.appendChild(canvas);
      pages.push(pageElement);
    }
    const book = document.createElement('div');
    book.id = 'flipbook';
    book.className = 'pdf-flipbook';
    book.replaceChildren(...pages);
    stage.replaceChildren(book);
    await new Promise((resolve) => window.requestAnimationFrame(resolve));
    resizePdfBook();
    const layout = getPdfBookLayout();
    jQuery('#flipbook').turn({
      width: layout.width,
      height: layout.height,
      display: layout.display,
      autoCenter: true,
      acceleration: true,
      gradients: true,
      duration: 700
    });
    pdfBookReady = true;
    jQuery('#flipbook').bind('turned', (event, pageNumber) => {
      updatePdfPageNumber(pageNumber - 1);
    });
    resizePdfBook();
    updatePdfPageNumber(0);
    status.textContent = 'Use the arrows, page corners, keyboard, or swipe to turn pages.';
    viewer.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (error) {
    closePdfFlipbook();
    viewer.hidden = false;
    status.textContent = error.message || 'Could not open the selected PDF.';
    stage.innerHTML = '<div class="empty-state">The PDF could not be displayed.</div>';
    showPdfStorageError(error);
  }
}

function flipPdfPage(direction) {
  if (!pdfBookReady || !window.jQuery) return;
  jQuery('#flipbook').turn(direction === 'next' ? 'next' : 'previous');
}

function setPdfZoom(direction) {
  if (!pdfBookReady) return;
  const book = jQuery('#flipbook');
  const currentPage = book.turn('page');
  pdfZoom = Math.max(0.65, Math.min(1.75, pdfZoom + direction * 0.15));
  resizePdfBook();
  book.turn('page', currentPage);
}

function renderResources() {
  const grid = document.getElementById('resourcesGrid');
  if (!grid) return;
  const subjectId = getResourceSubjectId();
  const subject = subjectTracks[subjectId];
  const subjectName = document.getElementById('resourcesSubjectName');
  const subjectDescription = document.getElementById('resourcesSubjectDescription');
  const resourcesTitle = document.getElementById('resourcesTitle');
  if (subjectName) subjectName.textContent = subject.name;
  if (resourcesTitle) resourcesTitle.textContent = `${subject.name} — Resources`;
  if (subjectDescription) {
    subjectDescription.textContent = subjectId === 'cloud-computing'
      ? 'Curated official documentation, training, and hands-on references for cloud platforms and operations.'
      : 'Curated places to learn, reference, and practice data science.';
  }
  const custom = readStorage(RESOURCE_STORAGE_KEY);
  const customForSubject = custom.filter((item) => item.subject === subjectId || (!item.subject && subjectId === 'data-science'));
  const subjectResources = subjectId === 'cloud-computing' ? cloudResources : resources;
  grid.innerHTML = [...subjectResources, ...customForSubject.map((item) => ({ ...item, custom: true }))].map((resource) => `
    <article class="resource-card">
      <span class="type-tag">${escapeHTML(resource.type)}</span><h2>${escapeHTML(resource.title)}</h2>
      <div class="meta"><strong>Topic:</strong> ${escapeHTML(resource.topic)}</div>
      <a class="open-link" href="${escapeHTML(resource.url)}" target="_blank" rel="noopener noreferrer">Open Resource <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
      ${resource.custom ? `<button class="delete-btn" data-action="delete-resource" data-id="${escapeHTML(resource.id)}">Delete</button>` : ''}
    </article>`).join('');
}

function getResourceSubjectId() {
  return new URLSearchParams(window.location.search).get('subject') === 'cloud-computing' ? 'cloud-computing' : 'data-science';
}

function renderCertifications() {
  const container = document.getElementById('certificationDomains');
  if (!container) return;
  container.innerHTML = certificationDomains.map((domain) => `
    <section class="certification-domain" aria-labelledby="cert-domain-${escapeHTML(domain.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}">
      <div class="section-header certification-domain-heading">
        <h2 id="cert-domain-${escapeHTML(domain.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'))}"><i class="${escapeHTML(domain.icon)}" aria-hidden="true"></i> ${escapeHTML(domain.name)}</h2>
      </div>
      <div class="certification-grid">${domain.certifications.map((certification) => `
        <article class="module-card certification-card">
          <span class="certification-organization">${escapeHTML(certification.organization)}</span>
          <h3>${escapeHTML(certification.title)}</h3>
          <span class="difficulty-badge difficulty-${certification.difficulty.toLowerCase()}">${escapeHTML(certification.difficulty)}</span>
          <h4>Key skills</h4>
          <ul class="skill-tags">${certification.skills.map((skill) => `<li>${escapeHTML(skill)}</li>`).join('')}</ul>
          <a class="primary-btn certification-link" href="${escapeHTML(certification.url)}" target="_blank" rel="noopener noreferrer">${certification.earned ? 'View Certificate' : 'Official exam &amp; learning details'} <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>
        </article>`).join('')}</div>
    </section>`).join('');
}

let selectedCareerFilter = 'all';

function renderCareers() {
  const grid = document.getElementById('careerGrid');
  if (!grid) return;
  const savedSkills = readLearningRecord(CAREER_SKILLS_STORAGE_KEY, 'career skill progress');
  grid.innerHTML = careerRoles
    .filter((role) => selectedCareerFilter === 'all' || role.category === selectedCareerFilter)
    .map((role) => {
      const roleId = role.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const roleSkills = savedSkills[roleId] && typeof savedSkills[roleId] === 'object' && !Array.isArray(savedSkills[roleId])
        ? savedSkills[roleId]
        : {};
      const learnedCount = role.skills.filter((skill) => roleSkills[skill] === true).length;
      const readiness = Math.round((learnedCount / role.skills.length) * 100);
      return `
      <article class="module-card career-card" data-career-card="${escapeHTML(roleId)}">
        <span class="career-domain-label">${role.category === 'cloud' ? 'Cloud Computing Career' : 'Data Science Career'}</span>
        <h2>${escapeHTML(role.title)}</h2>
        <p class="career-overview">${escapeHTML(role.overview)}</p>
        <div class="career-detail"><h3>Role &amp; day-to-day</h3><p>${escapeHTML(role.dayToDay)}</p></div>
        <div class="career-detail"><h3>Top hiring companies</h3><p>${role.companies.map(escapeHTML).join(' · ')}</p></div>
        <div class="career-detail"><h3>What companies look for</h3><p>${escapeHTML(role.expectations)}</p></div>
        <div class="career-detail"><h3>Must-have technical &amp; soft skills</h3>
          <div class="career-skill-list">${role.skills.map((skill) => {
            const isLearned = roleSkills[skill] === true;
            return `<label class="career-skill${isLearned ? ' is-learned' : ''}"><input type="checkbox" data-career-role="${escapeHTML(roleId)}" data-career-skill="${escapeHTML(skill)}" ${isLearned ? 'checked' : ''}><span class="career-skill-name">${escapeHTML(skill)}</span><small class="career-skill-status">${isLearned ? 'Learned' : 'Not yet'}</small></label>`;
          }).join('')}</div>
          <div class="career-readiness">
            <p data-readiness-count aria-live="polite">${learnedCount} / ${role.skills.length} Skills Learned — ${readiness}% Ready</p>
            <div class="career-progress-track" role="progressbar" aria-label="${escapeHTML(role.title)} skill readiness" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${readiness}" aria-valuetext="${readiness}% ready"><span style="width: ${readiness}%"></span></div>
          </div>
        </div>
        <div class="career-detail"><h3>Recommended certifications</h3><p>${role.certifications.map(escapeHTML).join(' · ')}</p></div>
        <div class="career-roadmap"><h3>Entry-level roadmap</h3><p>${escapeHTML(role.roadmap)}</p></div>
      </article>`;
    }).join('');
  document.querySelectorAll('[data-career-filter]').forEach((button) => {
    const active = button.dataset.careerFilter === selectedCareerFilter;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
}

function updateCareerReadiness(checkbox) {
  const card = checkbox.closest('.career-card');
  if (!card) return;
  const checkboxes = [...card.querySelectorAll('[data-career-skill]')];
  const learnedCount = checkboxes.filter((input) => input.checked).length;
  const readiness = Math.round((learnedCount / checkboxes.length) * 100);
  const summary = card.querySelector('[data-readiness-count]');
  const progress = card.querySelector('[role="progressbar"]');
  const skillLabel = checkbox.closest('.career-skill');
  if (summary) summary.textContent = `${learnedCount} / ${checkboxes.length} Skills Learned — ${readiness}% Ready`;
  if (progress) {
    progress.setAttribute('aria-valuenow', String(readiness));
    progress.setAttribute('aria-valuetext', `${readiness}% ready`);
    progress.firstElementChild.style.width = `${readiness}%`;
  }
  if (skillLabel) {
    skillLabel.classList.toggle('is-learned', checkbox.checked);
    skillLabel.querySelector('.career-skill-status').textContent = checkbox.checked ? 'Learned' : 'Not yet';
  }
}

function renderLabSubject() {
  const experimentList = document.getElementById('labExperimentList');
  if (!experimentList) return;
  const subjectId = new URLSearchParams(window.location.search).get('subject') === 'cloud-computing' ? 'cloud-computing' : 'data-science';
  const subjectName = document.getElementById('labSubjectName');
  const subjectDescription = document.getElementById('labSubjectDescription');
  const labTitle = document.getElementById('labTitle');
  const repositoryLink = document.getElementById('labRepositoryLink');
  if (subjectName) subjectName.textContent = subjectTracks[subjectId].name;
  if (labTitle) labTitle.textContent = `${subjectTracks[subjectId].name} — Lab Experiments`;
  if (repositoryLink) repositoryLink.hidden = subjectId !== 'data-science';
  if (subjectDescription) {
    subjectDescription.textContent = subjectId === 'cloud-computing'
      ? 'Practice cloud workflows, deployment concepts, and infrastructure exercises using the same interactive code workspace.'
      : 'Practice code, run experiments, and explore the lab repository.';
  }
  const experiments = subjectId === 'cloud-computing'
    ? ['Write a Python script that parses a cloud resource inventory', 'Create a Dockerfile for a small web service', 'Draft a least-privilege access policy and explain each permission', 'Model a virtual network with subnets and routing', 'Write a Terraform plan for a simple compute resource', 'Create a shell script that checks service health', 'Sketch a CI pipeline with build and test stages', 'Calculate monthly cost from sample usage data', 'Write an incident checklist for an unavailable service']
    : ['Perform basic operations using NumPy', 'Create and analyze a DataFrame using Pandas', 'Visualize a dataset using Matplotlib', 'Clean missing values in a dataset', 'Implement linear regression using Scikit-learn', 'Build a simple neural network using PyTorch', 'Write a Java program to calculate student grades', 'Write a C program for matrix addition', 'Write a C++ program to sort an array'];
  experimentList.innerHTML = experiments.map((experiment) => `<li>${escapeHTML(experiment)}</li>`).join('');
}

function viewResources() {
  const content = document.getElementById('resourceListContent');
  const subjectId = getResourceSubjectId();
  const userResources = readStorage(RESOURCE_STORAGE_KEY).filter((resource) => resource.subject === subjectId || (!resource.subject && subjectId === 'data-science'));
  content.innerHTML = userResources.length ? userResources.map((resource) => `
    <article class="list-item"><div><h4>${escapeHTML(resource.title)}</h4><small>${escapeHTML(resource.topic)} · ${escapeHTML(resource.type)}</small></div>
    <div class="list-actions"><a class="open-pdf-btn" href="${escapeHTML(resource.url)}" target="_blank" rel="noopener noreferrer">Open</a><button class="delete-pdf-btn" data-action="delete-resource" data-id="${escapeHTML(resource.id)}">Delete</button></div></article>`).join('') : '<div class="empty-state">No resources added yet.</div>';
  openModal('resourceListModal');
}

function deleteResource(id) {
  const remaining = readStorage(RESOURCE_STORAGE_KEY).filter((item) => item.id !== id);
  if (!writeStorage(RESOURCE_STORAGE_KEY, remaining)) {
    showToast('Could not update saved resources. Please try again.', 'error');
    return;
  }
  renderResources();
  const listModal = document.getElementById('resourceListModal');
  if (listModal && listModal.classList.contains('visible')) viewResources();
  showToast('Resource deleted.');
}

function updateTrackSelectorState() {
  document.querySelectorAll('[data-track-select]').forEach((button) => {
    const active = button.dataset.trackSelect === selectedLearningTrack;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function renderSubjects() {
  const grid = document.getElementById('subjectUnits');
  const overview = document.getElementById('subjectOverview');
  if (!grid || !overview) return;

  const track = subjectTracks[selectedLearningTrack];
  const assignmentsGrid = document.getElementById('subjectAssignments');
  const subjectHeading = document.getElementById('subjectsHeading');
  const subjectDescription = document.getElementById('subjectsDescription');
  if (subjectHeading) subjectHeading.textContent = `${track.name} — ${selectedSubjectView === 'assignments' ? 'Assignments' : 'Modules'}`;
  if (subjectDescription) {
    subjectDescription.textContent = selectedSubjectView === 'assignments'
      ? `Apply your ${track.name} learning with focused, portfolio-friendly assignments.`
      : 'Select a subject to explore its units, syllabus, notes, and learning progress.';
  }
  document.querySelectorAll('[data-subject-view]').forEach((button) => {
    const active = button.dataset.subjectView === selectedSubjectView;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
  const trackSelector = document.querySelector('[data-track-selector]');
  const requestedTrack = new URLSearchParams(window.location.search).get('subject');
  if (trackSelector) trackSelector.hidden = Object.prototype.hasOwnProperty.call(subjectTracks, requestedTrack);
  overview.hidden = selectedSubjectView === 'assignments';
  grid.hidden = selectedSubjectView === 'assignments';
  if (assignmentsGrid) assignmentsGrid.hidden = selectedSubjectView !== 'assignments';

  if (selectedSubjectView === 'assignments' && assignmentsGrid) {
    const assignments = subjectAssignments[selectedLearningTrack];
    assignmentsGrid.innerHTML = assignments.map((assignment, index) => `
      <article class="module-card assignment-card">
        <div class="assignment-card-header"><span class="assignment-number">Assignment ${String(index + 1).padStart(2, '0')}</span><span class="assignment-status"><i class="fa-regular fa-circle" aria-hidden="true"></i> Ready to start</span></div>
        <h2>${escapeHTML(assignment.title)}</h2>
        <p class="assignment-summary">${escapeHTML(assignment.description)}</p>
        <ul class="skill-tags">${assignment.skills.map((skill) => `<li>${escapeHTML(skill)}</li>`).join('')}</ul>
        <details class="assignment-problem">
          <summary class="secondary-btn">View Problem Statement</summary>
          <p>${escapeHTML(assignment.problemStatement)}</p>
        </details>
        ${assignment.pdf ? `<a class="secondary-btn assignment-pdf-link" href="${escapeHTML(assignment.pdf)}" target="_blank" rel="noopener noreferrer">Open Assignment PDF <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>` : ''}
        <a class="primary-btn assignment-compiler-link" href="lab.html?subject=${encodeURIComponent(selectedLearningTrack)}">Open Lab Compiler <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
      </article>`).join('');
  }

  const progressRecords = readLearningRecord(UNIT_PROGRESS_STORAGE_KEY, 'unit progress');
  const notesRecords = readLearningRecord(UNIT_NOTES_STORAGE_KEY, 'unit notes');
  const trackProgress = getTrackLearningRecord(progressRecords, selectedLearningTrack, 'unit progress');
  const trackNotes = getTrackLearningRecord(notesRecords, selectedLearningTrack, 'unit notes');
  const completedCount = track.units.filter((unit) => trackProgress[unit.id] === true).length;
  const progressPercent = Math.round((completedCount / track.units.length) * 100);

  updateTrackSelectorState();
  overview.innerHTML = `
    <div><span class="eyebrow">${escapeHTML(track.name)} pathway</span><h2>${escapeHTML(track.name)} units</h2><p>${escapeHTML(track.description)}</p></div>
    <div class="subject-progress-summary"><div><span>Progress</span><strong>${completedCount} / ${track.units.length} complete</strong></div><div class="subject-progress-track" role="progressbar" aria-label="${escapeHTML(track.name)} progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progressPercent}"><span style="width: ${progressPercent}%"></span></div></div>`;

  grid.innerHTML = track.units.map((unit, index) => {
    const isComplete = trackProgress[unit.id] === true;
    const notes = typeof trackNotes[unit.id] === 'string' ? trackNotes[unit.id] : '';
    return `
      <article class="module-card subject-unit-card">
        <div class="subject-unit-header"><span class="module-number">Unit ${String(index + 1).padStart(2, '0')}</span><label class="unit-completion"><input type="checkbox" aria-label="${isComplete ? 'Mark unit incomplete' : 'Mark unit complete'}" data-unit-complete="${escapeHTML(unit.id)}" ${isComplete ? 'checked' : ''}><span>${isComplete ? 'Completed' : 'Not started'}</span></label></div>
        <div><h2>${escapeHTML(unit.title)}</h2><p>${escapeHTML(unit.description)}</p></div>
        <ul class="topic-list">${unit.topics.map((topic) => `<li>${escapeHTML(topic)}</li>`).join('')}</ul>
        <details class="unit-syllabus"><summary>View syllabus</summary><ul>${unit.syllabus.map((topic) => `<li>${escapeHTML(topic)}</li>`).join('')}</ul></details>
        <label class="unit-notes-label" for="notes-${escapeHTML(unit.id)}">Personal notes<textarea id="notes-${escapeHTML(unit.id)}" data-unit-notes="${escapeHTML(unit.id)}" rows="3" placeholder="Add notes for this unit...">${escapeHTML(notes)}</textarea></label>
        ${unit.href ? `<a class="primary-btn subject-unit-link" href="${escapeHTML(unit.href)}">Open unit notes and PDFs <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>` : ''}
      </article>`;
  }).join('');
}

function selectSubjectView(view) {
  if (!['modules', 'assignments'].includes(view)) return;
  selectedSubjectView = view;
  const url = new URL(window.location.href);
  url.searchParams.set('subject', selectedLearningTrack);
  url.searchParams.set('view', view);
  window.history.replaceState({}, '', url);
  renderSubjects();
}

function getTrackLearningRecord(records, trackId, label) {
  const record = records[trackId];
  if (record === undefined) return {};
  if (!record || typeof record !== 'object' || Array.isArray(record)) {
    showToast(`Saved ${label} for this subject has an invalid format.`, 'error');
    return {};
  }
  return record;
}

function updateSubjectProgress(trackProgress) {
  const track = subjectTracks[selectedLearningTrack];
  const completedCount = track.units.filter((unit) => trackProgress[unit.id] === true).length;
  const progressPercent = Math.round((completedCount / track.units.length) * 100);
  const summary = document.querySelector('.subject-progress-summary');
  if (!summary) return;
  summary.querySelector('strong').textContent = `${completedCount} / ${track.units.length} complete`;
  const progressBar = summary.querySelector('[role="progressbar"]');
  progressBar.setAttribute('aria-valuenow', String(progressPercent));
  progressBar.firstElementChild.style.width = `${progressPercent}%`;
}

function selectLearningTrack(trackId) {
  if (!Object.prototype.hasOwnProperty.call(subjectTracks, trackId)) {
    showToast('Choose a valid subject track.', 'error');
    return;
  }
  selectedLearningTrack = trackId;
  try {
    localStorage.setItem(LEARNING_TRACK_STORAGE_KEY, trackId);
  } catch (error) {
    showToast(`Could not save your selected subject: ${error.message}`, 'error');
  }
  selectedToolCategory = 'All';
  updateTrackSelectorState();
  renderSubjects();
  renderToolCategories();
  filterTools();
  updateSkillsLabLink();
}

function updateSkillsLabLink() {
  const link = document.getElementById('openSkillsLabBtn');
  if (link) link.href = `lab.html?subject=${encodeURIComponent(selectedLearningTrack)}`;
}

function renderToolCategories() {
  const filters = document.getElementById('toolFilters');
  if (!filters) return;
  const trackTools = selectedLearningTrack === 'cloud-computing' ? cloudTools : tools;
  const categories = ['All', ...new Set(trackTools.map((tool) => tool.category))];
  filters.innerHTML = categories.map((category) => `
    <button class="filter-btn${category === selectedToolCategory ? ' active' : ''}" type="button" data-filter="${escapeHTML(category)}">${escapeHTML(category)}</button>`).join('');
}

function filterTools(category = selectedToolCategory) {
  const grid = document.getElementById('toolsGrid');
  if (!grid) return;
  const trackTools = selectedLearningTrack === 'cloud-computing' ? cloudTools : tools;
  const selectedCategory = category === 'All' || trackTools.some((tool) => tool.category === category) ? category : 'All';
  selectedToolCategory = selectedCategory;
  const matches = selectedCategory === 'All' ? trackTools : trackTools.filter((tool) => tool.category === selectedCategory);
  grid.innerHTML = matches.map((tool) => `
    <article class="tool-card"><div class="tool-top"><div class="tool-icon"><i class="${tool.icon}"></i></div><h2>${escapeHTML(tool.name)}</h2></div>
      <p>${escapeHTML(tool.purpose)}</p><div class="tool-meta">Best use case: ${escapeHTML(tool.useCase)}</div>
      <a class="learn-link" href="${escapeHTML(tool.url)}" target="_blank" rel="noopener noreferrer">Learn More</a></article>`).join('');
  document.querySelectorAll('.filter-btn').forEach((button) => button.classList.toggle('active', button.dataset.filter === selectedCategory));
}

function selectLanguage() {
  const selector = document.getElementById('languageSelect');
  const editor = document.getElementById('codeEditor');
  if (selector && editor) {
    const cloudLab = document.body.dataset.page === 'lab'
      && new URLSearchParams(window.location.search).get('subject') === 'cloud-computing';
    editor.value = (cloudLab ? cloudSampleCode[selector.value] : sampleCode[selector.value]) || '';
    editor.dispatchEvent(new Event('input', { bubbles: true }));
  }
}

function loadSampleCode() {
  selectLanguage();
  showToast('Sample code loaded.');
}

async function copyCode() {
  const editor = document.getElementById('codeEditor');
  if (!editor.value) {
    showToast('There is no code to copy.', 'error');
    return;
  }
  try {
    await navigator.clipboard.writeText(editor.value);
    showToast('Code copied to clipboard.');
  } catch (error) {
    editor.focus();
    editor.select();
    const copied = document.execCommand('copy');
    showToast(copied ? 'Code copied to clipboard.' : 'Clipboard access was denied.', copied ? 'success' : 'error');
  }
}

function resizeCodeEditor(editor) {
  editor.style.height = 'auto';
  editor.style.height = `${Math.min(Math.max(editor.scrollHeight, 320), 720)}px`;
}

function openCompiler(mode) {
  const language = document.getElementById('languageSelect').value;
  const pythonLanguages = ['Python', 'Pandas', 'PyTorch'];
  const compilerLinks = {
    Python: 'https://www.onlinegdb.com/online_python_compiler',
    Java: 'https://www.onlinegdb.com/online_java_compiler',
    C: 'https://www.onlinegdb.com/online_c_compiler',
    'C++': 'https://www.onlinegdb.com/online_cpp_compiler'
  };
  if (mode === 'colab') {
    if (!pythonLanguages.includes(language)) {
      showToast('Google Colab is available for Python, Pandas, and PyTorch.', 'error');
      return;
    }
    window.open('https://colab.research.google.com/', '_blank', 'noopener,noreferrer');
    return;
  }
  if (mode === 'compiler') {
    if (!compilerLinks[language]) {
      showToast('Use Google Colab for Pandas and PyTorch package support.', 'error');
      return;
    }
    window.open(compilerLinks[language], '_blank', 'noopener,noreferrer');
  }
}

function openGoogleColab() {
  return openCompiler('colab');
}

function openOnlineCompiler() {
  return openCompiler('compiler');
}

function applyTheme(themeId, persist = false) {
  const theme = THEMES[themeId] || THEMES[DEFAULT_THEME];
  const selectedTheme = Object.prototype.hasOwnProperty.call(THEMES, themeId) ? themeId : DEFAULT_THEME;
  document.documentElement.dataset.theme = selectedTheme;
  Object.entries({
    '--theme-light': theme.light,
    '--theme-background': theme.background,
    '--theme-dark': theme.dark,
    '--theme-secondary': theme.secondary,
    '--theme-button': theme.button,
    '--theme-card': theme.card,
    '--theme-muted': theme.muted
  }).forEach(([property, value]) => document.documentElement.style.setProperty(property, value));
  document.querySelectorAll('[data-theme-choice]').forEach((button) => {
    const selected = button.dataset.themeChoice === selectedTheme;
    button.closest('.theme-option')?.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, selectedTheme);
      showToast('Theme changed successfully.');
    } catch (error) {
      showToast('Theme changed for this page, but could not be saved in this browser.', 'error');
    }
  }
}

function setThemePickerOpen(isOpen) {
  const picker = document.getElementById('themePicker');
  const trigger = document.getElementById('changeThemeBtn');
  const panel = document.getElementById('themeOptionsPanel');
  if (!picker || !trigger || !panel) return;
  picker.classList.toggle('is-open', isOpen);
  trigger.setAttribute('aria-expanded', String(isOpen));
  panel.setAttribute('aria-hidden', String(!isOpen));
  panel.inert = !isOpen;
}

function readStoredArray(key) {
  try {
    const stored = localStorage.getItem(key);
    if (!stored) return [];
    const value = JSON.parse(stored);
    if (!Array.isArray(value)) throw new Error(`Stored data for ${key} is not a list.`);
    return value;
  } catch (error) {
    showToast(`Could not read saved data (${error.message}).`, 'error');
    throw error;
  }
}

function saveStoredArray(key, values) {
  try {
    localStorage.setItem(key, JSON.stringify(values));
    return true;
  } catch (error) {
    showToast(`Could not save data in this browser: ${error.message}`, 'error');
    return false;
  }
}

function makeId() {
  return window.crypto && typeof window.crypto.randomUUID === 'function'
    ? window.crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

async function viewProjects(folderName = '') {
  const container = document.getElementById('projectsList');
  if (!container) return;
  const projects = readStoredArray(PROJECT_STORAGE_KEY).filter((project) => !folderName || project.folderName === folderName);
  const title = document.getElementById('projectsListTitle');
  if (title) {
    title.textContent = folderName ? `Folder: ${folderName}` : 'All Projects';
    title.dataset.folder = folderName;
  }
  const back = document.getElementById('backToProjectsBtn');
  if (back) back.hidden = !folderName;
  let projectCards = projects.map((project) => `
    <article class="project-card glass-card">
      <h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.description || 'No description provided.')}</p>
      <p><strong>Folder:</strong> ${escapeHTML(project.folderName || 'Unfiled')}</p>
      <p><i class="fa-brands fa-github" aria-hidden="true"></i> <strong>GitHub:</strong> ${project.github ? `<a href="${escapeHTML(project.github)}" target="_blank" rel="noopener noreferrer">${escapeHTML(project.github)}</a>` : 'GitHub repository not added.'}</p>
      <div class="project-tags">${(project.tags || []).map((tag) => `<span>${escapeHTML(tag)}</span>`).join('')}</div>
      <div class="project-actions">${project.github ? `<button class="secondary-btn" data-action="open-github" data-url="${escapeHTML(project.github)}"><i class="fa-brands fa-github"></i> Open GitHub Repo</button>` : ''}
      <button class="ghost-btn" data-action="delete-project" data-id="${escapeHTML(project.id)}">Delete Project</button></div>
    </article>`).join('');
  let fileCards = '';
  if (folderName) {
    container.innerHTML = '<p class="empty-state">Loading folder contents…</p>';
    try {
      const folder = readStoredArray(FOLDER_STORAGE_KEY).find((item) => item.name === folderName);
      if (!folder) throw new Error('This folder could not be found. Refresh the page and try again.');
      const database = await openPdfDatabase();
      const files = await new Promise((resolve, reject) => {
        const transaction = database.transaction(PROJECT_FILE_STORE_NAME, 'readonly');
        const request = transaction.objectStore(PROJECT_FILE_STORE_NAME).getAll();
        request.onsuccess = () => resolve(request.result.filter((file) => file.folderId === folder.id));
        request.onerror = () => reject(request.error || new Error('Could not read files in this folder.'));
      });
      fileCards = files.map((file) => `
        <article class="project-card glass-card folder-open-file-card">
          <h3><i class="fa-regular fa-file" aria-hidden="true"></i> ${escapeHTML(file.name)}</h3>
          <p>${escapeHTML(file.type || 'File')} · ${formatFileSize(file.size)} · Added ${new Date(file.createdAt).toLocaleString()}</p>
          <div class="project-actions"><button class="secondary-btn" data-action="download-folder-file" data-id="${escapeHTML(file.id)}">Download File</button><button class="ghost-btn" data-action="delete-folder-file" data-id="${escapeHTML(file.id)}">Remove File</button></div>
        </article>`).join('');
    } catch (error) {
      showToast(`Could not open folder: ${error.message}`, 'error');
      fileCards = '';
    }
  }
  const contents = projectCards + fileCards;
  container.innerHTML = contents || `<p class="empty-state">${folderName ? 'This folder is empty.' : 'No projects added yet.'}</p>`;
}

function formatFileSize(size) {
  if (!Number.isFinite(size) || size < 0) return 'Unknown size';
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function deleteProject(id) {
  if (!window.confirm('Are you sure you want to delete this project?')) return;
  const projects = readStoredArray(PROJECT_STORAGE_KEY);
  if (!saveStoredArray(PROJECT_STORAGE_KEY, projects.filter((project) => project.id !== id))) return;
  viewProjects(document.getElementById('projectsListTitle')?.dataset.folder || '');
  viewFolders();
}

async function viewFolders() {
  const container = document.getElementById('foldersList');
  if (!container) return;
  container.innerHTML = '<p class="empty-state">Loading folders…</p>';
  const projects = readStoredArray(PROJECT_STORAGE_KEY);
  const folders = readStoredArray(FOLDER_STORAGE_KEY);
  let filesByFolder;
  try {
    filesByFolder = new Map();
    const database = await openPdfDatabase();
    const files = await new Promise((resolve, reject) => {
      const transaction = database.transaction(PROJECT_FILE_STORE_NAME, 'readonly');
      const request = transaction.objectStore(PROJECT_FILE_STORE_NAME).getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Could not read folder files.'));
    });
    files.forEach((file) => {
      const folderFiles = filesByFolder.get(file.folderId) || [];
      folderFiles.push(file);
      filesByFolder.set(file.folderId, folderFiles);
    });
  } catch (error) {
    showToast(`Could not load folder files: ${error.message}`, 'error');
    filesByFolder = new Map();
  }
  container.innerHTML = folders.map((folder) => `
    <article class="folder-card glass-card"><div class="folder-icon"><i class="fa-solid fa-folder-open"></i></div><h3>${escapeHTML(folder.name)}</h3>
      <p>${escapeHTML(folder.description || 'No description provided.')}</p><p>${projects.filter((project) => project.folderName === folder.name).length} projects</p>
      <div class="folder-files"><strong>Files (${(filesByFolder.get(folder.id) || []).length})</strong>
        ${(filesByFolder.get(folder.id) || []).map((file) => `<div class="folder-file-item"><span><i class="fa-regular fa-file" aria-hidden="true"></i> ${escapeHTML(file.name)}</span><button class="ghost-btn" data-action="download-folder-file" data-id="${escapeHTML(file.id)}">Download</button><button class="ghost-btn" data-action="delete-folder-file" data-id="${escapeHTML(file.id)}">Remove</button></div>`).join('') || '<p>No files added.</p>'}
      </div>
      <div class="project-actions"><button class="secondary-btn" data-action="open-folder" data-folder="${escapeHTML(folder.name)}">Open Folder</button><button class="ghost-btn" data-action="delete-folder" data-id="${escapeHTML(folder.id)}">Delete Folder</button></div></article>`).join('') || '<p class="empty-state">No folders added yet.</p>';
}

async function removeProjectFiles(folderId) {
  const database = await openPdfDatabase();
  await new Promise((resolve, reject) => {
    const transaction = database.transaction(PROJECT_FILE_STORE_NAME, 'readwrite');
    const store = transaction.objectStore(PROJECT_FILE_STORE_NAME);
    const request = store.getAll();
    request.onsuccess = () => request.result
      .filter((file) => file.folderId === folderId)
      .forEach((file) => store.delete(file.id));
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error('Could not remove folder files.'));
    transaction.onabort = () => reject(transaction.error || new Error('Removing folder files was cancelled.'));
  });
}

async function getProjectFile(id) {
  const database = await openPdfDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(PROJECT_FILE_STORE_NAME, 'readonly');
    const request = transaction.objectStore(PROJECT_FILE_STORE_NAME).get(id);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Could not read the selected folder file.'));
  });
}

async function downloadProjectFile(id) {
  try {
    const record = await getProjectFile(id);
    if (!record || !(record.file instanceof Blob)) throw new Error('The selected file could not be found.');
    const url = URL.createObjectURL(record.file);
    const link = document.createElement('a');
    link.href = url;
    link.download = record.name;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (error) {
    showToast(`Could not download folder file: ${error.message}`, 'error');
  }
}

async function deleteProjectFile(id) {
  if (!window.confirm('Remove this file from the folder?')) return;
  try {
    const database = await openPdfDatabase();
    await new Promise((resolve, reject) => {
      const transaction = database.transaction(PROJECT_FILE_STORE_NAME, 'readwrite');
      transaction.objectStore(PROJECT_FILE_STORE_NAME).delete(id);
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error || new Error('Could not remove this file.'));
      transaction.onabort = () => reject(transaction.error || new Error('Removing this file was cancelled.'));
    });
    await viewFolders();
    showToast('Folder file removed.');
  } catch (error) {
    showToast(`Could not remove folder file: ${error.message}`, 'error');
  }
}

function openFolder(folderName) {
  const folder = readStoredArray(FOLDER_STORAGE_KEY).find((item) => item.name === folderName);
  if (!folder) return showToast('This folder could not be found. Refresh the page and try again.', 'error');
  const title = document.getElementById('projectsListTitle');
  if (title) {
    title.dataset.folder = folderName;
    title.dataset.folderId = folder.id;
  }
  viewProjects(folderName);
  document.getElementById('projectsList')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function deleteFolder(id) {
  const folders = readStoredArray(FOLDER_STORAGE_KEY);
  const folder = folders.find((item) => item.id === id);
  if (!folder) return;
  if (!window.confirm(`Delete folder "${folder.name}"? Projects in it will become unfiled and its attached files will be deleted.`)) return;
  const projects = readStoredArray(PROJECT_STORAGE_KEY).map((project) => project.folderName === folder.name ? { ...project, folderName: '' } : project);
  if (!saveStoredArray(PROJECT_STORAGE_KEY, projects) || !saveStoredArray(FOLDER_STORAGE_KEY, folders.filter((item) => item.id !== id))) return;
  removeProjectFiles(id).then(viewFolders).catch((error) => {
    showToast(`Folder deleted, but its files could not be removed: ${error.message}`, 'error');
    viewFolders();
  });
  viewProjects();
}

function openGitHubRepo(url) {
  if (!url.startsWith('https://github.com/')) return showToast('This is not a valid GitHub repository URL.', 'error');
  window.open(url, '_blank', 'noopener,noreferrer');
}

async function runCode() {
  const editor = document.getElementById('codeEditor');
  const output = document.getElementById('codeOutput');
  const language = document.getElementById('languageSelect').value;
  if (!editor.value.trim()) return showToast('Write or load code before running it.', 'error');
  if (isGitHubPages()) {
    output.textContent = 'GitHub Pages cannot run code because it does not provide the required server. Use Open Online Compiler and paste your code there, or choose Open in Google Colab for Python, Pandas, or PyTorch.';
    output.classList.remove('execution-error');
    return;
  }
  output.textContent = 'Compiling and running your code…';
  output.classList.remove('execution-error');
  const runButton = document.getElementById('runCodeBtn');
  runButton.disabled = true;
  try {
    const response = await fetch('/api/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ language, code: editor.value })
    });
    let result;
    try {
      result = await response.json();
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
      throw new Error(response.status === 404
        ? 'The code-execution server is not available at this address. Start the DataOrbit Node server or use Open Online Compiler.'
        : 'The code-execution server returned an unexpected response. Check that the DataOrbit Node server is running.');
    }
    if (!response.ok) throw new Error(result.error || `Execution service returned HTTP ${response.status}.`);
    if (typeof result.status !== 'string' || typeof result.programOutput !== 'string') {
      throw new Error('The online compiler returned an invalid response.');
    }
    output.textContent = [
      result.programOutput,
      result.programError,
      result.compilerError,
      result.compilerOutput
    ].filter(Boolean).join('\n') || (result.status === '0' ? '(Program completed with no output.)' : `Program exited with status ${result.status}.`);
    if (result.status !== '0') output.classList.add('execution-error');
    if (['Pandas', 'PyTorch'].includes(language)) {
      output.textContent += '\n\nNote: The online compiler may not include Pandas or PyTorch. Use Google Colab if these imports are unavailable.';
    }
  } catch (error) {
    const message = window.location.protocol === 'file:'
      ? 'Open the Lab page at http://127.0.0.1:3000/lab.html to run code through the server.'
      : `Execution failed: ${error.message}`;
    output.textContent = message;
    output.classList.add('execution-error');
  } finally {
    runButton.disabled = false;
  }
}

function setupNavigation() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu');
  if (!toggle || !menu) return;
  const page = document.body.dataset.page;
  const subjectsActive = ['modules', 'module', 'module1', 'module2', 'module3', 'module4', 'module5', 'resources', 'lab'].includes(page);
  const homeActive = page === 'home';
  const toolsActive = page === 'tools';
  const certificationsActive = page === 'certifications';
  const careersActive = page === 'careers';
  const hackathonsActive = page === 'hackathons';
  const profileActive = page === 'profile';
  menu.innerHTML = `
    <a class="nav-link${homeActive ? ' active' : ''}" href="index.html"${homeActive ? ' aria-current="page"' : ''}>Home</a>
    <a class="nav-link${toolsActive ? ' active' : ''}" href="tools.html"${toolsActive ? ' aria-current="page"' : ''}>Skills &amp; Tools</a>
    <div class="nav-dropdown${subjectsActive ? ' active' : ''}">
      <button class="nav-link nav-top-link${subjectsActive ? ' active' : ''}" type="button" data-nav-toggle="subjects" aria-expanded="false" aria-haspopup="true" aria-controls="subjectsNavMenu"${subjectsActive ? ' aria-current="page"' : ''}>Subjects <i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button>
      <div class="nav-dropdown-menu" id="subjectsNavMenu">
        <div class="nav-subject-group">
          <button class="nav-subject-toggle" type="button" data-subject-toggle="cloud-computing" aria-expanded="false" aria-haspopup="true">Cloud Computing <i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>
          <div class="nav-submenu">
            <a class="nav-submenu-link" href="modules.html?subject=cloud-computing&amp;view=assignments">Assignments</a>
            <a class="nav-submenu-link" href="modules.html?subject=cloud-computing&amp;view=modules">Modules</a>
            <a class="nav-submenu-link" href="lab.html?subject=cloud-computing">Lab Experiments</a>
            <a class="nav-submenu-link" href="resources.html?subject=cloud-computing">Resources</a>
          </div>
        </div>
        <div class="nav-subject-group">
          <button class="nav-subject-toggle" type="button" data-subject-toggle="data-science" aria-expanded="false" aria-haspopup="true">Data Science <i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>
          <div class="nav-submenu">
            <a class="nav-submenu-link" href="modules.html?subject=data-science&amp;view=assignments">Assignments</a>
            <a class="nav-submenu-link" href="modules.html?subject=data-science&amp;view=modules">Modules</a>
            <a class="nav-submenu-link" href="lab.html?subject=data-science">Lab Experiments</a>
            <a class="nav-submenu-link" href="resources.html?subject=data-science">Resources</a>
          </div>
        </div>
      </div>
    </div>
    <a class="nav-link${certificationsActive ? ' active' : ''}" href="certifications.html"${certificationsActive ? ' aria-current="page"' : ''}>Certifications</a>
    <a class="nav-link${careersActive ? ' active' : ''}" href="careers.html"${careersActive ? ' aria-current="page"' : ''}>Careers</a>
    <a class="nav-link${hackathonsActive ? ' active' : ''}" href="hackathons.html"${hackathonsActive ? ' aria-current="page"' : ''}>Hackathons</a>
    <a class="nav-link${profileActive ? ' active' : ''}" href="profile.html"${profileActive ? ' aria-current="page"' : ''}>Profile</a>`;

  toggle.addEventListener('click', () => {
    const expanded = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(expanded));
  });
  menu.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const primaryToggle = target?.closest('[data-nav-toggle]');
    if (primaryToggle) {
      const expanded = primaryToggle.getAttribute('aria-expanded') !== 'true';
      primaryToggle.setAttribute('aria-expanded', String(expanded));
      primaryToggle.parentElement.classList.toggle('is-open', expanded);
      return;
    }
    const subjectToggle = target?.closest('[data-subject-toggle]');
    if (subjectToggle) {
      const expanded = subjectToggle.getAttribute('aria-expanded') !== 'true';
      subjectToggle.setAttribute('aria-expanded', String(expanded));
      subjectToggle.parentElement.classList.toggle('is-open', expanded);
      return;
    }
    if (target?.closest('a')) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      menu.querySelectorAll('.is-open').forEach((item) => item.classList.remove('is-open'));
      menu.querySelectorAll('[aria-expanded="true"]').forEach((button) => button.setAttribute('aria-expanded', 'false'));
    }
  });
  document.addEventListener('click', (event) => {
    if ((menu.classList.contains('open') || menu.querySelector('.is-open')) && !menu.parentElement.contains(event.target)) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    menu.classList.remove('open');
    menu.querySelectorAll('.is-open').forEach((item) => item.classList.remove('is-open'));
    menu.querySelectorAll('[aria-expanded="true"]').forEach((button) => button.setAttribute('aria-expanded', 'false'));
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  });
}

function setupPageEvents() {
  document.querySelectorAll('.close-modal').forEach((button) => button.addEventListener('click', () => closeModal(button.dataset.close)));
  document.querySelectorAll('.modal').forEach((modal) => modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal(modal.id);
  }));
  document.querySelectorAll('[data-track-selector]').forEach((selector) => selector.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const trackButton = target?.closest('[data-track-select]');
    if (trackButton && selector.contains(trackButton)) selectLearningTrack(trackButton.dataset.trackSelect);
  }));
  document.querySelectorAll('[data-subject-view]').forEach((button) => button.addEventListener('click', () => {
    selectSubjectView(button.dataset.subjectView);
  }));
  const careerFilters = document.getElementById('careerFilters');
  if (careerFilters) {
    careerFilters.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const filterButton = target?.closest('[data-career-filter]');
      if (!filterButton || !careerFilters.contains(filterButton)) return;
      selectedCareerFilter = filterButton.dataset.careerFilter;
      renderCareers();
    });
  }
  const careerGrid = document.getElementById('careerGrid');
  if (careerGrid) {
    careerGrid.addEventListener('change', (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const checkbox = target?.closest('[data-career-skill]');
      if (!checkbox || !careerGrid.contains(checkbox)) return;
      const role = careerRoles.find((item) => item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === checkbox.dataset.careerRole);
      const skill = checkbox.dataset.careerSkill;
      if (!role || !role.skills.includes(skill)) {
        checkbox.checked = !checkbox.checked;
        showToast('Could not update this career skill. Please reload the page and try again.', 'error');
        return;
      }

      const records = readLearningRecord(CAREER_SKILLS_STORAGE_KEY, 'career skill progress');
      const roleRecord = records[checkbox.dataset.careerRole];
      if (roleRecord !== undefined && (!roleRecord || typeof roleRecord !== 'object' || Array.isArray(roleRecord))) {
        checkbox.checked = !checkbox.checked;
        showToast('Saved career skill progress has an invalid format.', 'error');
        return;
      }
      const nextRecords = {
        ...records,
        [checkbox.dataset.careerRole]: { ...(roleRecord || {}), [skill]: checkbox.checked }
      };
      if (!writeLearningRecord(CAREER_SKILLS_STORAGE_KEY, nextRecords, 'career skill progress')) {
        checkbox.checked = !checkbox.checked;
        return;
      }
      updateCareerReadiness(checkbox);
    });
  }
  const subjectUnits = document.getElementById('subjectUnits');
  if (subjectUnits) {
    subjectUnits.addEventListener('change', (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const completionInput = target?.closest('[data-unit-complete]');
      if (completionInput) {
        const progressRecords = readLearningRecord(UNIT_PROGRESS_STORAGE_KEY, 'unit progress');
        const trackProgress = getTrackLearningRecord(progressRecords, selectedLearningTrack, 'unit progress');
        const unitId = completionInput.dataset.unitComplete;
        const wasComplete = trackProgress[unitId] === true;
        const nextProgress = { ...trackProgress, [unitId]: completionInput.checked };
        const nextRecords = { ...progressRecords, [selectedLearningTrack]: nextProgress };
        if (!writeLearningRecord(UNIT_PROGRESS_STORAGE_KEY, nextRecords, 'unit progress')) {
          completionInput.checked = wasComplete;
          return;
        }
        completionInput.nextElementSibling.textContent = completionInput.checked ? 'Completed' : 'Not started';
        updateSubjectProgress(nextProgress);
        return;
      }

      const notesInput = target?.closest('[data-unit-notes]');
      if (!notesInput) return;
      const notesRecords = readLearningRecord(UNIT_NOTES_STORAGE_KEY, 'unit notes');
      const trackNotes = getTrackLearningRecord(notesRecords, selectedLearningTrack, 'unit notes');
      const nextRecords = {
        ...notesRecords,
        [selectedLearningTrack]: { ...trackNotes, [notesInput.dataset.unitNotes]: notesInput.value }
      };
      if (writeLearningRecord(UNIT_NOTES_STORAGE_KEY, nextRecords, 'unit notes')) {
        showToast('Unit notes saved.');
      }
    });
  }
  const toolFilters = document.getElementById('toolFilters');
  if (toolFilters) {
    toolFilters.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const filterButton = target?.closest('[data-filter]');
      if (filterButton && toolFilters.contains(filterButton)) filterTools(filterButton.dataset.filter);
    });
  }
  document.addEventListener('keydown', (event) => {
    const viewer = document.getElementById('pdfBookViewer');
    const themePicker = document.getElementById('themePicker');
    const editingText = event.target instanceof HTMLElement
      && (event.target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName));
    if (viewer && !viewer.hidden && !editingText && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      flipPdfPage(event.key === 'ArrowRight' ? 'next' : 'previous');
    }
    if (event.key === 'Escape' && viewer && !viewer.hidden) {
      if (viewer.classList.contains('is-expanded')) setPdfViewerExpanded(false);
      else closePdfFlipbook();
    }
    if (event.key === 'Escape' && themePicker?.classList.contains('is-open')) {
      setThemePickerOpen(false);
      document.getElementById('changeThemeBtn')?.focus();
    }
    if (event.key === 'Escape') document.querySelectorAll('.modal.visible').forEach((modal) => closeModal(modal.id));
  });

  const viewPdfButton = document.getElementById('viewModulePdfsBtn');
  if (viewPdfButton) viewPdfButton.addEventListener('click', viewPDFs);
  const closePdfViewerButton = document.getElementById('closePdfViewerBtn');
  if (closePdfViewerButton) closePdfViewerButton.addEventListener('click', closePdfFlipbook);
  const previousPdfPageButton = document.getElementById('prevBtn');
  if (previousPdfPageButton) previousPdfPageButton.onclick = () => {
    if (pdfBookReady && window.jQuery) jQuery('#flipbook').turn('previous');
  };
  const nextPdfPageButton = document.getElementById('nextBtn');
  if (nextPdfPageButton) nextPdfPageButton.onclick = () => {
    if (pdfBookReady && window.jQuery) jQuery('#flipbook').turn('next');
  };
  const zoomOutPdfButton = document.getElementById('zoomOutPdfBtn');
  if (zoomOutPdfButton) zoomOutPdfButton.addEventListener('click', () => setPdfZoom(-1));
  const zoomInPdfButton = document.getElementById('zoomInPdfBtn');
  if (zoomInPdfButton) zoomInPdfButton.addEventListener('click', () => setPdfZoom(1));
  const togglePdfViewerButton = document.getElementById('togglePdfViewerBtn');
  if (togglePdfViewerButton) togglePdfViewerButton.addEventListener('click', () => {
    const viewer = document.getElementById('pdfBookViewer');
    setPdfViewerExpanded(!viewer.classList.contains('is-expanded'));
  });
  const flipbookStage = document.getElementById('pdfFlipbookStage');
  if (flipbookStage) {
    flipbookStage.addEventListener('click', (event) => {
      const page = event.target.closest('.pdf-book-page');
      if (!page) return;
      const pageBounds = page.getBoundingClientRect();
      const nearHorizontalCorner = event.clientX - pageBounds.left < 40 || pageBounds.right - event.clientX < 40;
      const nearVerticalCorner = event.clientY - pageBounds.top < 40 || pageBounds.bottom - event.clientY < 40;
      if (nearHorizontalCorner && nearVerticalCorner) return;
      const book = document.getElementById('flipbook');
      if (!book) return;
      const bounds = book.getBoundingClientRect();
      flipPdfPage(event.clientX >= bounds.left + bounds.width / 2 ? 'next' : 'previous');
    });
    let touchStart;
    flipbookStage.addEventListener('touchstart', (event) => {
      touchStart = event.changedTouches[0].clientX;
    }, { passive: true, capture: true });
    flipbookStage.addEventListener('touchend', (event) => {
      if (touchStart === undefined) return;
      const delta = event.changedTouches[0].clientX - touchStart;
      touchStart = undefined;
      if (Math.abs(delta) < 45) return;
      event.preventDefault();
      event.stopPropagation();
      flipPdfPage(delta < 0 ? 'next' : 'previous');
    }, { passive: false, capture: true });
  }
  window.addEventListener('resize', () => {
    window.clearTimeout(pdfResizeTimer);
    pdfResizeTimer = window.setTimeout(resizePdfBook, 120);
  });
  const viewResourcesButton = document.getElementById('viewMyResourcesBtn');
  if (viewResourcesButton) viewResourcesButton.addEventListener('click', viewResources);

  document.addEventListener('click', (event) => {
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;
    const id = actionButton.dataset.id;
    if (actionButton.dataset.action === 'open-pdf') openPDF(id);
    if (actionButton.dataset.action === 'delete-pdf') deletePDF(id);
    if (actionButton.dataset.action === 'delete-resource') deleteResource(id);
    if (actionButton.dataset.action === 'delete-project') deleteProject(id);
    if (actionButton.dataset.action === 'delete-folder') deleteFolder(id);
    if (actionButton.dataset.action === 'open-folder') openFolder(actionButton.dataset.folder);
    if (actionButton.dataset.action === 'download-folder-file') downloadProjectFile(id);
    if (actionButton.dataset.action === 'delete-folder-file') deleteProjectFile(id);
    if (actionButton.dataset.action === 'open-github') openGitHubRepo(actionButton.dataset.url);
  });

  const languageSelector = document.getElementById('languageSelect');
  if (languageSelector) languageSelector.addEventListener('change', () => {
    selectLanguage();
  });
  const sampleButton = document.getElementById('loadSampleCodeBtn');
  if (sampleButton) sampleButton.addEventListener('click', loadSampleCode);
  const copyButton = document.getElementById('copyCodeBtn');
  if (copyButton) copyButton.addEventListener('click', copyCode);
  const clearButton = document.getElementById('clearCodeBtn');
  if (clearButton) clearButton.addEventListener('click', () => {
    document.getElementById('codeEditor').value = '';
    document.getElementById('codeEditor').dispatchEvent(new Event('input', { bubbles: true }));
    showToast('Code cleared.');
  });
  const colabButton = document.getElementById('runColabBtn');
  if (colabButton) colabButton.addEventListener('click', openGoogleColab);
  const compilerButton = document.getElementById('openCompilerBtn');
  if (compilerButton) compilerButton.addEventListener('click', openOnlineCompiler);
  const themePicker = document.getElementById('themePicker');
  const changeThemeButton = document.getElementById('changeThemeBtn');
  const closeThemePickerButton = document.getElementById('closeThemePickerBtn');
  if (changeThemeButton) {
    changeThemeButton.addEventListener('click', () => {
      setThemePickerOpen(!themePicker.classList.contains('is-open'));
    });
  }
  if (closeThemePickerButton) {
    closeThemePickerButton.addEventListener('click', () => {
      setThemePickerOpen(false);
      changeThemeButton?.focus();
    });
  }
  document.querySelectorAll('[data-theme-choice]').forEach((button) => button.addEventListener('click', () => {
    applyTheme(button.dataset.themeChoice, true);
    setThemePickerOpen(false);
    changeThemeButton?.focus();
  }));
  document.addEventListener('click', (event) => {
    if (themePicker?.classList.contains('is-open') && !themePicker.contains(event.target)) {
      setThemePickerOpen(false);
    }
  });
  document.getElementById('backToProjectsBtn')?.addEventListener('click', () => {
    const title = document.getElementById('projectsListTitle');
    if (title) title.dataset.folder = '';
    viewProjects();
  });
  document.getElementById('runCodeBtn')?.addEventListener('click', runCode);
  const editor = document.getElementById('codeEditor');
  if (editor) {
    const editorStorageKey = document.body.dataset.page === 'lab'
      && new URLSearchParams(window.location.search).get('subject') === 'cloud-computing'
      ? `${EDITOR_STORAGE_KEY}:cloud-computing`
      : EDITOR_STORAGE_KEY;
    try {
      const savedDraft = localStorage.getItem(editorStorageKey);
      if (savedDraft !== null) {
        editor.value = savedDraft;
        editor.dataset.restoredDraft = 'true';
      }
    } catch (error) {
      showToast(`Could not restore editor draft: ${error.message}`, 'error');
    }
    resizeCodeEditor(editor);
    editor.addEventListener('input', () => {
      resizeCodeEditor(editor);
      try {
        localStorage.setItem(editorStorageKey, editor.value);
      } catch (error) {
        showToast(`Could not save editor draft: ${error.message}`, 'error');
      }
    });
  }
}

function init() {
  let savedTheme = DEFAULT_THEME;
  try {
    savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || DEFAULT_THEME;
  } catch (error) {
    showToast(`Could not read saved theme: ${error.message}`, 'error');
  }
  applyTheme(savedTheme);
  if (document.querySelector('[data-track-selector]')) {
    const query = new URLSearchParams(window.location.search);
    const requestedTrack = query.get('subject');
    selectedLearningTrack = Object.prototype.hasOwnProperty.call(subjectTracks, requestedTrack)
      ? requestedTrack
      : loadLearningTrack();
    selectedSubjectView = query.get('view') === 'assignments' ? 'assignments' : 'modules';
  }
  updateSkillsLabLink();
  ensureModulePdfLayout();
  showPdfServerNotice();
  setupPublishedPdfCatalog();
  setupNavigation();
  setupPageEvents();
  renderResources();
  renderLabSubject();
  renderCertifications();
  renderCareers();
  updateTrackSelectorState();
  renderSubjects();
  renderToolCategories();
  filterTools();
  const codeEditor = document.getElementById('codeEditor');
  if (codeEditor && !codeEditor.value && codeEditor.dataset.restoredDraft !== 'true') selectLanguage();
  viewFolders();
  if (document.getElementById('projectsList')) viewProjects();
}

document.addEventListener('DOMContentLoaded', init);
