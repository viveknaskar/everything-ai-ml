export interface Resource {
  title: string;
  url: string;
  description?: string;
  badge?: string;
}

export interface SubSection {
  heading: string;
  resources: Resource[];
}

export interface Section {
  id: string;
  title: string;
  resources?: Resource[];
  subsections?: SubSection[];
}

export const sections: Section[] = [
  {
    id: "key-concepts",
    title: "AI/ML Key Concepts",
    resources: [
      { title: "Supervised Learning", url: "https://medium.com/@kodeinkgp/supervised-learning-a-comprehensive-guide-7032b34d5097", description: "Comprehensive guide to supervised learning algorithms and use cases" },
      { title: "Unsupervised Learning", url: "https://cloud.google.com/discover/what-is-unsupervised-learning", description: "Google Cloud's explainer on unsupervised learning techniques" },
      { title: "Reinforcement Learning", url: "https://spinningup.openai.com/en/latest/user/introduction.html", description: "OpenAI Spinning Up's introduction to reinforcement learning concepts" },
      { title: "Deep Learning", url: "https://www.datacamp.com/tutorial/tutorial-deep-learning-tutorial", description: "DataCamp tutorial covering deep learning fundamentals" },
      { title: "Neural Networks Series – 3Blue1Brown", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi", description: "Grant Sanderson's animated series that builds intuition from neural network basics, gradient descent and backpropagation to LLMs, transformers, attention and how LLMs store facts", badge: "NEW" },
      { title: "Natural Language Processing (NLP)", url: "https://medium.com/@ageitgey/natural-language-processing-is-fun-9a0bff37854e", description: "Beginner-friendly introduction to natural language processing" },
      { title: "Computer Vision", url: "https://www.geeksforgeeks.org/computer-vision/", description: "GeeksforGeeks overview of computer vision fundamentals" },
      { title: "Generative Adversarial Networks (GANs)", url: "https://aws.amazon.com/what-is/gan/", description: "AWS explainer on how generative adversarial networks work" },
      { title: "Dimensionality Reduction", url: "https://scikit-learn.org/stable/modules/decomposition.html", description: "Scikit-learn guide to PCA and other dimensionality reduction methods" },
      { title: "Clustering Algorithms", url: "https://scikit-learn.org/stable/modules/clustering.html", description: "Scikit-learn documentation on clustering algorithms" },
      { title: "Bayesian Inference", url: "https://www.statlect.com/fundamentals-of-statistics/Bayesian-inference", description: "StatLect lecture notes on Bayesian inference fundamentals" },
      { title: "Time Series Analysis", url: "https://otexts.com/fpp3/", description: "Free online textbook on forecasting and time series analysis" },
      { title: "Self-Supervised Learning", url: "https://lilianweng.github.io/posts/2019-11-10-self-supervised/", description: "Lilian Weng's deep dive into self-supervised learning methods" },
    ],
    subsections: [
      {
        heading: "Interactive Visualizations",
        resources: [
          { title: "MLU-Explain", url: "https://mlu-explain.github.io", description: "Interactive visual explanations of core ML concepts" },
          { title: "CNN Explainer", url: "https://poloclub.github.io/cnn-explainer/", description: "In-browser interactive explainer for Convolutional Neural Networks" },
          { title: "Transformer Explainer", url: "https://poloclub.github.io/transformer-explainer/", description: "Interactive visualization of the Transformer architecture" },
        ],
      },
    ],
  },
  {
    id: "building-blocks",
    title: "AI/ML Building Blocks",
    resources: [
      { title: "Mathematics for Machine Learning (UC Berkeley)", url: "https://gwthomas.github.io/docs/math4ml.pdf", description: "UC Berkeley lecture notes covering the math foundations for ML" },
      { title: "Linear Algebra for ML – MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/mathematics/18-06-linear-algebra-spring-2010/", description: "MIT's full linear algebra course, free and self-paced" },
      { title: "Probability & Statistics – Stanford", url: "https://www.youtube.com/watch?v=2MuDZIAzBMY&list=PLoROMvodv4rOpr_A7B9SriE_iZmkanvUg", description: "Stanford lecture series on probability and statistics" },
      { title: "Calculus for Optimization – Khan Academy", url: "https://www.khanacademy.org/math/multivariable-calculus", description: "Khan Academy's free multivariable calculus course" },
      { title: "Python for ML – Coursera", url: "https://www.coursera.org/learn/ai-python-for-beginners", description: "Coursera course teaching Python fundamentals for AI" },
      { title: "Optimization Techniques", url: "https://www.geeksforgeeks.org/optimization-algorithms-in-machine-learning/", description: "Overview of optimization algorithms used in machine learning" },
      { title: "Data Preprocessing & Feature Engineering", url: "https://www.geeksforgeeks.org/what-is-feature-engineering/", description: "Guide to feature engineering and data preprocessing techniques" },
      { title: "Model Evaluation & Metrics", url: "https://scikit-learn.org/stable/modules/model_evaluation.html", description: "Scikit-learn documentation on model evaluation metrics" },
      { title: "Regularization Techniques", url: "https://www.geeksforgeeks.org/regularization-in-machine-learning/", description: "Overview of regularization methods used to prevent overfitting" },
      { title: "Loss Functions", url: "https://www.datacamp.com/tutorial/loss-function-in-machine-learning", description: "DataCamp tutorial on common loss functions in machine learning" },
      { title: "Activation Functions", url: "https://ml-cheatsheet.readthedocs.io/en/latest/activation_functions.html", description: "Cheat sheet covering neural network activation functions" },
      { title: "Hyperparameter Tuning", url: "https://www.geeksforgeeks.org/hyperparameter-tuning/", description: "Guide to hyperparameter tuning strategies" },
    ],
  },
  {
    id: "roadmap",
    title: "AI/ML Roadmap",
    subsections: [
      {
        heading: "1. Learn Python and Core Libraries",
        resources: [
          { title: "Intro Python – Harvard CS50", url: "https://cs50.harvard.edu/python/2022/", description: "Harvard's CS50 introduction to Python programming" },
          { title: "Advanced Python – Harvard AI with Python", url: "https://www.edx.org/learn/artificial-intelligence/harvard-university-cs50-s-introduction-to-artificial-intelligence-with-python", description: "Harvard's CS50 course on AI with Python" },
          { title: "NumPy Quickstart", url: "https://numpy.org/devdocs/user/quickstart.html", description: "Official NumPy quickstart tutorial" },
          { title: "Pandas Tutorial", url: "https://www.w3schools.com/python/pandas/default.asp", description: "W3Schools tutorial on the Pandas library" },
          { title: "Pandas Getting Started Tutorials", url: "https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html", description: "Official pandas intro tutorials: reading and writing tabular data, selecting subsets, plotting, derived columns, summary statistics, reshaping, joining tables, time series and text data", badge: "NEW" },
          { title: "Matplotlib Tutorials", url: "https://matplotlib.org/stable/tutorials/index.html", description: "Official Matplotlib tutorials for data visualization" },
          { title: "Scikit-learn Tutorial", url: "https://scikit-learn.org/1.4/tutorial/index.html", description: "Official scikit-learn getting-started tutorial" },
        ],
      },
      {
        heading: "2. Build a Strong Math Foundation",
        resources: [
          { title: "Linear Algebra – MIT", url: "https://ocw.mit.edu/courses/mathematics/18-06-linear-algebra-spring-2010/", description: "MIT's full linear algebra course, free and self-paced" },
          { title: "Probability & Statistics – Stanford", url: "https://web.stanford.edu/class/stats116/syllabus.html", description: "Stanford course syllabus for probability and statistics" },
          { title: "Multivariable Calculus – Khan Academy", url: "https://www.khanacademy.org/math/multivariable-calculus", description: "Khan Academy's free multivariable calculus course" },
        ],
      },
      {
        heading: "3. Learn ML Fundamentals",
        resources: [
          { title: "Google ML Crash Course", url: "https://developers.google.com/machine-learning/crash-course", description: "Google's free crash course covering core ML concepts" },
          { title: "Machine Learning by Andrew Ng", url: "https://www.coursera.org/learn/machine-learning", description: "Andrew Ng's foundational machine learning course on Coursera" },
          { title: "The Hundred-Page ML Book", url: "http://ema.cri-info.cm/wp-content/uploads/2019/07/2019BurkovTheHundred-pageMachineLearning.pdf", description: "Concise book covering the essentials of machine learning" },
        ],
      },
      {
        heading: "4. Build Practical Experience",
        resources: [
          { title: "Practical Deep Learning for Coders – fast.ai", url: "https://course.fast.ai/", description: "fast.ai's hands-on deep learning course for coders" },
          { title: "Structured ML Projects – Coursera", url: "https://www.coursera.org/learn/machine-learning-projects", description: "Andrew Ng's course on structuring machine learning projects" },
          { title: "Build GPT from Scratch – Karpathy", url: "https://www.youtube.com/watch?v=kCc8FmEb1nY", description: "Andrej Karpathy's video walkthrough building a GPT model from scratch" },
          { title: "AI Engineer Portfolio Projects – GitHub", url: "https://github.com/landedjobs/ai-engineer-portfolio-projects", description: "86 AI engineering project ideas with step-by-step build guides for RAG, agents, MCP, evals and fine-tuning" },
        ],
      },
      {
        heading: "5. Specialize",
        resources: [
          { title: "NLP Course – Hugging Face", url: "https://huggingface.co/learn/nlp-course/chapter1/1", description: "Hugging Face's free course on NLP with transformers" },
          { title: "Deep RL Course – Hugging Face", url: "https://huggingface.co/learn/deep-rl-course/unit0/introduction", description: "Hugging Face's free course on deep reinforcement learning" },
          { title: "Computer Vision – Kaggle", url: "https://www.kaggle.com/code/ryanholbrook/the-convolutional-classifier", description: "First lesson notebook of Kaggle's hands-on computer vision mini-course; the course page itself is gone" },
          { title: "Deep Learning – CS231n Stanford", url: "https://www.youtube.com/watch?v=vT1JzLTH4G4&list=PLSVEhWrZWDHQTBmWZufjxpw3s8sveJtnJ", description: "Stanford's CS231n course on CNNs for visual recognition" },
          { title: "Computer Vision, LLM, VLM Courses – PixelBank", url: "https://pixelbank.dev", description: "PixelBank's course collection on CV, LLMs, and VLMs" },
        ],
      },
      {
        heading: "6. Learn MLOps",
        resources: [
          { title: "Intro to MLOps", url: "https://ml-ops.org/", description: "Introduction to MLOps principles and practices" },
          { title: "Three Levels of ML Software", url: "https://ml-ops.org/content/three-levels-of-ml-software", description: "ml-ops.org's breakdown of the three levels of ML software maturity" },
          { title: "Full Stack Deep Learning", url: "https://fullstackdeeplearning.com/course/2022/", description: "Course on building and deploying production ML systems" },
        ],
      },
      {
        heading: "7. Read Research Papers",
        resources: [
          { title: "ArXiv", url: "https://arxiv.org/", description: "Preprint server for ML and AI research" },
        ],
      },
    ],
  },
  {
    id: "genai-general",
    title: "Generative AI – General",
    subsections: [
      {
        heading: "Recommended Talks",
        resources: [
          { title: "Andrej Karpathy – How I Use LLMs", url: "https://www.youtube.com/watch?v=EWvNQjAaOHw", description: "Andrej Karpathy's walkthrough of his personal LLM workflow" },
          { title: "Andrej Karpathy – Intro to Large Language Models (1hr)", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g", description: "Andrej Karpathy's hour-long introduction to large language models" },
          { title: "Andrej Karpathy – Deep Dive into LLMs like ChatGPT (3.5hr)", url: "https://www.youtube.com/watch?v=7xTGNNLPyMI", description: "General-audience deep dive into the full LLM training stack, how to think about a model's 'psychology', and how to get the best out of LLMs in practice; the follow-up to his Intro to LLMs talk", badge: "NEW" },
        ],
      },
      {
        heading: "Visual Explainers",
        resources: [
          { title: "Large Language Models Explained Briefly – 3Blue1Brown", url: "https://www.youtube.com/watch?v=LPZh9BOjkQs", description: "8-minute animated intro to how LLMs and chatbots work, covering next-word prediction, pretraining and transformers; part of the Neural Networks series", badge: "NEW" },
          { title: "The Illustrated Transformer – Jay Alammar", url: "http://jalammar.github.io/illustrated-transformer/", description: "Definitive visual guide to the Transformer architecture" },
          { title: "3D Visualization of LLMs – Brendan Bycroft", url: "http://bbycroft.net/llm", description: "Step-by-step 3D walkthrough of transformer execution" },
        ],
      },
      {
        heading: "Learning Paths",
        resources: [
          { title: "Beginner: Introduction to Generative AI", url: "https://www.cloudskillsboost.google/paths/118", description: "Google Cloud Skills Boost path introducing generative AI fundamentals", badge: "Beginner" },
          { title: "Intermediate: Gemini for Google Cloud", url: "https://www.coursera.org/specializations/gemini-for-google-cloud-learning-path", description: "Included with Coursera Plus. Google Cloud's seven-course path on using Gemini within Google Cloud", badge: "Intermediate" },
          { title: "Advanced: Generative AI for Developers", url: "https://www.cloudskillsboost.google/paths/183", description: "Advanced Google Cloud path on building with generative AI", badge: "Advanced" },
        ],
      },
      {
        heading: "Coursera Courses",
        resources: [
          { title: "GenAI for Executives & Business Leaders: An Introduction", url: "https://www.coursera.org/learn/generative-ai-for-executives-business-leaders-introduction", description: "Coursera course introducing generative AI concepts for business leaders" },
          { title: "GenAI for Execs & Business Leaders: Integration Strategy", url: "https://www.coursera.org/learn/generative-ai-for-executives-and-business-leaders-integration-strategy", description: "Coursera course on integrating generative AI into business strategy" },
          { title: "GenAI for Product R&D Teams", url: "https://www.coursera.org/learn/genai-for-product-rd-teams", description: "Coursera course on applying generative AI in product R&D" },
          { title: "GenAI for Product Managers", url: "https://www.coursera.org/learn/genai-for-product-managers", description: "Coursera course on generative AI for product management" },
        ],
      },
    ],
  },
  {
    id: "genai-advanced",
    title: "Generative AI – Advanced",
    subsections: [
      {
        heading: "Gemini",
        resources: [
          { title: "Large Multimodal Model Prompting with Gemini – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/large-multimodal-model-prompting-with-gemini/", description: "DeepLearning.AI short course on prompting Gemini's multimodal capabilities" },
          { title: "Gemini for Application Developers – Coursera", url: "https://www.coursera.org/learn/gemini-for-application-developers", description: "Coursera course on building applications with Gemini" },
          { title: "Gemini CLI: Code & Create with an Open-Source Agent", url: "https://www.deeplearning.ai/short-courses/gemini-cli-code-and-create-with-an-open-source-agent/", description: "DeepLearning.AI course on using the open-source Gemini CLI agent" },
        ],
      },
      {
        heading: "Google ADK",
        resources: [
          { title: "Building Live Voice Agents with Google's ADK – DeepLearning.AI", url: "https://learn.deeplearning.ai/courses/building-live-voice-agents-with-googles-adk/information", description: "DeepLearning.AI course on building live voice agents with Google's Agent Development Kit" },
          { title: "Understand Google Cloud Agents – Coursera", url: "https://www.coursera.org/learn/understand-google-cloud-agents", description: "Coursera course explaining Google Cloud's agent-building blocks" },
        ],
      },
      {
        heading: "Model Context Protocol (MCP)",
        resources: [
          { title: "Intro to Model Context Protocol (MCP) – Coursera (Scrimba)", url: "https://www.coursera.org/learn/intro-to-model-context-protocol-mcp", description: "Scrimba course on Coursera introducing the Model Context Protocol", badge: "NEW" },
        ],
      },
    ],
  },
  {
    id: "prompt-engineering",
    title: "Prompt Engineering",
    resources: [
      { title: "Prompt Engineering Guide", url: "https://www.promptingguide.ai/", description: "Comprehensive guide to prompt engineering techniques" },
      { title: "Prompt Engineering – OpenAI API", url: "https://platform.openai.com/docs/guides/prompt-engineering", description: "OpenAI's official guide to prompt engineering techniques" },
      { title: "Prompt Engineering – OpenAI Developer Docs", url: "https://developers.openai.com/api/docs/guides/prompt-engineering", description: "Official OpenAI developer documentation on prompt engineering best practices" },
      { title: "Prompt Engineering Best Practices for ChatGPT – OpenAI Help Center", url: "https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt", description: "OpenAI's short beginner guide to prompting in ChatGPT: be clear and specific, give context, refine prompts iteratively, and steer tone, with links to deeper guides", badge: "NEW" },
      { title: "Prompt Engineering Overview – Anthropic", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview", description: "Official Anthropic guide to prompt engineering for Claude" },
      { title: "Claude Code Prompt Library", url: "https://code.claude.com/docs/en/prompt-library", description: "Copy-paste prompt examples for Claude Code, tagged by task and role" },
      { title: "ChatGPT Prompt Engineering for Developers – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/", description: "DeepLearning.AI short course on prompt engineering with ChatGPT" },
      { title: "Google Prompting Essentials", url: "https://grow.google/prompting-essentials/", description: "Google's free course on prompting essentials" },
      { title: "Tips to Write Prompts for Gemini – Google Workspace", url: "https://support.google.com/a/users/answer/14200040?hl=en", description: "Google's short guide to prompting Gemini in Workspace: use natural language, be clear and concise, give context, use specific keywords and split complex tasks, with before-and-after examples", badge: "NEW" },
      { title: "Prompts for Gemini in Docs, Sheets, Slides, Vids & Forms – Google", url: "https://support.google.com/docs/answer/15013615?hl=en", description: "Google's guide to workplace prompting in Workspace apps: the four parts of a good prompt (role, task, context and format) with sample prompts for each app", badge: "NEW" },
      { title: "The Prompt Report: A Systematic Survey of Prompting Techniques", url: "https://arxiv.org/abs/2406.06608", description: "Comprehensive survey of 58 LLM prompting techniques with a unified taxonomy and vocabulary" },
      { title: "Anthropic Prompt Engineering Interactive Tutorial", url: "https://github.com/anthropics/prompt-eng-interactive-tutorial", description: "Hands-on Jupyter notebook tutorial covering prompt engineering techniques for Claude" },
      { title: "OpenAI Tokenizer", url: "https://platform.openai.com/tokenizer", description: "Interactive tool to visualize how text is tokenized and count tokens for OpenAI models" },
    ],
  },
  {
    id: "rag",
    title: "RAG (Retrieval-Augmented Generation)",
    resources: [
      { title: "Building and Evaluating Advanced RAG Applications – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/building-evaluating-advanced-rag/", description: "DeepLearning.AI short course on building and evaluating RAG systems" },
      { title: "Knowledge Graphs for RAG – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/knowledge-graphs-rag/", description: "DeepLearning.AI short course on combining knowledge graphs with RAG" },
      { title: "Building Agentic RAG with LlamaIndex – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/building-agentic-rag-with-llamaindex/", description: "DeepLearning.AI short course on building agentic RAG pipelines with LlamaIndex" },
      { title: "RAG-Anything – Multimodal RAG Framework (HKUDS)", url: "https://github.com/HKUDS/RAG-Anything", description: "Needs Python 3.10+ and an LLM and vision model, through an API key or local Ollama, LM Studio or vLLM. MIT framework from the University of Hong Kong, built on LightRAG, that parses PDFs, Office files and images with MinerU and answers questions across their text, images, tables and equations using a multimodal knowledge graph; with an arXiv technical report", badge: "NEW" },
    ],
  },
  {
    id: "fine-tuning",
    title: "Fine-tuning",
    resources: [
      { title: "Finetuning Large Language Models – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/finetuning-large-language-models/", description: "DeepLearning.AI short course on fine-tuning LLMs" },
      { title: "Generative AI Advanced Fine-Tuning for LLMs – Coursera (IBM)", url: "https://www.coursera.org/learn/generative-ai-advanced-fine-tuning-for-llms", description: "IBM's Coursera course on advanced LLM fine-tuning techniques" },
      { title: "Fine-tuning & RL for LLMs: Intro to Post-Training – DeepLearning.AI", url: "https://www.deeplearning.ai/courses/fine-tuning-and-reinforcement-learning-for-llms-intro-to-post-training/", description: "DeepLearning.AI course covering post-training techniques including fine-tuning and RL" },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks",
    subsections: [
      {
        heading: "LangChain",
        resources: [
          { title: "GitHub – langchain-ai/langchain", url: "https://github.com/langchain-ai/langchain", description: "Framework for building applications powered by LLMs" },
          { title: "LangChain Documentation", url: "https://python.langchain.com/docs/get_started/introduction", description: "Official LangChain documentation" },
          { title: "LangChain for LLM Application Development – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/langchain-for-llm-application-development/", description: "DeepLearning.AI short course on building LLM apps with LangChain" },
          { title: "LangChain: Chat with Your Data – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/langchain-chat-with-your-data/", description: "DeepLearning.AI short course on building RAG chatbots with LangChain" },
          { title: "Functions, Tools and Agents with LangChain – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/functions-tools-agents-langchain/", description: "DeepLearning.AI short course on building agents with LangChain" },
        ],
      },
      {
        heading: "LangGraph",
        resources: [
          { title: "GitHub – langchain-ai/langgraph", url: "https://github.com/langchain-ai/langgraph", description: "Library for building stateful, multi-actor LLM agent workflows" },
          { title: "LangGraph Tutorials", url: "https://langchain-ai.github.io/langgraph/tutorials/introduction/", description: "Official LangGraph tutorials and getting-started guides" },
          { title: "AI Agents in LangGraph – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/ai-agents-in-langgraph/", description: "DeepLearning.AI short course on building agents with LangGraph" },
        ],
      },
      {
        heading: "CrewAI",
        resources: [
          { title: "GitHub – crewAIInc/crewAI", url: "https://github.com/crewAIInc/crewAI", description: "Framework for orchestrating role-playing autonomous AI agents" },
          { title: "CrewAI Official Site", url: "https://www.crewai.com/", description: "Official site for the CrewAI multi-agent framework" },
          { title: "Multi AI Agent Systems with crewAI – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/multi-ai-agent-systems-with-crewai/", description: "DeepLearning.AI short course on building multi-agent systems with crewAI" },
          { title: "Practical Multi AI Agents and Advanced Use Cases with crewAI", url: "https://www.deeplearning.ai/short-courses/practical-multi-ai-agents-and-advanced-use-cases-with-crewai/", description: "DeepLearning.AI course on advanced multi-agent crewAI use cases" },
        ],
      },
      {
        heading: "Google Agent Development Kit (ADK)",
        resources: [
          { title: "Google ADK Documentation", url: "https://google.github.io/adk-docs/", description: "Official documentation for Google's Agent Development Kit" },
          { title: "GitHub – google/adk-python", url: "https://github.com/google/adk-python", description: "Python SDK for Google's Agent Development Kit" },
        ],
      },
      {
        heading: "Agno (formerly Phidata)",
        resources: [
          { title: "Agno Documentation – Agents", url: "https://docs.agno.com/introduction/agents", description: "Official documentation for building agents with Agno" },
          { title: "GitHub – agno-agi/agno", url: "https://github.com/agno-agi/agno", description: "Lightweight framework for building multi-agent systems" },
        ],
      },
      {
        heading: "VoltAgent",
        resources: [
          { title: "GitHub – VoltAgent/voltagent", url: "https://github.com/voltagent/voltagent", description: "Needs Node.js and a model API key; the VoltOps Console for observability is a separate cloud or self-hosted service. MIT TypeScript framework for building AI agents with memory, tools, MCP, RAG, guardrails, workflows and supervisor-led multi-agent teams", badge: "NEW" },
        ],
      },
    ],
  },
  {
    id: "agentic-ai",
    title: "Agentic AI",
    resources: [
      { title: "Agent QA – Self-Improving QA Agent", url: "https://github.com/vostride/agent-qa", description: "Runs natural-language web and mobile tests with persistent memory and UI-change adaptation", badge: "NEW" },
      { title: "Zero – Open-Source Coding Agent", url: "https://github.com/gitlawb/zero", description: "The coding agent that answers to you, your model, your machine, your rules", badge: "NEW" },
      { title: "Agent Skills – Open Standard for Extending AI Agent Capabilities", url: "https://agentskills.io/home", description: "Open standard for building reusable skills that extend AI agents across 30+ platforms including Claude, GitHub Copilot, and OpenAI Codex", badge: "NEW" },
      { title: "ECC – Agent Harness System for Claude Code and Other Agents", url: "https://github.com/affaan-m/ECC", description: "Needs Node 18+. MIT plugin for Claude Code with native Codex support and lighter adapters for Cursor, OpenCode, Gemini and others: 72 agents, 328 skills, hooks, memory and rules that make an agent plan, test, review its own work and learn from past sessions, plus AgentShield security scanning; optional paid Pro app for private repos", badge: "NEW" },
      { title: "Switch – AI Teammates in Slack, Teams and Discord", url: "https://github.com/sandbox-quantum/switch", description: "Source-available (Apache 2.0 with Commons Clause, no reselling); bring your own model key. Self-hosted app by SandboxAQ that puts Claude Code, Codex, Cursor, Gemini or your own agents into Slack, Teams, Discord, Telegram and Mattermost channels alongside your team, with roles, access controls and connectors for GitHub, Jira, Notion and Google Workspace; optional hosted Switch Cloud (free beta)", badge: "NEW" },
      { title: "Caveman – Token-Saving Output Compression Skill", url: "https://github.com/juliusbrussee/caveman", description: "Agent skill that compresses AI output ~65% with terse, fragment-based responses while preserving reasoning; works across Claude Code, Codex, Gemini, Cursor and 30+ agents", badge: "NEW" },
      { title: "Ponytail – Minimal-Code Agent Skill", url: "https://github.com/DietrichGebert/ponytail", description: "Agent skill enforcing a 'lazy senior developer' philosophy: check YAGNI, codebase, stdlib, platform and existing deps before writing new code (~54% less code); works across 16+ agents", badge: "NEW" },
      { title: "Omnigraph – Lakehouse Graph Database for Agents", url: "https://github.com/ModernRelay/omnigraph", description: "Operational state and coordination layer for agent fleets with multimodal retrieval, Git-style branching, and object-storage-native deployment", badge: "NEW" },
      { title: "Claude SEO – AI-Powered SEO Audit Skill", url: "https://github.com/AgriciDaniel/claude-seo", description: "Open-source (MIT) Claude Code skill with 26 sub-skills and 19 sub-agents covering technical SEO, E-E-A-T, schema, GEO/AEO, agent readiness (llms.txt, WebMCP), backlinks and local SEO, plus 9 optional extensions for live SEO data", badge: "NEW" },
      { title: "claude-video – Video Watching Skill for Coding Agents", url: "https://github.com/bradautomates/claude-video", description: "Free and MIT; needs Python 3.10+, plus FFmpeg and yt-dlp for local mode. /watch skill for Claude Code, Codex and other agents that turns a video URL or file into timestamped frames and a transcript, so the agent can answer questions about it; can instead send the video to Gemini with your own free API key", badge: "NEW" },
      { title: "ffmpeg-skill – Local Video Editor for Coding Agents", url: "https://github.com/kajisho5/ffmpeg-skill", description: "MIT skill and MCP server with 42 local FFmpeg tools (cuts, captions, reframing, loudness, platform exports) that let Claude Code, Cursor and Codex edit video and verify their own output; no cloud or API keys", badge: "NEW" },
      { title: "Claude FFmpeg Skill – Video and Audio Processing Recipes", url: "https://github.com/ychoi-kr/claude-ffmpeg-skill", description: "MIT Claude Skill with ready-made ffmpeg recipes for format conversion, GIFs, subtitles, compression, thumbnails and YouTube/Instagram/TikTok presets", badge: "NEW" },
      { title: "bckgrnd-msc-mcp – Background Music MCP Server", url: "https://github.com/chrislanejones/bckgrnd-msc-mcp", description: "Needs Node 22+ and ffmpeg. MIT MCP server and agent skill that puts music under narration: synthesizes one of 20 royalty-free tracks on your machine with a Rust engine compiled to WebAssembly, lets you hear excerpts of up to three tracks side by side before mixing, sets the level by measured loudness, dips it while the voice talks, and exports MP3, WAV or synced MP4", badge: "NEW" },
      { title: "ghost-editor – AI Video Editor Skill for Claude Code", url: "https://github.com/kurbaitaev/ghost-editor", description: "MIT skill for Claude Code and Codex that turns a raw talking-head take into a finished short-form reel in 19 styles, picking the best takes, adding captions, B-roll and sound, and self-checking the result; renders locally on a Mac", badge: "NEW" },
      { title: "Claude Shorts – Long-to-Short Video Clipping Skill", url: "https://github.com/AgriciDaniel/claude-shorts", description: "MIT Claude Code skill that transcribes long videos with faster-whisper, has Claude score candidate clips, snaps cuts to sentence and silence boundaries, and renders vertical shorts with animated Remotion captions for YouTube Shorts, TikTok and Reels", badge: "NEW" },
      { title: "HyperFrames – Open-Source AI Video Editor by HeyGen", url: "https://github.com/heygen-com/hyperframes", description: "Apache-2.0 framework that renders HTML, CSS and JavaScript into deterministic MP4s, with skills for Claude Code, Codex and Cursor plus a free Studio app to create, edit or remake videos by prompt", badge: "NEW" },
      { title: "OpenMotion – Agentic Motion Graphics Studio", url: "https://github.com/nexu-io/openmotion", description: "Running it locally needs Node 26, Chrome and FFmpeg, plus your own agent and any media API keys; the default agent setup uses the hosted OpenDesign Cloud and needs an account. Apache-2.0 studio, built on HyperFrames, in which Claude Code, Codex and other agents rebuild a reference video as editable HTML scenes with your branding and export MP4, with 300+ Motion.md guides", badge: "NEW" },
      { title: "Cinematic Skill – Code-Built Documentary Films for Coding Agents", url: "https://github.com/Moh4696/cinematic-skill", description: "Needs Python and ffmpeg. MIT agent skill for Claude Code, Codex, Cursor, Gemini CLI and OpenCode that turns a prompt into a narrated documentary or explainer drawn entirely in code with Skia: researches and writes the script, records a voice, pulls licensed public-domain photos from Wikimedia Commons, and animates stamps, maps and counters on the spoken word, with sound effects and captions", badge: "NEW" },
      { title: "Cinetic – Motion Design Skill for Coding Agents", url: "https://github.com/Leonxlnx/cinetic", description: "Local rendering tools need Python 3.10+ and FFmpeg. MIT motion design skill, also packaged as Codex and Claude Code plugins, that directs a coding agent to make launch films, feature demos and explainers: writes the script, animates the artwork, cuts to music and checks the export, leaving you the video and editable source", badge: "NEW" },
      { title: "anidoodle – Code-Drawn Art and Animation Skill", url: "https://github.com/alexgreensh/anidoodle", description: "Needs Node 20+, and ffmpeg for anything that moves. Apache-2.0 skill for Claude Code, Codex, Grok Build and other agents that draws illustrations, drawing timelapses, explainers, launch films and interactive web art entirely in code in 32 styles, with original scores and sound effects and identical results on every render", badge: "NEW" },
      { title: "brag – Launch Video Skill for Coding Agents", url: "https://github.com/latent-spaces/brag", description: "Needs Node 22+ and FFmpeg; the full workflow also uses HyperFrames. MIT agent skill for Claude Code, Codex and others that turns the project you built into a short launch video with music, motion and share copy, with optional narration; the hosted version at letsbrag.app is paid", badge: "NEW" },
      { title: "huashu-art-motion – Art-Style Animation Skill", url: "https://github.com/alchaincyf/huashu-art-motion", description: "Needs uv, ffmpeg and Playwright Chromium; the skill itself is mostly in Chinese, with an English README. MIT agent skill (some bundled assets are licensed separately) that has a coding agent animate paintings in 36 art styles and make explainer clips in 9 animation styles from code, with synthesized music and automated quality checks", badge: "NEW" },
      { title: "Lemo-Opuscar – 99 Code-Made Film Styles for Coding Agents", url: "https://github.com/lemomo-ai/lemo-opuscar", description: "Needs Node 20+, ffmpeg 7+ and Python 3.11+ or uv; a film takes about 30–60 minutes and many tokens. Claude Code skill and toolbox with 99 film styles, each with a demo film: pick one, give it your story, and the agent writes code to draw, score, narrate and render the video. Code is MIT, docs are CC BY-NC 4.0, and films you make are yours", badge: "NEW" },
      { title: "Instagram Agent Skill – Reels Scripts and Account Skills for Claude", url: "https://github.com/Jakeschincariol/instagram-agent-skill", description: "Free and MIT, no API key; its helper tools need Python 3, and you film and post yourself. Thirteen Claude skills that write Reel hooks and scripts, lint captions, research what is working in your niche, plan the week and review past posts, with a humanizer for drafts", badge: "NEW" },
      { title: "Postiz Agent – Social Media Scheduling Skill for Coding Agents", url: "https://github.com/gitroomhq/postiz-agent", description: "Needs a Postiz account (hosted plans are paid, from $29/month) or a free self-hosted Postiz server. AGPL-3.0 command-line tool and agent skill that lets Claude Code, Codex, Cursor and others upload media, schedule posts to Instagram, TikTok, YouTube, X, LinkedIn and more, and read post analytics", badge: "NEW" },
      { title: "Herk Edit Kit – Video Editing Skills for Claude Code and Codex", url: "https://github.com/nateherkai/herk-edit-kit", description: "Needs Node 22+, FFmpeg and Chrome; the bundled transcription helper needs your own ElevenLabs key, with Whisper as an alternative you set up. MIT kit by Nate Herk, built on HyperFrames, with 15 skills that cut silences and mistakes from your footage, plan the story, and add captions and motion graphics for reels, Shorts and longer videos", badge: "NEW" },
      { title: "Browser Use – Open-Source AI Browser Agent", url: "https://github.com/browser-use/browser-use", description: "Needs Python 3.11+ and a model API; defaults to the paid Browser Use Cloud, or use a local browser with your own model. MIT library, CLI and MCP server that lets an agent complete tasks in a real browser by writing Python against the Chrome DevTools Protocol", badge: "NEW" },
      { title: "Motion Skills – Motion Graphics Skills for AI Coding Agents", url: "https://github.com/iart-ai/motion-skills", description: "MIT collection of 56 skills in 19 installable packs that teach Claude Code, Codex, Cursor and other agents to make kinetic typography, data-viz animations, explainers, short-form video, WebGL and Manim, with a render-and-check loop to verify output; by iart.ai", badge: "NEW" },
      { title: "Explainer Video – Code-Rendered YouTube-Style Explainers for Coding Agents", url: "https://github.com/doorlessai/explainer-video", description: "Needs Node.js, FFmpeg and headless Chromium; no paid image or video API. MIT skill for Claude Code, Codex, Cursor and Antigravity with 132 Three.js and Canvas templates, 100+ inspired by popular explainer channels, that turns a prompt into a 1080p MP4 with narration, captions and sound effects", badge: "NEW" },
      { title: "Three.js Skills for Claude Code", url: "https://github.com/CloudAI-X/threejs-skills", description: "MIT set of 13 skills that give Claude Code current three.js r186 knowledge (scenes, materials, shaders, WebGPU/TSL, React Three Fiber, glTF pipelines, performance) plus a Common Mistakes list of outdated APIs models still reach for", badge: "NEW" },
      { title: "img2threejs – Image-to-3D Skill for Coding Agents", url: "https://github.com/img2threejs/img2threejs", description: "Default textured mode needs a paid Tripo account and Blender; free code-only mode is opt-in. Apache-2.0 skill for Claude Code and other agents that rebuilds the object in a reference image as a 3D model: a textured GLB checked against the reference, or a procedural, animation-ready Three.js model written in code", badge: "NEW" },
      { title: "papercraft – Pop-Up Papercraft Style Agent Skill", url: "https://github.com/xikhar/papercraft", description: "MIT agent skill for Claude Code, Codex, Cursor and others that builds games, three.js scenes, web pages, animations and MP4 videos in a handcrafted pop-up paper style, with reusable paper, hinge, lighting and lens code and a measure-and-critique loop", badge: "NEW" },
      { title: "pixelcore – Pixel Art Games and Animation Skill", url: "https://github.com/xikhar/pixelcore", description: "Needs Node 22+ and Chrome or Chromium for its scripts; ffmpeg is optional, for MP4 and GIF. MIT agent skill that has a coding agent make lit, layered pixel art (small games, seamless loops, posters, UI screens and animated characters) on a bundled WebGL2 engine, from a prompt, photo, sketch or game screenshot, checking and refining each frame", badge: "NEW" },
      { title: "Apple Design Skill – HIG Design Reviewer for Coding Agents", url: "https://github.com/dickwu/apple-design-skill", description: "MIT agent skill that reviews and improves mobile and desktop UI against 123 pages of Apple's Human Interface Guidelines, translating them for Flutter, React Native, Tauri, Electron, SwiftUI, UIKit and AppKit; works with Claude Code, Cursor and Codex", badge: "NEW" },
      { title: "unslop-anything – Agent Skill That Fixes AI-Looking UI", url: "https://github.com/erkamyaman/unslop-anything", description: "MIT agent skill for Claude Code, Codex, Cursor, OpenCode, Gemini CLI and Copilot that finds and fixes AI-looking UI and UX in mobile apps, web apps and websites with 37 detector rules and a 24-point score, informed by a study of 5 million app-store reviews; includes styles like Material 3, iOS native, monochrome and editorial", badge: "NEW" },
      { title: "Diagram Design – Editorial Diagram Skill for Coding Agents", url: "https://github.com/cathrynlavery/diagram-design", description: "MIT agent skill that turns plain-language requests into polished diagrams as a single self-contained HTML and SVG file, with 54 types such as architecture, sequence and quadrant; matches your site's colors and fonts, imports draw.io, Mermaid, Excalidraw and PlantUML, and exports PNG and SVG; works with Claude Code, Codex, Cursor and GitHub Copilot", badge: "NEW" },
      { title: "dimensional-drawing – Technical Drawings of UI Components", url: "https://github.com/enesozturk/dimensional-drawing", description: "MIT agent skills for Claude Code, Codex, Cursor and others that turn a UI component into a one-page technical drawing in the style of Apple's dimensional drawings, showing paddings, gaps, radii and layers; a second skill animates the sheet, and needs Node 18+ and ffmpeg when run without Claude", badge: "NEW" },
      { title: "Anatomy – Isometric Machine Illustration Skill", url: "https://github.com/wheresryan22/anatomy", description: "Needs Node 20.10+ and Chrome for its self-checks. MIT agent skill for Claude Code, Codex, OpenCode and Antigravity that explains a technical idea by inventing a machine that works like it, then draws it as a detailed, interactive isometric figure in SVG, with WebGL shaders for fire, water and light and a beta 3D mode; outputs HTML, SVG or React", badge: "NEW" },
      { title: "Taste Skill – Design Skill for AI-Built Websites", url: "https://github.com/leonxlnx/taste-skill", description: "Needs Node 22+ and Chrome, Edge or Chromium. MIT agent skill for Claude Code, Codex and Cursor that builds company websites to a strict design system instead of a generic AI landing page: palettes and fonts chosen for the business, one section per screen, real credited photographs and product UI, and a browser checker that enforces the rules before handoff", badge: "NEW" },
      { title: "MotionSites Cinematic Web Builder – Website Skills for Claude", url: "https://github.com/Motionsites-AI/claude-skill", description: "Free skills with a paid MotionSites Unlimited library; film-style visuals need an image and video tool or your own clips. Bundle of three skills with 31 design prompts for scroll-driven sites (including Cinematic Scroll Websites), walk-in sites for shops and venues, and landing pages; skill code is MIT, while the Web Builder example prompts and media stay © MotionSites", badge: "NEW" },
      { title: "Hallmark – Anti-AI-Slop Design Skill by Together AI", url: "https://github.com/Nutlope/hallmark", description: "Needs Node 18+; the browser checks also need Chrome and puppeteer-core. MIT design skill for Claude Code, Codex, Cursor and OpenCode that builds web pages from fifty themes or a custom direction, then checks them for contrast, broken phone layouts, invented facts and common AI design habits; can also audit or redesign an existing page", badge: "NEW" },
      { title: "UI UX Pro Max – Design Intelligence Skill for Coding Agents", url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill", description: "Needs Python 3; free MIT version, with a separate premium tier. Agent skill for Claude Code, Codex, Cursor and others that searches a local catalog of UI styles, color palettes, font pairings and UX guidelines for 22 tech stacks, to guide the design of web and mobile interfaces", badge: "NEW" },
      { title: "Awesome DESIGN.md – Design System Files for Coding Agents", url: "https://github.com/VoltAgent/awesome-design-md", description: "Free MIT files, with a separate paid Pro offering on getdesign.md. VoltAgent collection of 134 DESIGN.md files, plain Markdown analyses of the colors, typography, components and layout of well-known websites, that you copy into a project so a coding agent builds UI in a consistent style; unofficial analyses, not published or endorsed by those brands", badge: "NEW" },
      { title: "Jane Street Agent Skills – Socratic Tutor", url: "https://github.com/janestreet/agent_skills", description: "MIT agent skills exported from Jane Street's internal repository; the first, socratic-tutor, turns a coding agent or plain chatbot into a strict tutor for any topic, with a diagnostic, a skill map with levels 0-5, one question at a time, spaced review and a final assessment", badge: "NEW" },
      { title: "Introduction to Agent2Agent (A2A) Protocol – Google Cloud", url: "https://www.youtube.com/watch?v=Fbr_Solax1w", description: "Google Cloud video introducing the Agent2Agent protocol for agent interoperability" },
      { title: "AI Agents Series – FuturMinds (YouTube Playlist)", url: "https://www.youtube.com/playlist?list=PL51gEhIbWzJESLuGJUGkG2VZzrPO0H0Rc", description: "YouTube playlist covering AI agent concepts and tutorials" },
      { title: "AI Agents for Beginners – Microsoft", url: "https://github.com/microsoft/ai-agents-for-beginners", description: "Free MIT course from Microsoft with 18 lessons, each with text, code and a short video, covering agent design patterns (tool use, planning, multi-agent, metacognition), agentic RAG, MCP and A2A, context engineering, memory, computer use, security and production deployment", badge: "NEW" },
      { title: "AI Agents Course – Hugging Face", url: "https://huggingface.co/learn/agents-course/en/unit0/introduction", description: "Needs basic Python and a free Hugging Face account. Free course on agent fundamentals and building agents with smolagents, LlamaIndex and LangGraph, with use-case assignments, a final challenge, bonus units on function-calling fine-tuning, agent observability and Pokémon-battling agents, and an optional free certificate", badge: "NEW" },
      { title: "Building Effective AI Agents – Anthropic", url: "https://www.anthropic.com/research/building-effective-agents", description: "Anthropic's practical guide to agent design, from simple composable workflow patterns to fully autonomous agents, and when the extra complexity is worth it", badge: "NEW" },
      { title: "Evaluating AI Agents – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/evaluating-ai-agents/", description: "DeepLearning.AI short course on evaluating AI agent performance" },
      { title: "LLMs as Operating Systems: Agent Memory – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/llms-as-operating-systems-agent-memory/", description: "DeepLearning.AI short course on agent memory architectures" },
      { title: "AI Agents in LangGraph – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/ai-agents-in-langgraph/", description: "DeepLearning.AI short course on building agents with LangGraph" },
      { title: "AI Agentic Design Patterns with AutoGen – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/ai-agentic-design-patterns-with-autogen/", description: "DeepLearning.AI short course on agentic design patterns using AutoGen" },
      { title: "Multi AI Agent Systems with crewAI – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/multi-ai-agent-systems-with-crewai/", description: "DeepLearning.AI short course on building multi-agent systems with crewAI" },
      { title: "Building Agentic RAG with LlamaIndex – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/building-agentic-rag-with-llamaindex/", description: "DeepLearning.AI short course on building agentic RAG pipelines with LlamaIndex" },
      { title: "Event-Driven Agentic Document Workflows – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/event-driven-agentic-document-workflows/", description: "DeepLearning.AI short course on event-driven agentic document processing" },
      { title: "YYLO – Open-Source Coding-Agent Orchestrator", url: "https://github.com/yylo-dev/yylo", description: "Command-line orchestrator for coding agents with repeatable workflows, receipt-backed repository changes, and typed task, validation, and merge boundaries" },
      { title: "Orbi – Open-Source Coding Agent for GitHub Issues", url: "https://github.com/orbi-build/orbi", description: "Self-hostable (AGPL-3.0) agent that implements labeled GitHub Issues in isolated worktrees, runs tests, opens PRs, and merges after a separate AI review" },
      { title: "deed.page – Hosting for AI Coding Agents", url: "https://deed.page", description: "Lets an agent publish the HTML it builds to a public HTTPS link with one HTTP PUT or a remote MCP server, then update or delete it later with the owner token; MIT agent skill for Claude Code, Codex, Cursor and others" },
      { title: "Oh My Android – Android Emulator Control Panel with MCP Server", url: "https://github.com/ateymoori/oh-my-android", description: "Free macOS app and built-in MCP server (18 tools) that lets Claude Code, Codex and Cursor see and drive the Android Emulator" },
      { title: "agy-fast – MCP Accelerator Plugin for Google Antigravity", url: "https://github.com/INK-Q/agy-fast", description: "MIT, zero-dependency local MCP plugin for Google Antigravity (CLI, Desktop and IDE) that batches searches, symbol outlines, multi-file edits and build/test checks into single calls, cutting agent turns by about a third and token quota and upload traffic by 31–40%; also runs as a standalone MCP server", badge: "NEW" },
      { title: "CodeNomad: Open-Source Native Rust Workspace for OpenCode V2", url: "https://github.com/NeuralNomadsAI/CodeNomad", description: "Free, MIT-licensed; needs OpenCode V2. Native Rust desktop and web workspace with parallel Git worktrees, multi-agent Missions and local Ollama or BYOK models; Android and iOS apps (iOS by sideloading) connect to a running CodeNomad server", badge: "NEW" },
    ],
  },
  {
    id: "automation",
    title: "Workflow Automation with n8n",
    resources: [
      { title: "Build Your First Workflow – n8n Docs", url: "https://docs.n8n.io/build-your-first-workflow", description: "Official step-by-step tutorial for creating a first n8n workflow and learning its key concepts", badge: "NEW" },
      { title: "Understand n8n's Data Structure – n8n Docs", url: "https://docs.n8n.io/build/work-with-data/understand-n8ns-data-structure", description: "How n8n passes data between nodes as arrays of items, and how that data flows through a workflow", badge: "NEW" },
      { title: "Expressions versus Data Nodes – n8n Docs", url: "https://docs.n8n.io/build/work-with-data/expressions-versus-data-nodes", description: "When to transform data with expressions, the Code node, the AI Transform node or dedicated data nodes", badge: "NEW" },
      { title: "HTTP Request Node – n8n Docs", url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest", description: "Reference for calling any REST API from a workflow, including services without a built-in n8n node", badge: "NEW" },
      { title: "Handle Errors Gracefully – n8n Docs", url: "https://docs.n8n.io/build/flow-logic/handle-errors-gracefully", description: "Set up an error workflow, see what data it receives, and fail a run on purpose with the Stop and Error node", badge: "NEW" },
      { title: "Throttling vs. Rate Limiting: Backoff Strategies – n8n Blog", url: "https://blog.n8n.io/throttling-vs-rate-limiting/", description: "Guide to handling API limits with Retry-After, exponential backoff and jitter, with retry patterns for n8n workflows; useful for working around LLM API 429 errors", badge: "NEW" },
      { title: "API Versioning Strategies for Stable Workflows – n8n Blog", url: "https://blog.n8n.io/api-versioning-strategies/", description: "Compares URI, header and date-based API versioning, and how to handle a provider's deprecation without breaking integrations", badge: "NEW" },
      { title: "AI Agent Node – n8n Docs", url: "https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent", description: "Reference for building an AI agent in n8n workflows: connect a chat model and tool sub-nodes (including MCP servers) and the LangChain-based agent decides which tools to call; links to templates and common issues", badge: "NEW" },
      { title: "Human-in-the-Loop for Tools – n8n Docs", url: "https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools", description: "Require human approval before an AI Agent runs specific tools, such as sending email or changing records", badge: "NEW" },
      { title: "How to Debug AI Agent Failures – n8n Blog", url: "https://blog.n8n.io/how-to-debug-failures-or-missteps-in-ai-agent-behavior/", description: "Three-level approach to debugging agents that fail silently or hallucinate: tag and filter executions, trace the decision chain from input to output, then tweak LLM parameters or compare models; also covers when to move from debugging to evaluation", badge: "NEW" },
      { title: "Why Test AI Workflows: Evaluations – n8n Docs", url: "https://docs.n8n.io/build/integrate-ai/test-and-improve-ai-workflows/understand-why-to-test", description: "Explains why LLM workflows need evaluation, comparing light pre-deployment checks on a few hand-picked cases with metric-based post-deployment evaluation and regression testing on datasets built from production runs", badge: "NEW" },
      { title: "Self-Hosted AI Starter Kit – n8n Docs", url: "https://docs.n8n.io/deploy/host-n8n/deploy-with-the-ai-starter-kit", description: "n8n's curated self-hosted bundle of n8n and local AI components for building private AI workflows quickly", badge: "NEW" },
    ],
  },
  {
    id: "mlops",
    title: "MLOps and GenAIOps",
    resources: [
      { title: "MLOps for Generative AI – Google Cloud Skill Boost", url: "https://www.cloudskillsboost.google/course_templates/927", description: "Google Cloud Skills Boost course on MLOps for generative AI" },
      { title: "GenAIOps: Operationalize Generative AI (YouTube)", url: "https://www.youtube.com/watch?v=UfUoG_Ijgq4", description: "Video overview of operationalizing generative AI systems" },
      { title: "MLOps.org", url: "https://ml-ops.org/", description: "Community resource hub for MLOps best practices" },
      { title: "Full Stack Deep Learning", url: "https://fullstackdeeplearning.com/course/2022/", description: "Course on building and deploying production ML systems" },
      { title: "Systems & Networking for AI Engineers – PixelBank", url: "https://pixelbank.dev/systems", description: "PixelBank course on systems and networking fundamentals for AI engineers" },
    ],
  },
  {
    id: "security",
    title: "Security",
    resources: [
      { title: "OWASP Top 10 for Large Language Model Applications", url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/", description: "OWASP's list of the top 10 security risks for LLM applications" },
      { title: "Google's Secure AI Framework (SAIF)", url: "https://safety.google/cybersecurity-advancements/saif/", description: "Google's framework for building AI systems securely" },
      { title: "The Dawn of Agentic AI in Security Operations – Google Cloud", url: "https://cloud.google.com/blog/products/identity-security/the-dawn-of-agentic-ai-in-security-operations-at-rsac-2025", description: "Google Cloud blog on agentic AI's role in security operations" },
      { title: "Orca AI Incident Archive", url: "https://github.com/Continuum-AI-Corp/Orca-AI-Incident-Archive", description: "Open database of real-world AI agent security incidents from January 2025 on, each record linked to a primary source and marked for confirmed harm vs. research demo" },
      { title: "watermarks-remover – AI Provenance Mark Stripping Tool", url: "https://github.com/guillaumemeyer/watermarks-remover", description: "Needs Python 3.10+. MIT agent skill and local service that detects and strips AI provenance marks, such as invisible Unicode, C2PA and EXIF metadata, from text and files you own; shows how fragile these labels are, but removing them may breach provider terms or AI disclosure rules", badge: "NEW" },
    ],
  },
  {
    id: "google-cloud",
    title: "Google Cloud AI and ML",
    subsections: [
      {
        heading: "Learning Paths on Cloud Skills Boost",
        resources: [
          { title: "Gemini for Google Cloud", url: "https://www.coursera.org/specializations/gemini-for-google-cloud-learning-path", description: "Included with Coursera Plus. Google Cloud's seven-course path on using Gemini within Google Cloud" },
          { title: "Beginner: Introduction to Generative AI", url: "https://www.cloudskillsboost.google/paths/118", description: "Google Cloud Skills Boost path introducing generative AI fundamentals", badge: "Beginner" },
          { title: "Intermediate: Generative AI Labs with Gemini", url: "https://www.cloudskillsboost.google/paths/1872", description: "Hands-on labs for generative AI with Gemini", badge: "Intermediate" },
          { title: "Deploy and Manage Generative AI Models", url: "https://www.skills.google/paths/1283", description: "Learning path on deploying and managing generative AI models on Google Cloud" },
          { title: "Machine Learning Engineer Learning Path", url: "https://www.cloudskillsboost.google/paths/17", description: "Google Cloud's learning path for machine learning engineers" },
          { title: "Build and Modernize Applications With Generative AI", url: "https://www.skills.google/paths/1282", description: "Learning path on modernizing applications with generative AI" },
          { title: "Integrate Generative AI Into Your Data Workflow", url: "https://www.skills.google/paths/1281", description: "Learning path on integrating generative AI into data workflows" },
          { title: "Generate Smarter Generative AI Outputs", url: "https://www.skills.google/paths/1284", description: "Learning path on improving generative AI output quality" },
        ],
      },
    ],
  },
  {
    id: "cost-optimization",
    title: "AI Cost Optimization",
    resources: [
      { title: "Three Proven Strategies for Optimizing AI Costs – Google Cloud", url: "https://cloud.google.com/transform/three-proven-strategies-for-optimizing-ai-costs", description: "Google Cloud blog on strategies to reduce AI costs" },
      { title: "Reduce Cost and Improve Your AI Workloads – Google Cloud", url: "https://cloud.google.com/blog/products/ai-machine-learning/reduce-cost-and-improve-your-ai-workloads", description: "Google Cloud blog on optimizing AI workload cost and performance" },
      { title: "Vertex AI Pricing", url: "https://cloud.google.com/vertex-ai/pricing", description: "Official pricing page for Google Cloud's Vertex AI" },
      { title: "Free LLM API Hub", url: "https://freellmapihub.com/", description: "Dated, sourced directory of free-tier and trial-credit LLM APIs for prototyping at zero cost" },
      { title: "Estimating web search costs with Exa, Tavily and Brave", url: "https://agentparts.dev/guides/exa-vs-tavily-vs-brave-search/", description: "Free calculator for search and page retrieval costs, with monthly credits and pricing sources. No account required." },
    ],
  },
  {
    id: "adopting-genai",
    title: "Adopting GenAI in Organizations",
    resources: [
      { title: "Generative AI for Executives and Business Leaders Specialization – Coursera (IBM)", url: "https://www.coursera.org/specializations/generative-ai-for-executives-and-business-leaders", description: "Coursera specialization on generative AI strategy for executives" },
      { title: "GenAI for Execs & Business Leaders: Integration Strategy – Coursera", url: "https://www.coursera.org/learn/generative-ai-for-executives-and-business-leaders-integration-strategy", description: "Coursera course on integrating generative AI into business strategy" },
      { title: "GenAI for Everyone – Coursera (DeepLearning.AI)", url: "https://www.coursera.org/learn/genai-for-everyone", description: "DeepLearning.AI's beginner-friendly course on generative AI for everyone" },
      { title: "AI Fluency: Framework and Foundations – Claude Academy", url: "https://academy.claude.com/courses/ai-fluency-framework-foundations", description: "Anthropic's 14-lesson course on working with AI effectively, efficiently, ethically and safely using the 4D framework (Delegation, Description, Discernment and Diligence); tool-agnostic, with a quiz", badge: "NEW" },
      { title: "Client Data in ChatGPT, Claude or Copilot: 10 Checks – Agents Finance", url: "https://agentsfinance.io/entries/guide-chatgpt-claude-copilot-confidential-client-data-checklist/", description: "Ten-point checklist for accountants and finance teams before putting client or company data into ChatGPT, Claude, Gemini or Microsoft 365 Copilot: which plan you are on, the setting that stops model training, temporary chats, what to strip from a file and what to log", badge: "NEW" },
    ],
  },
  {
    id: "ai-productivity",
    title: "AI Tools for Productivity",
    resources: [
      { title: "Maximize Productivity with AI Tools – Coursera (Google)", url: "https://www.coursera.org/learn/google-maximize-productivity-with-ai-tools", description: "Google's Coursera course on using AI tools to boost productivity" },
      { title: "Google AI Professional Certificate – Coursera", url: "https://www.coursera.org/professional-certificates/google-ai", description: "Google's professional certificate covering practical AI skills" },
      { title: "Microsoft 365 Copilot for Productivity – Coursera (Microsoft)", url: "https://www.coursera.org/professional-certificates/microsoft-365-copilot-for-productivity", description: "Microsoft's Coursera course on using Copilot in Microsoft 365" },
      { title: "Claude 101 – Claude Academy", url: "https://academy.claude.com/courses/claude-101", description: "Anthropic's 13-lesson course on using Claude for everyday work: first conversations, effective prompting, projects, artifacts, skills and connected tools, with a quiz and completion badge", badge: "NEW" },
      { title: "Using Claude Opus 5.5 for Knowledge Work – Anthropic", url: "https://claude.com/resources/articles/using-claude-opus-5-5-as-your-daily-driver-for-knowledge-work", description: "Anthropic's guide to choosing a Claude model for everyday knowledge work and briefing it well: say what done looks like up front, start at medium effort, drop 'think hard' lines, and name styles to avoid", badge: "NEW" },
      { title: "ChatGPT Capabilities Overview – OpenAI Help Center", url: "https://help.openai.com/en/articles/9260256-chatgpt-capabilities-overview", description: "OpenAI's overview of what ChatGPT can do: web search, deep research, image and file input, data analysis, voice mode, memory, projects, scheduled tasks and custom GPTs, noting which depend on your plan", badge: "NEW" },
      { title: "Data Analysis with ChatGPT – OpenAI Help Center", url: "https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt", description: "OpenAI's guide to analyzing uploaded spreadsheets and files in ChatGPT: preparing data, building tables and interactive charts, reviewing the Python code behind results, plus file limits and sandbox constraints", badge: "NEW" },
      { title: "Turn a Forecast Spreadsheet into a Planning Tool – ChatGPT Work (YouTube)", url: "https://www.youtube.com/watch?v=TryfaGZwvIE", description: "2-minute OpenAI demo of turning a forecast spreadsheet into an interactive scenario-planning dashboard with ChatGPT Work, without writing code", badge: "NEW" },
      { title: "What You Need to Sign In to Gemini Apps – Google", url: "https://support.google.com/gemini/answer/13278668?hl=en", description: "Which features work without signing in, the personal, work and school accounts that can use Gemini Apps, and age and availability requirements", badge: "NEW" },
      { title: "Add Sources to Gemini Notebook – Google", url: "https://support.google.com/gemininotebook/answer/16215270?hl=en", description: "Which documents, slides, sheets, audio, images, ebooks and notes you can add as notebook sources, and their size limits", badge: "NEW" },
      { title: "Use Chat in Gemini Notebook – Google", url: "https://support.google.com/gemininotebook/answer/16179559?hl=en", description: "Ask questions about your own sources and get answers with clickable citations that jump to the quoted passage, and choose which sources each answer uses", badge: "NEW" },
      { title: "SIFT: The Four Moves – Mike Caulfield", url: "https://hapgood.us/2019/06/19/sift-the-four-moves/", description: "Simple method for checking information online: Stop, Investigate the source, Find better coverage, Trace claims to their origin; useful for verifying AI-generated answers", badge: "NEW" },
      { title: "OpenWhispr – Open-Source Voice Dictation App", url: "https://github.com/OpenWhispr/openwhispr", description: "MIT desktop app for macOS, Windows and Linux that types what you say into any app with a hotkey, using local Whisper or NVIDIA Parakeet models that keep audio on your device, or cloud models with your own keys; also transcribes meetings with speaker labels, keeps searchable notes and includes a voice AI assistant", badge: "NEW" },
      { title: "AppFlowy – Open-Source AI Workspace and Notion Alternative", url: "https://appflowy.com/", description: "Open-source (AGPL-3.0) workspace for docs, wikis, databases and kanban boards, with built-in AI to ask questions of team wikis and summarize pages; desktop and mobile apps, and you can self-host it to keep control of your data", badge: "NEW" },
      { title: "LearnHarness – AI Tutor Desktop App", url: "https://github.com/amosblomqvist/learnharness", description: "Free app, but needs your own model: an API key, a supported AI subscription, Claude Code or a local server. AGPL-3.0 desktop app for macOS (Apple silicon), Windows and Linux where AI agents find what you already understand, plan a path to your goal, teach it step by step and set adaptive practice, keeping a knowledge graph across sessions", badge: "NEW" },
      { title: "Juice-1 – AI Design Model by MagicPath", url: "https://tryjuice.ai/", description: "Paid (prepaid credits) LLM trained to reason like a designer: describe a page and it returns finished HTML with its own generated images; use it in the browser, through an API, or from agents like Claude Code, Codex and Cursor over MCP", badge: "NEW" },
      { title: "Plainsay – Native macOS On-Device Dictation App", url: "https://plainsay.app/", description: "MIT-licensed native macOS (Swift/AppKit + SwiftUI) menu bar dictation app for Apple silicon (~12 MB, signed & notarized, Homebrew cask) running WhisperKit and NVIDIA Parakeet TDT v3 locally with no account required, plus optional BYOK or Cloud polishing", badge: "NEW" },
    ],
  },
  {
    id: "quantum",
    title: "Quantum Computing and PQC",
    resources: [
      { title: "Introduction to Post-Quantum Cryptography – edX (UMBC)", url: "https://www.edx.org/learn/computer-science/university-system-of-maryland-introduction-to-post-quantum-cryptography", description: "University of Maryland's edX course on post-quantum cryptography" },
      { title: "Fundamentals of Encryption & Quantum-Safe Techniques – IBM", url: "https://cognitiveclass.ai/courses/fundamentals-of-encryption-quantum-safe-techniques", description: "IBM's beginner course (about 3 hours) on encryption, key management and quantum-safe cryptography" },
    ],
  },
  {
    id: "ai-sdlc",
    title: "AI Augmented SDLC",
    resources: [
      { title: "Generative AI for Software Development Specialization – DeepLearning.AI", url: "https://www.deeplearning.ai/courses/generative-ai-for-software-development/", description: "DeepLearning.AI specialization on using generative AI in software development" },
      { title: "AI-Powered Software Development – Coursera", url: "https://www.coursera.org/specializations/ai-powered-software-development-certification", description: "Coursera specialization on AI-powered software development practices" },
      { title: "GitHub Copilot Fundamentals – Microsoft Learn", url: "https://learn.microsoft.com/en-us/training/paths/copilot/", description: "Microsoft Learn path covering GitHub Copilot fundamentals" },
      { title: "Learn 99% of Claude Code in One Video – Tech With Tim", url: "https://www.youtube.com/watch?v=3TwbE7gv6qo", description: "48-minute walkthrough of setting up and using Claude Code well: models and effort, permission and plan modes, CLAUDE.md, memory, settings, skills, subagents, MCP, hooks, plugins, context management, parallel sessions and code review", badge: "NEW" },
      { title: "Best Practices for Claude Code – Claude Code Docs", url: "https://code.claude.com/docs/en/best-practices", description: "Official guide to steering Claude Code: telling it what it can't see, giving it checks to run, enforcing must-follow rules, steering sessions and letting it run unattended", badge: "NEW" },
      { title: "nanolize – Lean-Code Skills and Repo Rewriter by NVIDIA", url: "https://github.com/NVlabs/nanolize", description: "Needs a coding agent; the rewriter also needs Python 3.11+, Git and, on Linux, bubblewrap. Apache-2.0 project from NVlabs with skills that keep agent-written code and code-rendered video lean, and a tool that rewrites an existing repository into a smaller one while checking the behaviors you select, leaving your checkout and branch untouched", badge: "NEW" },
    ],
  },
  {
    id: "web-dev",
    title: "Web Development Basics",
    resources: [
      { title: "Your First Website – MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website", description: "MDN's beginner module: gather assets, write the HTML, CSS and JavaScript for a simple page, then publish it online", badge: "NEW" },
      { title: "Foundations – The Odin Project", url: "https://www.theodinproject.com/paths/foundations/courses/foundations", description: "Free, community-run foundations course for aspiring web developers, learning together through hands-on projects", badge: "NEW" },
      { title: "Web Development for Beginners – Microsoft", url: "https://github.com/microsoft/Web-Dev-For-Beginners", description: "Free MIT 12-week, 24-lesson course from Microsoft teaching JavaScript, HTML and CSS through projects like a typing game, browser extension, space game and banking app", badge: "NEW" },
    ],
    subsections: [
      {
        heading: "UI Components, Animation and Creative Coding",
        resources: [
          { title: "shadcn/ui – Open-Code Component Library", url: "https://github.com/shadcn-ui/ui", description: "Free MIT set of accessible UI components whose source you copy into your project and customize, rather than install as a locked package; includes an agent skill for coding assistants, and its registry format is used by many other component libraries", badge: "NEW" },
          { title: "Looseleaf – Hand-Drawn shadcn/ui Components", url: "https://github.com/kevintngo/looseleaf", description: "Needs React, Tailwind CSS v4 and Radix. MIT shadcn registry of 123 accessible components and 61 blocks that look drawn on paper with a pen, plus icons, doodles, stickers and a hand-drawn typeface", badge: "NEW" },
          { title: "Liquid Glass UI – WebGL Glass Components for React", url: "https://github.com/bilalgursen/liquid-glass", description: "Needs React 19 and Tailwind CSS v4. MIT buttons, tabs, menus, sliders, dialogs and other controls drawn as refracting glass in WebGL2, installed through the shadcn CLI, with an llms.txt and an agent skill for coding assistants", badge: "NEW" },
          { title: "Canvas UI – WebGL and WebGPU Effect Components", url: "https://github.com/DavidHDev/canvas-ui", description: "Source-available (MIT with Commons Clause: fine in your products, no reselling the components); Live HTML effects need Chrome 157+ and fall back elsewhere. 38 fluid, glass, shatter and 3D effects for React, Vue, Svelte, Solid, Preact and vanilla JS, with MCP support for AI assistants", badge: "NEW" },
          { title: "GSAP – JavaScript Animation Platform", url: "https://github.com/greensock/GSAP", description: "Free including all plugins and commercial use, but not open source: Webflow's license bars using it in no-code animation builders that compete with Webflow. Framework-agnostic library for animating CSS, SVG, canvas and WebGL with sequenced timelines, scroll-driven animation, text splitting and shape morphing", badge: "NEW" },
          { title: "three.js – JavaScript 3D Library", url: "https://github.com/mrdoob/three.js", description: "Free MIT general-purpose library for 3D scenes in the browser, with WebGL and WebGPU renderers, official docs, a manual and a large set of examples", badge: "NEW" },
          { title: "GLSL Studies – 1,000 Procedural Shaders", url: "https://github.com/gokayfem/glsl-studies", description: "Needs WebGL2. MIT collection of 1,000 animated GLSL ES 3.00 studies, from gears and woven cloth to fur, terrain and volumes, each with shader source and a rendered preview", badge: "NEW" },
          { title: "Cloud Lab – Real-Time Volumetric Clouds", url: "https://github.com/lovisdotio/cloud-lab", description: "Needs WebGL 2; no build step or runtime dependencies. MIT cloud renderer with eight cloud families, seven lighting rigs, seeded shapes and animated wind, plus notes on the rendering stages and the research behind them", badge: "NEW" },
          { title: "hairline – Interactive Isometric Line Figures", url: "https://github.com/lucasmarkes/hairline", description: "MIT, dependency-free package of 33 isometric line illustrations, such as a terrain, keyboard, laptop and vault, that react to the pointer; works in React 18+ or on any DOM element", badge: "NEW" },
          { title: "Tegaki – Handwriting Animation for Any Font", url: "https://github.com/gkurt/tegaki", description: "MIT library that turns text in any font into stroke-by-stroke handwriting, with React, Vue, Svelte, Solid, Astro, web component and vanilla JS support, and a command that exports an animated SVG", badge: "NEW" },
          { title: "ascii.rest – Animated ASCII Art for Web Pages", url: "https://github.com/bas3line/ascii", description: "MIT TypeScript collection of 245 animated ASCII pieces, including scenes, loaders, charts and spinning shapes, for React, Next.js, Astro or a single HTML tag, with a kit for making your own", badge: "NEW" },
          { title: "css-doodle – Generative Art with CSS", url: "https://github.com/css-doodle/css-doodle", description: "MPL-2.0 web component for drawing generative patterns, backgrounds and icons by writing CSS rules for a grid of cells with randomness and math; has an online playground", badge: "NEW" },
          { title: "Spectral.js – Paint-Like Color Mixing", url: "https://github.com/rvanwijnen/spectral.js", description: "MIT JavaScript library that mixes colors the way real pigments do, using Kubelka-Munk theory instead of RGB blending; useful for color pickers, gradients and digital painting", badge: "NEW" },
          { title: "MapToPoster – City Map Poster Generator", url: "https://github.com/originalankur/maptoposter", description: "Needs Python 3.11+. MIT command-line tool that turns any city into a minimalist map poster, with a choice of themes, adjustable map distance and support for non-Latin city names", badge: "NEW" },
        ],
      },
    ],
  },
  {
    id: "innovations",
    title: "Coming Innovations in LLMs",
    resources: [
      { title: "Google DeepMind Blog", url: "https://deepmind.google/discover/blog/", description: "Latest research and announcements from Google DeepMind" },
    ],
  },
  {
    id: "release-notes",
    title: "Release Notes",
    resources: [
      { title: "ChatGPT Release Notes – OpenAI", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes", description: "Official log of new ChatGPT features and changes", badge: "NEW" },
      { title: "Claude Release Notes – Anthropic", url: "https://support.claude.com/en/articles/12138966-release-notes", description: "Official log of new features and changes across the Claude apps", badge: "NEW" },
      { title: "Gemini Apps Release Notes – Google", url: "https://gemini.google/release-notes/", description: "Official log of updates to the Gemini apps, including new capabilities and wider access", badge: "NEW" },
      { title: "n8n Changelog – n8n Docs", url: "https://docs.n8n.io/changelog", description: "Curated summary of the most important new n8n features as they roll out", badge: "NEW" },
    ],
  },
  {
    id: "courses",
    title: "Courses",
    resources: [
      { title: "Machine Learning by Andrew Ng (Coursera)", url: "https://www.coursera.org/learn/machine-learning", description: "Andrew Ng's foundational machine learning course on Coursera" },
      { title: "AI For Everyone by Andrew Ng (Coursera)", url: "https://www.coursera.org/learn/ai-for-everyone", description: "Andrew Ng's non-technical introduction to AI for business" },
      { title: "Deep Learning Specialization (Coursera)", url: "https://www.coursera.org/specializations/deep-learning", description: "Andrew Ng's five-course specialization on deep learning" },
      { title: "Machine Learning with Python (edX – IBM)", url: "https://www.edx.org/course/machine-learning-with-python-a-practical-introduct", description: "IBM's edX course on practical machine learning with Python" },
      { title: "Reinforcement Learning Specialization (Coursera)", url: "https://www.coursera.org/specializations/reinforcement-learning", description: "University of Alberta's Coursera specialization on reinforcement learning" },
      { title: "CS231n: CNNs for Visual Recognition (Stanford)", url: "https://www.youtube.com/watch?v=vT1JzLTH4G4&list=PLSVEhWrZWDHQTBmWZufjxpw3s8sveJtnJ", description: "Stanford's CS231n course on CNNs for visual recognition" },
      { title: "RL Course by David Silver", url: "https://www.youtube.com/watch?v=2pWv7GOvuf0&list=PLqYmG7hTraZDM-OYHWgPebj2MfCFzFObQ", description: "David Silver's classic reinforcement learning lecture series" },
      { title: "NLP with Deep Learning – Stanford CS224n", url: "https://www.youtube.com/watch?v=rmVRLeJRkl4&list=PLoROMvodv4rMFqRtEuo6SGjY4XbRIVRd4", description: "Stanford's CS224n course on deep learning for NLP" },
      { title: "Practical Deep Learning for Coders – fast.ai", url: "https://course.fast.ai/", description: "fast.ai's hands-on deep learning course for coders" },
      { title: "CV, LLM, VLM Courses – PixelBank", url: "https://pixelbank.dev", description: "PixelBank's course collection on CV, LLMs, and VLMs" },
      { title: "Generative AI for Beginners – Microsoft", url: "https://github.com/microsoft/generative-ai-for-beginners", description: "Free MIT course from Microsoft with 21 lessons on building generative AI apps: prompting, chat and search apps, function calling, RAG and vector databases, AI agents, fine-tuning and security", badge: "NEW" },
      { title: "Data Science for Beginners – Microsoft", url: "https://github.com/microsoft/Data-Science-For-Beginners", description: "Free MIT 10-week, 20-lesson course from Microsoft covering data ethics, statistics, relational and NoSQL data, Python, data preparation, visualization and the data science lifecycle", badge: "NEW" },
      { title: "LearnMLByDoing", url: "https://learnmlbydoing.dev", description: "24 of 71 lessons and 183 of 727 practice problems are free without an account (plus a new daily problem that's open to everyone), the rest need a paid Pro plan. You learn maths, ML and AI from school level up to LLMs by playing with 3D visualisations and writing Python that gets graded in the browser. There are 11 tracks and a gradient descent coding game called Lowpoint (completely free).", badge: "NEW" },
    ],
  },
  {
    id: "certifications",
    title: "Certifications",
    resources: [
      { title: "AWS Certified Machine Learning Engineer – Associate", url: "https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/", description: "AWS certification validating machine learning engineering skills" },
      { title: "AWS Certified AI Practitioner – Skill Builder", url: "https://skillbuilder.aws/", description: "AWS certification covering foundational AI and ML knowledge" },
      { title: "Microsoft Certified: Azure AI Engineer Associate", url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/", description: "Microsoft certification for building AI solutions on Azure" },
      { title: "Stanford AI and Machine Learning Certificate", url: "https://online.stanford.edu/programs/artificial-intelligence-professional-program", description: "Stanford's professional certificate program in AI and machine learning" },
    ],
  },
  {
    id: "books",
    title: "Books",
    resources: [
      { title: "Hands-On Large Language Models – Jay Alammar & Maarten Grootendorst", url: "https://www.amazon.com/Hands-Large-Language-Models-Understanding/dp/1098150961", description: "GitHub notebooks available" },
      { title: "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow", url: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/", description: "Practical guide to ML and deep learning with popular Python libraries" },
      { title: "AI Engineering: Building Applications with Foundational Models", url: "https://www.oreilly.com/library/view/ai-engineering/9781098166298/", description: "O'Reilly book on building applications with foundation models" },
      { title: "Introduction to Machine Learning Interviews – Chip Huyen", url: "https://huyenchip.com/ml-interviews-book/", description: "Chip Huyen's free book preparing candidates for ML interviews" },
      { title: "Designing Data-Intensive Applications", url: "https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903063/", description: "Classic book on building reliable, scalable data systems" },
      { title: "Designing Machine Learning Systems", url: "https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/", description: "Chip Huyen's book on building production-ready ML systems" },
      { title: "Deep Learning (Goodfellow, Bengio, Courville)", url: "https://www.deeplearningbook.org/", description: "The definitive textbook on deep learning theory and practice" },
      { title: "Patterns, Predictions, and Actions – Hardt & Recht", url: "https://mlstory.org/pdf/patterns.pdf", description: "Free textbook covering supervised learning, deep learning, causal inference, and RL" },
    ],
  },
  {
    id: "papers",
    title: "Must-Read Research Papers",
    resources: [
      { title: "Attention Is All You Need (Google)", url: "https://arxiv.org/pdf/1706.03762", description: "The paper that introduced the Transformer architecture" },
      { title: "Language Models are Few-Shot Learners – GPT-3 (OpenAI)", url: "https://arxiv.org/abs/2005.14165", description: "Introduces GPT-3, a 175B parameter model demonstrating strong few-shot learning across NLP tasks" },
      { title: "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (Google)", url: "https://arxiv.org/abs/2201.11903", description: "Introduces chain-of-thought prompting, showing intermediate reasoning steps significantly improve LLM performance on complex tasks" },
      { title: "DeepSeek R1: Incentivizing Reasoning Capability in LLMs", url: "https://arxiv.org/pdf/2501.12948", description: "Paper detailing DeepSeek's reasoning-focused R1 model trained with reinforcement learning" },
      { title: "Monolith: Real Time Recommendation System (TikTok/ByteDance)", url: "https://arxiv.org/pdf/2209.07663", description: "TikTok/ByteDance's paper on their real-time recommendation system" },
      { title: "BERT: Pre-training of Deep Bidirectional Transformers", url: "https://arxiv.org/pdf/1810.04805", description: "Paper introducing BERT, a bidirectional transformer for language understanding" },
      { title: "Understanding Deep Learning Requires Rethinking Generalization", url: "https://arxiv.org/pdf/1611.03530", description: "Paper challenging traditional views of generalization in deep learning" },
      { title: "Playing Atari with Deep Reinforcement Learning", url: "https://arxiv.org/pdf/1312.5602", description: "DeepMind's paper introducing deep Q-networks for Atari games" },
      { title: "Distilling the Knowledge in a Neural Network", url: "https://arxiv.org/pdf/1503.02531", description: "Hinton et al.'s paper introducing knowledge distillation" },
      { title: "OpenAI Key Papers in Deep RL", url: "https://spinningup.openai.com/en/latest/spinningup/keypapers.html", description: "OpenAI's curated reading list of foundational deep RL papers" },
      { title: "Awesome AI Papers", url: "https://awesome.papernotes.org/en/", description: "Bilingual (EN/ZH) deep-reading notes for 131 landmark AI papers (1958–2026), covering historical context, method breakdowns, failed baselines, idea lineage, and modern perspectives", badge: "NEW" },
    ],
    subsections: [
      {
        heading: "Research Discovery Tools",
        resources: [
          { title: "Ai2 Asta", url: "https://asta.allen.ai", description: "Agentic research assistant by Allen Institute for AI; discovers and synthesizes literature across 200M+ papers" },
        ],
      },
    ],
  },
  {
    id: "tools-frameworks",
    title: "Tools and Frameworks",
    resources: [
      { title: "PyTorch", url: "https://www.youtube.com/watch?v=V_xro1bcAuA", description: "Video introduction to the PyTorch deep learning framework" },
      { title: "TensorFlow", url: "https://www.youtube.com/watch?v=tPYj3fFJGjk", description: "Video introduction to the TensorFlow deep learning framework" },
      { title: "TensorFlow Playground", url: "https://playground.tensorflow.org", description: "Browser-based neural network experimentation tool" },
      { title: "Scikit-Learn", url: "https://scikit-learn.org/stable/getting_started.html", description: "Official getting-started guide for the scikit-learn library" },
      { title: "XGBoost", url: "https://xgboost.readthedocs.io/en/latest/", description: "Official documentation for the XGBoost gradient boosting library" },
      { title: "Keras", url: "https://keras.io/getting_started/", description: "Official getting-started guide for the Keras deep learning API" },
      { title: "Whisper – OpenAI", url: "https://github.com/openai/whisper", description: "OpenAI's open-source automatic speech recognition model" },
      { title: "yt-dlp – Audio/Video Downloader", url: "https://github.com/yt-dlp/yt-dlp", description: "Feature-rich command-line downloader for YouTube and 1,000+ sites; commonly used to fetch audio for Whisper transcription or to build speech/video datasets", badge: "NEW" },
      { title: "Caramel-2 – Local Text-to-Speech Model", url: "https://github.com/naklecha/caramel-2", description: "Needs a Mac with Apple Silicon (MLX), ffmpeg and about 4 GB of disk. Apache-2.0 1.1B-parameter text-to-speech model that runs offline, with a female and a male English voice, six tones, pause tags, natural hesitations and laughs, streaming from Python with first sound in about 0.2 s, and a local web page to try it" },
      { title: "VoiceStudio – Local Voice Cloning and Dubbing App", url: "https://voicestudio.sh/", description: "Default voice model is non-commercial (CC-BY-NC); needs about 8 GB of RAM, and a GPU is optional but faster. Free AGPL-3.0 app for Windows, macOS and Linux, formerly OmniVoice Studio, that clones and designs voices, dubs video, transcribes, dictates and narrates audiobooks on your own machine with no account, with an OpenAI-compatible local API and MCP server; the paid Pro build is closed-source", badge: "NEW" },
      { title: "LosslessCut – Lossless Video and Audio Trimming App", url: "https://github.com/mifi/lossless-cut", description: "Free from GitHub; the Mac App Store and Microsoft Store versions cost a little. GPL-2.0 desktop app for Windows, macOS and Linux that cuts, merges and remuxes video and audio with FFmpeg without re-encoding, and detects silence and scene changes; not an AI tool itself, but handy for preparing clips before transcription or AI editing", badge: "NEW" },
      { title: "Manim – 3Blue1Brown's Math Animation Engine", url: "https://github.com/3b1b/manim", description: "Needs Python 3.10+, FFmpeg and OpenGL; LaTeX is optional. MIT Python engine that Grant Sanderson created to animate 3Blue1Brown's explanatory math videos, installed as manimgl; the separate community-maintained Manim Community edition is described as friendlier to start with", badge: "NEW" },
      { title: "Can I Run AI?", url: "https://www.canirun.ai/", description: "Check if your hardware can run AI models locally" },
      { title: "Ollama Quickstart", url: "https://docs.ollama.com/quickstart", description: "Official guide to running open models locally or in Ollama Cloud on macOS, Windows and Linux, connecting them to Claude Code, Codex and OpenCode with ollama launch, and calling the API from your own apps", badge: "NEW" },
      { title: "Tool Calling – Ollama Docs", url: "https://docs.ollama.com/capabilities/tool-calling", description: "Official guide to function calling with Ollama models in Python, JavaScript and cURL: single and parallel tool calls, multi-turn agent loops, streaming with tools, and passing Python functions directly as tools", badge: "NEW" },
      { title: "Learn Local AI in 30 Minutes – Dave Ebbelaar (YouTube)", url: "https://www.youtube.com/watch?v=OSnAd5SuT_k", description: "30-minute follow-along on running LLMs locally with Ollama, how local models work, the Ollama API, and building a local chat app", badge: "NEW" },
      { title: "Local AI Chat App: Written Walkthrough – Datalumina", url: "https://learn.datalumina.com/docs/local-chat", description: "Written guide to the video: run models with Ollama, learn what makes them fast, then connect them to a desktop app with a ChatGPT-style chat and a coding agent", badge: "NEW" },
      { title: "local-chat – Dave Ebbelaar", url: "https://github.com/daveebbelaar/local-chat", description: "Code for the walkthrough: a local ChatGPT and Claude Code-style desktop app built with Tauri, Ollama and the Pi coding agent that runs fully on your computer", badge: "NEW" },
      { title: "ComfyUI – Node-Based Local AI Image and Video Engine", url: "https://github.com/Comfy-Org/ComfyUI", description: "Free to run on your own GPU, from as little as 4 GB of VRAM; paid cloud and closed-model nodes are optional. GPL-3.0 visual node editor and engine for Windows, macOS and Linux that runs open image, video, audio and 3D models such as Flux, Stable Diffusion, Wan and LTX-Video fully offline, with reusable workflows and a local API", badge: "NEW" },
      { title: "Atlara – Free Local AI App", url: "https://atlara.ai", description: "Signed-in Free and Pro accounts share the computer with other Atlara users' AI jobs while it is idle, on by default, earning credits; turn it off under AI Sharing > Rent idle time to the network. Closed-source, free desktop app for Windows and macOS that runs open models locally, even offline; local models need no account. Signing in also adds Claude, GPT, Gemini and larger open models through Atlara's OpenAI-compatible cloud API on prepaid credits", badge: "NEW" },
    ],
  },
  {
    id: "youtube",
    title: "YouTube Channels",
    resources: [
      { title: "Stanford Online", url: "https://www.youtube.com/watch?v=jGwO_UgTS7I&list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU", description: "Stanford's YouTube channel featuring AI and ML lecture series" },
      { title: "Andrej Karpathy", url: "https://www.youtube.com/watch?v=VMj-3S1tku0&list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ", description: "Andrej Karpathy's channel on deep learning and LLMs from scratch" },
      { title: "FreeCodeCamp", url: "https://www.youtube.com/watch?v=i_LwzRVP7bg", description: "FreeCodeCamp's channel with full-length coding and ML courses" },
      { title: "3Blue1Brown", url: "https://www.youtube.com/watch?v=aircAruvnKk&list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi", description: "Grant Sanderson's channel known for visual, intuitive math explanations" },
      { title: "Sentdex", url: "https://www.youtube.com/watch?v=OGxgnH8y2NM&list=PLQVvvaa0QuDfKTOs3Keq_kaG2P55YRn5v", description: "Channel with practical Python and machine learning tutorials" },
    ],
  },
  {
    id: "research-blogs",
    title: "Research Blogs",
    resources: [
      { title: "OpenAI Blog", url: "https://openai.com/news/", description: "Official news and research updates from OpenAI" },
      { title: "Google DeepMind", url: "https://deepmind.google/discover/blog/", description: "Official blog covering DeepMind's research and announcements" },
      { title: "Google Research", url: "https://research.google/blog/", description: "Google's official blog on research across AI and computer science" },
      { title: "Apple ML Research", url: "https://machinelearning.apple.com/", description: "Apple's official machine learning research blog" },
      { title: "Amazon Science", url: "https://www.amazon.science/blog", description: "Amazon's blog covering science and ML research across the company" },
      { title: "Microsoft AI", url: "https://www.microsoft.com/en-us/ai/blog/", description: "Microsoft's official blog on AI research and products" },
      { title: "Meta AI Blog", url: "https://ai.meta.com/blog/", description: "Meta's official blog on AI research and models" },
    ],
  },
  {
    id: "applied-blogs",
    title: "Applied AI/ML Blogs",
    resources: [
      { title: "Everything You Need To Know About AI Agent Engineering, In Brief", url: "https://thedeveloperstory.com/2026/06/24/everything-you-need-to-know-about-ai-agent-engineering-in-brief/", description: "Explains how Context, Memory, and Harness Engineering differ for AI agents, through one simple analogy" },
      { title: "AWS Machine Learning Blog", url: "https://aws.amazon.com/blogs/machine-learning/", description: "AWS's blog on applied machine learning and ML services" },
      { title: "NVIDIA Deep Learning Blog", url: "https://blogs.nvidia.com/blog/category/deep-learning/", description: "NVIDIA's blog covering deep learning research and applications" },
      { title: "AirBnB Engineering – AI & ML", url: "https://medium.com/airbnb-engineering/ai/home", description: "Airbnb Engineering's posts on applied AI and ML" },
      { title: "Spotify Engineering", url: "https://engineering.atspotify.com/", description: "Spotify's engineering blog covering ML and platform work" },
      { title: "Uber Engineering – AI", url: "https://www.uber.com/us/en/blog/engineering/uber-ai/", description: "Uber Engineering's articles on applied AI" },
      { title: "Netflix Tech Blog", url: "https://netflixtechblog.com/", description: "Netflix's engineering blog covering ML and recommendation systems" },
      { title: "Google AI Blog", url: "https://blog.google/technology/ai/", description: "Google's blog on applied AI products and research" },
    ],
  },
  {
    id: "communities",
    title: "Communities",
    resources: [
      { title: "r/LearnMachineLearning", url: "https://www.reddit.com/r/learnmachinelearning/", description: "Reddit community for people learning machine learning" },
      { title: "Chip Huyen MLOps Discord", url: "https://discord.com/invite/dzh728c5t3", description: "Discord community focused on MLOps discussions" },
      { title: "Hugging Face Discord", url: "https://discord.com/invite/hugging-face-879548962464493619", description: "Official Hugging Face community Discord server" },
    ],
  },
  {
    id: "practice",
    title: "Practice Problems",
    subsections: [
      {
        heading: "Easy",
        resources: [
          { title: "Matrix times Vector", url: "https://www.deep-ml.com/problems/1", description: "Deep-ML coding problem on matrix-vector multiplication", badge: "Easy" },
          { title: "Titanic: ML from Disaster – Kaggle", url: "https://www.kaggle.com/c/titanic", description: "Kaggle's classic beginner competition predicting Titanic survival", badge: "Easy" },
          { title: "Predicting House Prices – Kaggle", url: "https://www.kaggle.com/competitions/home-data-for-ml-course", description: "Kaggle competition on predicting house prices with regression", badge: "Easy" },
          { title: "Attention Sink – Idlemachines", url: "https://idlemachines.co.uk/questions/attention-sink", description: "Idlemachines NumPy problem adding a learnt attention sink to softmax attention", badge: "Easy" },
          { title: "Combined Padding and Causal Mask – LearnMLByDoing", url: "https://learnmlbydoing.dev/practice/padding-and-causal-mask", description: "LearnMLByDoing NumPy problem building the attention mask that hides both padding and future tokens, graded in the browser", badge: "Easy" },
        ],
      },
      {
        heading: "Medium",
        resources: [
          { title: "Single Neuron", url: "https://www.deep-ml.com/problems/24", description: "Deep-ML coding problem implementing a single neuron", badge: "Medium" },
          { title: "K-Means Clustering", url: "https://www.deep-ml.com/problems/17", description: "Deep-ML coding problem implementing K-Means clustering from scratch", badge: "Medium" },
          { title: "Predicting Loan Default Risk – Kaggle", url: "https://www.kaggle.com/c/home-credit-default-risk", description: "Kaggle competition on predicting loan default risk", badge: "Medium" },
          { title: "Sentiment Analysis on Movie Reviews – Kaggle", url: "https://www.kaggle.com/c/sentiment-analysis-on-movie-reviews", description: "Kaggle competition on classifying movie review sentiment", badge: "Medium" },
          { title: "Online Softmax – Idlemachines", url: "https://idlemachines.co.uk/questions/online-softmax", description: "Idlemachines NumPy problem implementing the streaming softmax behind FlashAttention", badge: "Medium" },
          { title: "Adam with Bias Correction – LearnMLByDoing", url: "https://learnmlbydoing.dev/practice/adam-step", description: "LearnMLByDoing NumPy problem implementing one Adam optimizer step with bias-corrected moments, graded in the browser", badge: "Medium" },
        ],
      },
      {
        heading: "Hard",
        resources: [
          { title: "Decision Tree Learning", url: "https://www.deep-ml.com/problems/20", description: "Deep-ML coding problem implementing decision tree learning", badge: "Hard" },
          { title: "Implement a Simple RNN with Backpropagation", url: "https://www.deep-ml.com/problems/62", description: "Deep-ML coding problem implementing an RNN with backpropagation from scratch", badge: "Hard" },
          { title: "GANs for Image Synthesis – Kaggle", url: "https://www.kaggle.com/c/generative-dog-images", description: "Kaggle competition on generating images with GANs", badge: "Hard" },
          { title: "MLA Weight Absorption – Idlemachines", url: "https://idlemachines.co.uk/questions/mla-absorbed-inference", description: "Idlemachines NumPy problem folding DeepSeek MLA projections into the latent KV cache for inference", badge: "Hard" },
        ],
      },
    ],
  },
  {
    id: "interview",
    title: "Interview Preparation",
    resources: [
      { title: "Introduction to Machine Learning Interviews – Chip Huyen", url: "https://huyenchip.com/ml-interviews-book/", description: "Chip Huyen's free book preparing candidates for ML interviews" },
      { title: "ML Interviews MVP – GitHub", url: "https://github.com/khangich/machine-learning-interview", description: "Curated GitHub repo of resources for ML interview preparation" },
      { title: "Designing Machine Learning Systems", url: "https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/", description: "Chip Huyen's book on building production-ready ML systems" },
      { title: "ML System Design: 650 Case Studies – GitHub", url: "https://github.com/mallahyari/ml-practical-usecases", description: "Real-world ML use cases from 100+ companies including Netflix, Airbnb, and Uber" },
      { title: "AI Engineering from Scratch – GitHub", url: "https://github.com/rohitg00/ai-engineering-from-scratch", description: "GitHub repo teaching AI engineering concepts from first principles" },
      { title: "ML Coding Questions – PixelBank", url: "https://pixelbank.dev/collections", description: "PixelBank's collection of ML coding interview questions" },
      { title: "AI Engineer Interview – GitHub", url: "https://github.com/landedjobs/awesome-ai-engineer-interview", description: "AI engineer interview prep: rounds, questions, and company guides for OpenAI, Anthropic, DeepMind and more" },
      { title: "AI System Design Interview – GitHub", url: "https://github.com/landedjobs/ai-system-design-interview", description: "A framework, reference numbers, and 15 worked designs for the AI system design round" },
    ],
  },
];
