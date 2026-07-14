export const APP_CONFIG = {
  slug: "renewstuff",
  name: "RenewStuff",
  description: "Self-hosted renewal intelligence with intake, approvals, clauses, obligations, renewals, and open exports.",
  port: 4200,
  dataEnv: "RENEWSTUFF_DATA",
  dataFile: "renewstuff.json",
  primaryCollection: "contracts",
  primaryLabel: "Contract",
  displayDateField: "updatedAt",
  theme: {
    accent: "#334155",
    accentDark: "#111827",
    highlight: "#0ea5e9",
    danger: "#be123c"
  },
  workspaceFields: [
    { name: "organizationName", label: "Organization", type: "text", required: true },
    { name: "defaultLegalOwner", label: "Default legal owner", type: "text", required: true },
    { name: "approvalPolicy", label: "Approval policy", type: "textarea", required: true },
    { name: "departments", label: "Departments", type: "tags", required: true },
    { name: "clausePlaybook", label: "Clause playbook notes", type: "textarea", required: true }
  ],
  collections: [
    {
      key: "contracts",
      label: "Contract Repository",
      navLabel: "Contracts",
      singular: "Contract",
      prefix: "ctr",
      description: "Searchable contract intakes with lifecycle stage, value, owner, renewal, and source metadata.",
      displayField: "title",
      defaultSort: "renewalDate:asc",
      filters: ["stage", "type", "risk", "owner"],
      fields: [
        { name: "title", label: "Title", type: "text", required: true },
        { name: "counterpartyId", label: "Counterparty", type: "relation", collection: "counterparties", required: true },
        { name: "type", label: "Type", type: "select", options: ["MSA", "Order form", "NDA", "DPA", "Vendor agreement", "Partner agreement"], required: true },
        { name: "stage", label: "Stage", type: "select", options: ["Intake", "Legal review", "Business approval", "Signature", "Active", "Renewal", "Expired"], required: true },
        { name: "owner", label: "Owner", type: "text", required: true },
        { name: "department", label: "Department", type: "select", options: ["Sales", "Legal", "Finance", "Security", "Procurement", "People"], required: true },
        { name: "value", label: "Value", type: "number", required: true },
        { name: "currency", label: "Currency", type: "select", options: ["USD", "EUR", "GBP"], required: true },
        { name: "risk", label: "Risk", type: "select", options: ["Low", "Medium", "High"], required: true },
        { name: "effectiveDate", label: "Effective date", type: "date", required: true },
        { name: "renewalDate", label: "Renewal date", type: "date", required: true },
        { name: "sourceUri", label: "Source URI", type: "url", required: true },
        { name: "tags", label: "Tags", type: "tags" },
        { name: "notes", label: "Notes", type: "textarea" }
      ]
    },
    {
      key: "clauses",
      label: "Clause Playbook",
      navLabel: "Clauses",
      singular: "Clause",
      prefix: "cls",
      description: "Negotiated clauses with risk, fallback language, and review status.",
      displayField: "clauseType",
      defaultSort: "risk:desc",
      filters: ["status", "risk", "clauseType"],
      fields: [
        { name: "contractId", label: "Contract", type: "relation", collection: "contracts", required: true },
        { name: "clauseType", label: "Clause type", type: "select", options: ["Limitation of liability", "Data processing", "Termination", "Indemnity", "Auto-renewal", "Security exhibit"], required: true },
        { name: "status", label: "Status", type: "select", options: ["Standard", "Redlined", "Fallback accepted", "Escalated"], required: true },
        { name: "risk", label: "Risk", type: "select", options: ["Low", "Medium", "High"], required: true },
        { name: "preferredLanguage", label: "Preferred language", type: "textarea", required: true },
        { name: "fallbackLanguage", label: "Fallback language", type: "textarea" },
        { name: "notes", label: "Notes", type: "textarea" }
      ]
    },
    {
      key: "approvals",
      label: "Approval Pipeline",
      navLabel: "Approvals",
      singular: "Approval",
      prefix: "apr",
      description: "Legal, finance, security, and business decisions with due dates and comments.",
      displayField: "reviewName",
      defaultSort: "dueDate:asc",
      filters: ["decision", "function", "reviewer"],
      fields: [
        { name: "reviewName", label: "Review", type: "text", required: true },
        { name: "contractId", label: "Contract", type: "relation", collection: "contracts", required: true },
        { name: "reviewer", label: "Reviewer", type: "text", required: true },
        { name: "function", label: "Function", type: "select", options: ["Legal", "Finance", "Security", "Business owner"], required: true },
        { name: "decision", label: "Decision", type: "select", options: ["Pending", "Approved", "Rejected", "Needs changes"], required: true },
        { name: "dueDate", label: "Due date", type: "date", required: true },
        { name: "comments", label: "Comments", type: "textarea" }
      ]
    },
    {
      key: "obligations",
      label: "Obligations",
      navLabel: "Obligations",
      singular: "Obligation",
      prefix: "obl",
      description: "Operational duties, evidence notes, owners, cadence, and due dates after signature.",
      displayField: "obligation",
      defaultSort: "dueDate:asc",
      filters: ["status", "owner", "cadence"],
      fields: [
        { name: "contractId", label: "Contract", type: "relation", collection: "contracts", required: true },
        { name: "owner", label: "Owner", type: "text", required: true },
        { name: "obligation", label: "Obligation", type: "text", required: true },
        { name: "dueDate", label: "Due date", type: "date", required: true },
        { name: "cadence", label: "Cadence", type: "select", options: ["One-time", "Monthly", "Quarterly", "Annual"], required: true },
        { name: "status", label: "Status", type: "select", options: ["Open", "In progress", "Complete", "Blocked"], required: true },
        { name: "evidenceNote", label: "Evidence note", type: "textarea" }
      ]
    },
    {
      key: "counterparties",
      label: "Counterparties",
      navLabel: "Parties",
      singular: "Counterparty",
      prefix: "cpt",
      description: "Companies, jurisdictions, owners, and counterparty risk context.",
      displayField: "name",
      defaultSort: "name:asc",
      filters: ["risk", "industry", "owner"],
      fields: [
        { name: "name", label: "Name", type: "text", required: true },
        { name: "industry", label: "Industry", type: "select", options: ["SaaS", "Healthcare", "Financial services", "Manufacturing", "Education", "Agency"], required: true },
        { name: "owner", label: "Owner", type: "text", required: true },
        { name: "jurisdiction", label: "Jurisdiction", type: "text", required: true },
        { name: "risk", label: "Risk", type: "select", options: ["Low", "Medium", "High"], required: true },
        { name: "activeContractIds", label: "Active contracts", type: "relationMany", collection: "contracts" },
        { name: "notes", label: "Notes", type: "textarea" }
      ]
    }
  ],
  metrics: [
    { key: "activeContracts", label: "Active contracts", helper: "Live or in renewal", type: "countWhere", collection: "contracts", where: { stage: ["Active", "Renewal"] } },
    { key: "renewalAlerts", label: "Renewal alerts", helper: "Next 90 days", type: "dueSoon", collection: "contracts", dateField: "renewalDate", days: 90 },
    { key: "pendingApprovals", label: "Pending approvals", helper: "Reviewer queue", type: "countWhere", collection: "approvals", where: { decision: "Pending" } },
    { key: "highRiskClauses", label: "High-risk clauses", helper: "Escalation candidates", type: "countWhere", collection: "clauses", where: { risk: "High" } },
    { key: "openObligations", label: "Open obligations", helper: "Not complete", type: "countWhere", collection: "obligations", where: { status: ["Open", "In progress", "Blocked"] } },
    { key: "contractValue", label: "Tracked value", helper: "Repository total", type: "sum", collection: "contracts", field: "value", format: "currency" }
  ],
  actions: [
    { key: "advance-contract", label: "Advance stage", collection: "contracts", field: "stage", type: "nextOption", activity: "advanced contract stage" },
    { key: "mark-contract-active", label: "Mark active", collection: "contracts", field: "stage", value: "Active", activity: "activated contract" },
    { key: "flag-contract-renewal", label: "Flag renewal", collection: "contracts", field: "stage", value: "Renewal", activity: "flagged contract renewal" },
    { key: "approve-review", label: "Approve review", collection: "approvals", field: "decision", value: "Approved", activity: "approved review" },
    { key: "reject-review", label: "Reject review", collection: "approvals", field: "decision", value: "Rejected", activity: "rejected review" },
    { key: "close-obligation", label: "Close obligation", collection: "obligations", field: "status", value: "Complete", activity: "closed obligation" },
    { key: "escalate-clause", label: "Escalate clause", collection: "clauses", field: "status", value: "Escalated", activity: "escalated clause" }
  ],
  seeds: {
    session: { userId: "usr_josh", userName: "Josh Storm", role: "admin" },
    workspace: {
      id: "workspace_renewstuff",
      organizationName: "Northstar Legal Ops",
      defaultLegalOwner: "Amara Singh",
      approvalPolicy: "Legal approval is required for non-standard clauses; finance approval is required for annual value above 50000.",
      departments: ["Sales", "Legal", "Finance", "Security", "Procurement"],
      clausePlaybook: "Prefer mutual confidentiality, capped liability at fees paid, and no auto-renewal longer than one year without owner review.",
      updatedAt: "2026-06-01T15:00:00.000Z"
    },
    contracts: [
      { id: "ctr_acme_msa", title: "Acme Corp MSA", counterpartyId: "cpt_acme", type: "MSA", stage: "Legal review", owner: "Evan Brooks", department: "Sales", value: 84000, currency: "USD", risk: "Medium", effectiveDate: "2026-07-01", renewalDate: "2027-07-01", sourceUri: "/contracts/acme-msa.docx", tags: ["enterprise", "redline"], notes: "Security exhibit under review.", archivedAt: null, createdAt: "2026-06-02T10:00:00.000Z", updatedAt: "2026-06-10T16:00:00.000Z" },
      { id: "ctr_zenith_dpa", title: "Zenith Health DPA", counterpartyId: "cpt_zenith", type: "DPA", stage: "Business approval", owner: "Amara Singh", department: "Security", value: 0, currency: "USD", risk: "High", effectiveDate: "2026-06-25", renewalDate: "2027-06-25", sourceUri: "/contracts/zenith-dpa.pdf", tags: ["privacy", "healthcare"], notes: "HIPAA-adjacent obligations need owner confirmation.", archivedAt: null, createdAt: "2026-06-04T11:00:00.000Z", updatedAt: "2026-06-11T09:15:00.000Z" },
      { id: "ctr_nova_order", title: "Nova Labs order form", counterpartyId: "cpt_nova", type: "Order form", stage: "Active", owner: "Mina Patel", department: "Sales", value: 126000, currency: "USD", risk: "Low", effectiveDate: "2026-05-15", renewalDate: "2026-08-15", sourceUri: "/contracts/nova-order.pdf", tags: ["renewal", "strategic"], notes: "Renewal discussion starts in July.", archivedAt: null, createdAt: "2026-05-01T12:00:00.000Z", updatedAt: "2026-06-07T10:00:00.000Z" }
    ],
    clauses: [
      { id: "cls_acme_liability", contractId: "ctr_acme_msa", clauseType: "Limitation of liability", status: "Redlined", risk: "Medium", preferredLanguage: "Liability capped at fees paid in the previous twelve months.", fallbackLanguage: "Liability capped at two times fees paid.", notes: "Customer requested uncapped confidentiality carveout.", archivedAt: null, createdAt: "2026-06-05T12:00:00.000Z", updatedAt: "2026-06-10T16:00:00.000Z" },
      { id: "cls_zenith_dpa", contractId: "ctr_zenith_dpa", clauseType: "Data processing", status: "Escalated", risk: "High", preferredLanguage: "Standard DPA with subprocessors and audit process attached.", fallbackLanguage: "Security team must approve any custom audit language.", notes: "Customer wants broad onsite audit rights.", archivedAt: null, createdAt: "2026-06-04T11:30:00.000Z", updatedAt: "2026-06-11T09:15:00.000Z" }
    ],
    approvals: [
      { id: "apr_acme_finance", reviewName: "Acme finance review", contractId: "ctr_acme_msa", reviewer: "Noah Reed", function: "Finance", decision: "Pending", dueDate: "2026-06-17", comments: "Confirm payment terms and discount approval.", archivedAt: null, createdAt: "2026-06-10T16:00:00.000Z", updatedAt: "2026-06-10T16:00:00.000Z" },
      { id: "apr_zenith_security", reviewName: "Zenith security review", contractId: "ctr_zenith_dpa", reviewer: "Priya Shah", function: "Security", decision: "Pending", dueDate: "2026-06-14", comments: "Review custom audit language.", archivedAt: null, createdAt: "2026-06-08T10:00:00.000Z", updatedAt: "2026-06-11T09:15:00.000Z" }
    ],
    obligations: [
      { id: "obl_nova_qbr", contractId: "ctr_nova_order", owner: "Mina Patel", obligation: "Quarterly business review", dueDate: "2026-07-15", cadence: "Quarterly", status: "Open", evidenceNote: "Schedule with customer success.", archivedAt: null, createdAt: "2026-05-15T10:00:00.000Z", updatedAt: "2026-06-07T10:00:00.000Z" },
      { id: "obl_zenith_security", contractId: "ctr_zenith_dpa", owner: "Priya Shah", obligation: "Security questionnaire update", dueDate: "2026-06-21", cadence: "Annual", status: "In progress", evidenceNote: "SOC 2 bridge letter attached in shared drive.", archivedAt: null, createdAt: "2026-06-08T10:00:00.000Z", updatedAt: "2026-06-11T09:15:00.000Z" }
    ],
    counterparties: [
      { id: "cpt_acme", name: "Acme Corp", industry: "SaaS", owner: "Evan Brooks", jurisdiction: "Delaware, US", risk: "Medium", activeContractIds: ["ctr_acme_msa"], notes: "Strategic enterprise prospect.", archivedAt: null, createdAt: "2026-06-02T10:00:00.000Z", updatedAt: "2026-06-10T16:00:00.000Z" },
      { id: "cpt_zenith", name: "Zenith Health", industry: "Healthcare", owner: "Amara Singh", jurisdiction: "New York, US", risk: "High", activeContractIds: ["ctr_zenith_dpa"], notes: "Privacy-sensitive buyer.", archivedAt: null, createdAt: "2026-06-04T11:00:00.000Z", updatedAt: "2026-06-11T09:15:00.000Z" },
      { id: "cpt_nova", name: "Nova Labs", industry: "Financial services", owner: "Mina Patel", jurisdiction: "California, US", risk: "Low", activeContractIds: ["ctr_nova_order"], notes: "Existing customer with renewal window.", archivedAt: null, createdAt: "2026-05-01T12:00:00.000Z", updatedAt: "2026-06-07T10:00:00.000Z" }
    ],
    activity: [
      { id: "act_seed_1", actor: "Amara Singh", action: "advanced contract stage", entityType: "contracts", entityId: "ctr_zenith_dpa", metadata: { title: "Zenith Health DPA" }, createdAt: "2026-06-11T09:15:00.000Z" },
      { id: "act_seed_2", actor: "Noah Reed", action: "created approval", entityType: "approvals", entityId: "apr_acme_finance", metadata: { reviewName: "Acme finance review" }, createdAt: "2026-06-10T16:00:00.000Z" },
      { id: "act_seed_3", actor: "Mina Patel", action: "created obligation", entityType: "obligations", entityId: "obl_nova_qbr", metadata: { obligation: "Quarterly business review" }, createdAt: "2026-06-07T10:00:00.000Z" }
    ]
  }
};
