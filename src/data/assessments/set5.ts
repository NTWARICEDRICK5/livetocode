import type { CourseAssessmentMap } from "@/data/courseLabTypes";

// Labs adapted from the course exercises; questions grounded in its curriculum.
const set5: CourseAssessmentMap = {
  "generative-ai": {
    "labs": [
      {
        "title": "Prompt rewrite",
        "level": "Starter",
        "scenario": "Take a vague prompt and rewrite it with explicit role, format and constraints to improve output quality.",
        "tasks": [
          "Review the Generative AI lessons relevant to this task and identify the required inputs and outputs.",
          "Take a vague prompt and rewrite it with explicit role, format and constraints to improve output quality.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Generative AI concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Take a vague prompt and rewrite it with explicit role, format and constraints to improve output quality.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Specify output format (e.g. JSON) and give one example."
      },
      {
        "title": "Build a retriever",
        "level": "Core",
        "scenario": "Embed 20 short documents and write a function that returns the top-3 most relevant to a query.",
        "tasks": [
          "Review the Generative AI lessons relevant to this task and identify the required inputs and outputs.",
          "Embed 20 short documents and write a function that returns the top-3 most relevant to a query.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Generative AI concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Embed 20 short documents and write a function that returns the top-3 most relevant to a query.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use cosine similarity between the query embedding and document embeddings."
      },
      {
        "title": "Guardrail test",
        "level": "Challenge",
        "scenario": "Write three adversarial prompts trying to bypass a system prompt, then patch the guardrails.",
        "tasks": [
          "Review the Generative AI lessons relevant to this task and identify the required inputs and outputs.",
          "Write three adversarial prompts trying to bypass a system prompt, then patch the guardrails.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Generative AI concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Write three adversarial prompts trying to bypass a system prompt, then patch the guardrails.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Add explicit refusal instructions and input validation before calling the model."
      }
    ],
    "quiz": [
      {
        "q": "Which Generative AI concept best matches this task? Explain autoregressive next-token prediction and diffusion denoising at a conceptual level.",
        "options": [
          "How generative models work",
          "Tokens and context",
          "Temperature and sampling",
          "Modalities"
        ],
        "answer": 0,
        "explain": "How generative models work: Explain autoregressive next-token prediction and diffusion denoising at a conceptual level."
      },
      {
        "q": "Which Generative AI concept best matches this task? Adjust temperature, top-k and top-p sampling parameters and observe changes in output diversity.",
        "options": [
          "Modalities",
          "Temperature and sampling",
          "Limitations",
          "Instruction design"
        ],
        "answer": 1,
        "explain": "Temperature and sampling: Adjust temperature, top-k and top-p sampling parameters and observe changes in output diversity."
      },
      {
        "q": "Which Generative AI concept best matches this task? Write clear system and user prompts that specify role, format and constraints explicitly.",
        "options": [
          "Few-shot prompting",
          "Structured output",
          "Instruction design",
          "Evaluation"
        ],
        "answer": 2,
        "explain": "Instruction design: Write clear system and user prompts that specify role, format and constraints explicitly."
      },
      {
        "q": "Which Generative AI concept best matches this task? Force a model to return valid JSON using schema instructions and output parsing/validation.",
        "options": [
          "Evaluation",
          "Guardrails",
          "Embeddings",
          "Structured output"
        ],
        "answer": 3,
        "explain": "Structured output: Force a model to return valid JSON using schema instructions and output parsing/validation."
      },
      {
        "q": "Which Generative AI concept best matches this task? Generate vector embeddings for text chunks using an embeddings API and inspect cosine similarity.",
        "options": [
          "Embeddings",
          "Vector search",
          "RAG pipelines",
          "Chunking strategies"
        ],
        "answer": 0,
        "explain": "Embeddings: Generate vector embeddings for text chunks using an embeddings API and inspect cosine similarity."
      },
      {
        "q": "Which Generative AI concept best matches this task? Wire together retrieval and generation so the model answers questions using retrieved documents.",
        "options": [
          "Chunking strategies",
          "RAG pipelines",
          "Citations",
          "Tool calling"
        ],
        "answer": 1,
        "explain": "RAG pipelines: Wire together retrieval and generation so the model answers questions using retrieved documents."
      },
      {
        "q": "Which Generative AI concept best matches this task? Define a function schema and let the model call a real API, like a weather or search tool.",
        "options": [
          "Agents",
          "Streaming UX",
          "Tool calling",
          "Cost and latency"
        ],
        "answer": 2,
        "explain": "Tool calling: Define a function schema and let the model call a real API, like a weather or search tool."
      },
      {
        "q": "Which Generative AI concept best matches this task? Implement token-by-token streaming responses in a chat UI for perceived responsiveness.",
        "options": [
          "Cost and latency",
          "Shipping an AI feature",
          "How generative models work",
          "Streaming UX"
        ],
        "answer": 3,
        "explain": "Streaming UX: Implement token-by-token streaming responses in a chat UI for perceived responsiveness."
      }
    ]
  },
  "llms": {
    "labs": [
      {
        "title": "Tokenizer inspection",
        "level": "Starter",
        "scenario": "Tokenize the same sentence with two different tokenizers and compare token counts.",
        "tasks": [
          "Review the Large Language Models lessons relevant to this task and identify the required inputs and outputs.",
          "Tokenize the same sentence with two different tokenizers and compare token counts.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Large Language Models concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Tokenize the same sentence with two different tokenizers and compare token counts.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Try a GPT-style BPE tokenizer vs a SentencePiece tokenizer."
      },
      {
        "title": "LoRA fine-tune",
        "level": "Core",
        "scenario": "Fine-tune a small open model with LoRA on a custom instruction dataset.",
        "tasks": [
          "Review the Large Language Models lessons relevant to this task and identify the required inputs and outputs.",
          "Fine-tune a small open model with LoRA on a custom instruction dataset.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Large Language Models concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Fine-tune a small open model with LoRA on a custom instruction dataset.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use the peft library and target the attention projection layers."
      },
      {
        "title": "Build an eval set",
        "level": "Challenge",
        "scenario": "Write 10 prompt/expected-answer pairs and score two different models against them.",
        "tasks": [
          "Review the Large Language Models lessons relevant to this task and identify the required inputs and outputs.",
          "Write 10 prompt/expected-answer pairs and score two different models against them.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Large Language Models concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Write 10 prompt/expected-answer pairs and score two different models against them.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use exact match for factual questions and LLM-as-judge for open-ended ones."
      }
    ],
    "quiz": [
      {
        "q": "Which Large Language Models concept best matches this task? Review the encoder-decoder and decoder-only architectures that underpin GPT-style LLMs.",
        "options": [
          "Transformer recap",
          "Attention in depth",
          "Positional encoding",
          "Scaling laws"
        ],
        "answer": 0,
        "explain": "Transformer recap: Review the encoder-decoder and decoder-only architectures that underpin GPT-style LLMs."
      },
      {
        "q": "Which Large Language Models concept best matches this task? Compare sinusoidal, learned and rotary positional encodings (RoPE) and their trade-offs.",
        "options": [
          "Scaling laws",
          "Positional encoding",
          "Tokenizers",
          "Pretraining"
        ],
        "answer": 1,
        "explain": "Positional encoding: Compare sinusoidal, learned and rotary positional encodings (RoPE) and their trade-offs."
      },
      {
        "q": "Which Large Language Models concept best matches this task? Explain the causal language modeling objective and the data pipeline used to pretrain a base model.",
        "options": [
          "Instruction tuning",
          "RLHF and preference tuning",
          "Pretraining",
          "LoRA and PEFT"
        ],
        "answer": 2,
        "explain": "Pretraining: Explain the causal language modeling objective and the data pipeline used to pretrain a base model."
      },
      {
        "q": "Which Large Language Models concept best matches this task? Explain reward modeling and PPO/DPO for aligning models with human preferences.",
        "options": [
          "LoRA and PEFT",
          "Datasets",
          "Benchmarks",
          "RLHF and preference tuning"
        ],
        "answer": 3,
        "explain": "RLHF and preference tuning: Explain reward modeling and PPO/DPO for aligning models with human preferences."
      },
      {
        "q": "Which Large Language Models concept best matches this task? Run a model against MMLU, HellaSwag or GSM8K style benchmarks and interpret the scores.",
        "options": [
          "Benchmarks",
          "LLM-as-judge",
          "Hallucination testing",
          "Safety evaluation"
        ],
        "answer": 0,
        "explain": "Benchmarks: Run a model against MMLU, HellaSwag or GSM8K style benchmarks and interpret the scores."
      },
      {
        "q": "Which Large Language Models concept best matches this task? Design test prompts that reveal factual hallucinations and measure their frequency.",
        "options": [
          "Safety evaluation",
          "Hallucination testing",
          "Regression suites",
          "Quantization"
        ],
        "answer": 1,
        "explain": "Hallucination testing: Design test prompts that reveal factual hallucinations and measure their frequency."
      },
      {
        "q": "Which Large Language Models concept best matches this task? Apply INT8/INT4 quantization to a model and measure the accuracy vs memory trade-off.",
        "options": [
          "Batching and KV cache",
          "Latency tuning",
          "Quantization",
          "Observability"
        ],
        "answer": 2,
        "explain": "Quantization: Apply INT8/INT4 quantization to a model and measure the accuracy vs memory trade-off."
      },
      {
        "q": "Which Large Language Models concept best matches this task? Tune batch size, sequence length and hardware choices to reduce time-to-first-token.",
        "options": [
          "Observability",
          "Cost management",
          "Transformer recap",
          "Latency tuning"
        ],
        "answer": 3,
        "explain": "Latency tuning: Tune batch size, sequence length and hardware choices to reduce time-to-first-token."
      }
    ]
  },
  "cybersecurity": {
    "labs": [
      {
        "title": "CIA classification",
        "level": "Starter",
        "scenario": "Classify five real-world breach scenarios by which part of the CIA triad they violated.",
        "tasks": [
          "Review the Cybersecurity lessons relevant to this task and identify the required inputs and outputs.",
          "Classify five real-world breach scenarios by which part of the CIA triad they violated.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Cybersecurity concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Classify five real-world breach scenarios by which part of the CIA triad they violated.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "A DDoS attack primarily targets availability, not confidentiality."
      },
      {
        "title": "Phishing spotting",
        "level": "Core",
        "scenario": "Identify five red flags in a sample phishing email, such as urgency and mismatched sender domain.",
        "tasks": [
          "Review the Cybersecurity lessons relevant to this task and identify the required inputs and outputs.",
          "Identify five red flags in a sample phishing email, such as urgency and mismatched sender domain.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Cybersecurity concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Identify five red flags in a sample phishing email, such as urgency and mismatched sender domain.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Hover over links (don't click) to check the real destination domain."
      },
      {
        "title": "Risk matrix",
        "level": "Challenge",
        "scenario": "Build a 5x5 risk matrix and place three hypothetical risks by likelihood and impact.",
        "tasks": [
          "Review the Cybersecurity lessons relevant to this task and identify the required inputs and outputs.",
          "Build a 5x5 risk matrix and place three hypothetical risks by likelihood and impact.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Cybersecurity concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Build a 5x5 risk matrix and place three hypothetical risks by likelihood and impact.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Multiply likelihood score by impact score to rank priority."
      }
    ],
    "quiz": [
      {
        "q": "Which Cybersecurity concept best matches this task? Explain confidentiality, integrity and availability and classify real incidents against each pillar.",
        "options": [
          "CIA triad",
          "Threats vs vulnerabilities",
          "Attack surface",
          "Risk management"
        ],
        "answer": 0,
        "explain": "CIA triad: Explain confidentiality, integrity and availability and classify real incidents against each pillar."
      },
      {
        "q": "Which Cybersecurity concept best matches this task? Map the attack surface of a simple web app, listing every exposed entry point.",
        "options": [
          "Risk management",
          "Attack surface",
          "Security policies",
          "Authentication"
        ],
        "answer": 1,
        "explain": "Attack surface: Map the attack surface of a simple web app, listing every exposed entry point."
      },
      {
        "q": "Which Cybersecurity concept best matches this task? Compare password-based, token-based and biometric authentication mechanisms.",
        "options": [
          "Authorization",
          "MFA",
          "Authentication",
          "Password security"
        ],
        "answer": 2,
        "explain": "Authentication: Compare password-based, token-based and biometric authentication mechanisms."
      },
      {
        "q": "Which Cybersecurity concept best matches this task? Set up TOTP-based multi-factor authentication and explain why SMS MFA is weaker.",
        "options": [
          "Password security",
          "Zero trust",
          "Endpoint hardening",
          "MFA"
        ],
        "answer": 3,
        "explain": "MFA: Set up TOTP-based multi-factor authentication and explain why SMS MFA is weaker."
      },
      {
        "q": "Which Cybersecurity concept best matches this task? Disable unnecessary services and apply the principle of least privilege on a test machine.",
        "options": [
          "Endpoint hardening",
          "Patch management",
          "Network security",
          "Backups"
        ],
        "answer": 0,
        "explain": "Endpoint hardening: Disable unnecessary services and apply the principle of least privilege on a test machine."
      },
      {
        "q": "Which Cybersecurity concept best matches this task? Configure basic firewall rules to allow only required ports and protocols.",
        "options": [
          "Backups",
          "Network security",
          "Encryption basics",
          "Social engineering"
        ],
        "answer": 1,
        "explain": "Network security: Configure basic firewall rules to allow only required ports and protocols."
      },
      {
        "q": "Which Cybersecurity concept best matches this task? Analyze a real phishing email and identify the psychological manipulation techniques used.",
        "options": [
          "Security awareness",
          "Compliance overview",
          "Social engineering",
          "Incident basics"
        ],
        "answer": 2,
        "explain": "Social engineering: Analyze a real phishing email and identify the psychological manipulation techniques used."
      },
      {
        "q": "Which Cybersecurity concept best matches this task? Compare the scope and requirements of GDPR, HIPAA and PCI-DSS at a high level.",
        "options": [
          "Incident basics",
          "Career paths",
          "CIA triad",
          "Compliance overview"
        ],
        "answer": 3,
        "explain": "Compliance overview: Compare the scope and requirements of GDPR, HIPAA and PCI-DSS at a high level."
      }
    ]
  },
  "ethical-hacking": {
    "labs": [
      {
        "title": "Nmap scan analysis",
        "level": "Starter",
        "scenario": "Run an Nmap SYN scan with service detection against a lab VM and identify likely vulnerable services.",
        "tasks": [
          "Review the Ethical Hacking lessons relevant to this task and identify the required inputs and outputs.",
          "Run an Nmap SYN scan with service detection against a lab VM and identify likely vulnerable services.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Ethical Hacking concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Run an Nmap SYN scan with service detection against a lab VM and identify likely vulnerable services.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use nmap -sS -sV -p- against the target and cross-reference versions with CVE databases."
      },
      {
        "title": "SQL injection exploit",
        "level": "Core",
        "scenario": "Exploit a login form in DVWA using a classic SQL injection payload to bypass authentication.",
        "tasks": [
          "Review the Ethical Hacking lessons relevant to this task and identify the required inputs and outputs.",
          "Exploit a login form in DVWA using a classic SQL injection payload to bypass authentication.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Ethical Hacking concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Exploit a login form in DVWA using a classic SQL injection payload to bypass authentication.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Try a payload like ' OR '1'='1 in the username field."
      },
      {
        "title": "Privilege escalation hunt",
        "level": "Challenge",
        "scenario": "On a lab Linux VM, find a misconfigured SUID binary that can be used to escalate to root.",
        "tasks": [
          "Review the Ethical Hacking lessons relevant to this task and identify the required inputs and outputs.",
          "On a lab Linux VM, find a misconfigured SUID binary that can be used to escalate to root.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Ethical Hacking concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: On a lab Linux VM, find a misconfigured SUID binary that can be used to escalate to root.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Search with find / -perm -4000 -type f 2>/dev/null."
      }
    ],
    "quiz": [
      {
        "q": "Which Ethical Hacking concept best matches this task? Draft a scope document defining authorized targets, timing and out-of-bounds systems.",
        "options": [
          "Rules of engagement",
          "Legal and ethics",
          "Kill chain",
          "Lab setup"
        ],
        "answer": 0,
        "explain": "Rules of engagement: Draft a scope document defining authorized targets, timing and out-of-bounds systems."
      },
      {
        "q": "Which Ethical Hacking concept best matches this task? Map an attack to the Cyber Kill Chain stages from reconnaissance to actions on objectives.",
        "options": [
          "Lab setup",
          "Kill chain",
          "Reporting basics",
          "OSINT"
        ],
        "answer": 1,
        "explain": "Kill chain: Map an attack to the Cyber Kill Chain stages from reconnaissance to actions on objectives."
      },
      {
        "q": "Which Ethical Hacking concept best matches this task? Use tools like theHarvester and Shodan to gather public information about a target organization.",
        "options": [
          "Port scanning",
          "Service enumeration",
          "OSINT",
          "Web enumeration"
        ],
        "answer": 2,
        "explain": "OSINT: Use tools like theHarvester and Shodan to gather public information about a target organization."
      },
      {
        "q": "Which Ethical Hacking concept best matches this task? Fingerprint running services and versions to identify known vulnerabilities.",
        "options": [
          "Web enumeration",
          "Vulnerability scanning",
          "Common web exploits",
          "Service enumeration"
        ],
        "answer": 3,
        "explain": "Service enumeration: Fingerprint running services and versions to identify known vulnerabilities."
      },
      {
        "q": "Which Ethical Hacking concept best matches this task? Exploit SQL injection and XSS in a deliberately vulnerable app like DVWA.",
        "options": [
          "Common web exploits",
          "Password attacks",
          "Privilege escalation",
          "Pivoting"
        ],
        "answer": 0,
        "explain": "Common web exploits: Exploit SQL injection and XSS in a deliberately vulnerable app like DVWA."
      },
      {
        "q": "Which Ethical Hacking concept best matches this task? Identify misconfigurations (SUID binaries, weak permissions) to escalate from user to root/admin.",
        "options": [
          "Pivoting",
          "Privilege escalation",
          "Post-exploitation",
          "Evidence collection"
        ],
        "answer": 1,
        "explain": "Privilege escalation: Identify misconfigurations (SUID binaries, weak permissions) to escalate from user to root/admin."
      },
      {
        "q": "Which Ethical Hacking concept best matches this task? Capture screenshots, logs and command output as verifiable proof for each finding.",
        "options": [
          "Risk scoring",
          "Remediation advice",
          "Evidence collection",
          "Client communication"
        ],
        "answer": 2,
        "explain": "Evidence collection: Capture screenshots, logs and command output as verifiable proof for each finding."
      },
      {
        "q": "Which Ethical Hacking concept best matches this task? Write specific, actionable remediation steps for each vulnerability found.",
        "options": [
          "Client communication",
          "Capstone engagement",
          "Rules of engagement",
          "Remediation advice"
        ],
        "answer": 3,
        "explain": "Remediation advice: Write specific, actionable remediation steps for each vulnerability found."
      }
    ]
  },
  "web-security": {
    "labs": [
      {
        "title": "Fix a SQL injection",
        "level": "Starter",
        "scenario": "Given a raw string-concatenated SQL query, rewrite it using parameterized queries.",
        "tasks": [
          "Review the Web Security lessons relevant to this task and identify the required inputs and outputs.",
          "Given a raw string-concatenated SQL query, rewrite it using parameterized queries.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Web Security concepts your solution uses and why."
        ],
        "language": "javascript",
        "successCriteria": [
          "Your solution satisfies this brief: Given a raw string-concatenated SQL query, rewrite it using parameterized queries.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use placeholders (?) or named parameters instead of string interpolation."
      },
      {
        "title": "Reflected XSS patch",
        "level": "Core",
        "scenario": "Find a reflected XSS in a search page and fix it with proper output encoding.",
        "tasks": [
          "Review the Web Security lessons relevant to this task and identify the required inputs and outputs.",
          "Find a reflected XSS in a search page and fix it with proper output encoding.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Web Security concepts your solution uses and why."
        ],
        "language": "javascript",
        "successCriteria": [
          "Your solution satisfies this brief: Find a reflected XSS in a search page and fix it with proper output encoding.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Encode user input before inserting it into HTML, e.g. escape <, >, and &."
      },
      {
        "title": "CSRF token check",
        "level": "Challenge",
        "scenario": "Add a CSRF token to a form and verify the server rejects requests without a valid token.",
        "tasks": [
          "Review the Web Security lessons relevant to this task and identify the required inputs and outputs.",
          "Add a CSRF token to a form and verify the server rejects requests without a valid token.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Web Security concepts your solution uses and why."
        ],
        "language": "javascript",
        "successCriteria": [
          "Your solution satisfies this brief: Add a CSRF token to a form and verify the server rejects requests without a valid token.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Generate a per-session token and validate it server-side on state-changing requests."
      }
    ],
    "quiz": [
      {
        "q": "Which Web Security concept best matches this task? Trace a full HTTP request/response cycle and identify where trust boundaries exist.",
        "options": [
          "HTTP security model",
          "Same-origin policy",
          "Cookies and sessions",
          "Threat modeling a web app"
        ],
        "answer": 0,
        "explain": "HTTP security model: Trace a full HTTP request/response cycle and identify where trust boundaries exist."
      },
      {
        "q": "Which Web Security concept best matches this task? Configure Secure, HttpOnly and SameSite cookie attributes for session management.",
        "options": [
          "Threat modeling a web app",
          "Cookies and sessions",
          "Recon",
          "Injection"
        ],
        "answer": 1,
        "explain": "Cookies and sessions: Configure Secure, HttpOnly and SameSite cookie attributes for session management."
      },
      {
        "q": "Which Web Security concept best matches this task? Exploit and then fix a SQL injection vulnerability using parameterized queries.",
        "options": [
          "Broken access control",
          "XSS",
          "Injection",
          "SSRF"
        ],
        "answer": 2,
        "explain": "Injection: Exploit and then fix a SQL injection vulnerability using parameterized queries."
      },
      {
        "q": "Which Web Security concept best matches this task? Inject a reflected XSS payload into an unsanitized field and fix it with output encoding.",
        "options": [
          "SSRF",
          "Insecure design",
          "Input validation",
          "XSS"
        ],
        "answer": 3,
        "explain": "XSS: Inject a reflected XSS payload into an unsanitized field and fix it with output encoding."
      },
      {
        "q": "Which Web Security concept best matches this task? Implement allowlist-based input validation on both client and server for a form field.",
        "options": [
          "Input validation",
          "Output encoding",
          "CSP",
          "CSRF protection"
        ],
        "answer": 0,
        "explain": "Input validation: Implement allowlist-based input validation on both client and server for a form field."
      },
      {
        "q": "Which Web Security concept best matches this task? Write a Content-Security-Policy header that blocks inline scripts and restricts script sources.",
        "options": [
          "CSRF protection",
          "CSP",
          "Secure headers",
          "Dependency security"
        ],
        "answer": 1,
        "explain": "CSP: Write a Content-Security-Policy header that blocks inline scripts and restricts script sources."
      },
      {
        "q": "Which Web Security concept best matches this task? Run npm audit or a similar SCA tool to find and patch vulnerable dependencies.",
        "options": [
          "Secrets management",
          "Logging and monitoring",
          "Dependency security",
          "Pentest workflow"
        ],
        "answer": 2,
        "explain": "Dependency security: Run npm audit or a similar SCA tool to find and patch vulnerable dependencies."
      },
      {
        "q": "Which Web Security concept best matches this task? Add security-relevant logging (failed logins, access denials) without leaking sensitive data.",
        "options": [
          "Pentest workflow",
          "Secure SDLC",
          "HTTP security model",
          "Logging and monitoring"
        ],
        "answer": 3,
        "explain": "Logging and monitoring: Add security-relevant logging (failed logins, access denials) without leaking sensitive data."
      }
    ]
  },
  "cryptography": {
    "labs": [
      {
        "title": "One-time pad break",
        "level": "Starter",
        "scenario": "Encrypt two different messages with the same one-time pad key and show how XORing the ciphertexts leaks information.",
        "tasks": [
          "Review the Cryptography lessons relevant to this task and identify the required inputs and outputs.",
          "Encrypt two different messages with the same one-time pad key and show how XORing the ciphertexts leaks information.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Cryptography concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Encrypt two different messages with the same one-time pad key and show how XORing the ciphertexts leaks information.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "XOR the two ciphertexts together — the key cancels out."
      },
      {
        "title": "AES mode comparison",
        "level": "Core",
        "scenario": "Encrypt an image made of solid color blocks using AES-ECB and AES-CBC and compare the visual output.",
        "tasks": [
          "Review the Cryptography lessons relevant to this task and identify the required inputs and outputs.",
          "Encrypt an image made of solid color blocks using AES-ECB and AES-CBC and compare the visual output.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Cryptography concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Encrypt an image made of solid color blocks using AES-ECB and AES-CBC and compare the visual output.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "ECB mode will reveal the original image's block patterns; CBC will not."
      },
      {
        "title": "Verify a signature",
        "level": "Challenge",
        "scenario": "Sign a message with an RSA private key, then verify it with the public key and detect a tampered message.",
        "tasks": [
          "Review the Cryptography lessons relevant to this task and identify the required inputs and outputs.",
          "Sign a message with an RSA private key, then verify it with the public key and detect a tampered message.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Cryptography concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Sign a message with an RSA private key, then verify it with the public key and detect a tampered message.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Change one byte of the signed message and confirm verification fails."
      }
    ],
    "quiz": [
      {
        "q": "Which Cryptography concept best matches this task? Trace the evolution from Caesar ciphers to modern cryptography and define key terms like plaintext and ciphertext.",
        "options": [
          "History and terminology",
          "Randomness",
          "XOR and one-time pad",
          "Kerckhoffs's principle"
        ],
        "answer": 0,
        "explain": "History and terminology: Trace the evolution from Caesar ciphers to modern cryptography and define key terms like plaintext and ciphertext."
      },
      {
        "q": "Which Cryptography concept best matches this task? Implement a one-time pad and prove why key reuse breaks its perfect secrecy.",
        "options": [
          "Kerckhoffs's principle",
          "XOR and one-time pad",
          "Threat models",
          "Block ciphers"
        ],
        "answer": 1,
        "explain": "XOR and one-time pad: Implement a one-time pad and prove why key reuse breaks its perfect secrecy."
      },
      {
        "q": "Which Cryptography concept best matches this task? Explain how a block cipher like AES transforms fixed-size blocks using rounds of substitution and permutation.",
        "options": [
          "AES",
          "Modes of operation",
          "Block ciphers",
          "Stream ciphers"
        ],
        "answer": 2,
        "explain": "Block ciphers: Explain how a block cipher like AES transforms fixed-size blocks using rounds of substitution and permutation."
      },
      {
        "q": "Which Cryptography concept best matches this task? Compare ECB, CBC, CTR and GCM modes and explain why ECB leaks patterns.",
        "options": [
          "Stream ciphers",
          "Authenticated encryption",
          "RSA",
          "Modes of operation"
        ],
        "answer": 3,
        "explain": "Modes of operation: Compare ECB, CBC, CTR and GCM modes and explain why ECB leaks patterns."
      },
      {
        "q": "Which Cryptography concept best matches this task? Generate an RSA key pair and encrypt/decrypt a short message, explaining the role of the modulus.",
        "options": [
          "RSA",
          "Diffie-Hellman",
          "Elliptic curves",
          "Digital signatures"
        ],
        "answer": 0,
        "explain": "RSA: Generate an RSA key pair and encrypt/decrypt a short message, explaining the role of the modulus."
      },
      {
        "q": "Which Cryptography concept best matches this task? Explain why ECC achieves RSA-equivalent security with much smaller key sizes.",
        "options": [
          "Digital signatures",
          "Elliptic curves",
          "PKI and certificates",
          "Hashing and HMAC"
        ],
        "answer": 1,
        "explain": "Elliptic curves: Explain why ECC achieves RSA-equivalent security with much smaller key sizes."
      },
      {
        "q": "Which Cryptography concept best matches this task? Compute SHA-256 hashes and HMAC tags and explain the difference between them.",
        "options": [
          "Password hashing",
          "TLS in depth",
          "Hashing and HMAC",
          "Key management"
        ],
        "answer": 2,
        "explain": "Hashing and HMAC: Compute SHA-256 hashes and HMAC tags and explain the difference between them."
      },
      {
        "q": "Which Cryptography concept best matches this task? Walk through a TLS 1.3 handshake, from ClientHello to derived session keys.",
        "options": [
          "Key management",
          "Common pitfalls",
          "History and terminology",
          "TLS in depth"
        ],
        "answer": 3,
        "explain": "TLS in depth: Walk through a TLS 1.3 handshake, from ClientHello to derived session keys."
      }
    ]
  },
  "soc": {
    "labs": [
      {
        "title": "SIEM query practice",
        "level": "Starter",
        "scenario": "Write a query to find all failed login attempts followed by a success from the same source IP within 10 minutes.",
        "tasks": [
          "Review the SOC Analyst lessons relevant to this task and identify the required inputs and outputs.",
          "Write a query to find all failed login attempts followed by a success from the same source IP within 10 minutes.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which SOC Analyst concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Write a query to find all failed login attempts followed by a success from the same source IP within 10 minutes.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use a sequence/correlation search grouping by source IP and time window."
      },
      {
        "title": "ATT&CK mapping",
        "level": "Core",
        "scenario": "Map a phishing email with a malicious macro to its MITRE ATT&CK technique IDs.",
        "tasks": [
          "Review the SOC Analyst lessons relevant to this task and identify the required inputs and outputs.",
          "Map a phishing email with a malicious macro to its MITRE ATT&CK technique IDs.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which SOC Analyst concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Map a phishing email with a malicious macro to its MITRE ATT&CK technique IDs.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Look at Initial Access and Execution tactics for spearphishing and macro techniques."
      },
      {
        "title": "Log timeline",
        "level": "Challenge",
        "scenario": "Given a set of firewall, DNS and endpoint logs for one incident, build a chronological timeline.",
        "tasks": [
          "Review the SOC Analyst lessons relevant to this task and identify the required inputs and outputs.",
          "Given a set of firewall, DNS and endpoint logs for one incident, build a chronological timeline.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which SOC Analyst concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Given a set of firewall, DNS and endpoint logs for one incident, build a chronological timeline.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Normalize all timestamps to UTC before ordering events."
      }
    ],
    "quiz": [
      {
        "q": "Which SOC Analyst concept best matches this task? Map the tier-1/tier-2/tier-3 analyst structure and what escalates between them.",
        "options": [
          "SOC roles and tiers",
          "Alert lifecycle",
          "Log sources",
          "Ticketing"
        ],
        "answer": 0,
        "explain": "SOC roles and tiers: Map the tier-1/tier-2/tier-3 analyst structure and what escalates between them."
      },
      {
        "q": "Which SOC Analyst concept best matches this task? Identify key log sources (firewall, endpoint, DNS, authentication) and what each reveals.",
        "options": [
          "Ticketing",
          "Log sources",
          "Metrics",
          "SIEM basics"
        ],
        "answer": 1,
        "explain": "Log sources: Identify key log sources (firewall, endpoint, DNS, authentication) and what each reveals."
      },
      {
        "q": "Which SOC Analyst concept best matches this task? Write a basic query in a SIEM (e.g. Splunk SPL or Elastic KQL) to find failed login attempts.",
        "options": [
          "Writing detection rules",
          "MITRE ATT&CK",
          "SIEM basics",
          "Threat intelligence"
        ],
        "answer": 2,
        "explain": "SIEM basics: Write a basic query in a SIEM (e.g. Splunk SPL or Elastic KQL) to find failed login attempts."
      },
      {
        "q": "Which SOC Analyst concept best matches this task? Map an observed attack technique to a specific MITRE ATT&CK tactic and technique ID.",
        "options": [
          "Threat intelligence",
          "False positives",
          "Windows event logs",
          "MITRE ATT&CK"
        ],
        "answer": 3,
        "explain": "MITRE ATT&CK: Map an observed attack technique to a specific MITRE ATT&CK tactic and technique ID."
      },
      {
        "q": "Which SOC Analyst concept best matches this task? Analyze Windows Security event logs (4624/4625) to investigate a suspicious login.",
        "options": [
          "Windows event logs",
          "Network logs",
          "Endpoint telemetry",
          "Malware triage"
        ],
        "answer": 0,
        "explain": "Windows event logs: Analyze Windows Security event logs (4624/4625) to investigate a suspicious login."
      },
      {
        "q": "Which SOC Analyst concept best matches this task? Use EDR telemetry (process trees, parent-child relationships) to investigate a suspicious process.",
        "options": [
          "Malware triage",
          "Endpoint telemetry",
          "Timeline building",
          "Containment"
        ],
        "answer": 1,
        "explain": "Endpoint telemetry: Use EDR telemetry (process trees, parent-child relationships) to investigate a suspicious process."
      },
      {
        "q": "Which SOC Analyst concept best matches this task? Decide and justify containment actions (isolate host, disable account) for an active incident.",
        "options": [
          "Eradication and recovery",
          "Reporting",
          "Containment",
          "Tabletop exercises"
        ],
        "answer": 2,
        "explain": "Containment: Decide and justify containment actions (isolate host, disable account) for an active incident."
      },
      {
        "q": "Which SOC Analyst concept best matches this task? Write an incident summary report covering root cause, impact and remediation.",
        "options": [
          "Tabletop exercises",
          "Continuous improvement",
          "SOC roles and tiers",
          "Reporting"
        ],
        "answer": 3,
        "explain": "Reporting: Write an incident summary report covering root cause, impact and remediation."
      }
    ]
  },
  "defensive-security": {
    "labs": [
      {
        "title": "CIS Benchmark hardening",
        "level": "Starter",
        "scenario": "Apply five CIS Benchmark controls to a test Linux server and verify each with a config check.",
        "tasks": [
          "Review the Defensive Security lessons relevant to this task and identify the required inputs and outputs.",
          "Apply five CIS Benchmark controls to a test Linux server and verify each with a config check.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Defensive Security concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Apply five CIS Benchmark controls to a test Linux server and verify each with a config check.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use a tool like OpenSCAP or manual checks against the CIS benchmark document."
      },
      {
        "title": "Least privilege audit",
        "level": "Core",
        "scenario": "Review a list of user accounts and their permissions and flag three that violate least privilege.",
        "tasks": [
          "Review the Defensive Security lessons relevant to this task and identify the required inputs and outputs.",
          "Review a list of user accounts and their permissions and flag three that violate least privilege.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Defensive Security concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Review a list of user accounts and their permissions and flag three that violate least privilege.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Look for admin rights granted to accounts that only need read access."
      },
      {
        "title": "Honeytoken setup",
        "level": "Challenge",
        "scenario": "Create a fake credential (honeytoken) in a config file and set up alerting if it's ever used.",
        "tasks": [
          "Review the Defensive Security lessons relevant to this task and identify the required inputs and outputs.",
          "Create a fake credential (honeytoken) in a config file and set up alerting if it's ever used.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Defensive Security concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Create a fake credential (honeytoken) in a config file and set up alerting if it's ever used.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Log any authentication attempt using the honeytoken's exact username/password."
      }
    ],
    "quiz": [
      {
        "q": "Which Defensive Security concept best matches this task? Design layered controls so that a single failure doesn't lead to full compromise.",
        "options": [
          "Defense in depth",
          "Asset inventory",
          "Baselines",
          "Least privilege"
        ],
        "answer": 0,
        "explain": "Defense in depth: Design layered controls so that a single failure doesn't lead to full compromise."
      },
      {
        "q": "Which Defensive Security concept best matches this task? Establish a configuration baseline for a system and detect drift from it over time.",
        "options": [
          "Least privilege",
          "Baselines",
          "Segmentation",
          "OS hardening"
        ],
        "answer": 1,
        "explain": "Baselines: Establish a configuration baseline for a system and detect drift from it over time."
      },
      {
        "q": "Which Defensive Security concept best matches this task? Apply a CIS Benchmark to harden a Linux or Windows server configuration.",
        "options": [
          "Application hardening",
          "Cloud hardening",
          "OS hardening",
          "Patch strategy"
        ],
        "answer": 2,
        "explain": "OS hardening: Apply a CIS Benchmark to harden a Linux or Windows server configuration."
      },
      {
        "q": "Which Defensive Security concept best matches this task? Review IAM policies and storage bucket permissions for a cloud account against least privilege.",
        "options": [
          "Patch strategy",
          "Configuration management",
          "Telemetry design",
          "Cloud hardening"
        ],
        "answer": 3,
        "explain": "Cloud hardening: Review IAM policies and storage bucket permissions for a cloud account against least privilege."
      },
      {
        "q": "Which Defensive Security concept best matches this task? Decide what logs and telemetry are needed to detect a specific attack technique.",
        "options": [
          "Telemetry design",
          "Detection rules",
          "Tuning",
          "Deception"
        ],
        "answer": 0,
        "explain": "Telemetry design: Decide what logs and telemetry are needed to detect a specific attack technique."
      },
      {
        "q": "Which Defensive Security concept best matches this task? Reduce alert fatigue by tuning thresholds and adding context to detection rules.",
        "options": [
          "Deception",
          "Tuning",
          "Purple teaming",
          "Backups and recovery"
        ],
        "answer": 1,
        "explain": "Tuning: Reduce alert fatigue by tuning thresholds and adding context to detection rules."
      },
      {
        "q": "Which Defensive Security concept best matches this task? Design a backup strategy with defined RPO/RTO and test a full recovery.",
        "options": [
          "Business continuity",
          "Disaster recovery drills",
          "Backups and recovery",
          "Ransomware readiness"
        ],
        "answer": 2,
        "explain": "Backups and recovery: Design a backup strategy with defined RPO/RTO and test a full recovery."
      },
      {
        "q": "Which Defensive Security concept best matches this task? Run a tabletop disaster recovery drill and document gaps found.",
        "options": [
          "Ransomware readiness",
          "Program maturity",
          "Defense in depth",
          "Disaster recovery drills"
        ],
        "answer": 3,
        "explain": "Disaster recovery drills: Run a tabletop disaster recovery drill and document gaps found."
      }
    ]
  },
  "algorithms": {
    "labs": [
      {
        "title": "Big-O classification",
        "level": "Starter",
        "scenario": "Given five code snippets, determine the Big-O time complexity of each.",
        "tasks": [
          "Review the Algorithms lessons relevant to this task and identify the required inputs and outputs.",
          "Given five code snippets, determine the Big-O time complexity of each.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Algorithms concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Given five code snippets, determine the Big-O time complexity of each.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Count nested loops and how the iteration count depends on input size n."
      },
      {
        "title": "Two pointer sum",
        "level": "Core",
        "scenario": "Given a sorted array, find two numbers that sum to a target using O(n) time and O(1) space.",
        "tasks": [
          "Review the Algorithms lessons relevant to this task and identify the required inputs and outputs.",
          "Given a sorted array, find two numbers that sum to a target using O(n) time and O(1) space.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Algorithms concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Given a sorted array, find two numbers that sum to a target using O(n) time and O(1) space.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Move the left pointer up if the sum is too small, right pointer down if too big."
      },
      {
        "title": "DP knapsack",
        "level": "Challenge",
        "scenario": "Solve the 0/1 knapsack problem using dynamic programming and report the max value.",
        "tasks": [
          "Review the Algorithms lessons relevant to this task and identify the required inputs and outputs.",
          "Solve the 0/1 knapsack problem using dynamic programming and report the max value.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Algorithms concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Solve the 0/1 knapsack problem using dynamic programming and report the max value.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Build a table where dp[i][w] represents the best value using the first i items and capacity w."
      }
    ],
    "quiz": [
      {
        "q": "Which Algorithms concept best matches this task? Analyze the growth rate of code snippets and classify them as O(1), O(log n), O(n), O(n log n) or O(n^2).",
        "options": [
          "Big-O notation",
          "Time vs space",
          "Best/average/worst case",
          "Amortized analysis"
        ],
        "answer": 0,
        "explain": "Big-O notation: Analyze the growth rate of code snippets and classify them as O(1), O(log n), O(n), O(n log n) or O(n^2)."
      },
      {
        "q": "Which Algorithms concept best matches this task? Analyze quicksort's best, average and worst-case complexity and when each occurs.",
        "options": [
          "Amortized analysis",
          "Best/average/worst case",
          "Benchmarking",
          "Searching"
        ],
        "answer": 1,
        "explain": "Best/average/worst case: Analyze quicksort's best, average and worst-case complexity and when each occurs."
      },
      {
        "q": "Which Algorithms concept best matches this task? Implement linear search and binary search and compare their complexity on sorted data.",
        "options": [
          "Sorting",
          "Two pointers",
          "Searching",
          "Sliding window"
        ],
        "answer": 2,
        "explain": "Searching: Implement linear search and binary search and compare their complexity on sorted data."
      },
      {
        "q": "Which Algorithms concept best matches this task? Solve a pair-sum problem on a sorted array using two pointers in O(n) instead of O(n^2).",
        "options": [
          "Sliding window",
          "Recursion",
          "Divide and conquer",
          "Two pointers"
        ],
        "answer": 3,
        "explain": "Two pointers: Solve a pair-sum problem on a sorted array using two pointers in O(n) instead of O(n^2)."
      },
      {
        "q": "Which Algorithms concept best matches this task? Implement merge sort as a divide-and-conquer algorithm and identify the recurrence relation.",
        "options": [
          "Divide and conquer",
          "Greedy algorithms",
          "Dynamic programming",
          "Backtracking"
        ],
        "answer": 0,
        "explain": "Divide and conquer: Implement merge sort as a divide-and-conquer algorithm and identify the recurrence relation."
      },
      {
        "q": "Which Algorithms concept best matches this task? Solve the knapsack problem with memoization and then convert it to a bottom-up tabulation solution.",
        "options": [
          "Backtracking",
          "Dynamic programming",
          "Graph algorithms",
          "Pattern recognition"
        ],
        "answer": 1,
        "explain": "Dynamic programming: Solve the knapsack problem with memoization and then convert it to a bottom-up tabulation solution."
      },
      {
        "q": "Which Algorithms concept best matches this task? Given a new problem, identify which algorithmic pattern (two pointers, DP, etc.) applies.",
        "options": [
          "Edge cases",
          "Optimizing solutions",
          "Pattern recognition",
          "Explaining your approach"
        ],
        "answer": 2,
        "explain": "Pattern recognition: Given a new problem, identify which algorithmic pattern (two pointers, DP, etc.) applies."
      },
      {
        "q": "Which Algorithms concept best matches this task? Take a brute-force O(n^2) solution and optimize it to O(n log n) or O(n) with a better data structure.",
        "options": [
          "Explaining your approach",
          "Mock problems",
          "Big-O notation",
          "Optimizing solutions"
        ],
        "answer": 3,
        "explain": "Optimizing solutions: Take a brute-force O(n^2) solution and optimize it to O(n log n) or O(n) with a better data structure."
      }
    ]
  },
  "data-structures": {
    "labs": [
      {
        "title": "Balanced parentheses",
        "level": "Starter",
        "scenario": "Use a stack to determine whether a string of brackets is balanced.",
        "tasks": [
          "Review the Data Structures lessons relevant to this task and identify the required inputs and outputs.",
          "Use a stack to determine whether a string of brackets is balanced.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Data Structures concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Use a stack to determine whether a string of brackets is balanced.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Push opening brackets; on a closing bracket, pop and check it matches."
      },
      {
        "title": "LRU cache",
        "level": "Core",
        "scenario": "Implement an LRU cache with get and put operations both in O(1) time.",
        "tasks": [
          "Review the Data Structures lessons relevant to this task and identify the required inputs and outputs.",
          "Implement an LRU cache with get and put operations both in O(1) time.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Data Structures concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Implement an LRU cache with get and put operations both in O(1) time.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Combine a hash map for O(1) lookup with a doubly linked list for O(1) reordering."
      },
      {
        "title": "BST validation",
        "level": "Challenge",
        "scenario": "Write a function that checks whether a given binary tree satisfies the BST property.",
        "tasks": [
          "Review the Data Structures lessons relevant to this task and identify the required inputs and outputs.",
          "Write a function that checks whether a given binary tree satisfies the BST property.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Data Structures concepts your solution uses and why."
        ],
        "language": "python",
        "successCriteria": [
          "Your solution satisfies this brief: Write a function that checks whether a given binary tree satisfies the BST property.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Pass down a valid (min, max) range as you recurse into each subtree."
      }
    ],
    "quiz": [
      {
        "q": "Which Data Structures concept best matches this task? Implement basic array operations and analyze the cost of insertion/deletion at different positions.",
        "options": [
          "Arrays",
          "Linked lists",
          "Stacks",
          "Queues"
        ],
        "answer": 0,
        "explain": "Arrays: Implement basic array operations and analyze the cost of insertion/deletion at different positions."
      },
      {
        "q": "Which Data Structures concept best matches this task? Implement a stack with push/pop and use it to check balanced parentheses.",
        "options": [
          "Queues",
          "Stacks",
          "Deques",
          "Hash functions"
        ],
        "answer": 1,
        "explain": "Stacks: Implement a stack with push/pop and use it to check balanced parentheses."
      },
      {
        "q": "Which Data Structures concept best matches this task? Implement a simple hash function and observe how bucket size affects collision rate.",
        "options": [
          "Hash maps",
          "Collision handling",
          "Hash functions",
          "Sets"
        ],
        "answer": 2,
        "explain": "Hash functions: Implement a simple hash function and observe how bucket size affects collision rate."
      },
      {
        "q": "Which Data Structures concept best matches this task? Compare separate chaining vs open addressing (linear probing) for handling hash collisions.",
        "options": [
          "Sets",
          "Caches",
          "Binary trees",
          "Collision handling"
        ],
        "answer": 3,
        "explain": "Collision handling: Compare separate chaining vs open addressing (linear probing) for handling hash collisions."
      },
      {
        "q": "Which Data Structures concept best matches this task? Implement a binary tree with insert and traversal methods.",
        "options": [
          "Binary trees",
          "Traversals",
          "BSTs",
          "Heaps"
        ],
        "answer": 0,
        "explain": "Binary trees: Implement a binary tree with insert and traversal methods."
      },
      {
        "q": "Which Data Structures concept best matches this task? Implement a binary search tree with insert, search and delete, maintaining the BST invariant.",
        "options": [
          "Heaps",
          "BSTs",
          "Tries",
          "Representations"
        ],
        "answer": 1,
        "explain": "BSTs: Implement a binary search tree with insert, search and delete, maintaining the BST invariant."
      },
      {
        "q": "Which Data Structures concept best matches this task? Represent a graph using an adjacency list and an adjacency matrix and compare trade-offs.",
        "options": [
          "BFS and DFS",
          "Shortest paths",
          "Representations",
          "Union-Find"
        ],
        "answer": 2,
        "explain": "Representations: Represent a graph using an adjacency list and an adjacency matrix and compare trade-offs."
      },
      {
        "q": "Which Data Structures concept best matches this task? Implement BFS-based shortest path for unweighted graphs and compare to Dijkstra for weighted ones.",
        "options": [
          "Union-Find",
          "Topological sort",
          "Arrays",
          "Shortest paths"
        ],
        "answer": 3,
        "explain": "Shortest paths: Implement BFS-based shortest path for unweighted graphs and compare to Dijkstra for weighted ones."
      }
    ]
  },
  "system-design": {
    "labs": [
      {
        "title": "Estimate capacity",
        "level": "Starter",
        "scenario": "Given 10 million daily active users and 5 requests/user/day, estimate the required requests-per-second capacity.",
        "tasks": [
          "Review the System Design lessons relevant to this task and identify the required inputs and outputs.",
          "Given 10 million daily active users and 5 requests/user/day, estimate the required requests-per-second capacity.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which System Design concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Given 10 million daily active users and 5 requests/user/day, estimate the required requests-per-second capacity.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Divide total daily requests by 86,400 seconds, then add a peak-traffic multiplier."
      },
      {
        "title": "Cache invalidation",
        "level": "Core",
        "scenario": "Design a cache-aside strategy for a product page and describe how you'd invalidate it on price updates.",
        "tasks": [
          "Review the System Design lessons relevant to this task and identify the required inputs and outputs.",
          "Design a cache-aside strategy for a product page and describe how you'd invalidate it on price updates.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which System Design concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Design a cache-aside strategy for a product page and describe how you'd invalidate it on price updates.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Invalidate or update the cache entry synchronously when the underlying data changes."
      },
      {
        "title": "Sharding strategy",
        "level": "Challenge",
        "scenario": "Design a hash-based sharding scheme for a table of 500 million users across 8 database shards.",
        "tasks": [
          "Review the System Design lessons relevant to this task and identify the required inputs and outputs.",
          "Design a hash-based sharding scheme for a table of 500 million users across 8 database shards.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which System Design concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Design a hash-based sharding scheme for a table of 500 million users across 8 database shards.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use a consistent hash of the user ID to determine the shard, to minimize reshuffling when scaling."
      }
    ],
    "quiz": [
      {
        "q": "Which System Design concept best matches this task? Diagram how a client request flows through DNS, load balancer, app servers and database.",
        "options": [
          "Client-server model",
          "Load balancers",
          "Caching",
          "CDNs"
        ],
        "answer": 0,
        "explain": "Client-server model: Diagram how a client request flows through DNS, load balancer, app servers and database."
      },
      {
        "q": "Which System Design concept best matches this task? Design a caching layer with Redis, choosing between cache-aside, write-through and write-behind strategies.",
        "options": [
          "CDNs",
          "Caching",
          "Queues",
          "SQL vs NoSQL"
        ],
        "answer": 1,
        "explain": "Caching: Design a caching layer with Redis, choosing between cache-aside, write-through and write-behind strategies."
      },
      {
        "q": "Which System Design concept best matches this task? Compare relational and NoSQL databases and choose the right one for a given access pattern.",
        "options": [
          "Replication",
          "Sharding",
          "SQL vs NoSQL",
          "Consistency models"
        ],
        "answer": 2,
        "explain": "SQL vs NoSQL: Compare relational and NoSQL databases and choose the right one for a given access pattern."
      },
      {
        "q": "Which System Design concept best matches this task? Design a sharding strategy (range-based or hash-based) for a large user table.",
        "options": [
          "Consistency models",
          "CAP theorem",
          "Rate limiting",
          "Sharding"
        ],
        "answer": 3,
        "explain": "Sharding: Design a sharding strategy (range-based or hash-based) for a large user table."
      },
      {
        "q": "Which System Design concept best matches this task? Design a rate limiter using the token bucket or sliding window algorithm.",
        "options": [
          "Rate limiting",
          "Idempotency",
          "Retries and backoff",
          "Circuit breakers"
        ],
        "answer": 0,
        "explain": "Rate limiting: Design a rate limiter using the token bucket or sliding window algorithm."
      },
      {
        "q": "Which System Design concept best matches this task? Implement exponential backoff with jitter for retrying failed downstream calls.",
        "options": [
          "Circuit breakers",
          "Retries and backoff",
          "Observability",
          "URL shortener"
        ],
        "answer": 1,
        "explain": "Retries and backoff: Implement exponential backoff with jitter for retrying failed downstream calls."
      },
      {
        "q": "Which System Design concept best matches this task? Design a URL shortener covering ID generation, storage, redirection and analytics.",
        "options": [
          "News feed",
          "Chat system",
          "URL shortener",
          "Video streaming"
        ],
        "answer": 2,
        "explain": "URL shortener: Design a URL shortener covering ID generation, storage, redirection and analytics."
      },
      {
        "q": "Which System Design concept best matches this task? Design a real-time chat system covering message delivery, presence and storage.",
        "options": [
          "Video streaming",
          "Interview framework",
          "Client-server model",
          "Chat system"
        ],
        "answer": 3,
        "explain": "Chat system: Design a real-time chat system covering message delivery, presence and storage."
      }
    ]
  },
  "software-engineering": {
    "labs": [
      {
        "title": "Refactor for readability",
        "level": "Starter",
        "scenario": "Take a 40-line function with unclear names and nested conditionals and refactor it into smaller named functions.",
        "tasks": [
          "Review the Software Engineering lessons relevant to this task and identify the required inputs and outputs.",
          "Take a 40-line function with unclear names and nested conditionals and refactor it into smaller named functions.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Software Engineering concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Take a 40-line function with unclear names and nested conditionals and refactor it into smaller named functions.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Extract each logical block into its own well-named function before touching logic."
      },
      {
        "title": "Write tests first",
        "level": "Core",
        "scenario": "Using TDD, write a failing test for a 'is palindrome' function, then implement it to pass.",
        "tasks": [
          "Review the Software Engineering lessons relevant to this task and identify the required inputs and outputs.",
          "Using TDD, write a failing test for a 'is palindrome' function, then implement it to pass.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Software Engineering concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Using TDD, write a failing test for a 'is palindrome' function, then implement it to pass.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Write the test asserting expected behavior before any implementation exists."
      },
      {
        "title": "Design a REST endpoint",
        "level": "Challenge",
        "scenario": "Design the request/response shape and status codes for a 'create order' API endpoint.",
        "tasks": [
          "Review the Software Engineering lessons relevant to this task and identify the required inputs and outputs.",
          "Design the request/response shape and status codes for a 'create order' API endpoint.",
          "Build the smallest working version, then handle one edge case.",
          "Test a normal case and an edge case; record the observed results.",
          "Explain which Software Engineering concepts your solution uses and why."
        ],
        "language": "text",
        "successCriteria": [
          "Your solution satisfies this brief: Design the request/response shape and status codes for a 'create order' API endpoint.",
          "You can demonstrate one normal case and one edge case.",
          "You can explain the design without relying on a copied solution."
        ],
        "hint": "Use POST /orders, return 201 with the created resource and a Location header."
      }
    ],
    "quiz": [
      {
        "q": "Which Software Engineering concept best matches this task? Rewrite a messy function applying single-responsibility and meaningful naming.",
        "options": [
          "Clean code principles",
          "Naming and structure",
          "Refactoring",
          "Code smells"
        ],
        "answer": 0,
        "explain": "Clean code principles: Rewrite a messy function applying single-responsibility and meaningful naming."
      },
      {
        "q": "Which Software Engineering concept best matches this task? Apply the extract-method refactoring to break a long function into smaller, testable pieces.",
        "options": [
          "Code smells",
          "Refactoring",
          "Documentation",
          "Unit tests"
        ],
        "answer": 1,
        "explain": "Refactoring: Apply the extract-method refactoring to break a long function into smaller, testable pieces."
      },
      {
        "q": "Which Software Engineering concept best matches this task? Write unit tests with clear arrange-act-assert structure for a pure function.",
        "options": [
          "Integration tests",
          "Test doubles",
          "Unit tests",
          "TDD"
        ],
        "answer": 2,
        "explain": "Unit tests: Write unit tests with clear arrange-act-assert structure for a pure function."
      },
      {
        "q": "Which Software Engineering concept best matches this task? Use mocks and stubs to isolate a unit under test from its external dependencies.",
        "options": [
          "TDD",
          "Coverage that matters",
          "SOLID principles",
          "Test doubles"
        ],
        "answer": 3,
        "explain": "Test doubles: Use mocks and stubs to isolate a unit under test from its external dependencies."
      },
      {
        "q": "Which Software Engineering concept best matches this task? Apply the single-responsibility and dependency-inversion principles to refactor a tightly coupled class.",
        "options": [
          "SOLID principles",
          "Design patterns",
          "Layered architecture",
          "API design"
        ],
        "answer": 0,
        "explain": "SOLID principles: Apply the single-responsibility and dependency-inversion principles to refactor a tightly coupled class."
      },
      {
        "q": "Which Software Engineering concept best matches this task? Split an application into presentation, business logic and data access layers.",
        "options": [
          "API design",
          "Layered architecture",
          "Technical debt",
          "Agile and scrum"
        ],
        "answer": 1,
        "explain": "Layered architecture: Split an application into presentation, business logic and data access layers."
      },
      {
        "q": "Which Software Engineering concept best matches this task? Run a sprint planning session, writing user stories with acceptance criteria.",
        "options": [
          "Code review",
          "Estimation",
          "Agile and scrum",
          "Incident culture"
        ],
        "answer": 2,
        "explain": "Agile and scrum: Run a sprint planning session, writing user stories with acceptance criteria."
      },
      {
        "q": "Which Software Engineering concept best matches this task? Practice relative estimation with story points on a set of sample tickets.",
        "options": [
          "Incident culture",
          "Career growth",
          "Clean code principles",
          "Estimation"
        ],
        "answer": 3,
        "explain": "Estimation: Practice relative estimation with story points on a set of sample tickets."
      }
    ]
  }
};

export default set5;
