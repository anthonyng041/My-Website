export const braveTheWaves = {
  title: 'Brave the Waves',
  context: 'VP Tech, November 2025 to July 2026',
  summary:
    'The platform behind a charity dragon boat race in Montréal, handling registration, teams, waivers and donations. I co-developed it as one of two VPs of Tech, in a collaboration between the UdeM Dragon Boat Club and McGill’s Women’s Health Awareness Movement.',
  outcome:
    'The 2026 race raised $40,161 for More Than a Cure, which supports underserved women with breast cancer.',
  details: [
    'Migrated the frontend from Next.js to React with Vite, and set up a GitHub Actions pipeline for automated deployments.',
    'Redesigned registration across three divisions, with tiered, student and group pricing, a corporate registration form, and invite-code access for the competitive division.',
    'Integrated Firebase for user authentication, media storage and hosting, and Stripe Checkout to securely process registration and donation payments.',
    'Took part in planning and developing the backend with Node.js and Express, using Mongoose and MongoDB, deployed on Google Cloud Run.',
  ],
  stack: 'JavaScript, React, Vite, Tailwind CSS, Node.js, Express, MongoDB, Firebase, Stripe, Google Cloud Run, GitHub Actions',
  site: 'https://bravethewaves.org',
}

export const hfests = {
  title: 'HFESTS employee health database',
  context: 'Databases course, team of 4',
  summary:
    'A database application that tracks health workers’ residences, facility assignments, shifts, vaccinations and infections, to reduce the spread of disease during pandemics such as COVID-19.',
  details: [
    'Designed an Entity-Relationship diagram and converted it into a 12-table relational schema, showing that all 12 relations are in BCNF.',
    'Implemented three triggers that enforce scheduling rules: blocking new shifts for employees infected in the past two weeks, cancelling their existing shifts, and rejecting overlapping shifts on the same day.',
    'Populated the database with over 9,000 rows of synthetic data, including about 530 people, 30 facilities and 1,600 logged emails.',
    'Wrote and tested 21 SQL queries and transactions, including reports on facility staffing and on infections by employee role.',
    'Built a PHP web interface with an MVC structure and PDO prepared statements.',
  ],
  stack: 'MySQL, SQL, PHP, PDO',
  link: 'https://github.com/anthonyng041/COMP353-Project',
}

export const nhl = {
  title: 'NHL expected goals',
  context: 'Data Science course, team of 4',
  summary:
    'A system that predicts the probability of a shot becoming a goal, from NHL API data to a web app, using about 519,000 shots from seven seasons for training and validation. I built the team’s best model, the test-set evaluation, the Streamlit app and the LLM tools.',
  groups: [
    {
      heading: 'The model',
      points: [
        'Trained and compared HistGradientBoosting, random forest and MLP classifiers on 17 shot and game-context features, tuning them with randomized search and splitting data by game to prevent leakage.',
        'Evaluated the team’s five registered models on the held-out 2023–24 regular season and playoffs. The tuned HistGradientBoosting model ranked first on both.',
        'Fixed feature errors before training, including negative times between events, infinite speeds and inconsistent coordinate directions.',
        'Tracked experiments and versioned models with Weights & Biases.',
      ],
    },
    {
      heading: 'The app',
      points: [
        'Built a Streamlit app that loads a game by ID, gets goal probabilities from the team’s Flask prediction service, compares expected goals with the actual score, and lets users switch models.',
        'Built an interactive notebook tool to browse every event of a game and see its location on the rink.',
      ],
    },
    {
      heading: 'The LLM tools',
      points: [
        'Created a plain-English query tool in which Qwen3-4B picks one of five predefined functions and its arguments, validated before running so that no generated code is executed. It handled all 8 evaluation questions correctly, including declining one the data could not answer.',
        'Built a RAG pipeline over NHL API documents so Qwen could write a play-by-play downloader. I chose BM25 over embeddings because the documentation depends on exact terms, and BM25 needs no GPU.',
        'Tested LLM-generated code against the team’s own, finding that its data-cleaning function named the wrong shooter on all 497 goals in the comparison.',
      ],
    },
  ],
  stack: 'Python, pandas, scikit-learn, Weights & Biases, Streamlit, Hugging Face Transformers, RAG, BM25, LLM tool calling, Google Colab',
  link: 'https://github.com/anthonyng041/IFT-6758',
}

export const mlProjects = [
  {
    title: 'Score matching for independent component analysis',
    context: 'Probabilistic Graphical Models course, team of 4',
    summary:
      'A comparison of two methods for training probabilistic models whose normalization constant cannot be computed: exact score matching (Hyvärinen, 2005) and sliced score matching with variance reduction (Song et al., 2020).',
    results: [
      ['About 28×', 'faster per epoch for sliced score matching with one projection than for the exact method'],
      ['−55.58', 'validation loss for sliced score matching, close to −56.16 for the exact method'],
    ],
    details: [
      'Implemented an overcomplete ICA model with 100 learned filters in PyTorch, along with both training losses, using automatic differentiation to compute the exact Hessian trace and random projections to estimate it.',
      'Prepared 10,000 patches of 8×8 pixels from 13 natural images with mean removal and ZCA whitening, using 7,000 for training and 3,000 for validation.',
      'Trained all models on a GPU from the same starting weights with Adam and early stopping.',
      'Analyzed the learned filters, which included edge detectors, finding that 10 projections instead of 1 produced filters closer to those of the exact method.',
      'Documented the derivations, experiments and results in a 6-page report and a poster.',
    ],
    stack: 'PyTorch, NumPy, Matplotlib, LaTeX',
  },
  {
    title: 'Prediction and recommendation with Spark ML',
    context: 'Big Data Analytics course',
    summary:
      'Three pipelines built on Apache Spark: a movie recommender trained on 20 million ratings, a click-through rate model, and a regression that predicts a power plant’s output from sensor readings.',
    results: [
      ['0.82', 'test RMSE for the recommender, against 1.05 for an average-rating baseline'],
      ['0.459', 'test log loss for click-through rate, against 0.528 for the baseline'],
      ['3.61 MW', 'test RMSE for power output, down from 4.43 MW'],
    ],
    details: [
      'Trained the recommender with Alternating Least Squares on the MovieLens 20M dataset (27,000 movies), choosing the latent rank by validation RMSE.',
      'One-hot encoded a 100,000-ad sample of the Criteo dataset into about 235,000 sparse features, then reduced them with feature hashing before logistic regression.',
      'Compared linear regression, decision trees and random forests with 3-fold cross-validation for the power plant model. The tuned random forest reached an R² of 0.95.',
      'Processed unstructured text and logs at scale, including an analysis of NASA web server logs with regular expressions and Spark SQL.',
      'Worked on a local Spark and HDFS setup from the Linux command line, using caching and shuffle-partition tuning to keep jobs efficient.',
    ],
    stack: 'Apache Spark, PySpark, Spark ML, Spark SQL, HDFS, Jupyter, Linux',
  },
  {
    title: 'Decoding imagined movement from EEG',
    context: 'Machine Learning course',
    summary:
      'Three convolutional neural networks that decode four imagined movements (left hand, right hand, both feet and tongue) from 22-channel EEG recordings of 9 subjects.',
    results: [['About 38%', 'balanced accuracy for the best model, against 25% for chance']],
    details: [
      'Integrated the models into the SpeechBrain-MOABB benchmark and evaluated them with leave-one-session-out cross-validation, averaging results over 3 runs.',
      'Tuned training, architecture and data augmentation hyperparameters in two phases with Orion.',
      'The best model uses depthwise and dilated convolutions with batch normalization and ELU activations.',
      'Benchmarked the models against the state-of-the-art EEGNet, and documented the research, methodology and analysis in a report.',
    ],
    stack: 'PyTorch, SpeechBrain-MOABB, Orion, Google Colab',
    link: 'https://github.com/anthonyng041/COMP-432-Project',
  },
  {
    title: 'Classifying facial emotion',
    context: 'Artificial Intelligence course, training specialist',
    summary:
      'A convolutional neural network that classifies 48×48 grayscale face images as focused, happy, neutral or surprised, checked for bias across age groups and genders.',
    results: [['About 66%', 'accuracy on a 400-image held-out test set, against 25% for chance']],
    details: [
      'Assembled the dataset from Kaggle and stock photo sites, hand-picking, cropping and labeling images for the “focused” class that no existing dataset covered.',
      'Trained a main model and two variants with dropout, weight decay, data augmentation and early stopping on validation loss.',
      'Analyzed confusion matrices and per-class precision and recall, finding that neutral faces were most often confused with focused ones.',
      'Ran 10-fold cross-validation and a bias analysis across 4 age groups and 2 genders, then retrained with added images of under-represented groups to reduce the performance gap.',
    ],
    stack: 'PyTorch, scikit-learn, Pillow, Matplotlib',
  },
]
