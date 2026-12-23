# Security and Resiliency {#security-resiliency}
> Message: Security and resiliency reduce business harm by protecting critical services and keeping them usable when attacks or failures occur.
> Fact: Identity, data and application protection: control who can act and what information or services they can reach.
> Fact: Detection and response: connect threat signals to investigation and coordinated containment.
> Fact: Business continuity: combine resilient design, protected recovery copies and rehearsed service restoration.
> Fact: Governance: set business priorities and accountable ownership across security, operations and AI adoption.
> A business service depends on people, identities, applications, data and infrastructure. Security reduces unauthorized access and misuse across those dependencies. Resiliency limits the impact when a dependency fails or is compromised. For example, protecting an ordering system includes preventing account misuse, detecting suspicious activity and preserving a way to resume trustworthy order processing.
>
> Identity and data controls work alongside threat protection and cloud application security. Security operations investigates and coordinates response; business continuity brings architecture, recovery and operating procedures together. Governance connects these efforts to business risk and decision ownership. AI security crosses these domains because AI applications also use identities, data and tools.
>
> Microsoft Entra, Defender, Purview and Azure support different parts of this landscape: access, threat protection, data governance, and reliable operation and recovery. Their value comes from an integrated operating design, including service dependencies and recovery acceptance, rather than treating any single product as the complete solution.
> Source: [Zero Trust principles and security pillars](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview)
> Source: [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/)

- Identity & access {#identity-access}
  > Message: Identity security gives people and software the access they need without giving a compromised account the keys to everything.
  > Fact: Strong authentication and Conditional Access establish who is connecting and the conditions for access.
  > Fact: Least privilege and identity lifecycle keep permissions aligned with current responsibilities.
  > Fact: Workload and external identities need their own owners and lifecycles; secure connectivity extends policy to application access.
  > Fact: Identity recovery preserves the administrative access needed to restore essential services.
  > Identity and access management makes three connected decisions: who an actor is, under which conditions it may connect, and which actions it may perform. Strong authentication reduces account takeover, Conditional Access evaluates access conditions, and least privilege limits the damage possible with a valid account. Lifecycle management adjusts permissions as responsibilities change.
  >
  > Employees, partners, customers and software have different onboarding and credential needs. For example, a deployment service needs a software identity with limited production permissions, not an employee's shared password. Identity-aware connectivity adds controls over the route to applications. Recovery arrangements protect the administrative access on which both security changes and service restoration depend.
  > Source: [Microsoft Entra product family](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)

  - Strong authentication {#strong-authentication}
    > Message: Phishing-resistant sign-in reduces account takeover without making passwords the foundation of trust.
    > Fact: Multifactor authentication (MFA) strengthens sign-in, but codes and approval prompts can still be phished.
    > Fact: Passkeys and other phishing-resistant methods provide stronger protection than reusable sign-in secrets.
    > Fact: Microsoft Entra ID supplies authentication methods; Conditional Access can require a suitable authentication strength.
    > Fact: Protected enrollment and recovery keep attackers from replacing a strong sign-in method with a weaker route.
    > Multifactor authentication (MFA) uses more than one type of evidence to verify a user. The method matters as much as the factor count: entering a one-time code into a fraudulent sign-in page can still expose an account. Microsoft recommends phishing-resistant methods such as passkeys, Windows Hello for Business and certificate-based authentication.
    >
    > Microsoft Entra ID provides the methods, while Conditional Access can require an appropriate authentication strength for a resource. For example, privileged administration can require phishing-resistant sign-in. Registration, replacement of lost authenticators and account recovery need comparable assurance, and remaining legacy sign-in paths need attention so they do not become an alternative route into the same account.
    > Source: [Authentication methods and their strengths](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-methods)

    - Microsoft Entra ID {#entra-id}
      > Message: Microsoft Entra ID gives connected applications a shared identity foundation instead of separate islands of sign-in security.
      > Fact: Single sign-on connects users to integrated applications through a common identity service.
      > Fact: MFA and phishing-resistant methods strengthen the proof used at sign-in.
      > Fact: Conditional Access applies identity and device context to resource access.
      > Fact: Central identity management supports consistent access changes as users join, move or leave.
      > Microsoft Entra ID is Microsoft's cloud identity and access management service. Single sign-on lets users authenticate through a shared identity foundation rather than maintaining an unrelated password for every connected application. Multifactor authentication (MFA) and phishing-resistant methods such as passkeys strengthen that authentication, while Conditional Access evaluates requirements for access to particular resources.
      >
      > Centralizing identity makes access changes easier to coordinate, but application integration defines the reach of those controls. Applications still need appropriate roles and permissions, and lifecycle processes must address downstream accounts. For example, removing a former employee's central access should be coordinated with removal of any independent application access.
      > Source: [Microsoft Entra overview](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)

  - Context-aware access {#conditional-access}
    > Message: Context-aware access adjusts protection to the resource and circumstances instead of treating every successful sign-in alike.
    > Fact: Entra Conditional Access combines user, application, location and device signals into access rules.
    > Fact: Authentication strength and compliant-device requirements protect sensitive resources with appropriate conditions.
    > Fact: Entra ID Protection adds user and sign-in risk so suspicious access can receive stronger controls.
    > Fact: Report-only testing and emergency access support safe policy rollout without locking out essential administration.
    > Conditional Access is the policy engine within Microsoft Entra ID that connects signals to access requirements. After first-factor authentication, a policy can block access or require controls such as multifactor authentication, a particular authentication strength or a compliant device. This allows different treatment of routine collaboration and sensitive administration.
    >
    > Microsoft Entra ID Protection supplies identity-risk signals, and Intune can supply device-compliance status. For example, access to a sensitive application may require both phishing-resistant authentication and a compliant managed device. Report-only evaluation helps reveal the impact before enforcement, while emergency-access arrangements reduce the risk of losing administrative access through a policy mistake.
    > Source: [How Conditional Access combines signals and decisions](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)

    - Microsoft Entra ID Protection {#id-protection}
      > Message: Microsoft Entra ID Protection turns signs of identity compromise into prioritized investigation and risk-based access decisions.
      > Fact: Risk detections surface suspicious identity behavior such as leaked credentials or unusual sign-ins.
      > Fact: Risky-user and risky-sign-in reports help analysts distinguish account-level concern from a particular access attempt.
      > Fact: Risk-based Conditional Access can require stronger verification or supported remediation.
      > Fact: Investigation and response ownership connect automated risk assessment to accountable action.
      > Microsoft Entra ID Protection detects, investigates and supports remediation of identity-based risk. Sign-in risk concerns an access attempt, whereas user risk concerns the likelihood that an identity is compromised. Reports bring the underlying detections into an investigation so analysts can decide which accounts need attention.
      >
      > Conditional Access can use these assessments to require stronger verification or supported remediation, such as a secure password reset. For example, a suspicious sign-in can trigger a verification requirement rather than receiving the same treatment as routine access. Analysts still review the evidence, resolve ambiguous findings and coordinate the account response with wider investigation of identity attacks.
      > Source: [Entra ID Protection](https://learn.microsoft.com/en-us/entra/id-protection/overview-identity-protection)

  - Least privilege {#least-privilege}
    > Message: Least privilege limits both accidental damage and the reach of a compromised identity by matching access to the task.
    > Fact: Role and resource scope give people and software only the actions and information their work requires.
    > Fact: Privileged access and Entra PIM reduce the time administrators hold powerful permissions.
    > Fact: Identity lifecycle and access reviews remove entitlements as responsibilities change.
    > Fact: Content permissions apply the same principle to oversharing, including information surfaced by AI assistants.
    > Least privilege means choosing the right actions, resources and duration for an access grant. Authentication establishes who is requesting access; authorization determines what that identity can do. For example, reading a deployment status need not confer permission to change production settings or read customer records.
    >
    > Privileged access controls such as Microsoft Entra Privileged Identity Management (PIM) reduce standing administrative authority, while identity lifecycle processes remove access that a role change makes unnecessary. The same principle applies to software identities and to content permissions. An assistant may make already-accessible documents easier to discover, so reducing excessive permissions at the source directly limits what unrelated information can be surfaced.
    > Source: [Least privilege in the Zero Trust model](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview)

    - Privileged access {#privileged-access}
      > Message: Privileged access controls make powerful administration available when needed rather than leaving it exposed all the time.
      > Fact: Separate routine work from privileged administration to reduce everyday exposure of powerful permissions.
      > Fact: Just-in-time elevation limits the scope and duration of administrative access.
      > Fact: Entra PIM supports activation requirements such as approval, MFA and justification for supported roles.
      > Fact: Audit trails and tested emergency procedures make elevated access accountable and recoverable.
      > Privileged identities can change security settings, production systems and recovery arrangements. Limiting how often those permissions are active reduces opportunities for both misuse and accidental damage. Separating routine work from administration also makes the purpose of an elevated session easier to understand.
      >
      > Just-in-time access activates a defined role for a limited period rather than assigning permanent administrative power. Microsoft Entra Privileged Identity Management (PIM) supports activation requirements and audit history for supported roles. For example, a maintenance task can use an approved, scoped activation. Identity lifecycle processes determine who remains eligible, while emergency procedures preserve essential administration when normal approval paths are unavailable.
      > Source: [Privileged Identity Management and just-in-time access](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure)

      - Microsoft Entra PIM {#pim}
        > Message: Microsoft Entra PIM turns administrative eligibility into controlled, time-limited elevation with a reviewable record.
        > Fact: Eligible assignments let administrators activate supported roles only when the work requires them.
        > Fact: Activation policies can require approval, MFA and justification before elevation.
        > Fact: Time limits reduce standing privilege; notifications and audit history make activations visible.
        > Fact: Access reviews revisit who should remain eligible for sensitive Entra and Azure roles.
        > Microsoft Entra Privileged Identity Management (PIM) separates being eligible for a role from actively holding its permissions. An eligible administrator requests activation when needed, under the configured policy, and uses the role for a limited period. This retains operational flexibility while reducing permanently active administrative authority.
        >
        > For example, a production maintenance role can require a justification and approval before a time-bound activation. Notifications and audit history help owners review that elevation, while access reviews revisit the underlying entitlement. Role scope and emergency-access arrangements remain part of the design. PIM capabilities and licensing depend on the role provider and scenario.
        > Source: [Privileged Identity Management](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure)

    - Identity lifecycle {#identity-lifecycle}
      > Message: Identity lifecycle management keeps access useful on arrival, appropriate after a role change and removable at departure.
      > Fact: Joiner processes establish an owned identity and the access needed for the initial role.
      > Fact: Mover processes replace obsolete entitlements instead of accumulating permissions across jobs.
      > Fact: Leaver and guest-expiry processes remove directory and downstream application access.
      > Fact: Entra ID Governance supports workflows and recurring reviews to keep access aligned with business ownership.
      > An identity's access needs change over time. Joiner, mover and leaver processes connect those changes to reliable business events, such as a start date, team transfer or end of engagement. The mover stage is especially important: adding the new role without removing the old one gradually expands access beyond current responsibilities.
      >
      > Microsoft Entra ID Governance supports lifecycle workflows, entitlement management and access reviews. External users also need a sponsor and an agreed access period. For example, when a contractor finishes a project, removal should address group membership and connected application accounts as well as the primary directory identity. Reliable ownership and downstream coverage make the lifecycle effective.
      > Source: [Identity governance and access lifecycle](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)

      - Microsoft Entra ID Governance {#id-governance}
        > Message: Microsoft Entra ID Governance makes access a business-owned decision that can be requested, reviewed and retired at scale.
        > Fact: Entitlement management packages access with request, approval and expiry policies.
        > Fact: Lifecycle workflows automate tasks around joining, changing responsibilities and leaving.
        > Fact: Access reviews let accountable owners revisit whether employees and guests still need entitlements.
        > Fact: Governance records connect approvals and removals to evidence for operational and compliance review.
        > Microsoft Entra ID Governance coordinates identity and access decisions over time. Entitlement management groups access into packages with policies for how it is requested, approved and retained. Lifecycle workflows automate supported tasks around employment events, while access reviews ask responsible owners to revisit existing assignments.
        >
        > For example, a partner project can have an access package with an approver and expiry rather than a collection of indefinite grants. Useful reviews require owners who understand the resource and the business need. Content-sharing permissions and application behavior also need their own review: a governance decision about membership complements, rather than replaces, examination of site links or an application's actions.
        > Source: [Entra ID Governance](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)

  - Workload identities {#workload-identities}
    > Message: Software needs its own narrowly authorized identity so automation can work without borrowing a person's credentials.
    > Fact: Workload identities give applications, services and pipelines a distinct authentication and ownership boundary.
    > Fact: Managed identities and workload identity federation reduce long-lived credentials where supported.
    > Fact: Least privilege limits software permissions; Key Vault protects credentials that remain necessary.
    > Fact: Entra Workload ID addresses software identities, while Agent ID adds purpose-built agent identity and governance constructs.
    > A workload identity represents software rather than an interactive employee. It lets an application or pipeline authenticate under its own identity, with permissions suited to its task. Managed identities and workload identity federation can remove the need to embed long-lived credentials in code or deployment configuration where the resource and platform support them.
    >
    > For example, a deployment pipeline should have a named owner and permission to deploy only to its intended environment. Key Vault can protect remaining secrets, keys and certificates, and access to the vault also needs authorization. Agents share machine-identity needs but may use purpose-built Entra Agent ID constructs for ownership and governance; those constructs depend on the platform's integration, not simply the existence of a service principal.
    > Source: [Workload identities and application authentication](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)

    - Microsoft Entra Workload ID {#workload-id}
      > Message: Microsoft Entra Workload ID makes application and service access manageable as identities rather than scattered credentials.
      > Fact: Applications and service principals describe software and its tenant-specific resource access.
      > Fact: Managed identities remove developer-managed credentials for supported resource access.
      > Fact: Workload-specific access and risk policies address supported service principals separately from user sign-in.
      > Fact: Ownership and permission reviews keep software access justified as applications change or retire.
      > Microsoft Entra Workload ID addresses applications, services and containers that need authentication and authorization. An application object describes the application; a service principal represents it in a particular tenant. A managed identity is a special service principal that removes the need for developers to manage its credentials.
      >
      > This model helps separate credential maintenance from resource permissions. A service can use a managed identity yet still need a tightly scoped role and an accountable owner. Supported workload-specific risk and access policies have their own scope rather than inheriting every workforce control. Agent identity builds on machine-identity concepts but adds questions about delegated authority, ownership and autonomous actions.
      > Source: [Workload identities](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)

  - Customers & partners {#external-identities}
    > Message: External identity design lets partners collaborate and customers use applications without treating both groups as employees.
    > Fact: Business-to-business (B2B) collaboration gives partners controlled access to organizational resources.
    > Fact: Customer identity and access management (CIAM) supports registration and sign-in for customer-facing applications.
    > Fact: Microsoft Entra External ID supports these different journeys with distinct tenant configurations.
    > Fact: Sponsors, access expiry and recovery processes keep external relationships manageable after onboarding.
    > Partner collaboration and customer sign-in solve different problems. Business-to-business (B2B) collaboration admits guests to selected organizational resources, often using an identity they already hold. Customer identity and access management (CIAM) supports customer-facing applications with registration, sign-in and customer-account experiences separated from the workforce.
    >
    > Microsoft Entra External ID supports both scenarios, but their tenant configurations and user journeys differ. For example, a supplier joining a project needs a sponsor and a defined access period, while a retail customer needs a usable registration and account-recovery journey. Ownership, access removal and support requirements should follow the actual relationship.
    > Source: [External ID scenarios and identity boundaries](https://learn.microsoft.com/en-us/entra/external-id/external-identities-overview)

    - Microsoft Entra External ID {#external-id}
      > Message: Microsoft Entra External ID provides appropriate sign-in journeys for business guests and customers while separating their access boundaries.
      > Fact: B2B collaboration lets guests use their own identities for selected resources in a workforce tenant.
      > Fact: External tenants separate customer-facing applications and accounts from the employee environment.
      > Fact: Customer user flows support self-service registration and customized sign-in experiences.
      > Fact: Lifecycle and authentication policies follow the chosen collaboration or customer scenario.
      > Microsoft Entra External ID brings together external-user scenarios rather than forcing every outside user into one account pattern. Business-to-business (B2B) collaboration lets partners and guests authenticate with supported existing identities to reach selected resources in a workforce tenant. Customer identity and access management (CIAM) uses an external tenant for customer applications and accounts.
      >
      > For customer applications, user flows define registration steps and supported sign-in methods, while branding can tailor the experience. For partner access, invitations and governance processes can connect collaboration to an owner and an expiry. Authentication, recovery, licensing and lifecycle design need to match the selected tenant configuration and scenario.
      > Source: [External identities](https://learn.microsoft.com/en-us/entra/external-id/external-identities-overview)

  - Secure user connectivity {#secure-connectivity}
    > Message: Identity-aware connectivity lets users reach the applications they need without making network location a blanket grant of trust.
    > Fact: Security Service Edge (SSE) brings identity-aware network controls to users working from different locations.
    > Fact: Entra Internet Access protects the path to internet and SaaS destinations.
    > Fact: Entra Private Access supports policy-based access to private applications rather than broad network reach.
    > Fact: Traffic routing and application authorization complete the design alongside user-access policy.
    > Security Service Edge (SSE) delivers access controls through a cloud service rather than relying only on a corporate network perimeter. Microsoft uses Global Secure Access as the umbrella for Entra Internet Access and Entra Private Access. The former addresses internet and software-as-a-service (SaaS) traffic; the latter addresses private corporate resources.
    >
    > For example, a remote employee may need a private business application without needing access to unrelated internal resources. Per-application access helps narrow that reach. The controls apply to traffic acquired by the service, and the application still decides what an authenticated user may do. Workload-to-workload network protection remains a complementary concern.
    > Source: [Global Secure Access architecture and traffic acquisition](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)

    - Microsoft Entra Internet Access {#entra-internet-access}
      > Message: Microsoft Entra Internet Access puts identity-aware web controls on the traffic path and makes unsanctioned AI use easier to investigate.
      > Fact: A secure web gateway applies identity-aware policies and content filtering to acquired internet traffic.
      > Fact: Shadow AI discovery identifies AI applications in use and relates usage to users and destinations.
      > Fact: Generative AI Insights adds supported prompt and remote MCP activity visibility beyond application discovery.
      > Fact: Traffic acquisition and inspection settings define which users, applications and agent activity are visible.
      > Microsoft Entra Internet Access is the internet-facing component of Global Secure Access. Its secure web gateway applies web-access policies to traffic routed through the service. Shadow AI discovery uses network traffic and an application catalog to show which AI services users access, helping organizations decide where education or access restrictions are needed.
      >
      > Generative AI Insights, currently in preview, adds event-level visibility into supported prompts and remote Model Context Protocol (MCP) traffic. Prompt and MCP content extraction normally requires Transport Layer Security (TLS) inspection; the configured Copilot Studio integration logs MCP without that TLS-inspection setup. Local MCP traffic is outside this network view. Agent discovery is a separate preview capability with platform prerequisites. This is network visibility and control, not endpoint detection.
      > Source: [Microsoft Entra product family](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
      > Source: [Global Secure Access Shadow AI discovery](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
      > Source: [Generative AI Insights (preview)](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)

    - Microsoft Entra Private Access {#private-access}
      > Message: Microsoft Entra Private Access connects users to private applications with identity-based policy and more granular reach than broad network access.
      > Fact: Zero Trust network access (ZTNA) brings private corporate resources into an identity-aware access model.
      > Fact: Per-application access and Conditional Access tailor connectivity to the user and resource.
      > Fact: Global Secure Access traffic routing connects remote users to supported private environments.
      > Fact: Application reachability, client requirements and application authorization shape the design.
      > Microsoft Entra Private Access is the private-resource component of Global Secure Access. It provides Zero Trust network access (ZTNA), using identity-based policy to connect users to private applications across hybrid and multicloud environments. Per-application access allows a more focused connection than granting broad reach to an internal network.
      >
      > For example, a remote user may need one internal business application while other private resources remain outside their access scope. Deployment still depends on the application's reachability and client requirements, and application permissions govern actions after connection. Azure Private Link solves a different problem: providing private endpoints for supported services rather than managing user-to-application access.
      > Source: [Microsoft Entra product family](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
      > Source: [Global Secure Access and private application access](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)

- Data protection {#data-protection}
  > Message: Data protection keeps valuable information usable by the right people while reducing exposure, leakage and unnecessary retention.
  > Fact: Discovery, classification and sensitivity labels identify what matters and how it should be handled.
  > Fact: Least-privilege content access and data loss prevention (DLP) limit who can reach information and where it can move.
  > Fact: Data posture and insider-risk analysis prioritize exposure and potentially harmful use.
  > Fact: Retention, cleanup and encryption reduce accumulated exposure while preserving required information and controlled access.
  > Data protection begins with understanding information: where it is, why it is sensitive and who owns its handling rules. Classification and sensitivity labels make those decisions recognizable. Content permissions control who can reach information, while data loss prevention (DLP) evaluates actions such as sharing or copying it to an inappropriate destination.
  >
  > Data posture combines sensitivity, access and use to prioritize risk; insider-risk analysis examines potentially harmful use of legitimate access with privacy safeguards. Retention and cleanup reduce unnecessary information, while encryption protects confidentiality under controlled keys and authorization. These layers also support AI readiness because assistants can make existing access and stale information more consequential.
  > Source: [Microsoft Purview overview](https://learn.microsoft.com/en-us/purview/purview)

  - Discover & classify {#classification}
    > Message: Discovery and classification turn unknown information into understandable handling decisions.
    > Fact: Data discovery locates sensitive information so protection reaches the places where it actually resides.
    > Fact: Sensitive information types and classifiers recognize content using patterns, evidence or examples.
    > Fact: Sensitivity labels give business sensitivity a consistent, recognizable meaning.
    > Fact: Classification informs DLP and protection rules, with owners validating the business impact and detection quality.
    > Discovery identifies the information landscape; classification interprets its sensitivity and business consequences. A useful scheme connects categories such as confidential financial information to understandable handling rules. Sensitive information types can identify patterns with supporting evidence, while trainable classifiers recognize categories through examples.
    >
    > Sensitivity labels express these decisions in a form users and supported controls can recognize. For example, a confidential financial forecast may need restricted recipients as well as a visible label. Data loss prevention (DLP) can use supported classification conditions when evaluating sharing actions. Owners define the meaning and validate detections so automation protects the intended information rather than merely attaching names.
    > Source: [Information protection and classification](https://learn.microsoft.com/en-us/purview/information-protection)

    - Sensitivity labels {#sensitivity-labels}
      > Message: Sensitivity labels turn a shared understanding of confidentiality into visible handling guidance and supported protection.
      > Fact: Business-defined labels make sensitivity recognizable to users and policy engines.
      > Fact: User-applied, default and automatic labeling support different ways to classify information.
      > Fact: Configured encryption and markings can protect supported documents and email as content moves.
      > Fact: Label scope distinguishes item protection from settings applied to sites, groups and other containers.
      > Sensitivity labels from Microsoft Purview Information Protection express an organization's classification scheme. A label can identify information as confidential and, when configured, apply markings or encryption to supported content. This helps preserve an understandable handling decision when a document leaves its original storage location.
      >
      > For example, a confidential project document may be labeled and encrypted for selected recipients. Labels can be applied by users or through supported default and automatic mechanisms. Item labels and container labels have different effects: settings for a site or group do not mean every contained document receives the same item protection. Label definitions, publication and sharing expectations need to align with the intended collaboration.
      > Source: [What sensitivity labels do and where they apply](https://learn.microsoft.com/en-us/purview/sensitivity-labels)

      - Microsoft Purview Information Protection {#information-protection}
        > Message: Microsoft Purview Information Protection connects data recognition to consistent labeling and protection as information is used and shared.
        > Fact: Sensitive information types and trainable classifiers help recognize the data that needs protection.
        > Fact: Sensitivity labels express business handling rules across supported applications and services.
        > Fact: Label-based encryption and markings keep configured protection associated with supported content.
        > Fact: Shared classification helps DLP evaluate handling actions while permission governance controls access at the source.
        > Microsoft Purview Information Protection provides capabilities to discover, classify and protect sensitive information. Sensitive information types detect recognizable patterns with corroborating evidence, while trainable classifiers identify categories from examples. Sensitivity labels translate those findings and business decisions into a consistent handling scheme.
        >
        > For example, a confidential proposal can carry a label and configured encryption when shared through supported applications. The label is one layer: data loss prevention (DLP) evaluates particular handling actions, and content-permission governance addresses who can reach the source. These complementary scopes also matter when an AI assistant consumes the content rather than a person opening it directly.
        > Source: [Purview Information Protection](https://learn.microsoft.com/en-us/purview/information-protection)

  - Prevent data leakage {#data-leakage}
    > Message: Data leakage prevention keeps legitimate work from becoming an inappropriate disclosure of sensitive information.
    > Fact: Data loss prevention (DLP) evaluates the content, action and destination rather than sensitivity alone.
    > Fact: Warnings, justified exceptions and blocking provide proportionate responses to risky handling.
    > Fact: Microsoft Purview DLP implements policies across supported services, devices and data flows.
    > Fact: Coverage analysis follows information into sharing, copying and AI interactions so protection matches real usage.
    > Data loss prevention (DLP) asks whether a particular use or movement of information is appropriate. Someone may be entitled to read a document but not send it to an external personal account. Content recognition, the action and the destination together provide the context for that decision.
    >
    > For example, a policy can warn a user before sharing sensitive records and, for higher-risk actions, restrict the operation where supported. Microsoft Purview DLP provides these controls across supported locations, with available actions varying by location and scenario. AI prompts, responses and connectors introduce additional flows to assess. Clear exception ownership and tuned detections help protect information without unnecessarily interrupting legitimate work.
    > Source: [DLP policies, locations, and enforcement](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)

    - Microsoft Purview DLP {#dlp}
      > Message: Microsoft Purview DLP turns sensitive-content recognition into practical controls over risky sharing and movement.
      > Fact: Policy conditions combine sensitive information, labels and activity context to recognize risky handling.
      > Fact: Configured actions can audit, show policy tips or restrict supported activities.
      > Fact: Policies cover supported Microsoft 365, endpoint and other locations, with actions tailored to each channel.
      > Fact: Simulation, alert investigation and exception tuning improve protection before and after enforcement.
      > Microsoft Purview Data Loss Prevention (DLP) implements policies that recognize sensitive information and evaluate how it is being handled. A rule can combine classification and context, then take a supported action such as presenting a policy tip or restricting sharing. For example, an external recipient can make an otherwise routine document-sharing action inappropriate.
      >
      > Policies operate across supported Microsoft 365 services, devices and other locations, but the available conditions and responses differ by channel. AI coverage likewise depends on the application and activity. Simulation and investigation help owners tune detections and exceptions before expanding enforcement. This makes DLP a managed data-handling control rather than simply a list of sensitive keywords.
      > Source: [Purview Data Loss Prevention](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)

  - Reduce oversharing {#access}
    > Message: Reducing oversharing limits unnecessary access at the source, including information an AI assistant can make easier to find.
    > Fact: Permission reviews identify broad groups, sharing links and stale grants that exceed the business need.
    > Fact: Content owners validate who should retain access and repair permissions on sensitive material.
    > Fact: SharePoint Advanced Management supplies content-governance insights and supported access controls.
    > Fact: Entra ID Governance reviews group and application entitlements alongside content-level sharing decisions.
    > Oversharing occurs when a legitimate user or application can reach information beyond its task. It can result from broad group membership, long-lived sharing links or access left over from an earlier project. For example, a company-wide group on a sensitive team site exposes information even if nobody has deliberately sent a document outside the organization.
    >
    > AI assistants can make such existing access more discoverable, increasing the importance of correcting permissions at the source. SharePoint Advanced Management supports content-level governance, while Entra ID Governance addresses entitlement decisions such as group membership. Content owners need to connect these views so both the grants and the material they expose receive review.
    > Source: [SharePoint Advanced Management and content access governance](https://learn.microsoft.com/en-us/sharepoint/advanced-management)

    - SharePoint Advanced Management {#sam}
      > Message: SharePoint Advanced Management helps administrators find risky content exposure and put ownership and access controls around it.
      > Fact: Data access governance reports highlight broad permissions and sharing patterns for review.
      > Fact: Site ownership and inactivity policies help reduce ownerless or unnecessary content.
      > Fact: Restricted access control limits site access to specified groups in addition to existing permissions.
      > Fact: Restricted content discovery limits surfacing in supported AI experiences, serving a different purpose from changing access.
      > SharePoint Advanced Management (SAM) provides governance controls for SharePoint and OneDrive. Data access governance reports help administrators identify potentially overshared content, while ownership and inactivity policies connect sites to responsible people and lifecycle decisions. These capabilities help prioritize cleanup before content sprawl undermines governance and answer quality.
      >
      > Access and discovery controls solve different problems. Restricted access control adds a group-based boundary to site access; users still need underlying permissions. Restricted content discovery limits surfacing in supported Copilot and agent experiences. For example, limiting discovery of a high-risk site can reduce immediate exposure through those experiences while owners review its actual permissions and content lifecycle.
      > Source: [SharePoint Advanced Management](https://learn.microsoft.com/en-us/sharepoint/advanced-management)

  - Data posture {#data-posture}
    > Message: Data posture helps teams fix the exposures that matter most by connecting sensitivity, access and actual use.
    > Fact: Sensitive-data discovery establishes which information carries the greatest business consequences.
    > Fact: Access and activity context reveal where important information is exposed or handled in risky ways.
    > Fact: Data Security Posture Management (DSPM) brings supported insights together to prioritize protection work.
    > Fact: Data owners, identity teams and cloud owners coordinate remediation across the layers creating the exposure.
    > Data posture assesses more than whether sensitive information exists. It asks where that information resides, who can reach it, how it is used and which protections apply. For example, an obsolete project site containing confidential plans and a broad access group deserves a different priority from an equally sensitive but tightly controlled repository.
    >
    > Data Security Posture Management (DSPM) supplies a data-centered view, while cloud security posture management (CSPM) adds resource-configuration and infrastructure context. These perspectives can guide shared priorities without having identical coverage. The resulting fix may combine content cleanup, narrower entitlements and resource changes, with accountable owners confirming how the exposure changed.
    > Source: [Data Security Posture Management and risk insights](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)

    - Microsoft DSPM (preview) {#dspm}
      > Message: Microsoft DSPM brings data-risk insights and protection workflows together so teams can focus on the most important exposure.
      > Fact: A unified data view connects sensitive information with access, activity and protection context.
      > Fact: Insights from labeling, DLP and Insider Risk Management help prioritize data-security work.
      > Fact: Security objectives guide supported workflows for oversharing, risky destinations and AI-related exposure.
      > Fact: Posture metrics help owners follow risk reduction across connected sources and protection policies.
      > Microsoft Data Security Posture Management (DSPM) combines supported data-security insights in the Purview experience. It centers the analysis on information rather than infrastructure: where sensitive data resides, who can access it, how it is used and how it is protected. Insights from information protection, data loss prevention (DLP) and Insider Risk Management help teams choose where to act.
      >
      > Security objectives organize supported workflows, such as reducing sensitive-data oversharing or exposure in AI interactions. For example, a team can prioritize a broadly shared sensitive repository and follow the relevant protection work and metrics. The unified experience is described as preview in the Purview overview and is distinct from classic DSPM experiences. Connected sources and configured collection and policies determine the scope of its insights.
      > Source: [Microsoft Purview solution areas and DSPM status](https://learn.microsoft.com/en-us/purview/purview)
      > Source: [Data Security Posture Management](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)

  - Insider risk {#insider-risk}
    > Message: Insider-risk management reduces harm from legitimate access while protecting people through proportionate, evidence-based review.
    > Fact: Insider risk includes accidental disclosure as well as deliberate misuse of authorized access.
    > Fact: Activity patterns and business context help distinguish risky behavior from ordinary work.
    > Fact: Purview Insider Risk Management supports signal correlation, triage and case investigation.
    > Fact: Privacy safeguards, restricted case access and human oversight keep the response fair and defensible.
    > Insider risk concerns harm that can arise through legitimate access, including accidental data disclosure and intentional misuse. For example, a large document download may be normal preparation for a project or part of inappropriate data removal. Its meaning depends on the information involved, surrounding activity and business context.
    >
    > Microsoft Purview Insider Risk Management supports correlation and case review, while audit and investigation provide evidence and controlled investigative access. A sound program defines who may review case material, how findings are evaluated and when escalation is justified. Privacy, proportionality and human review are central because unusual behavior alone does not establish a person's intent.
    > Source: [Insider risk signals, policies, and privacy](https://learn.microsoft.com/en-us/purview/insider-risk-management)

    - Microsoft Purview Insider Risk Management {#insider-risk-management}
      > Message: Microsoft Purview Insider Risk Management turns related activity signals into reviewable cases for potentially harmful insider behavior.
      > Fact: Configured policies correlate supported signals for risks such as data leaks and intellectual-property theft.
      > Fact: Alerts and case workflows help analysts triage activity and investigate its context.
      > Fact: Pseudonymization by default, role-based access and audit logs protect investigative privacy.
      > Fact: Case review and proportionate escalation complement DLP controls on individual handling events.
      > Microsoft Purview Insider Risk Management helps identify and investigate potential malicious or inadvertent insider activity. Configured policies select relevant events and risk indicators, and the workflow moves from alerts through contextual review to cases where appropriate. This gives investigators a sequence of activity to assess rather than relying on a single isolated event.
      >
      > Users are pseudonymized by default, and role-based access controls and audit logs help protect case privacy. For example, reviewers can investigate a pattern of unusual sensitive-file activity before deciding whether escalation is justified. Data loss prevention (DLP) complements this analysis by controlling particular handling actions. Human review remains essential when interpreting intent and consequences.
      > Source: [Microsoft Purview solution areas](https://learn.microsoft.com/en-us/purview/purview)
      > Source: [Insider risk policies, workflow and privacy](https://learn.microsoft.com/en-us/purview/insider-risk-management)

  - Retention & cleanup {#legacy-data}
    > Message: Retention and cleanup keep required information available without letting obsolete data accumulate risk, cost and confusion.
    > Fact: Retention schedules connect preservation periods to business, legal and regulatory needs.
    > Fact: Cleanup removes information whose purpose has ended, reducing exposure and misleading search results.
    > Fact: Purview Data Lifecycle Management applies supported retention and deletion policies.
    > Fact: Preservation requirements and recovery backups serve different purposes and must be coordinated with disposal.
    > Retention defines what must be kept and for how long; cleanup addresses what no longer has a justified purpose. Keeping everything indefinitely increases exposure and makes relevant, current information harder to find. For example, obsolete project drafts may confuse future work or AI-generated answers even when the authoritative record is already preserved elsewhere.
    >
    > Microsoft Purview Data Lifecycle Management supports retention and deletion policies for supported information. Content owners and legal stakeholders establish the rules, including preservation requirements that affect disposal. Backups address recovery after loss or disruption, whereas retention addresses preservation and eventual disposal. The two need coordination so cleanup respects both required evidence and recovery objectives.
    > Source: [Data Lifecycle Management and retention](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)

    - Microsoft Purview Data Lifecycle Management {#data-lifecycle}
      > Message: Microsoft Purview Data Lifecycle Management turns retention decisions into consistent preservation and disposal across supported Microsoft 365 content.
      > Fact: Retention policies apply common keep, delete or keep-then-delete rules across supported workloads.
      > Fact: Retention labels support item-level treatment when particular documents or messages need different handling.
      > Fact: Mailbox archiving and inactive mailboxes address storage and preservation needs over time.
      > Fact: Ownership, preservation requirements and Records Management define how high-value or regulated information is handled.
      > Microsoft Purview Data Lifecycle Management provides tools to keep required content and delete content that is no longer needed. Retention policies can apply common rules across supported Microsoft 365 workloads, while retention labels allow individual items to receive different treatment. For example, a common retention rule can apply to routine correspondence while particular legal documents need a different retention period.
      >
      > Mailbox archiving and inactive mailboxes support additional lifecycle needs. Business owners establish the purpose and duration, with eDiscovery preservation requirements considered before disposal. High-value records may need the additional controls of Purview Records Management. These are preservation and disposition decisions, distinct from restoring a service from backup.
      > Source: [Microsoft Purview compliance solutions](https://learn.microsoft.com/en-us/purview/purview)
      > Source: [Retention policies, labels and lifecycle capabilities](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)

  - Encryption & keys {#encryption}
    > Message: Encryption protects confidentiality, while controlled and recoverable key access keeps that protection useful to the business.
    > Fact: Encryption at rest and in transit protects stored information and communication paths.
    > Fact: Key ownership and least privilege determine who can use or administer decryption capabilities.
    > Fact: Azure Key Vault manages keys, secrets and certificates needed by applications.
    > Fact: Rotation, recovery and portability planning protect both confidentiality and continued access to essential data.
    > Encryption makes information readable only through the appropriate decryption capability. At-rest protection addresses stored information, while in-transit protection addresses communication paths. The practical boundary also depends on the endpoints and on who is authorized to obtain plaintext or use the relevant keys.
    >
    > Azure Key Vault supports key, secret and certificate management, with access governed separately from the application's business permissions. For example, a restored database remains unusable if the required decryption capability cannot be recovered. Key ownership therefore includes rotation, recovery and compromise response, and portability planning must preserve a controlled way to use information after it moves.
    > Source: [Key Vault secrets, keys, and certificates](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)

    - Azure Key Vault {#key-vault}
      > Message: Azure Key Vault centralizes application secrets, keys and certificates so access and lifecycle can be controlled instead of scattered through code.
      > Fact: Secret management keeps passwords, tokens and connection strings out of application source and configuration copies.
      > Fact: Key and certificate management gives applications a controlled place to obtain or use cryptographic material.
      > Fact: Entra authentication and vault authorization restrict which callers can retrieve or use each capability.
      > Fact: Access logging, rotation and recovery planning make credential use maintainable and resilient.
      > Azure Key Vault provides managed storage and access for secrets, keys and certificates. Applications can refer to controlled vault items instead of embedding sensitive values in code. Microsoft Entra ID authenticates the caller, while vault authorization determines which operations it may perform; managed identities can reduce the credentials needed to reach the vault itself.
      >
      > For example, an application that still needs a database password can retrieve it from a controlled vault, while ownership processes coordinate rotation with the application's use of that password. Access logging supports review. Soft-delete enables recovery of deleted objects, while purge protection prevents early permanent removal during the retention period. Recovering a vault also requires attention to role assignments and integrations that are not restored with it. A secret discovered in source control needs revocation or replacement: moving the same exposed value into a vault does not undo its disclosure.
      > Source: [End-to-end Azure security](https://learn.microsoft.com/en-us/azure/security/fundamentals/end-to-end)
      > Source: [Key Vault secrets, keys and certificates](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)
      > Source: [Soft-delete and purge protection](https://learn.microsoft.com/en-us/azure/key-vault/general/soft-delete-overview)

- Threat protection {#threat-protection}
  > Message: Threat protection limits business damage by stopping attacks early and connecting evidence when attackers cross systems.
  > Fact: Endpoint, email, and identity protection: detect the entry points and movement of an attack.
  > Fact: SaaS and OT security: extend visibility to cloud applications and operational devices.
  > Fact: Vulnerability and exposure management: remove weaknesses and unmanaged access paths before exploitation.
  > Fact: Security operations: connect related evidence and coordinate containment across affected services.
  > An attack rarely stays inside one technology boundary. For example, a phishing message might lead to a stolen account and then suspicious activity on a laptop. Email, identity, and endpoint protection each reveal a different stage; connecting those observations helps responders understand the scope and interrupt the attack.
  >
  > Software as a service (SaaS) applications and operational technology (OT) need attention for different reasons. SaaS holds business data and app permissions, while OT supports physical processes whose safety and availability constrain response. Vulnerability management and external exposure discovery reduce the opportunities an attacker can use. Security operations brings prevention findings and active-threat evidence into an owned investigation and response process, using the signals available from connected systems.
  > Source: [Microsoft Sentinel and Defender XDR](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)

  - Endpoints {#endpoints}
    > Message: Endpoint security keeps devices fit for work and limits the damage when a device is compromised.
    > Fact: Device management: establish secure settings and maintain the applications people use.
    > Fact: Endpoint detection and response (EDR): investigate suspicious device behavior and contain attacks.
    > Fact: Microsoft Intune and Defender for Endpoint: combine management with threat protection.
    > Fact: Conditional Access: use configured device compliance requirements to protect business applications.
    > Laptops, phones, and servers can hold valuable data or provide a foothold into business systems. Device management establishes expected settings and application controls. Endpoint detection and response (EDR) examines activity for evidence of compromise and gives responders a way to investigate and contain affected systems.
    >
    > Microsoft Intune manages supported devices and applications, while Microsoft Defender for Endpoint provides device threat protection. These roles can work together: in a configured Defender, Intune, and Microsoft Entra deployment, device risk can affect compliance, and Conditional Access can require a compliant device for application access. This links a security finding to business access through explicit policies. Device and server coverage and available response actions depend on the platform and deployment.
    > Source: [Endpoint protection and response capabilities](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint)
    > Source: [Intune compliance signals in Conditional Access](https://learn.microsoft.com/en-us/intune/intune-service/protect/conditional-access)
    > Source: [Microsoft Intune overview](https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/what-is-intune)

    - Microsoft Defender for Endpoint {#mde}
      > Message: Microsoft Defender for Endpoint helps responders stop device-based attacks and understand how a compromise unfolded.
      > Fact: Threat prevention: reduce common attack opportunities and malicious execution on supported devices.
      > Fact: Endpoint detection and response (EDR): investigate activity and contain compromised machines.
      > Fact: Defender XDR: connect device evidence with identity, email, and cloud-app incidents.
      > Fact: Security integrations: reuse supported device signals for app discovery and risk-informed access.
      > Device evidence explains what an attacker actually did on a machine: which activity was suspicious and how it relates to other events. Microsoft Defender for Endpoint combines prevention with endpoint detection and response (EDR), giving security teams investigation context and supported response actions to limit an attack.
      >
      > Microsoft Defender XDR, an extended detection and response solution, correlates endpoint signals with other security domains. For example, a malicious message and suspicious activity on its recipient's device can become parts of the same investigation. Supported integrations with Defender for Cloud Apps can also support cloud-app discovery, and device risk can participate in configured access designs. Sensor onboarding and platform capabilities determine visibility. Containing a business-critical machine requires an agreed response owner and consideration of service impact.
      > Source: [Defender XDR product integrations](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
      > Source: [Microsoft Defender for Endpoint overview](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint)
      > Source: [Defender for Endpoint cloud-app discovery integration](https://learn.microsoft.com/en-us/defender-cloud-apps/mde-integration)

    - Microsoft Intune {#intune}
      > Message: Microsoft Intune helps people use business apps safely by managing devices and protecting work data.
      > Fact: Device management (MDM): enroll devices and apply consistent settings and applications.
      > Fact: Application management (MAM): protect work data inside supported apps, including personal-device scenarios.
      > Fact: Compliance policies: evaluate whether devices meet the organization's security requirements.
      > Fact: Microsoft Entra Conditional Access: use compliance signals to govern resource access.
      > Microsoft Intune is a cloud-based endpoint management service. Mobile device management (MDM) manages an enrolled device, including settings and applications. Mobile application management (MAM) focuses on work applications and their data. These approaches can be combined or used separately where supported, allowing different treatment of corporate, personal, and shared devices.
      >
      > For example, a personal phone may need protection for organizational data in a work app without management of all personal content. Compliance policies evaluate device requirements, and Microsoft Entra Conditional Access can use that state to control access. Defender for Endpoint adds threat evidence to this management picture through supported integration; Intune's central role is configuration, application protection, and compliance rather than endpoint incident investigation.
      > Source: [Microsoft Intune overview](https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/what-is-intune)
      > Source: [Intune compliance and Conditional Access](https://learn.microsoft.com/en-us/intune/intune-service/protect/conditional-access)

  - Email & collaboration {#email-collaboration}
    > Message: Email and collaboration security interrupts attacks delivered through the messages and shared content people trust.
    > Fact: Phishing and impersonation defenses: reduce attempts to steal credentials or redirect business actions.
    > Fact: Link and attachment protection: inspect routes from a message to malicious content.
    > Fact: User reporting and investigation: turn suspicious messages into timely response evidence.
    > Fact: Defender for Office 365: protect supported Microsoft 365 channels and connect related attack activity.
    > Attackers use familiar communication channels to persuade people to disclose credentials, open harmful files, or approve fraudulent requests. Email and collaboration security combines controls on messages and shared content with a clear reporting path, so a recipient's suspicion can help protect other users too.
    >
    > Microsoft Defender for Office 365 adds protection and investigation capabilities for supported Microsoft 365 workloads. Strong authentication reduces some consequences of credential theft, while investigation connects the original message with subsequent sign-ins or device activity. For example, a reported phishing message may lead responders to examine whether recipients used the link and whether affected accounts need containment.
    > Source: [Defender for Office 365 protection and investigation](https://learn.microsoft.com/en-us/defender-office-365/mdo-about)

    - Microsoft Defender for Office 365 {#defender-office}
      > Message: Microsoft Defender for Office 365 helps stop message-borne attacks and investigate their impact across Microsoft 365.
      > Fact: Safe Links and Safe Attachments: add defenses against harmful destinations and files.
      > Fact: Anti-phishing protection: address impersonation and attempts to manipulate recipients.
      > Fact: Investigation and response: trace affected messages and users to guide remediation.
      > Fact: Defender XDR: relate email and collaboration evidence to the wider incident.
      > Microsoft Defender for Office 365 extends built-in mailbox security with additional protection for supported email and collaboration scenarios. Safe Links and Safe Attachments address malicious links and files, while anti-phishing capabilities help reduce attacks that exploit sender trust and recipient behavior.
      >
      > Investigation matters after delivery as well as before it. Responders need to understand which users were targeted and whether message activity preceded identity or endpoint compromise. Microsoft Defender XDR connects these perspectives. Plan 1 emphasizes added protection; Plan 2 adds capabilities such as advanced investigation, hunting, automation, and phishing simulations. The selected plan and supported workload determine which of these capabilities can be used.
      > Source: [Defender XDR product integrations](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
      > Source: [Defender for Office 365 protection and plan capabilities](https://learn.microsoft.com/en-us/defender-office-365/mdo-about)

  - Identity attacks {#identity-attacks}
    > Message: Identity threat protection limits how attackers turn stolen access into control of business systems.
    > Fact: Credential and token abuse: recognize attacks that use apparently legitimate access.
    > Fact: Behavioral detection: investigate unusual authentication, privilege changes, and lateral movement.
    > Fact: Defender for Identity: use identity-infrastructure evidence to trace attacker activity.
    > Fact: Entra ID Protection and strong authentication: combine investigation with risk-based access defenses.
    > A stolen password or token can let an attacker act through a legitimate identity. After entry, the attacker may seek stronger privileges or access to additional systems. Identity threat protection looks at authentication and subsequent behavior to distinguish ordinary administration from suspicious use and to scope the affected accounts.
    >
    > Microsoft Defender for Identity supplies supported identity-infrastructure detections and investigation context. Microsoft Entra ID Protection evaluates user and sign-in risk for supported scenarios, helping configured access policies require remediation or restrict access. Strong authentication reduces credential-based entry opportunities. These capabilities cover prevention, access decisions, and post-compromise investigation; useful response connects them through the organization's policies and incident workflow.
    > Source: [Defender for Identity signals and detection](https://learn.microsoft.com/en-us/defender-for-identity/what-is)
    > Source: [Microsoft Entra ID Protection overview](https://learn.microsoft.com/en-us/entra/id-protection/overview-identity-protection)

    - Microsoft Defender for Identity {#defender-identity}
      > Message: Microsoft Defender for Identity helps expose attackers who misuse identities to expand their access.
      > Fact: Behavioral analytics: detect suspicious authentication and identity activity.
      > Fact: Privilege and lateral-movement context: understand routes toward sensitive accounts and systems.
      > Fact: Identity investigation: relate affected users, accounts, and activity to guide containment.
      > Fact: Defender XDR: connect identity evidence with endpoint, email, and other incident signals.
      > Microsoft Defender for Identity analyzes supported identity signals using behavioral analytics, threat intelligence, and attack patterns. This helps identify suspicious credential use and movement through the identity environment, including attempts to obtain more powerful access. Its value lies in explaining the behavior around an identity, not just recording that a sign-in occurred.
      >
      > Investigation context helps responders scope affected identities and relate them to other evidence in Microsoft Defender XDR. Identity posture findings can also highlight weaknesses that enable movement toward privileged accounts. Microsoft Entra ID Protection complements this work with supported identity-risk evaluation and remediation. Sensor deployment, connected sources, and the supported identity environment determine the activities visible to investigators.
      > Source: [Defender XDR product integrations](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
      > Source: [Microsoft Defender for Identity overview](https://learn.microsoft.com/en-us/defender-for-identity/what-is)
      > Source: [Microsoft Entra ID Protection overview](https://learn.microsoft.com/en-us/entra/id-protection/overview-identity-protection)

  - SaaS & OAuth apps {#saas-security}
    > Message: SaaS security protects business data by governing both how people use apps and what connected apps can access.
    > Fact: Cloud-app discovery: identify services in use, including apps outside the approved inventory.
    > Fact: SaaS posture and activity monitoring: reduce risky settings and investigate suspicious data access.
    > Fact: OAuth app governance: review permissions that let one application access another service.
    > Fact: Access lifecycle: remove obsolete entitlements as users, owners, and business needs change.
    > Software as a service (SaaS) moves business activity and data into applications that users can reach from many locations. Security therefore needs an inventory of actual app use, appropriate service settings, and evidence about suspicious activity. Microsoft Defender for Cloud Apps supplies supported discovery, posture, and threat-protection capabilities.
    >
    > OAuth lets an application access another service using granted permissions. For example, an app authorized to read a user's business files creates an access path in addition to the user's interactive session. Reviewing the app's purpose, permissions, and behavior helps limit unnecessary access. Identity governance complements monitoring with entitlement reviews and lifecycle processes, so access remains appropriate when people or business requirements change.
    > Source: [Cloud Apps discovery, app risk, and SaaS protection](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)

    - Microsoft Defender for Cloud Apps {#mdca}
      > Message: Microsoft Defender for Cloud Apps helps teams control SaaS risk by connecting app discovery, configuration, permissions, and activity.
      > Fact: Cloud discovery: identify app usage and assess services against risk indicators.
      > Fact: SaaS security posture management (SSPM): improve security settings in supported connected apps.
      > Fact: App governance: examine OAuth-enabled applications with access to business data.
      > Fact: Defender XDR: relate suspicious SaaS activity to the broader attack investigation.
      > Microsoft Defender for Cloud Apps addresses software as a service (SaaS) use and the data held in those services. Cloud discovery helps identify applications in use and assess their risk. SaaS security posture management (SSPM) surfaces configuration recommendations for supported connected apps, translating different app settings into security improvements teams can act on.
      >
      > App governance examines OAuth-enabled applications whose permissions allow access to another service's data. Threat signals can be related to other evidence in Microsoft Defender XDR to investigate compromised users or apps. These capabilities also help discover AI-service use where supported, but service discovery is different from inspecting every prompt. Defender for Cloud Apps focuses on SaaS; Microsoft Defender for Cloud primarily addresses cloud infrastructure and workloads.
      > Source: [Defender for Cloud Apps overview](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)

  - Vulnerability management {#vulnerability-management}
    > Message: Vulnerability management reduces attack opportunities by turning weakness findings into prioritized, verified fixes.
    > Fact: Asset and software inventory: establish which systems and components need assessment.
    > Fact: Risk-based prioritization: combine weakness severity with exposure, active threats, and business impact.
    > Fact: Remediation ownership: route patching, configuration, or application changes to the teams able to act.
    > Fact: Verification: reassess the weakness and service health after the change.
    > A vulnerability finding identifies a weakness, but its business importance depends on where it exists and how an attacker could reach it. An exposed system supporting a critical service may warrant attention ahead of an isolated, low-impact asset. Inventory and risk context let teams select work that meaningfully reduces attack opportunities.
    >
    > Microsoft Defender Vulnerability Management supplies supported asset and weakness assessments; Defender for Cloud adds cloud-workload and posture context. Azure Update Manager can implement supported update deployments, while other findings require application or configuration changes. Source-code discovery examines another evidence source and can reveal defects beyond known component vulnerabilities. Each finding needs an owner, a remediation decision, and reassessment of both security and service operation.
    > Source: [Vulnerability assessment and remediation workflows](https://learn.microsoft.com/en-us/defender-vulnerability-management/defender-vulnerability-management)
    > Source: [Microsoft Defender for Cloud capabilities and plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    > Source: [Codename MDASH pipeline and preview requirements](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)

    - Microsoft Defender Vulnerability Management {#defender-vulnerability-management}
      > Message: Microsoft Defender Vulnerability Management helps security and IT teams focus remediation on the weaknesses that create the greatest risk.
      > Fact: Asset visibility: discover software and configuration weaknesses across supported systems.
      > Fact: Continuous assessment: track weaknesses as software and device conditions change.
      > Fact: Threat-informed prioritization: combine vulnerability evidence with threats and business context.
      > Fact: Remediation workflow: route recommendations to owners and track progress toward risk reduction.
      > Microsoft Defender Vulnerability Management relates weaknesses to affected assets rather than presenting vulnerabilities without operational context. Software inventory and configuration assessment help teams understand the scope of a finding, while continuing assessment shows how that scope changes as devices and software change.
      >
      > Prioritization uses threat and business context to focus effort on consequential weaknesses. A team may need to update an application, harden a setting, or deploy an operating-system update. Azure Update Manager can support applicable server-update work; other fixes follow the responsible team's process. Capabilities and assessment coverage depend on the offering and deployed estate, so the inventory and remediation workflow need to reflect the systems actually covered.
      > Source: [Defender Vulnerability Management](https://learn.microsoft.com/en-us/defender-vulnerability-management/defender-vulnerability-management)

    - Azure Update Manager {#update-manager}
      > Message: Azure Update Manager helps teams reduce server exposure through coordinated assessment and deployment of updates.
      > Fact: Update assessment: see missing updates across supported Windows and Linux servers.
      > Fact: Hybrid management: include Azure machines and servers connected through Azure Arc.
      > Fact: Maintenance windows: schedule update deployment around service availability requirements.
      > Fact: Outcome tracking: inspect installation results and validate security and application health.
      > Azure Update Manager centralizes update assessment and deployment for supported server operating systems in Azure and on Azure Arc-connected machines. Update-compliance views help teams identify missing updates and organize deployment, including estates that span on-premises and other cloud environments.
      >
      > Maintenance windows coordinate installation with service dependencies, restart requirements, and operational ownership. For example, a multi-server service may need a staged change so capacity remains available during patching. Installation results guide follow-up; application checks and reassessment establish whether the intended service and security outcomes were achieved. Updates address applicable software weaknesses, while access-control or application-design problems require other remediation.
      > Source: [Azure Update Manager](https://learn.microsoft.com/en-us/azure/update-manager/overview)

  - Internet-facing exposure {#external-exposure}
    > Message: External exposure management uncovers internet-facing assets that may otherwise escape security ownership and remediation.
    > Fact: Outside-in discovery: identify domains, hosts, and services visible from the internet.
    > Fact: Ownership validation: connect discovered assets to the teams and suppliers responsible for them.
    > Fact: Exposure prioritization: focus on reachable weaknesses and consequential business services.
    > Fact: Defender EASM: maintain an external view alongside internal asset inventories.
    > An internal inventory can miss an old campaign website, a supplier-hosted service, or infrastructure inherited through an acquisition. Outside-in discovery examines what is visible on the internet, revealing assets beyond the organization's assumed boundary. The first benefit is often finding who owns an exposed service and whether it is still needed.
    >
    > Microsoft Defender External Attack Surface Management (EASM) provides an external discovery and inventory approach. Discovered relationships need validation before they become trusted ownership records. Teams can then prioritize weaknesses using exposure and business impact, route remediation, and remove obsolete services. For example, an unmaintained public site may need retirement rather than another cycle of patching.
    > Source: [External attack surface discovery and inventory](https://learn.microsoft.com/en-us/azure/external-attack-surface-management/overview)

    - Microsoft Defender EASM {#easm}
      > Message: Microsoft Defender EASM gives teams an outside-in view of their internet footprint, including assets they did not know to manage.
      > Fact: Discovery seeds: start from known organizational assets and follow observed infrastructure connections.
      > Fact: Dynamic inventory: organize discovered domains, hosts, and related internet assets.
      > Fact: Attack-surface insights: highlight exposed weaknesses and security-hygiene concerns.
      > Fact: Asset validation: confirm ownership and route important findings to remediation teams.
      > Microsoft Defender External Attack Surface Management (EASM) starts from known assets, called discovery seeds, and follows observed connections to discover additional infrastructure. This can reveal externally visible services missing from internal inventories and help teams understand how their internet footprint changes.
      >
      > The inventory and dashboards organize external observations into areas that need investigation. A discovered relationship is an ownership hypothesis to validate, particularly for supplier or shared infrastructure. Once confirmed, an asset can be assigned to its owner and included in vulnerability remediation or retirement decisions. EASM supplies external visibility; detailed application testing examines behavior and weaknesses that this inventory view does not establish.
      > Source: [Defender EASM overview](https://learn.microsoft.com/en-us/azure/external-attack-surface-management/overview)

  - OT & IoT {#ot-iot}
    > Message: OT and IoT security protects connected operations without losing sight of physical safety and service continuity.
    > Fact: Operational visibility: identify connected devices and the communications that support physical processes.
    > Fact: Risk reduction: constrain unnecessary access and plan changes around equipment and maintenance needs.
    > Fact: Threat monitoring: investigate unusual behavior in the context of normal operations.
    > Fact: Defender for IoT and response runbooks: connect security evidence with operationally safe decisions.
    > Operational technology (OT) controls or monitors physical processes, while Internet of Things (IoT) devices add network-connected sensing and functions. A production controller, building system, or connected appliance may have different lifetimes and management options from an office workstation. Knowing what communicates with it is a foundation for protection.
    >
    > Security decisions must account for safety, uptime, and maintenance constraints. For example, immediately isolating a controller could interrupt the process it operates, so containment needs an agreed operational procedure. Microsoft Defender for IoT supplies supported discovery and monitoring. Business-continuity plans and incident runbooks connect security investigation with the people authorized to change or stop an operational process.
    > Source: [Defender for IoT capabilities and deployment options](https://learn.microsoft.com/en-us/azure/defender-for-iot/)
    > Source: [Defender for IoT operational monitoring](https://learn.microsoft.com/en-us/azure/defender-for-iot/organizations/overview)

    - Microsoft Defender for IoT {#defender-iot}
      > Message: Microsoft Defender for IoT helps reveal unmanaged operational devices and suspicious communications that endpoint agents may not see.
      > Fact: Agentless network monitoring: observe supported OT and IoT environments without installing an agent on each device.
      > Fact: Device and communication discovery: understand equipment identities and operational connections.
      > Fact: Risk and threat insights: identify weaknesses and unusual behavior using supported protocols and signals.
      > Fact: Operational response context: bring findings to security teams alongside safety and uptime requirements.
      > Microsoft Defender for IoT provides specialized visibility for operational technology (OT) and Internet of Things (IoT) environments. Network monitoring can reveal devices and machine-to-machine communications where conventional endpoint agents are unsuitable. The product's device and protocol knowledge helps turn observed traffic into information about the operational estate.
      >
      > For OT deployments, network sensors need visibility of relevant traffic; deployment model and protocol support determine the observations available. Findings can be brought into security operations through supported integrations, together with the operational context needed to interpret them. Response procedures must reflect the site's safety requirements, maintenance windows, and authority to interrupt equipment rather than applying a workstation containment process unchanged.
      > Source: [Defender for IoT](https://learn.microsoft.com/en-us/azure/defender-for-iot/)
      > Source: [Defender for IoT operational monitoring](https://learn.microsoft.com/en-us/azure/defender-for-iot/organizations/overview)

- Cloud & app security {#cloud-app-security}
  > Message: Cloud and application security reduces risk from the code a team builds to the services it runs.
  > Fact: DevSecOps: find code, dependency, and secret weaknesses before they reach production.
  > Fact: Cloud posture (CSPM): identify insecure deployments and prioritize consequential exposure.
  > Fact: Workload protection (CWPP): detect attacks against running servers, containers, and data services.
  > Fact: Network and API protection: control reachable paths and protect application entry points.
  > Cloud applications change through code releases, infrastructure changes, and everyday use. Security needs to follow that lifecycle. Development security operations (DevSecOps) addresses weaknesses in delivery, while cloud security posture management (CSPM) assesses deployed configurations and their exposure. Fixing an issue in its source definition can prevent it from reappearing on the next deployment.
  >
  > Cloud workload protection platform (CWPP) capabilities detect threats against running resources. Network controls constrain connectivity, while API protection combines gateway policies, application authorization, and investigation of suspicious use. Microsoft Defender for Cloud brings development, posture, and workload perspectives together; the resource type, provider, and deployment determine applicable protections. These layers address different ways an application can be attacked.
  > Source: [Defender for Cloud overview](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

  - Cloud posture (CSPM) {#cloud-posture}
    > Message: CSPM reduces cloud-breach risk by finding security weaknesses and prioritizing the fixes that matter most.
    > Fact: Continuous assessment: identify insecure configurations as cloud environments change.
    > Fact: Risk-based prioritization: focus remediation on threats to critical services and data.
    > Fact: Configuration guardrails: use Azure Policy to assess or enforce resource settings.
    > Fact: Microsoft solution: Defender for Cloud provides CSPM across Azure, AWS, and Google Cloud.
    > Cloud resources, permissions, and network access change constantly. A service that was securely deployed can become exposed through later changes. Cloud security posture management (CSPM) continuously assesses the environment for weaknesses, helping organizations reduce exposure before an attacker exploits it.
    >
    > Assessments produce recommendations: findings about particular weaknesses, with suggested corrective actions. Prioritization helps teams decide where to spend limited remediation effort. For example, an internet-facing vulnerable application whose identity can read a customer database presents a possible route to valuable data. This connected sequence is an attack path. An individual recommendation describes a weakness; attack-path analysis connects weaknesses and access relationships to show how they could lead to a consequential compromise—and where a fix could interrupt that route.
    >
    > Azure Policy complements assessment with configuration guardrails. An audit policy can identify resources that depart from an agreed baseline; a deny policy can block resource changes that violate it. Other effects can modify settings or deploy required configuration. The appropriate effect depends on the resource and the organization’s rollout requirements.
    >
    > Microsoft Defender for Cloud implements these capabilities across supported Azure, AWS, and Google Cloud resources. Foundational CSPM provides security assessments and recommendations. The paid Defender CSPM plan adds capabilities such as attack-path analysis and risk prioritization.
    > Source: [Foundational CSPM, Defender CSPM, and workload protection](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    > Source: [Azure Policy evaluation and effects](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
    > Source: [Foundational CSPM and Defender CSPM capabilities](https://learn.microsoft.com/en-us/azure/defender-for-cloud/concept-cloud-security-posture-management)

    - Microsoft Defender for Cloud {#mdc}
      > Message: Microsoft Defender for Cloud helps teams reduce exposure and detect attacks across the cloud application lifecycle.
      > Fact: Cloud posture (CSPM): prioritize insecure configurations, vulnerabilities, and possible attack paths.
      > Fact: DevOps security: identify weaknesses in code and infrastructure definitions before deployment.
      > Fact: Workload protection (CWPP): detect threats targeting running servers, containers, storage, and databases.
      > Fact: Multicloud coverage: support security operations across Azure, AWS, Google Cloud, and hybrid environments.
      > Cloud application security involves developers, platform teams, and security operations. Each sees a different part of the problem: weaknesses in code, insecure deployed resources, or suspicious activity. Microsoft Defender for Cloud brings these perspectives together, combining development security, cloud security posture management (CSPM), and cloud workload protection platform (CWPP) capabilities. This combination is called a cloud-native application protection platform (CNAPP).
      >
      > For example, a vulnerable application exposed to the internet needs both preventive work and monitoring for attacks. Development-security findings help engineers address weaknesses in the application or its deployment definitions. Posture assessment helps platform teams identify exposure and prioritize improvements. Runtime protections help security teams detect suspicious activity against the deployed service.
      >
      > This explains why Defender for Cloud is broader than CSPM alone. CSPM identifies conditions that make compromise more likely; workload protection detects threats against running resources. Resource-specific offerings include Defender for Servers, Containers, Storage, and Databases. Cloud security alerts can also contribute to investigations in Microsoft Defender XDR.
      >
      > Multicloud coverage is useful when an organization needs a common security approach across providers. The available protections depend on the cloud, resource type, and selected capabilities. Foundational CSPM provides free assessment capabilities; the paid Defender CSPM plan adds advanced posture capabilities, while workload protection uses separately selected plans. These distinctions guide deployment and purchasing decisions.
      > Source: [Defender for Cloud capabilities and plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
      > Source: [Defender for Cloud DevOps security](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-devops-introduction)
      > Source: [Foundational CSPM and Defender CSPM capabilities](https://learn.microsoft.com/en-us/azure/defender-for-cloud/concept-cloud-security-posture-management)

  - Workload protection {#workload-protection}
    > Message: Workload protection detects attacks against running services so teams can act before a compromise spreads.
    > Fact: Cloud workload protection (CWPP): monitor threats to deployed resources alongside posture assessment.
    > Fact: Servers and containers: investigate operating-system and application-runtime activity.
    > Fact: Storage and databases: detect suspicious use of the services holding business data.
    > Fact: Defender for Cloud: select resource-specific protections and route alerts into response.
    > Cloud workload protection platform (CWPP) describes a category of capabilities for protecting running workloads, not a separately named Microsoft product. Posture assessment identifies conditions that make compromise more likely; runtime protection looks for evidence of threats against deployed services. Both are useful for a vulnerable application that is already exposed.
    >
    > The workload determines the evidence needed. Servers and containers expose operating-system and runtime behavior; storage and database services reveal suspicious data access or service use. Microsoft Defender for Cloud offers resource-specific plans for these areas. Cloud provider, resource type, enabled capabilities, and required components determine coverage. Effective operation connects alerts to investigators and service owners who can contain the threat while considering business impact.
    > Source: [Resource-specific Defender for Cloud protection plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

    - Microsoft Defender for Servers {#defender-servers}
      > Message: Microsoft Defender for Servers connects cloud-server context with machine-level protection and investigation.
      > Fact: Hybrid and multicloud servers: protect supported Windows and Linux machines across deployment environments.
      > Fact: Defender for Endpoint integration: add endpoint prevention, detection, investigation, and response.
      > Fact: Vulnerability context: identify server weaknesses and prioritize remediation.
      > Fact: Plan-based protection: match additional capabilities and deployment components to the server estate.
      > A cloud server is also a machine on which an attacker can execute code or misuse credentials. Microsoft Defender for Servers brings server protection into Defender for Cloud, combining the cloud-resource perspective with operating-system evidence through Defender for Endpoint integration.
      >
      > Defender for Servers plans include Defender for Endpoint capabilities for supported server operating systems; integration settings and onboarding establish the required sensor and data flow. Vulnerability evidence helps prioritize preventive work, while endpoint detection and response supports investigation of suspicious activity. Additional protections differ by plan. Azure, hybrid, and multicloud deployments need the appropriate connection and configuration, and server coverage should be planned separately from workstation management.
      > Source: [Defender for Cloud workload plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
      > Source: [Defender for Servers and Endpoint integration](https://learn.microsoft.com/en-us/azure/defender-for-cloud/integration-defender-for-endpoint)

    - Microsoft Defender for Containers {#defender-containers}
      > Message: Microsoft Defender for Containers helps teams secure containerized services from vulnerable images to suspicious runtime activity.
      > Fact: Container inventory and posture: identify supported clusters, workloads, and risky configuration.
      > Fact: Vulnerability assessment: find weaknesses in container images and supported deployed resources.
      > Fact: Runtime threat detection: investigate suspicious activity in Kubernetes clusters, nodes, and workloads.
      > Fact: Development-to-runtime context: route image fixes to engineering and active threats to responders.
      > Containers connect a build artifact to a running service. A vulnerable package in an image can be deployed repeatedly across workloads, while an insecure cluster setting creates a different path to compromise. Microsoft Defender for Containers combines supported posture, vulnerability, and runtime capabilities to address these connected layers.
      >
      > Image findings help engineers update and rebuild the artifact, while Kubernetes-aware runtime detections help security teams investigate what is happening after deployment. For example, fixing a vulnerable image and replacing affected workloads addresses the delivery path, while investigating suspicious runtime activity addresses a possible active incident. Registry, cluster, node, and sensor coverage depend on the environment and selected capabilities.
      > Source: [Defender for Cloud workload plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
      > Source: [Defender for Containers capabilities](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-containers-introduction)

    - Microsoft Defender for Storage {#defender-storage}
      > Message: Microsoft Defender for Storage helps identify suspicious data access and harmful content in supported Azure storage services.
      > Fact: Activity monitoring: detect unusual access patterns and potential misuse of storage accounts.
      > Fact: Sensitive-data threat context: focus investigation on suspicious activity affecting important information.
      > Fact: Malware scanning: inspect supported stored or uploaded objects for malicious content.
      > Fact: Response workflow: connect findings to storage owners and configured containment processes.
      > Storage is both a repository of business information and a place where applications exchange files. Microsoft Defender for Storage analyzes supported storage activity to identify potentially harmful access, including behavior consistent with data theft or misuse. Sensitive-data context helps investigators understand which alerts could have the greatest consequence.
      >
      > Malware scanning addresses another problem: malicious content entering or residing in storage and later reaching users or downstream systems. Its scope and configuration should match the file-handling workflow. Scanning capabilities, transaction coverage, cost, and data-processing requirements affect design. Access controls reduce who can reach the data, while backups support recovery; these complement threat detection rather than being replaced by it.
      > Source: [Defender for Cloud workload plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
      > Source: [Defender for Storage capabilities](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-storage-introduction)

    - Microsoft Defender for Databases {#defender-databases}
      > Message: Microsoft Defender for Databases adds threat visibility around the data services that business applications depend on.
      > Fact: Engine-specific protection: select the offering that matches the database and deployment model.
      > Fact: Threat detection: identify suspicious database activity using supported service signals.
      > Fact: Investigation context: connect findings with the affected database and business service.
      > Fact: Coordinated response: involve database owners while retaining access controls and recovery protection.
      > Microsoft Defender for Databases is a family of protections rather than a single engine-independent control. Different database services have different interfaces and evidence, so the relevant offering and deployment model determine available threat detection and related protections.
      >
      > Alerts become useful when investigators know which application depends on the database and who can approve a safe response. For example, an investigation of suspicious access may require both the security team and the database owner to understand legitimate application activity. Data-access controls and backups continue to serve distinct purposes: limiting access and restoring data. Workload threat monitoring adds evidence for investigation and containment around those controls.
      > Source: [Defender for Cloud workload plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

  - Network protection {#network-protection}
    > Message: Network protection limits where attacks can travel while preserving the paths legitimate services need.
    > Fact: Segmentation and Azure Firewall: restrict unnecessary connections between workloads and the internet.
    > Fact: Private Link: provide private paths to supported services and reduce public exposure.
    > Fact: Web Application Firewall (WAF): inspect web requests for application attacks.
    > Fact: DDoS protection and resilient design: preserve availability when traffic becomes abusive.
    > Network controls reduce attack opportunities by constraining reachability and inspecting selected traffic paths. Segmentation limits movement between systems, Azure Firewall supplies centralized traffic policy, and Private Link creates private endpoints for supported services. These controls answer where traffic may go; authentication and authorization determine what the caller may do.
    >
    > A web application firewall (WAF) inspects HTTP requests, while distributed denial-of-service (DDoS) protection mitigates supported traffic-flooding scenarios. Their roles differ from identity-aware user connectivity and from one another. The security path is also a service dependency: routing, DNS, policy changes, and control availability affect legitimate users. Testing normal traffic and failure behavior helps keep security controls from becoming an avoidable source of disruption.
    > Source: [Azure network security controls and responsibilities](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
    > Source: [Azure DDoS Protection scope and capabilities](https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-overview)

    - Azure Firewall {#azure-firewall}
      > Message: Azure Firewall gives teams a managed policy point for controlling traffic to, from, and between cloud workloads.
      > Fact: Centralized traffic policy: apply network and application rules to traffic routed through the firewall.
      > Fact: Stateful filtering: evaluate connections as conversations rather than isolated packets.
      > Fact: Threat protection: use the selected SKU's intelligence and inspection capabilities.
      > Fact: Operational visibility: use traffic logs to investigate access and tune policy safely.
      > Azure Firewall is a managed network firewall. It can provide a common policy point for traffic entering or leaving a cloud environment and moving between workloads. Routing is essential: policy controls the traffic that actually traverses the firewall, so the intended inspection paths need to match the network design.
      >
      > Stateful filtering tracks connection context, while capabilities differ across Basic, Standard, and Premium. For example, Standard includes threat-intelligence-based filtering and Premium adds signature-based intrusion detection and prevention. Policy ownership and logging help teams explain allowed or denied connections and adjust rules without disrupting applications. Private endpoints and application authorization remain complementary controls on service reachability and permitted actions.
      > Source: [Azure network security](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
      > Source: [Azure Firewall capabilities and SKUs](https://learn.microsoft.com/en-us/azure/firewall/overview)

    - Azure Web Application Firewall {#waf}
      > Message: Azure Web Application Firewall reduces web-attack exposure by inspecting requests before they reach the application.
      > Fact: HTTP request inspection: identify common attack patterns in web traffic.
      > Fact: Managed and custom rules: combine maintained protections with application-specific policy.
      > Fact: Front Door or Application Gateway: place enforcement on the supported request path.
      > Fact: Policy tuning and origin protection: block attacks while keeping legitimate traffic on the inspected route.
      > A web application firewall (WAF) evaluates HTTP requests for patterns associated with attacks. Azure WAF can operate on supported Azure Front Door or Application Gateway deployments. Managed rules provide maintained protections, while custom rules express application-specific conditions. Available rule capabilities depend on the service and tier; Front Door Standard supports custom rules, while Premium provides the full WAF capability set.
      >
      > The WAF needs to be on the path requests use. Restricting direct access to an origin helps prevent traffic from bypassing the inspection point. Rule tuning and false-positive investigation protect legitimate user access as well as security. Secure code and API authorization address application behavior that request-pattern inspection cannot fully decide, such as whether a user may view a particular order.
      > Source: [Azure network security](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
      > Source: [Azure WAF on Front Door](https://learn.microsoft.com/en-us/azure/web-application-firewall/afds/afds-overview)

    - Azure DDoS Protection {#ddos}
      > Message: Azure DDoS Protection helps keep public-facing services reachable when attackers flood their network endpoints.
      > Fact: Network-layer mitigation: address supported layer 3 and layer 4 denial-of-service attacks.
      > Fact: Traffic monitoring and adaptive tuning: recognize abnormal traffic for protected resources.
      > Fact: Attack telemetry: provide metrics and alerts to support incident response.
      > Fact: Layered availability: combine covered public-IP protection with WAF and resilient application design.
      > A distributed denial-of-service (DDoS) attack attempts to exhaust capacity so legitimate users cannot reach a service. Azure DDoS Protection monitors covered public-IP traffic and applies network-layer mitigation when an attack is detected. This addresses an availability risk that can occur even when the application instances themselves are healthy.
      >
      > The service protects at network layers 3 and 4; web application layer protection needs complementary controls such as a WAF. Network Protection and IP Protection offer different deployment and commercial models, so covered resources and support benefits need to match the design. Attack metrics and alerts support response and continuity decisions. Capacity planning, application resilience, and recovery exercises address additional causes of disruption.
      > Source: [Azure network security](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
      > Source: [Azure DDoS Protection scope and capabilities](https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-overview)

    - Azure Private Link {#private-link}
      > Message: Azure Private Link reduces public exposure by bringing access to supported services onto private network endpoints.
      > Fact: Private endpoints: reach a specific supported service resource through an address in your virtual network.
      > Fact: Private service path: carry traffic over the Microsoft backbone rather than a public-internet access path.
      > Fact: DNS and public-access design: make applications use the intended private route and close unnecessary public paths.
      > Fact: Identity and authorization: retain least-privilege permissions for callers using the private connection.
      > Azure Private Link lets a consumer access a supported service through a private endpoint in its virtual network. For example, an application can use a private path to a particular storage account instead of relying on that account's public access path. The endpoint maps to a specific service resource, which helps constrain destination access.
      >
      > The design needs appropriate DNS resolution and routing so application names reach the private endpoint. Public-network access settings are a separate service decision and should match the intended exposure. Authentication, authorization, and control of other outbound paths remain important: private connectivity establishes a network route, while least privilege determines which data and operations the caller can use.
      > Source: [Azure network security](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
      > Source: [Azure Private Link overview](https://learn.microsoft.com/en-us/azure/private-link/private-link-overview)

  - DevSecOps {#devsecops}
    > Message: DevSecOps reduces production risk by making security part of the way teams build, review, and release software.
    > Fact: Code and dependency checks: find defects and vulnerable components while changes are still easy to fix.
    > Fact: Secret protection: detect leaked credentials and prevent supported secrets from entering repositories.
    > Fact: Delivery guardrails: protect repositories and pipelines and make findings part of release decisions.
    > Fact: Code-to-cloud context: connect development weaknesses to deployed services and remediate through safe releases.
    > Development security operations (DevSecOps) integrates security with normal engineering work. Code and dependency scanning inspect application logic and third-party components; secret protection addresses credentials; AI-assisted code discovery can investigate additional defects. Repository and pipeline controls protect the delivery process itself, including who can change and release software.
    >
    > Findings become useful when an owner can assess and fix them in the development workflow. Microsoft Defender for Cloud adds supported DevOps posture and code-to-cloud context, while GitHub security tools provide developer-facing scanning capabilities. For example, identifying the source definition behind an exposed cloud service lets engineers fix the cause rather than repeatedly repairing deployments. Tests, staged rollout, and rollback planning help a security fix reach production without avoidable disruption.
    > Source: [DevOps security in Defender for Cloud](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-devops-introduction)

    - Code & dependency scanning {#code-scanning}
      > Message: Code and dependency scanning helps engineers remove security weaknesses before a release carries them to users.
      > Fact: Code analysis: find insecure patterns and flows in application logic.
      > Fact: Dependency assessment: identify known vulnerabilities in third-party components.
      > Fact: Pull-request feedback: review findings while the change and its owner are still in context.
      > Fact: GitHub Code Security: bring supported scanning and remediation workflows into software delivery.
      > Application code and third-party dependencies create different sources of risk. Code analysis examines logic and data flows for potential defects; dependency assessment relates selected component versions to known weaknesses. Combining them gives engineers a view of both the software they write and the software they reuse.
      >
      > Pull-request and delivery workflows put findings near the decisions that introduce or fix a weakness. For example, a dependency update can be reviewed for both security improvement and compatibility before release. GitHub Code Security provides supported developer-facing capabilities in the relevant repository offering. Teams still need to evaluate findings, understand scanner coverage, and test changes; business-logic and authorization requirements also need engineering review.
      > Source: [GitHub security products for Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
      > Source: [GitHub Advanced Security products](https://docs.github.com/get-started/learning-about-github/about-github-advanced-security)

      - GitHub Code Security {#github-code-security}
        > Message: GitHub Code Security puts code and dependency findings where developers can review and fix them during delivery.
        > Fact: Code scanning: surface potential security defects in supported repository workflows.
        > Fact: Dependency security: review vulnerable components and the risk introduced by changes.
        > Fact: Remediation feedback: connect findings with the code and engineering owner responsible for a fix.
        > Fact: Platform-specific offering: use the GitHub or Azure DevOps product configured for the repository estate.
        > GitHub Code Security provides developer-facing security capabilities for application code and dependencies. Findings are useful when they are connected to the change that introduced a problem and the team able to remediate it, allowing security review to take place alongside normal code review and testing.
        >
        > GitHub and Azure DevOps have their own offerings and configuration. Azure DevOps provides standalone Code Security covering code scanning, dependency scanning, and security overview. GitHub's product also supplies its documented code and dependency-security features. Entitlement and workflow setup follow the selected platform. Microsoft Defender for Cloud adds complementary deployment and code-to-cloud context rather than replacing these developer-facing tools.
        > Source: [Code Security and Secret Protection in Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
        > Source: [GitHub Advanced Security products](https://docs.github.com/get-started/learning-about-github/about-github-advanced-security)

    - Secret scanning {#secret-scanning}
      > Message: Secret scanning reduces credential leaks and helps teams close the access paths exposed when a secret escapes.
      > Fact: Secret detection: identify supported credentials in unsafe repository content.
      > Fact: Push protection: block supported secret types when changes are pushed through protected workflows.
      > Fact: Leak response: revoke or rotate the credential and investigate its use.
      > Fact: Safer authentication: store necessary secrets in Key Vault and replace suitable deployment secrets with workload identity federation.
      > A secret such as an API key or deployment credential grants access outside the source file that contains it. Scanning finds supported credential patterns, while push protection can interrupt their entry into a repository. GitHub Secret Protection implements supported detection and prevention capabilities in its repository offerings.
      >
      > If a credential has leaked, removing it from the latest file leaves any copied value usable until revoked or rotated. Response therefore includes invalidating the old credential, investigating its use, and updating dependent applications safely. Azure Key Vault improves handling of secrets that remain necessary. Workload identity federation can remove some long-lived deployment credentials by exchanging trusted workload tokens for access tokens, with narrowly scoped trust and resource permissions.
      > Source: [Secret Protection in Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
      > Source: [Replacing credentials with workload identity patterns](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)
      > Source: [GitHub Advanced Security products](https://docs.github.com/get-started/learning-about-github/about-github-advanced-security)
      > Source: [Microsoft Entra workload identity federation](https://learn.microsoft.com/en-us/entra/workload-id/workload-identity-federation)
      > Source: [GitHub push protection behavior](https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection)

      - GitHub Secret Protection {#github-secret-protection}
        > Message: GitHub Secret Protection helps keep credentials out of repositories and makes detected leaks actionable.
        > Fact: Secret scanning: identify supported credential types in repository content.
        > Fact: Push protection: interrupt supported secret leaks before they enter the repository.
        > Fact: Bypass review and ownership: distinguish justified exceptions from unresolved exposure.
        > Fact: Credential response: route alerts to revocation, rotation, and investigation rather than file cleanup alone.
        > GitHub Secret Protection combines detection with prevention in supported repository workflows. Secret scanning identifies supported credential patterns, while push protection can stop their introduction. This places feedback close to the developer handling the secret, where the unsafe practice can be corrected early.
        >
        > GitHub and Azure DevOps have their own offerings, configuration, and entitlement. Supported secret types and enabled workflows determine coverage. A useful operating process reviews bypasses, assigns an owner, and invalidates leaked credentials promptly while updating affected applications safely. Workload identities can eliminate some stored deployment credentials, reducing reliance on detection for secrets that no longer need to exist.
        > Source: [Code Security and Secret Protection in Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
        > Source: [GitHub Advanced Security products](https://docs.github.com/get-started/learning-about-github/about-github-advanced-security)
        > Source: [GitHub push protection behavior](https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection)

    - AI code discovery {#ai-code-discovery}
      > Message: AI-assisted code discovery helps engineers investigate source-code weaknesses that need more contextual reasoning than a pattern match.
      > Fact: Agentic analysis: examine code context and related behavior for potential defects.
      > Fact: Finding validation: assess evidence and confidence before treating a result as actionable.
      > Fact: Engineering remediation: assign owners, review fixes, and test affected behavior.
      > Fact: Complementary coverage: use alongside conventional scanning, dependency assessment, and vulnerability management.
      > AI-assisted code discovery uses agentic analysis to investigate potential defects in source code. The goal is to reason about code context and connections that may be difficult to express as a simple scanner rule. Its evidence is about the application's implementation, distinct from an inventory of known vulnerabilities in deployed software components.
      >
      > Codename MDASH is a preview implementation using a multi-model analysis and validation pipeline. Findings still need engineering evaluation, ownership, and testing of proposed fixes. For example, a plausible authorization issue needs review against the intended access rules and regression tests before a change is released. AI-assisted discovery complements existing scanners and the wider remediation lifecycle.
      > Source: [AI code security scope and exposure-management workflow](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)

      - Codename MDASH (preview) {#mdash}
        > Message: Codename MDASH helps security and engineering teams investigate code vulnerabilities through multi-model agentic analysis.
        > Fact: Contextual analysis: prioritize and examine source code using specialized AI analysis.
        > Fact: Validation pipeline: refine candidate findings and consolidate duplicates into actionable results.
        > Fact: Engineering workflow: review findings and proposed fixes in normal code and testing processes.
        > Fact: Exposure-management results: route findings for organizational tracking and remediation.
        > Codename MDASH is Microsoft's preview agentic code scanner. Its documented pipeline prepares and prioritizes code, applies specialized multi-model analysis, validates candidate weaknesses, and deduplicates results. These stages aim to provide contextual findings that security and engineering teams can evaluate rather than an unexplained list of matches.
        >
        > Results can be published to Microsoft Security Exposure Management for tracking and triage. Developer integrations and suggested fixes connect investigation with engineering work, where review and tests establish whether a change addresses the issue safely. Preview use requires an eligible plan providing Defender XDR access, customer eligibility, and Microsoft's approval; the license alone is not access permission. Supported languages and deployment conditions define the appropriate scope.
        > Source: [Codename MDASH documentation (preview)](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)

  - API protection {#api-protection}
    > Message: API protection keeps business interfaces usable by legitimate consumers while limiting unauthorized access and abusive behavior.
    > Fact: API inventory: identify exposed interfaces, business owners, and expected consumers.
    > Fact: Authentication and authorization: establish who is calling and which operations and data they may access.
    > Fact: Gateway policies: validate credentials and apply quotas or rate limits on the request path.
    > Fact: Runtime detection: investigate suspicious use with service context and accountable response.
    > An application programming interface (API) exposes business functions and data to other software. Security starts with knowing which interfaces exist, why they are needed, and who owns them. Authentication identifies the caller; authorization decides what that caller may do, including access to particular records or operations inside the application.
    >
    > Azure API Management can enforce gateway policies such as credential checks, quotas, and request handling on traffic that passes through it. Microsoft Defender for APIs adds supported posture and threat information. For example, unusual request behavior is more useful to investigators when they know the expected consumer and affected business service. Origin and bypass paths need their own protection, and application owners and security operations need an agreed response route.
    > Source: [Defender for Cloud posture and resource protections](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    > Source: [API Management gateway policies and capabilities](https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts)
    > Source: [Defender for APIs capabilities and onboarding scope](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-apis-introduction)

    - Microsoft Defender for APIs {#defender-apis}
      > Message: Microsoft Defender for APIs helps teams identify risky API exposure and investigate suspicious runtime use.
      > Fact: Onboarded API inventory: understand the interfaces covered by the protection plan.
      > Fact: Posture insights: highlight supported findings such as unused or unauthenticated endpoints.
      > Fact: Runtime threat detection: use API traffic patterns to identify suspicious behavior.
      > Fact: Defender for Cloud context: connect API findings to prioritization and incident investigation.
      > Microsoft Defender for APIs is a Defender for Cloud plan for supported API scenarios. Its documented Azure API Management integration provides inventory and posture information for onboarded APIs, helping identify interfaces that may be unused, exposed, or missing recognized authentication controls.
      >
      > Runtime analysis examines supported API traffic for suspicious patterns and generates findings for investigation. This complements gateway enforcement: API Management applies configured request policies, while Defender for APIs adds threat visibility. Coverage follows supported API Management configurations and onboarding. Application owners need to interpret findings in business context and coordinate response; application-level authorization still determines which records or operations each caller may access.
      > Source: [Defender for Cloud workload plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
      > Source: [Defender for APIs capabilities and onboarding scope](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-apis-introduction)

- AI security {#ai}
  > Message: Useful AI needs trusted information, bounded actions and an accountable operating model.
  > Fact: Shadow AI discovery and access governance bring unapproved use into a managed adoption path.
  > Fact: Copilot data readiness reduces oversharing and improves the quality of information AI retrieves.
  > Fact: Agent identity, evaluations and runtime guardrails constrain applications that can take business actions.
  > Fact: AI gateways and observability manage shared capacity and reveal failures across the service.
  > Employee AI adoption and custom agent development expose different risks. Copilot can make existing information easier to find, making permissions and content ownership important. An agent that calls tools also needs an identity, limits on its actions and a defined response when execution fails.
  >
  > Shadow AI discovery identifies demand and gaps in oversight; approved alternatives make safe adoption practical. Data readiness addresses what AI can retrieve, while evaluations test behavior and runtime guardrails intervene during execution. Gateway controls and operational traces help keep the resulting service usable and investigable. Together these controls connect business ownership to the actual data and action paths.
  > Source: [Purview data security and compliance for AI](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)

  - Shadow AI {#shadow-ai}
    > Message: Shadow AI governance turns hidden demand into approved, accountable ways of working.
    > Fact: AI-use and shadow-agent discovery reveal which services and agents people rely on.
    > Fact: Traffic and prompt inspection adds supported content and tool-call context to destination inventories.
    > Fact: Agent inventory and access governance connect observed activity to owners, permissions and approved services.
    > Fact: Traffic containment limits reachable destinations while approved alternatives meet legitimate work needs.
    > Shadow AI includes unapproved applications and agents, not only visits to public chat websites. A service destination, an agent process and a prompt payload answer different questions. Network, endpoint and service records are complementary evidence for understanding who uses AI, where information goes and which activity needs investigation.
    >
    > Discovery becomes useful when it leads to a decision: approve and onboard a service, restrict its access, assign an owner or retire it. Inspection and containment cover their configured paths; agent records establish lifecycle responsibility. Providing an approved alternative addresses the work that caused the unapproved use and makes the governance boundary sustainable.
    > Source: [Network-based Shadow AI discovery and its scope](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
    > Source: [Data security controls for AI](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)

    - Discover AI use {#discover-ai-use}
      > Message: AI-use discovery shows where adoption is happening so risk reviews focus on real activity.
      > Fact: Cloud-app discovery identifies AI services and their usage for application risk assessment.
      > Fact: Endpoint signals extend discovery to supported onboarded devices, including remote workers.
      > Fact: Global Secure Access matches acquired traffic to the Cloud Apps catalog to reveal AI destinations.
      > Fact: Data-security insights add exposure context so popular services and risky data flows can be prioritized differently.
      > An application inventory provides a starting point for approving AI services and understanding demand. Defender for Cloud Apps supplies discovery and application risk context; its supported Defender for Endpoint integration contributes device-side signals. Global Secure Access uses traffic it acquires and the Cloud Apps catalog to identify AI application use.
      >
      > Destination discovery answers which service was contacted, not what an individual prompt contained. Data-security insights address the separate question of sensitive information exposure. Combining these observations helps distinguish a widely used service needing an approved adoption path from a specific data-handling risk requiring investigation.
      > Source: [Global Secure Access Shadow AI discovery](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
      > Source: [Endpoint and Cloud Apps discovery integration](https://learn.microsoft.com/en-us/defender-cloud-apps/mde-integration)

    - Traffic & prompt inspection {#ai-traffic-inspection}
      > Message: Inspecting supported AI exchanges reveals what data and tool operations actually cross the network.
      > Fact: Generative AI Insights (preview) records supported prompt and remote MCP exchanges, beyond application destinations.
      > Fact: TLS inspection exposes encrypted prompt content; protocol inspection identifies remote Model Context Protocol operations.
      > Fact: Transaction and identity context connect an exchange to its user, destination and related network activity.
      > Fact: SIEM export supports investigation, while separate DLP policies govern supported sensitive-data actions.
      > Generative AI Insights in Global Secure Access captures supported prompt requests and remote Model Context Protocol (MCP) traffic on acquired paths. Prompt content extraction requires Transport Layer Security (TLS) inspection. The Copilot Studio integration captures MCP traffic without separate TLS inspection configuration. Local-only MCP exchanges are outside this network observation path.
      >
      > User, destination and transaction identifiers make an exchange useful for investigation. Diagnostic settings can stream these events to Log Analytics or Microsoft Sentinel for correlation and retention. Because the records can include sensitive content, access and retention need deliberate privacy controls. Data loss prevention (DLP) remains a separate enforcement capability with its own supported locations and actions.
      > Source: [Generative AI Insights and inspection limitations](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)

    - Discover shadow agents (preview) {#shadow-agent-discovery}
      > Message: Shadow-agent discovery exposes autonomous activity that application inventories can miss.
      > Fact: Global Secure Access AI agent discovery (preview) identifies supported local and Copilot Studio agent activity.
      > Fact: User, device and destination attribution shows who runs an agent and which external services it reaches.
      > Fact: Unclassified agent discovery recognizes agentic traffic beyond known catalog entries.
      > Fact: Endpoint evidence and Agent 365 records connect discoveries to investigation, ownership and onboarding.
      > Agents may call model APIs and remote tools without a user visiting a recognizable AI website. Global Secure Access analyzes acquired traffic to identify supported agent types and unclassified agentic activity. Its discovery experience attributes observations to users, devices and destinations, helping investigators understand an unknown agent's reach.
      >
      > Local agent-type discovery requires supported Windows clients and Defender prerequisites; Copilot Studio activity requires the integration to be enabled. These network observations complement endpoint discovery and the unified Agent 365 view. Reconciliation with managed records establishes whether activity belongs to an approved agent and who should investigate, onboard or restrict it. The capability remains in preview.
      > Source: [AI agent discovery in Global Secure Access (preview)](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery)

    - Govern AI access {#govern-ai-access}
      > Message: AI access governance makes service approval enforceable along the paths users and agents actually use.
      > Fact: Service approval defines permitted uses, data boundaries, accountable owners and exceptions.
      > Fact: Entra sign-in and consent controls govern integrated applications and their requested access.
      > Fact: Internet Access and Cloud Apps controls address supported destinations and application-use risks.
      > Fact: Power Platform data policies restrict supported connector combinations to keep agent data flows within approved boundaries.
      > An approved-service list needs technical boundaries and an owner who can review changes. Entra identity controls apply where an application uses enterprise authentication and permissions. Network controls can restrict acquired traffic to destinations even when the service uses another sign-in method. Cloud Apps contributes application usage and risk context for those decisions.
      >
      > For Copilot Studio and other Power Platform scenarios, data policies govern supported connectors and their permitted combinations. This is a different boundary from inspecting every request. Autonomous agents also need authorization for their own execution identities; a policy for a person's sign-in does not define the agent's application permissions. Exceptions should record intended data use and review conditions.
      > Source: [Global Secure Access security and traffic controls](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)
      > Source: [Power Platform connector and data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)
      > Source: [Copilot Studio connector and data-policy boundaries](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention)

    - Agent inventory & governance {#agent-inventory-governance}
      > Message: An owned agent inventory makes permissions, risk decisions and retirement manageable at scale.
      > Fact: Agent records connect purpose, business owner and operational identity to the permissions an agent needs.
      > Fact: Discovery reconciliation identifies unknown activity and ownership gaps for investigation or onboarding.
      > Fact: Microsoft Agent 365 supplies supported registry and lifecycle workflows; Entra Agent ID supplies the identity framework.
      > Fact: Change and retirement reviews keep access aligned with an agent's current business role.
      > An agent inventory is useful when administrators can relate a running agent to a responsible owner, an approved task and its access. Discovery records show observed activity; registry records represent management and publishing lifecycle. Comparing them identifies agents that need an owner, an approval decision or a supported integration.
      >
      > Microsoft Agent 365 brings registry and governance experiences together, while Entra Agent ID provides purpose-built agent identities and supported access protections. Risk approval remains an organizational decision informed by data access and intended actions. Material changes in tools, ownership or purpose should trigger review, and retirement should remove the associated access rather than merely hide the record.
      > Source: [Microsoft Agent 365 overview](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
      > Source: [Microsoft Entra Agent ID](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)

      - Microsoft Agent 365 {#agent-365}
        > Message: Microsoft Agent 365 gives teams a shared management view for governing agent adoption.
        > Fact: The agent registry exposes ownership, usage and lifecycle status in the Microsoft 365 admin center.
        > Fact: Governance workflows support approval, access decisions and attention to ownerless agents.
        > Fact: Connected Entra, Purview and Defender signals help teams prioritize agent risks in supported scenarios.
        > Fact: Microsoft and third-party platform integrations extend the management view beyond a single agent builder.
        > Agent 365 combines agent management, governance, security and business-value visibility. Its registry helps administrators relate agents to owners, usage and publishing lifecycle, making it easier to decide which agents need approval, restriction or an ownership correction. Connected security signals contribute context rather than replacing the underlying identity and data controls.
        >
        > Registry rows can represent different publishing states of the same Copilot Studio agent, so inventory review should consider publisher and lifecycle rather than treating every row as a distinct runtime. Available management actions and visibility depend on the agent type and connected platform. Entra Agent ID is the complementary identity framework; Azure Agent Grid is a separate network-security offering.
        > Source: [Microsoft Agent 365 overview](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
        > Source: [Agent registry](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)

    - Agent traffic containment {#agent-traffic-containment}
      > Message: Network containment limits an agent's reach even when its generated instructions go wrong.
      > Fact: Destination policies restrict which external services and tool endpoints an agent can reach.
      > Fact: Global Secure Access applies network controls to supported Copilot Studio connector traffic.
      > Fact: Azure Agent Grid (limited preview) enforces policies outside explicitly enrolled supported Azure workloads.
      > Fact: Resource authorization and tool approvals control what an agent may do after a connection is allowed.
      > An agent can be influenced by retrieved content or a tool response. Network restrictions create an additional boundary outside its prompt, limiting data destinations and reachable tools. For example, an agent allowed to read an approved support service need not be allowed to contact arbitrary upload sites.
      >
      > The Copilot Studio Global Secure Access integration requires traffic forwarding and uses the tenant baseline security profile, not Conditional-Access-linked profiles. Its documented exclusions include model calls, several knowledge paths and custom tool types. Agent Grid covers explicitly enrolled workloads on its supported limited-preview compute paths. Application authorization and consequential-tool approvals remain necessary at destinations that the network policy permits.
      > Source: [Global Secure Access for Copilot Studio agents](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-secure-web-ai-gateway-agents)
      > Source: [Agent Grid enrollment and preview scope](https://learn.microsoft.com/en-us/azure/agent-grid/overview)

      - Azure Agent Grid (limited preview) {#agent-grid}
        > Message: Azure Agent Grid places identity-based network controls outside enrolled agent workloads.
        > Fact: Explicit enrollment defines the protected workloads on supported ACI sandboxes and AKS deployments in limited preview.
        > Fact: SPIFFE workload identities let network policies follow workloads rather than changing IP addresses.
        > Fact: Destination and MCP-tool policies restrict reachable services and supported tool calls outside the agent sandbox.
        > Fact: Customer-owned Azure AI Content Safety supplies supported Prompt Shields inspection; flow logs explain policy decisions.
        > Agent Grid adds a network enforcement boundary outside enrolled workloads. It issues short-lived workload identities based on SPIFFE, an open workload-identity standard, and carries traffic over mutually authenticated encrypted tunnels. Policies can select workload identities and allow, block or inspect their traffic. Attaching compute makes workloads available for enrollment; protection applies to enrolled members.
        >
        > The limited preview supports specified Azure Container Instances (ACI) sandbox and Azure Kubernetes Service (AKS) configurations. Other hosts, including Foundry hosted agents, Container Apps and Copilot Studio, are outside this preview. Prompt Shields inspection uses a connected customer-owned Content Safety resource. Grid workload identities are not connected to Entra Agent ID in this preview; region and hosting requirements remain material design constraints.
        > Source: [Azure Agent Grid scope, identity, and preview limitations](https://learn.microsoft.com/en-us/azure/agent-grid/overview)

  - Copilot data readiness {#copilot-readiness}
    > Message: Copilot data readiness makes information safer to discover and more useful to reuse.
    > Fact: Permission and sharing reviews reduce access that has grown beyond a business need.
    > Fact: Sensitivity classification and data-security insights focus cleanup on exposed information that matters most.
    > Fact: Content ownership and lifecycle management keep stale material from becoming misleading answer sources.
    > Fact: SharePoint Advanced Management and supported DSPM insights help organize governance and prioritize follow-up.
    > Copilot can surface content that a person already has access to but would not previously have found easily. Readiness therefore starts with the information estate: who can access a site, who owns its content and whether the information remains suitable for use. Reducing oversharing improves the access boundary; correcting stale content improves answer quality.
    >
    > SharePoint Advanced Management supports content governance, while supported Data Security Posture Management (DSPM) insights help prioritize exposure and protection gaps. These are parts of the information-access workstream, not a substitute for broader AI adoption planning. Ownership, access reviews and content lifecycle decisions continue after rollout.
    > Source: [SharePoint content governance and access management](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
    > Source: [Purview controls for AI data security](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)

    - Sensitive data exposure {#ai-data-exposure}
      > Message: Reducing AI data exposure means controlling both what can be retrieved and where it can be disclosed.
      > Fact: Least privilege and oversharing cleanup limit the sensitive material available to a user or agent.
      > Fact: Information Protection labels identify sensitivity and apply protection in supported experiences.
      > Fact: DLP policies audit or restrict supported risky actions across the information journey.
      > Fact: Prompt, response and connector paths reveal where retrieval becomes reuse or external disclosure.
      > AI makes information easier to discover, combine and reuse. An access review must therefore consider the identity retrieving content and the paths through which the result is returned or sent to another system. Removing unnecessary access reduces exposure at the source, before information enters a prompt or tool result.
      >
      > Microsoft Purview Information Protection supplies classification and supported protection; data loss prevention (DLP) applies policy to supported data-handling actions. These mechanisms complement one another. For example, an internal document may be correctly accessible to an employee while sending its contents to an external AI service is still restricted. Enforcement must match the specific location and action.
      > Source: [Information protection and sensitivity labels](https://learn.microsoft.com/en-us/purview/information-protection)
      > Source: [Data loss prevention coverage and policy design](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)

    - Content lifecycle {#ai-content-lifecycle}
      > Message: Content lifecycle management keeps AI grounded in current information without discarding records that must be retained.
      > Fact: Content ownership gives someone responsibility for accuracy, access and continued business use.
      > Fact: Review and correction keep obsolete guidance from shaping operational answers.
      > Fact: Archival and source-selection decisions separate retained records from information suitable for active AI use.
      > Fact: Retention and disposal rules reduce unnecessary exposure while respecting legal and business obligations.
      > Correct permissions do not make an old document a good answer source. An owner should decide whether content remains accurate and useful, needs correction, belongs in an archive or can be deleted. These decisions affect both answer quality and the volume of sensitive information that remains discoverable.
      >
      > Retention and cleanup are related but different. For example, a superseded procedure may need to remain as a legal record while the current procedure becomes the operational AI source. Lifecycle decisions should preserve required records and make the distinction between historical evidence and current guidance clear.
      > Source: [Retention, deletion, and data lifecycle policies](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)

  - AI apps & agents {#ai-apps}
    > Message: A production agent is a business application whose decisions and actions need explicit boundaries.
    > Fact: Task and model design connect the intended outcome to suitable knowledge, tools and acceptable failure behavior.
    > Fact: Agent identity and runtime guardrails limit data access, tool execution and unsafe content.
    > Fact: Agent evaluations and version control make behavioral changes testable and releases reversible.
    > Fact: Threat detection and application resiliency support investigation and recovery across dependent services.
    > An agent combines models, retrieval, tools and execution identities. The design starts with a task contract: what the service should accomplish, which information it may use, which actions are prohibited and how users recover when it cannot complete the work. Model selection is one part of that system, not its security boundary.
    >
    > Evaluations test representative behavior before a release; guardrails and backend authorization constrain actual execution. Model APIs, data stores, identity services and tools can fail independently. For a consequential action with an uncertain result, recovery should reconcile the backend outcome before retrying, so a transient failure does not duplicate a business operation.
    > Source: [Foundry Agent Service concepts and capabilities](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)

    - Agent evaluations {#agent-evaluations}
      > Message: Agent evaluations make release decisions depend on repeatable evidence of useful and safe behavior.
      > Fact: Representative datasets test task success, answer quality and tool behavior against explicit acceptance criteria.
      > Fact: Foundry rubrics and Copilot Studio test sets provide platform-specific ways to compare candidate releases.
      > Fact: Identity-aware tests and backend evidence reveal permission failures and consequential effects beyond answer text.
      > Fact: Versioned results connect model, prompt, retrieval and policy changes to regression and rollback decisions.
      > An evaluation defines expected behavior and runs representative cases repeatedly. Foundry supports task-specific rubrics alongside built-in evaluators; Copilot Studio supports test sets and per-case transcripts and activity maps. Aggregate scores help compare releases, while individual failures explain what needs repair.
      >
      > Identity and execution path are part of the test. Copilot Studio evaluations run as the signed-in user and support specified authentication modes; an administrator's result may not represent an employee's access. Application-level tests should also cover denied approvals, unauthorized backend actions and moderation failures, including legitimate requests that must remain usable. Inspect actual tool effects rather than only the agent's description of them.
      >
      > Keep the tested agent version, model, tools, policy, dataset and identity with the result. Evaluations support release gates; runtime authorization and guardrails enforce boundaries on live traffic. These complementary roles explain why a benchmark score alone is not the release contract.
      > Source: [Evaluate Foundry agents](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
      > Source: [Copilot Studio agent evaluations](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)

      - Microsoft Foundry evaluations {#foundry-evaluations}
        > Message: Foundry evaluations turn application-specific expectations into comparable evidence for agent releases.
        > Fact: Task-specific rubrics express criteria such as policy adherence and tool-use accuracy.
        > Fact: Built-in quality, agent and safety evaluators add distinct perspectives to the same representative dataset.
        > Fact: Agent-targeted runs capture responses and tool-call evidence for case-level failure analysis.
        > Fact: Consistent datasets and criteria expose regressions when an agent or its dependencies change.
        > Microsoft Foundry can evaluate supported agents against a dataset using a rubric tailored to their task. A rubric describes weighted criteria, rather than judging only whether an answer sounds convincing. Built-in evaluators can add quality, safety and agent-behavior measures alongside those criteria.
        >
        > Evaluation evidence should lead back to individual cases and tool calls, so a lower score can be explained and repaired. Runs using the same schema and metrics support meaningful comparisons. Regional restrictions and permissions vary by capability, and backend authorization still needs tests that exercise the application's actual identity and operation path.
        > Source: [Evaluate Foundry agents](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)

      - Copilot Studio evaluations {#copilot-evaluations}
        > Message: Copilot Studio test sets make agent quality checks repeatable as knowledge and behavior evolve.
        > Fact: Generated, imported or authored test sets exercise individual questions or conversations.
        > Fact: Multiple test methods assess answer quality and supported content-safety dimensions.
        > Fact: Per-case transcripts and activity maps explain which resources contributed to a result.
        > Fact: Signed-in-user execution makes test identity part of the evidence for release decisions.
        > For agents using the documented standard harness, Copilot Studio evaluations run a test set repeatedly and compare answers with expected responses or quality criteria. The same cases can expose regressions after a knowledge, instruction or tool change. Results include aggregate scores and individual transcripts and activity maps; supported APIs and automation can incorporate runs into release workflows.
        >
        > Evaluations run as the signed-in user. Supported configurations are No authentication and Authenticate with Microsoft; Authenticate manually is not supported. An administrator's successful run may therefore conceal access differences for other users. Unsupported authentication paths and consequential backend effects require an appropriate separate test method.
        > Source: [Copilot Studio agent evaluation](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)

    - Runtime guardrails {#guardrails}
      > Message: Runtime guardrails keep live agent behavior within content, access and action boundaries.
      > Fact: Content moderation and prompt-injection checks screen different risks in user input, retrieved material and responses.
      > Fact: Tool restrictions, least privilege and approvals limit business effects independently of model instructions.
      > Fact: Copilot Studio combines managed protection with harness-specific moderation, credentials and connector governance.
      > Fact: Foundry applies explicit policies at supported model, agent and tool boundaries; effective scope depends on the runtime.
      > A content check asks whether material is acceptable or appears manipulative; authorization asks whether an identity may perform an operation. A support agent issuing a refund needs both. The refund API should enforce order ownership and limits, and a consequential refund may require approval for that exact order and amount. This is an application design example, not an automatic safeguard of either platform.
      >
      > Copilot Studio provides managed threat detection for published agents. In the standard harness, agent moderation defaults to High, with topic and prompt-tool settings affecting the effective path. Tool confirmation is separately configured and is No by default on supported tools; execution credentials determine whose authority reaches the backend.
      >
      > Foundry agent content-safety guardrails are in preview and tool-call/response checks require supported tools. A custom policy on a prompt agent without the Copilot harness replaces the inherited model policy. Hosted agents instead have independent model and optional agent-boundary policies; the latter requires rai_config. Toolbox approval metadata must be enforced by the consuming runtime.
      >
      > Failure behavior is part of enforcement. Hosted-agent asynchronous moderation can detect a violation after text is released, and a stream can end with a filter error despite HTTP 200. Missing policies, mismatched Invocations selectors and some moderation failures can leave content unscreened. Test real protocols and retain independent action limits.
      > Source: [Content Safety checks and their scope](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
      > Source: [Identity and authorization for AI agents](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
      > Source: [Copilot Studio moderation and overrides](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-source-settings)
      > Source: [Foundry policy assignment and runtime scope](https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview)
      > Source: [Hosted-agent streaming and failure behavior](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agent-guardrails)
      > Source: [Tool confirmation and credentials](https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-tools-custom-agent)
      > Source: [Hosted-agent toolbox approval enforcement](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/use-toolbox-hosted-agent)

      - Prompt injection {#prompt-injection}
        > Message: Prompt-injection defenses stop untrusted content from becoming authority over an agent's actions.
        > Fact: Trust separation treats user text, retrieved documents and tool results as data rather than privileged instructions.
        > Fact: Prompt Shields distinguishes direct user-prompt attacks from instructions hidden in supplied documents.
        > Fact: Inspection must cover the real retrieval and tool-response path, not only text entered in chat.
        > Fact: Scoped tools, backend authorization and consequential-action approvals limit the impact of missed detections.
        > Prompt injection attempts to redirect an AI system through content it processes. For example, a retrieved support document might instruct an agent to send customer records to another destination. That instruction is part of an untrusted document, not permission to change the workflow or caller's authority.
        >
        > Azure AI Content Safety Prompt Shields returns attack detections; standalone callers implement blocking, exclusion or escalation. In Foundry, user-prompt attack detection is enabled by default, while document-attack detection needs explicit configuration. Agent tool-response inspection is preview and limited to supported tools. Copilot Studio provides managed threat detection for published agents through its own protection experience.
        >
        > Detection complements least privilege and tool approvals. Test direct and retrieved-content paths separately, including benign documents discussing attacks and the actual application languages. Prompt Shields is primarily trained and evaluated in English, so performance in Japanese should be assessed rather than inferred from English results.
        > Source: [Prompt Shields attack patterns and detection](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection)
        > Source: [Foundry supported tool boundaries](https://learn.microsoft.com/en-us/azure/foundry/guardrails/intervention-points)
        > Source: [Copilot Studio managed threat detection](https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-agent-runtime-view)

      - Harmful content {#harmful-content}
        > Message: Content moderation reduces harmful interactions while keeping legitimate domain work usable.
        > Fact: Harm categories and thresholds define which input and output content the application should reject.
        > Fact: Copilot Studio moderation has agent, topic and prompt-tool settings with different defaults and precedence.
        > Fact: Foundry policies select supported risks, intervention points and blocking levels for the intended boundary.
        > Fact: Representative permitted and prohibited cases expose false positives, missed harms and unsuitable blocked-response behavior.
        > Harmful-content filtering addresses risks such as hate, sexual content, self-harm and violence. It is separate from factual grounding and permission checks. A legitimate incident-response article may describe abuse without endorsing it, so stricter thresholds need to be evaluated against the work the application serves.
        >
        > In Copilot Studio's standard harness, agent and generative-answers moderation default to High; topic settings take precedence over agent settings. Managed prompt tools default to Moderate, and their completion routing affects overrides. Their moderation slider is unavailable for Anthropic and Azure AI Foundry models selected in the prompt builder.
        >
        > Foundry blocking level and classified severity are different: Low blocks high severity, Medium blocks medium and high, and High blocks low through high. Agent content-safety controls and supported tool boundaries are preview. Plan how blocked responses and service errors appear to users; asynchronous streaming can expose content before a later detection.
        > Source: [Content Safety input and output checks](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
        > Source: [Copilot Studio moderation precedence](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-source-settings)
        > Source: [Prompt-tool moderation settings](https://learn.microsoft.com/en-us/microsoft-copilot-studio/prompt-model-settings)
        > Source: [Foundry blocking levels and agent scope](https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview)

      - Azure AI Content Safety {#content-safety}
        > Message: Azure AI Content Safety supplies reusable detection capabilities for application-specific safety controls.
        > Fact: Text and image analysis classify supported harmful-content categories and severity.
        > Fact: Prompt Shields detects attempts to redirect model behavior through user input or supplied documents.
        > Fact: Standalone APIs return evidence for application decisions; Foundry integrates supported classifiers into guardrail policies.
        > Fact: Feature-specific language, modality and lifecycle scope guide which checks fit the application.
        > Content Safety supports different questions: harmful-content classification identifies categories such as violence, while Prompt Shields identifies manipulation patterns. A politely worded injection can pass a harm classifier, illustrating why these capabilities should not be treated as interchangeable.
        >
        > Standalone API callers decide how to allow, block, review or exclude content and what to do when a check fails. Foundry integrates supported controls at configured boundaries; Copilot Studio exposes its own managed moderation rather than every standalone API through one slider. Resource authorization and tool approvals remain separate action controls.
        >
        > Availability varies by feature, language and integration. The documented April 30, 2027 retirements include Groundedness detection and custom categories (rapid), among other listed preview features; they do not retire all Content Safety services or Foundry guardrails. Select and test the specific capability required by the application's real content and languages.
        > Source: [Azure AI Content Safety](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
        > Source: [Prompt Shields behavior and defaults](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection)

      - Tool-use approvals {#tool-approvals}
        > Message: Tool approvals put an authorized decision between an agent's proposal and a consequential business action.
        > Fact: Approval identifies the exact operation, target and material arguments before execution.
        > Fact: Least privilege limits standing access; an approval gate decides whether a particular permitted action should proceed.
        > Fact: Copilot Studio tool confirmation is separate from credentials and any required business-approval workflow.
        > Fact: Foundry approval handling must be enforced in the execution path, including hosted-agent toolbox metadata.
        > An agent proposing a refund or access change should not authorize its own action. A meaningful approval is bound to the caller, resource and material arguments; changes to the amount or recipient need a new decision. Denied or expired approval must stop execution, and uncertain completion should be reconciled before another attempt. These are application design requirements, not universal confirmation-dialog features.
        >
        > In Copilot Studio's standard harness, supported tools expose Ask the end user before running, set to No by default. User confirmation does not replace a manager's approval or narrow maker-provided credentials. In Foundry MCP integrations, the application handles approval requests and responses. For a hosted agent using a toolbox, require_approval metadata does not make the endpoint block calls: the consuming runtime must pause and enforce the decision for each invocation.
        > Source: [Agent identity, authorization, and governance](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)

    - Agent identity {#agent-identity}
      > Message: A distinct agent identity makes access attributable, reviewable and independently revocable.
      > Fact: Agent-specific principals connect actions to an accountable agent instead of a shared human account.
      > Fact: Delegated access carries a user's authority; application permissions enable autonomous access with a different scope.
      > Fact: Workload identity patterns govern authentication and credential handling for machine-to-service calls.
      > Fact: Entra Agent ID adds a purpose-built agent identity and governance model for supported integrations.
      > The identity seen by a backend determines which access checks and audit records are possible. A conversation with an employee does not by itself mean the tool uses that employee's authority. Delegated user access and autonomous application permissions therefore need explicit design and testing.
      >
      > Separate identities support attribution, access review and revocation without disabling unrelated users or agents. Resource permissions and credential handling must preserve that separation. Entra Agent ID builds agent-specific capabilities on this foundation; discovery and inventory remain complementary ways to find activity and establish ownership.
      > Source: [Agent ID identities, access, and lifecycle](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)

      - Microsoft Entra Agent ID {#agent-id}
        > Message: Microsoft Entra Agent ID gives onboarded agents a purpose-built identity and governance foundation.
        > Fact: Agent identities authenticate and authorize agents as distinct nonhuman principals.
        > Fact: Agent identity blueprints provide templates for related identities and consistent management.
        > Fact: Supported integration paths bring Microsoft and non-Microsoft agents into the identity model.
        > Fact: Ownership, lifecycle and supported access protections connect agent authority to enterprise governance.
        > Entra Agent ID extends Entra capabilities with agent identities and identity blueprints. An individual identity distinguishes an agent's authority and activity, while a blueprint provides a template for creating related agent identities. This helps manage growing agent populations without relying on broad shared human credentials.
        >
        > Agents must use a supported integration path before identity controls can govern their access. The identity platform, particular security protections and Agent 365 management have distinct prerequisites and licensing. A discovered shadow agent still needs onboarding and a permissions decision. Delegated user authority and autonomous application access should remain explicit in the design.
        > Source: [Microsoft Entra Agent ID and integration requirements](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)

    - Model selection {#llm-selection}
      > Message: Choose the model and platform that meet the task's quality, operating and data requirements together.
      > Fact: Task evaluations compare useful outcomes, safety and tool behavior instead of relying on model reputation.
      > Fact: Latency, context limits and total workflow cost determine whether a capable model is practical.
      > Fact: Deployment and data-processing choices establish where information is handled and under which terms.
      > Fact: Foundry and Copilot Studio offer different integration and governance contexts; fallback choices need the same evaluation.
      > Model selection is a system-design tradeoff, not a ranking contest. A model that performs well on general benchmarks may be unsuitable for the application's language, retrieval sources or tool workflow. Representative task cases make those differences visible alongside latency and cost.
      >
      > The platform also determines integration responsibilities, identity paths and effective safety controls. Deployment and provider terms matter for the data processed. A fallback model or configuration is another candidate release: it should be assessed on the same important tasks rather than accepted merely because its endpoint is reachable.
      > Source: [Foundry agent models and service capabilities](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
      > Source: [Evaluate a Copilot Studio agent against test cases](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)

      - Microsoft Foundry {#foundry}
        > Message: Microsoft Foundry brings model, tool and runtime choices into one AI application lifecycle.
        > Fact: Agent Service supports managed prompt agents and hosted custom code for different orchestration needs.
        > Fact: Models and reusable toolboxes connect task design to supported inference and tool integrations.
        > Fact: Evaluations and tracing expose task quality and execution behavior before and after release.
        > Fact: Explicit identity and guardrail configuration lets teams shape boundaries for the selected agent runtime.
        > Foundry provides building blocks for developing and operating AI applications. Prompt agents express instructions, model selection and tools as configuration; hosted agents run custom agent code with managed hosting. Evaluation and observability connect these choices to evidence about task outcomes and runtime dependencies.
        >
        > Safety configuration depends on the runtime. Agent content-safety guardrails are preview and inspect only supported boundaries and tools. For prompt agents without the Copilot harness, a custom agent policy replaces the inherited model policy. Hosted agents instead retain model filtering and optionally add independent agent-boundary moderation through rai_config. Registered agents outside Agent Service do not automatically receive these controls.
        >
        > Tool credentials, backend authorization and approval enforcement remain application decisions. Hosted-agent toolbox approval metadata must be consumed by the runtime. Protocol configuration, terminal streaming errors and moderation failure behavior also matter; selecting a policy name is not the same as exercising the deployed control.
        > Source: [Foundry Agent Service](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
        > Source: [Foundry policy assignment and runtime scope](https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview)
        > Source: [Hosted-agent streaming and failure behavior](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agent-guardrails)

      - Microsoft Copilot Studio {#copilot-studio}
        > Message: Copilot Studio connects low-code agent development to governed knowledge and business tools.
        > Fact: Topics, knowledge sources and connectors assemble task-specific conversations and actions.
        > Fact: Power Platform data policies constrain supported connectors, endpoints and publishing capabilities.
        > Fact: Managed threat detection and configurable moderation provide runtime protection through the platform's own settings.
        > Fact: Test sets and per-case evidence support quality reviews as agent instructions, knowledge and tools change.
        > Copilot Studio is useful when an agent should stay close to low-code authoring, managed orchestration and Power Platform administration. Tools extend it into business systems, making connector permissions and publishing authority central design choices rather than implementation details.
        >
        > Published agents have managed threat detection. In the standard harness, moderation settings exist at agent, topic and prompt-tool levels, with different defaults and precedence. Allow ungrounded responses is a separate knowledge setting, not a factual-accuracy guarantee. Tool confirmation is separately configured and defaults to No on supported tools.
        >
        > A tool using maker-provided credentials can exercise that connection's authority rather than the conversational user's permissions. Sensitive actions therefore need scoped credentials and backend authorization, plus a business-approval workflow where required. Evaluations should cover the relevant user identities and published path. Harness, model and channel differences affect which settings apply.
        > Source: [Copilot Studio evaluation and operational limitations](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)
        > Source: [Knowledge and moderation settings](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-source-settings)
        > Source: [Tool confirmation and execution credentials](https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-tools-custom-agent)
        > Source: [Published-agent threat detection](https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-agent-runtime-view)

    - Version & release control {#version-control}
      > Message: Release control makes an agent's behavior traceable and recoverable, not just its code.
      > Fact: A release record identifies prompts, model versions, retrieval sources, tools, policies and configuration together.
      > Fact: Representative evaluation gates detect behavioral regressions before wider exposure.
      > Fact: Staged deployment and operational monitoring reveal effects that test cases miss.
      > Fact: Rollback criteria and dependency records identify what must be restored when behavior becomes unacceptable.
      > An agent can change behavior without a code commit: a prompt, model configuration, retrieval source or tool can alter its answers and actions. Release identity must capture that combination and distinguish pinned dependencies from those that can change independently.
      >
      > Safe deployment practices apply to the whole agent. Evaluation evidence supports promotion, staged exposure limits impact, and monitoring checks production behavior. A rollback plan should identify the relevant configuration and dependencies rather than assume restoring an executable alone restores the previous service.
      > Source: [Safe deployment practices and release gates](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
      > Source: [Agent evaluation as a regression check](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)

    - AI threat detection {#ai-threat-detection}
      > Message: AI threat detection connects suspicious live activity to an investigation and response path.
      > Fact: Runtime security monitoring identifies suspicious AI-workload activity beyond pre-release answer testing.
      > Fact: Cloud posture and workload protection add configuration, identity and dependency context to AI risks.
      > Fact: Agent version, execution identity and tool traces help locate the affected workflow.
      > Fact: Alert ownership and response procedures turn detections into containment and corrective action.
      > A running AI application remains a cloud workload with identities, data stores and external dependencies. Threat detection addresses suspicious activity against that system; content moderation addresses selected material in a request or response. Evaluations, prevention and security monitoring therefore answer different questions.
      >
      > Microsoft Defender for Cloud provides supported AI posture and threat-protection scenarios with resource- and plan-specific onboarding. Investigators also need available application evidence to locate the affected agent version, identity and tool path. An accountable alert owner and an explicit response process connect those signals to containment and repair.
      > Source: [Defender for Cloud protection plans and supported workloads](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

      - Defender for Cloud AI protection {#defender-ai}
        > Message: Defender for Cloud adds AI-workload risk and attack evidence to cloud security operations.
        > Fact: AI security posture capabilities discover supported workloads and identify exposure in their cloud context.
        > Fact: AI threat protection produces alerts for suspicious generative-AI activity using supported signals.
        > Fact: Defender XDR integration lets security teams correlate AI-workload alerts with a broader incident.
        > Fact: Resource-specific onboarding and an assigned response owner connect supported protection to operational action.
        > Defender for Cloud includes AI posture and threat-protection capabilities, serving different purposes. Posture work identifies and prioritizes weaknesses; threat protection monitors supported generative-AI activity and supplies security alerts. Defender XDR integration helps analysts correlate these alerts with other activity during an investigation.
        >
        > The documented AI threat-protection scope covers supported Azure OpenAI and Azure AI Model Inference models and scans text tokens, not image or audio tokens. Coverage and onboarding depend on the resource and relevant plan. Alert ownership, agent context and a response procedure are needed to turn that coverage into effective operation; identity authorization and application guardrails remain complementary controls.
        > Source: [Defender for Cloud AI capabilities](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
        > Source: [AI threat-protection scope and incident correlation](https://learn.microsoft.com/en-us/azure/defender-for-cloud/ai-threat-protection)

  - AI gateway {#ai-gateway}
    > Message: An AI gateway gives shared model and tool traffic consistent access, capacity and usage policies.
    > Fact: API Management centralizes authentication and selected policies for supported traffic routed through the gateway.
    > Fact: Token quotas allocate shared consumption between consumers and reduce noisy-neighbor impact.
    > Fact: Routing and fallback distribute calls across compatible backends with defined failure behavior.
    > Fact: Token economics and showback connect usage evidence to business value and financial accountability.
    > A gateway creates a common policy point between consumers and supported model or tool APIs. It is useful when many applications share backends and need consistent access rules, consumer identification and usage evidence. Azure API Management supplies AI gateway capabilities as part of its existing gateway, not as a separate product.
    >
    > Quotas help distribute capacity, while routing and circuit breakers manage backend selection and failure. Those policies need a broader design: fallback models must be evaluated, data-processing constraints must remain acceptable, and cost reports must be reconciled with billing. The gateway governs the traffic brought through it; backend authorization still determines whether a business action is permitted.
    > Source: [API Management generative AI gateway capabilities](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)

    - Azure API Management {#api-management}
      > Message: Azure API Management applies reusable API policies to shared AI backends and consumers.
      > Fact: Gateway authentication and supported backend credentials establish controlled access to model and tool APIs.
      > Fact: Token-limit policies allocate consumption using explicit consumer counter keys.
      > Fact: Backend pools and circuit breakers distribute load and avoid repeatedly calling unhealthy endpoints.
      > Fact: Token metrics and Application Insights integration explain consumption and operational behavior by consumer.
      > AI gateway is a set of API Management capabilities, not a separate product. It extends the existing API gateway to supported model APIs, remote Model Context Protocol (MCP) servers and agent APIs. A shared entry point lets teams apply access, rate and monitoring policy consistently across their consumers.
      >
      > Token policies can use a consumer-specific counter key, while backend pools and circuit breakers manage routing and failure handling. Token metrics can include dimensions for application or consumer analysis in Application Insights. Capability availability depends on tier and API schema; backend capacity, business authorization and financial reconciliation remain separate design responsibilities.
      > Source: [AI gateway in Azure API Management](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)

    - Token quotas & fairness {#selective-throttling}
      > Message: Per-consumer limits keep one workload from consuming everyone else's AI capacity or budget.
      > Fact: Reliable consumer identity makes request and token limits attributable to the right application or team.
      > Fact: Token rate limits control short-term pressure; period quotas allocate a longer-term usage allowance.
      > Fact: API Management policies enforce supported limits on model traffic routed through the gateway.
      > Fact: Clear rejection, bounded retry and degraded behavior keep exhausted allowances from amplifying load.
      > Request counts alone treat a short question and a large document analysis alike. Token-aware controls account for that difference, while per-consumer keys let a shared service distribute allowances. API Management supports token-per-minute limits and quotas over configured periods for supported model APIs.
      >
      > Consumer allowance exhaustion and backend capacity saturation are different failures. Increasing a gateway quota does not add model capacity. Applications should handle rejection predictably and bound retries so a constrained service is not flooded with repeated attempts; fairness policies should protect useful access for other consumers.
      > Source: [AI gateway token controls and monitoring](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)

    - Routing & fallback {#ai-routing}
      > Message: Routing improves AI availability only when fallback backends are ready to do the same acceptable work.
      > Fact: Backend selection distributes calls across compatible endpoints with a defined priority or balancing strategy.
      > Fact: Circuit breakers and bounded failure handling avoid repeatedly sending work to an unhealthy backend.
      > Fact: Fallback evaluations check task quality, tool behavior, credentials and usable capacity before an outage.
      > Fact: Multi-region recovery includes data-processing constraints and dependencies as well as a second endpoint.
      > A gateway can centralize backend selection and failure policies. API Management supports backend pools and circuit breakers, helping distribute work and temporarily avoid unavailable services. These mechanisms improve routing, but a second endpoint must also have suitable capacity and behavior.
      >
      > A different model or region may change answers, tool use or data-processing obligations. Recovery design should define which failures justify rerouting and test representative tasks against the fallback. An application refusal is not automatically an outage to bypass, and an uncertain consequential tool result needs reconciliation rather than an indiscriminate retry elsewhere.
      > Source: [AI gateway routing, balancing, and resilience](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)

    - FinOps & token economics {#finops-tokenomics}
      > Message: AI cost optimization should reduce the cost of a useful outcome, not merely the price of a token.
      > Fact: Outcome-based unit economics compares spending with correctly completed business tasks.
      > Fact: Workflow accounting includes input/output tokens, tools, retries, evaluations and operational overhead.
      > Fact: Quality and latency comparisons expose cheap configurations that create more unsuccessful work.
      > Fact: Gateway consumption telemetry and billing reconciliation support budgets and showback decisions.
      > A low token price can be misleading if the workflow needs longer prompts, repeated attempts or more tool calls to complete a task. Define the useful outcome first, such as a correctly resolved request, and compare total consumption and operational effort against that denominator.
      >
      > API Management can supply supported token telemetry and usage limits for gateway traffic. Combine those signals with model pricing, actual billing and non-model costs. This makes the tradeoff between quality, latency and repeat work visible, while showback assigns the resulting consumption to the teams or applications driving it.
      > Source: [AI gateway usage controls and token observability](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)

    - Showback & chargeback {#chargeback}
      > Message: Showback makes AI consumption visible; chargeback assigns cost responsibility through agreed allocation rules.
      > Fact: Consumer identity and application dimensions connect usage to the team or service creating it.
      > Fact: Showback reports explain consumption and cost drivers before money is transferred.
      > Fact: Chargeback rules allocate direct and shared costs under an agreed finance process.
      > Fact: Billing reconciliation accounts for pricing, shared services and unsuccessful work beyond raw token totals.
      > Showback answers who used the service and what drove spending. Chargeback goes further by assigning financial responsibility. Both need consistent consumer identities and an allocation model that explains shared infrastructure, tools and operational work rather than treating every token as the entire cost.
      >
      > Application Insights can contribute application and consumer dimensions when instrumentation supplies them. Usage reports should be reconciled with billing and the agreed shared-cost rules. A telemetry dimension supports attribution; the financial process determines how that attributed consumption becomes a charge.
      > Source: [AI gateway consumer and usage telemetry](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
      > Source: [Azure cost allocation rules](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/allocate-costs)

  - AI observability {#ai-observability}
    > Message: AI observability explains how a user task became a result, a failure or a business action.
    > Fact: Correlated traces connect the request to retrieval, model calls, tools and dependent services.
    > Fact: Quality, latency, errors and token usage reveal different causes of poor user outcomes.
    > Fact: Privacy-aware telemetry limits sensitive prompt and response collection and controls access and retention.
    > Fact: Production findings become regression cases that improve future agent evaluations and releases.
    > A slow or incorrect answer can originate in retrieval, a tool, a model call or an application dependency. Observability connects those steps to the user task so operators can investigate a specific execution instead of relying only on aggregate request counts. Application Insights supplies supported instrumentation within the wider Azure Monitor platform.
    >
    > Collect the evidence needed to understand quality, cost and failures without logging every sensitive payload by default. Access, retention and payload handling are explicit design choices. Suitable production examples should be privacy-reviewed and turned into evaluation cases, closing the loop between real incidents and future release checks.
    > Source: [Azure Monitor telemetry and analysis](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
    > Source: [Use agent evaluations to investigate quality](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)

    - Application Insights {#application-insights}
      > Message: Application Insights connects AI application performance to the dependencies behind each execution.
      > Fact: Application telemetry relates requests, failures and dependency calls to a shared execution context.
      > Fact: Supported AI instrumentation adds model and tool evidence needed to investigate agent behavior.
      > Fact: Application and consumer dimensions support usage analysis and financial attribution.
      > Fact: Azure Monitor context connects application symptoms to wider service health and operational investigation.
      > Application Insights is Azure Monitor's application performance monitoring capability. With suitable instrumentation, operators can follow a slow agent request into model calls, retrieval or tools and relate the application symptom to dependent services. The available detail depends on the SDK and platform integration actually used.
      >
      > Dimensions for application, agent version or consumer make telemetry more useful for investigation and usage analysis. They must be designed and collected appropriately; they do not supply a financial allocation model by themselves. Sensitive prompt and response handling, trace access and retention should be selected deliberately for the operating purpose.
      > Source: [Azure Monitor and AI-agent monitoring](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
      > Source: [Foundry agent instrumentation and integration](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)

- Governance & compliance {#governance-compliance}
  > Message: Governance makes risk decisions accountable and turns obligations into controls people can operate and explain.
  > Fact: Security foundations and the governance lifecycle connect shared responsibility to owned, tested and maintained controls.
  > Fact: Regulations and audit evidence connect applicable duties to documented decisions, operating records and investigation processes.
  > Fact: Data stewardship and AI governance establish who can approve information use, evaluate outcomes and respond when risks change.
  > Governance establishes decision rights: who owns a service or dataset, approves a control, accepts an exception and funds improvement. Shared responsibility separates provider and customer duties, while the governance lifecycle carries a requirement through design, testing, operation and retirement. This makes security repeatable as teams and services grow.
  >
  > Compliance adds an obligation-specific view of those arrangements. Privacy, AI and operational-resilience requirements call for different evidence and processes, such as a personal-data request workflow, an AI evaluation record or a recovery exercise. Audit and investigation preserve the records needed to explain what happened. Data stewards and AI owners provide the business context that a technical configuration cannot supply. Legal applicability depends on the activity, organizational role and jurisdiction; specialists interpret those boundaries while control owners maintain the supporting evidence.
  > Source: [Microsoft Purview governance and compliance](https://learn.microsoft.com/en-us/purview/purview)

  - Security foundations {#security-foundations}
    > Message: Shared responsibility and Zero Trust give platform and workload teams a common basis for security decisions.
    > Fact: Shared responsibility identifies which protections the cloud provider supplies and which the organization must design and operate.
    > Fact: Zero Trust combines explicit verification, least privilege and assume-breach design to limit access and contain compromise.
    > Fact: Azure landing zones establish shared platform foundations; the Well-Architected Framework tests workload-specific choices against business needs.
    > Shared responsibility starts with the service model and the actual division of operational duties. A managed service can shift infrastructure operation to the provider while the customer still governs identities, data use and application configuration. Named owners make gaps and handoffs visible before controls are selected.
    >
    > Zero Trust is a design approach: verify requests using relevant evidence, give only the access needed and design for the possibility that a component is already compromised. Least privilege reduces what an identity can do; segmentation and monitoring help contain and detect misuse. Azure landing zones apply common platform decisions consistently, while the Azure Well-Architected Framework examines the individual workload's security, reliability and other tradeoffs. Together they connect organization-wide baselines to the application's actual risks.
    > Source: [Landing zone security design decisions](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/security)

    - Azure landing zones {#azure-landing-zone}
      > Message: Azure landing zones give workloads a repeatable platform with clear security boundaries and operating responsibilities.
      > Fact: Identity, subscriptions and management groups organize ownership and the scopes at which platform standards apply.
      > Fact: Shared networking and security operations establish traffic boundaries and a common foundation for monitoring and response.
      > Fact: Azure Policy turns supported configuration standards into repeatable assessments and guardrails as workloads are onboarded.
      > An Azure landing zone is reference architecture and implementation guidance for organizing the cloud platform. Shared identity, connectivity, management and governance decisions reduce the need for each workload team to invent its own foundations. Subscription and management-group structure also determine where common controls are assigned and which teams operate them.
      >
      > Network topology and traffic boundaries must support the workload's communication needs, while policy initiatives can assess or enforce supported resource requirements at the appropriate scope. Stage assignments, test representative deployments and document exemptions so baseline changes can be introduced safely. Workload teams build application-specific authorization, recovery and traffic controls on top of that platform; Well-Architected reviews help evaluate those remaining design choices.
      > Source: [Security in Azure landing zones](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/security)
      > Source: [Azure Policy definitions, assignments and effects](https://learn.microsoft.com/en-us/azure/governance/policy/overview)

    - Azure Well-Architected Framework {#well-architected}
      > Message: The Azure Well-Architected Framework turns business priorities into explicit workload design tradeoffs and improvements.
      > Fact: Reliability and Security connect availability, recovery and protection choices to the consequences of failure or compromise.
      > Fact: Cost Optimization and Performance Efficiency balance resource spending with demand, throughput and response-time needs.
      > Fact: Operational Excellence makes designs sustainable through observability, safe changes and an owned improvement backlog.
      > The framework organizes workload review around five pillars: Reliability, Security, Cost Optimization, Operational Excellence and Performance Efficiency. Its principles and assessment tools help teams explain why a design fits their business priorities. A platform baseline provides a starting point; the workload review examines the application's own dependencies, users and failure modes.
      >
      > For example, shorter recovery-time and lower data-loss targets may require additional redundancy, backups or operational readiness, with corresponding cost and complexity. Reviewing those choices together exposes tradeoffs that a single-pillar checklist can miss. Record the decision, assign improvement owners and validate outcomes through measurement and exercises so the review produces a maintained architecture rather than a one-time score.
      > Source: [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/)

  - Governance lifecycle {#governance-lifecycle}
    > Message: A governance lifecycle keeps controls useful as business risks, systems and obligations change.
    > Fact: Requirements and ownership translate risk and obligations into a control with a purpose, accountable owner and acceptance criteria.
    > Fact: Policy-as-code and staged rollout make technical changes reviewable, testable and reversible before broad enforcement.
    > Fact: Monitoring and exception review use operating evidence to improve controls, renew risk decisions or retire obsolete requirements.
    > A control begins with a requirement and a decision about who owns its outcome. Design defines the intended behavior and evidence, testing checks representative cases, and approval establishes when it is safe to deploy. Policy-as-code makes the technical delivery repeatable through versioned definitions and validation gates, while the lifecycle also governs people and risk decisions.
    >
    > For example, a rule restricting deployment regions should be tested against permitted and prohibited deployments before enforcement expands. Its owner needs a known approved version and an authorized rollback path if the change blocks legitimate operations. After rollout, monitoring shows actual results and exceptions identify requirements needing adjustment. Periodic review considers changed regulations, business use and evidence so an exception expires or is renewed deliberately and an obsolete control can be retired.
    > Source: [Monitor governance and continuously improve controls](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/monitor-cloud-governance)
    > Source: [Policy-as-code workflow and validation gates](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)

    - Policy-as-code {#policy-as-code}
      > Message: Policy-as-code makes guardrail changes traceable and safer to deliver across environments.
      > Fact: Version control captures definitions, initiatives, assignments and exceptions so reviewers can understand and approve each change.
      > Fact: DevSecOps testing checks compliant, noncompliant and edge-case resources before a guardrail can affect production.
      > Fact: GitHub Actions or Azure Pipelines promote approved policy resources in stages; drift checks compare deployed controls with the approved version.
      > Policy-as-code applies software-delivery discipline to technical governance. Versioned policy resources record what changed and why; peer review and automated validation help catch a rule that would block legitimate deployments or modify resources unexpectedly. Test remediation separately from evaluation because those behaviors have different operational consequences.
      >
      > GitHub Actions or Azure Pipelines can run scripted checks and deploy supported Azure Policy resources using a scoped identity and approval gates. Azure Policy evaluates the deployed assignments; the pipeline controls how they reach each environment. Staged promotion, a known approved version and a rollback decision support safe recovery from a bad rollout. Comparing live definitions, assignments and exemptions with the approved version also detects manual drift that a passing deployment run would miss.
      > Source: [Design Azure Policy as Code workflows](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)

  - Policy enforcement {#policy-enforcement}
    > Message: Policy enforcement makes approved standards consistent by choosing how systems should respond to deviations.
    > Fact: Audit and deny serve different purposes: auditing exposes deviations, while denial blocks matching changes.
    > Fact: Supported remediation addresses existing noncompliance through controlled changes with explicit ownership and permissions.
    > Fact: Azure Policy assignments and governed exceptions target guardrails to the right resources while preserving accountable risk decisions.
    > An approved standard becomes operational when its response is explicit. Auditing is useful for understanding current exposure and rollout impact; denial prevents a matching noncompliant change. Supported modification or deployment effects can correct particular configurations. Each control therefore needs a defined outcome, scope and owner rather than a generic instruction to enforce policy.
    >
    > Azure Policy implements these choices for supported resource requirements. Existing resources need a deliberate remediation plan, including the permissions and operational approval for changes. An exception records why a requirement is waived for a particular scope, who accepts the risk and when the decision should be reviewed. Monitoring feeds these results back into the governance lifecycle so the standard remains practical and effective.
    > Source: [Azure Policy evaluation, effects, and remediation](https://learn.microsoft.com/en-us/azure/governance/policy/overview)

    - Azure Policy {#azure-policy}
      > Message: Azure Policy scales resource guardrails by evaluating configuration rules at the scopes an organization manages.
      > Fact: Definitions and initiatives express requirements once; assignments apply them to management groups, subscriptions or smaller resource scopes.
      > Fact: Audit identifies deviations and deny blocks matching changes, allowing visibility-first rollout before preventive enforcement.
      > Fact: Modify and deployIfNotExists support targeted correction; remediation tasks address eligible existing resources using an authorized managed identity.
      > Azure Policy compares supported resource properties with rules expressed in policy definitions. An initiative groups related definitions, and an assignment selects the scope and parameters. This makes standards such as allowed deployment regions or required diagnostic settings repeatable across teams. Compliance results show which assigned requirements resources satisfy and help owners prioritize action.
      >
      > Effects determine the response. Audit reports deviations; deny blocks matching changes; modify and deployIfNotExists can change or deploy supported configurations. Existing eligible resources are handled through remediation tasks, and the assignment's managed identity needs appropriate permissions for those changes. Scope, exemptions and operational ownership are therefore part of control design. Policy-as-code provides the review and rollout workflow, while cloud-posture findings can help identify which resource risks deserve new or revised guardrails.
      > Source: [Azure Policy overview](https://learn.microsoft.com/en-us/azure/governance/policy/overview)

  - Regulations & standards {#regulations}
    > Message: Understanding the applicable rules helps teams prioritize the controls and evidence that protect people and sustain important services.
    > Fact: GDPR connects personal-data use to lawful purposes, individual rights and accountable handling throughout the data lifecycle.
    > Fact: The EU AI Act connects an AI system's use and organizational role to risk management, transparency and oversight obligations.
    > Fact: NIS2 and DORA address cyber-risk and operational resilience; Compliance Manager helps organize scoped assessments, actions and evidence.
    > Regulations impose legal duties within a defined scope; standards provide structured requirements that may also become contractual or regulatory expectations. Applicability depends on the entity, activity, jurisdiction and role. A useful assessment starts with that scope and maps relevant obligations to owners, operational processes and evidence, rather than beginning with a product checklist.
    >
    > These examples solve different problems. GDPR addresses personal-data processing and rights; the EU AI Act uses risk- and role-based obligations for AI; NIS2 concerns cybersecurity across covered sectors and national implementing law; DORA addresses digital operational resilience in the financial sector. Their detailed requirements, exceptions and application dates need current specialist interpretation. Microsoft Purview Compliance Manager can structure assessment and improvement work, including customer and provider responsibilities, while evidence from actual operations supports the organization's conclusions.
    > Source: [Microsoft compliance offerings and responsibility boundaries](https://learn.microsoft.com/en-us/compliance/regulatory/offering-home)
    > Source: [European Commission GDPR principles](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/principles-gdpr_en)
    > Source: [European Commission AI Act framework and implementation](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
    > Source: [European Commission NIS2 scope and requirements](https://digital-strategy.ec.europa.eu/en/policies/nis2-directive)
    > Source: [ESMA DORA scope and resilience pillars](https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/digital-operational-resilience-act-dora)
    > Source: [Compliance Manager assessments, actions and responsibilities](https://learn.microsoft.com/en-us/purview/compliance-manager)

    - GDPR {#gdpr}
      > Message: GDPR makes personal-data use accountable by connecting business purposes to people's rights and proportionate safeguards.
      > Fact: Lawfulness and purpose limitation establish why personal data is processed and how that use is explained to individuals.
      > Fact: Data minimisation and storage limitation reduce unnecessary collection and retention, alongside accuracy and appropriate security.
      > Fact: Data-subject rights and accountability require owned response processes, risk assessments and evidence of how data is handled.
      > The General Data Protection Regulation (GDPR) governs personal-data processing within its material and territorial scope. A controller determines the purposes and means of processing; a processor acts on the controller's behalf. Those roles matter because responsibilities differ. Scope, lawful basis, international transfers and any applicable exceptions need assessment for the actual processing, not just the location of a database.
      >
      > Purpose limitation connects collection to a defined use, data minimisation limits what is needed, and storage limitation constrains how long it is retained. For example, a service can document why it needs contact information, restrict access to relevant staff and define its retention decision. Data-subject requests, breach handling and data protection impact assessments for processing likely to create high risk need accountable procedures. Compliance Manager can organize related improvement actions and evidence, while data-protection controls implement parts of the operational safeguards.
      > Source: [Microsoft GDPR compliance offering and supporting guidance](https://learn.microsoft.com/en-us/compliance/regulatory/gdpr)
      > Source: [European Commission GDPR principles](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/principles-gdpr_en)

    - EU AI Act {#eu-ai-act}
      > Message: The EU AI Act ties AI obligations to intended use and organizational role so governance addresses risks to people.
      > Fact: Risk-based classification distinguishes prohibited practices, high-risk uses and transparency duties instead of treating all AI alike.
      > Fact: Provider and deployer roles determine responsibilities for documentation, risk management, human oversight and monitoring.
      > Fact: AI governance connects the applicable duties to accountable owners, evaluation evidence and review when a system's use changes.
      > The EU AI Act is a risk-based framework for AI, with obligations depending on system use, organizational role and legal scope. Provider and deployer are different roles, and general-purpose AI models have their own obligations. Intended purpose and the way a system is put into service matter more than a generic label such as chatbot or agent. Specific prohibitions, transparency requirements and high-risk rules must be assessed against the applicable legal provisions.
      >
      > Governance makes the relevant requirements operational through an inventory, classification rationale, ownership, documentation and appropriate human oversight. Agent evaluations can contribute repeatable evidence about behavior; material changes to data, actions or intended use can require renewed assessment. Application is phased and the Commission's current guidance reflects evolving implementation and amendments, so the applicable provisions and dates need current legal review for the actual system. This overview does not prescribe a classification for an individual deployment.
      > Source: [Microsoft responsible AI resources](https://www.microsoft.com/ai/responsible-ai)
      > Source: [European Commission AI Act framework and implementation](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)

    - NIS2 & DORA {#nis2-dora}
      > Message: NIS2 and DORA connect cyber-risk governance to the ability to keep important services operating through disruption.
      > Fact: NIS2 links covered sectors to cybersecurity risk management, management accountability and significant-incident reporting.
      > Fact: DORA focuses the financial sector on ICT risk, incident handling, resilience testing and third-party dependencies.
      > Fact: Business continuity and recovery exercises turn resilience plans into evidence about service restoration and operational readiness.
      > NIS2 is an EU directive covering specified sectors and entities, implemented through national law. DORA is an EU regulation for digital operational resilience in the financial sector. Information and communication technology (ICT) dependencies can spread disruption across organizations, which makes supplier risk, incident coordination and management ownership important alongside technical controls.
      >
      > The two frameworks have different scopes and legal mechanisms. Entity type, sector, jurisdiction, national implementing requirements and relevant sector-specific rules determine the applicable duties and their interaction; they should not be treated as two interchangeable checklists. Recovery plans and exercises can show whether teams can restore an important service and manage dependencies. Owners also need applicable reporting procedures and evidence handling, because recovery performance and regulatory notification answer different operational questions.
      > Source: [Microsoft regulatory compliance offerings](https://learn.microsoft.com/en-us/compliance/regulatory/offering-home)
      > Source: [Business continuity, availability, and disaster recovery](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)
      > Source: [European Commission NIS2 scope and requirements](https://digital-strategy.ec.europa.eu/en/policies/nis2-directive)
      > Source: [ESMA DORA scope and resilience pillars](https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/digital-operational-resilience-act-dora)

    - Microsoft Purview Compliance Manager {#compliance-manager}
      > Message: Microsoft Purview Compliance Manager turns assessment requirements into assigned improvement work and reviewable evidence.
      > Fact: Assessments group controls for a regulation, standard or policy, including the services and responsibilities in scope.
      > Fact: Improvement actions connect implementation and testing to an owner, status, notes and supporting evidence.
      > Fact: A risk-based compliance score helps prioritize work, while Microsoft-managed, customer and shared controls clarify who must act.
      > Compliance Manager provides prebuilt and custom assessments so teams can organize requirements consistently instead of managing disconnected checklists. An assessment identifies its services and groups controls, including those managed by Microsoft, those implemented by the customer and shared responsibilities. Available regulatory templates depend on the organization's licensing agreement.
      >
      > Improvement actions provide implementation guidance and a place to assign work, record testing and retain evidence. For example, an owner can document a privacy procedure, attach its operating records and record the result of a test. Evidence should identify the systems, scope and period it supports and be refreshed when operations change. The compliance score summarizes progress through weighted actions to help prioritize effort; legal interpretation and the effectiveness of operating procedures still require contextual assessment.
      > Source: [Purview compliance solutions](https://learn.microsoft.com/en-us/purview/purview)
      > Source: [Compliance Manager assessments, actions and responsibilities](https://learn.microsoft.com/en-us/purview/compliance-manager)

  - Audit & investigation {#audit-investigation}
    > Message: Audit and investigation make activity explainable and preserve relevant information for security, internal and legal inquiries.
    > Fact: Microsoft Purview Audit supplies supported activity records to reconstruct who did what and when.
    > Fact: Microsoft Purview eDiscovery organizes cases, preservation and content search, with review capabilities matched to the case and licensing.
    > Fact: Evidence handling connects retention, controlled investigator access and documented collection to a defensible investigation.
    > Activity records and business content answer different questions. Audit records help reconstruct events such as access or administrative changes; eDiscovery identifies and preserves relevant information for a defined investigation or legal matter. Planning the question first clarifies which records, content locations and time periods matter and who should be allowed to examine them.
    >
    > Retention and preservation need deliberate design so relevant evidence remains available when an inquiry starts. Documenting collection scope, handling and reviewer permissions makes findings easier to explain and reproduce. Selected audit events can also feed security information and event management (SIEM) and hunting workflows for correlation with other telemetry. That security workflow has its own supported connectors and retention choices; legal cases use their own preservation and review processes. Purview's current eDiscovery experience is case-centered, with premium review features dependent on licensing.
    > Source: [Purview Audit capabilities and retention](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)
    > Source: [Purview eDiscovery workflows](https://learn.microsoft.com/en-us/purview/ediscovery)
    > Source: [Current Microsoft Purview eDiscovery experience](https://learn.microsoft.com/en-us/purview/edisc)

    - Microsoft Purview Audit {#purview-audit}
      > Message: Microsoft Purview Audit helps investigators reconstruct activity across supported Microsoft services from searchable audit records.
      > Fact: Unified audit records bring supported user and administrator operations into a common search experience.
      > Fact: Activity, user and date filters narrow an investigation; exports and supported APIs enable further analysis.
      > Fact: Audit Standard and Premium offer different retention and investigation capabilities, so evidence coverage must match the inquiry's time horizon.
      > Purview Audit captures supported user and administrative operations and makes them searchable by authorized investigators. Filtering by activity, user and period helps build an incident timeline, while exporting records or using supported APIs enables further analysis. For example, an investigator can examine the recorded access and administrative changes around a suspicious event before correlating them with other evidence.
      >
      > The required activity must be produced by the workload and remain within its applicable retention period. Audit Premium adds capabilities such as retention policies, longer retention for eligible records and intelligent insights; exact entitlements and retention behavior depend on licensing, record type and configuration. Validate a representative timeline rather than assuming every preceding action is recorded. Audit access should be controlled, and any SIEM use needs a supported collection path and deliberate retention design.
      > Source: [Purview compliance solutions](https://learn.microsoft.com/en-us/purview/purview)
      > Source: [Microsoft Purview Audit capabilities and retention](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)

    - Microsoft Purview eDiscovery {#ediscovery}
      > Message: Microsoft Purview eDiscovery organizes relevant electronic information into controlled cases for investigations and legal matters.
      > Fact: Case management scopes the matter, data locations and authorized investigators so sensitive review work stays controlled.
      > Fact: Holds, search and export identify and preserve relevant content from supported Microsoft 365 services.
      > Fact: Premium review sets, filtering and analytics help reviewers reduce and analyze collected information when the case warrants deeper review.
      > Electronic discovery identifies and delivers electronically stored information relevant to an investigation or legal case. In the current Purview experience, the case is the organizing unit for searches, holds and exports. Supported content includes information in Exchange Online, SharePoint, OneDrive, Teams and other documented Microsoft 365 locations. Case permissions limit access to the people conducting the inquiry.
      >
      > Preservation requirements can change normal retention and disposal decisions, so the case owner must coordinate holds with the organization's legal process. Premium features such as review sets, filtering and analytics support deeper analysis and depend on licensing. For example, an authorized team can scope relevant mailboxes and sites, preserve them, refine the search and review responsive material while documenting its handling. Classic experiences were retired in 2025 outside the documented 21Vianet exception; implementation should follow the current eDiscovery guidance.
      > Source: [Purview compliance solutions](https://learn.microsoft.com/en-us/purview/purview)
      > Source: [Current Microsoft Purview eDiscovery experience](https://learn.microsoft.com/en-us/purview/edisc)

  - Data ownership & catalog {#data-governance}
    > Message: Data ownership and a maintained catalog help people find information they can understand, trust and use responsibly.
    > Fact: Data owners and stewards connect business accountability to definitions, intended uses and quality expectations.
    > Fact: Catalog metadata and lineage show what data means, where it comes from and how changes affect downstream use.
    > Fact: Federated governance combines shared standards with domain expertise, while classification and access controls govern sensitive-data handling.
    > A catalog turns a technical asset list into usable business knowledge through descriptions, ownership, definitions and lineage. Data owners are accountable for appropriate use and quality; stewards maintain the context that helps consumers choose suitable data. For example, two datasets labeled revenue may have different calculation rules or freshness, and those distinctions affect reporting and AI outputs.
    >
    > Federated governance gives business domains responsibility within shared organizational standards. Discovery and classification identify assets and sensitivity, while underlying access controls determine who can read or change the data. A catalog permission is not a data-source permission. For product planning, Microsoft has announced retirement of Purview Unified Catalog and classic data-governance capabilities: new data-governance accounts can no longer be created, and existing capabilities remain in maintenance mode through November 12, 2027 as governance consolidates in Fabric. Purview data security and compliance are unaffected. Existing estates need a transition assessment that preserves ownership, metadata and source-specific requirements.
    > Source: [Purview data governance overview](https://learn.microsoft.com/en-us/purview/data-governance-overview)
    > Source: [Microsoft data governance strategy and retirement announcement](https://aka.ms/DG-Deprecation)

    - Microsoft Purview Unified Catalog {#unified-catalog}
      > Message: Existing Purview Unified Catalog estates organize trusted data use, while its announced retirement makes transition planning essential.
      > Fact: Governance domains and data products group assets by business purpose so consumers can find relevant information and accountable owners.
      > Fact: Curated metadata, quality and lineage help stewards explain trust and trace the impact of changes across supported assets.
      > Fact: Retirement planning preserves governance knowledge as Microsoft consolidates data governance in Fabric; existing capabilities remain in maintenance mode through November 12, 2027.
      > Microsoft Purview Unified Catalog connects technical assets with business context using governance domains, data products, owners and curated metadata. A data product groups assets for a use case; quality and lineage help consumers judge suitability and understand dependencies. Coverage depends on onboarded sources and maintained metadata. Catalog roles do not themselves grant access to underlying data.
      >
      > Microsoft has announced retirement of Unified Catalog and classic Purview data-governance capabilities. New data-governance accounts can no longer be created; existing capabilities remain in maintenance mode through November 12, 2027 as Microsoft consolidates governance in Fabric. This announcement does not retire Purview data security or compliance. Existing users should assess how ownership, descriptions, quality practices, lineage and source coverage will be carried forward. The transition requires checking actual requirements against the target design rather than assuming automatic migration or complete feature equivalence.
      > Source: [Purview data governance solutions](https://learn.microsoft.com/en-us/purview/purview)
      > Source: [Unified Catalog capabilities and retirement notice](https://learn.microsoft.com/en-us/purview/unified-catalog)
      > Source: [Microsoft data governance strategy and retirement announcement](https://aka.ms/DG-Deprecation)

  - AI governance {#ai-governance}
    > Message: AI governance makes adoption accountable by connecting each use case to an owner, evidence and clear operating boundaries.
    > Fact: An AI inventory records purpose, ownership, data and permitted actions so approval decisions follow the actual use case.
    > Fact: Agent evaluations and human oversight turn risk expectations into acceptance criteria, release evidence and review after material changes.
    > Fact: Identity controls and Power Platform data policies apply access and connector boundaries where supported, linking approved intent to operation.
    > AI governance begins with what a system is meant to do, who is accountable and which risks are acceptable. An inventory connects the use case to data sources, identities, permitted actions and approval status. Agent-registry records can help with supported environments, while legal assessment, including any EU AI Act obligations, depends on the system's actual use and organizational role.
    >
    > A principle such as grounded answers becomes useful when translated into representative test cases and acceptance criteria. Evaluations support the release decision; human oversight and review address consequential use and changing conditions. Material changes to purpose, data access or actions can invalidate earlier evidence and need renewed approval. Entra Agent ID provides identity controls through supported integration paths. Power Platform data policies constrain supported connector combinations and agent capabilities in scoped environments; backend authorization and action approvals complete different parts of the boundary.
    > Source: [Govern and protect AI data with Purview](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)
    > Source: [Agent inventory ownership and lifecycle](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)
    > Source: [Entra Agent ID and supported identity integration](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
    > Source: [Foundry agent evaluation evidence](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
    > Source: [Copilot Studio data-policy controls and enforcement](https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention)

    - Power Platform data policies {#power-platform-policies}
      > Message: Power Platform data policies reduce risky data paths by controlling supported connector combinations and agent capabilities.
      > Fact: Business, Non-business and Blocked groups separate supported connector combinations or prevent connector use.
      > Fact: Copilot Studio policy controls can require authentication and restrict supported HTTP requests, knowledge sources, channels and triggers.
      > Fact: Supported endpoint filtering narrows destinations, while environment scope and enforcement testing show which apps and agents the policy actually affects.
      > Data policies govern how Power Platform apps, flows and Copilot Studio agents connect to services. Business and Non-business groups separate supported combinations; Blocked prevents use where blocking is supported. These labels classify connectors for governance, not the sensitivity of each returned record. In Copilot Studio, blocking the 'Chat without Microsoft Entra ID authentication in Copilot Studio' connector prevents publishing an agent without the required authentication configuration.
      >
      > For example, a support agent can use approved business connectors, restrict supported HTTP destinations and require sign-in, while backend authorization separately limits access to each customer's records. Refunds or external messages can still require action approval. Endpoint filtering depends on the connector and capability; it is not universal payload inspection. Content-aware Purview data loss prevention (DLP) addresses a different layer. Advanced connector policies have their own coverage and do not support virtual connectors; Copilot Studio virtual controls are evolving into dedicated governance rules, so implementation must follow the relevant policy type rather than assume identical coverage.
      > Source: [Power Platform data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)
      > Source: [Copilot Studio data-policy controls and enforcement](https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention)

- Business continuity {#business-continuity}
  > Message: Business continuity limits disruption by keeping critical business services running—or restoring them within agreed recovery targets.
  > Fact: Recovery objectives (RTO/RPO): define acceptable downtime and data loss for each critical service.
  > Fact: Resilience and disaster recovery (DR): withstand failures and restore services after major disruption.
  > Fact: Backup and cyber recovery: recover data and services after loss, corruption, or compromise.
  > Fact: Recovery exercises: rehearse technical recovery and the decisions needed to resume business.
  > Business continuity starts with the business activity that must continue: taking orders, delivering care, or processing payments. It includes people, processes, suppliers, communications, and technology. For an online retailer, restoring the website is one part of recovery; customers also need authentication, payment processing, and access to their orders.
  >
  > Recovery time objective (RTO) defines the acceptable time to restore service. Recovery point objective (RPO) defines acceptable data loss, measured in time. For example, a service might require recovery within two hours while tolerating the loss of no more than fifteen minutes of recent updates. These business requirements guide architecture, recovery priorities, and investment.
  >
  > Resilience helps a service continue operating through failures—for example, by distributing components across availability zones. Disaster recovery provides a planned restoration or failover path for larger disruptions. Backups preserve earlier data states for scenarios such as deletion or corruption. After a cyberattack, cyber recovery additionally establishes trusted administrative access, validates recovered systems, and controls reconnection. These mechanisms address different disruption scenarios.
  >
  > Recovery exercises bring those capabilities together. Teams rehearse dependencies, recovery sequences, communications, and approval to resume operations, measuring the time until the business service is usable. Microsoft implementations include Azure Backup for supported backup and restore scenarios and Azure Site Recovery for supported replication and failover scenarios.
  > Source: [Business continuity, HA, and DR](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)

  - Recovery objectives {#recovery-objectives}
    > Message: Recovery objectives turn business tolerance for disruption into concrete architecture and recovery priorities.
    > Fact: Recovery time objective (RTO): set how long the business can wait for usable service.
    > Fact: Recovery point objective (RPO): set how much recent data the business can afford to lose.
    > Fact: Service dependencies: align identity, data and supplier recovery with the critical business outcome.
    > Fact: Measured recovery: compare exercises with targets to guide investment and improvement.
    > Recovery time objective (RTO) is the target time for restoring service after disruption. Recovery point objective (RPO) describes acceptable data loss as a time interval. For example, a two-hour RTO and fifteen-minute RPO mean restoring usable service within two hours with no more than fifteen minutes of lost updates. They constrain different design choices: faster restoration and more frequent recoverable data states.
    >
    > The target applies to the business service, including authentication, networks, data and external dependencies. Detection, decisions, restoration and validation all consume recovery time. An availability percentage describes a different measurement and cannot specify that recovery sequence. Exercises reveal whether the architecture and operating process meet the agreed targets, and where tighter objectives would require additional cost or complexity.
    > Source: [Recovery objectives and disaster recovery design](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)

  - Portability & exit strategies {#portability-exit}
    > Message: Portability and exit planning preserve a practical choice to move important services when business requirements change.
    > Fact: Application and data portability: reduce target-specific rebuild work and preserve usable information.
    > Fact: Tested exit plans: join deployment, data transfer and operating readiness into a workable transition.
    > Fact: Selective platform dependence: balance migration effort against the value of cloud-native capabilities.
    > Fact: Governance and DevSecOps: keep exit ownership, decision triggers and alternative deployments current.
    > An exit strategy gives a business an actionable alternative when contracts, regulation, provider suitability or operating needs change. Application portability addresses deployment and platform bindings; data portability addresses usable transfer, including schema, meaning and access. A tested exit plan joins them with target capacity, identities, keys, routing and operating responsibility.
    >
    > Portability is selective. Avoiding every provider-specific feature can impose current cost and complexity greater than the future migration effort it saves. An accepted migration task can be a better choice than a lowest-common-denominator design. Governance maintains the owner, decision triggers and transition timeframe; DevSecOps keeps target-specific artifacts and security controls reproducible.
    >
    > Planned exit and emergency recovery have different timescales. A transition that takes months may still be a useful commercial option, but only a separately exercised, sufficiently independent path can support a short recovery target during provider unavailability.
    > Source: [Risk-based portability and continuity planning, illustrated with Microsoft Sovereign Cloud](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/sovereign-business-continuity/overview)
    > Source: [Adaptive applications and portability tradeoffs](https://learn.microsoft.com/en-us/azure/architecture/solution-ideas/articles/adaptive-apps)

    - Application portability {#application-portability}
      > Message: Application portability reduces the rebuilding needed to run a service in a different environment.
      > Fact: Application contracts: separate business behavior from platform-specific implementations.
      > Fact: Containers and open protocols: standardize packaging and communication where they reduce migration effort.
      > Fact: Target-specific adapters: make identity, networking and managed-service bindings explicit.
      > Fact: Reproducible deployment: test the complete application and operating dependencies on the destination.
      > Moving source code or a container image is only part of moving a working service. Application portability separates the behavior the application needs from the environment that provides it. Containers can standardize runtime packaging; open protocols and explicit adapters can reduce the amount of application code tied to one implementation.
      >
      > State, identity, network access, platform APIs and operational tooling still need a working destination design. For example, the same container may start elsewhere but fail because its database endpoint or authentication method is unavailable. Reproducible target-specific deployments and service tests expose these bindings. Data portability handles transferred state, while a tested exit plan establishes whether the combined service and operating model are usable; packaging alone is not ready-made cross-cloud failover.
      > Source: [Build portable applications with adaptive apps](https://learn.microsoft.com/en-us/azure/architecture/solution-ideas/articles/adaptive-apps)
      > Source: [Cloud-native design, external configuration, and backing-service boundaries](https://learn.microsoft.com/en-us/dotnet/architecture/cloud-native/definition)

    - Data portability {#data-portability}
      > Message: Data portability preserves the ability to use business information after moving it to another platform.
      > Fact: Export and import formats: preserve schema, metadata and the meaning of records.
      > Fact: Permissions and encryption: retain authorized access and the keys needed to read transferred data.
      > Fact: Consistent transfer: reconcile changes made during migration and validate the imported result.
      > Fact: Transition feasibility: account for transfer duration, cost and destination behavior.
      > An export file is useful only if the destination can interpret and operate on it. Data portability includes schema, relationships, metadata and business meaning as well as bytes. A catalogue and accountable data owners help identify which information belongs together and what correctness means after import.
      >
      > For example, transferring order records without customer identifiers or required decryption keys can leave the destination unusable. Permissions and encryption dependencies must survive the transition, and updates during the copy need an agreed consistency and reconciliation approach. Transfer time and cost constrain the transition window. Customer-data export may exclude service configuration, so the tested exit plan must validate both imported data and the destination application's behavior.
      > Source: [Microsoft customer-data export capabilities and exclusions](https://learn.microsoft.com/en-us/compliance/assurance/assurance-exporting-customer-data)
      > Source: [Continuity dependency and target-readiness checklist](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/sovereign-business-continuity/overview)

    - Tested exit plans {#tested-exit-plans}
      > Message: A tested exit plan turns the option to leave a platform into an owned, rehearsed business transition.
      > Fact: Decision triggers and ownership: establish who initiates exit and what conditions justify it.
      > Fact: Destination readiness: join application deployment, data transfer, identity, keys and capacity.
      > Fact: Transition rehearsal: verify routing, operating procedures and a rollback or return path.
      > Fact: Independent recovery path: test access to essential artifacts when provider unavailability is part of the scenario.
      > A tested exit plan connects a business decision to a destination that can actually serve users. It coordinates application and data portability with capacity, authorization, key access, routing and the team that will operate the target. Rehearsal validates the intended service outcome and the procedure for returning or rolling back if the transition fails.
      >
      > The plan needs an owner, activation conditions and revalidation after material changes. A planned contract exit may allow months; an emergency recovery requirement may allow hours. If provider unavailability is in scope, deployment artifacts, DNS, identities and keys must remain reachable through an independent path. Recovery time objective (RTO) testing then determines whether that path is fast enough, separately from whether the planned exit is feasible.
      > Source: [Continuity activation, return, readiness, and validation evidence](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/sovereign-business-continuity/overview)
      > Source: [Reliability testing strategy and realistic validation](https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy)

  - Backups & restore {#backups}
    > Message: Backups preserve earlier data states so services can recover from deletion, corruption and compromise.
    > Fact: Historical recovery points: recover an earlier state when current replicas contain unwanted changes.
    > Fact: Azure Backup and Microsoft 365 Backup: protect different supported workloads with appropriate restore methods.
    > Fact: Protected recovery history: combine immutability and administrative controls to keep recovery options available.
    > Fact: Restore validation: recover usable data, permissions and dependencies against business recovery targets.
    > A backup preserves a historical state that can be restored after data loss or unwanted change. Replication serves another purpose: keeping a current copy available, potentially including the same corruption or deletion. Version history, retention and recycle bins address narrower needs and should be evaluated alongside the failure scenarios the backup strategy must cover.
    >
    > Azure Backup supports cloud and on-premises workload scenarios; Microsoft 365 Backup supports Microsoft 365 data scenarios. Their restore destinations and prerequisites differ. Protection includes keeping recovery history available and retaining authorized access when production administration is disrupted.
    >
    > After an attack, a point before visible encryption can still contain an earlier compromise. Cyber recovery therefore adds investigation-informed recovery-point selection, suitable isolation, integrity checks and controlled reconnection. A restore exercise measures whether data, permissions and service dependencies are usable in time; backup products do not themselves provide a universal clean-room environment or prove attacker eviction.
    > Source: [Azure Backup recovery capabilities and responsibilities](https://learn.microsoft.com/en-us/azure/backup/backup-overview)
    > Source: [Microsoft 365 Backup scope](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)

    - Azure Backup {#azure-backup}
      > Message: Azure Backup centralizes policy-based protection and restoration for supported Azure and on-premises workloads.
      > Fact: Backup policies: align recovery-point creation and retention with workload recovery needs.
      > Fact: Workload-aware restore: recover supported data or workloads using the relevant recovery procedure.
      > Fact: Vault protection: restrict destructive changes with supported immutability and access controls.
      > Fact: Recovery operations: rehearse authorized restore access, integrity checks and service recovery time.
      > Azure Backup provides centrally managed backup and restore rather than failover orchestration. Policies govern how protected workloads create and retain recoverable states. Workload support and restore granularity determine whether a particular data-loss scenario can be addressed, so recovery procedures must match the protected resource.
      >
      > Vault protection and narrowly scoped administration help preserve recovery history. Immutable-vault behavior and irreversible locking need deliberate configuration; operational backups have different protection boundaries. Recovery procedures also need a trusted access path if normal production administration is compromised. A useful exercise restores data and validates permissions, integrity and dependencies against service recovery targets. Azure Site Recovery addresses supported replication and failover scenarios separately.
      > Source: [Azure Backup](https://learn.microsoft.com/en-us/azure/backup/backup-overview)

    - Microsoft 365 Backup {#m365-backup}
      > Message: Microsoft 365 Backup helps restore protected collaboration and email data after large-scale loss or unwanted changes.
      > Fact: Protected scope: select SharePoint sites, OneDrive accounts and Exchange Online mailboxes for backup.
      > Fact: Point-in-time recovery: return supported data to a selected earlier state.
      > Fact: Workload-specific restoration: align site, account and mailbox-item recovery with the business scenario.
      > Fact: Recovery planning: pair protected data with usable access, validation and service recovery targets.
      > Microsoft 365 Backup provides backup and recovery within supported Microsoft 365 workloads. It is useful when deletion, overwrite or ransomware affects substantial collaboration or email data. The selected protection scope determines which sites, accounts and mailboxes have recovery coverage.
      >
      > Restore behavior differs across workloads. SharePoint site and OneDrive account recovery can roll back content, while Exchange recovery supports mailbox items; restore destinations and available recovery points need to match the incident. Version history and Purview retention have different purposes and recovery scopes. Microsoft Entra Backup and Recovery Premium is also enabled through Microsoft 365 Backup but remains a separate directory-recovery capability with its own limits. Business recovery still includes authorized access, data validation and dependent services.
      > Source: [Microsoft 365 Backup](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)

    - Immutable recovery points {#immutable-backups}
      > Message: Immutable recovery points preserve restoration options by restricting destructive changes to protected backup history.
      > Fact: Protected history: block operations that would remove recovery points during their protected period.
      > Fact: Azure Backup immutable vaults: apply supported vault-level protection to recovery data.
      > Fact: Irreversible locking: prevent later disabling of immutability after its operating impact is understood.
      > Fact: Recovery access controls: combine preserved copies with trusted identities authorized to restore them.
      > An attacker or mistaken administrator can undermine recovery by deleting its history. Immutability restricts destructive operations for a defined protection period. Soft delete addresses recovery after deletion and is a complementary mechanism, not the same control.
      >
      > Azure Backup vault immutability can be enabled and then locked; locking is irreversible. The protection can follow policy retention or a configured duration. Operational backups are outside this vault-immutability scope, and write-once storage backing has region and workload distinctions even when locked protection is enforced by the service. These details belong in design decisions, alongside capacity and retention needs. Trusted identity access remains necessary to restore preserved data.
      > Source: [Immutable vault protection and locking behavior](https://learn.microsoft.com/en-us/azure/backup/backup-azure-immutable-vault-concept)

    - Version history {#versioning}
      > Message: Version history makes everyday content recovery easier by retaining earlier states of individual items.
      > Fact: Item history: inspect earlier versions to understand how content changed.
      > Fact: Previous-version restore: undo unwanted edits without rebuilding the entire service.
      > Fact: SharePoint and OneDrive: use supported item or file history for operational recovery.
      > Fact: Layered protection: combine version limits and retention decisions with broader backup needs.
      > Version history records earlier states of an item or file. Users can inspect a previous version or restore it when an edit was mistaken or content was damaged. In SharePoint and OneDrive, restoring an earlier version makes that version the current one, supporting focused recovery rather than a whole-site rollback.
      >
      > Available history depends on configured version limits and the item's continued accessibility. Shared permissions, service dependencies and retention behavior affect what can be recovered. Backup planning addresses broader loss scenarios and recovery scope, while retention policies address how long information must remain. These mechanisms complement item-level history rather than being interchangeable.
      > Source: [SharePoint version history scope and limits](https://learn.microsoft.com/en-us/sharepoint/version-overview)
      > Source: [Compare with Microsoft 365 Backup recovery scope](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)

  - Identity recovery {#identity-recovery}
    > Message: Identity recovery restores the trusted access that administrators and dependent services need to recover safely.
    > Fact: Emergency access: retain a usable administrative path when normal authentication is impaired.
    > Fact: Directory configuration recovery: restore supported objects, properties and access relationships.
    > Fact: Trusted administration: establish safe identities and credentials when production access is compromised.
    > Fact: Dependency exercises: test recovery-tool permissions and service authentication before reconnection.
    > Application data cannot support recovery if administrators cannot authenticate or services cannot obtain the access they need. Identity recovery covers both an emergency operating path and restoration of relevant identity configuration. The recovery tools themselves may depend on the identity system affected by the incident, creating a circular dependency unless an alternative is prepared.
    >
    > After compromise, the team must establish trusted administrative identities and credentials rather than reuse an unsafe access path. Microsoft Entra Backup and Recovery contributes restoration of supported directory objects and properties, not the entire tenant, all credentials or every workload setting. Exercises test actual permissions, identity dependencies and approvals. Restoring an object is one step toward cyber recovery; trusted operation and authorized reconnection require separate validation.
    > Source: [Entra Backup and Recovery scope and limitations](https://learn.microsoft.com/en-us/entra/backup/overview)

    - Microsoft Entra Backup and Recovery {#entra-backup}
      > Message: Microsoft Entra Backup and Recovery helps reverse damaging directory changes by restoring supported identity objects to an earlier state.
      > Fact: Automatic directory backups: retain earlier states of supported Entra objects and properties.
      > Fact: Difference reports: compare current configuration with a backup before choosing recovery scope.
      > Fact: Selective recovery: restore supported object types or specific objects and review recovery history.
      > Fact: Standard and Premium plans: choose recovery history and performance appropriate to identity recovery needs.
      > The service restores supported Microsoft Entra directory objects after accidental changes or compromise. Difference reports identify changed attributes and links so an administrator can decide which objects to recover. Supported scope includes selected identity and policy objects; it is not a full tenant or workload backup.
      >
      > Standard is included with Entra ID P1 or P2 and retains up to seven days of daily backups. Premium, documented as preview, is consumption-based, retains up to thirty days and reduces initial report and recovery preparation time. Workforce tenants, appropriate roles and plan prerequisites apply. Hard-deleted objects cannot be recreated through this recovery capability, and objects managed in on-premises Active Directory require a separate recovery approach. Trusted emergency access and service validation remain part of the wider identity recovery plan.
      > Source: [Entra Backup and Recovery](https://learn.microsoft.com/en-us/entra/backup/overview)

  - Cyber recovery {#cyber-recovery}
    > Message: Cyber recovery restores a usable business service while rebuilding trust after malicious compromise.
    > Fact: Investigation and containment: establish incident scope and preserve evidence before deciding how to recover.
    > Fact: Trusted administration: recover through safe identities, credentials and an operating path separate from compromised production.
    > Fact: Isolated restoration and validation: select recovery points, check data and application behavior, and control reconnection.
    > Fact: Rehearsed business recovery: name security and business approvers and measure the complete path against RTO.
    > Cyber recovery differs from routine outage recovery because an earlier state may contain attacker access or persistence. Security operations supplies investigation and containment evidence; available Defender XDR incident context and Sentinel telemetry help establish scope only within onboarded coverage and retained records. Secure coordination and evidence preservation support the authorized responders and service owners who decide when recovery can begin.
    >
    > Trusted administrative access is a prerequisite. The recovery team needs safe identities, credentials and necessary identity configuration when normal administrators or production systems are compromised. Entra Backup and Recovery can restore supported directory objects and properties, not the whole tenant or a guarantee of trusted permissions. Recovery-point selection also uses incident evidence: a point before observed encryption can still contain an earlier compromise.
    >
    > Azure Backup and Microsoft 365 Backup provide different supported recovery mechanisms, destinations and prerequisites. A suitably isolated recovery environment, data integrity checks and application validation must be designed separately; neither product supplies a universal clean room or certifies attacker eviction. Named security and business owners assess residual risk, required access and dependencies before controlled reconnection, followed by monitoring for renewed compromise.
    >
    > Exercises rehearse investigation-informed decisions, trusted administration, restoration, validation, reconnection and business approval. Recovery time objective (RTO) comparison uses elapsed time from the agreed service-disruption start to approved usable service, including investigation, containment and decision delays during that interval—not just restore-job duration.
    > Source: [Microsoft ransomware response and recovery guidance](https://learn.microsoft.com/en-us/defender-xdr/playbook-responding-ransomware-m365-defender)
    > Source: [Entra directory recovery scope](https://learn.microsoft.com/en-us/entra/backup/overview)
    > Source: [Azure Backup workload scope](https://learn.microsoft.com/en-us/azure/backup/backup-overview)
    > Source: [Microsoft 365 Backup workload scope](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)

  - Disaster recovery {#disaster-recovery}
    > Message: Disaster recovery provides an ordered path back to usable service when normal resilience cannot absorb a disruption.
    > Fact: Business recovery targets: design restoration around acceptable downtime and data loss.
    > Fact: Replication and restoration: use Site Recovery or service-native data recovery where each is supported.
    > Fact: Dependency sequencing: prepare identity, networking, state and destination capacity together.
    > Fact: Failover and failback: rehearse activation, service validation and the controlled return to normal operation.
    > Disaster recovery addresses disruption beyond the service's normal ability to continue operating. Recovery time objective (RTO) sets the restoration-time target; recovery point objective (RPO) sets acceptable data loss. Detection and decision time consume the same recovery window as technical restoration, so the complete service sequence matters.
    >
    > Azure Site Recovery can replicate and orchestrate failover for supported infrastructure, while managed data services use their own replication and recovery mechanisms. The destination also needs authentication, network paths, capacity and usable application state. Failback—the return to the normal operating location—requires its own data and routing decisions. Exercises validate these dependencies and business acceptance rather than only showing that a secondary component starts.
    > Source: [Plan disaster recovery against business objectives](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)

    - Azure Site Recovery {#site-recovery}
      > Message: Azure Site Recovery prepares supported infrastructure to run from a recovery location when the primary location fails.
      > Fact: Continuous replication: maintain recovery copies for supported virtual-machine and infrastructure scenarios.
      > Fact: Recovery orchestration: coordinate failover and the sequence in which dependent workloads return.
      > Fact: Test failover: validate recovery behavior and dependencies without treating replication health as application readiness.
      > Fact: Failback planning: prepare the controlled return of workloads and traffic to normal operation.
      > Azure Site Recovery supports disaster recovery through replication, failover and failback for documented infrastructure scenarios, including supported Azure and on-premises machines. Its role differs from Azure Backup: replication prepares an alternate execution path, while backups preserve historical recovery states.
      >
      > A recovery plan must account for application state, identity, network connectivity and destination capacity. Test failover validates whether recovered workloads can actually serve the application, using a test design that protects production. The result is measured against service recovery time and data-loss objectives. Managed PaaS services require their own documented recovery capabilities; Site Recovery is not a universal failover layer for every Azure service.
      > Source: [Azure Site Recovery](https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-overview)

    - PaaS data replication {#data-replication}
      > Message: PaaS data replication keeps an alternate data copy ready so applications can continue or recover after a data-service failure.
      > Fact: Service-native replication: use the managed data service's supported redundancy and failover model.
      > Fact: Consistency and replication lag: understand which updates the recovery copy contains.
      > Fact: Application reconnection: restore endpoints, authorization and usable transactions after failover.
      > Fact: Historical backups: retain earlier states for corruption or deletion that replication may propagate.
      > Platform as a service (PaaS) data services manage replication differently, so the recovery design starts with the selected service's supported behavior. Replication keeps copies aligned; its consistency model and lag determine which writes may be present after failover and therefore influence the recovery point objective.
      >
      > The application must connect to the selected copy with valid authorization and compatible consistency expectations. For example, a healthy replica cannot restore order processing if the application still points at the unavailable endpoint. Exercises validate the actual transaction path. Because replication may also copy unwanted deletion or corruption, historical backups provide a complementary recovery path rather than another name for the same mechanism.
      > Source: [Replication, availability, and recovery distinctions](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)

    - Recovery exercises {#recovery-exercises}
      > Message: Recovery exercises show whether people, dependencies and recovery tools can restore an accepted business service in time.
      > Fact: Restore and failover rehearsal: test backup restoration and disaster-recovery activation as distinct paths.
      > Fact: Business-service validation: check data integrity, identity, networking and usable application behavior.
      > Fact: Cyber-recovery decisions: rehearse trusted administration, isolation, reconnection and security/business approval.
      > Fact: Measured improvement: compare elapsed recovery and data loss with objectives and close owned findings.
      > A recovery exercise starts with a disruption scenario and an observable business outcome. Backup restoration tests historical data recovery; Site Recovery test failover tests a supported alternate infrastructure path. Both need permissions, dependencies, application checks and a planned return to normal operation, with safeguards that keep the exercise from disrupting production.
      >
      > Recovery time objective (RTO) and recovery point objective (RPO) provide acceptance targets for time and data loss. Cyber recovery additionally rehearses investigation-informed recovery-point selection, trusted administration, isolated restoration, validation and controlled reconnection with named security and business approvers. The clock runs from the agreed service-disruption start to approved usable service, including investigation, containment and decision delays during that interval.
      >
      > Findings become improvements when owners resolve failed assumptions and demonstrate the correction. Runbooks, access arrangements and recovery plans need those lessons before the next exercise, rather than a test-completed record alone.
      > Source: [Reliability testing and recovery validation](https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy)

  - Application resiliency {#application-resiliency}
    > Message: Application resiliency contains expected failures so users can keep completing important work.
    > Fact: Availability zones and multi-region design: separate failures at the scale justified by business criticality.
    > Fact: Health-based routing: send new traffic to destinations able to serve the intended work.
    > Fact: Retry, circuit breakers and isolation: absorb transient faults without spreading dependency failures.
    > Fact: Resilience testing: verify continued service or predictable degradation across the complete workload.
    > Resiliency starts with the user outcome that must survive a failure. Zone distribution addresses failures within a region; multi-region design addresses larger location failures with additional state, capacity and operating complexity. Health-based routing helps only when the alternate application and its dependencies are ready.
    >
    > Application-level controls also matter. Bounded retries may absorb temporary faults, while circuit breakers stop repeated calls to a failing dependency and isolation limits the resources it can consume. Graceful degradation preserves essential functions when optional ones fail. For example, an ordering service might continue checkout while recommendations are unavailable. Tests need to include identity and security dependencies in the real request path, not only individual infrastructure resources.
    > Source: [Reliability design principles](https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles)

    - Availability zones {#availability-zones}
      > Message: Availability zones reduce the impact of a datacenter failure by separating supported workload components within a region.
      > Fact: Fault separation: distribute service components across distinct locations in one Azure region.
      > Fact: Zonal placement: select a zone for resources whose placement and redundancy the workload manages.
      > Fact: Zone redundancy: use supported service configurations that distribute resources across zones.
      > Fact: End-to-end availability: align application state, dependencies and failover behavior with the zone design.
      > Availability zones provide separation within an Azure region. Their purpose is to keep a local datacenter problem from removing every instance of a critical component. The outcome depends on the chosen service and configuration, not simply on the region having zones.
      >
      > A zonal resource is placed in a particular zone; a zone-redundant service configuration distributes across zones according to that service's design. Application replicas, data availability and dependent identity or networking paths must fit the arrangement. Service and tier support differ. Regional failure remains a separate scenario for multi-region design, while recovery exercises establish whether the complete service behaves as intended after a zone failure.
      > Source: [Availability zone architecture and service support](https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview)

    - Multi-region design {#multi-regional-deployments}
      > Message: Multi-region design gives a critical service another operating location when a regional disruption exceeds local resilience.
      > Fact: Regional failure separation: place usable service capacity beyond one region's failure boundary.
      > Fact: State and identity readiness: prepare data, authorization and dependencies in the destination.
      > Fact: Global routing: direct users to ready regional applications with mechanisms such as Azure Front Door.
      > Fact: Recovery tradeoffs: balance activation time, data loss, cost and operating complexity through exercises.
      > A second region is useful when it can perform the business work lost in the first. That requires more than duplicated compute: data state, identities, network paths and sufficient capacity must be available together. The required recovery speed determines how much readiness must exist before disruption and how much activation work can remain.
      >
      > Azure Front Door can route supported HTTP traffic using origin health, but it does not recover the backend's stateful dependencies. A healthy endpoint that cannot authenticate users or process transactions is not a ready regional service. Exercises measure user-visible recovery, including failover decisions and dependencies. For AI workloads, alternate routing may also change model behavior or processing constraints, so regional readiness includes those application requirements.
      > Source: [Multi-region architecture tradeoffs](https://learn.microsoft.com/en-us/azure/well-architected/reliability/regions-availability-zones)

    - Health-based routing {#health-routing}
      > Message: Health-based routing keeps users away from failed destinations by turning meaningful service checks into traffic decisions.
      > Fact: Readiness probes: measure whether a destination can perform the intended service, not just answer a request.
      > Fact: Alternate capacity: keep another destination ready with working state and dependencies.
      > Fact: Azure Front Door: use HTTP(S) origin routing for supported web applications.
      > Fact: Azure Traffic Manager: use DNS-based endpoint selection with client caching in the recovery model.
      > Health-based routing directs new traffic according to an explicit health signal. A process can respond while its required database or authentication path is failing, so a useful probe represents readiness to serve the relevant work. The alternate destination must not simply share the same failed dependency.
      >
      > Azure Front Door and Azure Traffic Manager implement different routing mechanisms. Front Door is an HTTP(S) entry point that routes requests to origins; Traffic Manager returns DNS-based endpoint choices. DNS time to live and client caching affect how quickly clients change destinations. Neither mechanism creates recoverable application state. Tests therefore combine probe behavior, destination readiness and observed user recovery.
      > Source: [Front Door routing and origin health](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-overview)
      > Source: [Traffic Manager DNS routing and endpoint health](https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-overview)

      - Azure Front Door {#front-door}
        > Message: Azure Front Door provides a global web entry point that helps users reach healthy application origins.
        > Fact: Global HTTP(S) delivery: provide a common entry point for distributed web applications and content.
        > Fact: Origin health and routing: steer supported requests toward available application destinations.
        > Fact: Web Application Firewall (WAF): apply web-request inspection on the Front Door path.
        > Fact: Backend readiness: coordinate origin access, application authorization and data recovery with routing.
        > Azure Front Door is a global HTTP(S) application delivery service using Microsoft's edge network. It gives distributed web applications a common entry point and uses origin health in routing decisions. The origin is the application destination that handles a request, so meaningful health checks must reflect the service users need.
        >
        > A Front Door Web Application Firewall (WAF) policy can inspect supported requests passing through that entry path. Origin access controls and application authorization remain separate responsibilities. Likewise, routing to another region cannot reconstruct database state or supply missing identity dependencies. Multi-region design must prepare the backend and its stateful services before directing users there.
        > Source: [Azure network security and load balancing](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)

      - Azure Traffic Manager {#traffic-manager}
        > Message: Azure Traffic Manager uses DNS to direct clients toward available service endpoints across locations.
        > Fact: DNS-based selection: return an endpoint according to the configured traffic-routing method.
        > Fact: Endpoint monitoring: use health checks to avoid selecting failed destinations.
        > Fact: Azure and external endpoints: support distributed applications beyond a single hosting location.
        > Fact: Client-aware recovery: account for DNS caching, time to live and ready alternate services.
        > Traffic Manager is a DNS-based traffic distribution service. It selects a public-facing endpoint during name resolution; clients then connect to that destination. Health monitoring and routing methods influence the answer. Unlike Azure Front Door, it is not an HTTP reverse proxy carrying each application request.
        >
        > This mechanism makes client behavior part of failover timing. A resolver or client can retain an earlier DNS answer until its cache expires, and an established connection may continue using its existing endpoint. Recovery testing therefore observes actual client access, not only the probe interval. The selected destination still needs application capacity, state and authorization to provide useful service.
        > Source: [Azure network security and load balancing](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
        > Source: [Traffic Manager DNS routing and endpoint health](https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-overview)

    - Retry & isolation {#retry-isolation}
      > Message: Retry and isolation patterns absorb temporary faults without turning one failing dependency into a wider outage.
      > Fact: Timeouts and bounded retries: limit waiting and retry effort within the user's response budget.
      > Fact: Backoff and circuit breakers: reduce repeated pressure on a dependency that needs time to recover.
      > Fact: Resource isolation: limit the concurrency and capacity a failing dependency can consume.
      > Fact: Duplicate-safe operations: reconcile uncertain outcomes before repeating consequential work.
      > A transient fault is a temporary failure that may succeed on a later attempt. Retries help only when the number of attempts, elapsed time and load are bounded. Backoff spaces attempts; a circuit breaker temporarily stops calls to a persistently failing dependency. Isolation limits the resources that dependency can exhaust, allowing unrelated work to continue.
      >
      > A timeout means the caller did not receive a result, not necessarily that the operation failed. For example, a payment could complete before its response is lost. Repeating it safely requires duplicate-safe semantics, such as a stable operation identifier, or reconciliation of the uncertain outcome. Alternate routing also needs compatible behavior: a successful response from another service or model is not automatically equivalent to the original result.
      > Source: [Transient fault handling, retries, and dependency failures](https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults)

    - Resilience testing {#resilience-testing}
      > Message: Resilience testing reveals whether a service keeps its promised behavior when components or dependencies fail.
      > Fact: Failure hypotheses: state which user outcome should survive a specific fault.
      > Fact: Controlled fault injection: introduce approved failures with clear scope, abort criteria and rollback.
      > Fact: Service observability: measure transactions and degradation rather than just fault execution.
      > Fact: Recovery learning: turn failed assumptions into owned changes and separate restore exercises.
      > A resilience test asks a specific question, such as whether checkout remains usable when an optional dependency fails. Its acceptance criteria describe observable service behavior: successful transactions, bounded latency or predictable degradation. Telemetry establishes the result; completing the fault-injection command is only evidence that the stimulus ran.
      >
      > Approved scope, safety boundaries, abort criteria and rollback protect the environment under test. Azure Chaos Studio supplies supported fault-injection mechanisms, while runbooks define operating authority and response. Resilience tests examine behavior through faults; backup restoration and disaster-recovery activation still need their own recovery exercises. Findings feed architecture and operating improvements with named owners.
      > Source: [Chaos Studio experiments and fault injection](https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-overview)

      - Azure Chaos Studio {#chaos-studio}
        > Message: Azure Chaos Studio makes controlled failure scenarios repeatable so teams can evaluate application resilience.
        > Fact: Managed fault injection: simulate supported resource and dependency failures.
        > Fact: Workspaces and Scenarios: scope resources and run outage patterns with the current resource model.
        > Fact: Scenario reports and monitoring: compare injected faults with the application's actual service behavior.
        > Fact: Controlled execution: constrain permissions, blast radius and stopping conditions for each test.
        > Azure Chaos Studio is a managed resilience-testing service. Its current Workspaces resource model discovers resources in a defined scope and runs Scenarios representing outage patterns. Scenario reports record what happened, while application monitoring establishes whether the service met its acceptance criteria.
        >
        > For example, a zone-failure scenario can test whether a critical transaction continues through the remaining application paths. The test needs an approved environment, appropriate resource permissions, bounded impact and a way to stop and recover. Available scenarios and supported resources determine what can be injected. Experiments (classic) is the legacy resource model being replaced by Workspaces; existing test designs should distinguish these models rather than assume every fault uses the same setup.
        > Source: [Azure Chaos Studio](https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-overview)

  - Operational reliability {#processes}
    > Message: Operational reliability keeps services dependable by connecting user-focused measurement, safe change and accountable response.
    > Fact: SLOs and error budgets: define acceptable user-facing reliability and use it to balance delivery with stability.
    > Fact: Service observability: connect metrics, logs and traces to customer impact and investigation.
    > Fact: Safe releases: limit change-related failures through tested, staged deployment and recovery paths.
    > Fact: Incident runbooks and learning: give responders clear authority and turn incidents into verified improvements.
    > Reliable architecture needs a reliable operating process. Service-level objectives (SLOs) express what users should experience; error budgets make the tolerated shortfall explicit. Observability supplies evidence about that experience and helps responders identify which dependencies need attention.
    >
    > Safe releases use review, tests and progressive exposure to reduce change risk. When service fails, incident runbooks connect responders to escalation, communication and recovery decisions, including alternatives when normal automation is unavailable. Post-incident learning then changes the design or process and verifies the improvement. Together these practices make redundancy useful in day-to-day service delivery rather than treating availability as an infrastructure purchase.
    > Source: [Operational excellence principles and practices](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/principles)

    - SLOs & error budgets {#sre}
      > Message: SLOs and error budgets turn user expectations into evidence for balancing new features with service stability.
      > Fact: Service-level indicators (SLIs): measure successful user outcomes, such as timely completed transactions.
      > Fact: Service-level objectives (SLOs): set the target and assessment period for those indicators.
      > Fact: Error budgets: make the permitted shortfall from the target explicit.
      > Fact: Reliability-led delivery: use budget consumption to prioritize investigation, safer releases or reliability work.
      > Site reliability engineering (SRE) connects engineering decisions to measurable service behavior. A service-level indicator (SLI) measures a chosen outcome, such as the proportion of checkout requests completed successfully within an agreed time. Its service-level objective (SLO) sets the target over a defined period; the indicator and period give the error budget its meaning.
      >
      > An error budget is the tolerated unreliability associated with that objective. Consuming it quickly signals a need to investigate and reconsider change risk rather than treating every release as equally safe. Observability supplies the measurements and safe-release processes act on them. Recovery time and recovery point objectives address restoration and data loss after disruption, not the same question as an availability or latency SLO.
      > Source: [Reliability targets and business requirements](https://learn.microsoft.com/en-us/azure/well-architected/reliability/metrics)

    - Service observability {#service-observability}
      > Message: Service observability helps teams explain user impact and find the failing dependency quickly enough to act.
      > Fact: Metrics, logs and traces: connect service trends, detailed events and the path of a request.
      > Fact: User-facing signals: measure critical transactions and latency against reliability objectives.
      > Fact: Azure Monitor and Service Health: combine workload telemetry with relevant platform context.
      > Fact: Actionable alerts: route meaningful symptoms to responders with a clear investigation and recovery path.
      > Observability makes internal service behavior understandable from its outputs. Metrics show trends and rates; logs record events; traces connect the steps of a request across dependencies. Together they help distinguish a slow database from an application error or an authentication failure affecting the same user transaction.
      >
      > Azure Monitor supports workload telemetry collection and analysis, while Azure Service Health adds relevant Azure incident and maintenance information. Platform context complements, rather than replaces, evidence of actual customer impact. Service-level objectives identify important signals, and runbooks connect alerts to accountable responders. Collection, retention and access choices should support those decisions instead of accumulating telemetry without an operating purpose.
      > Source: [Azure Monitor telemetry, alerts, and investigation](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)

      - Azure Monitor {#azure-monitor}
        > Message: Azure Monitor brings application and infrastructure telemetry together to explain service health and guide response.
        > Fact: Unified telemetry: collect and analyze metrics, logs, traces and events from supported cloud and hybrid environments.
        > Fact: Application Insights: investigate application requests, performance and dependency behavior.
        > Fact: Operational analysis: use related telemetry to connect resource symptoms with user-facing problems.
        > Fact: Alerting and response: turn selected health conditions into notifications and an owned investigation path.
        > Azure Monitor is Microsoft's observability service for supported cloud and hybrid resources. It brings metrics, logs, traces and events into a common analysis environment. Application Insights supplies application-focused visibility, helping teams relate a slow or failing request to dependencies rather than viewing each resource in isolation.
        >
        > Useful coverage depends on instrumentation and collection configuration. The operating design determines which signals are retained, who can query them, how costs are controlled and which alerts need action. The same discipline applies to AI applications and agents: supported monitoring still needs appropriate telemetry. Service-level objectives and runbooks give the collected evidence a practical response purpose.
        > Source: [Azure Monitor](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)

      - Azure Service Health {#service-health}
        > Message: Azure Service Health gives responders relevant Azure incident and maintenance context for faster operational decisions.
        > Fact: Personalized service health: identify Azure service issues relevant to the services and regions in use.
        > Fact: Planned maintenance and advisories: prepare for changes that may affect availability.
        > Fact: Health alerts: notify the responsible team about relevant platform events.
        > Fact: Workload correlation: combine platform context with Azure Monitor evidence of actual user impact.
        > Azure Service Health provides information about current and upcoming Azure issues, including incidents, planned maintenance and advisories. Its personalized service view is more relevant to an organization's Azure use than a global public status page alone. Notifications help the right operating team notice events that may affect service.
        >
        > Platform information is context for an investigation, not a direct measurement of an application's business outcome. A workload can fail for reasons unrelated to a provider incident, or remain usable during one because its resilience works. Combining Service Health with application and resource telemetry helps responders distinguish these cases and choose an appropriate communication or recovery action.
        > Source: [Azure Service Health](https://learn.microsoft.com/en-us/azure/service-health/overview)

    - Safe releases {#devops}
      > Message: Safe releases reduce change-related outages by exposing problems early and limiting how many users a faulty change can affect.
      > Fact: Reviews and automated tests: detect defects before deployment and retain evidence of the approved change.
      > Fact: Staged deployment: expose a small scope first and expand only when health signals support it.
      > Fact: Rollback and recovery: prepare a workable response when code, configuration or data changes fail.
      > Fact: GitHub Actions and Azure Pipelines: automate repeatable delivery with protected deployment authority.
      > A release changes a running service, so safety includes the path into production and the response if behavior degrades. Reviews and tests reduce known defects; staged deployment limits exposure while telemetry checks the real service outcome. Expansion should follow evidence rather than treating a completed deployment as the success criterion.
      >
      > Rollback needs a compatible previous state and a plan for data or configuration changes that cannot simply be reversed. GitHub Actions and Azure Pipelines can implement repeatable workflows, while DevSecOps adds security checks and policy evidence. For AI applications, the release boundary also includes prompts, model versions and tools. These practices make change traceable and recoverable rather than equating DevOps with a particular delivery product.
      > Source: [Safe deployments, progressive exposure, and rollback](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)

      - GitHub Actions {#github-actions}
        > Message: GitHub Actions makes repository changes repeatably buildable, testable and deployable through event-driven workflows.
        > Fact: Repository events: start validation or delivery when relevant changes, pull requests or other events occur.
        > Fact: Jobs and runners: execute repeatable build, test and deployment work on configured environments.
        > Fact: Release evidence: connect a source revision to its validation results and deployment workflow.
        > Fact: Protected authority: separate untrusted validation from credentials and approvals that can change production.
        > GitHub Actions is a continuous integration and continuous delivery (CI/CD) platform. Workflows respond to repository events and contain jobs that execute on runners. This lets a team validate a pull request consistently and carry an identified source revision through a reviewed release path.
        >
        > A workflow executes with the authority supplied by its identities, runner environment and credentials. Validation of an untrusted change should not acquire production deployment authority. Protected environments, approval boundaries and controlled runner access make automation part of safe release design. The same delivery approach can validate policy-as-code, but deployment safeguards come from the configured workflow and operating controls rather than from automation alone.
        > Source: [Microsoft guidance for safe deployment pipelines](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
        > Source: [GitHub Actions](https://docs.github.com/en/actions/about-github-actions/understanding-github-actions)

      - Azure Pipelines {#azure-pipelines}
        > Message: Azure Pipelines automates repeatable build, test and release work within an Azure DevOps delivery process.
        > Fact: Continuous integration: build and test changes consistently before they reach a running service.
        > Fact: Release workflows: carry validated artifacts through the required deployment stages.
        > Fact: Agents and service connections: separate where work executes from the authority used to reach deployment targets.
        > Fact: Approvals and protected access: constrain production changes to the intended release process.
        > Azure Pipelines combines continuous integration, testing and delivery in Azure DevOps. A pipeline automates repeatable tasks so a release can use identified artifacts and known validation results rather than manually rebuilding a deployment. It supports applications hosted in the cloud or on-premises and can also deliver reviewed policy-as-code changes.
        >
        > Agents execute the work; service connections provide access to external targets. Their permissions, credentials and execution environments therefore belong to the release security boundary. Environment approvals and protected connections help separate validation from production authority. Workload identity design can reduce credential exposure where supported, while the pipeline still needs least privilege and an owned response when deployment or validation fails.
        > Source: [Azure Pipelines](https://learn.microsoft.com/en-us/azure/devops/pipelines/get-started/what-is-azure-pipelines)

    - Incident runbooks {#incident-runbooks}
      > Message: Incident runbooks help responders make coordinated decisions when service disruption makes normal working assumptions unreliable.
      > Fact: Roles and escalation: identify incident command, decision authority and specialist support.
      > Fact: Evidence and communication: preserve useful observations and keep responders and business owners aligned.
      > Fact: Containment and recovery: coordinate actions that limit harm with approvals to restore and reconnect service.
      > Fact: Manual alternatives and learning: retain usable procedures when automation fails and improve them after incidents.
      > A runbook connects a recognizable incident condition to actions, owners and decision points. It identifies who can declare an incident, authorize consequential changes, communicate impact and approve recovery. Security and service operations need the same command structure when, for example, network isolation protects evidence but blocks restoration traffic.
      >
      > Procedures must remain reachable and executable when normal tools are unavailable or compromised. Manual alternatives and secure coordination reduce reliance on the affected service. Recovery decisions include validation and business acceptance, not only restarting components. Exercises and post-incident reviews reveal obsolete assumptions; runbook updates then need verification so future responders inherit a workable process.
      > Source: [Design an incident management process](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/incident-response)

- Security operations {#security-operations}
  > Message: Security operations turns scattered signals into coordinated action that limits attacks and reduces future exposure.
  > Fact: Attack correlation and SIEM hunting: connect observations across systems to establish incident scope.
  > Fact: Response automation: make repeatable investigation and containment steps faster under defined authority.
  > Fact: Exposure prioritization: direct preventive fixes toward the assets and attack opportunities that matter most.
  > Fact: Analysts and assisted workflows: use AI to accelerate evidence work while retaining incident ownership and recovery decisions.
  > Security operations links detection, investigation, response and prevention. Correlation connects related alerts into an attack story; security information and event management (SIEM) extends analysis across collected Microsoft and non-Microsoft telemetry, while hunting tests questions that existing detections may not answer. Exposure context directs improvement work before the next incident.
  >
  > Automation and AI assistance can accelerate selected tasks, but need scoped permissions, reviewable evidence and accountable owners. Analysts distinguish observations from inferred conclusions and verify that response achieved its intended security state. Products contribute available evidence within their supported, onboarded coverage and retained records.
  >
  > Containment and business recovery require coordination: isolating a system can also block restoration. Incident runbooks establish command, evidence preservation, communications and approval to begin recovery. Cyber recovery then adds trusted administration, isolated restoration, validation and a separate authorized reconnection decision. Neither a detection nor a successful restore supplies business approval.
  > Source: [Microsoft Sentinel and Defender XDR](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)

  - Correlate attacks {#correlate-attacks}
    > Message: Attack correlation connects separate observations so investigators can understand the scope and progression of one compromise.
    > Fact: Shared entities and timing: relate account, device, email and application observations.
    > Fact: Incident context: investigate connected activity instead of repeatedly triaging isolated alerts.
    > Fact: Microsoft Defender XDR: correlate supported evidence across onboarded Defender products.
    > Fact: Microsoft Sentinel: extend the investigation with broader configured telemetry and clear incident ownership.
    > An attack can cross systems that generate different alerts. For example, a phishing message, suspicious sign-in and device process may be related stages rather than three independent problems. Correlation uses their shared context to help investigators assess scope, sequence and response priorities; the relationship remains an investigative interpretation supported by evidence.
    >
    > Microsoft Defender XDR connects supported Defender signals, while Microsoft Sentinel can add broader Microsoft and non-Microsoft telemetry. Their supported integration links incident work, but connector coverage, permissions and incident ownership need explicit design. Duplicate records can confuse an investigation, and missing sensors leave gaps. The goal is a clearer attack narrative and coordinated action, not simply more alerts in one queue.
    > Source: [SIEM and XDR integration and responsibilities](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)

    - Microsoft Defender XDR {#defender-xdr}
      > Message: Microsoft Defender XDR connects evidence across security domains so teams can investigate and respond to a coordinated attack.
      > Fact: Cross-domain incidents: relate endpoint, identity, email and application detections into an attack narrative.
      > Fact: Investigation context: follow affected accounts, devices and activity across supported Defender evidence.
      > Fact: Coordinated response: use supported investigation and response capabilities within the incident workflow.
      > Fact: Microsoft Sentinel integration: bring supported Defender incident context into a broader SIEM investigation.
      > Extended detection and response (XDR) joins security evidence across domains. Microsoft Defender XDR combines supported signals from products including Defender for Endpoint, Defender for Office 365, Defender for Identity and Defender for Cloud Apps. A hypothetical phishing attack may lead to credential misuse, a suspicious device process and access to cloud data; the connected incident helps investigators follow that progression.
      >
      > The contributing products supply different parts of the picture. Endpoint evidence explains device activity; email and collaboration evidence shows delivery and related detections; identity evidence links account behavior; Cloud Apps evidence adds supported software as a service (SaaS) activity. Sensors, configuration and onboarding determine available coverage. Coordinated response uses the supported capabilities and authority for those products, while Microsoft Sentinel extends investigation with other configured sources through security information and event management (SIEM).
      > Source: [Sentinel and Defender XDR integration](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)

  - SIEM & hunting {#siem-hunting}
    > Message: SIEM and threat hunting reveal suspicious activity across systems by turning retained security events into testable investigations.
    > Fact: Security information and event management (SIEM): bring heterogeneous telemetry into a common analysis workflow.
    > Fact: Detection analytics: identify patterns that need investigation across collected events.
    > Fact: Threat hunting: test hypotheses about activity that existing alerts may have missed.
    > Fact: Microsoft Sentinel: implement supported collection, analytics and hunting with deliberate coverage and retention.
    > Security information and event management (SIEM) centralizes security telemetry and analysis across different systems. Analytics look for patterns that warrant investigation. Threat hunting starts with a question or hypothesis and searches for supporting or contradictory evidence, rather than waiting for an existing rule to raise an alert.
    >
    > For example, a hunter might examine whether a suspicious account accessed other systems during a defined period. The conclusion depends on which events, details and time range were collected and retained. An empty result can be inconclusive when coverage is missing. Microsoft Sentinel supports these workflows, while audit and legal investigation have additional preservation and evidence requirements; a SIEM is not an interchangeable eDiscovery system.
    > Source: [Sentinel data, analytics, hunting, and response](https://learn.microsoft.com/en-us/azure/sentinel/overview)

    - Microsoft Sentinel {#sentinel}
      > Message: Microsoft Sentinel brings diverse security data into one detection, hunting and response workflow.
      > Fact: Data connectors: collect configured Microsoft and non-Microsoft security telemetry.
      > Fact: Security analytics and hunting: find suspicious patterns and investigate hypotheses across retained data.
      > Fact: Defender XDR context: connect supported cross-domain incidents with the broader SIEM investigation.
      > Fact: Automation and playbooks: route repeatable response work through configured rules and authorized workflows.
      > Microsoft Sentinel is a cloud-native security information and event management (SIEM) solution. Connectors bring selected sources into security analytics and hunting. This helps an investigator relate evidence across environments rather than examining each source in a separate tool. The investigation's usefulness depends on source coverage, event detail and retention.
      >
      > Supported Defender XDR integration connects incidents and related evidence with broader SIEM work. Automation rules and Azure Logic Apps playbooks can implement selected response steps, with scoped permissions and appropriate approvals. Ingestion, retention, cost and incident ownership are design choices, not incidental settings. Existing telemetry sources, including relevant AI-use signals where configured, contribute only the records actually available.
      > Source: [Sentinel and Defender XDR](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)
      > Source: [Microsoft Sentinel analytics and hunting overview](https://learn.microsoft.com/en-us/azure/sentinel/overview)

  - Response automation {#response-automation}
    > Message: Response automation reduces repetitive incident work while making actions, authority and outcomes traceable.
    > Fact: Repeatable response steps: automate enrichment, routing and supported containment actions.
    > Fact: Sentinel rules and playbooks: connect incident conditions to reviewed executable workflows.
    > Fact: Scoped permissions and approvals: separate evidence gathering from consequential changes.
    > Fact: Outcome verification: record partial success, reconcile uncertain actions and confirm the intended security state.
    > Response automation turns known investigation and response steps into executable workflows. Microsoft Sentinel automation rules can trigger playbooks, which use Azure Logic Apps workflows and integrations. For example, a workflow can gather incident context and route work to the responsible team before an authorized containment step.
    >
    > The workflow's identity should have only the permissions needed, and consequential changes need the appropriate approval boundary. An action can partly succeed or time out after taking effect, so execution evidence must record what changed and what remains uncertain. Recovery before retrying includes reconciling actual state to avoid repeating harmful operations. Verification tests the intended security outcome, while runbooks provide manual alternatives and accountable decisions when automation fails.
    > Source: [Sentinel playbooks and automation rules](https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks)

    - Azure Logic Apps {#logic-apps}
      > Message: Azure Logic Apps connects services into executable workflows that can carry security response work across tools.
      > Fact: Triggers and workflow steps: express when work starts and which actions follow.
      > Fact: Connectors: exchange context and perform supported actions across configured systems.
      > Fact: Sentinel playbooks: implement repeatable incident-response workflows using Logic Apps.
      > Fact: Permission and failure boundaries: control connector authority, approvals and recovery from incomplete execution.
      > Azure Logic Apps provides workflow and connector mechanisms for integrating services. In Microsoft Sentinel, a playbook uses Logic Apps to execute a sequence of response steps, either manually or through a configured automation rule. This makes repeated handoffs and supported actions executable rather than leaving them as instructions in a document.
      >
      > Each connector uses an authenticated connection with its own authority. Credentials, permissions and approvals therefore determine what the workflow can change. Failure handling must distinguish an action that failed before execution from one whose result is uncertain, and preserve evidence of partial success. Operational verification checks the resulting security state, not just whether the workflow run ended.
      > Source: [Sentinel automation playbooks](https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks)

  - Exposure prioritization {#exposure-prioritization}
    > Message: Exposure prioritization directs limited remediation effort toward weaknesses most likely to harm important business services.
    > Fact: Asset importance: identify the systems and data whose compromise would matter most.
    > Fact: Reachability and attack paths: connect weaknesses with the access routes that could make them consequential.
    > Fact: Posture and vulnerability evidence: combine insecure configurations with exploitable software and ownership context.
    > Fact: Verified improvement: assign feasible fixes and track accepted risk separately from demonstrated remediation.
    > A large findings list does not tell a team which change will reduce the most risk. Prioritization combines business importance, technical exposure and plausible attacker access. An attack path is a connected route through weaknesses and permissions toward a valuable asset; fixing one part may interrupt that route.
    >
    > Cloud security posture management (CSPM) contributes configuration findings, while vulnerability management contributes software weakness evidence. A reachable weakness on a critical service can need different urgency from a severe issue on an isolated low-impact asset. Microsoft Security Exposure Management supports shared context where data is available. Accountable owners then choose feasible improvements, verify their effect and keep explicit risk acceptance distinct from a verified fix.
    > Source: [Security Exposure Management and attack-path context](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)

    - Microsoft Security Exposure Management {#exposure-management}
      > Message: Microsoft Security Exposure Management links asset and security context so teams can focus improvement work on consequential exposure.
      > Fact: Unified asset context: relate supported exposure information across workloads and attack surfaces.
      > Fact: Critical-asset focus: assess weaknesses in relation to the business systems they could affect.
      > Fact: Attack-path exploration: examine connected access and weaknesses that could lead toward valuable assets.
      > Fact: Improvement ownership: use shared context to prioritize changes and verify resulting risk reduction.
      > Microsoft Security Exposure Management brings supported posture and asset information into a shared view. That context helps teams understand how a weakness relates to important systems rather than treating every finding as an independent score item. Potential attack paths connect assets, access and weaknesses to show where an improvement could interrupt risk.
      >
      > Coverage depends on available data sources and capabilities. The product informs an improvement backlog; the receiving owners still need feasible changes and evidence that the exposure was reduced. Verified fixes and explicit risk acceptance represent different outcomes and should remain separate. Related AI code-security findings likewise need validated scope before they become owned improvement work.
      > Source: [Microsoft Security Exposure Management](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)

  - AI-assisted analysis {#ai-assisted-analysis}
    > Message: AI-assisted analysis reduces the effort of organizing security evidence so analysts can concentrate on the decisions it supports.
    > Fact: Evidence summaries: condense incident details into an understandable account with traceable sources.
    > Fact: Investigation assistance: explain relevant activity and help analysts explore follow-up questions.
    > Fact: Microsoft Security Copilot: provide supported assistance within security workflows and integrations.
    > Fact: Analyst validation: check grounding, missing evidence and action authority before relying on a conclusion.
    > AI assistance can organize available incident context, explain technical details and draft a coherent account of findings. This reduces repetitive reading and reporting work. Microsoft Security Copilot provides supported security assistance; its useful context depends on the connected products, available data and the user's permissions.
    >
    > A generated explanation is an interpretation, not a new observation. Analysts compare it with source records, examine gaps and test alternative explanations. For example, a fluent incident summary may omit a period for which no telemetry was retained. The analyst's validated conclusion and the authority to take action remain separate from the model's output. Audit and hunting workflows supply evidence requirements that the assistant must respect.
    > Source: [Security Copilot capabilities and supported experiences](https://learn.microsoft.com/en-us/copilot/security/microsoft-security-copilot)

    - Microsoft Security Copilot {#security-copilot}
      > Message: Microsoft Security Copilot helps defenders use natural language to investigate, summarize and explain security information.
      > Fact: Natural-language assistance: explore security questions without manually assembling every part of the analysis.
      > Fact: Incident and threat context: summarize supported evidence and help organize investigation findings.
      > Fact: Standalone and embedded experiences: bring assistance into supported Microsoft security workflows.
      > Fact: Permission-aware use: validate source grounding and retain approvals for consequential actions.
      > Security Copilot is a generative AI security assistant supporting scenarios such as incident response, threat hunting, intelligence gathering and posture work. It offers standalone and embedded experiences in supported products, including Defender XDR and Microsoft Sentinel. The benefit is faster interpretation and communication of available security context, not independent proof of an incident.
      >
      > The usefulness of an answer depends on connected capabilities, permissions and the evidence available for the task. Analysts need to check source grounding and output quality, especially before conclusions lead to changes in access or containment. Tool-use approvals define a separate authority boundary when an assisted investigation becomes an action workflow. The assistant does not turn missing telemetry into observed evidence.
      > Source: [Security Copilot with Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-sentinel-defender-portal)
      > Source: [Microsoft Security Copilot overview and supported experiences](https://learn.microsoft.com/en-us/copilot/security/microsoft-security-copilot)

  - Agentic security {#agentic-security}
    > Message: Agentic security delegates bounded security work so teams can move from evidence to owned, verified outcomes faster.
    > Fact: Discovery and investigation: use supported agents to gather context and examine exposure or suspicious activity.
    > Fact: Prioritization and remediation handoffs: route consequential findings to the teams able to act.
    > Fact: Supervision and approvals: define task scope, tool authority and checkpoints for changes.
    > Fact: Outcome-based operations: review quality, reconcile incomplete work and verify the resulting risk reduction.
    > Agentic security goes beyond asking for a summary: it delegates a bounded task that may involve several investigative or workflow steps. Microsoft Perception coordinates supported playbooks and agents across exposure and response work. Discovery, investigation and remediation are related responsibilities, not interchangeable agent permissions.
    >
    > People choose the objective and scope, authorize consequential actions and verify outcomes. A fast agent can generate findings faster than the organization can resolve them, so business context, receiving owners and accepted handoffs matter. Review quality includes benign conclusions and missing evidence, not just apparent positive findings. Incomplete or uncertain execution remains open for reconciliation rather than being counted as risk reduction.
    > Source: [Plan the operating model for agentic security](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)

    - Microsoft Perception {#perception}
      > Message: Microsoft Perception coordinates supported security agents into playbooks that carry investigation and exposure work toward an owned outcome.
      > Fact: Microsoft-provided playbooks: organize supported agents around a selected security objective.
      > Fact: Incident and exposure context: begin work from relevant Defender portal items and review agent results in context.
      > Fact: Defined handoffs: route investigation, detection and remediation follow-up to receiving owners.
      > Fact: Human supervision: control access, approvals and spend while checking agent quality and completed outcomes.
      > Microsoft Perception, formerly Project Perception, provides a platform for coordinated agentic security work. Microsoft-provided playbooks organize agent tasks around objectives such as investigating an incident or examining exposure. All agents used by a playbook need setup, and the platform does not currently support creating custom playbooks. Work begins and is reviewed in supported Microsoft Defender portal experiences.
      >
      > The operating model connects discovery, investigation and prioritized follow-up, with people choosing scope and verifying results. Setup, run, view and approval rights need deliberate assignment; receiving owners must accept follow-up work. Public documentation describes Perception as generally available, while individual agents can still be preview and have separate licensing and supported-input limits. Platform status therefore does not establish that a particular agent or capability is ready for every environment.
      > Source: [Perception availability and operating model](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)

    - Red: discover exposure {#red-team}
      > Message: Exposure discovery helps defenders find consequential weaknesses before those weaknesses become an incident.
      > Fact: Authorized discovery: examine assets and exposure within an explicitly agreed scope.
      > Fact: Validation context: establish what was observed and why it could affect important services.
      > Fact: Microsoft Perception: use supported agent workflows to assist selected discovery tasks.
      > Fact: Owned follow-up: send validated findings into risk-based prioritization and accountable remediation.
      > The red discovery role looks for exposure that defenders need to understand and reduce. Authorization defines which assets and activities are in scope. Findings need enough evidence to establish the observation, affected asset and potential business consequence; discovery is an input to validation and improvement, not an instruction to expand testing.
      >
      > Microsoft Perception can assist supported discovery workflows within configured permissions. Platform general availability and the status of an individual discovery agent are separate questions, as are the authorization and validation requirements of the task. Exposure prioritization then connects validated findings to business importance and receiving owners so discovery produces useful preventive work rather than an unowned list.
      > Source: [Agentic security roles and operating boundaries](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)

    - Blue: detect & investigate {#blue-team}
      > Message: Detection and investigation turn suspicious activity into an evidence-based decision about the incident and the response it needs.
      > Fact: Alert triage: assess urgency and identify activity that warrants deeper investigation.
      > Fact: Attack investigation: relate events, entities and threat context to establish scope.
      > Fact: Detection improvement: use investigation lessons and hunting to close meaningful visibility gaps.
      > Fact: Agent-assisted evidence work: use supported Perception workflows with analyst confirmation and escalation.
      > The blue role investigates suspicious activity and improves the ability to detect it. Triage sorts immediate concerns, while investigation relates observations to affected accounts, devices and services. Threat intelligence and hunting can add context or test whether the same behavior appears elsewhere. Detection improvements turn those lessons into future visibility.
      >
      > Microsoft Perception can assist supported triage and investigation workflows. An analyst still needs to understand the evidence and its gaps, including the risk of a benign conclusion when relevant records are absent. Review and escalation steps distinguish an agent's generated conclusion from a verified incident and an authorized response. Incident ownership remains clear when work moves between agents and people.
      > Source: [Human oversight in agentic security operations](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)

    - Green: prioritize & remediate {#green-team}
      > Message: Prioritization and remediation turn exposure findings into owned changes that measurably reduce business risk.
      > Fact: Risk-based priorities: choose improvements using asset importance, attack context and feasibility.
      > Fact: Accepted handoffs: give each change a receiving owner, scope and expected completion.
      > Fact: Controlled remediation: plan approvals and validation before changing production controls.
      > Fact: Verified closure: confirm the improvement and track formal risk acceptance separately from fixes.
      > The green role connects exposure analysis to the teams that can improve the environment. Prioritization selects consequential, feasible work; a handoff becomes actionable when a receiving owner accepts its scope and expected result. Change approvals and validation criteria make the route from recommendation to production improvement explicit.
      >
      > Microsoft Perception can coordinate supported follow-up workflows, but an agent session ending is different from a completed business outcome. Closure needs evidence that the change addressed the original exposure, or a named risk owner's formal acceptance of residual risk. These are separate outcomes: risk acceptance records a decision rather than demonstrating a technical fix. Rechecking the original condition keeps automation focused on real improvement.
      > Source: [Agentic security ownership and remediation workflows](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)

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
  > Why: Regulations and internal standards supply requirements that the lifecycle translates into owned controls and evidence. A review after a legal or business change can alter the control's scope, acceptance criteria or exception decisions.
  > Source: [Reassess governance risks and control effectiveness](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/monitor-cloud-governance)
- [Policy-as-code](#policy-as-code) -> [Azure Policy](#azure-policy) : Deliver versioned definitions, assignments, and exemptions to the enforcement platform
  > Why: Policy-as-code versions, tests and promotes definitions and assignments. Azure Policy evaluates the deployed assignments and applies their effects, separating safe control delivery from runtime evaluation and remediation.
  > Source: [Azure Policy as Code create, test, remediate, and deploy workflow](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
- [Policy-as-code](#policy-as-code) -> [DevSecOps](#devsecops) : Apply engineering discipline to the guardrails themselves
  > Why: A policy change can block production deployment or modify resources. Version control, peer review, representative tests, and staged promotion reduce that risk, while application pipelines can also evaluate whether their own infrastructure complies.
  > Source: [Integrating policy evaluation with deployment workflows](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
- [Policy-as-code](#policy-as-code) -> [GitHub Actions](#github-actions) : Automate reviewed policy testing and staged deployment
  > Why: GitHub workflows can run scripted policy checks and deployment steps after a reviewed change. A scoped deployment identity and separate production approval connect repository review to controlled rollout.
  > Source: [Microsoft guidance for centralized policy deployment workflows](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
- [Policy-as-code](#policy-as-code) -> [Azure Pipelines](#azure-pipelines) : Use CI/CD gates for policy validation, approval, and rollout
  > Why: Azure Pipelines can orchestrate policy validation and promotion gates across environments. Its deployment identity and approval permissions govern who can introduce a guardrail, while Azure Policy evaluates the deployed resources.
  > Source: [Policy validation and Azure Pipelines integration](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
- [Context-aware access](#conditional-access) -> [Microsoft Entra ID](#entra-id) : Conditional Access is an Entra ID capability
  > Why: Conditional Access is the resource-access policy engine within Entra ID: authentication establishes identity, then policy evaluates the signals and requirements for reaching the resource. A common identity service makes those decisions consistent across integrated applications.
  > Source: [Conditional Access signals, decisions, and enforcement](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)
- [Context-aware access](#conditional-access) -> [Microsoft Intune](#intune) : Device compliance can inform access policy
  > Why: Intune assesses device compliance and Conditional Access can require that status when granting access. For example, a device that fails the configured compliance requirements can be prevented from opening a sensitive application when the matching access policy is enforced.
  > Source: [Intune and Conditional Access integration](https://learn.microsoft.com/en-us/intune/intune-service/protect/conditional-access)
- [Least privilege](#least-privilege) -> [Reduce oversharing](#access) : Apply the principle to data permissions
  > Why: Content access is an authorization decision just like an administrator role. Removing unnecessary group memberships, broad sharing links and stale grants reduces what a user or an assistant acting with that user's access can retrieve, so oversharing remediation is least privilege applied to information.
  > Source: [SharePoint Advanced Management access governance](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
- [Workload identities](#workload-identities) -> [Azure Key Vault](#key-vault) : Prefer secretless access where supported; protect remaining secrets
  > Why: Managed identity or federation can remove an application's stored sign-in secret where supported. Key Vault then protects the credentials, keys and certificates that still have to exist, with authorization controlling which workload can retrieve or use each item.
  > Source: [Key Vault authentication and access model](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)
- [Workload identities](#workload-identities) -> [Microsoft Entra Agent ID](#agent-id) : Distinguish application and purpose-built agent identities
  > Why: Agents need software authentication and may also need purpose-built identity constructs that represent each agent and its ownership. Entra Agent ID supplies those constructs through supported integration paths, extending the workload-identity discussion to agent-specific governance rather than treating every application identity as an agent.
  > Source: [Agent ID identity framework and platform integration](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [Identity attacks](#identity-attacks) -> [Microsoft Entra ID Protection](#id-protection) : Combine identity threat detection with sign-in risk controls
  > Why: Identity investigation establishes which accounts and activity are affected. Entra ID Protection evaluates supported user and sign-in risk so configured access policies can require remediation or restrict access, connecting incident response with subsequent access decisions.
  > Source: [Identity Protection risk detection and remediation](https://learn.microsoft.com/en-us/entra/id-protection/overview-identity-protection)
- [Endpoints](#endpoints) -> [Context-aware access](#conditional-access) : Supported device risk signals can inform access decisions
  > Why: In a configured Defender, Intune, and Entra deployment, device risk can affect Intune compliance and Conditional Access can require compliance for application access. This connects device security to protection of business data through explicit policies.
  > Source: [Device compliance in Conditional Access](https://learn.microsoft.com/en-us/intune/intune-service/protect/conditional-access)
- [SaaS & OAuth apps](#saas-security) -> [Microsoft Entra ID Governance](#id-governance) : Review app access and entitlement lifecycle
  > Why: SaaS access can become inappropriate when a user changes roles or an app loses its business owner. Identity governance reviews entitlements and lifecycle changes, reducing stale access alongside monitoring for malicious app activity.
  > Source: [Identity governance access and lifecycle capabilities](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)
- [Reduce oversharing](#access) -> [Microsoft Entra ID Governance](#id-governance) : Coordinate entitlement reviews with content permissions
  > Why: Content access often flows through group membership or application entitlements. Entra ID Governance can help owners review those grants, while site and sharing-link reviews examine the content-level permission paths. Coordinating both reveals whether removing one entitlement actually removes the intended access.
  > Source: [Identity governance and access reviews](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)
  > Source: [SharePoint content access governance](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
- [Discover & classify](#classification) -> [Microsoft Purview DLP](#dlp) : Classification informs content-aware protection policies
  > Why: DLP needs to recognize the information involved in an action. Sensitive information types, sensitivity labels and other supported conditions connect classification to policies that can audit, warn or restrict inappropriate handling, turning business sensitivity into a concrete decision about data movement.
  > Source: [DLP classification and policy conditions](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
- [Sensitive data exposure](#ai-data-exposure) -> [Microsoft Purview DLP](#dlp) : Apply supported AI data-loss controls
  > Why: DLP translates a sensitive-data policy into audit or restriction for supported actions, such as transferring information into an AI interaction.
  > Source: [Purview AI data security coverage](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)
- [Sensitive data exposure](#ai-data-exposure) -> [Microsoft Purview Information Protection](#information-protection) : Use labels and protection on sensitive content
  > Why: Sensitivity labels identify the information being reused and can carry protection into supported experiences, complementing access cleanup and action-level DLP.
  > Source: [Information protection labels and protection capabilities](https://learn.microsoft.com/en-us/purview/information-protection)
- [Copilot data readiness](#copilot-readiness) -> [SharePoint Advanced Management](#sam) : Reduce oversharing and content sprawl
  > Why: SharePoint Advanced Management supports site access, ownership and content-governance work that reduces oversharing before Copilot makes existing information easier to find.
  > Source: [SharePoint Advanced Management capabilities](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
- [Copilot data readiness](#copilot-readiness) -> [Microsoft DSPM (preview)](#dspm) : Assess data risks and policy coverage
  > Why: Supported DSPM insights help prioritize exposed sensitive information and protection gaps, giving readiness work a risk-based order.
  > Source: [Data Security Posture Management scope and insights](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
- [Content lifecycle](#ai-content-lifecycle) -> [Retention & cleanup](#legacy-data) : Reduce stale content with accountable retention decisions
  > Why: Retention and cleanup determine whether stale content is corrected, archived, retained or deleted, balancing AI answer quality and exposure against recordkeeping obligations.
  > Source: [Data Lifecycle Management retention and deletion](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)
- [Discover AI use](#discover-ai-use) -> [Microsoft Defender for Cloud Apps](#mdca) : Discover and assess supported AI and SaaS use
  > Why: Defender for Cloud Apps connects discovered AI services to usage and application-risk information, giving approval reviews an evidence-based starting point.
  > Source: [Defender for Cloud Apps discovery and app risk](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)
- [Discover AI use](#discover-ai-use) -> [Microsoft Defender for Endpoint](#mde) : Supported endpoint signals can enrich cloud-app discovery
  > Why: The supported Endpoint–Cloud Apps integration contributes discovery from onboarded devices, helping include remote work that may not pass through a corporate proxy.
  > Source: [Defender for Endpoint integration with Cloud Apps](https://learn.microsoft.com/en-us/defender-cloud-apps/mde-integration)
- [Discover AI use](#discover-ai-use) -> [Microsoft DSPM (preview)](#dspm) : Review supported AI activity and sensitive-data exposure
  > Why: DSPM adds supported data-exposure insights to service-use discovery, helping prioritize information risk as well as application popularity.
  > Source: [DSPM data and activity risk insights](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
- [Discover AI use](#discover-ai-use) -> [Microsoft Entra Internet Access](#entra-internet-access) : Discover AI app use from acquired traffic and the cloud app catalog
  > Why: Global Secure Access identifies AI destinations in acquired traffic using the Cloud Apps catalog; content inspection is a separate, more detailed observation.
  > Source: [Global Secure Access Shadow AI discovery](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
- [Traffic & prompt inspection](#ai-traffic-inspection) -> [Microsoft Entra Internet Access](#entra-internet-access) : Inspect supported prompt and remote MCP traffic with the required forwarding and TLS configuration
  > Why: Generative AI Insights uses the Internet Access inspection path to associate supported prompt and remote MCP payloads with identities and network transactions.
  > Source: [Generative AI Insights inspection and limitations](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)
- [Traffic & prompt inspection](#ai-traffic-inspection) -> [Microsoft Purview DLP](#dlp) : Pair traffic visibility with supported content-aware data protection rather than assuming inspection alone prevents leakage
  > Why: Inspection explains the exchange; DLP evaluates supported sensitive-data actions for audit or restriction. Their coverage must be mapped separately to the data flow.
  > Source: [DLP supported locations and policy enforcement](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
- [Traffic & prompt inspection](#ai-traffic-inspection) -> [Microsoft Sentinel](#sentinel) : Export supported Generative AI Insights events for investigation and correlation
  > Why: Generative AI Insights diagnostic export supplies Sentinel with prompt and MCP events that can be correlated with sign-ins, endpoint activity and incidents.
  > Source: [Generative AI Insights telemetry and export](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)
- [Discover shadow agents (preview)](#shadow-agent-discovery) -> [Microsoft Entra Internet Access](#entra-internet-access) : Discover supported agent activity from acquired network traffic
  > Why: Global Secure Access attributes supported agent activity in acquired traffic to users, devices and destinations, including unclassified traffic beyond known agent types.
  > Source: [AI agent discovery prerequisites and coverage](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery)
- [Discover shadow agents (preview)](#shadow-agent-discovery) -> [Microsoft Defender for Endpoint](#mde) : Complement network agent discovery with supported endpoint discovery signals
  > Why: Endpoint discovery adds device and process context to network observations, helping identify the local software responsible for an agent's activity.
  > Source: [Network and endpoint agent discovery roles](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery)
- [Discover shadow agents (preview)](#shadow-agent-discovery) -> [Agent inventory & governance](#agent-inventory-governance) : Reconcile observed agents with approved ownership and registration
  > Why: Matching discovered activity to an owned inventory turns a detection into an approval, onboarding, investigation or retirement decision.
  > Source: [Agent registry ownership, status, and lifecycle](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)
- [Discover shadow agents (preview)](#shadow-agent-discovery) -> [Microsoft Agent 365](#agent-365) : Review supported network and endpoint agent discoveries in the unified agent view
  > Why: Agent 365 provides a unified view of supported network and endpoint discoveries alongside managed records, helping administrators investigate governance gaps.
  > Source: [AI agent discovery and the unified agent view](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery)
- [Govern AI access](#govern-ai-access) -> [Microsoft Entra Internet Access](#entra-internet-access) : Apply supported internet access policies
  > Why: Internet Access enforces destination restrictions on acquired traffic, extending an approved-service boundary beyond applications integrated with enterprise sign-in.
  > Source: [Global Secure Access architecture and traffic acquisition](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)
- [Govern AI access](#govern-ai-access) -> [Microsoft Entra ID](#entra-id) : Govern user sign-in and consent for Entra-integrated AI applications
  > Why: Entra sign-in and permission governance connect integrated AI applications to enterprise identities and control the access those applications request.
  > Source: [Entra identity and access capabilities](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
- [Govern AI access](#govern-ai-access) -> [Microsoft Defender for Cloud Apps](#mdca) : Assess app risk and apply supported app controls
  > Why: Cloud Apps adds usage and application-risk evidence so approval and supported enforcement choices reflect how an AI service is actually used.
  > Source: [Cloud Apps risk assessment and protection capabilities](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)
- [Govern AI access](#govern-ai-access) -> [Power Platform data policies](#power-platform-policies) : Constrain supported Copilot Studio connector use
  > Why: Power Platform data policies restrict supported connector combinations, addressing data movement within an approved agent rather than only whether the agent may be used.
  > Source: [Power Platform data policies and connector boundaries](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)
- [Agent inventory & governance](#agent-inventory-governance) -> [Microsoft Entra Agent ID](#agent-id) : Onboard agents with accountable identities and supported access and lifecycle controls
  > Why: Entra Agent ID gives the inventoried agent an authentication and governance identity, so permissions and supported access protections can follow the agent rather than a shared credential.
  > Source: [Agent ID identities, security, and governance](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [Agent inventory & governance](#agent-inventory-governance) -> [AI governance](#ai-governance) : Align registration and access decisions with risk review and approval
  > Why: Inventory evidence about purpose, ownership and data access makes AI risk approval and material-change reviews actionable.
  > Source: [Agent 365 governance and management responsibilities](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
- [Microsoft Agent 365](#agent-365) -> [Microsoft Entra Agent ID](#agent-id) : Distinguish the agent inventory and control plane from the agent identity framework
  > Why: Agent 365 provides management and governance context; Entra Agent ID supplies the agent identities to which supported access and lifecycle protections can apply.
  > Source: [Agent 365 management, governance, and security pillars](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
- [Agent traffic containment](#agent-traffic-containment) -> [Microsoft Entra Internet Access](#entra-internet-access) : Apply network controls through supported agent integrations rather than assuming coverage for every agent
  > Why: The Copilot Studio integration forwards supported connector traffic to Global Secure Access, where tenant baseline policies can restrict destinations independently of model instructions.
  > Source: [Copilot Studio network controls and unsupported paths](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-secure-web-ai-gateway-agents)
- [Agent traffic containment](#agent-traffic-containment) -> [Runtime guardrails](#guardrails) : Combine network enforcement with application authorization and tool-use controls
  > Why: Containment limits reachable destinations; runtime authorization and approvals constrain the actions an agent may take at an allowed destination.
  > Source: [Agent Grid network enforcement scope](https://learn.microsoft.com/en-us/azure/agent-grid/overview)
  > Source: [Agent identity and access authorization](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [Azure Agent Grid (limited preview)](#agent-grid) -> [Azure AI Content Safety](#content-safety) : Configure supported Prompt Shields inspection using the grid's connected Content Safety resource
  > Why: A connected customer-owned Azure AI Content Safety resource supplies Prompt Shields inspection for supported Agent Grid traffic, placing this check outside the enrolled workload.
  > Source: [Agent Grid inspection, identities, and preview limitations](https://learn.microsoft.com/en-us/azure/agent-grid/overview)
- [Prompt injection](#prompt-injection) -> [Azure AI Content Safety](#content-safety) : Prompt Shields provide detection for supported attack patterns
  > Why: Content Safety Prompt Shields classifies user-prompt and document attack patterns; standalone callers decide how detections affect execution, while supported Foundry controls can block at configured boundaries.
  > Source: [Prompt Shields attack detection concepts](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection)
- [Prompt injection](#prompt-injection) -> [Tool-use approvals](#tool-approvals) : Limit consequences if malicious instructions influence an agent
  > Why: An approval gate bound to the exact proposed operation can stop a consequential tool call even when injected instructions influence the model's decision.
  > Source: [Agent ID authorization and governance](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [Harmful content](#harmful-content) -> [Azure AI Content Safety](#content-safety) : Apply supported input and output safety checks
  > Why: Content Safety supplies distinct harm classifiers for supported input and output paths; scenario-specific thresholds and legitimate-domain tests balance harm reduction with usability.
  > Source: [Content Safety classifiers and supported capabilities](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
- [Tool-use approvals](#tool-approvals) -> [Least privilege](#least-privilege) : Authorization limits what an agent can actually change
  > Why: Least privilege narrows what the execution identity can do at all, while approval authorizes one operation within that scope; combining them limits the damage from a mistaken decision.
  > Source: [Zero Trust least-privilege principles](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview)
- [Agent identity](#agent-identity) -> [Microsoft Entra Workload ID](#workload-id) : Review underlying application identity patterns
  > Why: Workload identity explains how machine principals authenticate and obtain resource access; agent identity adds the agent-specific ownership and governance context around those calls.
  > Source: [Workload identity concepts](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)
  > Source: [Purpose-built agent identity concepts](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [Agent evaluations](#agent-evaluations) -> [Version & release control](#version-control) : Re-run regression tests after meaningful changes
  > Why: Versioning prompts, models, retrieval, tools and policies makes evaluation results comparable and identifies the release configuration to restore after a regression.
  > Source: [Evaluate Foundry agents](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
- [Agent evaluations](#agent-evaluations) -> [Runtime guardrails](#guardrails) : Pre-release testing and execution-time controls are complementary
  > Why: Evaluations test whether guardrails and authorization work on representative real paths, while runtime controls apply the resulting boundaries to live requests and actions.
  > Source: [Agent evaluation scope](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
  > Source: [Runtime content safety capabilities](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
- [Version & release control](#version-control) -> [Safe releases](#devops) : Apply delivery discipline to prompts, models, tools, and code
  > Why: Safe release practices extend staged exposure, monitoring and rollback to prompts, models, tools and configuration, because those changes can alter behavior without a binary deployment.
  > Source: [Safe deployment practices](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
- [AI apps & agents](#ai-apps) -> [Application resiliency](#application-resiliency) : Plan dependency failures and degraded behavior
  > Why: Agent workflows depend on models, retrieval, identity and tools. Timeouts, failure isolation and backend outcome reconciliation keep a dependency failure from becoming an incorrect or duplicated business action.
  > Source: [Reliability design principles and failure analysis](https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles)
- [AI governance](#ai-governance) -> [Agent evaluations](#agent-evaluations) : Retain evidence against agreed quality and risk criteria
  > Why: A policy such as 'answers must be grounded' needs a measurable acceptance criterion. Evaluations provide repeatable evidence for an approval decision, while business owners remain responsible for choosing representative cases and acceptable risk.
  > Source: [Agent evaluation criteria and results](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
- [AI governance](#ai-governance) -> [Microsoft Entra Agent ID](#agent-id) : Govern access and accountability for agents
  > Why: Governance connects an agent's approved purpose and owner to permitted resources. Entra Agent ID provides identity and access controls through supported integration paths, allowing those permissions to be managed alongside the agent's lifecycle.
  > Source: [Agent ID governance and identity protections](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [EU AI Act](#eu-ai-act) -> [AI governance](#ai-governance) : Assess applicable obligations with legal guidance
  > Why: The AI Act's role- and use-dependent obligations need a documented classification rationale and accountable owners. AI governance maintains that record, coordinates relevant evaluations and oversight, and reopens assessment when intended use or capabilities change.
  > Source: [Microsoft responsible AI resources and governance context](https://www.microsoft.com/ai/responsible-ai)
- [GDPR](#gdpr) -> [Microsoft Purview Compliance Manager](#compliance-manager) : Organize applicable assessments and evidence; not certification
  > Why: GDPR accountability work needs owners for privacy measures and records showing how they operate. Compliance Manager can group related assessment controls, assign improvement actions and retain evidence, making gaps and follow-up work easier to manage.
  > Source: [Compliance Manager assessments and shared responsibility](https://learn.microsoft.com/en-us/purview/compliance-manager)
- [NIS2 & DORA](#nis2-dora) -> [Business continuity](#business-continuity) : Review applicable operational-resilience requirements
  > Why: An ICT incident can interrupt an important service even when individual security controls function as designed. Business continuity connects dependencies, recovery plans and exercises to service restoration, producing operational evidence relevant to applicable resilience duties.
  > Source: [Business continuity, availability, and recovery concepts](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)
- [Audit & investigation](#audit-investigation) -> [SIEM & hunting](#siem-hunting) : Compliance investigation and security monitoring serve different workflows
  > Why: Selected audit events help SIEM analysts correlate user activity with other telemetry and build incident timelines. Choose supported ingestion paths and retention for that security question while keeping legal preservation and content review in the appropriate case workflow.
  > Source: [Purview Audit capabilities and records](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)
  > Source: [Sentinel security analytics and hunting](https://learn.microsoft.com/en-us/azure/sentinel/overview)
- [Cloud posture (CSPM)](#cloud-posture) -> [Azure Policy](#azure-policy) : Assess and enforce supported resource guardrails
  > Why: CSPM findings can inform configuration guardrails. Azure Policy audit identifies deviations, deny blocks matching changes, and supported modify or deployment effects help establish required configuration; the chosen effect determines how the baseline is applied.
  > Source: [Azure Policy effects, evaluation, and remediation](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
- [Cloud posture (CSPM)](#cloud-posture) -> [Data posture](#data-posture) : Coordinate cloud exposure and sensitive-data risk reviews
  > Why: Data posture adds the value and sensitivity of information to cloud-exposure analysis. For example, a reachable service with access to customer records may deserve priority over an otherwise similar low-impact resource; teams combine the evidence available from their supported assessments.
  > Source: [Defender for Cloud posture management](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
  > Source: [Data Security Posture Management](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
- [Workload protection](#workload-protection) -> [Microsoft Defender for Cloud](#mdc) : Select appropriate resource-specific protection plans
  > Why: Defender for Cloud implements workload protection through resource-specific plans. Server and container behavior requires different telemetry from storage or database activity, so plan selection and deployment map the protection category to the actual service estate.
  > Source: [Defender for Cloud CSPM and workload protection plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
- [Microsoft Defender for Servers](#defender-servers) -> [Microsoft Defender for Endpoint](#mde) : Server plans can integrate endpoint protection
  > Why: Defender for Servers includes Defender for Endpoint capabilities for supported server operating systems. The integration connects cloud-resource context to machine-level prevention and investigation; configured provisioning and onboarding establish the sensor coverage that makes this useful.
  > Source: [Defender for Servers and Endpoint integration](https://learn.microsoft.com/en-us/azure/defender-for-cloud/integration-defender-for-endpoint)
- [Vulnerability management](#vulnerability-management) -> [Microsoft Defender for Cloud](#mdc) : Include cloud workload vulnerability findings and posture context
  > Why: Defender for Cloud relates supported workload findings to configuration and exposure context. This helps prioritize a vulnerable cloud service by its reachable attack paths and business role rather than vulnerability severity alone.
  > Source: [Defender for Cloud security posture and workload coverage](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
- [Vulnerability management](#vulnerability-management) -> [AI code discovery](#ai-code-discovery) : Distinguish known asset vulnerabilities from source-code discovery
  > Why: Deployed-asset assessment identifies known software and configuration weaknesses; AI-assisted source analysis investigates defects in application code. Combining these evidence sources expands the remediation backlog beyond patchable component vulnerabilities.
  > Source: [AI code security scope and workflow](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)
- [DevSecOps](#devsecops) -> [Safe releases](#devops) : Integrate security checks with normal delivery workflows
  > Why: Development workflows give security findings a practical route to production fixes. Tests, policy gates, staged deployment, and rollback combine risk reduction with service-health checks so remediation can be released safely.
  > Source: [Safe deployment gates and progressive exposure](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
- [DevSecOps](#devsecops) -> [Microsoft Defender for Cloud](#mdc) : Connect DevOps posture and development findings with code-to-cloud security context
  > Why: Defender for Cloud adds supported repository, pipeline, and code-to-cloud context. Relating a deployed weakness to its source and developer owner helps prioritize durable fixes in engineering workflows, alongside GitHub's developer-facing scanning tools.
  > Source: [Defender for Cloud DevOps security and code-to-cloud context](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-devops-introduction)
- [Secret scanning](#secret-scanning) -> [Azure Key Vault](#key-vault) : Rotate exposed credentials and improve secret handling
  > Why: Leak response first invalidates the exposed credential, then updates dependent applications and improves storage and retrieval through Key Vault. This closes the old access path while reducing the chance of repeating the same handling failure.
  > Source: [Key Vault secrets and application access](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)
- [Secret scanning](#secret-scanning) -> [Workload identities](#workload-identities) : Reduce long-lived deployment credentials with federation
  > Why: Scanning detects stored credentials; supported workload identity federation avoids storing some deployment secrets at all. Narrow trust conditions and resource permissions let a workload obtain access tokens without maintaining a long-lived shared credential.
  > Source: [Workload identity authentication patterns](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)
- [API protection](#api-protection) -> [Azure API Management](#api-management) : Gateway policy complements API threat detection
  > Why: API Management applies credential checks, quotas, rate limits, and other policies to requests on its gateway path. These controls limit access and abuse while runtime threat detection investigates suspicious behavior; backend authorization and bypass-path protection complete the design.
  > Source: [API Management gateway and policy concepts](https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts)
- [AI threat detection](#ai-threat-detection) -> [Microsoft Defender for Cloud](#mdc) : Review supported AI posture and protection coverage
  > Why: Defender for Cloud connects supported AI security findings to the workload's broader posture and threat context, helping investigators examine identities, resources and dependencies together.
  > Source: [Defender for Cloud supported protection capabilities](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
- [Token quotas & fairness](#selective-throttling) -> [Azure API Management](#api-management) : Apply token or request policies per consumer
  > Why: API Management token-limit policies use explicit counter keys to assign supported rate and period allowances to consumers sharing a model backend.
  > Source: [AI gateway token controls and usage policies](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
- [Routing & fallback](#ai-routing) -> [Azure API Management](#api-management) : Route supported AI traffic across compatible backends
  > Why: API Management backend pools and circuit breakers centralize supported balancing and failure policy; compatible behavior, credentials and backend capacity make that routing useful.
  > Source: [AI gateway backend routing and resilience](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
- [Routing & fallback](#ai-routing) -> [Multi-region design](#multi-regional-deployments) : Include capacity, behavior, and data-processing requirements
  > Why: A regional fallback must include usable model capacity, acceptable data processing and dependencies that survive the same failure, not merely a second URL.
  > Source: [Multi-region reliability design tradeoffs](https://learn.microsoft.com/en-us/azure/well-architected/reliability/regions-availability-zones)
- [FinOps & token economics](#finops-tokenomics) -> [Azure API Management](#api-management) : Meter and govern supported AI traffic
  > Why: API Management token telemetry captures consumption that request counts miss; combining it with pricing, billing and outcome measures supports meaningful AI unit economics.
  > Source: [AI gateway token monitoring and governance](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
- [Showback & chargeback](#chargeback) -> [Application Insights](#application-insights) : Use consumer-tagged telemetry as input to cost allocation
  > Why: Application and consumer dimensions in Application Insights connect usage to accountable teams; billing and shared-cost rules determine the final allocation.
  > Source: [Azure Monitor telemetry and analysis](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
  > Source: [Cost allocation concepts and rules](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/allocate-costs)
- [AI observability](#ai-observability) -> [Agent evaluations](#agent-evaluations) : Use observed failures to improve representative test cases
  > Why: Privacy-reviewed production traces reveal real retrieval, tool and user-path failures that can become regression cases for subsequent agent releases.
  > Source: [Evaluate Foundry agents with representative cases](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
- [Application Insights](#application-insights) -> [Azure Monitor](#azure-monitor) : Application Insights is part of Azure Monitor
  > Why: Application Insights provides the application-performance view within Azure Monitor, so request and dependency evidence can be investigated alongside broader operational signals.
  > Source: [Azure Monitor architecture and Application Insights](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
- [Azure landing zones](#azure-landing-zone) -> [Network protection](#network-protection) : Establish network and security foundations
  > Why: A landing zone establishes shared connectivity, traffic boundaries and network ownership before workloads arrive. Workload teams use that foundation to design the permitted application paths, segmentation and inspection their services need.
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
  > Why: Azure Backup immutable-vault controls preserve recovery history by restricting destructive operations during the protection period. Enabling the setting is reversible until it is locked; locking is irreversible. Vault immutability excludes operational backups, and service-enforced locking and WORM storage backing have distinct support boundaries.
  > Source: [Azure Backup immutable vault behavior](https://learn.microsoft.com/en-us/azure/backup/backup-azure-immutable-vault-concept)
- [Identity recovery](#identity-recovery) -> [Identity & access](#identity-access) : Preserve emergency access and recover identity dependencies
  > Why: Recovery tools often require the same identity system affected by an incident. Plan emergency access and restoration of supported identity objects, testing which permissions and dependencies remain usable when normal authentication is impaired.
  > Source: [Entra Backup and Recovery scope](https://learn.microsoft.com/en-us/entra/backup/overview)
- [Security operations](#security-operations) -> [Cyber recovery](#cyber-recovery) : Containment evidence informs the decision to begin recovery
  > Why: Restoring service while an attack continues can recreate compromise. Defender XDR incident evidence and supported Microsoft Sentinel telemetry can inform scope, containment, and recovery readiness, provided relevant workloads are onboarded and records are available. Authorized incident responders and service owners decide when recovery may begin; the products do not grant business approval. A successful restore alone does not establish attacker eviction or safe reconnection.
  > Source: [Ransomware investigation, containment, and recovery](https://learn.microsoft.com/en-us/defender-xdr/playbook-responding-ransomware-m365-defender)
- [Identity recovery](#identity-recovery) -> [Cyber recovery](#cyber-recovery) : Trusted administrative access precedes reconnection
  > Why: Restoring data without trusted administrators can return control to the attacker. Recovery requires safe administrative identities, credentials, and the identity configuration needed by dependent services. Entra Backup and Recovery restores supported directory objects and properties, not the whole tenant or environment; access, prerequisites, and support limits must already be understood. A restored directory object does not establish trusted access or safe reconnection by itself.
  > Source: [Entra Backup and Recovery scope and prerequisites](https://learn.microsoft.com/en-us/entra/backup/overview)
  > Source: [Trusted access during ransomware recovery](https://learn.microsoft.com/en-us/defender-xdr/playbook-responding-ransomware-m365-defender)
- [Backups & restore](#backups) -> [Cyber recovery](#cyber-recovery) : Recovery points need isolation and integrity validation
  > Why: A recovery point may predate observed encryption yet still contain earlier compromise. Azure Backup covers supported Azure and on-premises workloads; Microsoft 365 Backup covers supported Microsoft 365 data, with workload-specific restore destinations and prerequisites. Recovery-point selection, a suitably isolated recovery environment, and data/service integrity validation are separate from a backup job's success. Neither offering proves attacker eviction or supplies a universal clean-room environment.
  > Source: [Azure Backup supported workloads](https://learn.microsoft.com/en-us/azure/backup/backup-overview)
  > Source: [Microsoft 365 Backup supported workloads and restore options](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)
  > Source: [Ransomware recovery validation](https://learn.microsoft.com/en-us/defender-xdr/playbook-responding-ransomware-m365-defender)
- [Cyber recovery](#cyber-recovery) -> [Recovery exercises](#recovery-exercises) : Rehearse approved reconnection against the service RTO
  > Why: An untested reconnection decision can undo a technically successful restore. A cyber-recovery exercise rehearses trusted administration, recovery-point selection, restoration, validation, reconnection, and security/business sign-off with named owners. Elapsed time runs from the agreed service-disruption start to approved usable service, including investigation, containment, and decision delays during that period, and is compared with the service's RTO. Backup or failover test completion alone does not prove safe, timely service recovery.
  > Source: [Recovery exercises and measurable service outcomes](https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy)
  > Source: [Ransomware recovery responsibilities](https://learn.microsoft.com/en-us/defender-xdr/playbook-responding-ransomware-m365-defender)
- [Disaster recovery](#disaster-recovery) -> [Recovery objectives](#recovery-objectives) : Select recovery patterns against agreed RTO and RPO
  > Why: Recovery objectives determine how much readiness a disaster-recovery path needs before disruption. RTO includes detection, decisions, restoration and validation of usable service; RPO constrains the recoverable data state. Exercising the complete dependency sequence shows which investment or operating change would close a target gap.
  > Source: [Design disaster recovery around business objectives](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)
- [Recovery exercises](#recovery-exercises) -> [Azure Backup](#azure-backup) : Test restores rather than relying only on successful backup jobs
  > Why: An Azure Backup restore exercise turns a retained recovery point into evidence about usable recovery. Authorized responders restore supported data, check integrity and application access, and measure dependency recovery against the service objective. The results identify changes needed in permissions, procedures or the protection design.
  > Source: [Azure Backup recovery capabilities](https://learn.microsoft.com/en-us/azure/backup/backup-overview)
  > Source: [Reliability testing strategy](https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy)
- [Recovery exercises](#recovery-exercises) -> [Azure Site Recovery](#site-recovery) : Validate supported failover and failback scenarios
  > Why: A Site Recovery test failover exercises the supported recovery plan together with application startup, network and identity dependencies, and return to normal operation. Separating the test environment from production protects the running service while the team validates actual application behavior and recovery timing.
  > Source: [Site Recovery replication and recovery planning](https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-overview)
- [Multi-region design](#multi-regional-deployments) -> [Azure Front Door](#front-door) : Route HTTP traffic to healthy origins where appropriate
  > Why: Users need a way to reach a healthy regional application during an outage. Front Door can route supported HTTP traffic using origin health, but the application and its stateful dependencies must themselves be ready to serve in the target region.
  > Source: [Front Door global routing and origin health](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-overview)
- [Network protection](#network-protection) -> [Application resiliency](#application-resiliency) : Network controls can protect availability as well as confidentiality
  > Why: Traffic filtering can preserve service capacity during abuse, but routing, DNS, and security-policy failures can also block legitimate requests. Treating the security path as a tested service dependency connects protection with application availability.
  > Source: [Azure network security architecture](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
  > Source: [Reliability design principles](https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles)
- [Azure Front Door](#front-door) -> [Azure Web Application Firewall](#waf) : Front Door supports WAF for web traffic protection
  > Why: A global application entry point is also a useful place to inspect supported web traffic. A Front Door WAF policy protects the requests that traverse that path; origin access and application authorization still need their own controls.
  > Source: [Web Application Firewall on Front Door](https://learn.microsoft.com/en-us/azure/web-application-firewall/afds/afds-overview)
- [Azure DDoS Protection](#ddos) -> [Business continuity](#business-continuity) : Reduce supported network-layer denial-of-service risk
  > Why: A traffic flood can interrupt a business service even when its application components remain healthy. DDoS mitigation preserves reachability for covered resources, while continuity planning coordinates incident decisions and complementary application-layer, capacity, and recovery measures.
  > Source: [Azure DDoS Protection capabilities and covered resources](https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-overview)
- [Correlate attacks](#correlate-attacks) -> [Microsoft Sentinel](#sentinel) : Combine Defender incidents with broader security telemetry
  > Why: An attack may span email, identities, endpoints, cloud resources, and non-Microsoft systems. Supported XDR integration brings Defender incidents into the broader SIEM workflow; plan connectors, duplication, permissions, and incident ownership explicitly.
  > Source: [Defender XDR and Sentinel integration](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
- [Microsoft Defender XDR](#defender-xdr) -> [Microsoft Defender for Endpoint](#mde) : Correlate onboarded endpoint signals
  > Why: Defender for Endpoint contributes supported device observations that help explain how an attack executed on a host. XDR can relate that activity to identities, email and application evidence, helping investigators assess the wider incident. Available context depends on endpoint onboarding and sensor coverage.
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
  > Why: MDASH can publish code findings to Microsoft Security Exposure Management for organizational tracking and triage. This connects source-level evidence to accountable remediation, while preview eligibility, approval, and supported scan scope remain specific to MDASH.
  > Source: [AI code security availability and exposure workflow](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)
- [Red: discover exposure](#red-team) -> [Microsoft Perception](#perception) : Coordinate supported exposure-discovery agent workflows
  > Why: Perception coordinates supported discovery work through configured agents and Microsoft-provided playbooks. An explicitly authorized scope defines which assets may be examined; reviewed evidence then moves to an exposure owner for prioritization. The individual discovery agent's availability and permissions determine usable coverage independently of platform availability.
  > Source: [Agentic security operating model and ownership](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
- [Blue: detect & investigate](#blue-team) -> [Microsoft Perception](#perception) : Coordinate supported investigation and detection agents
  > Why: Perception's supported investigation workflows can gather and relate incident evidence so analysts spend less time assembling context. Reviewers check the observations, missing records and alternative explanations, then accept the conclusion or escalate it. The incident retains an accountable owner when an agent contributes analysis.
  > Source: [Agentic security supervision and operating model](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
- [Green: prioritize & remediate](#green-team) -> [Microsoft Perception](#perception) : Prioritize posture work with human ownership and verification
  > Why: Perception can coordinate supported remediation follow-up, but the improvement becomes actionable when a receiving owner accepts its scope and validation criteria. Closure records either a verified fix or a named risk owner's formal acceptance; the latter records residual risk rather than demonstrating a technical reduction.
  > Source: [Agentic security remediation responsibilities](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
- [Agentic security](#agentic-security) -> [Tool-use approvals](#tool-approvals) : Supervise consequential agent actions
  > Why: A security agent may have powerful tools for isolating devices, changing access, or modifying controls. Separate evidence gathering from consequential execution, and require the appropriate authorization and human checkpoints for the action.
  > Source: [Human oversight in the agentic security operating model](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
- [Agentic security](#agentic-security) -> [Exposure prioritization](#exposure-prioritization) : Connect discovery to accountable remediation
  > Why: Exposure prioritization turns agent-generated findings into a manageable improvement queue by combining business importance, attack context and remediation feasibility. Receiving owners accept the selected work and verify the resulting change; accepted risk is tracked separately so faster analysis is not confused with demonstrated risk reduction.
  > Source: [Exposure Management context and prioritization](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)
- [Security operations](#security-operations) -> [Incident runbooks](#incident-runbooks) : Join cyber incident response with service recovery
  > Why: Containing an attack and restoring a business service can conflict, for example when isolation prevents recovery traffic. Agree incident command, evidence preservation, recovery approval, and communication across security and service operations before an incident.
  > Source: [Incident response ownership and procedures](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/incident-response)
