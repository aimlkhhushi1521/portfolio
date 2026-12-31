export type SqlRiskLevel = 'safe' | 'suspicious' | 'high'

export type SqlAnalysisResult = {
  classification: 'SAFE' | 'SUSPICIOUS' | 'HIGH RISK'
  riskLevel: SqlRiskLevel
  riskCategory: string
  explanation: string
  detectionMethod: string
  mode: 'demo' | 'api'
  matchedPatterns: string[]
}

export const SAFE_SQL_SAMPLES = [
  `SELECT id, name, email\nFROM users\nWHERE id = ? AND active = 1\nLIMIT 1;`,
  `SELECT p.title, p.price\nFROM products p\nWHERE p.category = :category\nORDER BY p.created_at DESC;`,
] as const

export const SUSPICIOUS_SQL_SAMPLES = [
  `SELECT * FROM users\nWHERE username = 'admin' OR '1'='1' --\nAND password = '';`,
  `SELECT id, name FROM products\nWHERE id = 10 UNION SELECT username, password FROM admin_users;`,
  `SELECT * FROM orders\nWHERE order_id = 42; DROP TABLE orders; --`,
] as const

type DemoRule = {
  pattern: RegExp
  label: string
  riskCategory: string
  riskLevel: 'suspicious' | 'high'
  explanation: string
}

const DEMO_RULES: DemoRule[] = [
  {
    pattern: /;\s*(drop|delete|truncate|alter|exec|execute)\b/i,
    label: 'Stacked DDL/DML',
    riskCategory: 'Stacked Query Injection',
    riskLevel: 'high',
    explanation:
      'A semicolon terminates the intended statement and chains a destructive command (such as DROP/DELETE/ALTER). If executed unsafely, this can modify or destroy database tables.',
  },
  {
    pattern: /\bunion\s+(all\s+)?select\b/i,
    label: 'UNION SELECT',
    riskCategory: 'UNION-Based Extraction',
    riskLevel: 'high',
    explanation:
      'UNION SELECT attempts to append results from an unrelated table (such as credentials or admin records) to the original query output.',
  },
  {
    pattern: /('\s*or\s*'?\d+'?\s*=\s*'?\d+'?|\bor\s+1\s*=\s*1\b|\bor\s+true\b)/i,
    label: 'Tautology (OR 1=1)',
    riskCategory: 'Authentication Bypass / Tautology',
    riskLevel: 'high',
    explanation:
      'A boolean tautology always evaluates to true, allowing an attacker to bypass WHERE filters or login checks and expose unauthorized rows.',
  },
  {
    pattern: /(--|\/\*|\*\/|#)/,
    label: 'SQL Comment Sequence',
    riskCategory: 'Comment Truncation',
    riskLevel: 'suspicious',
    explanation:
      'Inline comment tokens (--, /* */, #) can truncate the remainder of a dynamically built query, often used to skip password or authorization clauses.',
  },
  {
    pattern: /\b(sleep|benchmark|waitfor\s+delay)\s*\(/i,
    label: 'Time-Delay Function',
    riskCategory: 'Blind Time-Based Injection',
    riskLevel: 'suspicious',
    explanation:
      'Time-delay functions are commonly used in blind SQL injection attacks to infer database data by measuring response latency.',
  },
  {
    pattern: /\binformation_schema\b/i,
    label: 'information_schema',
    riskCategory: 'Schema Reconnaissance',
    riskLevel: 'suspicious',
    explanation:
      'Querying information_schema from user input suggests an attempt to enumerate database table and column names.',
  },
]

const DEMO_METHOD =
  'Demonstration mode — client-side rule-based heuristic (no database executed; no trained ML model invoked).'

/**
 * Deterministic demonstration analyzer used when no backend detection API is configured.
 * Never executes SQL and never claims to be a trained ML model.
 */
export function analyzeSqlDemo(query: string): SqlAnalysisResult {
  const trimmed = query.trim()
  if (!trimmed) {
    return {
      classification: 'SAFE',
      riskLevel: 'safe',
      riskCategory: 'No Input',
      explanation: 'Enter a SQL query or choose a sample above to inspect how suspicious patterns are flagged.',
      detectionMethod: DEMO_METHOD,
      mode: 'demo',
      matchedPatterns: [],
    }
  }

  const hits = DEMO_RULES.filter((rule) => rule.pattern.test(trimmed))

  if (hits.length === 0) {
    const usesParams = /(\?|:\w+|\$\d+)/.test(trimmed)
    return {
      classification: 'SAFE',
      riskLevel: 'safe',
      riskCategory: 'None — Standard Query',
      explanation: usesParams
        ? 'No common SQL injection signatures were matched. The query also uses bound parameter placeholders, which helps separate SQL syntax from user input.'
        : 'No common SQL injection signatures were matched by the demonstration rule set. For production systems, always use parameterized queries and server-side validation.',
      detectionMethod: DEMO_METHOD,
      mode: 'demo',
      matchedPatterns: [],
    }
  }

  const isHigh = hits.some((h) => h.riskLevel === 'high')
  const primary = hits.find((h) => h.riskLevel === 'high') ?? hits[0]

  return {
    classification: isHigh ? 'HIGH RISK' : 'SUSPICIOUS',
    riskLevel: isHigh ? 'high' : 'suspicious',
    riskCategory: primary.riskCategory,
    explanation:
      hits.length > 1
        ? `${primary.explanation} Additionally matched ${hits.length - 1} other risk indicator${hits.length > 2 ? 's' : ''}: ${hits
            .slice(1)
            .map((h) => h.label)
            .join(', ')}.`
        : primary.explanation,
    detectionMethod: DEMO_METHOD,
    mode: 'demo',
    matchedPatterns: hits.map((h) => h.label),
  }
}

export const SQLI_API_ENDPOINT = process.env.NEXT_PUBLIC_SQLI_API_URL?.trim() ?? ''

export type ArchitectureNode = {
  id: string
  step: string
  title: string
  shortLabel: string
  technology: string
  responsibility: string
  input: string
  output: string
  connectsTo: string[]
}

export type ArchitectureGraph = {
  id: 'medagentix' | 'notes-motion'
  tabLabel: string
  title: string
  subtitle: string
  nodes: ArchitectureNode[]
}

export const ARCHITECTURE_GRAPHS: Record<'medagentix' | 'notes-motion', ArchitectureGraph> = {
  medagentix: {
    id: 'medagentix',
    tabLabel: 'A. MedAgentix AI',
    title: 'MedAgentix AI — Multi-Agent Clinical Flow',
    subtitle:
      'Request lifecycle from clinical interface through LangGraph orchestration, ensemble ML & medical LLM inference, to PostgreSQL persistence.',
    nodes: [
      {
        id: 'react-ui',
        step: '01',
        title: 'React UI',
        shortLabel: 'Frontend Interface',
        technology: 'React',
        responsibility:
          'Collects structured patient parameters and renders risk assessment and triage guidance clearly for clinicians.',
        input: 'Clinician inputs & patient symptoms/vitals',
        output: 'Validated JSON assessment request',
        connectsTo: ['fastapi'],
      },
      {
        id: 'fastapi',
        step: '02',
        title: 'FastAPI',
        shortLabel: 'API Gateway Layer',
        technology: 'FastAPI',
        responsibility:
          'Serves as the backend entry point—validating schemas, routing requests to the orchestration pipeline, and returning structured results.',
        input: 'REST request payload from React UI',
        output: 'Typed patient context for agent graph',
        connectsTo: ['langgraph'],
      },
      {
        id: 'langgraph',
        step: '03',
        title: 'LangGraph',
        shortLabel: 'Agent Orchestrator',
        technology: 'LangGraph',
        responsibility:
          'Coordinates multi-agent execution order, shared workflow state, and conditional routing between prediction and reasoning stages.',
        input: 'Typed patient context & state schema',
        output: 'Orchestrated agent state & task plan',
        connectsTo: ['workflow'],
      },
      {
        id: 'workflow',
        step: '04',
        title: 'AI Workflow Components',
        shortLabel: 'Clinical Task Nodes',
        technology: 'Multi-Agent Workflow',
        responsibility:
          'Runs modular clinical tasks including feature preparation, disease prediction dispatch, risk synthesis, and medical prompt assembly.',
        input: 'Orchestrated workflow state',
        output: 'Model feature vectors & LLM context prompts',
        connectsTo: ['models'],
      },
      {
        id: 'models',
        step: '05',
        title: 'XGBoost / Llama.cpp',
        shortLabel: 'ML & Medical LLM',
        technology: 'XGBoost · Llama.cpp',
        responsibility:
          'Combines ensemble ML classification for structured risk prediction with local LLM inference for clinical explanation and triage support.',
        input: 'Feature vectors & structured medical prompt',
        output: 'Disease prediction, risk level & triage summary',
        connectsTo: ['postgres'],
      },
      {
        id: 'postgres',
        step: '06',
        title: 'PostgreSQL',
        shortLabel: 'Persistence Layer',
        technology: 'PostgreSQL',
        responsibility:
          'Stores structured patient case records, assessment outputs, and historical triage entries for reliable lookup.',
        input: 'Completed assessment & triage records',
        output: 'Persisted case history & query responses',
        connectsTo: [],
      },
    ],
  },
  'notes-motion': {
    id: 'notes-motion',
    tabLabel: 'B. NOTES_MOTION',
    title: 'NOTES_MOTION — Document RAG Pipeline',
    subtitle:
      'Semantic retrieval pipeline turning 100+ PDF documents into searchable vector embeddings for grounded LLM responses.',
    nodes: [
      {
        id: 'pdf-upload',
        step: '01',
        title: 'PDF Upload',
        shortLabel: 'Document Ingestion',
        technology: 'Streamlit',
        responsibility:
          'Provides the upload interface accepting single or batched PDF files (100+ documents) for indexing and chat.',
        input: 'User-selected PDF files',
        output: 'Raw PDF file streams',
        connectsTo: ['text-extract'],
      },
      {
        id: 'text-extract',
        step: '02',
        title: 'Text Extraction',
        shortLabel: 'PDF Parsing',
        technology: 'Python',
        responsibility:
          'Parses uploaded PDF streams and extracts clean, readable text across pages for downstream processing.',
        input: 'Raw PDF file streams',
        output: 'Extracted plain text corpus',
        connectsTo: ['chunking'],
      },
      {
        id: 'chunking',
        step: '03',
        title: 'Chunking',
        shortLabel: 'Semantic Splitting',
        technology: 'LangChain',
        responsibility:
          'Splits long text into smaller overlapping passages so retrieval preserves local meaning within LLM context limits.',
        input: 'Extracted plain text corpus',
        output: 'Overlapping document text chunks',
        connectsTo: ['embeddings'],
      },
      {
        id: 'embeddings',
        step: '04',
        title: 'Embeddings',
        shortLabel: 'Vector Encoding',
        technology: 'LangChain · Embeddings',
        responsibility:
          'Transforms document chunks and incoming user questions into dense vectors that encode semantic similarity.',
        input: 'Text chunks & user query string',
        output: 'Numerical embedding vectors',
        connectsTo: ['faiss'],
      },
      {
        id: 'faiss',
        step: '05',
        title: 'FAISS',
        shortLabel: 'Vector Store',
        technology: 'FAISS',
        responsibility:
          'Indexes document vectors locally and performs fast nearest-neighbor retrieval to surface the most relevant passages.',
        input: 'Document & query embedding vectors',
        output: 'Top-k matching context chunks',
        connectsTo: ['llm'],
      },
      {
        id: 'llm',
        step: '06',
        title: 'LLM',
        shortLabel: 'Answer Synthesis',
        technology: 'LLM · LangChain',
        responsibility:
          'Combines the user question with retrieved context passages to synthesize a grounded, document-aware response.',
        input: 'User question + retrieved context chunks',
        output: 'Generated contextual answer',
        connectsTo: ['answer'],
      },
      {
        id: 'answer',
        step: '07',
        title: 'Contextual Answer',
        shortLabel: 'Chat Output',
        technology: 'Streamlit UI',
        responsibility:
          'Displays the synthesized response cleanly in the interactive chatbot view so users can iterate with follow-up questions.',
        input: 'Generated answer from LLM',
        output: 'Readable response in chat interface',
        connectsTo: [],
      },
    ],
  },
}
