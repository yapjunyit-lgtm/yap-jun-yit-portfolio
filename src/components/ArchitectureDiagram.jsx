import styles from './ArchitectureDiagram.module.css'

const diagrams = {
  'ai-architect': {
    caption: 'Data & context pipeline — from local AutoCount SQL Server to period-grounded P&L budgets and Finance AI.',
    invariant: 'INVARIANT · Finance OS assistant resolves the exact same period & account codes as the UI; closed months stay frozen.',
    stages: [
      {
        step: '01 · SOURCE',
        title: 'AutoCount Connector',
        detail: 'Windows Python agent runs prechecks, read-only SQL extraction, and one-pass outbound push.',
        tech: 'Python · SQL Server',
      },
      {
        step: '02 · STORE',
        title: 'Supabase Ledger & Capture',
        detail: 'GL actuals, weekly project snapshots with conflict keys, and tenant-checked company records.',
        tech: 'PostgreSQL · Supabase',
      },
      {
        step: '03 · ENGINE',
        title: 'Budget & Revision Guard',
        detail: 'Preserves manual overrides on regeneration, freezes closed months, and logs every revision.',
        tech: 'Next.js Server Actions',
        highlight: true,
      },
      {
        step: '04 · INTERFACE & AI',
        title: 'Workspaces + Finance AI',
        detail: 'People OS tracking plus read-only Finance assistant grounded in period actuals and saved budgets.',
        tech: 'TypeScript · Tool Calls',
      },
    ],
  },
  'dz-crm': {
    caption: 'Service-to-ledger workflow — keeping rider approvals, parts stock, and final billing synchronized.',
    invariant: 'INVARIANT · Promotion terms snapshot at booking/quote time; stock transfers commit both ledger sides atomically.',
    stages: [
      {
        step: '01 · ENTRY',
        title: 'Rider Booking & Identity',
        detail: 'Tenant context verified against signed-in organisation identities; promo terms snapshotted upfront.',
        tech: 'Next.js · Auth Guard',
      },
      {
        step: '02 · WORKSHOP',
        title: 'Check-In & State Machine',
        detail: 'Enforces legal job transitions, 5 pre-service photos, and mechanic inspection before work starts.',
        tech: 'Service State Guard',
        highlight: true,
      },
      {
        step: '03 · INVENTORY',
        title: 'Atomic Stock Ledger',
        detail: 'Conditional stock deductions prevent lost updates; cross-branch transfers commit paired movements.',
        tech: 'Prisma · PostgreSQL',
      },
      {
        step: '04 · CLOSEOUT',
        title: 'Approval, Invoice & History',
        detail: 'Rider approves quoted work; billing inherits the locked quote and appends permanent service history.',
        tech: 'Supabase · E2E Specs',
      },
    ],
  },
  willydo: {
    caption: 'Multi-tenant access & contextual AI — scoping navigation, marketplace reports, and Finance Q&A per company.',
    invariant: 'INVARIANT · Department/member overrides can only narrow company entitlements; AI context reads URL state directly.',
    stages: [
      {
        step: '01 · ACCESS',
        title: 'Entitlement Resolver',
        detail: 'Composes package tier, platform overrides, and company policies with strict downward narrowing.',
        tech: 'RBAC · Multi-Tenant',
        highlight: true,
      },
      {
        step: '02 · SHELL',
        title: 'Role-Aware Dashboard',
        detail: 'Renders only authorized Sales, Finance, and Marketing modules across desktop and mobile navigation.',
        tech: 'Next.js · React',
      },
      {
        step: '03 · DOMAIN',
        title: 'Scoped Module Queries',
        detail: 'Validates pagination and fulfilment filters; resolves marketplace order details inside company scope.',
        tech: 'TypeScript · Supabase',
      },
      {
        step: '04 · ASSISTANT',
        title: 'URL-Synced Finance AI',
        detail: 'Reads active company, period, and tab from page URL so chat answers stay locked to the current report.',
        tech: 'URL State · Applied AI',
      },
    ],
  },
  wms: {
    caption: 'Field-to-delivery architecture — bridging mobile visit capture with partial invoicing and delivery states.',
    invariant: 'INVARIANT · Revision tokens preserve local drafts on stale edits; Delivery Control snapshots stay decoupled from order status.',
    stages: [
      {
        step: '01 · FIELD MOBILE',
        title: 'Visit & Follow-Up Capture',
        detail: 'Sales reps log visit outcomes, sales stage, offline flags, and next actions tied to workshop history.',
        tech: 'Mobile Web · React',
      },
      {
        step: '02 · CONCURRENCY',
        title: 'Revision-Safe Sync',
        detail: 'Follow-up edits carry revision + viewer checks; stale-write conflicts preserve drafts instead of overwriting.',
        tech: 'Optimistic Locking',
        highlight: true,
      },
      {
        step: '03 · OFFICE OPS',
        title: 'Partial Line Fulfillment',
        detail: 'Selects eligible uninvoiced lines as invoice-only or invoice + DO, keeping remaining lines pending.',
        tech: 'Next.js · AutoCount',
      },
      {
        step: '04 · TRACKING',
        title: 'Delivery Control Snapshot',
        detail: 'Projects reserved, out-for-delivery, arrived, delivered, and exception stages back onto order lists.',
        tech: 'Supabase · TypeScript',
      },
    ],
  },
  'dr-vision': {
    caption: 'Traceable ML research pipeline — decoupling HTTP intake from asynchronous vision inference and versioned reports.',
    invariant: 'INVARIANT · Attempts persist before Celery publish with pinned checkpoint hashes; human reviews append without mutating predictions.',
    stages: [
      {
        step: '01 · INTAKE',
        title: 'React UI & Flask API',
        detail: 'Validates case record and smear upload, pins expected model checkpoint hashes, and commits attempt to MySQL.',
        tech: 'React · Flask · MySQL',
      },
      {
        step: '02 · QUEUE',
        title: 'Redis / Celery Lease',
        detail: 'Bounded background worker queue with claim tokens, leases, and expired-claim recovery on worker failure.',
        tech: 'Redis · Celery',
        highlight: true,
      },
      {
        step: '03 · INFERENCE',
        title: 'Vision Model Verification',
        detail: 'Verifies checkpoint files before running VGG16 whole-field classification, YOLOv8 WBC boxes, and Grad-CAM.',
        tech: 'TensorFlow · YOLOv8',
      },
      {
        step: '04 · AUDIT',
        title: 'Append-Only Review & PDF',
        detail: 'Assigned reviewer appends decisions linked to result hash; Chromium renders checksummed PDF revisions.',
        tech: 'Chromium PDF · Checksums',
      },
    ],
  },
  'autobot-crm': {
    caption: 'Human-in-the-loop support pipeline — isolating company knowledge and gating TikTok delivery behind staff review.',
    invariant: 'INVARIANT · Company isolation enforced at both FastAPI and Postgres RLS; dry-run simulation stays strictly separate from live delivery.',
    stages: [
      {
        step: '01 · ISOLATION',
        title: 'Dual-Layer Tenant Guard',
        detail: 'FastAPI resolves company and role while PostgreSQL RLS enforces row-level isolation per workspace.',
        tech: 'FastAPI · Postgres RLS',
      },
      {
        step: '02 · RETRIEVAL',
        title: 'Published Knowledge RAG',
        detail: 'Only staff-reviewed, published product guides enter pgvector retrieval for multilingual reply drafts.',
        tech: 'Supabase · pgvector',
      },
      {
        step: '03 · SAFETY GATE',
        title: 'Simulator & Human Review',
        detail: 'Dry-run simulator tests changes safely; live threads show editable draft beside cited sources for approval.',
        tech: 'Human-in-the-Loop',
        highlight: true,
      },
      {
        step: '04 · DELIVERY',
        title: 'Audited TikTok Dispatch',
        detail: 'Approved replies dispatch through configured provider permissions with delivery logs for follow-up.',
        tech: 'TikTok Shop API',
      },
    ],
  },
}

export default function ArchitectureDiagram({ slug }) {
  const diagram = diagrams[slug]
  if (!diagram) return null

  return (
    <section className={styles.section} aria-label="System architecture">
      <div className={styles.header}>
        <h3>System<br />architecture.</h3>
        <p className={styles.caption}>{diagram.caption}</p>
      </div>
      <div className={styles.canvas}>
        <ol className={styles.flow}>
          {diagram.stages.map((stage, index) => (
            <li key={stage.step} className={`${styles.node} ${stage.highlight ? styles.highlight : ''}`}>
              <div className={styles.nodeTop}>
                <span className={styles.step}>{stage.step}</span>
                {index < diagram.stages.length - 1 && (
                  <span className={styles.connector} aria-hidden="true">→</span>
                )}
              </div>
              <h4 className={styles.nodeTitle}>{stage.title}</h4>
              <p className={styles.nodeDetail}>{stage.detail}</p>
              <span className={styles.tech}>{stage.tech}</span>
            </li>
          ))}
        </ol>
        <p className={styles.invariant}>{diagram.invariant}</p>
      </div>
    </section>
  )
}
