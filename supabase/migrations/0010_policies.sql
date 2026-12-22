-- The policies at /policies, and the 29 that were already on the site.
--
-- The text is Markdown, exactly as it is typed or uploaded in the CMS. The site
-- reads it into a fixed set of shapes and never turns it into HTML, so nothing
-- in a file can run on a visitor's page — see app/lib/legal/markdown.ts.
--
-- The table and its contents are one migration on purpose. The site shows its
-- own committed copy until this table exists, so a table created empty would
-- leave /policies blank until the second half was run.

begin;

create table public.policies (
  id            uuid primary key default gen_random_uuid(),

  -- The address, /policies/<slug>. Fixed once created: the editor does not
  -- offer to change it, because contracts and emails link to these pages.
  slug          text not null unique
                  check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),

  -- The ids in app/lib/legal/catalog.ts.
  category      text not null
                  check (category in ('security-it', 'data-protection', 'people-workplace', 'ethics-responsibility')),

  name          text not null check (length(name) between 1 and 80),
  title         text not null check (length(title) between 1 and 120),
  description   text not null default '' check (length(description) <= 160),

  -- As shown on the page, e.g. "22 June 2026". Text rather than a date because
  -- some documents give a month, or nothing.
  version       text not null default '' check (length(version) <= 20),
  updated       text not null default '' check (length(updated) <= 40),
  owner         text not null default '' check (length(owner) <= 80),

  -- [{ label, value }], the "Document details" at the foot of the page.
  details       jsonb not null default '[]'::jsonb,

  body          text not null default '' check (length(body) <= 100000),

  status        text not null default 'draft'
                  check (status in ('draft', 'published')),

  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create trigger policies_touch_updated_at
  before update on public.policies
  for each row execute function public.touch_updated_at();

-- ── Access ───────────────────────────────────────────────────────────────
-- Visitors read published policies only; a signed-in editor does everything.

alter table public.policies enable row level security;

create policy "published policies are world readable"
  on public.policies for select
  to anon
  using (status = 'published');

create policy "signed-in editors manage every policy"
  on public.policies for all
  to authenticated
  using (true)
  with check (true);

-- Said outright because newer Supabase projects do not grant it by default.
grant select on public.policies to anon;
grant select, insert, update, delete on public.policies to authenticated;

-- ── The policies already on the site ─────────────────────────────────────

insert into public.policies
  (slug, category, name, title, description, version, updated, owner, details, body, status)
values
  (
    'access-control-policy', 'security-it', 'Access Control',
    'Access Control Policy',
    'Simtec Consult - Access Control Policy',
    '1.1', '22 June 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "All staff"}, {"label": "Related to", "value": "Cyber Essentials"}, {"label": "Next review due", "value": "2026-09-22"}]'::jsonb,
    $policy$## Purpose

Access to company systems must be approved, role-based, and removed when no longer needed.

## Policy

Each person must use their own named account. Shared user or administrator accounts must not be used for business systems.

Accounts are created only when there is a business need and Director approval. Access must be limited to the systems needed for the person's role.

When someone leaves, their accounts must be removed or disabled from relevant systems, including Google Workspace, GitHub, AWS, Cloudflare, Asana, and other business services. Tokens, SSH keys, app passwords, and active sessions must also be revoked where relevant.

Administrator access must be approved by a Director, recorded, protected with MFA where available, and removed when no longer needed.

BYOD laptops and desktops must use a normal day-to-day account and a separate local administrator account where administrator rights are needed.

Administrator accounts or credentials must only be used for administrative tasks, not everyday browsing, email, or normal work.

## Review

Administrator access is reviewed at least annually and when staff roles, projects, or systems change.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-06-22 | Policy Manager | Clarified separate local administrator account requirement for BYOD devices. | 2026-09-22 |
| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'acceptable-use-policy', 'security-it', 'Acceptable Use',
    'Acceptable Use Policy',
    'Simtec Consult - Acceptable Use Policy',
    '1.0', '3 June 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "All staff, contractors, company systems, cloud services, customer systems, and devices used for company work"}, {"label": "Related to", "value": "Cyber Essentials, Access Control Policy, Remote and BYOD Working Policy, Data Protection and Retention Policy"}, {"label": "Next review due", "value": "2026-09-03"}]'::jsonb,
    $policy$## Purpose

This policy sets simple rules for acceptable use of Simtec systems, data, devices, cloud services, and customer systems.

## Policy

Staff and contractors must use company and customer systems for authorised business purposes only.

Users must:

- protect company and client data;
- use named accounts and keep credentials private;
- use MFA where available;
- store work data only in approved locations;
- follow customer access rules when using customer systems;
- keep work devices secure, updated, and locked when not in use;
- report suspected incidents, lost devices, suspicious access, or exposed secrets promptly.

Users must not:

- share passwords, MFA tokens, passkeys, SSH keys, API keys, or other secrets;
- bypass security controls without Director approval;
- use unsupported, pirated, or unapproved software for company work;
- store client data in personal accounts or unapproved services;
- deliberately access data, systems, repositories, or customer environments without a business need;
- use company systems for unlawful, harmful, abusive, or reputationally damaging activity.

Personal use of devices used for BYOD work must not weaken the device or put company/client data at risk. Devices must not be rooted, jailbroken, or deliberately weakened where used for company work.

## Review

This policy is reviewed at least annually and when systems, working practices, or customer obligations materially change.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-06-03 | Policy Manager | Created acceptable use policy for staff, contractors, cloud services, BYOD devices, and customer systems. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'ai-use-policy', 'security-it', 'AI Use',
    'AI Use Policy',
    'Simtec Consult - AI Use Policy',
    '1.0', '', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "All staff, contractors, software development, documents, customer work, and company data"}, {"label": "Related to", "value": "Data Protection and Retention Policy, Secure Software Development Policy, Supplier and Cloud Service Security"}]'::jsonb,
    $policy$Policy

Last reviewed: 2026-06-03

Next review due: 2026-09-03

## Purpose

This policy sets rules for using AI tools safely and responsibly in Simtec work.

## Policy

AI tools may be used to support drafting, research, coding, debugging, review, summarisation, and operational work where the use is appropriate and does not breach confidentiality, data protection, customer obligations, or security requirements.

Staff and contractors must not enter confidential client data, personal data, secrets, passwords, tokens, API keys, SSH keys, private keys, production data, unpublished customer information, or commercially sensitive information into AI tools unless a Director has approved the tool and use case.

AI-generated content must be reviewed before use. The person using the output remains responsible for correctness, security, licensing, confidentiality, and suitability.

AI-generated code must be treated like any other code contribution. It must be reviewed, tested where appropriate, checked for security-sensitive behaviour, and must not introduce secrets, unsupported dependencies, licence concerns, or unverified claims.

AI tools used for business work should be approved or recorded where they materially process company or customer data. Supplier, data protection, and customer contract requirements must be considered before using AI tools with non-public information.

AI may be used to review policy documents, registers, and tasks, but it must not invent evidence, approvals, incidents, signatures, certification details, or completed actions.

## Review

This policy is reviewed at least annually and when AI tools, customer obligations, data processing, or relevant UK guidance changes.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-06-03 | Policy Manager | Created AI use policy for company documents, software development, customer work, and data handling. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'approved-software-and-cloud-services-policy', 'security-it', 'Approved Software and Cloud Services',
    'Approved Software and Cloud Services Policy',
    'Simtec Consult - Approved Software and Cloud Services Policy',
    '1.1', '22 June 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "All staff"}, {"label": "Related to", "value": "Cyber Essentials"}, {"label": "Next review due", "value": "2026-09-22"}]'::jsonb,
    $policy$## Purpose

Simtec must know which software and cloud services are used for company work and ensure they meet Cyber Essentials expectations.

## Policy

Staff must use approved software and cloud services for company work. Unapproved, unsupported, or unlicensed software must not be used.

Current approved cloud services include AWS Lightsail, Cloudflare, GitHub, Google Workspace, Asana, LinkedIn, Pipedrive, Xero, and Passwd.

Google Workspace web apps are the approved office applications for creating organisational data.

Approved application sources are Apple App Store, Google Play Store, trusted signed Linux repositories, official vendor sources, and supported browser/application auto-update channels.

Work applications and approved sources must be recorded in the software inventory.

Self-hosted external services such as Dokploy, Uptime Kuma, and Beszel must be recorded, have a business owner, and require MFA or passwordless authentication where supported.

New software or cloud services must have a business need and Director approval before use. MFA must be enabled where available.

## Review

The software and cloud service inventory is reviewed at least annually and when staff introduce or remove services.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-06-22 | Policy Manager | Clarified approved application inventory and self-hosted external service controls. | 2026-09-22 |
| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'asset-and-change-management-policy', 'security-it', 'Asset and Change Management',
    'Asset and Change Management Policy',
    'Simtec Consult - Asset and Change Management Policy',
    '1.0', '3 June 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "company systems, cloud services, servers, software, customer applications"}, {"label": "Related to", "value": "Cyber Essentials"}, {"label": "Next review due", "value": "2026-09-03"}]'::jsonb,
    $policy$## Purpose

Simtec must understand the devices, services, servers, software, repositories, and material configuration changes that affect company and customer security.

## Policy

Simtec must maintain proportionate inventories for BYOD laptops, desktops and mobile devices, cloud services and SaaS tools, AWS Lightsail servers, self-hosted services, work software, browsers, malware protection, repositories, and deployment tooling where material to customer delivery.

Inventories may be kept in operational systems outside this repository. They should record enough detail to support Cyber Essentials scoping, access reviews, vulnerability management, incident response, and recovery.

Device records should include user, device type, operating system, approval status, update confirmation, firewall and malware protection confirmation, and review date.

Cloud service records should include service name, purpose, owner or administrator, users and administrators, data processed, MFA status, and review date.

Server and self-hosted service records should include host or instance name, provider, operating system, hosted services, exposed ports, authentication method, update method, owner or administrator, backup or recovery approach, and review date.

Material changes must be planned, approved, and recorded at a level proportionate to risk. This includes new cloud services, production servers, exposed firewall rules, authentication or administrator access changes, production deployment changes, significant platform upgrades, and backup or monitoring changes for customer systems.

Change records may be kept in tickets, pull requests, commit history, supplier admin logs, or operational notes. Higher-risk changes should record what changed, why, who approved or performed it, when it changed, rollback or recovery approach, and any security review or testing completed.

Emergency changes may be made without full prior review where needed to contain an incident, restore service, or fix a high-risk vulnerability. The reason, action, impact, and follow-up review must be recorded afterwards.

## Review

Inventories and material change records are reviewed at least annually and when assets or services materially change.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'backup-and-business-continuity-policy', 'security-it', 'Backup and Business Continuity',
    'Backup and Business Continuity Policy',
    'Simtec Consult - Backup and Business Continuity Policy',
    '1.0', '3 June 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "business systems, source code, customer applications, recovery processes"}, {"label": "Related to", "value": "Cyber Essentials"}, {"label": "Next review due", "value": "2026-09-03"}]'::jsonb,
    $policy$## Purpose

Simtec must be able to recover from cyber incidents, supplier outages, device loss, accidental deletion, and operational disruption.

## Policy

Recovery work should prioritise safety and legal obligations, customer systems with contractual or production impact, identity and email, source control and deployment access, finance and business administration systems, and lower-impact internal services.

Backups or equivalent recovery options must be considered for customer application data hosted by Simtec, important company documents, source code and repository configuration, deployment and infrastructure configuration, business-critical SaaS data where export or recovery is available, and password manager recovery arrangements.

Not every system requires a separate backup if the supplier provides suitable resilience and recovery, but the recovery approach must be understood.

Backups must be protected from unauthorised access, use MFA where supported, be stored separately from the primary system where practical, avoid reliance on a single device, use encryption where available, be retained only as long as needed, and be deleted securely when no longer required.

Removable backup media must not be left connected when not in use.

Material backups or recovery processes must be reviewed or tested at least annually and after material changes. Testing may include restoring a file, confirming repository access and branch history, testing database restore to a safe environment, checking supplier export, or reviewing recovery steps.

If ransomware or destructive activity is suspected, do not overwrite known-good backups. Preserve evidence where safe, isolate affected systems, rotate credentials from a clean device, confirm backup integrity before restore, and rebuild compromised systems where appropriate.

## Review

Backup and continuity arrangements are reviewed at least annually, after material hosting changes, and after significant incidents or restore failures.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'cyber-governance-policy', 'security-it', 'Cyber Governance',
    'Cyber Governance Policy',
    'Simtec Consult - Cyber Governance Policy',
    '1.0', '3 June 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "directors, employees, contractors"}, {"label": "Related to", "value": "Cyber Essentials, UK Government Cyber Governance Code of Practice"}, {"label": "Next review due", "value": "2026-09-03"}]'::jsonb,
    $policy$## Purpose

Simtec Consult Ltd manages cyber security as a business risk, not only a technical issue. This policy sets out director-level ownership, oversight, and review expectations.

## Policy

The Director is responsible for setting cyber security expectations, approving material policies and exceptions, and ensuring Cyber Essentials controls remain in place through the certification year.

Cyber risks must be reviewed when they could materially affect customer delivery, hosted services, company or client data, legal obligations, Cyber Essentials certification, reputation, or commercial operations.

Security work should prioritise identity and access, customer applications and hosting, source code and deployment, business cloud services, backups and recovery, and compliance with Cyber Essentials and UK data protection law.

Staff and contractors must understand the security responsibilities relevant to their role, including remote working, MFA, password manager use, secure handling of client data and secrets, phishing awareness, incident reporting, and secure development.

At least annually, the Director must review the policy register, Cyber Essentials scope, cloud service register, device/server/software inventories, supplier security risks, backup and restore evidence, incidents, open risks, and exceptions.

Exceptions to security policy must be approved by a Director, time limited where practical, and recorded with the reason, affected system or supplier, risk, compensating controls, and review date.

## Review

This policy is reviewed annually, after significant incidents, and when Cyber Essentials, NCSC, IASME, ICO, or relevant UK Government guidance materially changes.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'firewall-management-policy', 'security-it', 'Firewall Management',
    'Firewall Management Policy',
    'Simtec Consult - Firewall Management Policy',
    '1.1', '22 June 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "All staff"}, {"label": "Related to", "value": "Cyber Essentials"}, {"label": "Next review due", "value": "2026-09-22"}]'::jsonb,
    $policy$## Purpose

Firewalls reduce unnecessary exposure of devices, servers, and cloud-hosted services to the internet.

## Policy

Simtec does not operate an office network or organisation-owned routers. In scope are device software firewalls, AWS Lightsail firewalls, Cloudflare controls, and host firewall rules where used.

Staff devices must keep the operating system software firewall enabled where available. Firewall settings must be protected by local account passwords and a separate local administrator account where administrator rights are needed. Custom rules or app exceptions may only be added for a business need and with Director approval.

AWS, Cloudflare, and server firewall changes must be made by authorised administrators only. Rules must be limited to required services and removed when no longer needed.

Public web applications may allow HTTP and HTTPS. SSH must use key-based access. Database access must be restricted to known IP addresses where exposed.

Firewall administration must not be exposed directly to the internet. Cloud firewall administration must use named accounts protected with MFA.

## Review

Firewall rules are reviewed at least annually and when services change. The review checks open ports, source restrictions, admin protection, and old rules.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-06-22 | Policy Manager | Clarified local administrator protection for BYOD firewall settings. | 2026-09-22 |
| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'incident-and-compromise-response-policy', 'security-it', 'Incident and Compromise Response',
    'Incident and Compromise Response Policy',
    'Simtec Consult - Incident and Compromise Response Policy',
    '1.0', '3 June 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "All staff"}, {"label": "Related to", "value": "Cyber Essentials"}, {"label": "Next review due", "value": "2026-09-03"}]'::jsonb,
    $policy$## Purpose

Security concerns must be reported and handled quickly to reduce harm to Simtec, staff, and customers.

## Policy

Staff must report suspected compromise, malware, lost devices, suspicious access, leaked secrets, or unusual account activity to a Director as soon as possible.

For suspected account compromise, Simtec must reset affected passwords, revoke active sessions, revoke tokens, rotate related secrets or keys, check logs, and confirm MFA is enabled.

For suspected administrator compromise, access keys and passwords must be rotated immediately and active sessions invalidated.

For device compromise, the device must stop being used for company work until reviewed and cleared or rebuilt.

Incidents must be recorded with the date, affected systems, action taken, and any follow-up tasks.

Where required, the Director decides whether customers, suppliers, insurers, regulators, or IASME/NCSC breach contacts should be notified.

## Review

This policy is reviewed after any significant incident and at least annually.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'malware-protection-policy', 'security-it', 'Malware Protection',
    'Malware Protection Policy',
    'Simtec Consult - Malware Protection Policy',
    '1.1', '22 June 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "All staff"}, {"label": "Related to", "value": "Cyber Essentials"}, {"label": "Next review due", "value": "2026-09-22"}]'::jsonb,
    $policy$## Purpose

Company devices must be protected against malware using suitable built-in protection, anti-malware software, or trusted application sources.

## Policy

Windows devices must use Microsoft Defender Antivirus. macOS devices must keep Apple's built-in malware protections enabled. Android and iOS devices must use vendor security protections and app store controls.

Linux devices must install software only from trusted signed package repositories or official vendor sources. Unsigned or untrusted applications must not be used for company work.

Mobile apps used for company work must be installed only from the Apple App Store or Google Play Store.

Supported browsers must keep malicious-site protection enabled, such as Google Safe Browsing, Microsoft Defender SmartScreen, Safari fraudulent website warnings, or equivalent controls.

Malware protection must stay updated and block or quarantine malware when detected.

## Review

Malware protection is reviewed at least annually and when devices or operating systems change.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-06-22 | Policy Manager | Tightened Windows malware protection and mobile app-source wording to match Cyber Essentials answers. | 2026-09-22 |
| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'passwords-and-mfa-policy', 'security-it', 'Passwords and MFA',
    'Passwords and MFA Policy',
    'Simtec Consult - Passwords and MFA Policy',
    '1.0', '3 June 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "All staff"}, {"label": "Related to", "value": "Cyber Essentials"}, {"label": "Next review due", "value": "2026-09-03"}]'::jsonb,
    $policy$## Purpose

Passwords and MFA protect access to company systems, cloud services, and administrator functions.

## Policy

Staff must use unique passwords for work accounts. Passwords must not be reused across services.

Where configurable, password-based accounts must use at least 12 characters with no maximum length. Common-password blocking should be enabled where the service supports it.

Staff should use Passwd for company password management and generated passwords where practical.

MFA must be enabled for cloud service users and administrators where available. This includes AWS, Google Workspace, Asana, LinkedIn, Cloudflare, GitHub, Pipedrive, Xero, and Passwd.

Where passkeys or passwordless authentication are available and appropriate, they may be used.

If a password or account may be compromised, staff must report it to a Director immediately. The affected password must be reset, sessions and tokens revoked, logs checked, related secrets or keys rotated, and MFA confirmed before access is restored.

## Review

Password and MFA requirements are reviewed at least annually and when cloud services change.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'remote-and-byod-working-policy', 'security-it', 'Remote and BYOD Working',
    'Remote and BYOD Working Policy',
    'Simtec Consult - Remote and BYOD Working Policy',
    '1.1', '22 June 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "All staff"}, {"label": "Related to", "value": "Cyber Essentials"}, {"label": "Next review due", "value": "2026-09-22"}]'::jsonb,
    $policy$## Purpose

Simtec Consult Ltd works remotely and uses approved cloud services. This policy sets the minimum security rules for staff devices used for company work.

## Policy

Staff may use personal devices for company work only when those devices are supported, secure, and kept up to date.

Devices used for company work must:

- use a supported operating system;
- receive security updates;
- apply high-risk or critical security updates within 14 days;
- use a screen lock with password, PIN, or biometrics;
- keep the operating system firewall enabled where available;
- use malware protection or trusted app-source controls;
- use a normal day-to-day account and a separate local administrator account where admin rights are needed;
- avoid unapproved, unsigned, or unsupported software for company work.

Administrator accounts or credentials must be used only for administrator tasks such as installing software or changing device settings. They must not be used for everyday browsing, email, or normal work.

Staff connect directly to approved cloud services over the internet using MFA-protected accounts. Simtec does not operate an office LAN or corporate VPN.

Home ISP routers are privately owned or ISP supplied and are outside the Cyber Essentials scope. Staff must still keep home internet access reasonably secure and report concerns that may affect company work.

## Review

The Director reviews BYOD requirements at least annually and when staff, devices, or Cyber Essentials requirements change.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-06-22 | Policy Manager | Clarified separate local administrator account and admin-use rules for BYOD devices. | 2026-09-22 |
| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'secure-configuration-policy', 'security-it', 'Secure Configuration',
    'Secure Configuration Policy',
    'Simtec Consult - Secure Configuration Policy',
    '1.0', '3 June 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "All staff"}, {"label": "Related to", "value": "Cyber Essentials"}, {"label": "Next review due", "value": "2026-09-03"}]'::jsonb,
    $policy$## Purpose

Devices, servers, and cloud services must be configured to reduce avoidable security risk.

## Policy

Default passwords must be changed before devices, servers, or services are used for work.

Unneeded software, services, browser extensions, cloud apps, and accounts must be removed or disabled.

Only necessary user accounts may remain on devices, servers, and cloud services. Guest accounts and shared accounts must not be used for business systems.

Devices must lock when not in use and require password, PIN, or biometrics to unlock.

Features that allow downloaded or imported files to run automatically without user authorisation must be disabled or not used.

AWS Lightsail servers should run only the services required for the hosted application or monitoring tool.

## Review

Secure configuration is reviewed at least annually and when systems or services change.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'secure-software-development-policy', 'security-it', 'Secure Software Development',
    'Secure Software Development Policy',
    'Simtec Consult - Secure Software Development Policy',
    '1.0', '3 June 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "software development, maintenance, deployment, customer application work"}, {"label": "Related to", "value": "Cyber Essentials, UK Government Software Security Code of Practice"}, {"label": "Next review due", "value": "2026-09-03"}]'::jsonb,
    $policy$## Purpose

Simtec develops and maintains software for customers. This policy sets secure design, source control, secrets, dependency, build, deployment, and maintenance expectations.

## Policy

Projects should consider security from the start, including authentication, authorisation, least privilege, data minimisation, personal data protection, secure defaults, secrets management, logging, dependency risk, backup and restore needs, and customer security requirements.

GitHub is used for source control. Controls must include named accounts, MFA, role-based repository access, access limited to project need, prompt access removal, no secrets committed to repositories, and branch protection or review controls where appropriate for project risk.

Secrets include passwords, API keys, tokens, SSH keys, private keys, and deployment credentials. Secrets must be stored in approved password, secret, or environment management tooling, not committed to source control, limited to minimum access, rotated if exposed or no longer needed, and separated between development, staging, and production where practical.

Projects should use supported dependencies from trusted sources. High-risk or critical dependency vulnerabilities must be reviewed and fixed promptly based on risk. Where software is in Cyber Essentials scope, high-risk and critical fixes should be prioritised within 14 days.

Build and deployment systems must use named accounts, MFA where available, least-privilege deployment access, protected production credentials, and access review when staff, contractors, or projects change.

Security review should be proportionate to project risk. This may include code review for authentication, authorisation and data handling changes, dependency scanning, configuration review, exposed port review, admin route review, cloud permission review, and manual testing of sensitive workflows.

Where Simtec supplies or maintains software for customers, it must communicate security-relevant release notes, required customer configuration changes, known vulnerability remediation steps, incident or breach notifications required by contract or law, and end-of-support warnings where relevant.

Unsupported software, dependencies, or hosting used in customer or internal systems must be assessed, upgraded, replaced, retired, or recorded as accepted risk by a Director.

## Review

This policy is reviewed annually and when development, hosting, deployment, or customer support processes materially change.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'security-update-policy', 'security-it', 'Security Update',
    'Security Update Policy',
    'Simtec Consult - Security Update Policy',
    '1.0', '3 June 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "All staff"}, {"label": "Related to", "value": "Cyber Essentials"}, {"label": "Next review due", "value": "2026-09-03"}]'::jsonb,
    $policy$## Purpose

Supported and updated software reduces exposure to known vulnerabilities.

## Policy

Operating systems, browsers, applications, server software, and cloud services used for company work must be supported by a supplier that provides security updates.

High-risk or critical security updates for operating systems and software must be installed within 14 days of release.

Automatic updates must be enabled where supported. Windows, macOS, iOS, Android, browsers, and AWS server security updates should use automatic updates where practical.

Linux desktop updates must be checked regularly and high-risk or critical security updates applied within 14 days.

Unsupported software must not be used for company work. If unsupported software is found, it must be removed or replaced with a supported alternative.

## Review

Update arrangements are reviewed at least annually and when devices, software, or servers change.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'supplier-and-cloud-service-security-policy', 'security-it', 'Supplier and Cloud Service Security',
    'Supplier and Cloud Service Security Policy',
    'Simtec Consult - Supplier and Cloud Service Security Policy',
    '1.1', '3 August 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "suppliers, SaaS tools, cloud platforms, contractors, customer platforms"}, {"label": "Related to", "value": "Cyber Essentials, UK GDPR"}, {"label": "Next review due", "value": "2026-11-03"}]'::jsonb,
    $policy$## Purpose

Simtec relies on cloud services, SaaS tools, hosting providers, customer platforms, and some external parties. This policy sets approval, review, and access expectations.

## Policy

New suppliers or cloud services must be approved by a Director before use for Simtec or customer data.

Cloud services used to host primary customer application data must support storage in a UK or EEA region unless a different location is agreed with the customer in writing. Other supplier processing locations and international transfers must be identified and addressed where applicable.

Approval should consider business purpose, data processed or stored, whether personal data is involved, authentication and MFA support, access control and administrator model, security update responsibilities, backup and export options, data location or international transfer risk, contract or data processing terms, exit plan, and deletion approach.

Simtec must maintain a cloud services register showing service name, purpose, owner or administrator, users and administrators, data processed, MFA status, supplier security evidence where available, legal entity or certification scope, review date, and exit notes where relevant.

All cloud services that store or process Simtec data are in scope for Cyber Essentials and must not be excluded.

Approved suppliers and cloud services should support named accounts, MFA for users and administrators where available, least-privilege access, secure password or passwordless authentication, encryption in transit, encryption at rest where available, security update management, prompt user removal, audit logs where appropriate, and data export or recovery where practical.

Supplier or contractor access must be limited to the approved purpose, time-bound where practical, granted through named accounts, protected by MFA where available, removed promptly when work ends, and reviewed when suppliers, projects, or responsibilities change.

Shared credentials must be avoided. Where unavoidable, they must be stored in the approved password manager and rotated when access changes.

Where a supplier processes personal data for Simtec, appropriate contract terms or data processing terms must be in place. Where Simtec uses a customer-provided platform, staff must follow customer access and data handling instructions unless they conflict with legal or security obligations.

Supplier security incidents that may affect Simtec or customer data must be handled under policies/incident-response-and-personal-data-breach-plan.md.

## Review

Material suppliers and cloud services are reviewed at least annually and when suppliers, services, access, contracts, or data processing change.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-08-03 | Policy Manager | Added supplier selection requirements supporting the approved UK or EEA default location for primary customer application data. | 2026-11-03 |
| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'customer-data-and-security-overview', 'data-protection', 'Customer Data and Security Overview',
    'Customer Data and Security Overview',
    'Simtec Consult Ltd - Customer Data and Security Overview',
    '1.0', '3 August 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Next review due", "value": "2026-09-03"}]'::jsonb,
    $policy$## About This Document

This overview explains the general measures Simtec Consult Ltd uses to protect customer data when delivering software development and IT consultancy services.

It is an assurance summary, not a contract or a guarantee that every listed system is used for every customer. The relevant contract, data processing agreement, and service processing schedule define the actual processing, hosting, retention, recovery, and notification commitments for each customer.

If a customer needs different or additional terms for application data that Simtec is building, hosting, supporting, or accessing, these can be discussed and negotiated during project discovery, contracting, or controlled project change. This may include data residency, approved suppliers, access, encryption, environment separation, retention, deletion, backups, recovery targets, security testing, incident notification, or AI-tool restrictions. A requirement becomes binding only when the parties record and agree it in the contract, statement of work, data processing schedule, or change record.

## Company And Certification

Simtec Consult Ltd is a small UK-based software development and IT consultancy. The whole organisation is certified to Cyber Essentials.

- Certificate ID: 34f01667-07cb-49b5-a593-b9fac1be082a
- Certified on: 17 June 2026
- Valid to: 17 June 2027
- Certification body: URM
- Scheme issuer: The IASME Consortium Ltd

Cyber Essentials supports Simtec's baseline technical security controls. It does not replace service-specific contractual, privacy, resilience, or application-security commitments.

## Our Data Protection Role

Simtec may act in different roles depending on the work:

- as a processor when handling personal data on a customer's documented instructions; or
- as a controller for Simtec's own business administration, customer contacts, contracts, billing, recruitment, and legal obligations.

The applicable role, purposes, data categories, people affected, and duration must be recorded in the service processing schedule.

The applicable contract, statement of work, privacy information, or accompanying customer communication provides the data protection contact for the engagement.

## Where Customer Data Is Stored

Customer data is stored only in approved systems needed for the relevant service. Depending on the engagement, these may include:

- customer-controlled systems;
- cloud infrastructure managed by Simtec for customer applications;
- managed database and object or file storage used by those applications;
- approved source control and deployment services;
- approved business communication and document services; and
- approved project, support, security, logging, or monitoring services.

Where Simtec hosts a customer application, its application data, database records, uploaded files, generated files, logs, and supporting configuration may be held in Simtec-managed cloud infrastructure. Simtec uses that data only to provide, secure, support, recover, and maintain the agreed service, or to meet documented legal or contractual obligations.

Primary customer application data, including database records and application files, is hosted in UK or EEA regions unless a different location is agreed with the customer in writing. Some approved suppliers may process account, support, security, traffic, or service metadata elsewhere using applicable data protection and international transfer safeguards.

Access is limited to authorised people and services with a project or operational need. Application data and files remain subject to the agreed access, retention, backup, return, and deletion arrangements throughout the service and when it ends.

Staff should avoid storing customer data locally unless there is a clear business need and must remove local copies when they are no longer required.

This overview deliberately uses provider-neutral descriptions so it remains accurate when supported infrastructure changes. The current applicable suppliers are recorded in the customer subprocessor information. Any customer requirement for a particular provider, location, architecture, or restriction must be agreed in the service processing schedule or contract before it becomes a commitment.

## Access Control

Simtec's general access controls include:

- named user and administrator accounts;
- access limited by role, project, and business need;
- Director approval for administrator access;
- multi-factor authentication for cloud service users and administrators where available;
- separate use of local administrator credentials for administrative tasks;
- prompt removal of accounts, sessions, tokens, keys, and access when no longer required; and
- periodic and change-triggered access reviews.

Customer-provided systems remain subject to the customer's access instructions and technical controls unless these conflict with legal or security obligations.

## Devices And Remote Working

Simtec works remotely and permits approved bring-your-own-device working. Devices used for company work must use supported operating systems, security updates, screen locks, firewalls, malware protection or trusted application-source controls, and separate administrator use where needed.

Customer-specific restrictions on local storage, device encryption, remote wipe, disposal, or use of customer-managed devices can be agreed in the contract or service processing schedule. Simtec must not claim that a control applies unless it is implemented and recorded for the service.

## Encryption And Secrets

Simtec requires secure transport and at-rest protection where provided and appropriate to the selected service. Credentials, API keys, tokens, SSH keys, private keys, and deployment secrets must be kept out of source control and stored in approved password, secret, or environment-management tooling.

The service processing schedule must confirm the actual encryption controls for production data, backups, logs, repositories, staff devices, and administrative access. Simtec will not claim that all customer data is encrypted at rest until this has been verified for the relevant service.

## Secure Software Development

Software projects use proportionate security controls based on project risk and customer requirements. These may include:

- security consideration during design;
- named source-control accounts, MFA where available, and project-based repository access;
- code or change review;
- separation and protection of development, staging, and production secrets;
- supported dependencies from trusted sources;
- dependency, configuration, permission, exposed-port, and sensitive-workflow review;
- controlled build and deployment access; and
- communication of security-relevant releases, remediation steps, and end-of-support warnings.

The statement of work or service schedule should identify mandatory testing, review, vulnerability remediation, and production-data restrictions for the particular project.

Customer-specific development and application-data requirements should be agreed early enough to influence architecture, supplier selection, delivery time, and cost. Later requirements may be handled through the agreed change-control process.

## Suppliers And Subprocessors

New suppliers and cloud services require Director approval before use for Simtec or customer data. Reviews consider the data involved, access controls, MFA, security responsibilities, backup and export options, data location, international transfers, contract terms, exit, and deletion.

Only suppliers that process personal data for the relevant customer service should be listed as that customer's subprocessors. Applicable subprocessors, locations, transfer arrangements, and change-notification terms must be recorded in the customer agreement or service schedule.

## International Transfers

The service processing schedule must state whether personal data is transferred or made accessible outside the UK. Where applicable, it must identify the relevant destination, UK adequacy coverage, contractual safeguard, and any required transfer risk assessment or data protection test.

Simtec must complete and retain the relevant supplier and transfer review before making a customer-facing transfer commitment.

## Retention, Return And Deletion

Customer data must not be kept longer than needed for the agreed service, legal obligations, dispute handling, security, support, or another documented purpose. When it is no longer needed, Simtec must return, delete, or anonymise it as appropriate to the system and customer instructions.

The service processing schedule must define:

- active-service retention;
- retention after contract termination;
- application database, file, repository, ticket, communication, export, and log retention;
- deletion from primary systems;
- backup expiry or deletion; and
- any legally required exceptions.

## Backup And Recovery

Backups or equivalent recovery methods are considered for customer application data hosted by Simtec, source code, deployment and infrastructure configuration, and other material systems. Recovery arrangements are protected from unauthorised access and reviewed or tested at least annually and after material changes.

The relevant service schedule must state the verified backup frequency, retention, separation, encryption, recovery point objective, recovery time objective, restore-test approach, and any exclusions. No recovery target applies unless it is agreed for the particular service.

## Security Incidents And Personal Data Breaches

Simtec maintains an incident response and personal data breach process covering reporting, triage, containment, investigation, recovery, notification decisions, and lessons learned.

Where Simtec processes personal data for a customer, it will notify the customer without undue delay after becoming aware of a personal data breach affecting that data and will provide reasonable information and cooperation to help the customer meet its obligations.

The contract or service schedule should identify the notification contact, any agreed initial-notification target, the information to be supplied as it becomes available, and update expectations.

The applicable contract, statement of work, or accompanying customer communication provides the monitored security incident contact for the engagement.

## AI Tools

Staff and contractors must not enter confidential customer data, personal data, secrets, production data, or commercially sensitive information into AI tools unless the Director has approved the tool and use case and the relevant confidentiality, supplier, data protection, and customer requirements have been addressed.

Any customer-specific restriction on AI-assisted work must be recorded in the contract or statement of work.

## Customer Requests

Customers may request the applicable processing schedule, subprocessor list, Cyber Essentials certificate details, or proportionate supporting information.

Customers should raise application-specific data handling or security requirements during project discovery or as soon as they arise. Simtec will assess feasibility, risk, supplier limitations, delivery impact, and cost before the parties agree the requirement in writing.

The applicable proposal, contract, statement of work, or accompanying customer communication provides the assurance contact for the engagement.

## Change Control

Customer-specific commitments are controlled by the relevant contract, statement of work, processing schedule, or agreed change record.
$policy$,
    'published'
  ),
  (
    'customer-subprocessor-list', 'data-protection', 'Customer Subprocessor List',
    'Customer Subprocessor List',
    'Simtec Consult Ltd - Customer Subprocessor List',
    '1.0', '3 August 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Next review due", "value": "2026-09-03 and whenever suppliers or processing change"}]'::jsonb,
    $policy$## Purpose And Scope

This document is the controlled template for producing a customer-facing subprocessor list. A supplier is a customer subprocessor only where it processes personal data on Simtec's behalf in delivering the relevant customer service.

Before use, the Director must verify the supplier legal entity, service, data, location, transfer mechanism, contract or DPA position, and whether the supplier applies to the customer. Delete non-applicable rows rather than presenting every Simtec business supplier as a customer subprocessor.

If a customer requires a particular hosting location, prohibits a supplier, or requires approval before a supplier is used, Simtec can assess and negotiate that requirement during project discovery, contracting, or controlled project change. It becomes applicable only when agreed in writing. Supplier restrictions may affect architecture, available features, delivery time, resilience, or cost.

## Candidate Customer Delivery Subprocessors

| Supplier and legal entity | Service and purpose | Customer personal data | Processing or hosting location | International transfer basis | DPA / contract status | Applies to this customer |
| --- | --- | --- | --- | --- | --- | --- |
| Amazon Web Services entity to be confirmed | AWS Lightsail hosting for customer applications and self-hosted operational tools | Customer application data, logs, and infrastructure metadata as configured for the service | Region and support-access locations to be confirmed | Adequacy or safeguard to be confirmed | Director to confirm | Yes / No |
| Cloudflare entity to be confirmed | DNS, proxy/CDN, traffic security, and access controls where Simtec manages the domain or service | IP addresses, traffic and security metadata, customer domain data, and any content processed by the configured service | Service configuration and processing locations to be confirmed | Adequacy or safeguard to be confirmed | Director to confirm | Yes / No |
| GitHub entity to be confirmed | Source control, issue tracking, CI/CD, and repository access | Source code, issues, project metadata, account data, and customer technical information included in repositories | Data residency and support-access locations to be confirmed | Adequacy or safeguard to be confirmed | Director to confirm | Yes / No |
| Google Workspace provider entity to be confirmed | Authorised email, calendar, documents, and file storage | Customer contacts, communications, documents, and other information intentionally stored in Workspace | Data region and support-access locations to be confirmed | Adequacy or safeguard to be confirmed | Director to confirm | Yes / No |
| Asana provider entity to be confirmed | Project and task management where used for the engagement | Project tasks, customer or project metadata, and contact information | Processing locations to be confirmed | Adequacy or safeguard to be confirmed | Director to confirm | Yes / No |

Add any customer support, logging, monitoring, analytics, error tracking, database, email delivery, payment, AI, deployment, or specialist contractor service that processes customer personal data. Do not assume that self-hosted software is a separate subprocessor; confirm whether its vendor receives telemetry, support data, or remote access.

## Business Suppliers Not Automatically Customer Subprocessors

These suppliers appear in Simtec's internal cloud-service register but should not be listed as a customer subprocessor unless the particular engagement causes them to process customer personal data on Simtec's behalf.

| Supplier / service | Normal internal purpose | Customer-facing decision required |
| --- | --- | --- |
| LinkedIn | Business networking and account management | Include only if customer personal data is deliberately processed through the service for the engagement. |
| Pipedrive | CRM and sales relationship management | Address Simtec's controller processing in its privacy information; include as a customer subprocessor only if used to deliver the contracted processing. |
| Xero | Accounting and finance | Address business-contact and billing processing in Simtec's privacy information; do not normally treat it as an application-service subprocessor. |
| Passwd | Company password and secrets management | Assess whether personal data is processed for the service and whether disclosure is required; do not expose credential details. |

## Customer Change Notification

Notification method: **Director to confirm, for example a maintained webpage, customer email notice, or contract notice.**

Notice period before adding or replacing a subprocessor: **Director and contract to confirm.**

Customer objection route and assessment process: **Director to confirm.**

## Verification Checklist

- Confirm the exact contracting legal entity.
- Confirm whether the supplier is a processor for the relevant customer service.
- Confirm the categories of personal data and people affected.
- Confirm primary storage region and any remote support or onward-processing locations.
- Confirm UK adequacy coverage or the contractual safeguard and any required transfer risk assessment.
- Confirm Article 28-equivalent terms and security evidence.
- Confirm deletion, export, incident notification, and supplier-change arrangements.
- Confirm the entry matches the customer contract and service architecture.

## Customer Use

Before distribution, each selected entry must be verified for the customer and service. Completion and distribution of a customer-specific list does not approve an unverified supplier or change Simtec's supplier-approval process.
$policy$,
    'published'
  ),
  (
    'data-processing-agreement-and-schedule', 'data-protection', 'Data Processing Agreement and Schedule',
    'Data Processing Agreement and Schedule',
    'Simtec Consult Ltd - Data Processing Agreement And Service Schedule',
    '1.0', '3 August 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Next review due", "value": "2026-09-03"}]'::jsonb,
    $policy$> This is a reusable contract template, not legal advice. Complete every applicable field and check it against the main agreement, the actual service, current UK data protection law, and any customer terms before signature.

## Parties And Agreement

This Data Processing Agreement is between:

1\. **Customer legal name, company number and address to be completed** (the **Customer**); and

2\. **Simtec Consult Ltd, company number and registered address to be completed** (**Simtec**).

It forms part of **the agreement, order, statement of work, or effective date to be completed** (the **Main Agreement**).

For the processing described in Schedule 1, the Customer is the controller and Simtec is the processor unless Schedule 1 expressly records a different lawful role. Terms such as controller, processor, personal data, processing, personal data breach and data subject have the meanings given by applicable UK data protection law.

If this agreement conflicts with the Main Agreement on the protection of personal data, **order of precedence to be confirmed**.

## 1. Documented Instructions

Simtec will process personal data only:

- to provide the services described in the Main Agreement and Schedule 1;
- on the Customer's documented instructions; or
- where UK law requires the processing, in which case Simtec will inform the Customer before processing unless the law prohibits this.

The Customer is responsible for ensuring its instructions and disclosure of personal data to Simtec comply with applicable law. Simtec will tell the Customer if, in its reasonable opinion, an instruction infringes applicable data protection law and may pause the affected processing while the parties resolve the concern.

The parties may agree different or additional application-data requirements during project discovery, contracting, or controlled project change. Simtec will assess feasibility, security, supplier limitations, delivery impact, and cost before accepting them. They apply only when recorded in the Main Agreement, statement of work, this agreement and its schedules, or an agreed change record.

## 2. Confidentiality And Personnel

Simtec will ensure that people authorised to process the personal data:

- are subject to an appropriate duty of confidence;
- receive access only where needed for the services; and
- are informed of the security and data handling responsibilities relevant to their work.

## 3. Security

Taking account of the nature of the processing, available technology, implementation cost, and risks to people, Simtec will maintain appropriate technical and organisational measures. The measures applying to the service must be completed in Schedule 2.

Simtec will not materially reduce the overall security of the agreed service during the processing without informing the Customer where the change materially affects the Customer's risk or contractual requirements.

## 4. Subprocessors

The Customer gives **specific / general written authorisation - select one** for Simtec to use the subprocessors listed in Schedule 3.

Where general authorisation applies, Simtec will give the Customer **notice period and notification method to be completed** before adding or replacing a subprocessor, so the Customer has a reasonable opportunity to object on data protection grounds.

Simtec will:

- carry out proportionate checks before appointing a subprocessor;
- put written data protection terms in place that provide an equivalent level of protection for the relevant personal data;
- remain responsible to the Customer for the subprocessor's performance of those obligations; and
- make current subprocessor information available by **method to be completed**.

If the parties cannot resolve a reasonable objection, the available mitigation, service change, or termination rights are **to be completed or governed by the Main Agreement**.

## 5. International Transfers

Unless Schedule 1 records a different location agreed by the parties, Simtec will host primary customer application data, including database records and application files, in UK or EEA regions. This does not prevent approved suppliers from processing account, support, security, traffic, or service metadata elsewhere where a lawful transfer mechanism and appropriate safeguards apply.

Simtec will not initiate a restricted transfer of the personal data except:

- on the Customer's documented instructions; and
- where a lawful UK transfer mechanism applies.

Schedule 3 must identify known processing locations and the applicable adequacy coverage, UK International Data Transfer Agreement, UK Addendum, binding corporate rules, exception, or other lawful mechanism. Where required, the responsible party will complete and retain a proportionate transfer risk assessment or data protection test.

The parties' responsibilities for transfer documentation and supplementary measures are **to be completed**.

## 6. Data Subject Requests

Taking account of the nature of the processing, Simtec will provide reasonable assistance for the Customer to respond to requests from people exercising their data protection rights.

Unless legally authorised or required to respond directly, Simtec will refer a request relating to Customer-controlled personal data to the Customer without undue delay. Customer request contact: **to be completed**.

Any fees permitted for exceptional or additional assistance must be agreed under the Main Agreement before work begins where practicable.

## 7. Personal Data Breaches

Simtec will notify the Customer without undue delay after becoming aware of a personal data breach affecting the personal data processed under this agreement.

Initial notification target, if contractually agreed: **to be completed; do not promise a fixed period unless operationally achievable**.

As information becomes available, Simtec will provide reasonable details of:

- the nature of the breach;
- the affected systems, data, and people or approximate numbers where known;
- likely consequences;
- containment, investigation, and remediation measures; and
- the Simtec contact for follow-up.

Simtec will provide reasonable cooperation to support the Customer's assessment and legally required notifications. Notification by Simtec is not an admission of fault or liability.

Customer security contact: **to be completed**.

Simtec security contact: **Director to confirm a monitored route**.

## 8. Compliance Assistance

Taking account of the nature of processing and information available to Simtec, Simtec will provide reasonable assistance with:

- security-of-processing assessments;
- personal data breach notifications and communications;
- data protection impact assessments; and
- prior consultation with the ICO where required.

The scope, timing, confidentiality, and permitted fees for substantial additional assistance are governed by **the Main Agreement or terms to be completed**.

## 9. Return And Deletion

At the end of the relevant services, Simtec will, at the Customer's choice and subject to the completed Schedule 1:

- return the personal data in an agreed reasonably available format; and/or
- delete or anonymise the personal data and existing copies.

This does not require deletion where UK law requires retention. Data may remain in protected backups until expiry under the agreed backup-retention cycle, provided it is not restored for ordinary use and remains subject to this agreement.

The Customer must request any return before **period to be completed**. Active-system deletion period, backup expiry, deletion method, and any exceptions must be specified in Schedule 1.

## 10. Information, Audits And Inspections

Simtec will make available information reasonably necessary to demonstrate compliance with the processor obligations applying to the services. Evidence may include current certifications, approved policy summaries, supplier information, questionnaire responses, or other proportionate materials.

Audit arrangements, including notice, frequency, confidentiality, non-disruption, use of independent auditors, security restrictions, allocation of costs, and treatment of other customers' information, are **to be completed or governed by the Main Agreement**.

Simtec will inform the Customer if it believes an audit instruction infringes applicable data protection law.

## 11. Records And Regulatory Cooperation

Simtec will maintain records required of it as a processor and cooperate with the ICO where legally required. Sensitive security, personnel, customer, or incident evidence may be supplied in a controlled manner or through an independent assurance mechanism rather than by unrestricted disclosure.

## 12. Liability, Term And General Terms

This agreement continues while Simtec processes the personal data for the Customer. Liability, indemnities, governing law, jurisdiction, termination, and notices are governed by **the Main Agreement or replacement wording to be legally reviewed**.

## Signatures

| For the Customer | For Simtec Consult Ltd |
| --- | --- |
| Name: | Name: |
| Title: | Title: Director |
| Signature: | Signature: |
| Date: | Date: |

\# Schedule 1 - Processing Details

Complete this schedule separately for each materially different service or project.

Use this schedule to record any negotiated customer requirements that differ from Simtec's standard operating approach. Requirements that affect architecture, hosting location, suppliers, backup, recovery, testing, access, retention, deletion, incident notification, or AI use should be agreed before the affected design or delivery decision where practicable.

| Item | Agreed detail |
| --- | --- |
| Service / project | To be completed |
| Subject matter | To be completed |
| Nature and purpose | To be completed |
| Processing activities | Collection / access / hosting / storage / development / support / migration / deletion - select and describe |
| Duration | To be completed |
| Categories of people | To be completed |
| Categories of personal data | To be completed |
| Special category or criminal-offence data | None unless expressly described and approved here |
| Customer instructions | Main Agreement, statement of work, support requests, and other documented instructions to be identified |
| Hosting and storage requirements | Primary customer application data hosted in UK or EEA regions unless a different location is agreed here. Add any provider, geographic, architecture, or endpoint restrictions. |
| Permitted access locations | To be completed, including any remote support access outside the UK |
| Local device processing | Prohibited / permitted subject to confirmed controls - select and describe |
| Production data in development or test | Prohibited unless expressly approved / alternative rule to be completed |
| Active-service retention | To be completed |
| Logs, tickets, communications, and repository retention | To be completed |
| Return format and request period | To be completed |
| Primary-system deletion after termination | To be completed |
| Backup expiry or deletion | To be completed |
| Legal or contractual retention exceptions | To be completed |
| Customer rights-request contact | To be completed |
| Customer incident contact | To be completed |
| Simtec incident contact | Director to confirm monitored route |
| Customer-specific AI restriction | To be completed |
| Other negotiated customer requirements | To be completed, including any delivery, cost, or supplier dependencies |

\# Schedule 2 - Technical And Organisational Measures

Select, verify, and describe the measures that actually apply. Delete generic text that is not true for the service.

## Governance And Personnel

- Director-owned security and data protection policies.
- Whole-organisation Cyber Essentials certification valid to 17 June 2027.
- Confidentiality obligations for authorised personnel.
- Security responsibilities and incident reporting requirements.
- Supplier, risk, access, and policy review processes.

Additional or service-specific measures: **to be completed**.

## Identity And Access

- Named accounts and access based on role, project, and business need.
- Director approval and recording of administrator access.
- MFA for cloud users and administrators where available.
- Separate use of administrator credentials for administrative tasks.
- Removal or revocation of accounts, sessions, keys, tokens, and access when no longer needed.

Service-specific access model and review cadence: **to be completed**.

## Data Protection And Encryption

- Approved systems and data-minimisation requirements.
- Secure transport and at-rest protection as verified for the selected service.
- Secrets kept out of source control and held in approved secret-management locations.
- Local copies avoided and deleted when no longer needed.

Encryption protocols, provider controls, key ownership, device encryption, backup encryption, and exceptions: **to be completed**.

## Device And Endpoint Security

- Supported operating systems and software.
- High-risk or critical security updates within 14 days.
- Screen locks, device firewalls, malware protection or trusted application-source controls.
- Separate local administrator use where needed.

Full-disk encryption, remote wipe, device verification, disposal, and local customer-data rule: **Director to confirm**.

## Software Development And Change

- Project-limited source-control and deployment access.
- Protected secrets and separation between environments where practical.
- Supported dependencies and risk-based remediation.
- Proportionate code, configuration, permission, and sensitive-workflow review.
- Recorded material and higher-risk changes.

Required peer review, automated scanning, security testing, production-data restrictions, remediation targets, and release controls: **to be completed**.

## Hosting And Network Security

- Approved hosting and cloud services.
- Restricted firewall rules and administrator access.
- Key-based SSH where used.
- Database access restricted where exposed.
- Supported server software and security updates.

Architecture, tenancy, ports, administrative path, monitoring, logging, and service-specific controls: **to be completed in a controlled attachment if sensitive**.

## Backup, Availability And Recovery

- Protected backup or equivalent recovery arrangements where verified for the service.
- Annual and change-triggered review or testing for material recovery processes.
- Incident recovery process, including clean restore and credential rotation where appropriate.

Backup frequency, retention, separation, encryption, RPO, RTO, restore-test date or cadence, and exclusions: **to be completed**.

## Incident Management

- Prompt internal reporting and Director-led triage.
- Containment, investigation, recovery, notification assessment, and lessons learned.
- Incident and breach records maintained outside the public policy repository.

Customer notification target, contacts, update cadence, and report expectations: **to be completed**.

\# Schedule 3 - Approved Subprocessors And Transfers

Copy only verified, applicable entries from customer-subprocessor-list.md.

| Subprocessor legal entity | Service and purpose | Personal data | Processing locations | Transfer mechanism | Customer authorisation date |
| --- | --- | --- | --- | --- | --- |
| To be completed | To be completed | To be completed | To be completed | To be completed | To be completed |

\# Customer Completion And Review Record

| Date | Reviewer | Review | Outcome |
| --- | --- | --- | --- |
| To be completed | Director | Operational accuracy and consistency with internal policy | Pending |
| To be completed | Legal reviewer or recorded Director decision | UK data protection and contractual suitability | Pending |
| To be completed | Customer / contract owner | Service-specific schedule and contacts | Pending |
$policy$,
    'published'
  ),
  (
    'data-protection-and-retention-policy', 'data-protection', 'Data Protection and Retention',
    'Data Protection and Retention Policy',
    'Simtec Consult - Data Protection and Retention Policy',
    '1.3', '3 August 2026', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "employees, contractors, company systems, client data"}, {"label": "Related to", "value": "Cyber Essentials, UK GDPR, Data Protection Act 2018, Data (Use and Access) Act 2025"}, {"label": "Next review due", "value": "2026-10-03"}]'::jsonb,
    $policy$## Purpose

Simtec must protect personal data and business data in line with UK GDPR, the Data Protection Act 2018, ICO accountability expectations, customer obligations, and Cyber Essentials security controls.

## Policy

Staff and contractors must use personal data only for approved business purposes, collect and retain only what is needed, keep data accurate where Simtec is responsible for it, store data only in approved systems, protect data with access controls, MFA and encryption where available, and report suspected loss, unauthorised access, or accidental disclosure promptly.

Company and client data must be stored only in approved locations such as Google Workspace, approved GitHub repositories, AWS-hosted customer or internal systems, approved customer systems, and approved business cloud services. Staff should avoid local storage of client data unless there is a clear business need, and must delete local copies when no longer required.

Where Simtec hosts a customer application, primary application data, including database records and application files, must be hosted in UK or EEA regions unless a different location is agreed with the customer in writing. Approved suppliers may process account, support, security, traffic, or service metadata elsewhere only where applicable data protection and international transfer requirements are addressed.

Access to personal data must be granted only for a business need, limited by role and project, removed promptly when no longer needed, protected by named accounts and MFA where available, and reviewed when roles, projects, or suppliers change.

Simtec should maintain proportionate records of material personal data processing where it acts as controller or processor. Records should cover purpose, data categories, systems or suppliers, customer or data owner, retention expectation, access groups, and international transfer considerations.

Simtec must provide a way for people to make data protection complaints. Complaints must be acknowledged within 30 days, investigated without undue delay, kept updated where needed, and closed by telling the person the outcome.

Requests to exercise data protection rights, including access, rectification, erasure, restriction, portability, objection, and not being subject to solely automated decisions, must be recorded, checked for identity and authority where needed, assessed promptly, and answered within the applicable UK GDPR deadline. Where Simtec acts as processor, the request must be referred to the relevant customer/controller without undue delay unless Simtec is authorised to respond.

Data must not be kept longer than needed. Accounting, tax, finance, contract and commercial records are generally retained for 6 years unless a longer legal or contractual reason applies. Customer project records, support correspondence, source code, deployment history, recruitment data, security logs, and incident records must be retained only for proportionate business, legal, contractual, audit, support, or lessons-learned reasons.

When data is no longer needed, Simtec must delete, anonymise, or return it using a method appropriate to the system. This may include deleting cloud files, removing local project data, deleting database exports, revoking shared links, and removing repository, deployment, or support access.

New systems, suppliers, and customer features that involve personal data should consider data minimisation, access control, auditability, security updates, backups, secure deletion, and whether a data protection impact assessment is needed.

Suspected personal data breaches must be handled under policies/incident-response-and-personal-data-breach-plan.md.

## Review

This policy is reviewed annually, when processing changes materially, and after significant data incidents.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-08-03 | Policy Manager | Added the approved default commitment to host primary customer application data in UK or EEA regions, with written customer agreement required for a different location and safeguards for other supplier processing. | 2026-10-03 |
| 2026-07-03 | Policy Manager | Added concise data-subject-rights handling because the weekly review found a material UK GDPR process gap for a firm handling customer and CRM personal data. | 2026-10-03 |
| 2026-06-22 | Policy Manager | Added ICO data protection complaints handling requirements. | 2026-09-22 |
| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'incident-response-and-personal-data-breach-plan', 'data-protection', 'Incident Response and Personal Data Breach Plan',
    'Incident Response and Personal Data Breach Plan',
    'Simtec Consult - Incident Response and Personal Data Breach Plan',
    '1.1', '', 'Director',
    '[{"label": "Status", "value": "Approved"}, {"label": "Applies to", "value": "employees, contractors, company systems, customer systems administered by Simtec, personal data handled by"}]'::jsonb,
    $policy$Simtec

Related to: Cyber Essentials, UK GDPR, Data Protection Act 2018

Last reviewed: 2026-07-03

Next review due: 2026-10-03

## Purpose

This plan defines how Simtec identifies, contains, investigates, recovers from, and learns from cyber security incidents and personal data breaches.

## What To Report

Staff and contractors must report suspected incidents promptly to a Director. Reportable events include lost or stolen work devices, suspected account compromise, unexpected MFA prompts, malware, exposed secrets or SSH keys, client data sent to the wrong recipient, unauthorised access, exposed private repositories or databases, critical vulnerabilities, backup failures affecting recovery, and supplier breaches affecting Simtec or customer data.

## Severity

| Severity | Description | Examples |
| --- | --- | --- |
| Critical | Active compromise, major customer impact, high-risk personal data breach, or loss of core services. | Ransomware, production data exfiltration, administrator account takeover. |
| High | Material risk requiring urgent containment but limited confirmed impact. | Leaked deployment key, exploited server vulnerability, lost device with client data. |
| Medium | Security event needing investigation and remediation. | Phishing click without confirmed compromise, suspicious login blocked by MFA. |
| Low | Minor event or near miss. | Spam, failed login noise, misconfiguration caught before exposure. |

## Response Process

The Director or nominated responder must triage the incident by recording the date and time, identifying affected systems, users, customers and data, assigning severity, preserving evidence, and deciding immediate containment actions.

Containment may include resetting passwords, revoking sessions and tokens, disabling accounts, removing public access, blocking IP addresses or firewall rules, isolating affected servers or devices, pausing deployments, and contacting suppliers or customers.

Investigation should establish what happened, when it started and was detected, affected systems and data, whether personal data was involved, whether customer, ICO, NCSC, police, insurer, or contractual notification is required, root cause, and corrective actions.

Recovery may include restoring from clean backups, rebuilding servers or services, applying vulnerability fixes, rotating secrets, re-enabling access only after checks, monitoring for recurrence, and confirming customer-facing services are working.

After a material incident, Simtec must record timeline, impact, root cause, actions taken, notifications made, preventive improvements, and any policy or control changes needed.

## Personal Data Breach Assessment

A personal data breach is a security incident causing accidental or unlawful destruction, loss, alteration, unauthorised disclosure of, or access to personal data.

For suspected personal data breaches, Simtec must assess the type and volume of personal data, number and type of affected people, sensitivity, whether data was encrypted or otherwise protected, likely harm, and whether affected people need advice or support.

If a breach is likely to result in a risk to people's rights and freedoms, Simtec must report it to the ICO without undue delay and, where feasible, within 72 hours of becoming aware of it. If the breach is likely to result in a high risk to affected people, Simtec must inform them without undue delay. Decisions not to report must be documented.

Where Simtec processes personal data for a customer/controller, Simtec must notify that customer/controller without undue delay after becoming aware of a personal data breach affecting that data, so the customer can meet its own legal and contractual duties.

## Incident Records

Simtec must keep an incident and breach log recording reference number, date/time reported, reporter, severity, affected systems or suppliers, data affected, actions taken, notification decisions, owner, closure date, and lessons learned.

## Review

This plan is reviewed annually and after significant incidents, personal data breaches, or near misses.

## Review History

| Date | Reviewer | Description | Next review due |
| --- | --- | --- | --- |
| 2026-07-03 | Policy Manager | Added processor-to-controller breach notification because the weekly review found a material gap for customer systems and personal data handled as processor. | 2026-10-03 |
| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |
$policy$,
    'published'
  ),
  (
    'equality-diversity-and-inclusion-policy', 'people-workplace', 'Equality, Diversity and Inclusion',
    'Equality, Diversity and Inclusion Policy',
    'EQUALITY, DIVERSITY AND INCLUSION POLICY – SIMTEC CONSULT',
    '1.0', '26 August 2026', 'Joseph O’Sullivan, Managing Director',
    '[{"label": "Next review date", "value": "26 August 2027"}, {"label": "Approval status", "value": "Approved"}]'::jsonb,
    $policy$Simtec Consult Limited is committed to providing an inclusive working environment and equal opportunities in employment and business relationships. We value difference, make decisions fairly and do not tolerate unlawful discrimination, harassment, victimisation or bullying.

## 1. SCOPE AND LEGAL FRAMEWORK

This policy applies to directors, employees, workers, applicants, consultants, contractors and others working with Simtec. It covers recruitment, pay, benefits, development, allocation of work, performance, promotion, conduct, termination and dealings with customers and suppliers. It supports compliance with the Equality Act 2010.

## 2. PROTECTED CHARACTERISTICS

Simtec will not unlawfully discriminate because of age, disability, gender reassignment, marriage or civil partnership, pregnancy or maternity, race (including colour, nationality and ethnic or national origin), religion or belief, sex or sexual orientation. We also seek to avoid unfair treatment arising from working pattern, caring responsibilities, socio-economic background or other irrelevant factors.

## 3. OUR COMMITMENTS

Simtec will:

- make employment and contracting decisions using objective, role-relevant criteria;
- use inclusive language and avoid unnecessary barriers in recruitment and work allocation;
- consider and implement reasonable adjustments for disabled people and those with physical or mental health conditions;
- provide fair access to information, support, development and progression;
- maintain a working environment free from harassment, sexual harassment, bullying and victimisation;
- address concerns promptly and protect people from retaliation for raising them.

## 4. REMOTE WORKING AND ACCESSIBILITY

Because Simtec operates predominantly remotely, managers must consider accessibility of digital tools, meetings, communications and home-working arrangements. Adjustments may include changes to equipment, software, communication methods, hours, workload, duties, meeting formats or travel requirements, subject to individual need and reasonableness.

## 5. RESPONSIBILITIES AND CONDUCT

The Managing Director has overall responsibility for this policy. Managers must apply it consistently, consider adjustments and respond to concerns. Everyone covered by the policy must treat others with dignity and respect and must not encourage, participate in or ignore discriminatory conduct.

## 6. RAISING CONCERNS

Employees should raise employment concerns with the Managing Director using the appropriate grievance or informal resolution route. Serious wrongdoing or systemic breaches may be reported under the Whistleblowing Policy. Contractors and applicants may raise concerns directly with the Managing Director. Complaints will be handled fairly, sensitively and as confidentially as practicable.

## 7. MONITORING AND REVIEW

Simtec will review recruitment, complaints, adjustments and other relevant information proportionately to identify barriers or recurring issues. Personal information will be handled in accordance with data protection requirements. This policy will be communicated at induction and reviewed at least annually.

## APPROVAL

Approved by: Joseph O’Sullivan, Managing Director

Signature:

Date: 26 August 2026
$policy$,
    'published'
  ),
  (
    'health-and-safety-policy', 'people-workplace', 'Health and Safety',
    'Health and Safety Policy',
    'HEALTH AND SAFETY POLICY – SIMTEC CONSULT',
    '1.0', '26 August 2026', 'Joseph O’Sullivan, Managing Director',
    '[{"label": "Next review date", "value": "26 August 2027"}, {"label": "Approval status", "value": "Approved"}]'::jsonb,
    $policy$Simtec Consult Limited is committed to protecting the health, safety and welfare of employees, workers, contractors, customers, visitors and others who may be affected by our activities. We will manage risks proportionately and comply with the Health and Safety at Work etc. Act 1974 and other applicable requirements.

## 1. STATEMENT OF INTENT

Simtec will provide and maintain, so far as reasonably practicable, safe working arrangements, suitable equipment, appropriate information and instruction, consultation, welfare arrangements and competent support. Health and safety is considered alongside service quality, security and commercial decisions.

## 2. RESPONSIBILITIES

### 2.1 Overall responsibility

Joseph O’Sullivan, Managing Director, has overall and final responsibility for health and safety, approves this policy and ensures that appropriate resources and arrangements are available. Joseph O’Sullivan is also the responsible person for deciding and making reports under the Reporting of Injuries, Diseases and Dangerous Occurrences Regulations 2013 (RIDDOR).

### 2.2 Day-to-day co-ordination

Marc Rayner, Head of Operations, is the day-to-day Health and Safety Lead. He co-ordinates risk assessments, advises on controls, follows up actions and supports implementation and review. Contact: 07810 897639 / marc.rayner@kevinedward.co.uk.

### 2.3 Workers

All workers must take reasonable care of themselves and others, co-operate with Simtec, follow instructions and customer-site rules, use equipment correctly, report hazards and incidents promptly and avoid intentionally misusing safety equipment or controls.

## 3. RISK ASSESSMENT AND CONSULTATION

Simtec will maintain proportionate risk assessments covering its actual activities and review the risk-assessment register at least every six months, after a significant change or incident, and when there is reason to believe an assessment is no longer valid. Findings and actions will be communicated to affected workers. Workers may raise concerns or suggestions directly with the Managing Director or Health and Safety Lead.

## 4. HOME WORKING AND DISPLAY SCREEN EQUIPMENT

Simtec operates predominantly through home working and approved remote locations. Regular display screen equipment users must complete a DSE and home-working assessment, maintain a suitable workstation, take appropriate breaks and report discomfort, equipment defects or changes in circumstances. Simtec will review concerns and provide reasonable equipment, guidance or adjustments where appropriate.

## 5. OCCUPATIONAL HEALTH, STRESS AND FATIGUE

Occupational health, mental health and work-related stress are managed under the Stress and Mental Wellbeing at Work Policy. Fatigue, workload, working hours, isolation, travel and individual health needs will be considered in risk assessment and work planning. Reasonable adjustments and qualified external advice will be obtained where appropriate.

## 6. BUSINESS TRAVEL AND DRIVING

Travel must be planned to minimise fatigue and unnecessary risk. Drivers must be licensed, insured for business use where required, fit to drive and use a roadworthy vehicle. Mobile phones must not be used hand-held while driving. Workers must stop, rest, delay or rearrange travel if tired, unwell, affected by medication or unsafe conditions. Rail or overnight accommodation should be considered where it reduces risk.

## 7. CLIENT PREMISES AND CONSTRUCTION SITES

Simtec does not normally carry out construction work, make construction deliveries, install physical equipment or interface with construction operations. Attendance at client premises is generally limited to meetings, discovery, training, consultation or software support. Workers must follow visitor arrangements, inductions, access restrictions, emergency procedures and reasonable PPE requirements. Any proposed activity beyond normal visitor or office-based work must be assessed and approved in advance.

## 8. EQUIPMENT, ELECTRICAL SAFETY AND WELFARE

Work equipment must be suitable, maintained and used as instructed. Defective equipment must be taken out of use and reported. Workers must visually check leads, chargers and equipment and must not undertake electrical repairs unless competent and authorised. Home workers must maintain reasonable lighting, ventilation, temperature, space and welfare arrangements and report material concerns.

## 9. FIRST AID, EMERGENCIES AND LONE WORKING

Home workers should use normal household emergency services and maintain access to basic first-aid supplies. At customer premises, the host’s emergency and first-aid arrangements apply. Remote workers must maintain agreed communication and contact arrangements. Additional lone-working controls will be considered where work location, timing or personal circumstances create increased risk.

## 10. INCIDENTS, NEAR MISSES AND RIDDOR

All work-related accidents, injuries, ill-health concerns, dangerous occurrences and near misses must be reported promptly to the Managing Director and Health and Safety Lead and recorded. Immediate medical or emergency needs take priority. Simtec will investigate proportionately, preserve relevant information, implement corrective actions and determine whether a RIDDOR or other notification is required.

## 11. CONTRACTORS AND SUPPLIERS

Contractors and suppliers must be competent for the work they perform and must co-operate with Simtec’s health and safety arrangements. Appointment and monitoring will be proportionate to risk. Where a contractor controls its own work, Simtec will confirm responsibilities, relevant information, interfaces and reporting routes.

## 12. INFORMATION, TRAINING AND MONITORING

Health and safety information will be provided at induction and when risks or arrangements change. Additional training or competent advice will be provided where required. The Managing Director and Health and Safety Lead will review incidents, assessments, actions, worker feedback and changes to work at least annually.

## 13. APPROVAL

Signed: Name: Joseph O’Sullivan

Title: Managing Director

Date: 26 August 2026
$policy$,
    'published'
  ),
  (
    'stress-and-mental-wellbeing-at-work-policy', 'people-workplace', 'Stress and Mental Wellbeing at Work',
    'Stress and Mental Wellbeing at Work Policy',
    'STRESS AND MENTAL WELLBEING AT WORK POLICY – SIMTEC CONSULT',
    '1.0', '26 August 2026', 'Joseph O’Sullivan, Managing Director',
    '[{"label": "Next review date", "value": "26 August 2027"}, {"label": "Approval status", "value": "Approved"}]'::jsonb,
    $policy$## 1. ABOUT THIS POLICY

Simtec Consult Limited is committed to protecting the health, safety and wellbeing of its staff. We recognise the importance of identifying and tackling the causes of work-related stress. We also recognise that personal stress, while unrelated to the workplace, can adversely affect the wellbeing of staff at work.

The purpose of this policy is to set out the measures we have in place to support the mental wellbeing of all our staff.

This policy does not form part of any contract of employment or other contract to provide services, and we may amend it at any time.

Any information provided to Simtec about an individual’s health will be processed in accordance with our Data Protection and Retention Policy. We recognise that such data is sensitive and will handle it confidentially.

## 2. WHO DOES THIS POLICY APPLY TO?

This policy applies to all employees, officers, consultants, self-employed contractors, casual workers, agency workers, volunteers and interns.

## 3. WHO IS RESPONSIBLE FOR THIS POLICY?

The Managing Director has overall responsibility for the effective operation of this policy. Day-to- day implementation is supported by the Health and Safety Lead. Suggestions for changes should be reported to either of them.

Questions about the day-to-day application of this policy should be referred to the relevant line manager, the Managing Director or the Health and Safety Lead in the first instance.

This policy will be reviewed annually by the Managing Director and Health and Safety Lead.

## 4. LEGAL OBLIGATIONS

We have a legal duty to take reasonable care to ensure that staff health is not put at risk by excessive pressures or demands arising from the way work is organised.

This policy takes account of our obligations under the Health and Safety at Work etc. Act 1974, Management of Health and Safety at Work Regulations 1999, Employment Rights Act 1996, Protection from Harassment Act 1997, Working Time Regulations 1998 and Equality Act 2010.

## 5. UNDERSTANDING STRESS AND MENTAL HEALTH

Stress is the adverse reaction people have to excessive pressures or demands placed on them. Stress is not an illness but, sustained over a period of time, it can lead to mental and/or physical illness.

Mental health describes our emotional, psychological and social wellbeing. It affects how we think, feel and act and how we cope with the normal pressures of everyday life. Positive mental health is rarely an absolute state because factors inside and outside work affect mental health, meaning that we move on a spectrum that ranges from good to poor mental health.

There is an important distinction between working under pressure and experiencing stress. Certain levels of pressure are acceptable and normal in every job. They can improve performance, enable individuals to meet their potential and provide a sense of achievement and job satisfaction. However, when pressure becomes excessive it produces stress and undermines mental health.

Pressures outside the workplace, whether arising from unexpected or traumatic events such as accidents, illness, bereavement, family breakdown or financial worries, can result in stress and poor mental health. They can also compound normal workplace pressures.

We recognise that individuals react to similar situations in different ways and that what triggers stress and poor mental health varies from person to person.

## 6. OUR APPROACH TO MENTAL WELLBEING IN THE WORKPLACE

Simtec will:

- promote a culture of open communication by providing formal and informal channels through which staff can raise concerns;
- take account of stress and mental wellbeing when planning and allocating workloads and provide opportunities to discuss these matters through regular one-to-one discussions;
- monitor working hours and additional work to help ensure staff are not overworking, and encourage staff to use their holiday entitlement;
- ensure that risk assessments include or specifically address work-related stress where appropriate;
- consider requests for flexible working in accordance with applicable law and business requirements;
- design change-management arrangements to minimise unnecessary uncertainty and stress where workplace reorganisation occurs;
- maintain procedures to address harassment, bullying, victimisation and other inappropriate behaviour;
- provide appropriate information and guidance to help staff recognise work-related stress and mental ill health and protect their own wellbeing and that of colleagues;
- consider appropriate external medical or occupational-health advice and reasonable workplace support for staff affected by, or absent because of, stress or mental ill health.

## 7. SUPPORTING THE IMPLEMENTATION OF THIS POLICY

### 7.1 All staff

All staff should familiarise themselves with this policy and act in accordance with its aims and objectives. Staff should plan and organise their work to meet personal and organisational objectives and co-operate with support, advice and guidance offered by line managers, the Managing Director or the Health and Safety Lead.

Anyone who experiences or becomes aware of a situation that may result in work-related stress or undermine mental wellbeing at work should raise the matter with their line manager, the Managing Director or the Health and Safety Lead.

### 7.2 Managers

Managers have a responsibility to recognise potential issues of work-related stress or mental ill health in the staff they manage and should seek appropriate advice if they have concerns. In particular, managers should:

- promote a culture of open communication;
- plan work effectively and provide constructive feedback on performance;
- ensure staff receive the information and training needed for their work;
- monitor workloads and reallocate work where reasonably necessary;
- ensure staff understand the standards of behaviour expected of them and others, and address behaviour that falls below those standards.

### 7.3 External information and urgent support

Help and information may also be obtained from a GP, NHS 111, Mind at www.mind.org.uk or Samaritans at www.samaritans.org. These external services are independent of Simtec.

If a member of staff is considered to be at serious and immediate risk of self-harm or harming others, action must be taken straight away. The matter should be referred to the Managing Director or Health and Safety Lead, who will seek appropriate medical advice where reasonably practicable. Every reasonable effort will be made to contact an emergency contact nominated by the individual. Where necessary, the emergency services will be called. The wellbeing of the individual and those around them will always be the first concern.

## 8. ADDRESSING WORK-RELATED STRESS

If you believe you are suffering from work-related stress, you should discuss this with your line manager in the first instance. If you feel unable to do so, you should contact the Managing Director or Health and Safety Lead.

Once an issue affecting health comes to our attention, we will discuss with the individual what steps can be taken. Those steps may include:

- reviewing the current role, responsibilities, workload and working hours, with temporary adjustments agreed and reviewed where appropriate;
- investigating concerns where stress may have been caused by bullying, harassment or other inappropriate behaviour;
- seeking medical advice, treatment or a medical report from an appropriate medical adviser, specialist or the individual’s GP, with appropriate consent;
- where the individual is absent through sickness, discussing an appropriate return-to-work programme and any reasonable adjustments.

## 9. ABSENCE DUE TO STRESS OR MENTAL ILL HEALTH

A person who is absent because of work-related stress or mental ill health should follow the sickness absence reporting procedure contained in their contract or otherwise communicated by Simtec.

In cases of prolonged or repeated absence, Simtec may apply an appropriate sickness absence or capability process, taking account of medical advice and its duties under the Equality Act 2010.

## 10. CONFIDENTIALITY

Information about stress, mental health and mental wellbeing is highly sensitive. Every member of staff must observe the high level of confidentiality required when dealing with such information, whether supporting a colleague or otherwise involved in the operation of a workplace policy or procedure. A breach of confidentiality may give rise to disciplinary or contractual action.

There are occasions when information may need to be shared, including:

- where steps are needed to address work-related stress, such as reallocating work within a team;
- where medical advice is required to support an individual or address concerns;
- where allegations of harassment, bullying or other misconduct require investigation or proceedings;
- where an individual presents an immediate danger to themselves or others.

Wherever possible, these matters will be discussed with the individual concerned before action is taken.

## 11. PROTECTION FOR THOSE REPORTING STRESS

Staff who report that they are suffering from work-related stress or mental ill health, support a colleague in making such a report, or participate in an investigation connected with this policy in good faith will be protected from intimidation or victimisation.

Anyone who believes they have been subjected to intimidation or victimisation should raise the matter with their line manager, the Managing Director or the Health and Safety Lead. A complaint may also be raised under the appropriate grievance procedure.

If, after investigation, a person is found to have provided false information in bad faith, they may be subject to disciplinary or contractual action.

## 12. REVIEW

The Managing Director and Health and Safety Lead will review this policy at least annually and following any significant concern, relevant legal change or material change to Simtec’s workforce or working arrangements.

## APPROVAL

Approved by: Joseph O’Sullivan, Managing Director

Signature:

Date: 26 August 2026
$policy$,
    'published'
  ),
  (
    'anti-corruption-and-bribery-policy', 'ethics-responsibility', 'Anti-Corruption and Bribery',
    'Anti-Corruption and Bribery Policy',
    'ANTI-CORRUPTION AND BRIBERY POLICY – SIMTEC CONSULT',
    '1.0', '26 August 2026', 'Joseph O’Sullivan, Managing Director',
    '[{"label": "Next review date", "value": "26 August 2027"}, {"label": "Approval status", "value": "Approved"}]'::jsonb,
    $policy$Simtec Consult Limited is committed to conducting business honestly, fairly and with integrity. We take a zero-tolerance approach to bribery and corruption and will maintain proportionate procedures designed to prevent bribery by our staff and anyone acting on our behalf.

## 1. PURPOSE AND SCOPE

This policy supports compliance with the Bribery Act 2010. It applies to directors, employees, workers, consultants, contractors, subcontractors, agents and other persons performing services for or on behalf of Simtec, in the United Kingdom or overseas.

Bribery includes offering, promising, giving, requesting or accepting a financial or other advantage with the intention of inducing or rewarding improper performance. It also includes bribery of foreign public officials.

## 2. RESPONSIBILITIES

The Managing Director has overall responsibility for this policy, for ensuring that bribery risks are considered and for approving higher-risk gifts, hospitality, appointments and transactions. Everyone covered by this policy must read it, act with integrity and report concerns promptly.

## 3. PROHIBITED CONDUCT

No person acting for Simtec may:

- offer, promise, give, request or accept a bribe, kickback or other improper advantage;
- make a facilitation payment, except where payment is necessary to protect immediate health or safety and is reported as soon as possible;
- use a third party to do anything that would be prohibited if done directly;
- make a political or charitable contribution to obtain an improper business advantage;
- retaliate against anyone who raises a genuine concern or refuses to participate in bribery.

## 4. GIFTS AND HOSPITALITY

Reasonable and proportionate gifts or hospitality may be offered or accepted only where they have a legitimate business purpose, are not intended to influence a decision, are permitted by the recipient’s rules and could withstand public scrutiny. Cash and cash-equivalent gifts are prohibited.

Any gift or hospitality with a value above £50, or any lower-value item that could create an actual or perceived conflict, requires prior written approval from the Managing Director. Approved and declined items must be recorded in the gifts and hospitality register. Repeated items from the same source must be considered cumulatively.

## 5. CONFLICTS, THIRD PARTIES AND PROCUREMENT

Actual or potential conflicts of interest must be disclosed to the Managing Director. Simtec will conduct proportionate checks before appointing agents, subcontractors or business partners, particularly where they will represent Simtec, deal with public bodies, operate in higher-risk jurisdictions or control payments. Contracts should include appropriate compliance obligations and termination rights where proportionate.

## 6. RECORDS, COMMUNICATION AND MONITORING

All invoices, expenses, gifts, hospitality, commissions and other transactions must be recorded accurately and completely. Off-book accounts, misleading descriptions and false documents are prohibited. This policy will be communicated at induction and refreshed in proportion to role and risk. Compliance and the gifts register will be reviewed at least annually.

## 7. REPORTING CONCERNS

Concerns should be raised promptly with the Managing Director or under the Whistleblowing Policy. Where the concern involves the Managing Director, it may be raised with Simtec’s external legal adviser using contact details issued separately. Reports will be handled sensitively and retaliation will not be tolerated.

## 8. BREACHES

A breach may result in disciplinary action, termination of a contractor or supplier relationship, recovery of losses and referral to the police or another authority where appropriate.

## 9. REVIEW

This policy will be reviewed at least annually and sooner following a relevant legal change, material incident or significant change to Simtec’s activities or supply chain.

## APPROVAL

Approved by: Joseph O’Sullivan, Managing Director

Signature:

Date: 26 August 2026
$policy$,
    'published'
  ),
  (
    'anti-slavery-and-human-trafficking-policy', 'ethics-responsibility', 'Anti-Slavery and Human Trafficking',
    'Anti-Slavery and Human Trafficking Policy',
    'ANTI-SLAVERY AND HUMAN TRAFFICKING POLICY – SIMTEC CONSULT',
    '1.0', '26 August 2026', 'Joseph O’Sullivan, Managing Director',
    '[{"label": "Next review date", "value": "26 August 2027"}, {"label": "Approval status", "value": "Approved"}]'::jsonb,
    $policy$Simtec Consult Limited is committed to acting ethically and with integrity in its business and supply chains. We do not tolerate slavery, servitude, forced or compulsory labour, child labour or human trafficking.

## 1. PURPOSE AND SCOPE

This policy applies to all directors, employees, workers, consultants, contractors, subcontractors, agents and suppliers. It supports the principles of the Modern Slavery Act 2015 and applies to Simtec’s UK and overseas business relationships.

## 2. OUR BUSINESS AND RISK PROFILE

Simtec is a small UK software development and consultancy business. Its supply chain principally includes specialist software development and consultancy resources, cloud and software providers, professional advisers, recruitment support, office equipment and occasional travel services. Risk is generally low, but overseas labour, labour intermediaries, opaque subcontracting and unusually low pricing may increase risk and require further review.

## 3. OUR REQUIREMENTS

Everyone working for or with Simtec must:

- work voluntarily and be free to leave employment or an engagement in accordance with lawful notice arrangements;
- not be required to pay recruitment fees or surrender identity documents as a condition of work;
- receive lawful pay and working conditions and be treated with dignity and respect;
- not use forced, trafficked, compulsory or child labour;
- report suspected exploitation or non-compliance promptly;
- co-operate with proportionate due diligence and provide accurate information about subcontracting and labour arrangements.

## 4. SUPPLIER AND SUBCONTRACTOR DUE DILIGENCE

Before appointing a supplier or subcontractor, Simtec will consider the location, service, use of labour, ownership and subcontracting chain, reputation and any identified warning signs. Higher- risk engagements may require identity and right-to-work checks, confirmation of employment arrangements, references, contractual warranties, policy evidence or further enquiry. Simtec may suspend or terminate a relationship where concerns are not resolved.

## 5. RECRUITMENT AND WORKING PRACTICES

Simtec will use reputable recruitment routes and will not knowingly engage workers through arrangements involving compulsory fees, withheld documents or coercion. Working hours and workloads must be reasonable, with concerns addressed under the Health and Safety Policy and Stress and Mental Wellbeing at Work Policy.

## 6. REPORTING AND PROTECTION

Anyone who knows or suspects that modern slavery may be occurring must report it to the Managing Director or use the Whistleblowing Policy. Where the concern involves the Managing Director, it may be raised with Simtec’s external legal adviser. Reports will be handled sensitively. No one will suffer retaliation for raising a genuine concern in good faith.

## 7. AWARENESS, MONITORING AND BREACHES

This policy will be issued to staff and relevant contractors. Targeted awareness or further checks will be provided where risk warrants it. Modern slavery risks, concerns, supplier due diligence and corrective actions will be reviewed at least annually. A breach may result in disciplinary action, termination and referral to an appropriate authority.

## APPROVAL

Approved by: Joseph O’Sullivan, Managing Director

Signature:

Date: 26 August 2026
$policy$,
    'published'
  ),
  (
    'slavery-and-human-trafficking-statement', 'ethics-responsibility', 'Slavery and Human Trafficking Statement',
    'Slavery and Human Trafficking Statement',
    'SLAVERY AND HUMAN TRAFFICKING STATEMENT – SIMTEC CONSULT',
    '1.0', '26 August 2026', 'Joseph O’Sullivan, Managing Director',
    '[{"label": "Next review date", "value": "26 August 2027"}, {"label": "Approval status", "value": "Approved"}]'::jsonb,
    $policy$This is Simtec Consult Limited’s voluntary slavery and human trafficking statement for the financial year ended 31 March 2026. Simtec is below the statutory turnover threshold for mandatory reporting, but publishes this statement to support transparency and responsible procurement.

## 1. ORGANISATION AND SUPPLY CHAIN

Simtec Consult Limited is a company incorporated in Wales under company number 13710785. We provide software development, digital systems and consultancy services, primarily to organisations operating in construction, infrastructure and environmental sectors. Services are delivered by a small core team and selected specialist contractors.

Our supply chain principally comprises specialist software development and consultancy resources, cloud hosting and software providers, professional advisers, recruitment support, office equipment and business travel services. Some specialist services may be supplied from outside the UK.

## 2. POLICIES AND GOVERNANCE

The Managing Director has overall responsibility for modern slavery risk. Simtec has adopted an Anti-Slavery and Human Trafficking Policy supported by its Whistleblowing Policy, Anti-Corruption and Bribery Policy, Health and Safety Policy and supplier and contractor controls.

## 3. RISK ASSESSMENT AND DUE DILIGENCE

Our direct modern slavery exposure is assessed as low because we provide professional and digital services and maintain direct relationships with a relatively small number of workers and suppliers. We recognise that risk may be higher where labour is supplied through intermediaries, work is subcontracted without visibility, services are delivered in higher-risk jurisdictions or commercial terms appear inconsistent with lawful pay and working conditions.

During the year, Simtec managed supplier risk through direct oversight of key relationships and contractual arrangements. A dedicated formal modern slavery audit was not completed. Following review, Simtec is formalising a risk-based due diligence process for new and higher-risk suppliers and subcontractors.

## 4. REPORTING AND REMEDIATION

Concerns may be raised with the Managing Director or through the Whistleblowing Policy. Where a concern involves the Managing Director, it may be raised with Simtec’s external legal adviser. Simtec will assess concerns promptly, protect reporters from retaliation, prioritise the safety of affected people and work with appropriate authorities or specialist organisations where necessary.

## 5. EFFECTIVENESS AND NEXT STEPS

No confirmed incident of modern slavery was reported to Simtec during the period covered by this statement. This does not constitute a guarantee that every tier of the supply chain is free from risk.

For the year ending 31 March 2027, Simtec intends to:

- communicate the Anti-Slavery and Human Trafficking Policy to staff and relevant contractors;
- record risk-based checks for new and higher-risk suppliers and subcontractors;
- introduce proportionate modern slavery clauses into relevant new contracts and renewals;
- record concerns, investigations and corrective actions;
- review this statement and the effectiveness of these measures annually.

## 6. APPROVAL

This voluntary statement was approved by the Board of Simtec Consult Limited on: 26 August 2026

Signed for and on behalf of Simtec Consult Limited:

Signature: Name: Joseph O’Sullivan

Title: Managing Director

Date: 26 August 2026
$policy$,
    'published'
  ),
  (
    'whistleblowing-policy', 'ethics-responsibility', 'Whistleblowing',
    'Whistleblowing Policy',
    'WHISTLEBLOWING POLICY – SIMTEC CONSULT',
    '1.0', '26 August 2026', 'Joseph O’Sullivan, Managing Director',
    '[{"label": "Next review date", "value": "26 August 2027"}, {"label": "Approval status", "value": "Approved"}]'::jsonb,
    $policy$Simtec Consult Limited encourages workers to speak up about suspected wrongdoing. Genuine concerns will be taken seriously, considered fairly and handled as confidentially as practicable. No one should suffer retaliation for making a protected disclosure or raising a genuine concern in good faith.

## 1. SCOPE

This policy applies to employees, officers, consultants, contractors, subcontractors, agency workers, casual workers and others working for or with Simtec. It is intended for concerns in the public interest and is not normally the correct route for a personal employment grievance unless the matter also involves wider wrongdoing.

## 2. WHAT MAY BE REPORTED

A concern may relate to:

- a criminal offence, fraud, bribery, corruption or facilitation of tax evasion;
- a failure to comply with a legal or regulatory obligation;
- a danger to health and safety;
- environmental damage;
- modern slavery, exploitation, discrimination or serious human-rights concerns;
- a miscarriage of justice;
- concealment of any of the above, or retaliation against someone who has raised a concern.

## 3. HOW TO RAISE A CONCERN

Raise the concern as soon as reasonably practicable with Joseph O’Sullivan, Managing Director, verbally or in writing. Explain the background, relevant dates, people involved and why you are concerned. You do not need to prove the allegation, but you should provide information you reasonably believe to be true.

If the concern involves the Managing Director, or you reasonably believe it would be inappropriate to report it to him, raise it with Simtec’s external legal adviser using the contact details issued separately. You may also seek confidential independent advice from Protect or refer to GOV.UK guidance on prescribed persons.

## 4. CONFIDENTIALITY AND ANONYMITY

Simtec will protect a reporter’s identity so far as reasonably practicable and lawful. Information will be shared only where necessary to assess or investigate the concern, take action or comply with law. Anonymous concerns will be considered, although anonymity may limit investigation and feedback.

## 5. ASSESSMENT AND INVESTIGATION

The recipient will acknowledge the concern where possible, assess any immediate risk, decide whether an investigation or referral is needed and appoint an appropriate person who is not implicated. The scope and timescale will depend on the seriousness and complexity of the matter.

The reporter may be asked for further information and will be given appropriate feedback, subject to confidentiality and legal restrictions.

## 6. PROTECTION AND SUPPORT

Simtec will not tolerate dismissal, detrimental treatment, threats or victimisation because a person raised a genuine concern or made a protected disclosure. Any retaliation should be reported immediately. A person who deliberately makes a false allegation or acts maliciously may be subject to disciplinary or contractual action; an unsubstantiated concern raised honestly will not result in action against the reporter.

## 7. EXTERNAL DISCLOSURES

Workers may have legal protection when making disclosures to an appropriate prescribed person or body. The correct body depends on the subject matter. Workers are encouraged to obtain independent advice before making an external disclosure. Nothing in this policy prevents a lawful report to the police, a regulator or another prescribed person.

## 8. RECORDS AND REVIEW

Reports, decisions, investigations and outcomes will be recorded securely with access restricted to those who need it. Personal information will be retained only as long as necessary. The Managing Director will review this policy and any themes arising from reports at least annually.

## APPROVAL

Approved by: Joseph O’Sullivan, Managing Director

Signature:

Date: 26 August 2026
$policy$,
    'published'
  ),
  (
    'environmental-and-corporate-responsibility-policy', 'ethics-responsibility', 'Environmental and Corporate Responsibility',
    'Environmental and Corporate Responsibility Policy',
    'ENVIRONMENTAL AND CORPORATE RESPONSIBILITY POLICY – SIMTEC CONSULT',
    '1.0', '26 August 2026', 'Joseph O’Sullivan, Managing Director',
    '[{"label": "Next review date", "value": "26 August 2027"}, {"label": "Approval status", "value": "Approved"}]'::jsonb,
    $policy$Simtec Consult Limited is committed to operating responsibly, reducing avoidable environmental impacts and contributing positively through its people, services, purchasing and business relationships. Our approach is proportionate to a predominantly remote software development and consultancy business.

## 1. SCOPE AND RESPONSIBILITY

This policy applies to directors, employees, workers, consultants and contractors. The Managing Director has overall responsibility. Everyone working for Simtec must consider environmental and social impacts when making decisions and must follow relevant customer, supplier and legal requirements.

## 2. ENVIRONMENTAL COMMITMENTS

Simtec will:

- comply with applicable environmental law and customer requirements;
- use remote meetings and digital records where effective, reducing unnecessary travel, printing and physical storage;
- plan necessary business travel sensibly and favour lower-impact options where reasonably practicable;
- use supported, energy-efficient equipment and extend useful life through maintenance, reuse and secure refurbishment where appropriate;
- reuse, recycle or use authorised waste routes for electrical equipment, batteries, packaging and other business waste;
- consider energy use, data location, resilience and environmental credentials when selecting material cloud and technology suppliers;
- avoid exaggerated or unsupported environmental claims and communicate performance honestly.

## 3. SOFTWARE AND CUSTOMER DELIVERY

Software design and hosting decisions should consider efficient architecture, unnecessary data retention, avoidable processing, infrastructure use and end-of-life arrangements, alongside security, reliability and customer needs. Where Simtec provides environmental, waste or carbon- management functionality, the system must present data and calculations transparently and must not imply outcomes that have not been evidenced.

## 4. RESPONSIBLE BUSINESS AND SOCIAL VALUE

Simtec will conduct business honestly, treat people fairly and support responsible supply chains. This includes compliance with the Anti-Corruption and Bribery Policy, Anti-Slavery and Human Trafficking Policy, Equality, Diversity and Inclusion Policy, Whistleblowing Policy and data- protection and security requirements.

We will seek opportunities, proportionate to our size and capability, to:

- use local and small suppliers where they offer suitable value, capability and standards;
- support skills development and share relevant knowledge and good practice;
- design accessible and usable digital services;
- support community or charitable activity approved by the Managing Director without creating conflicts of interest;
- pay suppliers in accordance with agreed terms and address disputes promptly and fairly.

## 5. SUPPLY CHAIN

Supplier selection and management will consider capability, security, data protection, labour standards, ethical conduct and environmental impact in proportion to the service and risk. Simtec may request evidence, require corrective action or end a relationship where serious or unresolved non-compliance is identified.

## 6. OBJECTIVES AND MONITORING

Simtec will review its significant environmental and corporate-responsibility impacts at least annually. Initial priorities are to maintain a predominantly remote operating model, minimise unnecessary business travel, manage electronic equipment responsibly, review material technology suppliers and improve the recording of business travel and other measurable impacts where proportionate.

The Managing Director will consider incidents, complaints, supplier concerns, travel, equipment disposal and relevant customer feedback during the annual review and will set practical improvement actions where needed.

## 7. REPORTING CONCERNS AND REVIEW

Concerns should be raised with the Managing Director or through the Whistleblowing Policy. This policy will be reviewed at least annually and following a significant incident, legal change or material change in Simtec’s services or operating model.

## APPROVAL

Approved by: Joseph O’Sullivan, Managing Director

Signature:

Date: 26 August 2026
$policy$,
    'published'
  );

commit;
