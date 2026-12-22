// The 29 policies as they stood when they moved into the CMS, word for word from
// the documents in Simtec Policies/. The live site reads the database instead;
// this copy is what a clone with no Supabase project shows, and what the site
// falls back to until migration 0010 has been run. Edit policies in the CMS.
import type { PolicyRecord } from "./types";

export const COMMITTED_POLICIES: PolicyRecord[] = [
  {
    "slug": "access-control-policy",
    "category": "security-it",
    "name": "Access Control",
    "title": "Access Control Policy",
    "description": "Simtec Consult - Access Control Policy",
    "version": "1.1",
    "updated": "22 June 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "All staff"
      },
      {
        "label": "Related to",
        "value": "Cyber Essentials"
      },
      {
        "label": "Next review due",
        "value": "2026-09-22"
      }
    ],
    "body": "## Purpose\n\nAccess to company systems must be approved, role-based, and removed when no longer needed.\n\n## Policy\n\nEach person must use their own named account. Shared user or administrator accounts must not be used for business systems.\n\nAccounts are created only when there is a business need and Director approval. Access must be limited to the systems needed for the person's role.\n\nWhen someone leaves, their accounts must be removed or disabled from relevant systems, including Google Workspace, GitHub, AWS, Cloudflare, Asana, and other business services. Tokens, SSH keys, app passwords, and active sessions must also be revoked where relevant.\n\nAdministrator access must be approved by a Director, recorded, protected with MFA where available, and removed when no longer needed.\n\nBYOD laptops and desktops must use a normal day-to-day account and a separate local administrator account where administrator rights are needed.\n\nAdministrator accounts or credentials must only be used for administrative tasks, not everyday browsing, email, or normal work.\n\n## Review\n\nAdministrator access is reviewed at least annually and when staff roles, projects, or systems change.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-06-22 | Policy Manager | Clarified separate local administrator account requirement for BYOD devices. | 2026-09-22 |\n| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |\n"
  },
  {
    "slug": "acceptable-use-policy",
    "category": "security-it",
    "name": "Acceptable Use",
    "title": "Acceptable Use Policy",
    "description": "Simtec Consult - Acceptable Use Policy",
    "version": "1.0",
    "updated": "3 June 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "All staff, contractors, company systems, cloud services, customer systems, and devices used for company work"
      },
      {
        "label": "Related to",
        "value": "Cyber Essentials, Access Control Policy, Remote and BYOD Working Policy, Data Protection and Retention Policy"
      },
      {
        "label": "Next review due",
        "value": "2026-09-03"
      }
    ],
    "body": "## Purpose\n\nThis policy sets simple rules for acceptable use of Simtec systems, data, devices, cloud services, and customer systems.\n\n## Policy\n\nStaff and contractors must use company and customer systems for authorised business purposes only.\n\nUsers must:\n\n- protect company and client data;\n- use named accounts and keep credentials private;\n- use MFA where available;\n- store work data only in approved locations;\n- follow customer access rules when using customer systems;\n- keep work devices secure, updated, and locked when not in use;\n- report suspected incidents, lost devices, suspicious access, or exposed secrets promptly.\n\nUsers must not:\n\n- share passwords, MFA tokens, passkeys, SSH keys, API keys, or other secrets;\n- bypass security controls without Director approval;\n- use unsupported, pirated, or unapproved software for company work;\n- store client data in personal accounts or unapproved services;\n- deliberately access data, systems, repositories, or customer environments without a business need;\n- use company systems for unlawful, harmful, abusive, or reputationally damaging activity.\n\nPersonal use of devices used for BYOD work must not weaken the device or put company/client data at risk. Devices must not be rooted, jailbroken, or deliberately weakened where used for company work.\n\n## Review\n\nThis policy is reviewed at least annually and when systems, working practices, or customer obligations materially change.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-06-03 | Policy Manager | Created acceptable use policy for staff, contractors, cloud services, BYOD devices, and customer systems. | 2026-09-03 |\n"
  },
  {
    "slug": "ai-use-policy",
    "category": "security-it",
    "name": "AI Use",
    "title": "AI Use Policy",
    "description": "Simtec Consult - AI Use Policy",
    "version": "1.0",
    "updated": "",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "All staff, contractors, software development, documents, customer work, and company data"
      },
      {
        "label": "Related to",
        "value": "Data Protection and Retention Policy, Secure Software Development Policy, Supplier and Cloud Service Security"
      }
    ],
    "body": "Policy\n\nLast reviewed: 2026-06-03\n\nNext review due: 2026-09-03\n\n## Purpose\n\nThis policy sets rules for using AI tools safely and responsibly in Simtec work.\n\n## Policy\n\nAI tools may be used to support drafting, research, coding, debugging, review, summarisation, and operational work where the use is appropriate and does not breach confidentiality, data protection, customer obligations, or security requirements.\n\nStaff and contractors must not enter confidential client data, personal data, secrets, passwords, tokens, API keys, SSH keys, private keys, production data, unpublished customer information, or commercially sensitive information into AI tools unless a Director has approved the tool and use case.\n\nAI-generated content must be reviewed before use. The person using the output remains responsible for correctness, security, licensing, confidentiality, and suitability.\n\nAI-generated code must be treated like any other code contribution. It must be reviewed, tested where appropriate, checked for security-sensitive behaviour, and must not introduce secrets, unsupported dependencies, licence concerns, or unverified claims.\n\nAI tools used for business work should be approved or recorded where they materially process company or customer data. Supplier, data protection, and customer contract requirements must be considered before using AI tools with non-public information.\n\nAI may be used to review policy documents, registers, and tasks, but it must not invent evidence, approvals, incidents, signatures, certification details, or completed actions.\n\n## Review\n\nThis policy is reviewed at least annually and when AI tools, customer obligations, data processing, or relevant UK guidance changes.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-06-03 | Policy Manager | Created AI use policy for company documents, software development, customer work, and data handling. | 2026-09-03 |\n"
  },
  {
    "slug": "approved-software-and-cloud-services-policy",
    "category": "security-it",
    "name": "Approved Software and Cloud Services",
    "title": "Approved Software and Cloud Services Policy",
    "description": "Simtec Consult - Approved Software and Cloud Services Policy",
    "version": "1.1",
    "updated": "22 June 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "All staff"
      },
      {
        "label": "Related to",
        "value": "Cyber Essentials"
      },
      {
        "label": "Next review due",
        "value": "2026-09-22"
      }
    ],
    "body": "## Purpose\n\nSimtec must know which software and cloud services are used for company work and ensure they meet Cyber Essentials expectations.\n\n## Policy\n\nStaff must use approved software and cloud services for company work. Unapproved, unsupported, or unlicensed software must not be used.\n\nCurrent approved cloud services include AWS Lightsail, Cloudflare, GitHub, Google Workspace, Asana, LinkedIn, Pipedrive, Xero, and Passwd.\n\nGoogle Workspace web apps are the approved office applications for creating organisational data.\n\nApproved application sources are Apple App Store, Google Play Store, trusted signed Linux repositories, official vendor sources, and supported browser/application auto-update channels.\n\nWork applications and approved sources must be recorded in the software inventory.\n\nSelf-hosted external services such as Dokploy, Uptime Kuma, and Beszel must be recorded, have a business owner, and require MFA or passwordless authentication where supported.\n\nNew software or cloud services must have a business need and Director approval before use. MFA must be enabled where available.\n\n## Review\n\nThe software and cloud service inventory is reviewed at least annually and when staff introduce or remove services.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-06-22 | Policy Manager | Clarified approved application inventory and self-hosted external service controls. | 2026-09-22 |\n| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |\n"
  },
  {
    "slug": "asset-and-change-management-policy",
    "category": "security-it",
    "name": "Asset and Change Management",
    "title": "Asset and Change Management Policy",
    "description": "Simtec Consult - Asset and Change Management Policy",
    "version": "1.0",
    "updated": "3 June 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "company systems, cloud services, servers, software, customer applications"
      },
      {
        "label": "Related to",
        "value": "Cyber Essentials"
      },
      {
        "label": "Next review due",
        "value": "2026-09-03"
      }
    ],
    "body": "## Purpose\n\nSimtec must understand the devices, services, servers, software, repositories, and material configuration changes that affect company and customer security.\n\n## Policy\n\nSimtec must maintain proportionate inventories for BYOD laptops, desktops and mobile devices, cloud services and SaaS tools, AWS Lightsail servers, self-hosted services, work software, browsers, malware protection, repositories, and deployment tooling where material to customer delivery.\n\nInventories may be kept in operational systems outside this repository. They should record enough detail to support Cyber Essentials scoping, access reviews, vulnerability management, incident response, and recovery.\n\nDevice records should include user, device type, operating system, approval status, update confirmation, firewall and malware protection confirmation, and review date.\n\nCloud service records should include service name, purpose, owner or administrator, users and administrators, data processed, MFA status, and review date.\n\nServer and self-hosted service records should include host or instance name, provider, operating system, hosted services, exposed ports, authentication method, update method, owner or administrator, backup or recovery approach, and review date.\n\nMaterial changes must be planned, approved, and recorded at a level proportionate to risk. This includes new cloud services, production servers, exposed firewall rules, authentication or administrator access changes, production deployment changes, significant platform upgrades, and backup or monitoring changes for customer systems.\n\nChange records may be kept in tickets, pull requests, commit history, supplier admin logs, or operational notes. Higher-risk changes should record what changed, why, who approved or performed it, when it changed, rollback or recovery approach, and any security review or testing completed.\n\nEmergency changes may be made without full prior review where needed to contain an incident, restore service, or fix a high-risk vulnerability. The reason, action, impact, and follow-up review must be recorded afterwards.\n\n## Review\n\nInventories and material change records are reviewed at least annually and when assets or services materially change.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |\n"
  },
  {
    "slug": "backup-and-business-continuity-policy",
    "category": "security-it",
    "name": "Backup and Business Continuity",
    "title": "Backup and Business Continuity Policy",
    "description": "Simtec Consult - Backup and Business Continuity Policy",
    "version": "1.0",
    "updated": "3 June 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "business systems, source code, customer applications, recovery processes"
      },
      {
        "label": "Related to",
        "value": "Cyber Essentials"
      },
      {
        "label": "Next review due",
        "value": "2026-09-03"
      }
    ],
    "body": "## Purpose\n\nSimtec must be able to recover from cyber incidents, supplier outages, device loss, accidental deletion, and operational disruption.\n\n## Policy\n\nRecovery work should prioritise safety and legal obligations, customer systems with contractual or production impact, identity and email, source control and deployment access, finance and business administration systems, and lower-impact internal services.\n\nBackups or equivalent recovery options must be considered for customer application data hosted by Simtec, important company documents, source code and repository configuration, deployment and infrastructure configuration, business-critical SaaS data where export or recovery is available, and password manager recovery arrangements.\n\nNot every system requires a separate backup if the supplier provides suitable resilience and recovery, but the recovery approach must be understood.\n\nBackups must be protected from unauthorised access, use MFA where supported, be stored separately from the primary system where practical, avoid reliance on a single device, use encryption where available, be retained only as long as needed, and be deleted securely when no longer required.\n\nRemovable backup media must not be left connected when not in use.\n\nMaterial backups or recovery processes must be reviewed or tested at least annually and after material changes. Testing may include restoring a file, confirming repository access and branch history, testing database restore to a safe environment, checking supplier export, or reviewing recovery steps.\n\nIf ransomware or destructive activity is suspected, do not overwrite known-good backups. Preserve evidence where safe, isolate affected systems, rotate credentials from a clean device, confirm backup integrity before restore, and rebuild compromised systems where appropriate.\n\n## Review\n\nBackup and continuity arrangements are reviewed at least annually, after material hosting changes, and after significant incidents or restore failures.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |\n"
  },
  {
    "slug": "cyber-governance-policy",
    "category": "security-it",
    "name": "Cyber Governance",
    "title": "Cyber Governance Policy",
    "description": "Simtec Consult - Cyber Governance Policy",
    "version": "1.0",
    "updated": "3 June 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "directors, employees, contractors"
      },
      {
        "label": "Related to",
        "value": "Cyber Essentials, UK Government Cyber Governance Code of Practice"
      },
      {
        "label": "Next review due",
        "value": "2026-09-03"
      }
    ],
    "body": "## Purpose\n\nSimtec Consult Ltd manages cyber security as a business risk, not only a technical issue. This policy sets out director-level ownership, oversight, and review expectations.\n\n## Policy\n\nThe Director is responsible for setting cyber security expectations, approving material policies and exceptions, and ensuring Cyber Essentials controls remain in place through the certification year.\n\nCyber risks must be reviewed when they could materially affect customer delivery, hosted services, company or client data, legal obligations, Cyber Essentials certification, reputation, or commercial operations.\n\nSecurity work should prioritise identity and access, customer applications and hosting, source code and deployment, business cloud services, backups and recovery, and compliance with Cyber Essentials and UK data protection law.\n\nStaff and contractors must understand the security responsibilities relevant to their role, including remote working, MFA, password manager use, secure handling of client data and secrets, phishing awareness, incident reporting, and secure development.\n\nAt least annually, the Director must review the policy register, Cyber Essentials scope, cloud service register, device/server/software inventories, supplier security risks, backup and restore evidence, incidents, open risks, and exceptions.\n\nExceptions to security policy must be approved by a Director, time limited where practical, and recorded with the reason, affected system or supplier, risk, compensating controls, and review date.\n\n## Review\n\nThis policy is reviewed annually, after significant incidents, and when Cyber Essentials, NCSC, IASME, ICO, or relevant UK Government guidance materially changes.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |\n"
  },
  {
    "slug": "firewall-management-policy",
    "category": "security-it",
    "name": "Firewall Management",
    "title": "Firewall Management Policy",
    "description": "Simtec Consult - Firewall Management Policy",
    "version": "1.1",
    "updated": "22 June 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "All staff"
      },
      {
        "label": "Related to",
        "value": "Cyber Essentials"
      },
      {
        "label": "Next review due",
        "value": "2026-09-22"
      }
    ],
    "body": "## Purpose\n\nFirewalls reduce unnecessary exposure of devices, servers, and cloud-hosted services to the internet.\n\n## Policy\n\nSimtec does not operate an office network or organisation-owned routers. In scope are device software firewalls, AWS Lightsail firewalls, Cloudflare controls, and host firewall rules where used.\n\nStaff devices must keep the operating system software firewall enabled where available. Firewall settings must be protected by local account passwords and a separate local administrator account where administrator rights are needed. Custom rules or app exceptions may only be added for a business need and with Director approval.\n\nAWS, Cloudflare, and server firewall changes must be made by authorised administrators only. Rules must be limited to required services and removed when no longer needed.\n\nPublic web applications may allow HTTP and HTTPS. SSH must use key-based access. Database access must be restricted to known IP addresses where exposed.\n\nFirewall administration must not be exposed directly to the internet. Cloud firewall administration must use named accounts protected with MFA.\n\n## Review\n\nFirewall rules are reviewed at least annually and when services change. The review checks open ports, source restrictions, admin protection, and old rules.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-06-22 | Policy Manager | Clarified local administrator protection for BYOD firewall settings. | 2026-09-22 |\n| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |\n"
  },
  {
    "slug": "incident-and-compromise-response-policy",
    "category": "security-it",
    "name": "Incident and Compromise Response",
    "title": "Incident and Compromise Response Policy",
    "description": "Simtec Consult - Incident and Compromise Response Policy",
    "version": "1.0",
    "updated": "3 June 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "All staff"
      },
      {
        "label": "Related to",
        "value": "Cyber Essentials"
      },
      {
        "label": "Next review due",
        "value": "2026-09-03"
      }
    ],
    "body": "## Purpose\n\nSecurity concerns must be reported and handled quickly to reduce harm to Simtec, staff, and customers.\n\n## Policy\n\nStaff must report suspected compromise, malware, lost devices, suspicious access, leaked secrets, or unusual account activity to a Director as soon as possible.\n\nFor suspected account compromise, Simtec must reset affected passwords, revoke active sessions, revoke tokens, rotate related secrets or keys, check logs, and confirm MFA is enabled.\n\nFor suspected administrator compromise, access keys and passwords must be rotated immediately and active sessions invalidated.\n\nFor device compromise, the device must stop being used for company work until reviewed and cleared or rebuilt.\n\nIncidents must be recorded with the date, affected systems, action taken, and any follow-up tasks.\n\nWhere required, the Director decides whether customers, suppliers, insurers, regulators, or IASME/NCSC breach contacts should be notified.\n\n## Review\n\nThis policy is reviewed after any significant incident and at least annually.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |\n"
  },
  {
    "slug": "malware-protection-policy",
    "category": "security-it",
    "name": "Malware Protection",
    "title": "Malware Protection Policy",
    "description": "Simtec Consult - Malware Protection Policy",
    "version": "1.1",
    "updated": "22 June 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "All staff"
      },
      {
        "label": "Related to",
        "value": "Cyber Essentials"
      },
      {
        "label": "Next review due",
        "value": "2026-09-22"
      }
    ],
    "body": "## Purpose\n\nCompany devices must be protected against malware using suitable built-in protection, anti-malware software, or trusted application sources.\n\n## Policy\n\nWindows devices must use Microsoft Defender Antivirus. macOS devices must keep Apple's built-in malware protections enabled. Android and iOS devices must use vendor security protections and app store controls.\n\nLinux devices must install software only from trusted signed package repositories or official vendor sources. Unsigned or untrusted applications must not be used for company work.\n\nMobile apps used for company work must be installed only from the Apple App Store or Google Play Store.\n\nSupported browsers must keep malicious-site protection enabled, such as Google Safe Browsing, Microsoft Defender SmartScreen, Safari fraudulent website warnings, or equivalent controls.\n\nMalware protection must stay updated and block or quarantine malware when detected.\n\n## Review\n\nMalware protection is reviewed at least annually and when devices or operating systems change.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-06-22 | Policy Manager | Tightened Windows malware protection and mobile app-source wording to match Cyber Essentials answers. | 2026-09-22 |\n| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |\n"
  },
  {
    "slug": "passwords-and-mfa-policy",
    "category": "security-it",
    "name": "Passwords and MFA",
    "title": "Passwords and MFA Policy",
    "description": "Simtec Consult - Passwords and MFA Policy",
    "version": "1.0",
    "updated": "3 June 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "All staff"
      },
      {
        "label": "Related to",
        "value": "Cyber Essentials"
      },
      {
        "label": "Next review due",
        "value": "2026-09-03"
      }
    ],
    "body": "## Purpose\n\nPasswords and MFA protect access to company systems, cloud services, and administrator functions.\n\n## Policy\n\nStaff must use unique passwords for work accounts. Passwords must not be reused across services.\n\nWhere configurable, password-based accounts must use at least 12 characters with no maximum length. Common-password blocking should be enabled where the service supports it.\n\nStaff should use Passwd for company password management and generated passwords where practical.\n\nMFA must be enabled for cloud service users and administrators where available. This includes AWS, Google Workspace, Asana, LinkedIn, Cloudflare, GitHub, Pipedrive, Xero, and Passwd.\n\nWhere passkeys or passwordless authentication are available and appropriate, they may be used.\n\nIf a password or account may be compromised, staff must report it to a Director immediately. The affected password must be reset, sessions and tokens revoked, logs checked, related secrets or keys rotated, and MFA confirmed before access is restored.\n\n## Review\n\nPassword and MFA requirements are reviewed at least annually and when cloud services change.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |\n"
  },
  {
    "slug": "remote-and-byod-working-policy",
    "category": "security-it",
    "name": "Remote and BYOD Working",
    "title": "Remote and BYOD Working Policy",
    "description": "Simtec Consult - Remote and BYOD Working Policy",
    "version": "1.1",
    "updated": "22 June 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "All staff"
      },
      {
        "label": "Related to",
        "value": "Cyber Essentials"
      },
      {
        "label": "Next review due",
        "value": "2026-09-22"
      }
    ],
    "body": "## Purpose\n\nSimtec Consult Ltd works remotely and uses approved cloud services. This policy sets the minimum security rules for staff devices used for company work.\n\n## Policy\n\nStaff may use personal devices for company work only when those devices are supported, secure, and kept up to date.\n\nDevices used for company work must:\n\n- use a supported operating system;\n- receive security updates;\n- apply high-risk or critical security updates within 14 days;\n- use a screen lock with password, PIN, or biometrics;\n- keep the operating system firewall enabled where available;\n- use malware protection or trusted app-source controls;\n- use a normal day-to-day account and a separate local administrator account where admin rights are needed;\n- avoid unapproved, unsigned, or unsupported software for company work.\n\nAdministrator accounts or credentials must be used only for administrator tasks such as installing software or changing device settings. They must not be used for everyday browsing, email, or normal work.\n\nStaff connect directly to approved cloud services over the internet using MFA-protected accounts. Simtec does not operate an office LAN or corporate VPN.\n\nHome ISP routers are privately owned or ISP supplied and are outside the Cyber Essentials scope. Staff must still keep home internet access reasonably secure and report concerns that may affect company work.\n\n## Review\n\nThe Director reviews BYOD requirements at least annually and when staff, devices, or Cyber Essentials requirements change.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-06-22 | Policy Manager | Clarified separate local administrator account and admin-use rules for BYOD devices. | 2026-09-22 |\n| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |\n"
  },
  {
    "slug": "secure-configuration-policy",
    "category": "security-it",
    "name": "Secure Configuration",
    "title": "Secure Configuration Policy",
    "description": "Simtec Consult - Secure Configuration Policy",
    "version": "1.0",
    "updated": "3 June 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "All staff"
      },
      {
        "label": "Related to",
        "value": "Cyber Essentials"
      },
      {
        "label": "Next review due",
        "value": "2026-09-03"
      }
    ],
    "body": "## Purpose\n\nDevices, servers, and cloud services must be configured to reduce avoidable security risk.\n\n## Policy\n\nDefault passwords must be changed before devices, servers, or services are used for work.\n\nUnneeded software, services, browser extensions, cloud apps, and accounts must be removed or disabled.\n\nOnly necessary user accounts may remain on devices, servers, and cloud services. Guest accounts and shared accounts must not be used for business systems.\n\nDevices must lock when not in use and require password, PIN, or biometrics to unlock.\n\nFeatures that allow downloaded or imported files to run automatically without user authorisation must be disabled or not used.\n\nAWS Lightsail servers should run only the services required for the hosted application or monitoring tool.\n\n## Review\n\nSecure configuration is reviewed at least annually and when systems or services change.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |\n"
  },
  {
    "slug": "secure-software-development-policy",
    "category": "security-it",
    "name": "Secure Software Development",
    "title": "Secure Software Development Policy",
    "description": "Simtec Consult - Secure Software Development Policy",
    "version": "1.0",
    "updated": "3 June 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "software development, maintenance, deployment, customer application work"
      },
      {
        "label": "Related to",
        "value": "Cyber Essentials, UK Government Software Security Code of Practice"
      },
      {
        "label": "Next review due",
        "value": "2026-09-03"
      }
    ],
    "body": "## Purpose\n\nSimtec develops and maintains software for customers. This policy sets secure design, source control, secrets, dependency, build, deployment, and maintenance expectations.\n\n## Policy\n\nProjects should consider security from the start, including authentication, authorisation, least privilege, data minimisation, personal data protection, secure defaults, secrets management, logging, dependency risk, backup and restore needs, and customer security requirements.\n\nGitHub is used for source control. Controls must include named accounts, MFA, role-based repository access, access limited to project need, prompt access removal, no secrets committed to repositories, and branch protection or review controls where appropriate for project risk.\n\nSecrets include passwords, API keys, tokens, SSH keys, private keys, and deployment credentials. Secrets must be stored in approved password, secret, or environment management tooling, not committed to source control, limited to minimum access, rotated if exposed or no longer needed, and separated between development, staging, and production where practical.\n\nProjects should use supported dependencies from trusted sources. High-risk or critical dependency vulnerabilities must be reviewed and fixed promptly based on risk. Where software is in Cyber Essentials scope, high-risk and critical fixes should be prioritised within 14 days.\n\nBuild and deployment systems must use named accounts, MFA where available, least-privilege deployment access, protected production credentials, and access review when staff, contractors, or projects change.\n\nSecurity review should be proportionate to project risk. This may include code review for authentication, authorisation and data handling changes, dependency scanning, configuration review, exposed port review, admin route review, cloud permission review, and manual testing of sensitive workflows.\n\nWhere Simtec supplies or maintains software for customers, it must communicate security-relevant release notes, required customer configuration changes, known vulnerability remediation steps, incident or breach notifications required by contract or law, and end-of-support warnings where relevant.\n\nUnsupported software, dependencies, or hosting used in customer or internal systems must be assessed, upgraded, replaced, retired, or recorded as accepted risk by a Director.\n\n## Review\n\nThis policy is reviewed annually and when development, hosting, deployment, or customer support processes materially change.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |\n"
  },
  {
    "slug": "security-update-policy",
    "category": "security-it",
    "name": "Security Update",
    "title": "Security Update Policy",
    "description": "Simtec Consult - Security Update Policy",
    "version": "1.0",
    "updated": "3 June 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "All staff"
      },
      {
        "label": "Related to",
        "value": "Cyber Essentials"
      },
      {
        "label": "Next review due",
        "value": "2026-09-03"
      }
    ],
    "body": "## Purpose\n\nSupported and updated software reduces exposure to known vulnerabilities.\n\n## Policy\n\nOperating systems, browsers, applications, server software, and cloud services used for company work must be supported by a supplier that provides security updates.\n\nHigh-risk or critical security updates for operating systems and software must be installed within 14 days of release.\n\nAutomatic updates must be enabled where supported. Windows, macOS, iOS, Android, browsers, and AWS server security updates should use automatic updates where practical.\n\nLinux desktop updates must be checked regularly and high-risk or critical security updates applied within 14 days.\n\nUnsupported software must not be used for company work. If unsupported software is found, it must be removed or replaced with a supported alternative.\n\n## Review\n\nUpdate arrangements are reviewed at least annually and when devices, software, or servers change.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |\n"
  },
  {
    "slug": "supplier-and-cloud-service-security-policy",
    "category": "security-it",
    "name": "Supplier and Cloud Service Security",
    "title": "Supplier and Cloud Service Security Policy",
    "description": "Simtec Consult - Supplier and Cloud Service Security Policy",
    "version": "1.1",
    "updated": "3 August 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "suppliers, SaaS tools, cloud platforms, contractors, customer platforms"
      },
      {
        "label": "Related to",
        "value": "Cyber Essentials, UK GDPR"
      },
      {
        "label": "Next review due",
        "value": "2026-11-03"
      }
    ],
    "body": "## Purpose\n\nSimtec relies on cloud services, SaaS tools, hosting providers, customer platforms, and some external parties. This policy sets approval, review, and access expectations.\n\n## Policy\n\nNew suppliers or cloud services must be approved by a Director before use for Simtec or customer data.\n\nCloud services used to host primary customer application data must support storage in a UK or EEA region unless a different location is agreed with the customer in writing. Other supplier processing locations and international transfers must be identified and addressed where applicable.\n\nApproval should consider business purpose, data processed or stored, whether personal data is involved, authentication and MFA support, access control and administrator model, security update responsibilities, backup and export options, data location or international transfer risk, contract or data processing terms, exit plan, and deletion approach.\n\nSimtec must maintain a cloud services register showing service name, purpose, owner or administrator, users and administrators, data processed, MFA status, supplier security evidence where available, legal entity or certification scope, review date, and exit notes where relevant.\n\nAll cloud services that store or process Simtec data are in scope for Cyber Essentials and must not be excluded.\n\nApproved suppliers and cloud services should support named accounts, MFA for users and administrators where available, least-privilege access, secure password or passwordless authentication, encryption in transit, encryption at rest where available, security update management, prompt user removal, audit logs where appropriate, and data export or recovery where practical.\n\nSupplier or contractor access must be limited to the approved purpose, time-bound where practical, granted through named accounts, protected by MFA where available, removed promptly when work ends, and reviewed when suppliers, projects, or responsibilities change.\n\nShared credentials must be avoided. Where unavoidable, they must be stored in the approved password manager and rotated when access changes.\n\nWhere a supplier processes personal data for Simtec, appropriate contract terms or data processing terms must be in place. Where Simtec uses a customer-provided platform, staff must follow customer access and data handling instructions unless they conflict with legal or security obligations.\n\nSupplier security incidents that may affect Simtec or customer data must be handled under policies/incident-response-and-personal-data-breach-plan.md.\n\n## Review\n\nMaterial suppliers and cloud services are reviewed at least annually and when suppliers, services, access, contracts, or data processing change.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-08-03 | Policy Manager | Added supplier selection requirements supporting the approved UK or EEA default location for primary customer application data. | 2026-11-03 |\n| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |\n"
  },
  {
    "slug": "customer-data-and-security-overview",
    "category": "data-protection",
    "name": "Customer Data and Security Overview",
    "title": "Customer Data and Security Overview",
    "description": "Simtec Consult Ltd - Customer Data and Security Overview",
    "version": "1.0",
    "updated": "3 August 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Next review due",
        "value": "2026-09-03"
      }
    ],
    "body": "## About This Document\n\nThis overview explains the general measures Simtec Consult Ltd uses to protect customer data when delivering software development and IT consultancy services.\n\nIt is an assurance summary, not a contract or a guarantee that every listed system is used for every customer. The relevant contract, data processing agreement, and service processing schedule define the actual processing, hosting, retention, recovery, and notification commitments for each customer.\n\nIf a customer needs different or additional terms for application data that Simtec is building, hosting, supporting, or accessing, these can be discussed and negotiated during project discovery, contracting, or controlled project change. This may include data residency, approved suppliers, access, encryption, environment separation, retention, deletion, backups, recovery targets, security testing, incident notification, or AI-tool restrictions. A requirement becomes binding only when the parties record and agree it in the contract, statement of work, data processing schedule, or change record.\n\n## Company And Certification\n\nSimtec Consult Ltd is a small UK-based software development and IT consultancy. The whole organisation is certified to Cyber Essentials.\n\n- Certificate ID: 34f01667-07cb-49b5-a593-b9fac1be082a\n- Certified on: 17 June 2026\n- Valid to: 17 June 2027\n- Certification body: URM\n- Scheme issuer: The IASME Consortium Ltd\n\nCyber Essentials supports Simtec's baseline technical security controls. It does not replace service-specific contractual, privacy, resilience, or application-security commitments.\n\n## Our Data Protection Role\n\nSimtec may act in different roles depending on the work:\n\n- as a processor when handling personal data on a customer's documented instructions; or\n- as a controller for Simtec's own business administration, customer contacts, contracts, billing, recruitment, and legal obligations.\n\nThe applicable role, purposes, data categories, people affected, and duration must be recorded in the service processing schedule.\n\nThe applicable contract, statement of work, privacy information, or accompanying customer communication provides the data protection contact for the engagement.\n\n## Where Customer Data Is Stored\n\nCustomer data is stored only in approved systems needed for the relevant service. Depending on the engagement, these may include:\n\n- customer-controlled systems;\n- cloud infrastructure managed by Simtec for customer applications;\n- managed database and object or file storage used by those applications;\n- approved source control and deployment services;\n- approved business communication and document services; and\n- approved project, support, security, logging, or monitoring services.\n\nWhere Simtec hosts a customer application, its application data, database records, uploaded files, generated files, logs, and supporting configuration may be held in Simtec-managed cloud infrastructure. Simtec uses that data only to provide, secure, support, recover, and maintain the agreed service, or to meet documented legal or contractual obligations.\n\nPrimary customer application data, including database records and application files, is hosted in UK or EEA regions unless a different location is agreed with the customer in writing. Some approved suppliers may process account, support, security, traffic, or service metadata elsewhere using applicable data protection and international transfer safeguards.\n\nAccess is limited to authorised people and services with a project or operational need. Application data and files remain subject to the agreed access, retention, backup, return, and deletion arrangements throughout the service and when it ends.\n\nStaff should avoid storing customer data locally unless there is a clear business need and must remove local copies when they are no longer required.\n\nThis overview deliberately uses provider-neutral descriptions so it remains accurate when supported infrastructure changes. The current applicable suppliers are recorded in the customer subprocessor information. Any customer requirement for a particular provider, location, architecture, or restriction must be agreed in the service processing schedule or contract before it becomes a commitment.\n\n## Access Control\n\nSimtec's general access controls include:\n\n- named user and administrator accounts;\n- access limited by role, project, and business need;\n- Director approval for administrator access;\n- multi-factor authentication for cloud service users and administrators where available;\n- separate use of local administrator credentials for administrative tasks;\n- prompt removal of accounts, sessions, tokens, keys, and access when no longer required; and\n- periodic and change-triggered access reviews.\n\nCustomer-provided systems remain subject to the customer's access instructions and technical controls unless these conflict with legal or security obligations.\n\n## Devices And Remote Working\n\nSimtec works remotely and permits approved bring-your-own-device working. Devices used for company work must use supported operating systems, security updates, screen locks, firewalls, malware protection or trusted application-source controls, and separate administrator use where needed.\n\nCustomer-specific restrictions on local storage, device encryption, remote wipe, disposal, or use of customer-managed devices can be agreed in the contract or service processing schedule. Simtec must not claim that a control applies unless it is implemented and recorded for the service.\n\n## Encryption And Secrets\n\nSimtec requires secure transport and at-rest protection where provided and appropriate to the selected service. Credentials, API keys, tokens, SSH keys, private keys, and deployment secrets must be kept out of source control and stored in approved password, secret, or environment-management tooling.\n\nThe service processing schedule must confirm the actual encryption controls for production data, backups, logs, repositories, staff devices, and administrative access. Simtec will not claim that all customer data is encrypted at rest until this has been verified for the relevant service.\n\n## Secure Software Development\n\nSoftware projects use proportionate security controls based on project risk and customer requirements. These may include:\n\n- security consideration during design;\n- named source-control accounts, MFA where available, and project-based repository access;\n- code or change review;\n- separation and protection of development, staging, and production secrets;\n- supported dependencies from trusted sources;\n- dependency, configuration, permission, exposed-port, and sensitive-workflow review;\n- controlled build and deployment access; and\n- communication of security-relevant releases, remediation steps, and end-of-support warnings.\n\nThe statement of work or service schedule should identify mandatory testing, review, vulnerability remediation, and production-data restrictions for the particular project.\n\nCustomer-specific development and application-data requirements should be agreed early enough to influence architecture, supplier selection, delivery time, and cost. Later requirements may be handled through the agreed change-control process.\n\n## Suppliers And Subprocessors\n\nNew suppliers and cloud services require Director approval before use for Simtec or customer data. Reviews consider the data involved, access controls, MFA, security responsibilities, backup and export options, data location, international transfers, contract terms, exit, and deletion.\n\nOnly suppliers that process personal data for the relevant customer service should be listed as that customer's subprocessors. Applicable subprocessors, locations, transfer arrangements, and change-notification terms must be recorded in the customer agreement or service schedule.\n\n## International Transfers\n\nThe service processing schedule must state whether personal data is transferred or made accessible outside the UK. Where applicable, it must identify the relevant destination, UK adequacy coverage, contractual safeguard, and any required transfer risk assessment or data protection test.\n\nSimtec must complete and retain the relevant supplier and transfer review before making a customer-facing transfer commitment.\n\n## Retention, Return And Deletion\n\nCustomer data must not be kept longer than needed for the agreed service, legal obligations, dispute handling, security, support, or another documented purpose. When it is no longer needed, Simtec must return, delete, or anonymise it as appropriate to the system and customer instructions.\n\nThe service processing schedule must define:\n\n- active-service retention;\n- retention after contract termination;\n- application database, file, repository, ticket, communication, export, and log retention;\n- deletion from primary systems;\n- backup expiry or deletion; and\n- any legally required exceptions.\n\n## Backup And Recovery\n\nBackups or equivalent recovery methods are considered for customer application data hosted by Simtec, source code, deployment and infrastructure configuration, and other material systems. Recovery arrangements are protected from unauthorised access and reviewed or tested at least annually and after material changes.\n\nThe relevant service schedule must state the verified backup frequency, retention, separation, encryption, recovery point objective, recovery time objective, restore-test approach, and any exclusions. No recovery target applies unless it is agreed for the particular service.\n\n## Security Incidents And Personal Data Breaches\n\nSimtec maintains an incident response and personal data breach process covering reporting, triage, containment, investigation, recovery, notification decisions, and lessons learned.\n\nWhere Simtec processes personal data for a customer, it will notify the customer without undue delay after becoming aware of a personal data breach affecting that data and will provide reasonable information and cooperation to help the customer meet its obligations.\n\nThe contract or service schedule should identify the notification contact, any agreed initial-notification target, the information to be supplied as it becomes available, and update expectations.\n\nThe applicable contract, statement of work, or accompanying customer communication provides the monitored security incident contact for the engagement.\n\n## AI Tools\n\nStaff and contractors must not enter confidential customer data, personal data, secrets, production data, or commercially sensitive information into AI tools unless the Director has approved the tool and use case and the relevant confidentiality, supplier, data protection, and customer requirements have been addressed.\n\nAny customer-specific restriction on AI-assisted work must be recorded in the contract or statement of work.\n\n## Customer Requests\n\nCustomers may request the applicable processing schedule, subprocessor list, Cyber Essentials certificate details, or proportionate supporting information.\n\nCustomers should raise application-specific data handling or security requirements during project discovery or as soon as they arise. Simtec will assess feasibility, risk, supplier limitations, delivery impact, and cost before the parties agree the requirement in writing.\n\nThe applicable proposal, contract, statement of work, or accompanying customer communication provides the assurance contact for the engagement.\n\n## Change Control\n\nCustomer-specific commitments are controlled by the relevant contract, statement of work, processing schedule, or agreed change record.\n"
  },
  {
    "slug": "customer-subprocessor-list",
    "category": "data-protection",
    "name": "Customer Subprocessor List",
    "title": "Customer Subprocessor List",
    "description": "Simtec Consult Ltd - Customer Subprocessor List",
    "version": "1.0",
    "updated": "3 August 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Next review due",
        "value": "2026-09-03 and whenever suppliers or processing change"
      }
    ],
    "body": "## Purpose And Scope\n\nThis document is the controlled template for producing a customer-facing subprocessor list. A supplier is a customer subprocessor only where it processes personal data on Simtec's behalf in delivering the relevant customer service.\n\nBefore use, the Director must verify the supplier legal entity, service, data, location, transfer mechanism, contract or DPA position, and whether the supplier applies to the customer. Delete non-applicable rows rather than presenting every Simtec business supplier as a customer subprocessor.\n\nIf a customer requires a particular hosting location, prohibits a supplier, or requires approval before a supplier is used, Simtec can assess and negotiate that requirement during project discovery, contracting, or controlled project change. It becomes applicable only when agreed in writing. Supplier restrictions may affect architecture, available features, delivery time, resilience, or cost.\n\n## Candidate Customer Delivery Subprocessors\n\n| Supplier and legal entity | Service and purpose | Customer personal data | Processing or hosting location | International transfer basis | DPA / contract status | Applies to this customer |\n| --- | --- | --- | --- | --- | --- | --- |\n| Amazon Web Services entity to be confirmed | AWS Lightsail hosting for customer applications and self-hosted operational tools | Customer application data, logs, and infrastructure metadata as configured for the service | Region and support-access locations to be confirmed | Adequacy or safeguard to be confirmed | Director to confirm | Yes / No |\n| Cloudflare entity to be confirmed | DNS, proxy/CDN, traffic security, and access controls where Simtec manages the domain or service | IP addresses, traffic and security metadata, customer domain data, and any content processed by the configured service | Service configuration and processing locations to be confirmed | Adequacy or safeguard to be confirmed | Director to confirm | Yes / No |\n| GitHub entity to be confirmed | Source control, issue tracking, CI/CD, and repository access | Source code, issues, project metadata, account data, and customer technical information included in repositories | Data residency and support-access locations to be confirmed | Adequacy or safeguard to be confirmed | Director to confirm | Yes / No |\n| Google Workspace provider entity to be confirmed | Authorised email, calendar, documents, and file storage | Customer contacts, communications, documents, and other information intentionally stored in Workspace | Data region and support-access locations to be confirmed | Adequacy or safeguard to be confirmed | Director to confirm | Yes / No |\n| Asana provider entity to be confirmed | Project and task management where used for the engagement | Project tasks, customer or project metadata, and contact information | Processing locations to be confirmed | Adequacy or safeguard to be confirmed | Director to confirm | Yes / No |\n\nAdd any customer support, logging, monitoring, analytics, error tracking, database, email delivery, payment, AI, deployment, or specialist contractor service that processes customer personal data. Do not assume that self-hosted software is a separate subprocessor; confirm whether its vendor receives telemetry, support data, or remote access.\n\n## Business Suppliers Not Automatically Customer Subprocessors\n\nThese suppliers appear in Simtec's internal cloud-service register but should not be listed as a customer subprocessor unless the particular engagement causes them to process customer personal data on Simtec's behalf.\n\n| Supplier / service | Normal internal purpose | Customer-facing decision required |\n| --- | --- | --- |\n| LinkedIn | Business networking and account management | Include only if customer personal data is deliberately processed through the service for the engagement. |\n| Pipedrive | CRM and sales relationship management | Address Simtec's controller processing in its privacy information; include as a customer subprocessor only if used to deliver the contracted processing. |\n| Xero | Accounting and finance | Address business-contact and billing processing in Simtec's privacy information; do not normally treat it as an application-service subprocessor. |\n| Passwd | Company password and secrets management | Assess whether personal data is processed for the service and whether disclosure is required; do not expose credential details. |\n\n## Customer Change Notification\n\nNotification method: **Director to confirm, for example a maintained webpage, customer email notice, or contract notice.**\n\nNotice period before adding or replacing a subprocessor: **Director and contract to confirm.**\n\nCustomer objection route and assessment process: **Director to confirm.**\n\n## Verification Checklist\n\n- Confirm the exact contracting legal entity.\n- Confirm whether the supplier is a processor for the relevant customer service.\n- Confirm the categories of personal data and people affected.\n- Confirm primary storage region and any remote support or onward-processing locations.\n- Confirm UK adequacy coverage or the contractual safeguard and any required transfer risk assessment.\n- Confirm Article 28-equivalent terms and security evidence.\n- Confirm deletion, export, incident notification, and supplier-change arrangements.\n- Confirm the entry matches the customer contract and service architecture.\n\n## Customer Use\n\nBefore distribution, each selected entry must be verified for the customer and service. Completion and distribution of a customer-specific list does not approve an unverified supplier or change Simtec's supplier-approval process.\n"
  },
  {
    "slug": "data-processing-agreement-and-schedule",
    "category": "data-protection",
    "name": "Data Processing Agreement and Schedule",
    "title": "Data Processing Agreement and Schedule",
    "description": "Simtec Consult Ltd - Data Processing Agreement And Service Schedule",
    "version": "1.0",
    "updated": "3 August 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Next review due",
        "value": "2026-09-03"
      }
    ],
    "body": "> This is a reusable contract template, not legal advice. Complete every applicable field and check it against the main agreement, the actual service, current UK data protection law, and any customer terms before signature.\n\n## Parties And Agreement\n\nThis Data Processing Agreement is between:\n\n1\\. **Customer legal name, company number and address to be completed** (the **Customer**); and\n\n2\\. **Simtec Consult Ltd, company number and registered address to be completed** (**Simtec**).\n\nIt forms part of **the agreement, order, statement of work, or effective date to be completed** (the **Main Agreement**).\n\nFor the processing described in Schedule 1, the Customer is the controller and Simtec is the processor unless Schedule 1 expressly records a different lawful role. Terms such as controller, processor, personal data, processing, personal data breach and data subject have the meanings given by applicable UK data protection law.\n\nIf this agreement conflicts with the Main Agreement on the protection of personal data, **order of precedence to be confirmed**.\n\n## 1. Documented Instructions\n\nSimtec will process personal data only:\n\n- to provide the services described in the Main Agreement and Schedule 1;\n- on the Customer's documented instructions; or\n- where UK law requires the processing, in which case Simtec will inform the Customer before processing unless the law prohibits this.\n\nThe Customer is responsible for ensuring its instructions and disclosure of personal data to Simtec comply with applicable law. Simtec will tell the Customer if, in its reasonable opinion, an instruction infringes applicable data protection law and may pause the affected processing while the parties resolve the concern.\n\nThe parties may agree different or additional application-data requirements during project discovery, contracting, or controlled project change. Simtec will assess feasibility, security, supplier limitations, delivery impact, and cost before accepting them. They apply only when recorded in the Main Agreement, statement of work, this agreement and its schedules, or an agreed change record.\n\n## 2. Confidentiality And Personnel\n\nSimtec will ensure that people authorised to process the personal data:\n\n- are subject to an appropriate duty of confidence;\n- receive access only where needed for the services; and\n- are informed of the security and data handling responsibilities relevant to their work.\n\n## 3. Security\n\nTaking account of the nature of the processing, available technology, implementation cost, and risks to people, Simtec will maintain appropriate technical and organisational measures. The measures applying to the service must be completed in Schedule 2.\n\nSimtec will not materially reduce the overall security of the agreed service during the processing without informing the Customer where the change materially affects the Customer's risk or contractual requirements.\n\n## 4. Subprocessors\n\nThe Customer gives **specific / general written authorisation - select one** for Simtec to use the subprocessors listed in Schedule 3.\n\nWhere general authorisation applies, Simtec will give the Customer **notice period and notification method to be completed** before adding or replacing a subprocessor, so the Customer has a reasonable opportunity to object on data protection grounds.\n\nSimtec will:\n\n- carry out proportionate checks before appointing a subprocessor;\n- put written data protection terms in place that provide an equivalent level of protection for the relevant personal data;\n- remain responsible to the Customer for the subprocessor's performance of those obligations; and\n- make current subprocessor information available by **method to be completed**.\n\nIf the parties cannot resolve a reasonable objection, the available mitigation, service change, or termination rights are **to be completed or governed by the Main Agreement**.\n\n## 5. International Transfers\n\nUnless Schedule 1 records a different location agreed by the parties, Simtec will host primary customer application data, including database records and application files, in UK or EEA regions. This does not prevent approved suppliers from processing account, support, security, traffic, or service metadata elsewhere where a lawful transfer mechanism and appropriate safeguards apply.\n\nSimtec will not initiate a restricted transfer of the personal data except:\n\n- on the Customer's documented instructions; and\n- where a lawful UK transfer mechanism applies.\n\nSchedule 3 must identify known processing locations and the applicable adequacy coverage, UK International Data Transfer Agreement, UK Addendum, binding corporate rules, exception, or other lawful mechanism. Where required, the responsible party will complete and retain a proportionate transfer risk assessment or data protection test.\n\nThe parties' responsibilities for transfer documentation and supplementary measures are **to be completed**.\n\n## 6. Data Subject Requests\n\nTaking account of the nature of the processing, Simtec will provide reasonable assistance for the Customer to respond to requests from people exercising their data protection rights.\n\nUnless legally authorised or required to respond directly, Simtec will refer a request relating to Customer-controlled personal data to the Customer without undue delay. Customer request contact: **to be completed**.\n\nAny fees permitted for exceptional or additional assistance must be agreed under the Main Agreement before work begins where practicable.\n\n## 7. Personal Data Breaches\n\nSimtec will notify the Customer without undue delay after becoming aware of a personal data breach affecting the personal data processed under this agreement.\n\nInitial notification target, if contractually agreed: **to be completed; do not promise a fixed period unless operationally achievable**.\n\nAs information becomes available, Simtec will provide reasonable details of:\n\n- the nature of the breach;\n- the affected systems, data, and people or approximate numbers where known;\n- likely consequences;\n- containment, investigation, and remediation measures; and\n- the Simtec contact for follow-up.\n\nSimtec will provide reasonable cooperation to support the Customer's assessment and legally required notifications. Notification by Simtec is not an admission of fault or liability.\n\nCustomer security contact: **to be completed**.\n\nSimtec security contact: **Director to confirm a monitored route**.\n\n## 8. Compliance Assistance\n\nTaking account of the nature of processing and information available to Simtec, Simtec will provide reasonable assistance with:\n\n- security-of-processing assessments;\n- personal data breach notifications and communications;\n- data protection impact assessments; and\n- prior consultation with the ICO where required.\n\nThe scope, timing, confidentiality, and permitted fees for substantial additional assistance are governed by **the Main Agreement or terms to be completed**.\n\n## 9. Return And Deletion\n\nAt the end of the relevant services, Simtec will, at the Customer's choice and subject to the completed Schedule 1:\n\n- return the personal data in an agreed reasonably available format; and/or\n- delete or anonymise the personal data and existing copies.\n\nThis does not require deletion where UK law requires retention. Data may remain in protected backups until expiry under the agreed backup-retention cycle, provided it is not restored for ordinary use and remains subject to this agreement.\n\nThe Customer must request any return before **period to be completed**. Active-system deletion period, backup expiry, deletion method, and any exceptions must be specified in Schedule 1.\n\n## 10. Information, Audits And Inspections\n\nSimtec will make available information reasonably necessary to demonstrate compliance with the processor obligations applying to the services. Evidence may include current certifications, approved policy summaries, supplier information, questionnaire responses, or other proportionate materials.\n\nAudit arrangements, including notice, frequency, confidentiality, non-disruption, use of independent auditors, security restrictions, allocation of costs, and treatment of other customers' information, are **to be completed or governed by the Main Agreement**.\n\nSimtec will inform the Customer if it believes an audit instruction infringes applicable data protection law.\n\n## 11. Records And Regulatory Cooperation\n\nSimtec will maintain records required of it as a processor and cooperate with the ICO where legally required. Sensitive security, personnel, customer, or incident evidence may be supplied in a controlled manner or through an independent assurance mechanism rather than by unrestricted disclosure.\n\n## 12. Liability, Term And General Terms\n\nThis agreement continues while Simtec processes the personal data for the Customer. Liability, indemnities, governing law, jurisdiction, termination, and notices are governed by **the Main Agreement or replacement wording to be legally reviewed**.\n\n## Signatures\n\n| For the Customer | For Simtec Consult Ltd |\n| --- | --- |\n| Name: | Name: |\n| Title: | Title: Director |\n| Signature: | Signature: |\n| Date: | Date: |\n\n\\# Schedule 1 - Processing Details\n\nComplete this schedule separately for each materially different service or project.\n\nUse this schedule to record any negotiated customer requirements that differ from Simtec's standard operating approach. Requirements that affect architecture, hosting location, suppliers, backup, recovery, testing, access, retention, deletion, incident notification, or AI use should be agreed before the affected design or delivery decision where practicable.\n\n| Item | Agreed detail |\n| --- | --- |\n| Service / project | To be completed |\n| Subject matter | To be completed |\n| Nature and purpose | To be completed |\n| Processing activities | Collection / access / hosting / storage / development / support / migration / deletion - select and describe |\n| Duration | To be completed |\n| Categories of people | To be completed |\n| Categories of personal data | To be completed |\n| Special category or criminal-offence data | None unless expressly described and approved here |\n| Customer instructions | Main Agreement, statement of work, support requests, and other documented instructions to be identified |\n| Hosting and storage requirements | Primary customer application data hosted in UK or EEA regions unless a different location is agreed here. Add any provider, geographic, architecture, or endpoint restrictions. |\n| Permitted access locations | To be completed, including any remote support access outside the UK |\n| Local device processing | Prohibited / permitted subject to confirmed controls - select and describe |\n| Production data in development or test | Prohibited unless expressly approved / alternative rule to be completed |\n| Active-service retention | To be completed |\n| Logs, tickets, communications, and repository retention | To be completed |\n| Return format and request period | To be completed |\n| Primary-system deletion after termination | To be completed |\n| Backup expiry or deletion | To be completed |\n| Legal or contractual retention exceptions | To be completed |\n| Customer rights-request contact | To be completed |\n| Customer incident contact | To be completed |\n| Simtec incident contact | Director to confirm monitored route |\n| Customer-specific AI restriction | To be completed |\n| Other negotiated customer requirements | To be completed, including any delivery, cost, or supplier dependencies |\n\n\\# Schedule 2 - Technical And Organisational Measures\n\nSelect, verify, and describe the measures that actually apply. Delete generic text that is not true for the service.\n\n## Governance And Personnel\n\n- Director-owned security and data protection policies.\n- Whole-organisation Cyber Essentials certification valid to 17 June 2027.\n- Confidentiality obligations for authorised personnel.\n- Security responsibilities and incident reporting requirements.\n- Supplier, risk, access, and policy review processes.\n\nAdditional or service-specific measures: **to be completed**.\n\n## Identity And Access\n\n- Named accounts and access based on role, project, and business need.\n- Director approval and recording of administrator access.\n- MFA for cloud users and administrators where available.\n- Separate use of administrator credentials for administrative tasks.\n- Removal or revocation of accounts, sessions, keys, tokens, and access when no longer needed.\n\nService-specific access model and review cadence: **to be completed**.\n\n## Data Protection And Encryption\n\n- Approved systems and data-minimisation requirements.\n- Secure transport and at-rest protection as verified for the selected service.\n- Secrets kept out of source control and held in approved secret-management locations.\n- Local copies avoided and deleted when no longer needed.\n\nEncryption protocols, provider controls, key ownership, device encryption, backup encryption, and exceptions: **to be completed**.\n\n## Device And Endpoint Security\n\n- Supported operating systems and software.\n- High-risk or critical security updates within 14 days.\n- Screen locks, device firewalls, malware protection or trusted application-source controls.\n- Separate local administrator use where needed.\n\nFull-disk encryption, remote wipe, device verification, disposal, and local customer-data rule: **Director to confirm**.\n\n## Software Development And Change\n\n- Project-limited source-control and deployment access.\n- Protected secrets and separation between environments where practical.\n- Supported dependencies and risk-based remediation.\n- Proportionate code, configuration, permission, and sensitive-workflow review.\n- Recorded material and higher-risk changes.\n\nRequired peer review, automated scanning, security testing, production-data restrictions, remediation targets, and release controls: **to be completed**.\n\n## Hosting And Network Security\n\n- Approved hosting and cloud services.\n- Restricted firewall rules and administrator access.\n- Key-based SSH where used.\n- Database access restricted where exposed.\n- Supported server software and security updates.\n\nArchitecture, tenancy, ports, administrative path, monitoring, logging, and service-specific controls: **to be completed in a controlled attachment if sensitive**.\n\n## Backup, Availability And Recovery\n\n- Protected backup or equivalent recovery arrangements where verified for the service.\n- Annual and change-triggered review or testing for material recovery processes.\n- Incident recovery process, including clean restore and credential rotation where appropriate.\n\nBackup frequency, retention, separation, encryption, RPO, RTO, restore-test date or cadence, and exclusions: **to be completed**.\n\n## Incident Management\n\n- Prompt internal reporting and Director-led triage.\n- Containment, investigation, recovery, notification assessment, and lessons learned.\n- Incident and breach records maintained outside the public policy repository.\n\nCustomer notification target, contacts, update cadence, and report expectations: **to be completed**.\n\n\\# Schedule 3 - Approved Subprocessors And Transfers\n\nCopy only verified, applicable entries from customer-subprocessor-list.md.\n\n| Subprocessor legal entity | Service and purpose | Personal data | Processing locations | Transfer mechanism | Customer authorisation date |\n| --- | --- | --- | --- | --- | --- |\n| To be completed | To be completed | To be completed | To be completed | To be completed | To be completed |\n\n\\# Customer Completion And Review Record\n\n| Date | Reviewer | Review | Outcome |\n| --- | --- | --- | --- |\n| To be completed | Director | Operational accuracy and consistency with internal policy | Pending |\n| To be completed | Legal reviewer or recorded Director decision | UK data protection and contractual suitability | Pending |\n| To be completed | Customer / contract owner | Service-specific schedule and contacts | Pending |\n"
  },
  {
    "slug": "data-protection-and-retention-policy",
    "category": "data-protection",
    "name": "Data Protection and Retention",
    "title": "Data Protection and Retention Policy",
    "description": "Simtec Consult - Data Protection and Retention Policy",
    "version": "1.3",
    "updated": "3 August 2026",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "employees, contractors, company systems, client data"
      },
      {
        "label": "Related to",
        "value": "Cyber Essentials, UK GDPR, Data Protection Act 2018, Data (Use and Access) Act 2025"
      },
      {
        "label": "Next review due",
        "value": "2026-10-03"
      }
    ],
    "body": "## Purpose\n\nSimtec must protect personal data and business data in line with UK GDPR, the Data Protection Act 2018, ICO accountability expectations, customer obligations, and Cyber Essentials security controls.\n\n## Policy\n\nStaff and contractors must use personal data only for approved business purposes, collect and retain only what is needed, keep data accurate where Simtec is responsible for it, store data only in approved systems, protect data with access controls, MFA and encryption where available, and report suspected loss, unauthorised access, or accidental disclosure promptly.\n\nCompany and client data must be stored only in approved locations such as Google Workspace, approved GitHub repositories, AWS-hosted customer or internal systems, approved customer systems, and approved business cloud services. Staff should avoid local storage of client data unless there is a clear business need, and must delete local copies when no longer required.\n\nWhere Simtec hosts a customer application, primary application data, including database records and application files, must be hosted in UK or EEA regions unless a different location is agreed with the customer in writing. Approved suppliers may process account, support, security, traffic, or service metadata elsewhere only where applicable data protection and international transfer requirements are addressed.\n\nAccess to personal data must be granted only for a business need, limited by role and project, removed promptly when no longer needed, protected by named accounts and MFA where available, and reviewed when roles, projects, or suppliers change.\n\nSimtec should maintain proportionate records of material personal data processing where it acts as controller or processor. Records should cover purpose, data categories, systems or suppliers, customer or data owner, retention expectation, access groups, and international transfer considerations.\n\nSimtec must provide a way for people to make data protection complaints. Complaints must be acknowledged within 30 days, investigated without undue delay, kept updated where needed, and closed by telling the person the outcome.\n\nRequests to exercise data protection rights, including access, rectification, erasure, restriction, portability, objection, and not being subject to solely automated decisions, must be recorded, checked for identity and authority where needed, assessed promptly, and answered within the applicable UK GDPR deadline. Where Simtec acts as processor, the request must be referred to the relevant customer/controller without undue delay unless Simtec is authorised to respond.\n\nData must not be kept longer than needed. Accounting, tax, finance, contract and commercial records are generally retained for 6 years unless a longer legal or contractual reason applies. Customer project records, support correspondence, source code, deployment history, recruitment data, security logs, and incident records must be retained only for proportionate business, legal, contractual, audit, support, or lessons-learned reasons.\n\nWhen data is no longer needed, Simtec must delete, anonymise, or return it using a method appropriate to the system. This may include deleting cloud files, removing local project data, deleting database exports, revoking shared links, and removing repository, deployment, or support access.\n\nNew systems, suppliers, and customer features that involve personal data should consider data minimisation, access control, auditability, security updates, backups, secure deletion, and whether a data protection impact assessment is needed.\n\nSuspected personal data breaches must be handled under policies/incident-response-and-personal-data-breach-plan.md.\n\n## Review\n\nThis policy is reviewed annually, when processing changes materially, and after significant data incidents.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-08-03 | Policy Manager | Added the approved default commitment to host primary customer application data in UK or EEA regions, with written customer agreement required for a different location and safeguards for other supplier processing. | 2026-10-03 |\n| 2026-07-03 | Policy Manager | Added concise data-subject-rights handling because the weekly review found a material UK GDPR process gap for a firm handling customer and CRM personal data. | 2026-10-03 |\n| 2026-06-22 | Policy Manager | Added ICO data protection complaints handling requirements. | 2026-09-22 |\n| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |\n"
  },
  {
    "slug": "incident-response-and-personal-data-breach-plan",
    "category": "data-protection",
    "name": "Incident Response and Personal Data Breach Plan",
    "title": "Incident Response and Personal Data Breach Plan",
    "description": "Simtec Consult - Incident Response and Personal Data Breach Plan",
    "version": "1.1",
    "updated": "",
    "owner": "Director",
    "details": [
      {
        "label": "Status",
        "value": "Approved"
      },
      {
        "label": "Applies to",
        "value": "employees, contractors, company systems, customer systems administered by Simtec, personal data handled by"
      }
    ],
    "body": "Simtec\n\nRelated to: Cyber Essentials, UK GDPR, Data Protection Act 2018\n\nLast reviewed: 2026-07-03\n\nNext review due: 2026-10-03\n\n## Purpose\n\nThis plan defines how Simtec identifies, contains, investigates, recovers from, and learns from cyber security incidents and personal data breaches.\n\n## What To Report\n\nStaff and contractors must report suspected incidents promptly to a Director. Reportable events include lost or stolen work devices, suspected account compromise, unexpected MFA prompts, malware, exposed secrets or SSH keys, client data sent to the wrong recipient, unauthorised access, exposed private repositories or databases, critical vulnerabilities, backup failures affecting recovery, and supplier breaches affecting Simtec or customer data.\n\n## Severity\n\n| Severity | Description | Examples |\n| --- | --- | --- |\n| Critical | Active compromise, major customer impact, high-risk personal data breach, or loss of core services. | Ransomware, production data exfiltration, administrator account takeover. |\n| High | Material risk requiring urgent containment but limited confirmed impact. | Leaked deployment key, exploited server vulnerability, lost device with client data. |\n| Medium | Security event needing investigation and remediation. | Phishing click without confirmed compromise, suspicious login blocked by MFA. |\n| Low | Minor event or near miss. | Spam, failed login noise, misconfiguration caught before exposure. |\n\n## Response Process\n\nThe Director or nominated responder must triage the incident by recording the date and time, identifying affected systems, users, customers and data, assigning severity, preserving evidence, and deciding immediate containment actions.\n\nContainment may include resetting passwords, revoking sessions and tokens, disabling accounts, removing public access, blocking IP addresses or firewall rules, isolating affected servers or devices, pausing deployments, and contacting suppliers or customers.\n\nInvestigation should establish what happened, when it started and was detected, affected systems and data, whether personal data was involved, whether customer, ICO, NCSC, police, insurer, or contractual notification is required, root cause, and corrective actions.\n\nRecovery may include restoring from clean backups, rebuilding servers or services, applying vulnerability fixes, rotating secrets, re-enabling access only after checks, monitoring for recurrence, and confirming customer-facing services are working.\n\nAfter a material incident, Simtec must record timeline, impact, root cause, actions taken, notifications made, preventive improvements, and any policy or control changes needed.\n\n## Personal Data Breach Assessment\n\nA personal data breach is a security incident causing accidental or unlawful destruction, loss, alteration, unauthorised disclosure of, or access to personal data.\n\nFor suspected personal data breaches, Simtec must assess the type and volume of personal data, number and type of affected people, sensitivity, whether data was encrypted or otherwise protected, likely harm, and whether affected people need advice or support.\n\nIf a breach is likely to result in a risk to people's rights and freedoms, Simtec must report it to the ICO without undue delay and, where feasible, within 72 hours of becoming aware of it. If the breach is likely to result in a high risk to affected people, Simtec must inform them without undue delay. Decisions not to report must be documented.\n\nWhere Simtec processes personal data for a customer/controller, Simtec must notify that customer/controller without undue delay after becoming aware of a personal data breach affecting that data, so the customer can meet its own legal and contractual duties.\n\n## Incident Records\n\nSimtec must keep an incident and breach log recording reference number, date/time reported, reporter, severity, affected systems or suppliers, data affected, actions taken, notification decisions, owner, closure date, and lessons learned.\n\n## Review\n\nThis plan is reviewed annually and after significant incidents, personal data breaches, or near misses.\n\n## Review History\n\n| Date | Reviewer | Description | Next review due |\n| --- | --- | --- | --- |\n| 2026-07-03 | Policy Manager | Added processor-to-controller breach notification because the weekly review found a material gap for customer systems and personal data handled as processor. | 2026-10-03 |\n| 2026-06-03 | Policy Manager | Created current policy document aligned to Simtec requirements and relevant Cyber Essentials answers. | 2026-09-03 |\n"
  },
  {
    "slug": "equality-diversity-and-inclusion-policy",
    "category": "people-workplace",
    "name": "Equality, Diversity and Inclusion",
    "title": "Equality, Diversity and Inclusion Policy",
    "description": "EQUALITY, DIVERSITY AND INCLUSION POLICY – SIMTEC CONSULT",
    "version": "1.0",
    "updated": "26 August 2026",
    "owner": "Joseph O’Sullivan, Managing Director",
    "details": [
      {
        "label": "Next review date",
        "value": "26 August 2027"
      },
      {
        "label": "Approval status",
        "value": "Approved"
      }
    ],
    "body": "Simtec Consult Limited is committed to providing an inclusive working environment and equal opportunities in employment and business relationships. We value difference, make decisions fairly and do not tolerate unlawful discrimination, harassment, victimisation or bullying.\n\n## 1. SCOPE AND LEGAL FRAMEWORK\n\nThis policy applies to directors, employees, workers, applicants, consultants, contractors and others working with Simtec. It covers recruitment, pay, benefits, development, allocation of work, performance, promotion, conduct, termination and dealings with customers and suppliers. It supports compliance with the Equality Act 2010.\n\n## 2. PROTECTED CHARACTERISTICS\n\nSimtec will not unlawfully discriminate because of age, disability, gender reassignment, marriage or civil partnership, pregnancy or maternity, race (including colour, nationality and ethnic or national origin), religion or belief, sex or sexual orientation. We also seek to avoid unfair treatment arising from working pattern, caring responsibilities, socio-economic background or other irrelevant factors.\n\n## 3. OUR COMMITMENTS\n\nSimtec will:\n\n- make employment and contracting decisions using objective, role-relevant criteria;\n- use inclusive language and avoid unnecessary barriers in recruitment and work allocation;\n- consider and implement reasonable adjustments for disabled people and those with physical or mental health conditions;\n- provide fair access to information, support, development and progression;\n- maintain a working environment free from harassment, sexual harassment, bullying and victimisation;\n- address concerns promptly and protect people from retaliation for raising them.\n\n## 4. REMOTE WORKING AND ACCESSIBILITY\n\nBecause Simtec operates predominantly remotely, managers must consider accessibility of digital tools, meetings, communications and home-working arrangements. Adjustments may include changes to equipment, software, communication methods, hours, workload, duties, meeting formats or travel requirements, subject to individual need and reasonableness.\n\n## 5. RESPONSIBILITIES AND CONDUCT\n\nThe Managing Director has overall responsibility for this policy. Managers must apply it consistently, consider adjustments and respond to concerns. Everyone covered by the policy must treat others with dignity and respect and must not encourage, participate in or ignore discriminatory conduct.\n\n## 6. RAISING CONCERNS\n\nEmployees should raise employment concerns with the Managing Director using the appropriate grievance or informal resolution route. Serious wrongdoing or systemic breaches may be reported under the Whistleblowing Policy. Contractors and applicants may raise concerns directly with the Managing Director. Complaints will be handled fairly, sensitively and as confidentially as practicable.\n\n## 7. MONITORING AND REVIEW\n\nSimtec will review recruitment, complaints, adjustments and other relevant information proportionately to identify barriers or recurring issues. Personal information will be handled in accordance with data protection requirements. This policy will be communicated at induction and reviewed at least annually.\n\n## APPROVAL\n\nApproved by: Joseph O’Sullivan, Managing Director\n\nSignature:\n\nDate: 26 August 2026\n"
  },
  {
    "slug": "health-and-safety-policy",
    "category": "people-workplace",
    "name": "Health and Safety",
    "title": "Health and Safety Policy",
    "description": "HEALTH AND SAFETY POLICY – SIMTEC CONSULT",
    "version": "1.0",
    "updated": "26 August 2026",
    "owner": "Joseph O’Sullivan, Managing Director",
    "details": [
      {
        "label": "Next review date",
        "value": "26 August 2027"
      },
      {
        "label": "Approval status",
        "value": "Approved"
      }
    ],
    "body": "Simtec Consult Limited is committed to protecting the health, safety and welfare of employees, workers, contractors, customers, visitors and others who may be affected by our activities. We will manage risks proportionately and comply with the Health and Safety at Work etc. Act 1974 and other applicable requirements.\n\n## 1. STATEMENT OF INTENT\n\nSimtec will provide and maintain, so far as reasonably practicable, safe working arrangements, suitable equipment, appropriate information and instruction, consultation, welfare arrangements and competent support. Health and safety is considered alongside service quality, security and commercial decisions.\n\n## 2. RESPONSIBILITIES\n\n### 2.1 Overall responsibility\n\nJoseph O’Sullivan, Managing Director, has overall and final responsibility for health and safety, approves this policy and ensures that appropriate resources and arrangements are available. Joseph O’Sullivan is also the responsible person for deciding and making reports under the Reporting of Injuries, Diseases and Dangerous Occurrences Regulations 2013 (RIDDOR).\n\n### 2.2 Day-to-day co-ordination\n\nMarc Rayner, Head of Operations, is the day-to-day Health and Safety Lead. He co-ordinates risk assessments, advises on controls, follows up actions and supports implementation and review. Contact: 07810 897639 / marc.rayner@kevinedward.co.uk.\n\n### 2.3 Workers\n\nAll workers must take reasonable care of themselves and others, co-operate with Simtec, follow instructions and customer-site rules, use equipment correctly, report hazards and incidents promptly and avoid intentionally misusing safety equipment or controls.\n\n## 3. RISK ASSESSMENT AND CONSULTATION\n\nSimtec will maintain proportionate risk assessments covering its actual activities and review the risk-assessment register at least every six months, after a significant change or incident, and when there is reason to believe an assessment is no longer valid. Findings and actions will be communicated to affected workers. Workers may raise concerns or suggestions directly with the Managing Director or Health and Safety Lead.\n\n## 4. HOME WORKING AND DISPLAY SCREEN EQUIPMENT\n\nSimtec operates predominantly through home working and approved remote locations. Regular display screen equipment users must complete a DSE and home-working assessment, maintain a suitable workstation, take appropriate breaks and report discomfort, equipment defects or changes in circumstances. Simtec will review concerns and provide reasonable equipment, guidance or adjustments where appropriate.\n\n## 5. OCCUPATIONAL HEALTH, STRESS AND FATIGUE\n\nOccupational health, mental health and work-related stress are managed under the Stress and Mental Wellbeing at Work Policy. Fatigue, workload, working hours, isolation, travel and individual health needs will be considered in risk assessment and work planning. Reasonable adjustments and qualified external advice will be obtained where appropriate.\n\n## 6. BUSINESS TRAVEL AND DRIVING\n\nTravel must be planned to minimise fatigue and unnecessary risk. Drivers must be licensed, insured for business use where required, fit to drive and use a roadworthy vehicle. Mobile phones must not be used hand-held while driving. Workers must stop, rest, delay or rearrange travel if tired, unwell, affected by medication or unsafe conditions. Rail or overnight accommodation should be considered where it reduces risk.\n\n## 7. CLIENT PREMISES AND CONSTRUCTION SITES\n\nSimtec does not normally carry out construction work, make construction deliveries, install physical equipment or interface with construction operations. Attendance at client premises is generally limited to meetings, discovery, training, consultation or software support. Workers must follow visitor arrangements, inductions, access restrictions, emergency procedures and reasonable PPE requirements. Any proposed activity beyond normal visitor or office-based work must be assessed and approved in advance.\n\n## 8. EQUIPMENT, ELECTRICAL SAFETY AND WELFARE\n\nWork equipment must be suitable, maintained and used as instructed. Defective equipment must be taken out of use and reported. Workers must visually check leads, chargers and equipment and must not undertake electrical repairs unless competent and authorised. Home workers must maintain reasonable lighting, ventilation, temperature, space and welfare arrangements and report material concerns.\n\n## 9. FIRST AID, EMERGENCIES AND LONE WORKING\n\nHome workers should use normal household emergency services and maintain access to basic first-aid supplies. At customer premises, the host’s emergency and first-aid arrangements apply. Remote workers must maintain agreed communication and contact arrangements. Additional lone-working controls will be considered where work location, timing or personal circumstances create increased risk.\n\n## 10. INCIDENTS, NEAR MISSES AND RIDDOR\n\nAll work-related accidents, injuries, ill-health concerns, dangerous occurrences and near misses must be reported promptly to the Managing Director and Health and Safety Lead and recorded. Immediate medical or emergency needs take priority. Simtec will investigate proportionately, preserve relevant information, implement corrective actions and determine whether a RIDDOR or other notification is required.\n\n## 11. CONTRACTORS AND SUPPLIERS\n\nContractors and suppliers must be competent for the work they perform and must co-operate with Simtec’s health and safety arrangements. Appointment and monitoring will be proportionate to risk. Where a contractor controls its own work, Simtec will confirm responsibilities, relevant information, interfaces and reporting routes.\n\n## 12. INFORMATION, TRAINING AND MONITORING\n\nHealth and safety information will be provided at induction and when risks or arrangements change. Additional training or competent advice will be provided where required. The Managing Director and Health and Safety Lead will review incidents, assessments, actions, worker feedback and changes to work at least annually.\n\n## 13. APPROVAL\n\nSigned: Name: Joseph O’Sullivan\n\nTitle: Managing Director\n\nDate: 26 August 2026\n"
  },
  {
    "slug": "stress-and-mental-wellbeing-at-work-policy",
    "category": "people-workplace",
    "name": "Stress and Mental Wellbeing at Work",
    "title": "Stress and Mental Wellbeing at Work Policy",
    "description": "STRESS AND MENTAL WELLBEING AT WORK POLICY – SIMTEC CONSULT",
    "version": "1.0",
    "updated": "26 August 2026",
    "owner": "Joseph O’Sullivan, Managing Director",
    "details": [
      {
        "label": "Next review date",
        "value": "26 August 2027"
      },
      {
        "label": "Approval status",
        "value": "Approved"
      }
    ],
    "body": "## 1. ABOUT THIS POLICY\n\nSimtec Consult Limited is committed to protecting the health, safety and wellbeing of its staff. We recognise the importance of identifying and tackling the causes of work-related stress. We also recognise that personal stress, while unrelated to the workplace, can adversely affect the wellbeing of staff at work.\n\nThe purpose of this policy is to set out the measures we have in place to support the mental wellbeing of all our staff.\n\nThis policy does not form part of any contract of employment or other contract to provide services, and we may amend it at any time.\n\nAny information provided to Simtec about an individual’s health will be processed in accordance with our Data Protection and Retention Policy. We recognise that such data is sensitive and will handle it confidentially.\n\n## 2. WHO DOES THIS POLICY APPLY TO?\n\nThis policy applies to all employees, officers, consultants, self-employed contractors, casual workers, agency workers, volunteers and interns.\n\n## 3. WHO IS RESPONSIBLE FOR THIS POLICY?\n\nThe Managing Director has overall responsibility for the effective operation of this policy. Day-to- day implementation is supported by the Health and Safety Lead. Suggestions for changes should be reported to either of them.\n\nQuestions about the day-to-day application of this policy should be referred to the relevant line manager, the Managing Director or the Health and Safety Lead in the first instance.\n\nThis policy will be reviewed annually by the Managing Director and Health and Safety Lead.\n\n## 4. LEGAL OBLIGATIONS\n\nWe have a legal duty to take reasonable care to ensure that staff health is not put at risk by excessive pressures or demands arising from the way work is organised.\n\nThis policy takes account of our obligations under the Health and Safety at Work etc. Act 1974, Management of Health and Safety at Work Regulations 1999, Employment Rights Act 1996, Protection from Harassment Act 1997, Working Time Regulations 1998 and Equality Act 2010.\n\n## 5. UNDERSTANDING STRESS AND MENTAL HEALTH\n\nStress is the adverse reaction people have to excessive pressures or demands placed on them. Stress is not an illness but, sustained over a period of time, it can lead to mental and/or physical illness.\n\nMental health describes our emotional, psychological and social wellbeing. It affects how we think, feel and act and how we cope with the normal pressures of everyday life. Positive mental health is rarely an absolute state because factors inside and outside work affect mental health, meaning that we move on a spectrum that ranges from good to poor mental health.\n\nThere is an important distinction between working under pressure and experiencing stress. Certain levels of pressure are acceptable and normal in every job. They can improve performance, enable individuals to meet their potential and provide a sense of achievement and job satisfaction. However, when pressure becomes excessive it produces stress and undermines mental health.\n\nPressures outside the workplace, whether arising from unexpected or traumatic events such as accidents, illness, bereavement, family breakdown or financial worries, can result in stress and poor mental health. They can also compound normal workplace pressures.\n\nWe recognise that individuals react to similar situations in different ways and that what triggers stress and poor mental health varies from person to person.\n\n## 6. OUR APPROACH TO MENTAL WELLBEING IN THE WORKPLACE\n\nSimtec will:\n\n- promote a culture of open communication by providing formal and informal channels through which staff can raise concerns;\n- take account of stress and mental wellbeing when planning and allocating workloads and provide opportunities to discuss these matters through regular one-to-one discussions;\n- monitor working hours and additional work to help ensure staff are not overworking, and encourage staff to use their holiday entitlement;\n- ensure that risk assessments include or specifically address work-related stress where appropriate;\n- consider requests for flexible working in accordance with applicable law and business requirements;\n- design change-management arrangements to minimise unnecessary uncertainty and stress where workplace reorganisation occurs;\n- maintain procedures to address harassment, bullying, victimisation and other inappropriate behaviour;\n- provide appropriate information and guidance to help staff recognise work-related stress and mental ill health and protect their own wellbeing and that of colleagues;\n- consider appropriate external medical or occupational-health advice and reasonable workplace support for staff affected by, or absent because of, stress or mental ill health.\n\n## 7. SUPPORTING THE IMPLEMENTATION OF THIS POLICY\n\n### 7.1 All staff\n\nAll staff should familiarise themselves with this policy and act in accordance with its aims and objectives. Staff should plan and organise their work to meet personal and organisational objectives and co-operate with support, advice and guidance offered by line managers, the Managing Director or the Health and Safety Lead.\n\nAnyone who experiences or becomes aware of a situation that may result in work-related stress or undermine mental wellbeing at work should raise the matter with their line manager, the Managing Director or the Health and Safety Lead.\n\n### 7.2 Managers\n\nManagers have a responsibility to recognise potential issues of work-related stress or mental ill health in the staff they manage and should seek appropriate advice if they have concerns. In particular, managers should:\n\n- promote a culture of open communication;\n- plan work effectively and provide constructive feedback on performance;\n- ensure staff receive the information and training needed for their work;\n- monitor workloads and reallocate work where reasonably necessary;\n- ensure staff understand the standards of behaviour expected of them and others, and address behaviour that falls below those standards.\n\n### 7.3 External information and urgent support\n\nHelp and information may also be obtained from a GP, NHS 111, Mind at www.mind.org.uk or Samaritans at www.samaritans.org. These external services are independent of Simtec.\n\nIf a member of staff is considered to be at serious and immediate risk of self-harm or harming others, action must be taken straight away. The matter should be referred to the Managing Director or Health and Safety Lead, who will seek appropriate medical advice where reasonably practicable. Every reasonable effort will be made to contact an emergency contact nominated by the individual. Where necessary, the emergency services will be called. The wellbeing of the individual and those around them will always be the first concern.\n\n## 8. ADDRESSING WORK-RELATED STRESS\n\nIf you believe you are suffering from work-related stress, you should discuss this with your line manager in the first instance. If you feel unable to do so, you should contact the Managing Director or Health and Safety Lead.\n\nOnce an issue affecting health comes to our attention, we will discuss with the individual what steps can be taken. Those steps may include:\n\n- reviewing the current role, responsibilities, workload and working hours, with temporary adjustments agreed and reviewed where appropriate;\n- investigating concerns where stress may have been caused by bullying, harassment or other inappropriate behaviour;\n- seeking medical advice, treatment or a medical report from an appropriate medical adviser, specialist or the individual’s GP, with appropriate consent;\n- where the individual is absent through sickness, discussing an appropriate return-to-work programme and any reasonable adjustments.\n\n## 9. ABSENCE DUE TO STRESS OR MENTAL ILL HEALTH\n\nA person who is absent because of work-related stress or mental ill health should follow the sickness absence reporting procedure contained in their contract or otherwise communicated by Simtec.\n\nIn cases of prolonged or repeated absence, Simtec may apply an appropriate sickness absence or capability process, taking account of medical advice and its duties under the Equality Act 2010.\n\n## 10. CONFIDENTIALITY\n\nInformation about stress, mental health and mental wellbeing is highly sensitive. Every member of staff must observe the high level of confidentiality required when dealing with such information, whether supporting a colleague or otherwise involved in the operation of a workplace policy or procedure. A breach of confidentiality may give rise to disciplinary or contractual action.\n\nThere are occasions when information may need to be shared, including:\n\n- where steps are needed to address work-related stress, such as reallocating work within a team;\n- where medical advice is required to support an individual or address concerns;\n- where allegations of harassment, bullying or other misconduct require investigation or proceedings;\n- where an individual presents an immediate danger to themselves or others.\n\nWherever possible, these matters will be discussed with the individual concerned before action is taken.\n\n## 11. PROTECTION FOR THOSE REPORTING STRESS\n\nStaff who report that they are suffering from work-related stress or mental ill health, support a colleague in making such a report, or participate in an investigation connected with this policy in good faith will be protected from intimidation or victimisation.\n\nAnyone who believes they have been subjected to intimidation or victimisation should raise the matter with their line manager, the Managing Director or the Health and Safety Lead. A complaint may also be raised under the appropriate grievance procedure.\n\nIf, after investigation, a person is found to have provided false information in bad faith, they may be subject to disciplinary or contractual action.\n\n## 12. REVIEW\n\nThe Managing Director and Health and Safety Lead will review this policy at least annually and following any significant concern, relevant legal change or material change to Simtec’s workforce or working arrangements.\n\n## APPROVAL\n\nApproved by: Joseph O’Sullivan, Managing Director\n\nSignature:\n\nDate: 26 August 2026\n"
  },
  {
    "slug": "anti-corruption-and-bribery-policy",
    "category": "ethics-responsibility",
    "name": "Anti-Corruption and Bribery",
    "title": "Anti-Corruption and Bribery Policy",
    "description": "ANTI-CORRUPTION AND BRIBERY POLICY – SIMTEC CONSULT",
    "version": "1.0",
    "updated": "26 August 2026",
    "owner": "Joseph O’Sullivan, Managing Director",
    "details": [
      {
        "label": "Next review date",
        "value": "26 August 2027"
      },
      {
        "label": "Approval status",
        "value": "Approved"
      }
    ],
    "body": "Simtec Consult Limited is committed to conducting business honestly, fairly and with integrity. We take a zero-tolerance approach to bribery and corruption and will maintain proportionate procedures designed to prevent bribery by our staff and anyone acting on our behalf.\n\n## 1. PURPOSE AND SCOPE\n\nThis policy supports compliance with the Bribery Act 2010. It applies to directors, employees, workers, consultants, contractors, subcontractors, agents and other persons performing services for or on behalf of Simtec, in the United Kingdom or overseas.\n\nBribery includes offering, promising, giving, requesting or accepting a financial or other advantage with the intention of inducing or rewarding improper performance. It also includes bribery of foreign public officials.\n\n## 2. RESPONSIBILITIES\n\nThe Managing Director has overall responsibility for this policy, for ensuring that bribery risks are considered and for approving higher-risk gifts, hospitality, appointments and transactions. Everyone covered by this policy must read it, act with integrity and report concerns promptly.\n\n## 3. PROHIBITED CONDUCT\n\nNo person acting for Simtec may:\n\n- offer, promise, give, request or accept a bribe, kickback or other improper advantage;\n- make a facilitation payment, except where payment is necessary to protect immediate health or safety and is reported as soon as possible;\n- use a third party to do anything that would be prohibited if done directly;\n- make a political or charitable contribution to obtain an improper business advantage;\n- retaliate against anyone who raises a genuine concern or refuses to participate in bribery.\n\n## 4. GIFTS AND HOSPITALITY\n\nReasonable and proportionate gifts or hospitality may be offered or accepted only where they have a legitimate business purpose, are not intended to influence a decision, are permitted by the recipient’s rules and could withstand public scrutiny. Cash and cash-equivalent gifts are prohibited.\n\nAny gift or hospitality with a value above £50, or any lower-value item that could create an actual or perceived conflict, requires prior written approval from the Managing Director. Approved and declined items must be recorded in the gifts and hospitality register. Repeated items from the same source must be considered cumulatively.\n\n## 5. CONFLICTS, THIRD PARTIES AND PROCUREMENT\n\nActual or potential conflicts of interest must be disclosed to the Managing Director. Simtec will conduct proportionate checks before appointing agents, subcontractors or business partners, particularly where they will represent Simtec, deal with public bodies, operate in higher-risk jurisdictions or control payments. Contracts should include appropriate compliance obligations and termination rights where proportionate.\n\n## 6. RECORDS, COMMUNICATION AND MONITORING\n\nAll invoices, expenses, gifts, hospitality, commissions and other transactions must be recorded accurately and completely. Off-book accounts, misleading descriptions and false documents are prohibited. This policy will be communicated at induction and refreshed in proportion to role and risk. Compliance and the gifts register will be reviewed at least annually.\n\n## 7. REPORTING CONCERNS\n\nConcerns should be raised promptly with the Managing Director or under the Whistleblowing Policy. Where the concern involves the Managing Director, it may be raised with Simtec’s external legal adviser using contact details issued separately. Reports will be handled sensitively and retaliation will not be tolerated.\n\n## 8. BREACHES\n\nA breach may result in disciplinary action, termination of a contractor or supplier relationship, recovery of losses and referral to the police or another authority where appropriate.\n\n## 9. REVIEW\n\nThis policy will be reviewed at least annually and sooner following a relevant legal change, material incident or significant change to Simtec’s activities or supply chain.\n\n## APPROVAL\n\nApproved by: Joseph O’Sullivan, Managing Director\n\nSignature:\n\nDate: 26 August 2026\n"
  },
  {
    "slug": "anti-slavery-and-human-trafficking-policy",
    "category": "ethics-responsibility",
    "name": "Anti-Slavery and Human Trafficking",
    "title": "Anti-Slavery and Human Trafficking Policy",
    "description": "ANTI-SLAVERY AND HUMAN TRAFFICKING POLICY – SIMTEC CONSULT",
    "version": "1.0",
    "updated": "26 August 2026",
    "owner": "Joseph O’Sullivan, Managing Director",
    "details": [
      {
        "label": "Next review date",
        "value": "26 August 2027"
      },
      {
        "label": "Approval status",
        "value": "Approved"
      }
    ],
    "body": "Simtec Consult Limited is committed to acting ethically and with integrity in its business and supply chains. We do not tolerate slavery, servitude, forced or compulsory labour, child labour or human trafficking.\n\n## 1. PURPOSE AND SCOPE\n\nThis policy applies to all directors, employees, workers, consultants, contractors, subcontractors, agents and suppliers. It supports the principles of the Modern Slavery Act 2015 and applies to Simtec’s UK and overseas business relationships.\n\n## 2. OUR BUSINESS AND RISK PROFILE\n\nSimtec is a small UK software development and consultancy business. Its supply chain principally includes specialist software development and consultancy resources, cloud and software providers, professional advisers, recruitment support, office equipment and occasional travel services. Risk is generally low, but overseas labour, labour intermediaries, opaque subcontracting and unusually low pricing may increase risk and require further review.\n\n## 3. OUR REQUIREMENTS\n\nEveryone working for or with Simtec must:\n\n- work voluntarily and be free to leave employment or an engagement in accordance with lawful notice arrangements;\n- not be required to pay recruitment fees or surrender identity documents as a condition of work;\n- receive lawful pay and working conditions and be treated with dignity and respect;\n- not use forced, trafficked, compulsory or child labour;\n- report suspected exploitation or non-compliance promptly;\n- co-operate with proportionate due diligence and provide accurate information about subcontracting and labour arrangements.\n\n## 4. SUPPLIER AND SUBCONTRACTOR DUE DILIGENCE\n\nBefore appointing a supplier or subcontractor, Simtec will consider the location, service, use of labour, ownership and subcontracting chain, reputation and any identified warning signs. Higher- risk engagements may require identity and right-to-work checks, confirmation of employment arrangements, references, contractual warranties, policy evidence or further enquiry. Simtec may suspend or terminate a relationship where concerns are not resolved.\n\n## 5. RECRUITMENT AND WORKING PRACTICES\n\nSimtec will use reputable recruitment routes and will not knowingly engage workers through arrangements involving compulsory fees, withheld documents or coercion. Working hours and workloads must be reasonable, with concerns addressed under the Health and Safety Policy and Stress and Mental Wellbeing at Work Policy.\n\n## 6. REPORTING AND PROTECTION\n\nAnyone who knows or suspects that modern slavery may be occurring must report it to the Managing Director or use the Whistleblowing Policy. Where the concern involves the Managing Director, it may be raised with Simtec’s external legal adviser. Reports will be handled sensitively. No one will suffer retaliation for raising a genuine concern in good faith.\n\n## 7. AWARENESS, MONITORING AND BREACHES\n\nThis policy will be issued to staff and relevant contractors. Targeted awareness or further checks will be provided where risk warrants it. Modern slavery risks, concerns, supplier due diligence and corrective actions will be reviewed at least annually. A breach may result in disciplinary action, termination and referral to an appropriate authority.\n\n## APPROVAL\n\nApproved by: Joseph O’Sullivan, Managing Director\n\nSignature:\n\nDate: 26 August 2026\n"
  },
  {
    "slug": "slavery-and-human-trafficking-statement",
    "category": "ethics-responsibility",
    "name": "Slavery and Human Trafficking Statement",
    "title": "Slavery and Human Trafficking Statement",
    "description": "SLAVERY AND HUMAN TRAFFICKING STATEMENT – SIMTEC CONSULT",
    "version": "1.0",
    "updated": "26 August 2026",
    "owner": "Joseph O’Sullivan, Managing Director",
    "details": [
      {
        "label": "Next review date",
        "value": "26 August 2027"
      },
      {
        "label": "Approval status",
        "value": "Approved"
      }
    ],
    "body": "This is Simtec Consult Limited’s voluntary slavery and human trafficking statement for the financial year ended 31 March 2026. Simtec is below the statutory turnover threshold for mandatory reporting, but publishes this statement to support transparency and responsible procurement.\n\n## 1. ORGANISATION AND SUPPLY CHAIN\n\nSimtec Consult Limited is a company incorporated in Wales under company number 13710785. We provide software development, digital systems and consultancy services, primarily to organisations operating in construction, infrastructure and environmental sectors. Services are delivered by a small core team and selected specialist contractors.\n\nOur supply chain principally comprises specialist software development and consultancy resources, cloud hosting and software providers, professional advisers, recruitment support, office equipment and business travel services. Some specialist services may be supplied from outside the UK.\n\n## 2. POLICIES AND GOVERNANCE\n\nThe Managing Director has overall responsibility for modern slavery risk. Simtec has adopted an Anti-Slavery and Human Trafficking Policy supported by its Whistleblowing Policy, Anti-Corruption and Bribery Policy, Health and Safety Policy and supplier and contractor controls.\n\n## 3. RISK ASSESSMENT AND DUE DILIGENCE\n\nOur direct modern slavery exposure is assessed as low because we provide professional and digital services and maintain direct relationships with a relatively small number of workers and suppliers. We recognise that risk may be higher where labour is supplied through intermediaries, work is subcontracted without visibility, services are delivered in higher-risk jurisdictions or commercial terms appear inconsistent with lawful pay and working conditions.\n\nDuring the year, Simtec managed supplier risk through direct oversight of key relationships and contractual arrangements. A dedicated formal modern slavery audit was not completed. Following review, Simtec is formalising a risk-based due diligence process for new and higher-risk suppliers and subcontractors.\n\n## 4. REPORTING AND REMEDIATION\n\nConcerns may be raised with the Managing Director or through the Whistleblowing Policy. Where a concern involves the Managing Director, it may be raised with Simtec’s external legal adviser. Simtec will assess concerns promptly, protect reporters from retaliation, prioritise the safety of affected people and work with appropriate authorities or specialist organisations where necessary.\n\n## 5. EFFECTIVENESS AND NEXT STEPS\n\nNo confirmed incident of modern slavery was reported to Simtec during the period covered by this statement. This does not constitute a guarantee that every tier of the supply chain is free from risk.\n\nFor the year ending 31 March 2027, Simtec intends to:\n\n- communicate the Anti-Slavery and Human Trafficking Policy to staff and relevant contractors;\n- record risk-based checks for new and higher-risk suppliers and subcontractors;\n- introduce proportionate modern slavery clauses into relevant new contracts and renewals;\n- record concerns, investigations and corrective actions;\n- review this statement and the effectiveness of these measures annually.\n\n## 6. APPROVAL\n\nThis voluntary statement was approved by the Board of Simtec Consult Limited on: 26 August 2026\n\nSigned for and on behalf of Simtec Consult Limited:\n\nSignature: Name: Joseph O’Sullivan\n\nTitle: Managing Director\n\nDate: 26 August 2026\n"
  },
  {
    "slug": "whistleblowing-policy",
    "category": "ethics-responsibility",
    "name": "Whistleblowing",
    "title": "Whistleblowing Policy",
    "description": "WHISTLEBLOWING POLICY – SIMTEC CONSULT",
    "version": "1.0",
    "updated": "26 August 2026",
    "owner": "Joseph O’Sullivan, Managing Director",
    "details": [
      {
        "label": "Next review date",
        "value": "26 August 2027"
      },
      {
        "label": "Approval status",
        "value": "Approved"
      }
    ],
    "body": "Simtec Consult Limited encourages workers to speak up about suspected wrongdoing. Genuine concerns will be taken seriously, considered fairly and handled as confidentially as practicable. No one should suffer retaliation for making a protected disclosure or raising a genuine concern in good faith.\n\n## 1. SCOPE\n\nThis policy applies to employees, officers, consultants, contractors, subcontractors, agency workers, casual workers and others working for or with Simtec. It is intended for concerns in the public interest and is not normally the correct route for a personal employment grievance unless the matter also involves wider wrongdoing.\n\n## 2. WHAT MAY BE REPORTED\n\nA concern may relate to:\n\n- a criminal offence, fraud, bribery, corruption or facilitation of tax evasion;\n- a failure to comply with a legal or regulatory obligation;\n- a danger to health and safety;\n- environmental damage;\n- modern slavery, exploitation, discrimination or serious human-rights concerns;\n- a miscarriage of justice;\n- concealment of any of the above, or retaliation against someone who has raised a concern.\n\n## 3. HOW TO RAISE A CONCERN\n\nRaise the concern as soon as reasonably practicable with Joseph O’Sullivan, Managing Director, verbally or in writing. Explain the background, relevant dates, people involved and why you are concerned. You do not need to prove the allegation, but you should provide information you reasonably believe to be true.\n\nIf the concern involves the Managing Director, or you reasonably believe it would be inappropriate to report it to him, raise it with Simtec’s external legal adviser using the contact details issued separately. You may also seek confidential independent advice from Protect or refer to GOV.UK guidance on prescribed persons.\n\n## 4. CONFIDENTIALITY AND ANONYMITY\n\nSimtec will protect a reporter’s identity so far as reasonably practicable and lawful. Information will be shared only where necessary to assess or investigate the concern, take action or comply with law. Anonymous concerns will be considered, although anonymity may limit investigation and feedback.\n\n## 5. ASSESSMENT AND INVESTIGATION\n\nThe recipient will acknowledge the concern where possible, assess any immediate risk, decide whether an investigation or referral is needed and appoint an appropriate person who is not implicated. The scope and timescale will depend on the seriousness and complexity of the matter.\n\nThe reporter may be asked for further information and will be given appropriate feedback, subject to confidentiality and legal restrictions.\n\n## 6. PROTECTION AND SUPPORT\n\nSimtec will not tolerate dismissal, detrimental treatment, threats or victimisation because a person raised a genuine concern or made a protected disclosure. Any retaliation should be reported immediately. A person who deliberately makes a false allegation or acts maliciously may be subject to disciplinary or contractual action; an unsubstantiated concern raised honestly will not result in action against the reporter.\n\n## 7. EXTERNAL DISCLOSURES\n\nWorkers may have legal protection when making disclosures to an appropriate prescribed person or body. The correct body depends on the subject matter. Workers are encouraged to obtain independent advice before making an external disclosure. Nothing in this policy prevents a lawful report to the police, a regulator or another prescribed person.\n\n## 8. RECORDS AND REVIEW\n\nReports, decisions, investigations and outcomes will be recorded securely with access restricted to those who need it. Personal information will be retained only as long as necessary. The Managing Director will review this policy and any themes arising from reports at least annually.\n\n## APPROVAL\n\nApproved by: Joseph O’Sullivan, Managing Director\n\nSignature:\n\nDate: 26 August 2026\n"
  },
  {
    "slug": "environmental-and-corporate-responsibility-policy",
    "category": "ethics-responsibility",
    "name": "Environmental and Corporate Responsibility",
    "title": "Environmental and Corporate Responsibility Policy",
    "description": "ENVIRONMENTAL AND CORPORATE RESPONSIBILITY POLICY – SIMTEC CONSULT",
    "version": "1.0",
    "updated": "26 August 2026",
    "owner": "Joseph O’Sullivan, Managing Director",
    "details": [
      {
        "label": "Next review date",
        "value": "26 August 2027"
      },
      {
        "label": "Approval status",
        "value": "Approved"
      }
    ],
    "body": "Simtec Consult Limited is committed to operating responsibly, reducing avoidable environmental impacts and contributing positively through its people, services, purchasing and business relationships. Our approach is proportionate to a predominantly remote software development and consultancy business.\n\n## 1. SCOPE AND RESPONSIBILITY\n\nThis policy applies to directors, employees, workers, consultants and contractors. The Managing Director has overall responsibility. Everyone working for Simtec must consider environmental and social impacts when making decisions and must follow relevant customer, supplier and legal requirements.\n\n## 2. ENVIRONMENTAL COMMITMENTS\n\nSimtec will:\n\n- comply with applicable environmental law and customer requirements;\n- use remote meetings and digital records where effective, reducing unnecessary travel, printing and physical storage;\n- plan necessary business travel sensibly and favour lower-impact options where reasonably practicable;\n- use supported, energy-efficient equipment and extend useful life through maintenance, reuse and secure refurbishment where appropriate;\n- reuse, recycle or use authorised waste routes for electrical equipment, batteries, packaging and other business waste;\n- consider energy use, data location, resilience and environmental credentials when selecting material cloud and technology suppliers;\n- avoid exaggerated or unsupported environmental claims and communicate performance honestly.\n\n## 3. SOFTWARE AND CUSTOMER DELIVERY\n\nSoftware design and hosting decisions should consider efficient architecture, unnecessary data retention, avoidable processing, infrastructure use and end-of-life arrangements, alongside security, reliability and customer needs. Where Simtec provides environmental, waste or carbon- management functionality, the system must present data and calculations transparently and must not imply outcomes that have not been evidenced.\n\n## 4. RESPONSIBLE BUSINESS AND SOCIAL VALUE\n\nSimtec will conduct business honestly, treat people fairly and support responsible supply chains. This includes compliance with the Anti-Corruption and Bribery Policy, Anti-Slavery and Human Trafficking Policy, Equality, Diversity and Inclusion Policy, Whistleblowing Policy and data- protection and security requirements.\n\nWe will seek opportunities, proportionate to our size and capability, to:\n\n- use local and small suppliers where they offer suitable value, capability and standards;\n- support skills development and share relevant knowledge and good practice;\n- design accessible and usable digital services;\n- support community or charitable activity approved by the Managing Director without creating conflicts of interest;\n- pay suppliers in accordance with agreed terms and address disputes promptly and fairly.\n\n## 5. SUPPLY CHAIN\n\nSupplier selection and management will consider capability, security, data protection, labour standards, ethical conduct and environmental impact in proportion to the service and risk. Simtec may request evidence, require corrective action or end a relationship where serious or unresolved non-compliance is identified.\n\n## 6. OBJECTIVES AND MONITORING\n\nSimtec will review its significant environmental and corporate-responsibility impacts at least annually. Initial priorities are to maintain a predominantly remote operating model, minimise unnecessary business travel, manage electronic equipment responsibly, review material technology suppliers and improve the recording of business travel and other measurable impacts where proportionate.\n\nThe Managing Director will consider incidents, complaints, supplier concerns, travel, equipment disposal and relevant customer feedback during the annual review and will set practical improvement actions where needed.\n\n## 7. REPORTING CONCERNS AND REVIEW\n\nConcerns should be raised with the Managing Director or through the Whistleblowing Policy. This policy will be reviewed at least annually and following a significant incident, legal change or material change in Simtec’s services or operating model.\n\n## APPROVAL\n\nApproved by: Joseph O’Sullivan, Managing Director\n\nSignature:\n\nDate: 26 August 2026\n"
  }
];
