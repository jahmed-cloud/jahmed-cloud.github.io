export const SECURITY_DOMAINS = [
  {
    title: 'Identity & access',
    question: 'Who can act, and with what authority?',
    description: 'Least privilege, identity lifecycle, privileged access, passwordless authentication and access reviews.',
    evidence: 'Implementation evidence: enterprise identity programmes and EntraGuard.'
  },
  {
    title: 'Cloud security & governance',
    question: 'Which controls keep the estate accountable?',
    description: 'Secure architecture, network boundaries, configuration baselines, policy enforcement, drift detection and cost ownership.',
    evidence: 'Implementation evidence: cloud reviews, Azure Resource Guardian and AZPaC.'
  },
  {
    title: 'Security operations & automation',
    question: 'Can teams detect, investigate and recover?',
    description: 'Operational visibility, auditable workflows, infrastructure as code, change review and repeatable remediation.',
    evidence: 'Implementation evidence: observability work, Terraform, PowerShell and approval-driven tooling.'
  }
];

export const AI_GOVERNANCE = {
  status: 'AI governance and assurance',
  intro: 'My AI governance approach connects organizational policy with technical controls. I focus on clear accountability, proportionate risk assessment, secure data and tool access, and oversight throughout the AI lifecycle.',
  scope: 'The objective is to make AI adoption accountable and reviewable: understand the use case, define acceptable behaviour, verify the controls and retain the ability to intervene.',
  references: [
    { label: 'NIST AI Risk Management Framework', href: 'https://www.nist.gov/itl/ai-risk-management-framework' },
    { label: 'OWASP GenAI security risks', href: 'https://genai.owasp.org/initiatives/top-10-for-llm-and-genai/' }
  ]
};

// Portfolio approach and review artifacts; these do not represent completed client engagements.
export const AI_REVIEW_NOTES = [
  {
    id: 'govern', label: 'Govern', title: 'Accountability and AI risk management',
    overview: 'Define who owns an AI use case, how its risks are assessed and who can approve its use or accept an exception.',
    question: 'Who owns the decision and the risk?',
    prompts: [
      'Maintain a use-case inventory with business purpose, affected users, owners and intended outcomes.',
      'Assess potential harm, set acceptable-use boundaries and route higher-risk use cases for appropriate review.',
      'Record risk acceptance, responsibilities, exceptions and review dates.'
    ],
    evidence: 'Review artifacts: use-case register, risk assessment, responsibility matrix and decision record.'
  },
  {
    id: 'map', label: 'Map', title: 'Data, models and agent permissions',
    overview: 'Trace information and authority across users, data sources, model providers and tools. Make the boundaries explicit.',
    question: 'What can the system access, expose or change?',
    prompts: [
      'Document data classification, source permissions, retention and model-provider dependencies.',
      'Enforce least privilege for retrieval and tool calls outside the model; keep credentials out of prompts.',
      'Limit tools, destinations and actions. Bind required approvals to the specific action and target.'
    ],
    evidence: 'Review artifacts: data-flow diagram, provider assessment, permission inventory and approval rules.'
  },
  {
    id: 'measure', label: 'Measure', title: 'Evaluation and human oversight',
    overview: 'Define acceptable behaviour before release and evaluate the system in the context in which people will actually use it.',
    question: 'What evidence supports the decision to use this system?',
    prompts: [
      'Set use-case-specific criteria for accuracy, reliability, harmful bias and appropriate abstention.',
      'Test prompt injection, sensitive-data disclosure and unauthorized tool actions with controlled scenarios.',
      'Define when a person must review, override or stop a decision, and record known limitations.'
    ],
    evidence: 'Review artifacts: evaluation plan, test results, limitations register and human-review procedures.'
  },
  {
    id: 'manage', label: 'Manage', title: 'Lifecycle controls and operational assurance',
    overview: 'Keep governance effective as models, data, permissions and business needs change after deployment.',
    question: 'How will the organization detect problems and respond?',
    prompts: [
      'Monitor quality, misuse, access violations and operational performance, with named response owners.',
      'Define incident handling, escalation, rollback and ways to suspend model or tool access.',
      'Reassess material changes and retain proportionate evidence of approvals, exceptions and remediation.'
    ],
    evidence: 'Review artifacts: monitoring plan, incident runbook, change records and periodic control reviews.'
  }
];
