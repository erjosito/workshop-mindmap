# Security and Resiliency {#security-resiliency}
> Source: [Zero Trust principles and security pillars](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview)
> Source: [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/)
> Talk: Agree the business outcome, the most credible risk scenario, and the evidence needed to justify action.
> Talk: Choose one priority branch, then connect the capability gap to a Microsoft solution and a measurable next step.
> Start with the customer's risks and desired outcomes, then explore capabilities and Microsoft solutions. Cross-links express specific relationships, not automatic integrations or license entitlements.
> Product positioning reviewed against public Microsoft documentation on 2026-12-16. Preview scope, regional availability, and licensing still need confirmation for each opportunity.

- Identity & access {#identity-access}
  > Make sure the right people, workloads, and agents have the right access, for only as long as needed.
  > Talk: Start with the identities that can reach critical data or change production, including automation and external users.
  > Talk: Which identities or privileges would cause the most damage if compromised?
  > Source: [Microsoft Entra product family](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
  - Strong authentication {#strong-authentication}
    > Source: [Authentication methods and their strengths](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-methods)
    > Talk: Distinguish basic MFA coverage from resistance to phishing; prioritize sensitive accounts and recovery paths.
    > Talk: Where do passwords, legacy sign-in methods, or weak enrollment processes still create an entry point?
    > Reduce account takeover with phishing-resistant authentication, and reduce password dependence. Not all MFA methods are phishing-resistant.
    - Microsoft Entra ID {#entra-id}
      > Talk: Use a sign-in journey to connect single sign-on, authentication strength, and access policy rather than presenting separate features.
      > Talk: Which applications and user populations remain outside centrally managed identity controls?
      > Cloud identity and access management for users and applications. Supports single sign-on, MFA, passkeys, and Conditional Access; capabilities depend on the plan and configuration.
      > Source: [Microsoft Entra overview](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
  - Context-aware access {#conditional-access}
    > Source: [How Conditional Access combines signals and decisions](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)
    > Talk: Walk through how access should change for an unmanaged device, a risky sign-in, or a sensitive application.
    > Talk: How will you test policy changes, handle exceptions, and preserve emergency access?
    > Apply access policies using signals such as user, device, application, location, and risk. Conditional Access is an Entra ID capability, not a separate identity provider.
    - Microsoft Entra ID Protection {#id-protection}
      > Talk: Connect risk detections to an owned response such as investigation or a supported risk-based access policy.
      > Talk: Who reviews risky identities, and what evidence is required before restricting access?
      > Detect risky users and sign-ins and use risk-based policies to guide remediation. Complements Conditional Access and endpoint signals.
      > Source: [Entra ID Protection](https://learn.microsoft.com/en-us/entra/id-protection/overview-identity-protection)
  - Least privilege {#least-privilege}
    > Source: [Least privilege in the Zero Trust model](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview)
    > Talk: Separate the ability to authenticate from the permissions available after authentication.
    > Talk: Which standing permissions could be removed today without disrupting a legitimate business task?
    > Remove standing access that is not needed. Review both what an identity can sign in to and what it can do after signing in.
    - Privileged access {#privileged-access}
      > Source: [Privileged Identity Management and just-in-time access](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure)
      > Talk: Compare permanent administrator access with time-bound activation, approval, and an audit trail.
      > Talk: Which operational tasks genuinely need elevated privileges, and for how long?
      > Make administrative access time-bound, approved where appropriate, and auditable rather than permanently assigned.
      - Microsoft Entra PIM {#pim}
        > Talk: Demonstrate a supported role activation with justification and an appropriate activation window.
        > Talk: Which roles should become eligible rather than permanently active, and who will review exceptions?
        > Microsoft Entra Privileged Identity Management provides just-in-time privileged role activation and access reviews for supported Entra and Azure roles.
        > Source: [Privileged Identity Management](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure)
    - Identity lifecycle {#identity-lifecycle}
      > Source: [Identity governance and access lifecycle](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)
      > Talk: Follow one joiner, mover, and leaver through employees, guests, and application access.
      > Talk: Where do role changes or departures leave access behind because ownership is unclear?
      > Keep joiner, mover, and leaver access aligned with people's current responsibilities, including guests and partners.
      - Microsoft Entra ID Governance {#id-governance}
        > Talk: Connect access packages, reviews, and lifecycle workflows to an accountable business owner.
        > Talk: Which recurring access decisions are still handled manually, and how is unnecessary access removed?
        > Govern access with entitlement management, access reviews, and lifecycle workflows. Governance helps determine who should retain access; it does not replace data permissions.
        > Source: [Entra ID Governance](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)
  - Workload identities {#workload-identities}
    > Source: [Workload identities and application authentication](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)
    > Talk: Inventory automation identities separately from human users and challenge unnecessary long-lived secrets.
    > Talk: Which applications can move to managed identity or federation, and what permissions would they retain?
    > Secure applications and automation without sharing user accounts. Prefer managed identities or workload identity federation to long-lived credentials where supported.
    - Microsoft Entra Workload ID {#workload-id}
      > Talk: Review an application's identity, credential model, and granted permissions as separate decisions.
      > Talk: Who owns each service identity and can explain why its current access is necessary?
      > Identity capabilities for applications, services, and containers. Review workload permissions, credentials, and supported risk policies separately from workforce access.
      > Source: [Workload identities](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)
  - Customers & partners {#external-identities}
    > Source: [External ID scenarios and identity boundaries](https://learn.microsoft.com/en-us/entra/external-id/external-identities-overview)
    > Talk: Separate workforce collaboration with partners from sign-up and sign-in for customer-facing applications.
    > Talk: Which external-user journey are we solving, and who owns access removal and support?
    > Distinguish business-to-business collaboration from identity for customer-facing applications; the tenant model and user journeys differ.
    - Microsoft Entra External ID {#external-id}
      > Talk: Start with the intended tenant model and external-user experience before selecting capabilities.
      > Talk: What authentication, branding, lifecycle, and licensing requirements apply to this audience?
      > Secure access for external users, including partner collaboration and customer identity scenarios. Confirm the right tenant and licensing model for the use case.
      > Source: [External identities](https://learn.microsoft.com/en-us/entra/external-id/external-identities-overview)
  - Secure user connectivity {#secure-connectivity}
    > Source: [Global Secure Access architecture and traffic acquisition](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)
    > Talk: Compare granting access to a specific application with granting broad access to a network.
    > Talk: Which internet or private-application journeys still rely on network location as the main trust signal?
    > Apply identity-aware access to internet and private applications instead of trusting a user merely because they are on a corporate network.
    - Microsoft Entra Internet Access {#entra-internet-access}
      > Talk: Connect identity-aware web controls with Shadow AI application discovery and supported prompt or agent-traffic inspection.
      > Talk: Which traffic is actually forwarded, which inspection features are enabled, and what privacy and licensing constraints apply?
      > Identity-centric secure web and AI gateway capabilities in Global Secure Access. Shadow AI discovery identifies app use; Generative AI Insights adds supported prompt and remote MCP visibility. Inspection and agent coverage depend on acquired traffic, configuration, supported platforms, and feature availability. This is not an endpoint detection product.
      > Source: [Microsoft Entra product family](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
      > Source: [Global Secure Access Shadow AI discovery](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
      > Source: [Generative AI Insights (preview)](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)
    - Microsoft Entra Private Access {#private-access}
      > Talk: Select a private application and discuss the access path, user policy, and deployment prerequisites.
      > Talk: Which VPN use cases can be scoped to individual applications, and which need separate validation?
      > Zero Trust network access to private applications and resources. Evaluate application reachability and client requirements rather than assuming a drop-in replacement for every VPN scenario.
      > Source: [Microsoft Entra product family](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)

- Data protection {#data-protection}
  > Discover important data, understand its exposure, and protect it throughout its lifecycle. These controls matter before and after enabling AI.
  > Talk: Follow a sensitive document from creation and discovery through sharing, AI use, retention, and deletion.
  > Talk: Which information must not be exposed, and who can currently discover it?
  > Source: [Microsoft Purview overview](https://learn.microsoft.com/en-us/purview/purview)
  - Discover & classify {#classification}
    > Source: [Information protection and classification](https://learn.microsoft.com/en-us/purview/information-protection)
    > Talk: Agree a small, meaningful classification scheme tied to business consequences and handling rules.
    > Talk: Can data owners identify their most sensitive information and explain how it is classified today?
    > Identify sensitive information and apply a consistent classification scheme. Labels describe sensitivity; applying a label does not automatically configure every protection control.
    - Sensitivity labels {#sensitivity-labels}
      > Source: [What sensitivity labels do and where they apply](https://learn.microsoft.com/en-us/purview/sensitivity-labels)
      > Talk: Distinguish the label's meaning from the encryption, sharing, and other settings associated with it.
      > Talk: Where should users choose a label, and where would defaults or supported automation be appropriate?
      > Use user-applied, default, or automatic labels as appropriate. Define label meaning, publishing scope, encryption, and sharing behavior deliberately.
      - Microsoft Purview Information Protection {#information-protection}
        > Talk: Demonstrate a labeled information-sharing journey across the applications the customer actually uses.
        > Talk: Which sensitive content, users, and supported locations should be included in the first rollout?
        > Discover, classify, and protect sensitive information with sensitivity labels and related capabilities across supported applications and services.
        > Source: [Purview Information Protection](https://learn.microsoft.com/en-us/purview/information-protection)
  - Prevent data leakage {#data-leakage}
    > Source: [DLP policies, locations, and enforcement](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
    > Talk: Prioritize a specific leakage path, such as copying sensitive content to an unauthorized destination.
    > Talk: When should policy educate, warn, require justification, or block the action?
    > Detect and restrict inappropriate handling of sensitive content. Coverage differs across endpoints, Microsoft 365, browsers, and AI applications.
    - Microsoft Purview DLP {#dlp}
      > Talk: Start with visibility and policy tuning before enforcing controls that could interrupt normal work.
      > Talk: Who handles DLP alerts and exceptions, and how will you measure reduced leakage without excessive friction?
      > Microsoft Purview Data Loss Prevention uses content and context to detect sensitive-data movement and apply configured controls. Start with discovery and policy tuning before broad enforcement.
      > Source: [Purview Data Loss Prevention](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
  - Reduce oversharing {#access}
    > Source: [SharePoint Advanced Management and content access governance](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
    > Talk: Explain that easier discovery by AI makes existing permission problems more visible, not less important.
    > Talk: Which broad links, stale memberships, or ownerless sites expose information beyond its intended audience?
    > Review existing permissions, broad sharing links, and stale access. AI can make already-accessible information easier to find; it does not make excessive permissions safe.
    - SharePoint Advanced Management {#sam}
      > Talk: Distinguish reducing content discovery from actually changing who can access that content.
      > Talk: Which sites need an owner-led review of sharing, access, and lifecycle before wider Copilot adoption?
      > Governance controls for SharePoint and OneDrive to reduce content sprawl, manage lifecycle, and prevent oversharing. Restricted content discovery and actual access restrictions address different problems.
      > Source: [SharePoint Advanced Management](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
  - Data posture {#data-posture}
    > Source: [Data Security Posture Management and risk insights](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
    > Talk: Prioritize the combination of sensitive content, exposure, user behavior, and business impact.
    > Talk: Which data risks require action first, and how will cloud, data, and identity owners coordinate?
    > Prioritize sensitive-data exposure across users, applications, and AI. Distinguish Purview-centered data risk from cloud infrastructure posture.
    - Microsoft DSPM (preview) {#dspm}
      > Talk: Use a data-risk investigation to connect discovery, prioritization, and protection in the Purview experience.
      > Talk: Which required capabilities are in the preview versus classic experiences, and is that maturity acceptable?
      > Microsoft Data Security Posture Management unifies data-risk discovery, protection, and investigation in the Purview experience. The newer unified experience is preview; distinguish it from classic DSPM experiences.
      > Source: [Microsoft Purview solution areas and DSPM status](https://learn.microsoft.com/en-us/purview/purview)
      > Source: [Data Security Posture Management](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
  - Insider risk {#insider-risk}
    > Source: [Insider risk signals, policies, and privacy](https://learn.microsoft.com/en-us/purview/insider-risk-management)
    > Talk: Discuss proportionate investigation with privacy safeguards rather than treating a risk signal as proof of intent.
    > Talk: Who may review a case, and what approvals and evidence standards apply?
    > Investigate potentially risky behavior with proportionate controls, privacy safeguards, and appropriate organizational oversight.
    - Microsoft Purview Insider Risk Management {#insider-risk-management}
      > Talk: Walk through signal review, contextual investigation, and escalation with appropriate human oversight.
      > Talk: Which leak or misuse scenarios justify a policy, and how will false positives be handled?
      > Correlate signals to help identify and investigate potential data leaks and other insider risks. Signals require review and are not proof of intent.
      > Source: [Microsoft Purview solution areas](https://learn.microsoft.com/en-us/purview/purview)
  - Retention & cleanup {#legacy-data}
    > Source: [Data Lifecycle Management and retention](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)
    > Talk: Separate the need to keep information for an obligation from the need to recover it after an incident.
    > Talk: Which stale information has no clear owner or retention justification but still creates exposure?
    > Decide what to keep, archive, or delete, including stale data that creates storage cost and exposure. Retention for compliance and backup for recovery serve different goals.
    - Microsoft Purview Data Lifecycle Management {#data-lifecycle}
      > Talk: Translate agreed retention and deletion decisions into policies for supported Microsoft 365 content.
      > Talk: Where do legal holds, records requirements, or business exceptions affect the cleanup plan?
      > Apply retention and deletion policies to supported Microsoft 365 information. Records Management provides additional controls for information declared as records.
      > Source: [Microsoft Purview compliance solutions](https://learn.microsoft.com/en-us/purview/purview)
  - Encryption & keys {#encryption}
    > Source: [Key Vault secrets, keys, and certificates](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)
    > Talk: Discuss who can decrypt information as well as whether it is encrypted.
    > Talk: Who owns key access, rotation, recovery, and the response to a compromised credential?
    > Protect information at rest and in transit, and define ownership of encryption keys. Encryption is not a substitute for authorization.
    - Azure Key Vault {#key-vault}
      > Talk: Trace an application's use of a secret or key through access control, rotation, and recovery.
      > Talk: Can the application avoid the secret entirely, and how will it recover from key or credential changes?
      > Manage secrets, keys, and certificates for applications. Plan access, rotation, deletion protection, and recovery; retrieving a secret securely does not make its later use safe.
      > Source: [End-to-end Azure security](https://learn.microsoft.com/en-us/azure/security/fundamentals/end-to-end)

- Threat protection {#threat-protection}
  > Prevent and detect attacks across devices, email, identities, SaaS, and operational environments. Coverage depends on onboarding and supported signals.
  > Talk: Follow an attack across email, devices, identities, and applications to identify gaps between existing controls.
  > Talk: Where do attacks enter, and where would you currently lose visibility?
  > Source: [Microsoft Sentinel and Defender XDR](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)
  - Endpoints {#endpoints}
    > Source: [Endpoint protection and response capabilities](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint)
    > Source: [Intune compliance signals in Conditional Access](https://learn.microsoft.com/en-us/intune/intune-service/protect/conditional-access)
    > Talk: Distinguish configuring and managing a device from detecting and responding to a compromise.
    > Talk: Which user devices or servers are unmanaged, unmonitored, or difficult to contain?
    > Protect user devices and servers, detect suspicious activity, and support investigation and containment.
    - Microsoft Defender for Endpoint {#mde}
      > Talk: Walk from a suspicious device alert to investigation, containment, and a verified response.
      > Talk: Which device groups are onboarded, and who is authorized to isolate a business-critical machine?
      > Endpoint prevention, detection, investigation, and response. Its device signals can also support cloud-app discovery and access decisions when integrations are configured.
      > Source: [Defender XDR product integrations](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
    - Microsoft Intune {#intune}
      > Talk: Connect device configuration, application protection, and compliance to an actual user-access scenario.
      > Talk: What management approach is appropriate for corporate, personal, and shared devices?
      > Manage device configuration, application protection, and compliance. Device management and endpoint threat detection are complementary capabilities, not interchangeable products.
      > Source: [Microsoft Intune overview](https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/what-is-intune)
  - Email & collaboration {#email-collaboration}
    > Source: [Defender for Office 365 protection and investigation](https://learn.microsoft.com/en-us/defender-office-365/mdo-about)
    > Talk: Explore a phishing scenario from message arrival through user reporting and analyst response.
    > Talk: Where do collaboration links, attachments, or external sharing bypass the team's current assumptions?
    > Reduce phishing, malicious links, attachments, and collaboration threats. Pair technical controls with reporting and user awareness.
    - Microsoft Defender for Office 365 {#defender-office}
      > Talk: Demonstrate the supported protection and investigation workflow for the customer's collaboration workloads.
      > Talk: Which prevention, investigation, and training requirements determine the appropriate plan?
      > Protect supported Microsoft 365 collaboration workloads and investigate related attacks. Advanced investigation and training capabilities depend on the selected plan.
      > Source: [Defender XDR product integrations](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
  - Identity attacks {#identity-attacks}
    > Source: [Defender for Identity signals and detection](https://learn.microsoft.com/en-us/defender-for-identity/what-is)
    > Talk: Distinguish preventing a risky sign-in from detecting abuse of an already compromised identity.
    > Talk: Would you recognize an attacker moving through the hybrid identity environment?
    > Detect credential theft and suspicious identity behavior, including hybrid environments. Distinguish prevention policies from threat detection.
    - Microsoft Defender for Identity {#defender-identity}
      > Talk: Identify the supported identity infrastructure signals needed for a meaningful investigation.
      > Talk: How will these detections complement Entra sign-in risk and the team's existing response process?
      > Detect and investigate identity threats using supported identity infrastructure signals. Complements Entra ID Protection; it is not simply another name for the same service.
      > Source: [Defender XDR product integrations](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
  - SaaS & OAuth apps {#saas-security}
    > Source: [Cloud Apps discovery, app risk, and SaaS protection](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)
    > Talk: Review both the SaaS services users access and the applications granted access to organizational data.
    > Talk: Who can approve app consent, and which unused or excessive permissions need review?
    > Discover cloud app use, assess SaaS posture, and review applications that access data through OAuth permissions.
    - Microsoft Defender for Cloud Apps {#mdca}
      > Talk: Frame this around SaaS usage, app governance, and related threats, not cloud infrastructure posture.
      > Talk: Which applications, permissions, and user activities should the initial investigation cover?
      > Cloud app discovery, SaaS security posture, app governance, and threat protection. Unlike Defender for Cloud, its primary focus is SaaS use and cloud applications.
      > Source: [Defender for Cloud Apps overview](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)
  - Vulnerability management {#vulnerability-management}
    > Source: [Vulnerability assessment and remediation workflows](https://learn.microsoft.com/en-us/defender-vulnerability-management/defender-vulnerability-management)
    > Talk: Follow a finding through prioritization, assignment, remediation, and verification rather than stopping at a scan.
    > Talk: Which vulnerabilities remain open because ownership, business impact, or the remediation route is unclear?
    > Find known weaknesses, prioritize using exposure and business impact, assign remediation, and verify closure. Code discovery is a related but distinct workflow.
    - Microsoft Defender Vulnerability Management {#defender-vulnerability-management}
      > Talk: Use asset and exposure context to turn software and configuration findings into a prioritized backlog.
      > Talk: Which assets are covered, and how will security and operations verify that remediation reduced risk?
      > Discover software and configuration weaknesses across supported assets and prioritize remediation. Available capabilities depend on the offering and deployed coverage.
      > Source: [Defender Vulnerability Management](https://learn.microsoft.com/en-us/defender-vulnerability-management/defender-vulnerability-management)
    - Azure Update Manager {#update-manager}
      > Talk: Position operating-system patching as one remediation mechanism, not the answer to every vulnerability.
      > Talk: Which supported servers need coordinated assessment, maintenance windows, and post-update validation?
      > Assess and manage updates for supported Azure and Arc-enabled servers. Patching is one remediation mechanism; not every exposure is resolved by an operating-system update.
      > Source: [Azure Update Manager](https://learn.microsoft.com/en-us/azure/update-manager/overview)
  - Internet-facing exposure {#external-exposure}
    > Source: [External attack surface discovery and inventory](https://learn.microsoft.com/en-us/azure/external-attack-surface-management/overview)
    > Talk: Compare the assets the organization believes it owns with what an external observer can discover.
    > Talk: Which exposed systems lack a clear owner, current security review, or retirement decision?
    > Identify externally discoverable assets and investigate unmanaged exposure, ownership gaps, and potential attack paths.
    - Microsoft Defender EASM {#easm}
      > Talk: Use external discovery to start an ownership and exposure review rather than implying it replaces penetration testing.
      > Talk: How will newly discovered assets be validated, assigned, and brought into normal security processes?
      > Microsoft Defender External Attack Surface Management discovers internet-facing assets and helps teams understand their external attack surface. It does not replace application penetration testing.
      > Source: [Defender EASM overview](https://learn.microsoft.com/en-us/azure/external-attack-surface-management/overview)
  - OT & IoT {#ot-iot}
    > Source: [Defender for IoT capabilities and deployment options](https://learn.microsoft.com/en-us/azure/defender-for-iot/)
    > Talk: Start with operational availability, safety, and change constraints before proposing security interventions.
    > Talk: Which connected environments lack sufficient visibility without risking production disruption?
    > Include operational and connected-device environments when relevant. Availability, safety, and change windows often constrain how security controls can be applied.
    - Microsoft Defender for IoT {#defender-iot}
      > Talk: Validate the deployment approach against the environment's supported protocols and operational constraints.
      > Talk: Who will investigate findings and approve actions that could affect physical operations?
      > Discover and monitor supported OT and IoT environments for security risks and threats. Validate the appropriate deployment model and supported protocols.
      > Source: [Defender for IoT](https://learn.microsoft.com/en-us/azure/defender-for-iot/)

- Cloud & app security {#cloud-app-security}
  > Secure cloud configuration, workloads, networks, APIs, and the software supply chain. Cover Azure, hybrid, and multicloud where the customer operates.
  > Talk: Separate configuration posture, development security, and runtime protection while keeping one code-to-cloud risk story.
  > Talk: Can you trace a code or configuration weakness to the business service it exposes?
  > Source: [Defender for Cloud overview](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
  - Cloud posture (CSPM) {#cloud-posture}
    > Source: [Foundational CSPM, Defender CSPM, and workload protection](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    > Talk: Prioritize exploitable combinations of configuration, identity, exposure, and sensitive data over an undifferentiated findings list.
    > Talk: Which cloud risks affect a critical service, and who can accept or remediate them?
    > Identify risky configurations, attack paths, and sensitive cloud-data exposure. Prioritize combinations of weaknesses rather than treating every recommendation equally.
    - Microsoft Defender for Cloud {#mdc}
      > Talk: Distinguish included foundational CSPM from the paid Defender CSPM plan; they belong to the same platform.
      > Talk: Map posture, DevSecOps, and workload-protection needs to explicit onboarding and plan decisions rather than assuming everything is enabled.
      > A cloud-native application protection platform combining posture, development security, and workload protection. Plans cover different resources and capabilities; enabling the product does not enable every plan.
      > Source: [Defender for Cloud capabilities and plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
  - Workload protection {#workload-protection}
    > Source: [Resource-specific Defender for Cloud protection plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    > Talk: Separate preventing a poor configuration from detecting threats against an already running workload.
    > Talk: Which workload types need protection, and how are coverage gaps and response ownership tracked?
    > Protect running services as well as their configurations. Select protections by resource type and deployment model.
    - Microsoft Defender for Servers {#defender-servers}
      > Talk: Review the server estate, supported environments, and plan-specific protections before choosing coverage.
      > Talk: How does server protection align with existing endpoint onboarding and incident response?
      > Server protection in Defender for Cloud for supported Azure, hybrid, and multicloud machines. Plan-specific capabilities can include Defender for Endpoint integration.
      > Source: [Defender for Cloud workload plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    - Microsoft Defender for Containers {#defender-containers}
      > Talk: Follow a container from image assessment through cluster posture and runtime detection.
      > Talk: Which registries, clusters, and operational owners must be included to avoid gaps between development and production?
      > Kubernetes and container security capabilities spanning posture, vulnerability assessment, and runtime protection for supported environments.
      > Source: [Defender for Cloud workload plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    - Microsoft Defender for Storage {#defender-storage}
      > Talk: Start with a storage threat scenario and distinguish threat detection from optional malware-scanning requirements.
      > Talk: Which supported storage operations, data flows, costs, and handling constraints need validation?
      > Threat detection for supported storage scenarios, with optional capabilities such as malware scanning. Review transaction coverage, cost, and data-processing requirements.
      > Source: [Defender for Cloud workload plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    - Microsoft Defender for Databases {#defender-databases}
      > Talk: Select database protections by engine and deployment model rather than assuming one universal switch.
      > Talk: Which business-critical databases lack monitored threat coverage or an agreed response owner?
      > A family of protections for supported database engines and deployment models, not a single universal database protection switch.
      > Source: [Defender for Cloud workload plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
  - Network protection {#network-protection}
    > Source: [Azure network security controls and responsibilities](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
    > Talk: Trace ingress, egress, and lateral movement separately; identity-aware user access is a different control layer.
    > Talk: Where can a compromised workload reach sensitive services or the internet without appropriate inspection or restriction?
    > Control lateral movement and internet exposure. Identity-aware user access and workload network controls protect different parts of the path.
    - Azure Firewall {#azure-firewall}
      > Talk: Start with centralized traffic policy and the inspection required for specific workload flows.
      > Talk: Which traffic paths need control, and how will rule ownership, exceptions, and logging be maintained?
      > Managed network firewall for centralized traffic policy and threat protection. Advanced inspection capabilities vary by SKU.
      > Source: [Azure network security](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
    - Azure Web Application Firewall {#waf}
      > Talk: Use a web-request attack scenario to distinguish HTTP inspection from application authorization and secure code.
      > Talk: Who tunes rules and investigates false positives without unnecessarily blocking legitimate users?
      > Inspect HTTP traffic for common web attacks using WAF on supported Application Gateway or Front Door deployments. WAF does not replace secure application code.
      > Source: [Azure network security](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
    - Azure DDoS Protection {#ddos}
      > Talk: Relate network-layer denial-of-service risk to the availability of supported public-facing endpoints.
      > Talk: Which endpoints and response procedures require protection beyond the platform capabilities already in use?
      > Network-layer DDoS mitigation for supported Azure public IP scenarios. Scope and commercial protections differ from WAF and Front Door's platform protections.
      > Source: [Azure network security](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
    - Azure Private Link {#private-link}
      > Talk: Treat private connectivity as one part of a design that also addresses DNS, public access, and authorization.
      > Talk: Can the intended clients still reach the service, and which unintended access paths remain open?
      > Access supported services through private endpoints. Also review public-access settings, DNS, authentication, and data-exfiltration paths.
      > Source: [Azure network security](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
  - DevSecOps {#devsecops}
    > Embed code, dependency, secret, and infrastructure checks in delivery workflows, alongside repository and pipeline security. Defender for Cloud adds DevOps posture visibility and code-to-cloud context; GitHub security tools provide complementary developer-facing capabilities. Pair findings with ownership, remediation, and release decisions.
    > Talk: Connect developer-facing checks with repository and pipeline posture, cloud context, and accountable remediation.
    > Talk: Which findings should block a release, and how will developers and security agree priorities and exceptions?
    > Source: [DevOps security in Defender for Cloud](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-devops-introduction)
    - Code & dependency scanning {#code-scanning}
      > Source: [GitHub security products for Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
      > Talk: Distinguish insecure code patterns from vulnerable third-party components and assign remediation to the right team.
      > Talk: Are scans part of normal pull requests, and what happens when a serious finding is introduced?
      > Find insecure code patterns and vulnerable dependencies before deployment. Review coverage and false positives; scanning is not a guarantee of secure software.
      - GitHub Code Security {#github-code-security}
        > Talk: Show a developer-facing finding and the path from explanation to a reviewed fix in the relevant platform.
        > Talk: Which repositories need coverage, and are the GitHub or Azure DevOps offering and entitlement understood?
        > Code and dependency security capabilities in supported GitHub and Azure DevOps offerings. The Azure DevOps standalone offering and GitHub repository offering are purchased and configured in their respective platforms.
        > Source: [Code Security and Secret Protection in Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
        > Source: [GitHub Advanced Security products](https://docs.github.com/get-started/learning-about-github/about-github-advanced-security)
    - Secret scanning {#secret-scanning}
      > Source: [Secret Protection in Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
      > Source: [Replacing credentials with workload identity patterns](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)
      > Talk: Treat an exposed credential as a rotation and investigation task, not just a file-editing task.
      > Talk: How are supported secret types prevented from being committed, and who responds when prevention fails?
      > Detect exposed credentials and stop supported secret types from being committed. Rotate leaked credentials; deleting them from the latest file is insufficient.
      - GitHub Secret Protection {#github-secret-protection}
        > Talk: Demonstrate supported secret detection and push protection in the customer's repository platform.
        > Talk: How will the team handle alerts, bypasses, credential rotation, and gaps in supported secret types?
        > Secret scanning and push protection in supported GitHub and Azure DevOps offerings. Check supported secret types and repository entitlement.
        > Source: [Code Security and Secret Protection in Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
    - AI code discovery {#ai-code-discovery}
      > Source: [AI code security scope and exposure-management workflow](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)
      > Talk: Position agentic code analysis as complementary discovery whose findings still need validation and engineering ownership.
      > Talk: Which code risks are not being addressed by conventional scanning, and how would a validated result enter the backlog?
      > Use agentic analysis to investigate code weaknesses beyond conventional scanner findings. Validate findings and integrate remediation into normal engineering controls.
      - Codename MDASH (preview) {#mdash}
        > Talk: Set the expectation that preview participation requires eligibility and approval, not merely an existing Defender license.
        > Talk: If access is approved, what code scope, validation criteria, and remediation owner would make an evaluation useful?
        > Microsoft's multi-model agentic code scanner helps discover and validate source-code vulnerabilities. Preview access is eligibility- and approval-controlled; an eligible Defender license alone does not grant access.
        > Source: [Codename MDASH documentation (preview)](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)
  - API protection {#api-protection}
    > Source: [Defender for Cloud posture and resource protections](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    > Source: [API Management gateway policies and capabilities](https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts)
    > Talk: Separate gateway enforcement of access and traffic policy from discovery and detection of API threats.
    > Talk: Do you know which business-critical APIs exist, who consumes them, and who responds to suspicious use?
    > Protect API access, inventory, and runtime behavior. Gateway enforcement and threat detection are complementary.
    - Microsoft Defender for APIs {#defender-apis}
      > Talk: Validate the supported API and gateway scenario before mapping posture and runtime detections to the use case.
      > Talk: How will API findings reach the application team and the security incident process?
      > Discover posture issues and detect threats for supported API scenarios through Defender for Cloud. Validate supported gateways and onboarding requirements.
      > Source: [Defender for Cloud workload plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

- AI security {#ai}
  > Enable useful AI while protecting data, identities, decisions, and service reliability. Separate securing employee AI use from securing AI applications you build.
  > Talk: Separate securing employee AI use from securing AI applications and agents that the organization builds.
  > Talk: Are you adopting copilots, building agents, or trying to discover unsanctioned AI use?
  > Source: [Purview data security and compliance for AI](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)
  - Shadow AI {#shadow-ai}
    > Source: [Network-based Shadow AI discovery and its scope](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
    > Source: [Data security controls for AI](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)
    > Talk: Discuss the business demand behind unsanctioned AI use, not only the desire to block it.
    > Talk: Which discovery signals and approved alternatives would help users work safely without hiding their activity?
    > Discover unsanctioned AI applications and agents, inspect supported traffic, and establish approved identity and network boundaries. Combine network, endpoint, SaaS, and agent-inventory signals; no single control discovers or governs every AI interaction.
    - Discover AI use {#discover-ai-use}
      > Talk: Combine available network, endpoint, app, and data signals while being explicit about blind spots.
      > Talk: Which devices, browsers, and services could be used without appearing in the current inventory?
      > Combine cloud-app discovery, endpoint signals, and data-risk insights. Global Secure Access uses acquired network traffic and the Defender for Cloud Apps catalog to identify AI app use. Application inventory is distinct from inspecting prompt content or identifying an individual agent.
      > Source: [Global Secure Access Shadow AI discovery](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
    - Traffic & prompt inspection {#ai-traffic-inspection}
      > Talk: Separate knowing which AI service was contacted from inspecting the prompts or remote MCP operations sent to it.
      > Talk: Which traffic can be inspected lawfully and reliably, and who may access retained prompt or tool payloads?
      > Inspect acquired traffic through Microsoft Entra Internet Access. Generative AI Insights (preview) uses TLS and deep packet inspection for supported prompt and remote MCP payloads. Local-only MCP activity is not visible on this network path. The supported Copilot Studio integration can capture MCP traffic without separate TLS inspection configuration.
      > Source: [Generative AI Insights and inspection limitations](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)
    - Discover shadow agents (preview) {#shadow-agent-discovery}
      > Talk: Reconcile observed agent activity with the approved inventory, including unknown agentic traffic that does not match a catalog entry.
      > Talk: Are forwarding, TLS inspection, supported Windows client and Defender versions, or Copilot Studio integration in place for the required coverage?
      > Global Secure Access AI agent discovery (preview) identifies supported local and Copilot Studio agent activity, including shadow and unclassified agents, from acquired traffic. Local agent-type discovery has Windows and client prerequisites; this is not universal discovery across all devices or hosting platforms.
      > Source: [AI agent discovery in Global Secure Access (preview)](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery)
    - Govern AI access {#govern-ai-access}
      > Source: [Global Secure Access security and traffic controls](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)
      > Source: [Power Platform connector and data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)
      > Talk: Agree allowed services and acceptable data use before choosing identity, network, or content controls.
      > Talk: How will exceptions and new AI services be reviewed without relying solely on a domain blocklist?
      > Decide which services are allowed and apply suitable user identity, network, and data controls. Use Entra sign-in and consent controls for integrated applications, and Global Secure Access for supported traffic. Blocking a domain alone is not complete AI governance, and user access policies do not automatically govern every autonomous agent.
    - Agent inventory & governance {#agent-inventory-governance}
      > Talk: Compare discovered activity with registered agents, accountable owners, approved permissions, and lifecycle decisions.
      > Talk: Which unmanaged agents should be blocked, investigated, retired, or onboarded with a governed identity?
      > Reconcile network and endpoint discoveries with an owned agent inventory. Microsoft Agent 365 provides registry and governance workflows; Entra Agent ID provides identities and supported access protections for onboarded agents. Registration, discovery, authorization, and traffic inspection solve different parts of the problem.
      > Source: [Microsoft Agent 365 overview](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
      > Source: [Microsoft Entra Agent ID](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
      - Microsoft Agent 365 {#agent-365}
        > Talk: Use the agent registry to review ownership, availability, permissions, and supported security signals across connected platforms.
        > Talk: Which Microsoft and third-party agent sources are connected, and which licensing and integration prerequisites remain?
        > Agent management, governance, security, and observability with a registry in the Microsoft 365 admin center. Supports Microsoft and third-party agent scenarios through supported discovery and platform integrations. Coverage and controls depend on connected sources, permissions, and licensed features; it is not Azure Agent Grid.
        > Source: [Microsoft Agent 365 overview](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
        > Source: [Agent registry](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)
    - Agent traffic containment {#agent-traffic-containment}
      > Talk: Move from finding unapproved activity to enforcing which destinations, model services, and tools an approved agent may reach.
      > Talk: Is the agent running on a supported managed platform or enrolled Azure compute, and what traffic remains outside that enforcement boundary?
      > Restrict agent destinations and tool traffic at the network layer, outside the agent's prompt. Global Secure Access covers supported agent integration paths; Azure Agent Grid protects explicitly enrolled supported Azure workloads. Neither should be presented as automatically controlling every shadow agent.
      > Source: [Global Secure Access for Copilot Studio agents](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-secure-web-ai-gateway-agents)
      - Azure Agent Grid (limited preview) {#agent-grid}
        > Talk: Confirm limited-preview admission, supported ACI or AKS hosting, region, and explicit workload enrollment before proposing coverage.
        > Talk: Keep its SPIFFE and mTLS workload identities distinct from Entra Agent ID; the documented preview does not connect them.
        > Network security for enrolled workloads on supported ACI sandboxes and AKS deployments. Enforces identity-based network, destination, MCP-tool, and inspection policies outside the workload. Limited preview; its SPIFFE workload identities are not connected to Entra Agent ID in this preview. It is not a general employee Shadow AI discovery service.
        > Source: [Azure Agent Grid scope, identity, and preview limitations](https://learn.microsoft.com/en-us/azure/agent-grid/overview)
  - Copilot data readiness {#copilot-readiness}
    > Source: [SharePoint content governance and access management](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
    > Source: [Purview controls for AI data security](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)
    > Talk: Treat permissions, sensitive content, ownership, and stale information as adoption prerequisites rather than model settings.
    > Talk: Which content should be reviewed before a pilot makes existing information easier to discover?
    > Reduce oversharing, classify sensitive content, and clean up stale information before broad AI adoption. Copilots do not replace underlying permission governance.
    - Sensitive data exposure {#ai-data-exposure}
      > Source: [Information protection and sensitivity labels](https://learn.microsoft.com/en-us/purview/information-protection)
      > Source: [Data loss prevention coverage and policy design](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
      > Talk: Trace what a user or agent can retrieve and what information might leave through prompts, responses, or connectors.
      > Talk: Which sensitive-data journeys need both permission cleanup and supported leakage-prevention controls?
      > Check what information a user or agent can retrieve and what may leave the organization through prompts, responses, and connectors.
    - Content lifecycle {#ai-content-lifecycle}
      > Source: [Retention, deletion, and data lifecycle policies](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)
      > Talk: Connect stale or ownerless content to both exposure and the quality of AI-generated answers.
      > Talk: Who can decide whether inactive content should be corrected, archived, retained, or deleted?
      > Identify inactive sites, stale content, and unclear ownership that can reduce answer quality and increase exposure.
  - AI apps & agents {#ai-apps}
    > Source: [Foundry Agent Service concepts and capabilities](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
    > Talk: Define the task, permitted actions, identity, and failure behavior before discussing a preferred model.
    > Talk: What should the agent never do, and how will a user recover when it gets something wrong?
    > Define the task, permitted tools, knowledge sources, identity model, and failure behavior before selecting a platform or model.
    - Agent evaluations {#agent-evaluations}
      > Source: [Evaluate Foundry agents](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
      > Source: [Copilot Studio agent evaluations](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)
      > Talk: Use representative tasks and failure cases to agree measurable release criteria.
      > Talk: What evidence would stop a release, and which production changes should trigger reevaluation?
      > Test task success, answer quality, safety, and tool behavior with representative datasets. Evaluations support release decisions but cannot prove an agent is safe in every situation.
      - Microsoft Foundry evaluations {#foundry-evaluations}
        > Talk: Compare agent versions against the same task-specific dataset and rubric rather than a single demonstration.
        > Talk: Which supported evaluators, environments, and human reviews are needed to judge this agent's actual task?
        > Evaluate Foundry agents using task-specific rubrics and built-in evaluators. Compare changes against representative tests; metric and regional availability vary.
        > Source: [Evaluate Foundry agents](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
      - Copilot Studio evaluations {#copilot-evaluations}
        > Talk: Build a repeatable test set around the conversations and outcomes the agent is meant to support.
        > Talk: Do authentication, test-harness, or environment constraints limit how representative the evaluation can be?
        > Run repeatable test sets against Copilot Studio agents to measure response quality and supported safety dimensions. Review authentication, harness, and environment limitations.
        > Source: [Copilot Studio agent evaluation](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)
    - Runtime guardrails {#guardrails}
      > Source: [Content Safety checks and their scope](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
      > Source: [Identity and authorization for AI agents](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
      > Talk: Separate pre-release evaluation from controls that enforce boundaries during execution.
      > Talk: Which safeguards belong in content checks, tool permissions, application logic, or human approval?
      > Apply controls during execution, not only before release. Combine content checks with authorization, tool restrictions, and application-specific safeguards.
      - Prompt injection {#prompt-injection}
        > Source: [Prompt Shields attack patterns and detection](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection)
        > Talk: Explain that retrieved documents and tool results are untrusted inputs, not authority to change an agent's instructions.
        > Talk: What damage could an injected instruction cause given the agent's current tools and permissions?
        > Treat user input and retrieved content as untrusted. Detection helps reduce risk but does not replace isolation, scoped tools, and least privilege.
      - Harmful content {#harmful-content}
        > Source: [Content Safety input and output checks](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
        > Talk: Agree acceptable-use thresholds and an appropriate user experience when content is flagged.
        > Talk: How will you distinguish content-safety issues from factual errors or failure to complete the task?
        > Set acceptable-use thresholds and handle flagged inputs and outputs. A content filter is not a factual-accuracy checker.
      - Azure AI Content Safety {#content-safety}
        > Talk: Map the specific harmful-content or prompt-injection scenario to supported safety capabilities.
        > Talk: Which languages, thresholds, failure responses, and application integrations need validation?
        > Safety APIs power controls including harmful-content detection and Prompt Shields, and underpin guardrails in Microsoft Foundry. Features, language coverage, and availability differ.
        > Source: [Azure AI Content Safety](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
      - Tool-use approvals {#tool-approvals}
        > Source: [Agent identity, authorization, and governance](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
        > Talk: Put enforceable action boundaries in the authorization and execution path, not only in the system prompt.
        > Talk: Which actions need approval, who can approve them, and what happens if approval is unavailable?
        > Restrict the actions an agent may perform and require human approval where the impact warrants it. Controls belong in the application's authorization and execution path, not only its prompt.
    - Agent identity {#agent-identity}
      > Source: [Agent ID identities, access, and lifecycle](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
      > Talk: Distinguish an agent acting for a user from one acting autonomously with application permissions.
      > Talk: Can you identify the agent, limit its access, review its activity, and revoke it independently?
      > Give agents identifiable, governed access instead of sharing broad human credentials. Distinguish delegated user access from autonomous application permissions.
      - Microsoft Entra Agent ID {#agent-id}
        > Talk: Give onboarded agents an accountable owner, explicit permissions, and a lifecycle rather than shared human credentials.
        > Talk: Which identity, Conditional Access, risk, and governance features are supported and licensed for this Microsoft or third-party agent integration?
        > Identity framework for authenticating, authorizing, governing, and protecting onboarded AI agents, including supported non-Microsoft platforms. Distinguish delegated user access from autonomous permissions. Agent ID alone is not universal discovery of unregistered agents; individual protections require the appropriate integration and licensing.
        > Source: [Microsoft Entra Agent ID and integration requirements](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
    - Model selection {#llm-selection}
      > Source: [Foundry agent models and service capabilities](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
      > Source: [Evaluate a Copilot Studio agent against test cases](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)
      > Talk: Compare candidate models on the real task, including safety, latency, operating cost, and data-processing constraints.
      > Talk: What change in model behavior or deployment terms would require a new evaluation or architecture decision?
      > Compare task quality, safety, cost, latency, context limits, and deployment/data-processing options. Re-evaluate when a model or its configuration changes.
      - Microsoft Foundry {#foundry}
        > Talk: Follow one AI application from model selection through tools, evaluation, deployment, and observability.
        > Talk: Which model-provider terms, deployment options, and operating responsibilities constrain the solution?
        > Platform for building and operating AI applications and agents with models, tools, evaluations, and observability. Model access and deployment terms vary by provider and deployment option.
        > Source: [Foundry Agent Service](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
      - Microsoft Copilot Studio {#copilot-studio}
        > Talk: Start with the agent's intended workflow and examine connectors, permissions, and governance alongside authoring.
        > Talk: Who can publish changes, approve data access, and evaluate the agent before broader use?
        > Low-code agent development and orchestration. Use platform governance alongside connector permissions, data policies, and agent evaluation.
        > Source: [Copilot Studio evaluation and operational limitations](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)
    - Version & release control {#version-control}
      > Source: [Safe deployment practices and release gates](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
      > Source: [Agent evaluation as a regression check](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
      > Talk: Treat prompts, tools, knowledge, model versions, and configuration as release inputs that must be traceable.
      > Talk: Can you reproduce the last good version and roll back a harmful behavior change?
      > Track prompts, code, tools, knowledge, model versions, and configuration. Use repeatable tests and a rollback plan for meaningful changes.
    - AI threat detection {#ai-threat-detection}
      > Source: [Defender for Cloud protection plans and supported workloads](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
      > Talk: Separate detecting attacks on a running AI workload from filtering content or testing an agent before release.
      > Talk: Which suspicious activities should reach the SOC, and what application context will investigators need?
      > Monitor supported AI workloads for suspicious activity and exposure. Runtime attack detection is distinct from content moderation and pre-release evaluations.
      - Defender for Cloud AI protection {#defender-ai}
        > Talk: Validate the AI resource and provider against supported posture and threat-protection coverage.
        > Talk: What onboarding, plan, and incident-response steps are required before the application is considered protected?
        > Defender for Cloud includes AI posture and threat protection for supported generative AI workloads. Coverage and onboarding depend on the provider, resource, and plan.
        > Source: [Defender for Cloud AI capabilities](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
  - AI gateway {#ai-gateway}
    > Source: [API Management generative AI gateway capabilities](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
    > Talk: Identify which shared authentication, routing, usage, or traffic policies belong at an AI entry point.
    > Talk: Which business authorization decisions must remain in the application rather than being delegated to the gateway?
    > Centralize policy for model and tool traffic where the architecture requires it. A gateway helps enforce controls but does not understand every business authorization rule.
    - Azure API Management {#api-management}
      > Talk: Position AI gateway capabilities as part of API Management, using a concrete model or tool traffic flow.
      > Talk: Which authentication, quota, routing, and telemetry policies are required for each consumer?
      > Its AI gateway capabilities govern supported model APIs, agents, and tools using authentication, routing, quotas, and telemetry. AI gateway is a capability of API Management, not a separate product.
      > Source: [AI gateway in Azure API Management](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
    - Token quotas & fairness {#selective-throttling}
      > Source: [AI gateway token controls and monitoring](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
      > Talk: Distinguish allocating fair access among consumers from increasing the capacity of an upstream model.
      > Talk: What should happen when a consumer exhausts its allowance or the shared backend is saturated?
      > Apply per-consumer token or request limits to reduce noisy-neighbor impact. Gateway limits do not create extra capacity in the underlying model deployment.
    - Routing & fallback {#ai-routing}
      > Source: [AI gateway routing, balancing, and resilience](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
      > Talk: Discuss behavior, compatibility, and data-processing changes as well as availability when selecting a fallback.
      > Talk: Which failures justify rerouting, and how will you test the fallback's quality and capacity?
      > Distribute calls across compatible backends and plan failure handling. A fallback model or region can change behavior and data-processing obligations.
    - FinOps & token economics {#finops-tokenomics}
      > Source: [AI gateway usage controls and token observability](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
      > Talk: Translate token, tool, retry, evaluation, and operating costs into cost per useful business outcome.
      > Talk: Which quality or latency tradeoffs are acceptable, and who owns the spending guardrails?
      > Understand cost per business outcome, not only cost per token. Include input/output tokens, tools, retries, evaluations, and operational overhead.
    - Showback & chargeback {#chargeback}
      > Source: [AI gateway consumer and usage telemetry](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
      > Source: [Azure cost allocation rules](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/allocate-costs)
      > Talk: Agree how consumer identity and usage telemetry will be converted into a trusted allocation report.
      > Talk: Which shared costs and exceptions need an explicit finance decision rather than a gateway setting?
      > Attribute usage to teams or applications using consumer identity and telemetry. Billing allocation requires a reporting and finance process; it is not automatically produced by a gateway.
  - AI observability {#ai-observability}
    > Source: [Azure Monitor telemetry and analysis](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
    > Source: [Use agent evaluations to investigate quality](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
    > Talk: Connect task quality, tool execution, latency, errors, and token use to a real operational decision.
    > Talk: Which prompt or response details are necessary to troubleshoot, and which should not be logged?
    > Track quality, latency, errors, token use, and tool execution. Protect sensitive prompts and responses rather than logging everything by default.
    - Application Insights {#application-insights}
      > Talk: Validate the instrumentation needed to trace an agent request across its application and tool dependencies.
      > Talk: Who can access the telemetry, and how will sensitive content and retention be controlled?
      > Azure Monitor's application performance monitoring capabilities include supported AI-agent telemetry. Instrumentation and platform integration determine what you can observe.
      > Source: [Azure Monitor and AI-agent monitoring](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)

- Governance & compliance {#governance-compliance}
  > Establish ownership, policies, evidence, and risk decisions. Tools can support compliance; they do not automatically make an organization compliant.
  > Talk: Separate a technical control's coverage from the organization's legal interpretation, ownership, and evidence obligations.
  > Talk: Which obligations, accountable owners, and evidence requirements drive the investment?
  > Source: [Microsoft Purview governance and compliance](https://learn.microsoft.com/en-us/purview/purview)
  - Security foundations {#security-foundations}
    > Source: [Landing zone security design decisions](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/security)
    > Talk: Agree shared responsibilities and Zero Trust principles before discussing a list of products.
    > Talk: Which assumptions about trust, ownership, or platform versus workload responsibility are currently undocumented?
    > Agree on shared responsibility and a Zero Trust approach: verify explicitly, use least privilege, and assume breach. These are operating principles, not a single product.
    - Azure landing zones {#azure-landing-zone}
      > Talk: Position landing zones as a foundation for consistent identity, networking, management, and governance.
      > Talk: Which platform standards are established, and which workload-specific controls still need separate design?
      > Reference architecture and implementation guidance for organizing Azure identity, networking, management, and governance. Not a standalone product or a guarantee of application resilience.
      > Source: [Security in Azure landing zones](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/security)
    - Azure Well-Architected Framework {#well-architected}
      > Talk: Use workload questions to expose tradeoffs between security, reliability, cost, performance, and operations.
      > Talk: Which critical workload should be assessed first, and who can act on its improvement backlog?
      > Guidance for evaluating workload tradeoffs across reliability, security, cost, operations, and performance. A framework and assessment approach, not a software license.
      > Source: [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/)
  - Governance lifecycle {#governance-lifecycle}
    > Define requirements and ownership, design controls, test and approve changes, roll them out safely, monitor evidence, review exceptions, and update or retire obsolete controls. Policy-as-code makes the technical part repeatable; the lifecycle also includes people, risk decisions, and accountability.
    > Talk: Walk one control from business requirement through approval and deployment to evidence review, exception expiry, and retirement.
    > Talk: Who owns each stage, what triggers reassessment, and how would an unsafe control change be rolled back?
    > Source: [Monitor governance and continuously improve controls](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/monitor-cloud-governance)
    > Source: [Policy-as-code workflow and validation gates](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
    - Policy-as-code {#policy-as-code}
      > Version policy definitions, initiatives, assignments, parameters, and exemptions in source control. Use reviewed changes and CI/CD to test and progressively deploy supported Azure Policy resources. This is a delivery practice, not a separate enforcement engine or a substitute for governance ownership.
      > Talk: Treat guardrail changes like application changes: pull requests, ownership, automated tests, approval, staged rollout, and a recoverable version history.
      > Talk: How will tests cover compliant, noncompliant, and edge-case resources, validate remediation, and catch manual drift from the approved configuration?
      > Source: [Design Azure Policy as Code workflows](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
  - Policy enforcement {#policy-enforcement}
    > Source: [Azure Policy evaluation, effects, and remediation](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
    > Talk: Translate a policy statement into an enforceable guardrail, a remediation owner, and an exception process.
    > Talk: Which deviations should be denied, audited, remediated, or explicitly accepted?
    > Translate approved standards into technical guardrails, document exceptions, and decide who remediates noncompliance.
    - Azure Policy {#azure-policy}
      > Talk: Demonstrate a supported resource configuration policy and explain what its compliance result does and does not prove.
      > Talk: Where should assignments apply, and who approves exemptions and fixes existing noncompliance?
      > Assess and enforce supported resource configurations at scale. Policy compliance reports describe assigned technical controls, not legal certification.
      > Source: [Azure Policy overview](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
  - Regulations & standards {#regulations}
    > Source: [Microsoft compliance offerings and responsibility boundaries](https://learn.microsoft.com/en-us/compliance/regulatory/offering-home)
    > Talk: Confirm applicability with the customer's legal and compliance specialists before mapping technical controls.
    > Talk: Which obligations require evidence, operating procedures, or contractual decisions beyond the available tools?
    > Determine applicability with legal and compliance specialists. The labels below are discovery prompts, not legal interpretations or claims that a product satisfies a regulation.
    - GDPR {#gdpr}
      > Source: [Microsoft GDPR compliance offering and supporting guidance](https://learn.microsoft.com/en-us/compliance/regulatory/gdpr)
      > Talk: Use a personal-data lifecycle discussion to identify access, retention, accountability, and process requirements.
      > Talk: Who determines the applicable obligations and can validate the evidence required from security controls?
      > Explore personal-data processing, access, retention, accountability, and data-subject obligations. Requirements extend beyond technical data-protection tools.
    - EU AI Act {#eu-ai-act}
      > Source: [Microsoft responsible AI resources](https://www.microsoft.com/ai/responsible-ai)
      > Talk: Start with the organization's role and specific AI use case rather than assuming every system has identical duties.
      > Talk: Which evaluation, documentation, oversight, and data-governance evidence should legal specialists review?
      > Identify the organization's role and applicable AI-system obligations with legal guidance. Evaluation, documentation, oversight, and data governance may contribute evidence.
    - NIS2 & DORA {#nis2-dora}
      > Source: [Microsoft regulatory compliance offerings](https://learn.microsoft.com/en-us/compliance/regulatory/offering-home)
      > Source: [Business continuity, availability, and disaster recovery](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)
      > Talk: Distinguish the applicable entity and sector requirements before discussing cyber-risk and operational-resilience measures.
      > Talk: Who owns the interpretation, reporting processes, and evidence of exercised recovery arrangements?
      > Explore applicable cyber-risk and operational-resilience obligations. Scope and duties differ by sector, entity, jurisdiction, and implementing requirements.
    - Microsoft Purview Compliance Manager {#compliance-manager}
      > Talk: Show how assessments and improvement actions organize work and evidence without claiming certification.
      > Talk: Who validates each action's evidence and keeps the assessment aligned with actual operations?
      > Organize assessments, improvement actions, and compliance evidence. Assessments and scores help manage work; they are not legal advice or a compliance guarantee.
      > Source: [Purview compliance solutions](https://learn.microsoft.com/en-us/purview/purview)
  - Audit & investigation {#audit-investigation}
    > Source: [Purview Audit capabilities and retention](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)
    > Source: [Purview eDiscovery workflows](https://learn.microsoft.com/en-us/purview/ediscovery)
    > Talk: Separate operational security investigation from legal preservation and review requirements.
    > Talk: What evidence must be available, for how long, and under whose authority?
    > Retain appropriate evidence of activity and investigate incidents or legal matters with controlled access and defensible processes.
    - Microsoft Purview Audit {#purview-audit}
      > Talk: Validate whether the required events and retention are available for the relevant workloads and configuration.
      > Talk: Could investigators reconstruct a representative incident using the audit information currently retained?
      > Search and retain audit activity from supported workloads. Available events, retention, and investigation features depend on licensing and configuration.
      > Source: [Purview compliance solutions](https://learn.microsoft.com/en-us/purview/purview)
    - Microsoft Purview eDiscovery {#ediscovery}
      > Talk: Walk through a scoped case from preservation and search to controlled collection and review.
      > Talk: Who authorizes a case, manages access, and confirms that the relevant information is in supported locations?
      > Preserve, search, collect, and review supported information for investigations and legal workflows. Scope cases and permissions carefully.
      > Source: [Purview compliance solutions](https://learn.microsoft.com/en-us/purview/purview)
  - Data ownership & catalog {#data-governance}
    > Source: [Purview data governance overview](https://learn.microsoft.com/en-us/purview/data-governance-overview)
    > Talk: Tie data discovery to an accountable owner, shared meaning, and quality expectations rather than just an inventory.
    > Talk: Which important datasets cannot currently be found, understood, or trusted by the people who need them?
    > Establish ownership, meaning, quality expectations, and discoverability for business data. A catalog complements, rather than replaces, data-access controls.
    - Microsoft Purview Unified Catalog {#unified-catalog}
      > Talk: Start with one data product and its ownership and discovery workflow across supported sources.
      > Talk: Which connectors, metadata responsibilities, and stewardship processes must be in place for the catalog to stay useful?
      > Govern and discover data products and assets across supported sources. Connector coverage and governance workflows need deliberate onboarding.
      > Source: [Purview data governance solutions](https://learn.microsoft.com/en-us/purview/purview)
  - AI governance {#ai-governance}
    > Source: [Govern and protect AI data with Purview](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)
    > Source: [Agent inventory ownership and lifecycle](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)
    > Talk: Maintain a decision trail for AI use cases, owners, evaluations, accepted risks, and permitted actions.
    > Talk: Who can approve a new agent or material change, and what evidence is required?
    > Maintain an inventory of AI use cases, accountable owners, risk decisions, evaluation evidence, and approval boundaries.
    - Power Platform data policies {#power-platform-policies}
      > Talk: Distinguish connector-use boundaries from content-aware inspection by Purview DLP.
      > Talk: Which connector combinations and environments should be allowed, restricted, or reviewed for Copilot Studio agents?
      > Classify and constrain connector combinations and other supported data-use scenarios in Power Platform and Copilot Studio. Connector policy is not the same capability as content-aware Purview DLP.
      > Source: [Power Platform data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)

- Business continuity {#business-continuity}
  > Keep critical business services operating or restore them within agreed limits. Plan for human error, cyberattacks, dependency failures, and infrastructure outages.
  > Talk: Begin with a business service and trace its data, identity, infrastructure, and operational dependencies.
  > Talk: How long can each service be unavailable, and how much data could you afford to lose?
  > Source: [Business continuity, HA, and DR](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)
  - Recovery objectives {#recovery-objectives}
    > Source: [Recovery objectives and disaster recovery design](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)
    > Talk: Turn business impact into explicit recovery-time and acceptable data-loss targets for each critical service.
    > Talk: Have those targets been tested end to end, or only inferred from individual component SLAs?
    > Define recovery time objective (RTO), recovery point objective (RPO), business criticality, and dependencies. These targets guide architecture; a service SLA is not an end-to-end recovery plan.
  - Portability & exit strategies {#portability-exit}
    > Preserve workable options to move selected workloads when provider, commercial, regulatory, or operational requirements change. A planned exit and emergency recovery have different timescales and readiness requirements. Portability alone guarantees neither recovery objectives nor a usable alternative environment.
    > Talk: What must remain movable, to which target, within what timeframe, and what ongoing premium is that flexibility worth?
    > Talk: Choose selective portability: preserve valuable cloud-native capabilities where justified, and compare their migration cost with the feature, performance, and operating costs of a lowest-common-denominator design.
    > Source: [Risk-based portability and continuity planning, illustrated with Microsoft Sovereign Cloud](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/sovereign-business-continuity/overview)
    > Source: [Adaptive applications and portability tradeoffs](https://learn.microsoft.com/en-us/azure/architecture/solution-ideas/articles/adaptive-apps)
    - Application portability {#application-portability}
      > Separate application contracts from environment-specific implementations and make deployment reproducible. Containers, open protocols, and explicit adapters can reduce migration work, but data services, identity, networking, platform APIs, and operations still determine whether the complete application works on a target. Portable packaging is not ready-made cross-cloud failover.
      > Talk: Trace one user transaction across the runtime, data stores, identity, messaging, observability, and deployment tooling to expose the actual platform dependencies.
      > Talk: Which dependencies should use portable interfaces or target-specific adapters, and which managed-service benefits justify accepting and documenting future migration work?
      > Source: [Build portable applications with adaptive apps](https://learn.microsoft.com/en-us/azure/architecture/solution-ideas/articles/adaptive-apps)
      > Source: [Cloud-native design, external configuration, and backing-service boundaries](https://learn.microsoft.com/en-us/dotnet/architecture/cloud-native/definition)
    - Data portability {#data-portability}
      > Identify what can be exported, in which formats, and how the target will import and use it. Validate schema and metadata compatibility, consistency, permissions, encryption dependencies, transfer time, and cost. Customer-data export is not a complete export of service configuration or a guarantee of equivalent behavior on another platform.
      > Talk: Can the team export a representative dataset and prove a usable, authorized, and sufficiently complete import into the intended target?
      > Talk: Which data, configuration, permissions, or key dependencies need separate reconstruction, and what downtime, transfer cost, and data reconciliation would the move require?
      > Source: [Microsoft customer-data export capabilities and exclusions](https://learn.microsoft.com/en-us/compliance/assurance/assurance-exporting-customer-data)
      > Source: [Continuity dependency and target-readiness checklist](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/sovereign-business-continuity/overview)
    - Tested exit plans {#tested-exit-plans}
      > Maintain an owned transition plan with decision triggers, a validated target, deployment artifacts, data transfer, identity and key access, capacity, routing, operating procedures, and rollback or return arrangements. Rehearse the intended service outcome and revalidate after material changes. A documented exit taking months is not evidence of an outage-recovery path meeting a short RTO.
      > Talk: Time a controlled transition against the agreed exit objective and minimum service level, recording data integrity, remaining dependencies, cost, and accountable owners.
      > Talk: Could the team execute the required path if the original provider were unavailable, including access to artifacts, identities, keys, and DNS, and what changes would invalidate the last rehearsal?
      > Source: [Continuity activation, return, readiness, and validation evidence](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/sovereign-business-continuity/overview)
      > Source: [Reliability testing strategy and realistic validation](https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy)
  - Backups & restore {#backups}
    > Source: [Azure Backup recovery capabilities and responsibilities](https://learn.microsoft.com/en-us/azure/backup/backup-overview)
    > Source: [Microsoft 365 Backup scope](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)
    > Talk: Distinguish a successful backup job from a usable, sufficiently fast recovery of the business service.
    > Talk: When was the last restore tested, including permissions, dependencies, and a clean recovery environment?
    > Keep recoverable historical copies and test restoration. Replication, retention, recycle bins, and version history are useful but not interchangeable with a backup strategy.
    - Azure Backup {#azure-backup}
      > Talk: Map supported workload backup policies to retention, vault protection, and an executable restore procedure.
      > Talk: Can an authorized recovery operator restore the required data after production administrators or systems are compromised?
      > Policy-based backup and restore for supported cloud and on-premises workloads. Confirm workload support, vault protection, retention, and actual restore procedures.
      > Source: [Azure Backup](https://learn.microsoft.com/en-us/azure/backup/backup-overview)
    - Microsoft 365 Backup {#m365-backup}
      > Talk: Identify the supported Microsoft 365 data and recovery granularity needed for the incident scenario.
      > Talk: How much content must be recovered, in what order, and within which business recovery target?
      > Backup and recovery for supported Microsoft 365 data, including SharePoint, OneDrive, and Exchange scenarios. Validate protected scope, restore granularity, and recovery expectations.
      > Source: [Microsoft 365 Backup](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)
    - Immutable recovery points {#immutable-backups}
      > Source: [Immutable vault protection and locking behavior](https://learn.microsoft.com/en-us/azure/backup/backup-azure-immutable-vault-concept)
      > Talk: Review how backup copies are protected from deletion or tampering independently of production access.
      > Talk: Which settings are irreversible, and how will the team verify support and operating procedures before enabling them?
      > Reduce the risk of backup deletion or tampering with suitable immutability, soft-delete, and administrative controls. Confirm each feature's workload support and irreversible settings.
    - Version history {#versioning}
      > Source: [SharePoint version history scope and limits](https://learn.microsoft.com/en-us/sharepoint/version-overview)
      > Source: [Compare with Microsoft 365 Backup recovery scope](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)
      > Talk: Position item-level version recovery as useful operational protection, not a complete independent recovery strategy.
      > Talk: Which failure scenarios would also affect the versions or exceed their configured history?
      > Recover previous versions of individual items where supported. Version history is useful for operational recovery but does not by itself provide an independent, complete disaster-recovery strategy.
  - Identity recovery {#identity-recovery}
    > Source: [Entra Backup and Recovery scope and limitations](https://learn.microsoft.com/en-us/entra/backup/overview)
    > Talk: Treat identity as a recovery dependency: data restoration alone does not help if administrators cannot authenticate.
    > Talk: Can the team regain safe administrative access and restore the identity configuration needed by critical services?
    > Plan to restore identity configuration and retain emergency access. Recovering application data is insufficient if administrators cannot authenticate safely.
    - Microsoft Entra Backup and Recovery {#entra-backup}
      > Talk: Validate the supported directory objects and recovery scope rather than assuming every tenant setting is backed up.
      > Talk: Which Standard or Premium capabilities are required, and is preview status acceptable for the intended recovery process?
      > Recover supported Entra directory objects to a prior state. Standard and Premium have different capabilities; Premium is preview in the documentation reviewed. This is not a backup of every tenant or workload setting.
      > Source: [Entra Backup and Recovery](https://learn.microsoft.com/en-us/entra/backup/overview)
  - Disaster recovery {#disaster-recovery}
    > Source: [Plan disaster recovery against business objectives](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)
    > Talk: Include recovery order, capacity, identity, networking, failback, and ownership in the failover plan.
    > Talk: Which dependency would prevent the business service from working even if its primary compute were recovered?
    > Plan failover, failback, recovery order, networking, capacity, and operational ownership. Include dependencies outside the application itself.
    - Azure Site Recovery {#site-recovery}
      > Talk: Validate the supported machine replication and orchestration scenario against the full application recovery plan.
      > Talk: Which PaaS dependencies need separate recovery arrangements, and when will failover and failback be exercised?
      > Replicate and orchestrate failover for supported virtual-machine and infrastructure scenarios. It does not provide universal recovery for every Azure PaaS service.
      > Source: [Azure Site Recovery](https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-overview)
    - PaaS data replication {#data-replication}
      > Source: [Replication, availability, and recovery distinctions](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)
      > Talk: Discuss service-native replication and failover separately from historical recovery after corruption or unwanted changes.
      > Talk: What data could be lost or propagated incorrectly, and how will the application reconnect after failover?
      > Choose service-native replication and failover for managed data services. Replication can also propagate corruption or unwanted changes, so retain an appropriate backup strategy.
    - Recovery exercises {#recovery-exercises}
      > Source: [Reliability testing and recovery validation](https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy)
      > Talk: Measure a recovery exercise against agreed RTO and RPO, including the return to normal operation.
      > Talk: Which assumptions failed in the last test, and who owns closing those gaps before the next exercise?
      > Test restoration and failover against the agreed RTO/RPO, including application behavior, identity, network dependencies, and return to normal operations.
  - Application resiliency {#application-resiliency}
    > Source: [Reliability design principles](https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles)
    > Talk: Design around likely component and dependency failures rather than equating redundancy with end-to-end availability.
    > Talk: Which failures should be invisible to users, and where is controlled degradation acceptable?
    > Design for expected component failures and graceful degradation. Match redundancy to business criticality and test the complete workload, not just individual services.
    - Availability zones {#availability-zones}
      > Source: [Availability zone architecture and service support](https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview)
      > Talk: Distinguish placing a resource in a zone from choosing a service configuration that is zone-redundant.
      > Talk: Are compute, data, networking, and other dependencies all aligned with the intended zone-failure scenario?
      > Distribute supported resources across datacenters within a region. Zonal deployment and zone redundancy differ, and not every service or tier supports both.
    - Multi-region design {#multi-regional-deployments}
      > Source: [Multi-region architecture tradeoffs](https://learn.microsoft.com/en-us/azure/well-architected/reliability/regions-availability-zones)
      > Talk: Balance regional-outage protection against data consistency, capacity, operating complexity, and cost.
      > Talk: Is the secondary region actually ready to serve the workload, including identity, data, and dependent services?
      > Address regional failure where the business case justifies the cost and complexity. Design state, routing, identity, capacity, and failover together.
    - Health-based routing {#health-routing}
      > Source: [Front Door routing and origin health](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-overview)
      > Source: [Traffic Manager DNS routing and endpoint health](https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-overview)
      > Talk: Use probes that reflect a meaningful user transaction rather than only a responding process.
      > Talk: What should trigger rerouting, and how will you avoid sending users to another unhealthy dependency?
      > Direct users to healthy instances using meaningful probes. Regional application routing and global failover solve related but different problems.
      - Azure Front Door {#front-door}
        > Talk: Use the global HTTP entry point to explain origin health and routing without implying it recovers application state.
        > Talk: Will the alternate origin have usable data, capacity, and authorization when traffic moves?
        > Global HTTP(S) entry point with origin routing, health checks, and optional WAF. It cannot make a stateful backend recover without a matching data and application design.
        > Source: [Azure network security and load balancing](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
      - Azure Traffic Manager {#traffic-manager}
        > Talk: Explain DNS-based routing and how client caching affects observed failover behavior.
        > Talk: Are the endpoint protocol, TTL choices, and client behavior compatible with the recovery objective?
        > DNS-based traffic distribution and endpoint failover. Client DNS caching and TTLs affect failover behavior; it is not an HTTP reverse proxy.
        > Source: [Azure network security and load balancing](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
    - Retry & isolation {#retry-isolation}
      > Source: [Transient fault handling, retries, and dependency failures](https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults)
      > Talk: Discuss bounded retries, timeouts, circuit breakers, and isolation as ways to avoid amplifying a dependency failure.
      > Talk: Which operations can safely be retried, and how will duplicate work or cascading load be prevented?
      > Use bounded retries, timeouts, circuit breakers, and isolation to contain failures. Unbounded retries can amplify an outage.
    - Resilience testing {#resilience-testing}
      > Source: [Chaos Studio experiments and fault injection](https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-overview)
      > Talk: Begin with an approved failure hypothesis, a limited scope, and explicit stop and recovery conditions.
      > Talk: What observable result would show that the resilience design works rather than merely that a fault was injected?
      > Validate failure assumptions in a controlled environment with approved scope and rollback plans. Fault injection is not a substitute for restore testing.
      - Azure Chaos Studio {#chaos-studio}
        > Talk: Select a supported fault that tests a specific assumption about the Azure workload.
        > Talk: Who approves the experiment, watches customer impact, and can stop it if the safety boundary is reached?
        > Managed fault injection for supported Azure resources. Choose controlled tests with clear safety boundaries, hypotheses, and measurable outcomes.
        > Source: [Azure Chaos Studio](https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-overview)
  - Operational reliability {#processes}
    > Source: [Operational excellence principles and practices](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/principles)
    > Talk: Connect monitoring, responders, safe change, and learning so that resilience survives everyday operations.
    > Talk: Which recurring incidents reflect an ownership or process gap rather than missing infrastructure?
    > Combine observability, accountable responders, safe change, and learning. Buying redundancy without an operating process leaves important failure modes unresolved.
    - SLOs & error budgets {#sre}
      > Source: [Reliability targets and business requirements](https://learn.microsoft.com/en-us/azure/well-architected/reliability/metrics)
      > Talk: Define reliability in terms of user-facing outcomes and use an error budget to guide change decisions.
      > Talk: Which service-level indicator would show business impact that a simple uptime metric misses?
      > Apply site reliability engineering practices to define user-facing service-level objectives, track reliability, and balance feature delivery with stability.
    - Service observability {#service-observability}
      > Source: [Azure Monitor telemetry, alerts, and investigation](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
      > Talk: Connect metrics, logs, traces, and health signals to an actionable diagnosis or response.
      > Talk: Which alert wakes someone up, who responds, and how is the impact on users established?
      > Collect actionable metrics, logs, traces, and health signals. Define who responds and how alerts connect to customer impact.
      - Azure Monitor {#azure-monitor}
        > Talk: Start with a required operational decision, then identify the telemetry and alerts needed to support it.
        > Talk: Which collection, retention, access, and response responsibilities must be configured rather than assumed?
        > Unified observability across supported cloud and hybrid resources, including application and AI-agent monitoring. Telemetry collection, retention, and access need deliberate configuration.
        > Source: [Azure Monitor](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
      - Azure Service Health {#service-health}
        > Talk: Combine information about relevant Azure incidents and maintenance with the application's own health signals.
        > Talk: Who receives service-health notifications and decides whether a platform event affects the business service?
        > Personalized information and alerts about relevant Azure service incidents, planned maintenance, and advisories. Combine with workload monitoring; platform health alone does not prove application health.
        > Source: [Azure Service Health](https://learn.microsoft.com/en-us/azure/service-health/overview)
    - Safe releases {#devops}
      > Source: [Safe deployments, progressive exposure, and rollback](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
      > Talk: Treat reviews, testing, staged deployment, and rollback as part of the service's reliability design.
      > Talk: Can the team detect a harmful change early and restore service without depending on its original author?
      > Use reviews, staged deployment, automated tests, and rollback to reduce change-related outages. DevOps is a practice; delivery platforms help implement it.
      - GitHub Actions {#github-actions}
        > Source: [Microsoft guidance for safe deployment pipelines](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
        > Talk: Follow a workflow through build, test, approval, and deployment while checking runner and credential boundaries.
        > Talk: Who can change the workflow or approve production deployment, and how is a failed release rolled back?
        > Automate build, test, and deployment workflows for GitHub-based delivery. Protect environments, credentials, runners, and approval boundaries.
        > Source: [GitHub Actions](https://docs.github.com/en/actions/about-github-actions/understanding-github-actions)
      - Azure Pipelines {#azure-pipelines}
        > Talk: Connect build and release automation with protected service connections, agents, and approval boundaries.
        > Talk: Which pipeline permissions or shared credentials could allow an unintended production change?
        > Build, test, and release automation in Azure DevOps. Apply protected service connections, approvals, and secure agent practices.
        > Source: [Azure Pipelines](https://learn.microsoft.com/en-us/azure/devops/pipelines/get-started/what-is-azure-pipelines)
    - Incident runbooks {#incident-runbooks}
      > Source: [Design an incident management process](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/incident-response)
      > Talk: Walk through detection, command roles, communication, containment, recovery, and learning for one realistic incident.
      > Talk: Can the team execute the runbook if its normal identity, communications, or automation tools are unavailable?
      > Define incident roles, escalation, communication, containment, recovery, and post-incident learning. Include manual alternatives for unavailable automation.

- Security operations {#security-operations}
  > Turn security signals into investigated incidents, accountable decisions, and verified remediation. Connect exposure reduction with detection and response.
  > Talk: Follow a finding from signal to evidence, decision, remediation, and verification across security and service teams.
  > Talk: Which recurring activities consume analyst time, and where do findings lose an owner?
  > Source: [Microsoft Sentinel and Defender XDR](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)
  - Correlate attacks {#correlate-attacks}
    > Source: [SIEM and XDR integration and responsibilities](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)
    > Talk: Build an incident narrative across domains instead of treating every alert as an unrelated event.
    > Talk: Where does an investigation lose context when it crosses device, identity, email, or application boundaries?
    > Combine signals across domains to understand an attack rather than investigating every alert in isolation.
    - Microsoft Defender XDR {#defender-xdr}
      > Talk: Show the investigation and coordinated response available across the Defender products actually onboarded.
      > Talk: Which missing products, signals, or permissions would leave gaps in the incident view?
      > Correlate incidents and coordinate investigation and response across onboarded Defender products. Coverage depends on the underlying products and data sources.
      > Source: [Sentinel and Defender XDR integration](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
  - SIEM & hunting {#siem-hunting}
    > Source: [Sentinel data, analytics, hunting, and response](https://learn.microsoft.com/en-us/azure/sentinel/overview)
    > Talk: Identify which broader Microsoft and non-Microsoft signals are needed beyond product-specific detection.
    > Talk: Which threat hypothesis cannot be investigated with the telemetry and retention available today?
    > Collect broader security telemetry, create analytics, and investigate threats across Microsoft and non-Microsoft systems.
    - Microsoft Sentinel {#sentinel}
      > Talk: Start with prioritized detection and hunting use cases, then map data connectors, analytics, and response workflows.
      > Talk: Who owns ingestion cost, retention choices, detection quality, and day-to-day incident handling?
      > Cloud-native security information and event management with analytics, hunting, and response automation. Plan connector coverage, ingestion cost, retention, and operational ownership.
      > Source: [Sentinel and Defender XDR](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)
  - Response automation {#response-automation}
    > Source: [Sentinel playbooks and automation rules](https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks)
    > Talk: Automate repeatable steps while keeping approvals and verification proportional to the possible business impact.
    > Talk: Which response steps are safe to automate, and how will partial failures or unintended actions be detected?
    > Automate repeatable response steps with appropriate approvals and evidence. Verify that automation completed the intended security outcome.
    - Azure Logic Apps {#logic-apps}
      > Talk: Trace a playbook from its trigger through connector permissions, actions, and failure handling.
      > Talk: Who owns the workflow, its credentials, and the evidence that each intended action completed?
      > Workflow and connector platform used by Sentinel playbooks and other integrations. Review connector permissions, secrets, and failure handling.
      > Source: [Sentinel automation playbooks](https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks)
  - Exposure prioritization {#exposure-prioritization}
    > Source: [Security Exposure Management and attack-path context](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)
    > Talk: Rank findings using business-critical assets and plausible attack paths, not severity labels alone.
    > Talk: Which combined exposures would materially reduce risk if resolved together?
    > Use asset importance and potential attack paths to decide what to fix first. Keep accepted risks separate from verified remediation.
    - Microsoft Security Exposure Management {#exposure-management}
      > Talk: Connect supported exposure data and attack-path context to an owned improvement backlog.
      > Talk: Which data sources are missing, and how will the team distinguish verified fixes from accepted risk?
      > Unify supported security exposure information and attack-path context to prioritize improvement work. Data-source coverage and individual capabilities vary.
      > Source: [Microsoft Security Exposure Management](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)
  - AI-assisted analysis {#ai-assisted-analysis}
    > Source: [Security Copilot capabilities and supported experiences](https://learn.microsoft.com/en-us/copilot/security/microsoft-security-copilot)
    > Talk: Use AI to reduce evidence-gathering and summarization effort while keeping analyst judgment accountable.
    > Talk: Which tasks consume time, and what checks would reveal an incomplete or unsupported answer?
    > Help analysts summarize evidence, investigate, and explain findings. Analysts remain responsible for checking evidence and deciding what to do.
    - Microsoft Security Copilot {#security-copilot}
      > Talk: Choose a supported security workflow where assistance can be judged against the underlying evidence.
      > Talk: Which permissions, grounding sources, quality checks, and human decisions are required before acting on the output?
      > AI assistance within supported security workflows and products. Verify grounding, permissions, and output quality before taking action.
      > Source: [Security Copilot with Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-sentinel-defender-portal)
  - Agentic security {#agentic-security}
    > Source: [Plan the operating model for agentic security](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
    > Talk: Define a bounded task and its permissions, approvals, ownership, and verification before delegating it to an agent.
    > Talk: What action could cause business harm, and where must the workflow pause for a human decision?
    > Coordinate bounded security tasks across exposure and response workflows, with supervision, approvals, clear ownership, and checks on outcomes.
    - Microsoft Perception {#perception}
      > Talk: Distinguish the platform's general availability from the maturity and availability of each proposed security agent.
      > Talk: Which supervised workflow would provide measurable value, and who remains accountable for its outcome?
      > Formerly Project Perception. Public documentation describes the platform as generally available; individual agents can remain preview. Coordinates agentic security workflows with human oversight.
      > Source: [Perception availability and operating model](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
    - Red: discover exposure {#red-team}
      > Source: [Agentic security roles and operating boundaries](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
      > Talk: Keep exposure discovery within explicitly authorized assets, methods, and reporting boundaries.
      > Talk: Who approves the scope and validates findings before they are treated as actionable exposure?
      > Authorized exposure discovery and validation, such as reconnaissance. Agree scope and permissions; do not assume every offensive testing capability is generally available.
    - Blue: detect & investigate {#blue-team}
      > Source: [Human oversight in agentic security operations](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
      > Talk: Connect triage and investigation to evidence quality, detection coverage, and response decisions.
      > Talk: What could the agent have missed, and which conclusions require analyst confirmation before action?
      > Triage alerts, investigate attacks, develop detections, and apply threat intelligence. Review evidence and false-negative risk before acting on an agent's conclusion.
    - Green: prioritize & remediate {#green-team}
      > Source: [Agentic security ownership and remediation workflows](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
      > Talk: Turn prioritized findings into work with a named owner and a clear verification criterion.
      > Talk: How will the workflow prove a risk was reduced rather than merely mark a task as closed?
      > Prioritize posture improvements and route remediation to an accountable owner. Close work only after verification or a documented risk decision.

## Connections

- [Portability & exit strategies](#portability-exit) -> [Governance lifecycle](#governance-lifecycle) : Own and periodically reassess platform dependency and exit decisions
  > Why: An exit option has a business owner, accepted dependencies, cost, and a required transition timeframe. Governance should revisit those decisions when contracts, obligations, workload design, or available targets change; a procurement statement alone does not demonstrate a workable exit.
  > Source: [Risk-based portability decisions and ongoing validation](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/sovereign-business-continuity/overview)
  > Source: [Governance monitoring and reassessment](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/monitor-cloud-governance)
- [Portability & exit strategies](#portability-exit) -> [DevSecOps](#devsecops) : Make the alternative deployment reproducible, reviewed, and tested
  > Why: Portability depends on deployable artifacts, explicit platform bindings, and working security controls on the target, not just portable source code. Version and test the environment-specific deployment paths through delivery workflows; a pipeline that only builds a container does not prove a usable alternative service.
  > Source: [Adaptive application contracts and target-specific deployment recipes](https://learn.microsoft.com/en-us/azure/architecture/solution-ideas/articles/adaptive-apps)
  > Source: [Safe deployment gates and validation](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
- [Governance lifecycle](#governance-lifecycle) -> [Policy enforcement](#policy-enforcement) : Operate controls through design, rollout, evidence, exceptions, and retirement
  > Why: Enforcement is one stage in a control's life. A deny policy also needs an owner, tested behavior, rollout approval, monitored results, exception handling, and a decision about when to change or retire it.
  > Source: [Governance monitoring and improvement responsibilities](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/monitor-cloud-governance)
- [Governance lifecycle](#governance-lifecycle) -> [Regulations & standards](#regulations) : Reassess controls when obligations and business risks change
  > Why: Regulations and internal standards supply requirements, while the lifecycle translates them into owned controls and evidence. Revisit assumptions when obligations or business use change; an old technical compliance result is not perpetual legal assurance.
  > Source: [Reassess governance risks and control effectiveness](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/monitor-cloud-governance)
- [Policy-as-code](#policy-as-code) -> [Azure Policy](#azure-policy) : Deliver versioned definitions, assignments, and exemptions to the enforcement platform
  > Why: Policy-as-code governs how policy resources are authored, reviewed, tested, and promoted. Azure Policy evaluates and enforces the deployed resources; storing a JSON file in Git does not by itself activate a guardrail or fix existing resources.
  > Source: [Azure Policy as Code create, test, remediate, and deploy workflow](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
- [Policy-as-code](#policy-as-code) -> [DevSecOps](#devsecops) : Apply engineering discipline to the guardrails themselves
  > Why: A policy change can block production deployment or modify resources. Version control, peer review, representative tests, and staged promotion reduce that risk, while application pipelines can also evaluate whether their own infrastructure complies.
  > Source: [Integrating policy evaluation with deployment workflows](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
- [Policy-as-code](#policy-as-code) -> [GitHub Actions](#github-actions) : Automate reviewed policy testing and staged deployment
  > Why: GitHub workflows can run the scripted checks and deployment steps for policy resources after a reviewed change. Give the deployment identity only the required scope and separate validation from production approval; no particular repository template is mandatory.
  > Source: [Microsoft guidance for centralized policy deployment workflows](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
- [Policy-as-code](#policy-as-code) -> [Azure Pipelines](#azure-pipelines) : Use CI/CD gates for policy validation, approval, and rollout
  > Why: Azure Pipelines can orchestrate the same policy-as-code lifecycle with automated checks and promotion gates. The pipeline is the delivery mechanism, not the policy engine, and its identity and approval permissions are part of the governance boundary.
  > Source: [Policy validation and Azure Pipelines integration](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
- [Context-aware access](#conditional-access) -> [Microsoft Entra ID](#entra-id) : Conditional Access is an Entra ID capability
  > Why: Authentication establishes who is signing in; Conditional Access decides whether that sign-in may reach a resource under the current conditions. These are parts of one identity control plane, not two unrelated products.
  > Source: [Conditional Access signals, decisions, and enforcement](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)
- [Context-aware access](#conditional-access) -> [Microsoft Intune](#intune) : Device compliance can inform access policy
  > Why: Intune evaluates managed-device compliance and Entra can use that status in access decisions. A device-management finding becomes an access gate only when the relevant compliance and Conditional Access policies are configured.
  > Source: [Intune and Conditional Access integration](https://learn.microsoft.com/en-us/intune/intune-service/protect/conditional-access)
- [Least privilege](#least-privilege) -> [Reduce oversharing](#access) : Apply the principle to data permissions
  > Why: An assistant can surface content that a user already has permission to read. Reducing excessive content permissions therefore applies least privilege to data, rather than expecting an AI filter to repair the underlying access model.
  > Source: [SharePoint Advanced Management access governance](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
- [Workload identities](#workload-identities) -> [Azure Key Vault](#key-vault) : Prefer secretless access where supported; protect remaining secrets
  > Why: A workload identity can authenticate to a supported resource without an embedded password. Key Vault still protects secrets, keys, or certificates that remain necessary; its own access must also be authorized.
  > Source: [Key Vault authentication and access model](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)
- [Workload identities](#workload-identities) -> [Microsoft Entra Agent ID](#agent-id) : Distinguish application and purpose-built agent identities
  > Why: Agents need machine authentication, but also agent-specific ownership and governance. Compare the platform's workload identity with its supported Agent ID integration instead of assuming every service principal is automatically a governed agent.
  > Source: [Agent ID identity framework and platform integration](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [Identity attacks](#identity-attacks) -> [Microsoft Entra ID Protection](#id-protection) : Combine identity threat detection with sign-in risk controls
  > Why: Investigating credential abuse and deciding whether to allow a risky sign-in address different stages of an attack. Correlate identity detections with user or sign-in risk, without assuming every detection automatically triggers an access policy.
  > Source: [Identity Protection risk detection and remediation](https://learn.microsoft.com/en-us/entra/id-protection/overview-identity-protection)
- [Endpoints](#endpoints) -> [Context-aware access](#conditional-access) : Supported device risk signals can inform access decisions
  > Why: Endpoint protection is not limited to cleaning an infected device. In a supported Defender, Intune, and Entra configuration, device risk can affect compliance and therefore access to business applications.
  > Source: [Device compliance in Conditional Access](https://learn.microsoft.com/en-us/intune/intune-service/protect/conditional-access)
- [SaaS & OAuth apps](#saas-security) -> [Microsoft Entra ID Governance](#id-governance) : Review app access and entitlement lifecycle
  > Why: A SaaS application can remain a risk after onboarding because users, owners, and business needs change. Access reviews and lifecycle processes complement app-threat monitoring; they do not replace investigation of malicious app behavior.
  > Source: [Identity governance access and lifecycle capabilities](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)
- [Reduce oversharing](#access) -> [Microsoft Entra ID Governance](#id-governance) : Coordinate entitlement reviews with content permissions
  > Why: Group membership and application entitlements can grant access to large bodies of content. Review those entitlements alongside site and sharing permissions; an identity access review alone is not a complete scan of content-sharing links.
  > Source: [Identity governance and access reviews](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)
  > Source: [SharePoint content access governance](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
- [Discover & classify](#classification) -> [Microsoft Purview DLP](#dlp) : Classification informs content-aware protection policies
  > Why: DLP needs a way to recognize the information that matters. Sensitive information types, labels, and other supported conditions turn a data classification decision into a policy that can warn, audit, or restrict activity.
  > Source: [DLP classification and policy conditions](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
- [Sensitive data exposure](#ai-data-exposure) -> [Microsoft Purview DLP](#dlp) : Apply supported AI data-loss controls
  > Why: Finding sensitive data in AI use does not by itself stop disclosure. Map the risky user action to a supported DLP location and enforcement capability, then test the policy rather than assuming all prompts are covered.
  > Source: [Purview AI data security coverage](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)
- [Sensitive data exposure](#ai-data-exposure) -> [Microsoft Purview Information Protection](#information-protection) : Use labels and protection on sensitive content
  > Why: Labels express the sensitivity of the source content and can carry protection settings into supported experiences. They complement permission cleanup and DLP, but a label does not automatically make every AI interaction safe.
  > Source: [Information protection labels and protection capabilities](https://learn.microsoft.com/en-us/purview/information-protection)
- [Copilot data readiness](#copilot-readiness) -> [SharePoint Advanced Management](#sam) : Reduce oversharing and content sprawl
  > Why: Copilot can make existing access problems more visible by finding content that was difficult to discover manually. Review site access, ownership, and stale content before rollout instead of treating readiness as a model configuration task.
  > Source: [SharePoint Advanced Management capabilities](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
- [Copilot data readiness](#copilot-readiness) -> [Microsoft DSPM (preview)](#dspm) : Assess data risks and policy coverage
  > Why: A readiness exercise needs evidence about exposed data and gaps in protection. Supported DSPM insights help prioritize that work; verify the preview experience, data sources, and permissions rather than equating a dashboard with complete coverage.
  > Source: [Data Security Posture Management scope and insights](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
- [Content lifecycle](#ai-content-lifecycle) -> [Retention & cleanup](#legacy-data) : Reduce stale content with accountable retention decisions
  > Why: Outdated content can degrade AI answers and increase the amount of discoverable sensitive information. Retention and deletion must follow business and legal requirements, so cleanup needs an accountable decision rather than indiscriminate removal.
  > Source: [Data Lifecycle Management retention and deletion](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)
- [Discover AI use](#discover-ai-use) -> [Microsoft Defender for Cloud Apps](#mdca) : Discover and assess supported AI and SaaS use
  > Why: AI services are also cloud applications with users, risk attributes, and data flows. Cloud-app discovery provides an inventory and risk-assessment starting point, not visibility into every prompt or locally running model.
  > Source: [Defender for Cloud Apps discovery and app risk](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)
- [Discover AI use](#discover-ai-use) -> [Microsoft Defender for Endpoint](#mde) : Supported endpoint signals can enrich cloud-app discovery
  > Why: Remote users may never traverse a corporate proxy. The supported Endpoint and Cloud Apps integration can contribute device-side discovery signals, but depends on onboarding and configuration and is not universal prompt inspection.
  > Source: [Defender for Endpoint integration with Cloud Apps](https://learn.microsoft.com/en-us/defender-cloud-apps/mde-integration)
- [Discover AI use](#discover-ai-use) -> [Microsoft DSPM (preview)](#dspm) : Review supported AI activity and sensitive-data exposure
  > Why: Knowing an AI service was contacted is different from knowing whether sensitive information was exposed. Combine usage discovery with supported data-security insights, while checking which users, locations, and activity types the experience actually covers.
  > Source: [DSPM data and activity risk insights](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
- [Discover AI use](#discover-ai-use) -> [Microsoft Entra Internet Access](#entra-internet-access) : Discover AI app use from acquired traffic and the cloud app catalog
  > Why: Forwarded network traffic can reveal AI websites, model APIs, and known remote MCP services outside the approved app inventory. Catalog-based discovery describes application usage; it does not imply the prompt payload was decrypted.
  > Source: [Global Secure Access Shadow AI discovery](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
- [Traffic & prompt inspection](#ai-traffic-inspection) -> [Microsoft Entra Internet Access](#entra-internet-access) : Inspect supported prompt and remote MCP traffic with the required forwarding and TLS configuration
  > Why: Generative AI Insights moves beyond destination inventory to supported prompt and remote MCP content. Coverage depends on traffic acquisition and inspection prerequisites; local-only MCP activity has no network payload for this path to inspect.
  > Source: [Generative AI Insights inspection and limitations](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)
- [Traffic & prompt inspection](#ai-traffic-inspection) -> [Microsoft Purview DLP](#dlp) : Pair traffic visibility with supported content-aware data protection rather than assuming inspection alone prevents leakage
  > Why: Inspection supplies visibility; DLP determines whether a supported sensitive-data action should be audited or restricted. Treat them as complementary controls and validate their separate coverage, not as a guaranteed automatic integration.
  > Source: [DLP supported locations and policy enforcement](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
- [Traffic & prompt inspection](#ai-traffic-inspection) -> [Microsoft Sentinel](#sentinel) : Export supported Generative AI Insights events for investigation and correlation
  > Why: A prompt or MCP event gains context when investigators can compare it with sign-ins, endpoint activity, and incidents. Export supported events through the documented logging path and plan access, retention, privacy, and ingestion cost.
  > Source: [Generative AI Insights telemetry and export](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)
- [Discover shadow agents (preview)](#shadow-agent-discovery) -> [Microsoft Entra Internet Access](#entra-internet-access) : Discover supported agent activity from acquired network traffic
  > Why: An unknown agent may still leave recognizable network activity. Global Secure Access discovery can identify supported agent types or unclassified agentic traffic, but its client, platform, TLS, and integration prerequisites define what is observable.
  > Source: [AI agent discovery prerequisites and coverage](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery)
- [Discover shadow agents (preview)](#shadow-agent-discovery) -> [Microsoft Defender for Endpoint](#mde) : Complement network agent discovery with supported endpoint discovery signals
  > Why: Network observations show destinations and exchanges, while endpoint observations provide device and process context. Reconcile the supported signals to investigate a shadow agent; neither source alone guarantees a complete agent inventory.
  > Source: [Network and endpoint agent discovery roles](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery)
- [Discover shadow agents (preview)](#shadow-agent-discovery) -> [Agent inventory & governance](#agent-inventory-governance) : Reconcile observed agents with approved ownership and registration
  > Why: Seeing an agent in use does not mean it has an approved owner or permissions. Compare discovered activity with registry records, then decide whether to investigate, block, retire, or onboard it.
  > Source: [Agent registry ownership, status, and lifecycle](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)
- [Discover shadow agents (preview)](#shadow-agent-discovery) -> [Microsoft Agent 365](#agent-365) : Review supported network and endpoint agent discoveries in the unified agent view
  > Why: A unified view helps an administrator relate discovered activity to managed agent records. The visible inventory depends on supported discovery sources and integrations; absence from the view is not proof that no agent exists.
  > Source: [AI agent discovery and the unified agent view](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery)
- [Govern AI access](#govern-ai-access) -> [Microsoft Entra Internet Access](#entra-internet-access) : Apply supported internet access policies
  > Why: Network access controls can restrict reachable AI destinations even when an application is not integrated with enterprise sign-in. Only acquired traffic follows that enforcement path, so check forwarding, exceptions, and unmanaged-device gaps.
  > Source: [Global Secure Access architecture and traffic acquisition](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)
- [Govern AI access](#govern-ai-access) -> [Microsoft Entra ID](#entra-id) : Govern user sign-in and consent for Entra-integrated AI applications
  > Why: An AI application integrated with Entra can participate in enterprise sign-in and permission governance. This does not automatically control personal AI accounts, arbitrary API keys, or tools that never use the tenant's identity provider.
  > Source: [Entra identity and access capabilities](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
- [Govern AI access](#govern-ai-access) -> [Microsoft Defender for Cloud Apps](#mdca) : Assess app risk and apply supported app controls
  > Why: An allow-or-block decision should consider the application's risk and actual usage. Cloud Apps adds app discovery and supported controls, but the available enforcement mechanism varies by application and integration.
  > Source: [Cloud Apps risk assessment and protection capabilities](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)
- [Govern AI access](#govern-ai-access) -> [Power Platform data policies](#power-platform-policies) : Constrain supported Copilot Studio connector use
  > Why: An approved agent can still expose data through an unsuitable connector combination. Power Platform data policies govern supported connectors and data boundaries; they are not inspection of every network request an agent could make.
  > Source: [Power Platform data policies and connector boundaries](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)
- [Agent inventory & governance](#agent-inventory-governance) -> [Microsoft Entra Agent ID](#agent-id) : Onboard agents with accountable identities and supported access and lifecycle controls
  > Why: A registry tells administrators which agent they are managing; a governed identity supplies authentication and authorization for its actions. Onboard the agent through a supported integration before expecting identity-based protections.
  > Source: [Agent ID identities, security, and governance](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [Agent inventory & governance](#agent-inventory-governance) -> [AI governance](#ai-governance) : Align registration and access decisions with risk review and approval
  > Why: Registration is an operational record, not a complete risk approval. Use ownership, purpose, data access, and lifecycle evidence to decide which agents are acceptable and who must review material changes.
  > Source: [Agent 365 governance and management responsibilities](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
- [Microsoft Agent 365](#agent-365) -> [Microsoft Entra Agent ID](#agent-id) : Distinguish the agent inventory and control plane from the agent identity framework
  > Why: Agent 365 brings inventory and governance experiences together, while Entra supplies supported agent identity and access protections. These roles complement one another; discovering an unmanaged agent does not mean all identity controls already apply to it.
  > Source: [Agent 365 management, governance, and security pillars](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
- [Agent traffic containment](#agent-traffic-containment) -> [Microsoft Entra Internet Access](#entra-internet-access) : Apply network controls through supported agent integrations rather than assuming coverage for every agent
  > Why: The Copilot Studio integration routes selected connector traffic through a network enforcement path. Its documented exclusions matter, and this path currently uses a baseline security profile rather than Conditional-Access-linked profiles.
  > Source: [Copilot Studio network controls and unsupported paths](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-secure-web-ai-gateway-agents)
- [Agent traffic containment](#agent-traffic-containment) -> [Runtime guardrails](#guardrails) : Combine network enforcement with application authorization and tool-use controls
  > Why: A network rule can prevent an agent from reaching an unapproved destination, but cannot decide whether every action at an allowed destination is appropriate. Keep resource authorization and consequential-tool approvals as separate runtime boundaries.
  > Source: [Agent Grid network enforcement scope](https://learn.microsoft.com/en-us/azure/agent-grid/overview)
  > Source: [Agent identity and access authorization](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [Azure Agent Grid (limited preview)](#agent-grid) -> [Azure AI Content Safety](#content-safety) : Configure supported Prompt Shields inspection using the grid's connected Content Safety resource
  > Why: Agent Grid can apply supported content inspection outside an enrolled workload using a customer-owned Content Safety resource. Confirm preview scope and configuration; this connection does not imply integration with Entra Agent ID.
  > Source: [Agent Grid inspection, identities, and preview limitations](https://learn.microsoft.com/en-us/azure/agent-grid/overview)
- [Prompt injection](#prompt-injection) -> [Azure AI Content Safety](#content-safety) : Prompt Shields provide detection for supported attack patterns
  > Why: Malicious instructions can arrive in user prompts or retrieved content. Prompt Shields helps detect supported attack patterns, but a detection service is not a guarantee that every prompt injection will be recognized or safely contained.
  > Source: [Prompt Shields attack detection concepts](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection)
- [Prompt injection](#prompt-injection) -> [Tool-use approvals](#tool-approvals) : Limit consequences if malicious instructions influence an agent
  > Why: Assume some hostile instructions may evade detection. Independent authorization checks and human approval for consequential tools reduce the blast radius when an agent proposes an unsafe action; the model's willingness is not permission.
  > Source: [Agent ID authorization and governance](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [Harmful content](#harmful-content) -> [Azure AI Content Safety](#content-safety) : Apply supported input and output safety checks
  > Why: An application may need checks both before a model receives content and before a response reaches a user. Select supported classifiers and thresholds for the scenario, and evaluate false positives and missed harmful content.
  > Source: [Content Safety classifiers and supported capabilities](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
- [Tool-use approvals](#tool-approvals) -> [Least privilege](#least-privilege) : Authorization limits what an agent can actually change
  > Why: Approval answers whether a particular action should proceed; least privilege limits the actions the identity could perform at all. Use both so a mistaken approval does not grant unnecessarily broad standing access.
  > Source: [Zero Trust least-privilege principles](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview)
- [Agent identity](#agent-identity) -> [Microsoft Entra Workload ID](#workload-id) : Review underlying application identity patterns
  > Why: Agents often rely on application identities to obtain resource tokens. Understand delegated versus application access and credential handling, then distinguish those underlying patterns from the additional agent-specific identity and governance model.
  > Source: [Workload identity concepts](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)
  > Source: [Purpose-built agent identity concepts](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [Agent evaluations](#agent-evaluations) -> [Version & release control](#version-control) : Re-run regression tests after meaningful changes
  > Why: Changing a prompt, model, retrieval source, or tool can alter agent behavior without changing conventional application code. Version these dependencies and run representative evaluations before promotion, retaining the results for comparison and rollback decisions.
  > Source: [Evaluate Foundry agents](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
- [Agent evaluations](#agent-evaluations) -> [Runtime guardrails](#guardrails) : Pre-release testing and execution-time controls are complementary
  > Why: Evaluations reveal behavior on selected test cases; runtime controls operate on actual requests and actions. Passing a benchmark does not remove the need for authorization and safety boundaries, while guardrails do not demonstrate overall answer quality.
  > Source: [Agent evaluation scope](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
  > Source: [Runtime content safety capabilities](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
- [Version & release control](#version-control) -> [Safe releases](#devops) : Apply delivery discipline to prompts, models, tools, and code
  > Why: Agent configuration changes can break a service just as a code deployment can. Apply staged exposure, monitoring, and rollback criteria to the complete agent release, not only its executable binaries.
  > Source: [Safe deployment practices](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
- [AI apps & agents](#ai-apps) -> [Application resiliency](#application-resiliency) : Plan dependency failures and degraded behavior
  > Why: Model APIs, retrieval stores, identity services, and tools are runtime dependencies. Plan timeouts, failure isolation, and acceptable degraded behavior rather than assuming a healthy model endpoint makes the whole agent reliable.
  > Source: [Reliability design principles and failure analysis](https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles)
- [AI governance](#ai-governance) -> [Agent evaluations](#agent-evaluations) : Retain evidence against agreed quality and risk criteria
  > Why: A policy such as 'answers must be grounded' needs a measurable acceptance criterion. Evaluations provide repeatable evidence for an approval decision, while business owners remain responsible for choosing representative cases and acceptable risk.
  > Source: [Agent evaluation criteria and results](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
- [AI governance](#ai-governance) -> [Microsoft Entra Agent ID](#agent-id) : Govern access and accountability for agents
  > Why: Governance needs an enforceable link between an agent, its owner, and its permitted resources. Supported Agent ID integrations provide identity and access controls for that link, not an automatic approval of the agent's purpose or behavior.
  > Source: [Agent ID governance and identity protections](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [EU AI Act](#eu-ai-act) -> [AI governance](#ai-governance) : Assess applicable obligations with legal guidance
  > Why: Legal obligations depend on the organization's role and the AI system's use and risk classification. Governance supplies ownership and evidence processes, but Microsoft product deployment is not by itself a legal compliance determination.
  > Source: [Microsoft responsible AI resources and governance context](https://www.microsoft.com/ai/responsible-ai)
- [GDPR](#gdpr) -> [Microsoft Purview Compliance Manager](#compliance-manager) : Organize applicable assessments and evidence; not certification
  > Why: Privacy obligations require accountable processes and evidence, not just technical settings. Compliance Manager can organize relevant assessment actions and supporting records; completing an assessment does not certify GDPR compliance.
  > Source: [Compliance Manager assessments and shared responsibility](https://learn.microsoft.com/en-us/purview/compliance-manager)
- [NIS2 & DORA](#nis2-dora) -> [Business continuity](#business-continuity) : Review applicable operational-resilience requirements
  > Why: Cybersecurity governance and operational resilience intersect when an incident disrupts a critical service. Recovery plans, exercises, and evidence can support applicable obligations, but legal scope and sector-specific requirements need separate assessment.
  > Source: [Business continuity, availability, and recovery concepts](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)
- [Audit & investigation](#audit-investigation) -> [SIEM & hunting](#siem-hunting) : Compliance investigation and security monitoring serve different workflows
  > Why: Audit records may support both a legal inquiry and a security investigation, but the questions, retention needs, permissions, and tools differ. Decide which supported records should enter the SIEM rather than treating it as an eDiscovery replacement.
  > Source: [Purview Audit capabilities and records](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)
  > Source: [Sentinel security analytics and hunting](https://learn.microsoft.com/en-us/azure/sentinel/overview)
- [Cloud posture (CSPM)](#cloud-posture) -> [Azure Policy](#azure-policy) : Assess and enforce supported resource guardrails
  > Why: A posture finding identifies a risky configuration; policy can assess, deny, or remediate supported resource settings. Select the appropriate effect and rollout scope, because discovering a recommendation does not mean the underlying resource is already fixed.
  > Source: [Azure Policy effects, evaluation, and remediation](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
- [Cloud posture (CSPM)](#cloud-posture) -> [Data posture](#data-posture) : Coordinate cloud exposure and sensitive-data risk reviews
  > Why: An exposed resource is more consequential when it contains sensitive information. Combine infrastructure exposure and data sensitivity in prioritization discussions, while checking the actual connectors and supported signals rather than assuming a universal shared dashboard.
  > Source: [Defender for Cloud posture management](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
  > Source: [Data Security Posture Management](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
- [Workload protection](#workload-protection) -> [Microsoft Defender for Cloud](#mdc) : Select appropriate resource-specific protection plans
  > Why: CSPM evaluates posture, whereas workload protection addresses threats to particular resource types. Defender for Cloud spans both, but activating one plan does not automatically license or enable every server, container, storage, and database protection.
  > Source: [Defender for Cloud CSPM and workload protection plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
- [Microsoft Defender for Servers](#defender-servers) -> [Microsoft Defender for Endpoint](#mde) : Server plans can integrate endpoint protection
  > Why: A cloud server is also an endpoint that needs operating-system-level protection and investigation. Supported Defender for Servers plans integrate Endpoint capabilities; verify plan entitlement, onboarding, supported operating systems, and deployment settings.
  > Source: [Defender for Servers and Endpoint integration](https://learn.microsoft.com/en-us/azure/defender-for-cloud/integration-defender-for-endpoint)
- [Vulnerability management](#vulnerability-management) -> [Microsoft Defender for Cloud](#mdc) : Include cloud workload vulnerability findings and posture context
  > Why: A vulnerability list becomes more actionable when related to the affected cloud workload and its exposure. Use supported Defender for Cloud assessments and context to prioritize remediation, without treating every finding as an equally urgent patch.
  > Source: [Defender for Cloud security posture and workload coverage](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
- [Vulnerability management](#vulnerability-management) -> [AI code discovery](#ai-code-discovery) : Distinguish known asset vulnerabilities from source-code discovery
  > Why: Scanning deployed assets for known weaknesses and analyzing source code for newly discovered defects inspect different evidence. They complement one another; AI code discovery is not a replacement for vulnerability inventory, patching, or validation.
  > Source: [AI code security scope and workflow](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)
- [DevSecOps](#devsecops) -> [Safe releases](#devops) : Integrate security checks with normal delivery workflows
  > Why: Security findings reduce risk only when developers can act on them through normal delivery. Combine scanning and policy gates with staged deployment and rollback, so a security fix does not create an avoidable production outage.
  > Source: [Safe deployment gates and progressive exposure](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
- [DevSecOps](#devsecops) -> [Microsoft Defender for Cloud](#mdc) : Connect DevOps posture and development findings with code-to-cloud security context
  > Why: Repository and pipeline posture can help explain how a weakness reached a deployed workload and who can fix it. Defender for Cloud adds supported DevOps and code-to-cloud context; it does not replace GitHub's developer-facing scanning tools.
  > Source: [Defender for Cloud DevOps security and code-to-cloud context](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-devops-introduction)
- [Secret scanning](#secret-scanning) -> [Azure Key Vault](#key-vault) : Rotate exposed credentials and improve secret handling
  > Why: Removing a leaked secret from a repository does not invalidate copies already taken. Revoke or rotate it, investigate its use, and improve storage and retrieval; moving the same compromised value into a vault is not remediation.
  > Source: [Key Vault secrets and application access](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)
- [Secret scanning](#secret-scanning) -> [Workload identities](#workload-identities) : Reduce long-lived deployment credentials with federation
  > Why: Secret scanning detects credentials after they enter an unsafe workflow. Supported workload identity federation removes the need to store some long-lived credentials in the first place; trust configuration and resource permissions still require least privilege.
  > Source: [Workload identity authentication patterns](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)
- [API protection](#api-protection) -> [Azure API Management](#api-management) : Gateway policy complements API threat detection
  > Why: A gateway enforces policies such as authentication, quotas, and request handling on traffic that passes through it. API threat detection looks for suspicious behavior; neither guarantees protection for bypass paths or replaces authorization inside the API.
  > Source: [API Management gateway and policy concepts](https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts)
- [AI threat detection](#ai-threat-detection) -> [Microsoft Defender for Cloud](#mdc) : Review supported AI posture and protection coverage
  > Why: An AI workload still has cloud configuration, identities, data stores, and runtime threats. Review the specific Defender for Cloud AI protections and prerequisites rather than assuming that a general cloud subscription covers every agent platform.
  > Source: [Defender for Cloud supported protection capabilities](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
- [Token quotas & fairness](#selective-throttling) -> [Azure API Management](#api-management) : Apply token or request policies per consumer
  > Why: One caller can exhaust shared model capacity or spend. Supported gateway token and request policies can allocate budgets between consumers, provided callers are identified reliably and the relevant model traffic passes through the gateway.
  > Source: [AI gateway token controls and usage policies](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
- [Routing & fallback](#ai-routing) -> [Azure API Management](#api-management) : Route supported AI traffic across compatible backends
  > Why: A gateway can centralize supported backend selection and failover policies. Fallback only works when capacity, API behavior, credentials, data handling, and model compatibility have been considered; routing alone does not make backends interchangeable.
  > Source: [AI gateway backend routing and resilience](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
- [Routing & fallback](#ai-routing) -> [Multi-region design](#multi-regional-deployments) : Include capacity, behavior, and data-processing requirements
  > Why: A second model endpoint in another region can be a recovery option, but only if it has usable capacity and acceptable behavior. Include regional dependencies and data-processing constraints in the recovery design, not just a second URL.
  > Source: [Multi-region reliability design tradeoffs](https://learn.microsoft.com/en-us/azure/well-architected/reliability/regions-availability-zones)
- [FinOps & token economics](#finops-tokenomics) -> [Azure API Management](#api-management) : Meter and govern supported AI traffic
  > Why: Token usage provides a consumption signal that request counts alone can miss. Combine supported gateway telemetry and limits with model pricing and actual billing; the gateway is not a complete cost-accounting system.
  > Source: [AI gateway token monitoring and governance](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
- [Showback & chargeback](#chargeback) -> [Application Insights](#application-insights) : Use consumer-tagged telemetry as input to cost allocation
  > Why: Tenant, application, or consumer identifiers in telemetry can explain who drove usage. Design those dimensions explicitly and reconcile them with billing and shared costs; telemetry does not automatically produce an accurate invoice.
  > Source: [Azure Monitor telemetry and analysis](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
  > Source: [Cost allocation concepts and rules](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/allocate-costs)
- [AI observability](#ai-observability) -> [Agent evaluations](#agent-evaluations) : Use observed failures to improve representative test cases
  > Why: Production traces reveal real questions, tool failures, and edge cases that a laboratory test set can miss. Convert suitable, privacy-reviewed examples into regression cases so learning from incidents improves future releases.
  > Source: [Evaluate Foundry agents with representative cases](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
- [Application Insights](#application-insights) -> [Azure Monitor](#azure-monitor) : Application Insights is part of Azure Monitor
  > Why: Application Insights supplies application-focused telemetry within the broader Azure Monitor platform. Relate a slow agent request to its dependencies and infrastructure rather than treating application tracing and platform monitoring as disconnected products.
  > Source: [Azure Monitor architecture and Application Insights](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
- [Azure landing zones](#azure-landing-zone) -> [Network protection](#network-protection) : Establish network and security foundations
  > Why: A landing zone sets shared network topology, ownership, and security boundaries before individual workloads arrive. Workload teams still need scenario-specific controls; adopting landing zone guidance does not automatically secure every traffic path.
  > Source: [Landing zone security design area](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/security)
- [Azure landing zones](#azure-landing-zone) -> [Azure Policy](#azure-policy) : Implement baseline governance controls
  > Why: Architecture standards become repeatable when policy initiatives assess or enforce supported resource requirements at the appropriate scope. Stage assignments and exemptions carefully so baseline governance does not unexpectedly block legitimate workload deployment.
  > Source: [Azure Policy scope, initiatives, and effects](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
- [Azure Well-Architected Framework](#well-architected) -> [Recovery objectives](#recovery-objectives) : Align reliability design with business criticality
  > Why: Recovery time and data-loss tolerance are business decisions that shape architecture and cost. Use Well-Architected reliability guidance to challenge whether the proposed redundancy, backup, and recovery approach can meet those objectives.
  > Source: [Disaster recovery planning and recovery targets](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)
- [Backups & restore](#backups) -> [PaaS data replication](#data-replication) : Historical recovery and replication address different failure modes
  > Why: Replication can keep another copy current, including replicating an unwanted deletion or corruption. Backups preserve recovery points for historical restore; choose both according to failure scenarios rather than calling replication a backup.
  > Source: [Availability, replication, and disaster recovery distinctions](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)
- [Immutable recovery points](#immutable-backups) -> [Azure Backup](#azure-backup) : Configure supported backup protection controls
  > Why: Backups are less useful after an attacker or administrator deletes their recovery points. Supported immutable-vault controls restrict destructive changes; understand enablement, locking behavior, and protected workload support before relying on them.
  > Source: [Azure Backup immutable vault behavior](https://learn.microsoft.com/en-us/azure/backup/backup-azure-immutable-vault-concept)
- [Identity recovery](#identity-recovery) -> [Identity & access](#identity-access) : Preserve emergency access and recover identity dependencies
  > Why: Recovery tools often require the same identity system affected by an incident. Plan emergency access and restoration of supported identity objects, testing which permissions and dependencies remain usable when normal authentication is impaired.
  > Source: [Entra Backup and Recovery scope](https://learn.microsoft.com/en-us/entra/backup/overview)
- [Disaster recovery](#disaster-recovery) -> [Recovery objectives](#recovery-objectives) : Select recovery patterns against agreed RTO and RPO
  > Why: A failover diagram is not a recovery commitment. Compare detection time, decision time, restoration steps, and achievable data recovery with the business's RTO and RPO, including dependencies outside the primary application.
  > Source: [Design disaster recovery around business objectives](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)
- [Recovery exercises](#recovery-exercises) -> [Azure Backup](#azure-backup) : Test restores rather than relying only on successful backup jobs
  > Why: A successful backup job proves that a recovery point was created, not that the service can be restored in time. Exercise a restore and validate data integrity, access, dependencies, and the measured recovery duration.
  > Source: [Azure Backup recovery capabilities](https://learn.microsoft.com/en-us/azure/backup/backup-overview)
  > Source: [Reliability testing strategy](https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy)
- [Recovery exercises](#recovery-exercises) -> [Azure Site Recovery](#site-recovery) : Validate supported failover and failback scenarios
  > Why: Replication health does not validate application behavior after failover. Test supported Site Recovery plans, network and identity dependencies, and the route back to normal operation, while protecting production from the exercise itself.
  > Source: [Site Recovery replication and recovery planning](https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-overview)
- [Multi-region design](#multi-regional-deployments) -> [Azure Front Door](#front-door) : Route HTTP traffic to healthy origins where appropriate
  > Why: Users need a way to reach a healthy regional application during an outage. Front Door can route supported HTTP traffic using origin health, but the application and its stateful dependencies must themselves be ready to serve in the target region.
  > Source: [Front Door global routing and origin health](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-overview)
- [Network protection](#network-protection) -> [Application resiliency](#application-resiliency) : Network controls can protect availability as well as confidentiality
  > Why: Filtering abusive traffic can preserve service capacity, but overly restrictive or unavailable controls can also interrupt legitimate requests. Design and test the security path as a service dependency, including failure behavior and operational ownership.
  > Source: [Azure network security architecture](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
  > Source: [Reliability design principles](https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles)
- [Azure Front Door](#front-door) -> [Azure Web Application Firewall](#waf) : Front Door supports WAF for web traffic protection
  > Why: A global application entry point is also a useful place to inspect supported web traffic. A Front Door WAF policy protects the requests that traverse that path; origin access and application authorization still need their own controls.
  > Source: [Web Application Firewall on Front Door](https://learn.microsoft.com/en-us/azure/web-application-firewall/afds/afds-overview)
- [Azure DDoS Protection](#ddos) -> [Business continuity](#business-continuity) : Reduce supported network-layer denial-of-service risk
  > Why: A service can be unavailable even when every component is healthy if network capacity is overwhelmed. DDoS mitigation supports continuity for covered resources, but does not replace application-layer protection, capacity planning, or recovery exercises.
  > Source: [Azure DDoS Protection capabilities and covered resources](https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-overview)
- [Correlate attacks](#correlate-attacks) -> [Microsoft Sentinel](#sentinel) : Combine Defender incidents with broader security telemetry
  > Why: An attack may span email, identities, endpoints, cloud resources, and non-Microsoft systems. Supported XDR integration brings Defender incidents into the broader SIEM workflow; plan connectors, duplication, permissions, and incident ownership explicitly.
  > Source: [Defender XDR and Sentinel integration](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
- [Microsoft Defender XDR](#defender-xdr) -> [Microsoft Defender for Endpoint](#mde) : Correlate onboarded endpoint signals
  > Why: A suspicious process on a device can be one stage of a larger attack. Endpoint signals enrich a cross-domain incident only for supported, onboarded coverage; correlation does not mean every device in the organization is already protected.
  > Source: [Defender XDR cross-domain detection and response](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender)
- [Microsoft Defender XDR](#defender-xdr) -> [Microsoft Defender for Office 365](#defender-office) : Correlate supported email and collaboration signals
  > Why: A phishing message can precede credential theft and endpoint compromise. Correlating supported email and collaboration detections with other domains helps investigators follow the attack rather than closing each alert in isolation.
  > Source: [Defender XDR connected security domains](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender)
- [Microsoft Defender XDR](#defender-xdr) -> [Microsoft Defender for Identity](#defender-identity) : Correlate supported identity threat signals
  > Why: Identity compromise can connect otherwise separate host and access events. Defender for Identity contributes supported identity detections to XDR investigations, with coverage determined by its sensors, configuration, and supported identity environment.
  > Source: [Defender XDR identity and cross-domain investigation](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender)
- [Microsoft Defender XDR](#defender-xdr) -> [Microsoft Defender for Cloud Apps](#mdca) : Correlate supported SaaS threat signals
  > Why: An attacker can move from a compromised account into SaaS applications and cloud data. Supported Cloud Apps signals add that part of the attack story to XDR, while app discovery and access governance remain distinct tasks.
  > Source: [Defender XDR cloud-app security integration](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender)
- [Response automation](#response-automation) -> [Microsoft Sentinel](#sentinel) : Trigger supported automation and playbooks from security workflows
  > Why: Repeated investigation and response steps can be triggered by Sentinel rules and implemented with playbooks. Use narrowly scoped permissions, approval for consequential actions, and execution evidence; an automated mistake can spread faster than a manual one.
  > Source: [Sentinel automation rules and Logic Apps playbooks](https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks)
- [Exposure prioritization](#exposure-prioritization) -> [Cloud posture (CSPM)](#cloud-posture) : Incorporate cloud findings into risk prioritization
  > Why: A misconfiguration's urgency depends on the assets, paths, and business impact around it. Bring supported cloud posture findings into exposure discussions so teams fix consequential attack opportunities instead of merely maximizing a posture score.
  > Source: [Security Exposure Management risk context](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)
- [Exposure prioritization](#exposure-prioritization) -> [Vulnerability management](#vulnerability-management) : Prioritize weaknesses using asset and attack context
  > Why: A severe vulnerability on an isolated low-impact asset and a reachable weakness on a critical system can require different urgency. Combine supported exposure context with vulnerability evidence, ownership, and remediation feasibility.
  > Source: [Security Exposure Management prioritization](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)
- [Codename MDASH (preview)](#mdash) -> [Microsoft Security Exposure Management](#exposure-management) : Review code findings in their supported exposure-management workflow
  > Why: Code findings become more useful when routed into an exposure workflow with accountable remediation. MDASH remains a preview with its own supported scope and access conditions; do not position it as universally available code scanning.
  > Source: [AI code security availability and exposure workflow](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)
- [Red: discover exposure](#red-team) -> [Microsoft Perception](#perception) : Coordinate supported exposure-discovery agent workflows
  > Why: Agent-assisted discovery can help identify exposures, but must remain inside an explicitly authorized scope. Distinguish platform availability from the availability, permissions, and validation requirements of the particular discovery agent.
  > Source: [Agentic security operating model and ownership](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
- [Blue: detect & investigate](#blue-team) -> [Microsoft Perception](#perception) : Coordinate supported investigation and detection agents
  > Why: Investigation agents can gather and relate evidence, but an analyst must understand what was observed and what might be missing. Define escalation and confirmation steps rather than equating a generated conclusion with a verified incident.
  > Source: [Agentic security supervision and operating model](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
- [Green: prioritize & remediate](#green-team) -> [Microsoft Perception](#perception) : Prioritize posture work with human ownership and verification
  > Why: Finding an exposure does not reduce risk until someone fixes or formally accepts it. A remediation workflow needs a named owner and evidence that the change addressed the issue, not merely an automatically closed task.
  > Source: [Agentic security remediation responsibilities](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
- [Agentic security](#agentic-security) -> [Tool-use approvals](#tool-approvals) : Supervise consequential agent actions
  > Why: A security agent may have powerful tools for isolating devices, changing access, or modifying controls. Separate evidence gathering from consequential execution, and require the appropriate authorization and human checkpoints for the action.
  > Source: [Human oversight in the agentic security operating model](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
- [Agentic security](#agentic-security) -> [Exposure prioritization](#exposure-prioritization) : Connect discovery to accountable remediation
  > Why: Agent speed can increase the volume of findings without increasing the organization's ability to fix them. Use business and attack context to prioritize, assign owners, and verify risk reduction so automation does not simply enlarge the backlog.
  > Source: [Exposure Management context and prioritization](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)
- [Security operations](#security-operations) -> [Incident runbooks](#incident-runbooks) : Join cyber incident response with service recovery
  > Why: Containing an attack and restoring a business service can conflict, for example when isolation prevents recovery traffic. Agree incident command, evidence preservation, recovery approval, and communication across security and service operations before an incident.
  > Source: [Incident response ownership and procedures](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/incident-response)
