# SATHISH UTHANDARAMAN

**Senior Software Engineer — Database Platforms & PostgreSQL Infrastructure**

iddsathish@gmail.com | +1 (416) 617-9375 | Courtice, ON, Canada

---

## PROFESSIONAL SUMMARY

Platform engineer with 19+ years of experience, specialising in PostgreSQL infrastructure, Database-as-a-Service platforms, and developer experience. Architect of HSBC's enterprise PostgreSQL DBaaS platform — built from zero to 1,001+ production databases across three global estates (UK, US, HK), designed around a single principle: developers should only focus on business logic. The platform is fully hands-free — automated role-swap failover, zero-downtime minor-version upgrades on weekdays, and dynamic credentials so developers connect to their database without ever knowing a password. Equally credible writing production code (Go, Rust, TypeScript, Java, Python, Bash) and driving control-plane engineering: cluster lifecycle automation, backup/restore pipelines, deployment safety, and DevSecOps hardening. Comfortable across the full stack — from PostgreSQL internals and replication mechanics to backend APIs, infrastructure tooling, and cross-team technical leadership.

---

## TECHNICAL SKILLS

- **Languages:** Go, Rust, Python, Java (JDK 25), JavaScript/TypeScript (Node 24), Clojure, SQL/PL-SQL, Bash
- **PostgreSQL:** pgBackRest, pgBouncer, pgPool-II, logical & physical replication, streaming replication, standby failover, data sharding, migration (ORA2PG), AGE graph extension, PL/SQL, stored procedures, triggers
- **Platform / Infra:** Kubernetes (cranker), RHEL-9, KVM, VMware, Vagrant, S3 object storage, CI/CD pipelines
- **Observability & Tooling:** Custom monitoring dashboards, GitHub Checks PR-validation platform, Jenkins/CI, JIRA, operational EIM dashboards, jsonlog/DSF-compliant audit logging
- **Security / Compliance:** Guardium/DSF integration, IDAM, TLS/SSL, encryption-at-rest, AIDE, CVE remediation
- **Web / Integration:** REST & SOAP APIs, WebSockets, HTTP/2, SSE (servers & clients), microservices, reverse proxies, React/Angular
- **Databases:** Oracle, SQL Server, data migration, Oracle Change Notification, PostgreSQL event notifications
- **BI (earlier career):** Essbase, OBIEE, Jasper Reports

---

## PROFESSIONAL EXPERIENCE

### HSBC Bank — Canada

#### Development Engineer — PostgreSQL DBaaS (PgMaker / PgaaS) &nbsp;&nbsp; *2022 — Present*

Architect and technical lead for HSBC's internal PostgreSQL Database-as-a-Service platform (PgMaker/PgaaS), serving multiple global business lines. The guiding design principle is **developer experience first**: a developer provisions a database, connects to it, and writes application code — the platform handles everything else invisibly.

- **Designed and built the PgMaker2 control plane** (2023 rewrite): identified the scaling ceiling of the existing platform, authored the business case, secured senior-stakeholder funding, and delivered the rewrite end-to-end — the platform now serves 1,001+ production databases across UK, US, and HK estates.
- **Delivered fully hands-free database operations:** automated role-swap failover (primary ↔ standby switch with no noticeable downtime), automated minor-version PostgreSQL upgrades executed on weekdays without developer awareness, and automated OS upgrades (RHEL-9 via pg-up), JDK 25 and Node 24 modernisation — every lifecycle event runs end-to-end without manual intervention.
- **Implemented dynamic credentials:** developers connect to their databases without ever knowing a password — credentials are issued dynamically via IDAM integration, rotated automatically, and never surface to application teams. Developers own business logic; the platform owns the database.
- **Modernised backup/DR pipeline:** engineered the move to pgBackRest-on-S3 with retry-resilient restores, standby-on-pgBackRest, and automated S3 sizing — eliminating recurring manual operations across the fleet.
- **Built a deployment-safety platform (GitHub Checks):** a config PR-checks system that validates cluster configurations before they reach production, catching misconfigurations at the PR stage across 21 repositories.
- **Built reusable multi-language credential-integration tooling** (Python, Rust, Go, JS, Java, KBs) — a force-multiplier used across all platform services for IDAM/ITSO control-plane integration.
- **Drove observability:** designed and shipped an operational EIM dashboard for leadership-level fleet visibility; redesigned audit logging to jsonlog/DSF-compliant format; integrated Guardium/DSF rollout across the entire fleet.
- **Hardened DevSecOps posture:** CVE remediation across 6+ services; TLS/encryption-at-rest implementation; AIDE-based integrity monitoring; IDAM control-plane integration.
- **Quantified commercial value:** authored a cost-and-value analysis placing platform value at ~$3.2–5M USD (5–8x cheaper than consultancy build; per-DB cost competitive with AWS RDS) — used to secure 2026 team expansion approval.
- **High-velocity hands-on contributor:** 700+ commits across 21 repositories and 40+ delivery tickets in a single half-year; authored architecture corpus (HLD/LLD, encryption-at-rest, IDAM SDD) consumed by Cyber, IDAM, and architecture-review forums.
- **Led and grew the team:** tech lead of a 3-person team scaling to 7; mentored one engineer to promotion (GCB 5 → GCB 4); continuous feedback and pair-programming culture.

#### Technical Project Lead — Enterprise CRM Platform Rewrite &nbsp;&nbsp; *2019 — 2022*

- **Architected real-time data-sync via SSE streaming:** implemented Server-Sent Events (SSE servers and clients) with data sharding to keep Oracle ↔ PostgreSQL (later extended to SQL Server) continuously in sync during a multi-year parallel-run cut-over; delivered the POC end-to-end across Oracle Change Notification and PostgreSQL event notifications.
- Replaced a legacy vendor platform (WebSphere, MQ, DataStage, LISP, Oracle) with an in-house stack (React/Angular + Java microservices + PostgreSQL); achieved MVP in 15 days and full migration within ~2 years via 8,000+ production releases with a zero-incident record.
- Led a 14-member cross-functional POD; performed Technology Service Owner (ITSO) duties; delivered HSBC's first in-house Outlook web plugin POC.

#### Senior Consultant Specialist / Technical Project Lead — FX Trading Platform &nbsp;&nbsp; *2016 — 2019*

- **Pioneered PostgreSQL at HSBC** as the first DevOps-managed database: migrated a high-availability FX trading platform (Oracle + Hazelcast, 200 tables, 3 regions) to PostgreSQL in 4 months with zero downtime, running both databases in parallel.
- Rewrote 20+ stored procedures; implemented trigger-based replication with pgBouncer; built migration logic in Java using ORA2PG.
- **Built an internal PostgreSQL installer with replication nodes** (trigger & log-streaming) that reached 50+ production databases within 6 months and became the team standard — an early internal DBaaS primitive.
- Contributed to HA system design including reverse-proxy work (Java WebSockets + HTTP/1.1/HTTP/2).

---

### KGK Group — Guangzhou, China

#### Project Lead → Senior Developer → Developer &nbsp;&nbsp; *October 2007 — March 2016*

- Designed and implemented an enterprise BI system (Essbase, OBIEE, Oracle) for a global jewellery manufacturing group operating across 6 countries.
- Built multi-currency financial reporting (Trial Balance, P&L, Balance Sheet) and delivered 800+ Jasper reports including a bulk report generator handling 700MB–2GB datasets with automated FTP delivery.
- Designed and implemented an RFID-based inventory management solution and web/mobile (iPad/Android) MIS dashboard.
- Managed international stakeholder relationships across multiple time zones and cultures over 9 years.

---

## SELECTED ACHIEVEMENTS

- **1,001+ fully hands-free production PostgreSQL databases** — automated role-swap failover, zero-downtime minor-version upgrades, and dynamic credentials, all across three global banking estates. Developers on every GBGF team connect and ship without touching infrastructure.
- **~$3.2–5M USD asset value** delivered at 5–8x lower cost than the consultancy alternative; per-DB run cost competitive with AWS RDS.
- Two architect-and-lead platform rewrites in two distinct domains — a business-facing CRM and an infrastructure DBaaS.
- **8,000+ production releases with zero incidents** during the CRM parallel-run migration.
- Two senior-management funding decisions secured on my recommendation, three years apart (2023 platform rewrite; 2026 team expansion).
- Consistent top-performer / role-model year-end ratings throughout HSBC career.
- Active internal technical blogger — 5 blogs in 5 months, each grounded in shipped code.

---

## EDUCATION

**Bachelor of Engineering — Computer Science**

---

## WHY THIS ROLE

ClickHouse's Postgres initiative is built on the same philosophy I have been executing for four years: put the developer first and make the database invisible. My PgaaS platform does this at 1,001+ databases — automated failover, zero-downtime upgrades, dynamic credentials, full lifecycle automation. I am the engineer who built that, not someone who administered it. The technical scope ClickHouse describes — control-plane services in Go/TypeScript, cluster lifecycle automation, observability, deployment safety — is exactly the work I have shipped. I am ready to bring that same DX-first, hands-free design thinking to a platform that operates at cloud scale.
