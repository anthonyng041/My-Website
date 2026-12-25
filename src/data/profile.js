export const profile = {
  name: 'Anthony Nguyen',
  email: 'anthonyng041@gmail.com',
  phone: '(514) 582-8381',
  phoneHref: 'tel:+15145828381',
  location: 'Montréal, QC',
  github: 'https://github.com/anthonyng041',
  linkedin: 'https://www.linkedin.com/in/anthony-nguyen-a8b884251',
  smoothcomp: 'https://smoothcomp.com/en/profile/1288438',
  resume: `${import.meta.env.BASE_URL}Anthony-Nguyen-Resume.pdf`,
}

export const experience = {
  company: 'Intact',
  role: 'Full stack developer intern',
  team: 'Login and registration team',
  place: 'Montréal, QC',
  terms: ['January to April 2025', 'September to December 2025'],
  summary:
    'I worked on the login and registration app that customers of Intact, belairdirect and other Intact brands use to access their insurance. It is made up of a React and TypeScript micro-frontend and several Java, Kotlin and Spring Boot APIs.',
  points: [
    'Added email validation to the registration flow on both the frontend and the backend, so invalid addresses are caught in the browser and rejected by the API.',
    'Wrote and updated backend unit tests, and reviewed teammates’ pull requests.',
    'Upgraded libraries and fixed container vulnerabilities flagged by Twistlock to keep services secure and up to date.',
    'Deployed features and bug fixes to testing environments for QA.',
    'Found and fixed frontend bugs such as blank pages and broken buttons, and reported issues in other teams’ code to their owners.',
  ],
}

export const education = [
  {
    degree: 'Master’s in Computer Science',
    school: 'Université de Montréal',
    dates: '2025 to December 2027 (expected)',
  },
  {
    degree: 'Bachelor of Computer Science',
    school: 'Concordia University',
    dates: '2021 to 2024',
    note: 'GPA 3.57, Dean’s List 2022–2023',
  },
]

export const coursework = 'Data Science, Big Data Analytics, Machine Learning, Probabilistic Graphical Models, Artificial Intelligence'

export const skills = [
  ['Programming', 'Python, Java, Kotlin, JavaScript, TypeScript, SQL, HTML/CSS, PHP'],
  ['Frontend', 'React, Vite, Tailwind CSS, Streamlit, micro-frontends, responsive UI'],
  ['Backend', 'Spring Boot, Node.js, Express, Mongoose, Java and Kotlin APIs, relational database design'],
  ['Machine learning', 'PyTorch, scikit-learn, Spark ML, CNNs, gradient boosting, cross-validation, hyperparameter tuning (Orion), experiment tracking (Weights & Biases)'],
  ['LLMs', 'RAG, BM25 retrieval, tool calling, prompt engineering, Hugging Face Transformers'],
  ['Data', 'pandas, NumPy, Matplotlib, PySpark, Spark SQL, HDFS, MySQL, MongoDB, data cleaning, feature engineering, data visualization'],
  ['Tools and practices', 'Git, GitHub Actions, Linux command line, Jupyter, Google Colab, LaTeX, Firebase, Stripe, Google Cloud Run, Twistlock, unit testing, pull request reviews, continuous delivery, Agile/Scrum'],
  ['AI-assisted development', 'Claude Code, GitHub Copilot'],
  ['Spoken languages', 'French (fluent), English (fluent), Vietnamese (intermediate)'],
]
