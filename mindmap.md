# Security and Resiliency {#security-resiliency}
> Message: Protect the business and keep it operating through disruption.
> Fact: Protect: reduce opportunities for compromise.
> Fact: Detect and respond: identify threats and limit their impact.
> Fact: Withstand and recover: maintain essential services and restore operations.
> Fact: Govern: align controls and recovery priorities with business risk.
> Security protects identities, data, applications and infrastructure against unauthorized access, misuse and disruption. Resiliency is the ability to withstand failures, maintain essential services and recover when incidents occur. Protection, detection, response and recovery work together to reduce business risk.
>
> These disciplines overlap rather than forming exclusive categories. Compromised identities can expose sensitive data or interrupt services; recovery depends on protected backups, reliable infrastructure and tested operational procedures. Governance establishes priorities and accountability, while security operations investigates threats and coordinates response. AI security intersects all these areas rather than forming an isolated security stack.
>
> Microsoft capabilities support different parts of this picture: Entra manages identity and access, Defender helps prevent and detect threats, Purview supports data security and governance, and Azure provides reliability and recovery capabilities. Effectiveness depends on architecture, configuration and operational practices, not simply on deploying products. Specific features, integrations and licensing vary by service and plan.
> Source: [Zero Trust principles and security pillars](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview)
> Source: [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/)

- Identity & access {#identity-access}
  > Message: Identity security connects trusted actors, appropriate permissions, and recoverable access.
  > Fact: People, workloads, agents, and external users need distinct identity lifecycles.
  > Fact: Authentication, access conditions, and authorization address different decisions.
  > Fact: Identity recovery is part of service resilience.
  > Identity and access management links an actor to the resources and actions it may use. Strong authentication establishes confidence in identity, context-aware access evaluates the circumstances, and least privilege limits the permissions available afterward. Sensitive data and production-changing privileges concentrate the consequences of compromise.
  >
  > Human users, automation, agents, and partners have different credentials, owners, and removal processes. Microsoft Entra provides relevant identity capabilities, but enabling a service does not justify every entitlement. Recovery arrangements also matter: an unavailable identity control plane can prevent administrators from restoring otherwise healthy services.
  > Source: [Microsoft Entra product family](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)

  - Strong authentication {#strong-authentication}
    > Message: Phishing resistance depends on the authentication method and its enrollment and recovery paths.
    > Fact: MFA methods do not all provide phishing resistance.
    > Fact: Enrollment and recovery are part of the authentication boundary.
    > Fact: Entra authentication methods and access policies serve complementary roles.
    > Authentication strength describes more than the number of sign-in factors. A method can add a second factor while remaining susceptible to interception or impersonation. Reducing password dependence therefore differs from establishing phishing resistance, especially for accounts that can change security settings or reach sensitive information.
    >
    > Microsoft Entra ID provides supported authentication methods, and Conditional Access can require an appropriate strength for a resource. That protection also depends on how users enroll and recover access. Weak registration, recovery, or remaining legacy sign-in paths can undermine stronger routine sign-in; application coverage and policy configuration still determine the effective boundary.
    > Source: [Authentication methods and their strengths](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-methods)

    - Microsoft Entra ID {#entra-id}
      > Message: Microsoft Entra ID centralizes identity decisions without replacing authorization governance.
      > Fact: Single sign-on, MFA, passkeys, and Conditional Access support identity control.
      > Fact: Authentication success does not justify every granted permission.
      > Fact: Capabilities depend on plan, application support, and configuration.
      > Microsoft Entra ID is an identity control plane for users and applications, rather than only a password directory. Single sign-on connects applications to centrally managed identities, while supported authentication methods and Conditional Access govern how access is established. The capabilities available depend on the plan and the configured application journey.
      >
      > Authorization remains a separate concern after sign-in. Broad roles, stale memberships, and application permissions can expose resources even when authentication works correctly. Least privilege and identity lifecycle management address those entitlements, while applications and populations outside central identity management remain coverage gaps rather than automatically inheriting Entra controls.
      > Source: [Microsoft Entra overview](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)

  - Context-aware access {#conditional-access}
    > Message: Context-aware access turns identity and device signals into configured resource-access decisions.
    > Fact: Conditional Access is an Entra ID capability, not a separate identity provider.
    > Fact: Policies can use user, device, application, location, and supported risk signals.
    > Fact: Device compliance becomes an access gate only through configured policies.
    > Fact: Policy testing and emergency access protect availability.
    > Conditional Access connects authentication to the conditions under which a resource may be used. Entra can combine identity and environmental signals, while supported identity-risk context can inform the decision. An unmanaged device, risky sign-in, or sensitive application can therefore lead to different access requirements when relevant policies are configured.
    >
    > Intune evaluates managed-device compliance; that result becomes an access restriction only when compliance and Conditional Access policies are linked appropriately. Neither a device finding nor a risk detection proves that access was blocked. Policy testing, justified exceptions, and emergency access reduce the chance that an intended security improvement locks out legitimate users or recovery administrators.
    > Source: [How Conditional Access combines signals and decisions](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)

    - Microsoft Entra ID Protection {#id-protection}
      > Message: Identity risk signals support access decisions and investigation, but do not prove compromise or enforcement.
      > Fact: ID Protection detects risk associated with users and sign-ins.
      > Fact: Supported risk-based policies can guide remediation.
      > Fact: A detection is not proof that an access restriction took effect.
      > Microsoft Entra ID Protection assesses identity risk to help identify users or sign-ins that need attention. Supported risk signals can inform Conditional Access and remediation, while investigators examine the circumstances and consequences of the activity. Assessing whether access should change is different from reconstructing what happened.
      >
      > A detection alone establishes neither malicious intent nor that a configured restriction actually ran. An accountable response process connects the signal to investigation, supported remediation, and evidence of the resulting access decision. Endpoint information may add context, but identity and endpoint findings remain different evidence sources rather than interchangeable conclusions about compromise.
      > Source: [Entra ID Protection](https://learn.microsoft.com/en-us/entra/id-protection/overview-identity-protection)

  - Least privilege {#least-privilege}
    > Message: Least privilege limits permissions to the task, scope, and duration that are justified.
    > Fact: Authentication and authorization solve different problems.
    > Fact: Administrator roles, workload permissions, and content access all need limits.
    > Fact: AI retrieval does not repair excessive underlying permissions.
    > Least privilege aligns access with a legitimate task rather than with the mere ability to sign in. Scope and duration matter alongside the type of permission: an identity may need to read one dataset without administering the service, or perform a temporary operational task without retaining permanent elevation.
    >
    > The principle crosses administrative roles, application identities, and information sharing. An assistant can surface content that a user already has permission to read, making broad content permissions more consequential. Identity reviews, privileged-access controls, and content-access reviews address different parts of the authorization problem; none makes the others unnecessary simply because authentication is strong.
    > Source: [Least privilege in the Zero Trust model](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview)

    - Privileged access {#privileged-access}
      > Message: Administrative authority needs bounded elevation and an accountable emergency path.
      > Fact: Permanent administrative access increases the impact of account compromise.
      > Fact: Time-bound elevation can include approval and an audit trail.
      > Fact: Approval quality depends on meaningful scope and duration.
      > Privileged identities can change security boundaries, production configuration, and recovery arrangements. Their compromise therefore affects more than the resources they routinely administer. Time-bound access reduces standing authority, while approval and audit evidence help explain why a particular administrative task was permitted.
      >
      > Microsoft Entra PIM supports eligible-to-active elevation for supported roles, but the role scope and activation requirements remain design choices. A broad or poorly justified approval can still authorize excessive power. Ownership changes and incident procedures also need a usable emergency path, so administrators can recover services without relying on unexamined permanent privileges as the normal operating model.
      > Source: [Privileged Identity Management and just-in-time access](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure)

      - Microsoft Entra PIM {#pim}
        > Message: PIM separates eligibility for privileged roles from active administrative authority.
        > Fact: Eligible assignments differ from permanently active assignments.
        > Fact: Supported Entra and Azure roles can use time-bound activation.
        > Fact: Activation requirements and review ownership remain configurable decisions.
        > Microsoft Entra Privileged Identity Management supports just-in-time privileged role activation and access reviews for supported Entra and Azure roles. An eligible assignment allows elevation under the applicable conditions rather than leaving the administrator continuously active. The difference reduces standing authority without removing the need for legitimate operational administration.
        >
        > Role scope, activation duration, justification, and any approval requirements determine how useful that boundary is. Emergency access and exception ownership remain necessary because enabling PIM is not itself a complete operating model. Reviews examine whether access should remain available; they do not prove that every action taken during an activation was appropriate.
        > Source: [Privileged Identity Management](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure)

    - Identity lifecycle {#identity-lifecycle}
      > Message: Access must change with responsibilities and end across downstream applications as well as the directory.
      > Fact: Joiner, mover, and leaver processes cover employees and external users.
      > Fact: Role changes can leave stale entitlements behind.
      > Fact: Guests and partners need sponsorship and expiry decisions.
      > Identity lifecycle management connects business responsibility to the access that remains available over time. Joining creates an initial access need; moving changes that need; leaving ends it. Removing obsolete entitlements during a role change matters as much as creating the new ones, because accumulated access can outlive its original justification.
      >
      > Microsoft Entra ID Governance supports relevant lifecycle and entitlement processes, while external users introduce sponsorship and expiry requirements. Disabling a primary directory account is not a complete explanation of downstream access removal. Application accounts, memberships, and other entitlements need clear ownership so that departures and responsibility changes do not leave unexamined access behind.
      > Source: [Identity governance and access lifecycle](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)

      - Microsoft Entra ID Governance {#id-governance}
        > Message: Identity governance makes access-retention decisions accountable without replacing content permissions.
        > Fact: Entitlement management, access reviews, and lifecycle workflows support governance.
        > Fact: Reviewers need ownership and usable entitlement information.
        > Fact: Content sharing and application behavior require separate scrutiny.
        > Microsoft Entra ID Governance supports decisions about who should receive, retain, or lose access as responsibilities change. Entitlement management, recurring access reviews, and lifecycle workflows connect those decisions to an operating process. An accountable business owner and intelligible entitlement information matter because a review is only as useful as the decision it produces.
        >
        > The scope is not identical to content-access governance or application investigation. Reviewing group or application access does not inspect every document-sharing link, and confirming an entitlement does not establish that an OAuth application behaves safely. Content permissions and application behavior therefore remain separate evidence and remediation concerns.
        > Source: [Entra ID Governance](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)

  - Workload identities {#workload-identities}
    > Message: Software needs its own identity, minimal permissions, and a credential lifecycle.
    > Fact: Managed identities and federation can reduce long-lived credentials where supported.
    > Fact: Key Vault protects secrets and keys that remain necessary.
    > Fact: Agent-specific governance does not automatically cover every service principal.
    > A workload identity gives an application or automation process its own authentication and authorization boundary instead of sharing a human account. Supported managed-identity or federation patterns reduce reliance on embedded, long-lived credentials. That change removes a credential-management burden, but the workload still needs an owner and appropriately scoped permissions.
    >
    > Azure Key Vault remains relevant for secrets, keys, or certificates that cannot be eliminated, and access to the vault must itself be authorized. Agents also introduce delegated authority, ownership, and autonomous-action questions beyond ordinary machine authentication. A workload identity is not automatically a governed agent merely because an agent platform can use a related identity framework.
    > Source: [Workload identities and application authentication](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)

    - Microsoft Entra Workload ID {#workload-id}
      > Message: Microsoft Entra Workload ID addresses software identities separately from interactive workforce access.
      > Fact: Applications, services, and containers have non-human identity requirements.
      > Fact: Identity, credential model, and granted permissions are separate decisions.
      > Fact: Agent ownership and delegated authority add further governance questions.
      > Microsoft Entra Workload ID concerns applications, services, and containers rather than employees signing in interactively. Supported workload identity patterns can reduce embedded credentials, while credential handling and granted permissions still need independent assessment. A safer authentication mechanism does not make an unnecessarily powerful application appropriately authorized.
      >
      > Workforce access assumptions do not automatically apply to software identities or their supported risk policies. Ownership identifies who can explain the workload’s purpose, maintain its credentials, and remove unnecessary access. Agent identity builds on machine identity concepts but adds delegated authority and autonomous-action boundaries; it is not simply another name for every existing application identity.
      > Source: [Workload identities](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)

  - Customers & partners {#external-identities}
    > Message: Partner collaboration and customer identity are different access journeys, not interchangeable configurations.
    > Fact: B2B collaboration differs from customer application registration and sign-in.
    > Fact: Tenant, authentication, and support requirements depend on the journey.
    > Fact: External access still needs ownership and removal processes.
    > External identity design begins with the relationship between the organization and the person. A partner collaborating on organizational resources and a customer registering for a public-facing application have different access purposes, tenant arrangements, and lifecycle expectations. Treating them as one generic guest-user pattern can obscure access and support ownership.
    >
    > Microsoft Entra External ID provides supported scenarios, but their authentication and lifecycle controls must fit the actual journey. Onboarding alone does not establish continuing need for access. Sponsorship, changes in the relationship, and removal responsibilities remain important after the initial sign-in experience is working, particularly when access reaches business information.
    > Source: [External ID scenarios and identity boundaries](https://learn.microsoft.com/en-us/entra/external-id/external-identities-overview)

    - Microsoft Entra External ID {#external-id}
      > Message: Microsoft Entra External ID capabilities depend on the external-user scenario and tenant model.
      > Fact: Partner collaboration and customer identity have different requirements.
      > Fact: Authentication, branding, lifecycle, and licensing depend on the chosen journey.
      > Fact: Strong authentication and access removal remain scenario-specific responsibilities.
      > Microsoft Entra External ID supports external-user scenarios rather than a single interchangeable configuration. Collaboration with partners and identity for customer-facing applications differ in tenant design, registration, and sign-in experience. The relevant capabilities and licensing therefore depend on the intended audience and journey rather than the product name alone.
      >
      > Authentication strength, branding requirements, and lifecycle controls need to be considered together for that scenario. A successful external sign-in does not establish which business information the person should retain access to. Ownership, ongoing review, and removal remain necessary, while capabilities from one external identity model should not be assumed to exist unchanged in another.
      > Source: [External identities](https://learn.microsoft.com/en-us/entra/external-id/external-identities-overview)

  - Secure user connectivity {#secure-connectivity}
    > Message: Identity-aware user access is different from trusting an entire network location.
    > Fact: Internet and private application destinations need different access paths.
    > Fact: Application-scoped access differs from broad network reachability.
    > Fact: User connectivity complements workload-to-workload network protection.
    > Secure user connectivity ties access to identity and policy instead of assuming that a user on a corporate network is trustworthy. Access to a specific application can be narrower than access to the surrounding network, reducing the reach available through one user journey. The actual enforcement point still needs the relevant traffic and policy context.
    >
    > Microsoft Entra Internet Access and Private Access address different destination types within this approach. Neither should be treated as the whole network security architecture: workload-to-workload traffic can follow paths unrelated to interactive user access. Application connectivity, resource authorization, and network protection remain complementary boundaries rather than one automatic product integration.
    > Source: [Global Secure Access architecture and traffic acquisition](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)

    - Microsoft Entra Internet Access {#entra-internet-access}
      > Message: Internet Access visibility depends on the traffic acquired and the inspection features enabled.
      > Fact: Global Secure Access provides an identity-centric web and AI gateway path.
      > Fact: Shadow AI discovery identifies application use, not every prompt.
      > Fact: Generative AI Insights adds supported prompt and remote MCP visibility.
      > Fact: Platform, inspection, licensing, privacy, and feature availability constrain coverage.
      > Microsoft Entra Internet Access operates on acquired network traffic. Shadow AI discovery identifies application use; prompt inspection and supported remote MCP visibility represent additional levels of observation through Generative AI Insights. Application discovery alone is not evidence that every conversation or agent action has been inspected.
      >
      > Coverage depends on forwarded traffic, configured inspection, supported platforms, and feature availability. Privacy and licensing constraints also affect usable visibility. AI access governance still needs identity and data controls for paths that do not traverse the gateway. This is not endpoint detection, and supported agent discovery does not imply that every agent, local tool, or alternative execution path is visible or governed.
      > Source: [Microsoft Entra product family](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
      > Source: [Global Secure Access Shadow AI discovery](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
      > Source: [Generative AI Insights (preview)](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)

    - Microsoft Entra Private Access {#private-access}
      > Message: Private Access applies identity-aware connectivity to supported private resources, not every VPN use case.
      > Fact: Private application access depends on the application and user journey.
      > Fact: Reachability and client prerequisites affect deployment suitability.
      > Fact: Private Access is distinct from a service private endpoint through Private Link.
      > Microsoft Entra Private Access supports identity-aware connectivity to private applications and resources. Its value depends on the actual access journey, including which resource must be reachable and which client requirements apply. Narrowing a user’s connection to the required application differs from granting broad network access.
      >
      > This is not a guarantee of a drop-in replacement for every VPN scenario. Application behavior, connectivity dependencies, and deployment prerequisites remain relevant to suitability. It is also different from Azure Private Link: giving a managed service a private endpoint is not the same mechanism as governing a user’s identity-aware access to a private application.
      > Source: [Microsoft Entra product family](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)

- Data protection {#data-protection}
  > Message: Data protection combines sensitivity, access, movement, and lifecycle controls before and after AI adoption.
  > Fact: Discovery and classification identify information that needs protection.
  > Fact: Permissions, DLP, and encryption address different exposure mechanisms.
  > Fact: Retention decisions and data posture complete the lifecycle view.
  > Data protection connects what information means to how it may be accessed, used, moved, and retained. Classification identifies sensitivity; permission controls limit who can reach content; DLP addresses inappropriate handling; and encryption protects confidentiality under specific key and authorization assumptions. These are complementary mechanisms rather than interchangeable labels for the same control.
  >
  > Retention and cleanup determine how long information should remain, while data posture helps prioritize exposure. AI can make existing information easier to discover, increasing the importance of these foundations without replacing them. Ownership is necessary across the lifecycle because a sensitive document can remain exposed even when one protection mechanism is configured correctly.
  > Source: [Microsoft Purview overview](https://learn.microsoft.com/en-us/purview/purview)

  - Discover & classify {#classification}
    > Message: Classification connects information sensitivity to meaningful handling rules, not automatic universal protection.
    > Fact: Clear definitions and owners matter alongside automated discovery.
    > Fact: Sensitivity labels express an information-handling scheme.
    > Fact: DLP can use supported classification conditions to audit, warn, or restrict.
    > Discovery identifies information that may need protection, while classification relates its meaning and business consequences to handling rules. A usable scheme gives owners and users consistent definitions rather than relying solely on automatic detection. A classification name on an item does not itself configure every access, sharing, or encryption control.
    >
    > Microsoft Purview sensitivity labels can express that scheme, and supported DLP conditions can turn sensitivity information into decisions about particular actions. Sensitive information types, labels, and other supported conditions provide different recognition mechanisms. Their usefulness depends on whether the selected conditions identify the information that matters in the relevant location and business context.
    > Source: [Information protection and classification](https://learn.microsoft.com/en-us/purview/information-protection)

    - Sensitivity labels {#sensitivity-labels}
      > Message: A sensitivity label expresses a handling decision; its protection depends on configured and supported settings.
      > Fact: Labels can be user-applied, default, or automatic where supported.
      > Fact: Label meaning, publishing scope, encryption, and sharing settings are separate choices.
      > Fact: A classification name alone does not resolve sensitive-data exposure.
      > Sensitivity labels make an information-handling decision visible and, where supported and configured, actionable. Their business meaning needs to align with any encryption or sharing behavior attached to them. Publishing scope also matters because a well-defined label cannot guide users or applications that do not receive the relevant policy.
      >
      > Microsoft Purview Information Protection provides associated labeling and protection capabilities. User selection, defaults, and supported automation address different application situations rather than guaranteeing identical behavior everywhere. A label without the appropriate protection settings does not repair broad permissions or prevent every sensitive-data flow; access controls and action-specific policies remain separate parts of the design.
      > Source: [What sensitivity labels do and where they apply](https://learn.microsoft.com/en-us/purview/sensitivity-labels)

      - Microsoft Purview Information Protection {#information-protection}
        > Message: Purview Information Protection connects discovery and labels to protection in supported applications and services.
        > Fact: Discovery, classification, and sensitivity labeling support information protection.
        > Fact: DLP evaluates particular handling actions rather than replacing labels.
        > Fact: Excessive permissions remain a separate access-governance problem.
        > Microsoft Purview Information Protection links knowledge of sensitive information to supported labeling and protection experiences. A useful protection boundary follows the actual applications, users, and locations involved in sharing. Product coverage is not equivalent to every file format, application journey, or destination having the same protection behavior.
        >
        > Sensitivity labels express handling decisions, DLP evaluates supported data-handling actions, and permission review addresses excessive access. These controls complement one another rather than making any single label a complete protection program. The distinction remains important when an AI assistant consumes source material: changing how information is retrieved does not remove the need for appropriate source permissions and supported protection mechanisms.
        > Source: [Purview Information Protection](https://learn.microsoft.com/en-us/purview/information-protection)

  - Prevent data leakage {#data-leakage}
    > Message: Leakage prevention depends on the sensitive content, attempted action, and destination.
    > Fact: Data in motion creates risks beyond sensitivity at rest.
    > Fact: Warnings and restrictions need proportionate handling rules.
    > Fact: Endpoints, browsers, Microsoft 365, and AI paths have different coverage.
    > Leakage prevention examines what someone or something is attempting to do with information and where that information will go. A sensitive item at rest and an attempted copy to an unauthorized destination are different policy situations. Content recognition alone is insufficient without the relevant action, destination, and enforcement coverage.
    >
    > Microsoft Purview DLP implements supported content- and context-aware policies, while AI introduces prompts, responses, and connectors as additional paths to consider. Education, warnings, justification, and blocking represent different responses where supported; their suitability depends on business impact and confidence in detection. Coverage in one application or endpoint path is not a guarantee of equivalent protection elsewhere.
    > Source: [DLP policies, locations, and enforcement](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)

    - Microsoft Purview DLP {#dlp}
      > Message: Purview DLP translates supported content and context into tuned, accountable handling controls.
      > Fact: Classification conditions and contextual signals drive policy decisions.
      > Fact: Coverage depends on the location and action being evaluated.
      > Fact: Policy tuning, exception ownership, and investigation determine operational value.
      > Microsoft Purview Data Loss Prevention uses supported classification and contextual conditions to detect sensitive-data movement and apply configured controls. The relevant unit of coverage is a location and action, not the product name alone. An endpoint operation, browser interaction, or AI-related flow can have different prerequisites and enforcement options.
      >
      > Discovery and policy tuning help reveal unintended matches before broad restrictions disrupt legitimate work. Alerts and exceptions also need owners, because detection without investigation or a durable exception process can leave risk unresolved. Effectiveness concerns reduced leakage and manageable disruption, not only the number of matches or the existence of a configured policy.
      > Source: [Purview Data Loss Prevention](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)

  - Reduce oversharing {#access}
    > Message: Reducing oversharing requires changing excessive permissions, not relying on AI to conceal them.
    > Fact: Broad links, stale memberships, and ownerless sites expose information.
    > Fact: Group and application entitlements can open access to substantial content.
    > Fact: Identity reviews do not inspect every content-sharing link.
    > Oversharing is an authorization problem in which legitimate users or applications can reach more information than their tasks require. AI can make already-accessible information easier to find, increasing the consequences of broad permissions without changing their underlying justification. Hiding an item from a discovery experience is not equivalent to removing access.
    >
    > Content governance and identity governance examine different contributing paths. Group membership and application entitlements may expose large bodies of information, while site permissions and sharing links introduce additional scope. Microsoft Entra ID Governance and SharePoint Advanced Management support different parts of this work; an identity access review alone is not a complete scan of content-sharing links.
    > Source: [SharePoint Advanced Management and content access governance](https://learn.microsoft.com/en-us/sharepoint/advanced-management)

    - SharePoint Advanced Management {#sam}
      > Message: SharePoint Advanced Management supports content governance, but restricting discovery is not removing access.
      > Fact: Supported SharePoint and OneDrive scenarios include lifecycle and oversharing controls.
      > Fact: Content ownership affects both exposure and information quality.
      > Fact: Restricted content discovery and actual access restrictions address different problems.
      > SharePoint Advanced Management supports ownership, lifecycle, and oversharing work for supported SharePoint and OneDrive scenarios. Content sprawl is not only a storage concern: stale or ownerless information can remain broadly accessible and can mislead people or assistants that retrieve it. Content governance therefore connects information exposure with ongoing usefulness.
      >
      > Restricted content discovery changes a discovery experience, whereas actual access restrictions address who may reach the content. The distinction matters for Copilot data readiness because less visible content can still have excessive permissions. Owner-led review of sharing, access, and lifecycle provides the accountability that a configured discovery control cannot supply on its own.
      > Source: [SharePoint Advanced Management](https://learn.microsoft.com/en-us/sharepoint/advanced-management)

  - Data posture {#data-posture}
    > Message: Data posture prioritizes sensitive-data exposure without equating it to infrastructure posture.
    > Fact: Sensitivity, exposure, use, and business impact jointly shape data risk.
    > Fact: Purview-centered data insights differ from infrastructure and attack-path context.
    > Fact: Common priorities do not imply identical coverage or a shared dashboard.
    > Data posture examines where sensitive information is exposed and how people, applications, or AI use it. It turns discovery into prioritization by considering business consequences alongside visibility and access. A large inventory or a high volume of alerts does not by itself identify the most consequential data risk.
    >
    > Microsoft DSPM provides supported data-security insights, while cloud posture management contributes infrastructure and attack-path context. These perspectives can inform a common risk decision without having identical coverage or a universally shared dashboard. Coordinated ownership matters when the necessary response spans a data owner, an identity entitlement, and a cloud resource configuration rather than belonging to one tool.
    > Source: [Data Security Posture Management and risk insights](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)

    - Microsoft DSPM (preview) {#dspm}
      > Message: The unified DSPM preview connects supported data-risk insights to investigation and protection, not guaranteed remediation.
      > Fact: Microsoft DSPM brings data-risk discovery, protection, and investigation into the Purview experience.
      > Fact: The newer unified experience is preview and differs from classic experiences.
      > Fact: A dashboard does not prove complete coverage or removal of risky permissions.
      > Microsoft Data Security Posture Management contributes to data posture by connecting supported discovery and risk information with investigation and protection work. These insights can inform Copilot data readiness and understanding of AI use, but their value depends on which sources and activities are actually represented in the experience.
      >
      > The newer unified experience is preview and must be distinguished from classic DSPM experiences rather than treated as the same capability set. A risk dashboard is not evidence that every relevant dataset has been examined or that a risky permission has been removed. Protection outcomes still require an accountable response and evidence from the affected control.
      > Source: [Microsoft Purview solution areas and DSPM status](https://learn.microsoft.com/en-us/purview/purview)
      > Source: [Data Security Posture Management](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)

  - Insider risk {#insider-risk}
    > Message: Insider-risk investigation requires context, privacy safeguards, and proportionate human judgment.
    > Fact: Legitimate access can be used harmfully, deliberately or accidentally.
    > Fact: Unusual behavior is not proof of malicious intent.
    > Fact: Case access, evidence standards, and escalation need organizational oversight.
    > Insider risk concerns potentially harmful use of access that may be legitimate in itself. An unusual action can reflect malicious behavior, a mistake, or a valid business circumstance. Signal correlation can help identify activity worth examining, but the interpretation requires context rather than a conclusion about intent from an alert alone.
    >
    > Microsoft Purview Insider Risk Management supports relevant signal correlation, while audit and investigation processes govern evidence and reviewer permissions. Proportionate controls, privacy safeguards, and human review are therefore central to the operating model. Case visibility and escalation authority need to match the sensitivity of the evidence and the potential consequences for the individual.
    > Source: [Insider risk signals, policies, and privacy](https://learn.microsoft.com/en-us/purview/insider-risk-management)

    - Microsoft Purview Insider Risk Management {#insider-risk-management}
      > Message: Purview Insider Risk Management correlates supported signals for review, not automatic judgments about people.
      > Fact: Configured signals help identify possible data leaks and other insider risks.
      > Fact: Contextual investigation and controlled case access remain necessary.
      > Fact: DLP event controls and insider-risk correlation serve different purposes.
      > Microsoft Purview Insider Risk Management uses configured, supported signals to help identify and investigate potential misuse or data leakage. Correlating activity can reveal a pattern worth reviewing, but the pattern still needs a business and operational context. A risk indicator is not an adjudication of a person’s intent.
      >
      > The service complements Purview DLP, which can act on specific data-handling events rather than replacing investigation with a risk score. Controlled case access, contextual review, and defensible escalation connect signals to accountable human decisions. False positives remain a practical concern because legitimate work can resemble risky behavior when the evidence is considered without its surrounding circumstances.
      > Source: [Microsoft Purview solution areas](https://learn.microsoft.com/en-us/purview/purview)

  - Retention & cleanup {#legacy-data}
    > Message: Retention preserves justified information; cleanup reduces unnecessary exposure; backups serve recovery.
    > Fact: Keep, archive, and delete decisions require an owner and purpose.
    > Fact: Stale information can create exposure, cost, and retrieval confusion.
    > Fact: Compliance retention and incident recovery are different objectives.
    > Retention and cleanup balance legitimate preservation against the exposure and confusion caused by unnecessary information. A document can remain accessible long after its business value has faded, while obligations may require other information to remain available. Keeping everything indefinitely does not resolve that tension or establish a defensible purpose for retention.
    >
    > Microsoft Purview Data Lifecycle Management implements supported retention decisions, and content lifecycle management also affects retrieval and answer quality. Backups and restore arrangements serve recovery objectives rather than replacing legal retention policy. The ownership and rationale for keeping, archiving, or deleting information therefore remain necessary even when technical retention and backup mechanisms both exist.
    > Source: [Data Lifecycle Management and retention](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)

    - Microsoft Purview Data Lifecycle Management {#data-lifecycle}
      > Message: Purview Data Lifecycle Management implements retention and deletion decisions subject to preservation requirements.
      > Fact: Retention and deletion apply to supported Microsoft 365 information.
      > Fact: Records Management adds controls for information declared as records.
      > Fact: Legal preservation can change when information may be disposed of.
      > Microsoft Purview Data Lifecycle Management applies retention and deletion policies to supported Microsoft 365 information. These settings implement a prior decision about what information should remain and for how long; they do not supply the business meaning or ownership of the content. Records Management provides additional controls for information declared as records.
      >
      > Disposal also intersects legal and investigative requirements. Purview eDiscovery can introduce preservation requirements that affect deletion decisions, so a cleanup target is not a sufficient reason to dispose of information. Accountable ownership, applicable obligations, and business exceptions remain necessary context for supported policies rather than consequences of simply enabling automated retention or deletion.
      > Source: [Microsoft Purview compliance solutions](https://learn.microsoft.com/en-us/purview/purview)

  - Encryption & keys {#encryption}
    > Message: Encryption protects confidentiality only while keys, endpoints, and decryption authority remain controlled.
    > Fact: Data at rest and in transit need appropriate protection.
    > Fact: Authorized decryption makes access control as important as encryption.
    > Fact: Key ownership, rotation, recovery, and compromise response affect availability.
    > Encryption protects information under assumptions about key control, endpoint security, and authorized decryption. Information can be encrypted and still be exposed to an identity that legitimately holds overly broad access. Protecting stored or transmitted data therefore does not remove the need to decide who may decrypt or use it.
    >
    > Azure Key Vault supports key and secret management, while least privilege limits access to those capabilities. Key ownership, rotation, and recovery also influence service continuity: data that cannot be decrypted when needed may be unavailable despite remaining intact. Identity recovery and data portability consequently depend on preserving usable, controlled access to the necessary keys.
    > Source: [Key Vault secrets, keys, and certificates](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)

    - Azure Key Vault {#key-vault}
      > Message: Key Vault protects stored credentials and keys, while applications remain responsible for their later use.
      > Fact: Secrets, keys, and certificates have distinct lifecycle requirements.
      > Fact: Access, rotation, deletion protection, and recovery require planning.
      > Fact: Workload identities can eliminate some stored secrets.
      > Fact: Exposed credentials may need revocation, not merely relocation.
      > Azure Key Vault belongs within an application’s credential and key lifecycle rather than replacing that lifecycle. It manages secrets, keys, and certificates, but authorized retrieval is only one part of safe use. Application behavior after retrieval can still expose a value or use it with excessive downstream permissions.
      >
      > Workload identity patterns can reduce the secrets that need storing, while secret scanning may reveal credentials that should be revoked rather than moved into a vault. Access control, rotation, deletion protection, and recovery remain connected operational concerns. Application recovery must account for key or credential changes rather than assuming secure storage automatically makes every consumer resilient.
      > Source: [End-to-end Azure security](https://learn.microsoft.com/en-us/azure/security/fundamentals/end-to-end)

- Threat protection {#threat-protection}
  > Message: Threat protection connects prevention, detection, and response across distinct attack surfaces.
  > Fact: Devices, email, identities, SaaS, and OT provide different evidence.
  > Fact: Visibility depends on supported signals and appropriate onboarding.
  > Fact: Vulnerability and exposure management reduce opportunities for attack.
  > Fact: Security operations investigates and coordinates response.
  > Threat protection covers several views of the same incident rather than a single protective boundary. A malicious message, a compromised identity, and suspicious endpoint activity can be related stages, but each requires its own usable evidence. Missing onboarding or unsupported signals leave gaps even when a security product is licensed.
  >
  > Vulnerability management and external exposure discovery address opportunities before exploitation; they do not replace investigation of active threats. Security operations brings the evidence together and coordinates response. Conceptual relationships between these areas do not establish that every product shares signals or performs automatic containment.
  > Source: [Microsoft Sentinel and Defender XDR](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)

  - Endpoints {#endpoints}
    > Message: Device management and endpoint threat response solve complementary problems.
    > Fact: Endpoint protection covers supported user devices and servers.
    > Fact: Intune manages device configuration, applications, and compliance.
    > Fact: Defender for Endpoint supplies threat evidence and response.
    > Fact: Configured risk and compliance signals can influence access.
    > An endpoint is both a place where legitimate work happens and a possible attacker foothold. Management establishes configuration and compliance expectations, while threat detection examines evidence of compromise. A managed device is not necessarily monitored for threats, and a detected threat does not by itself establish the device management or access outcome.
    >
    > In supported Defender, Intune, and Entra configurations, device risk can affect compliance and consequently application access. That chain depends on integrations and policies, not merely product presence. Device and server coverage, containment authority, and access enforcement therefore remain separate operational responsibilities.
    > Source: [Endpoint protection and response capabilities](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint)
    > Source: [Intune compliance signals in Conditional Access](https://learn.microsoft.com/en-us/intune/intune-service/protect/conditional-access)

    - Microsoft Defender for Endpoint {#mde}
      > Message: Defender for Endpoint provides device evidence and response, with separately configured integrations.
      > Fact: Prevention, detection, investigation, and response address endpoint threats.
      > Fact: Onboarding determines which supported devices produce evidence.
      > Fact: Device signals can contribute to Defender XDR investigations.
      > Fact: Cloud-app discovery and access decisions require supported integrations.
      > Microsoft Defender for Endpoint supplies evidence from the device perspective, helping distinguish a suspicious event from broader endpoint compromise. Investigation and containment depend on the onboarded device estate and the response capabilities available for those systems. Authority to contain a business-critical machine is an operational decision, not a consequence of merely viewing its alert.
      >
      > Supported integrations can contribute device evidence to Defender XDR, cloud-app discovery, and context-aware access designs. Those uses have different configuration and coverage requirements. Device discovery does not establish universal monitoring, and a device-risk signal does not automatically change access without the corresponding policy chain.
      > Source: [Defender XDR product integrations](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)

    - Microsoft Intune {#intune}
      > Message: Intune manages devices and applications; threat detection remains a distinct capability.
      > Fact: Configuration, application protection, and compliance are management functions.
      > Fact: Device ownership and use influence the management approach.
      > Fact: Compliance can inform configured context-aware access policies.
      > Fact: Intune does not replace Defender for Endpoint threat investigation.
      > Microsoft Intune addresses the management state of supported devices and applications. Configuration and application protection establish expectations for business use, while compliance describes whether a device meets configured requirements. Corporate, personally owned, and shared devices can have different ownership and usage constraints, so a single management assumption may not fit the entire estate.
      >
      > Compliance can contribute to context-aware access when the relevant integrations and policies are configured. It is not equivalent to proof that a device is free from compromise. Management coverage, threat visibility through complementary endpoint protection, and authorization to a business resource are separate concerns with different enforcement points.
      > Source: [Microsoft Intune overview](https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/what-is-intune)

  - Email & collaboration {#email-collaboration}
    > Message: Email protection must connect malicious content with subsequent identity and device activity.
    > Fact: Messages, links, attachments, and collaboration channels can introduce threats.
    > Fact: Defender for Office 365 covers supported protection and investigation scenarios.
    > Fact: Strong authentication limits some downstream credential abuse.
    > Fact: User reporting and correlated investigation complement technical prevention.
    > Email and collaboration channels can deliver harmful content or initiate account compromise. The security consequence may continue after the original message through identity misuse or endpoint activity, so message disposition alone is not the whole incident. Supported protection and investigation from Defender for Office 365 form one part of that evidence chain.
    >
    > User awareness and reporting complement technical controls by bringing suspicious interactions into investigation. Strong authentication reduces some credential-abuse paths, but does not make malicious collaboration content harmless. Correlating message, identity, and device events helps establish consequences without assuming that every workload or external sharing path has identical coverage.
    > Source: [Defender for Office 365 protection and investigation](https://learn.microsoft.com/en-us/defender-office-365/mdo-about)

    - Microsoft Defender for Office 365 {#defender-office}
      > Message: Defender for Office 365 protection and investigation depend on workload coverage and plan.
      > Fact: Supported Microsoft 365 collaboration workloads provide the protection scope.
      > Fact: Email and collaboration evidence can contribute to Defender XDR.
      > Fact: Advanced investigation and training capabilities depend on the selected plan.
      > Fact: Removing a message does not establish that compromise has ended.
      > Microsoft Defender for Office 365 contributes email and collaboration evidence to threat protection and Defender XDR. Coverage follows the supported workload, onboarding, and selected plan rather than an assumption that all collaboration activity is equally protected. Prevention, investigation, and training requirements therefore have different capability and entitlement implications.
      >
      > An investigation can extend beyond message removal to subsequent identity access and device activity. A delivered message may already have influenced a user or enabled later compromise before remediation occurs. Connecting those events helps establish incident scope, while the actual supported integrations determine which evidence investigators can use.
      > Source: [Defender XDR product integrations](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)

  - Identity attacks {#identity-attacks}
    > Message: Preventing risky access and detecting identity compromise address different attack stages.
    > Fact: Identity attacks can abuse credentials, tokens, or identity infrastructure.
    > Fact: Defender for Identity supports identity-threat investigation.
    > Fact: Entra ID Protection evaluates supported user and sign-in risk.
    > Fact: A detection does not automatically trigger an access policy.
    > Identity compromise is broader than an incorrect password or a single risky sign-in. Credentials, tokens, and identity infrastructure can be abused to obtain access or retain it after the initial entry. Strong authentication reduces some entry paths, while detection is still needed for activity that occurs after an identity has been compromised.
    >
    > Defender for Identity and Entra ID Protection contribute different perspectives: infrastructure-based investigation and supported identity-risk evaluation. Correlation can connect them, including in hybrid environments, but does not erase their separate responsibilities. An identity detection does not automatically invoke a sign-in restriction without a supported, configured access-policy relationship.
    > Source: [Defender for Identity signals and detection](https://learn.microsoft.com/en-us/defender-for-identity/what-is)

    - Microsoft Defender for Identity {#defender-identity}
      > Message: Defender for Identity investigates threats through supported identity-infrastructure evidence.
      > Fact: Sensor placement and configuration determine observable activity.
      > Fact: Supported identity environments define investigation coverage.
      > Fact: Identity evidence can contribute to Defender XDR.
      > Fact: Entra ID Protection supplies complementary identity-risk capabilities.
      > Microsoft Defender for Identity adds identity-infrastructure evidence to investigations of credential abuse and other identity threats. The evidence available to an analyst depends on sensor placement, configuration, and the supported environment. A hybrid identity estate therefore needs coverage understood at the infrastructure level rather than assumed from the presence of cloud sign-in records.
      >
      > Entra ID Protection focuses on supported identity-risk signals and remediation; it is complementary, not another name for the same service. Defender XDR can provide cross-domain investigation context in supported configurations. Neither conceptual association establishes complete infrastructure visibility or an automatic access restriction for each identity detection.
      > Source: [Defender XDR product integrations](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)

  - SaaS & OAuth apps {#saas-security}
    > Message: SaaS security covers both user activity and persistent application permissions.
    > Fact: Cloud-app discovery and SaaS posture address service use and configuration.
    > Fact: OAuth consent can create access beyond the original interactive session.
    > Fact: Application permissions and consent ownership require continuing review.
    > Fact: Access governance complements investigation of malicious app behavior.
    > A SaaS application has two relevant access perspectives: what users do through the service and what an application is allowed to do with organizational data. OAuth consent can establish an access path that outlasts the interactive session in which it was granted. Discovery of SaaS use alone does not explain that permission footprint.
    >
    > Defender for Cloud Apps supports discovery and app-security scenarios, while identity governance addresses entitlements that become inappropriate as owners or business needs change. Reviewing unused or excessive permissions and consent ownership complements threat monitoring. Access reviews and lifecycle processes do not replace investigation when application behavior itself appears malicious.
    > Source: [Cloud Apps discovery, app risk, and SaaS protection](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)

    - Microsoft Defender for Cloud Apps {#mdca}
      > Message: Defender for Cloud Apps focuses on SaaS use and application risk, not infrastructure posture.
      > Fact: Discovery, SaaS posture, app governance, and threat protection have distinct roles.
      > Fact: Supported cloud-app evidence can contribute to Defender XDR.
      > Fact: Discovery of an AI service does not imply inspection of every prompt.
      > Fact: Defender for Cloud has a different infrastructure and workload focus.
      > Microsoft Defender for Cloud Apps addresses the applications people use and the permissions and activities associated with them. Discovery establishes evidence of service use; posture, governance, and threat investigation address different questions about that use. The supported scenario and available signals determine what can be assessed rather than the product name alone.
      >
      > Its relationship to AI-use discovery does not mean that discovering an AI service provides visibility into every prompt or data exchange. Supported signals can also inform Defender XDR investigations. Microsoft Defender for Cloud instead focuses on cloud infrastructure and workloads, so the two products should not be treated as interchangeable posture tools.
      > Source: [Defender for Cloud Apps overview](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)

  - Vulnerability management {#vulnerability-management}
    > Message: Vulnerability management ends with verified risk reduction, not a findings list.
    > Fact: Known weaknesses need asset context and accountable remediation.
    > Fact: Exposure, reachability, and business impact shape priority.
    > Fact: Remediation can involve patches, configuration, or application changes.
    > Fact: Source-code discovery complements deployed-asset assessment.
    > Vulnerability management turns evidence about weaknesses into an owned remediation process. Severity alone does not establish business urgency: a reachable weakness in a critical workload can be more consequential than an isolated finding. Supported Defender Vulnerability Management and Defender for Cloud assessments contribute asset, workload, and exposure context to that decision.
    >
    > The process includes assignment, remediation, and verification that the relevant risk has changed. Patching is only one possible response. Source-code analysis investigates a different evidence source and can reveal defects beyond deployed-asset inventory; it does not replace known-vulnerability assessment, operational remediation, or validation of closure.
    > Source: [Vulnerability assessment and remediation workflows](https://learn.microsoft.com/en-us/defender-vulnerability-management/defender-vulnerability-management)

    - Microsoft Defender Vulnerability Management {#defender-vulnerability-management}
      > Message: Defender Vulnerability Management connects supported asset findings with prioritized remediation.
      > Fact: Software and configuration assessment depend on supported asset coverage.
      > Fact: Available capabilities depend on the offering.
      > Fact: Exposure context complements finding severity.
      > Fact: Remediation is not limited to operating-system updates.
      > Microsoft Defender Vulnerability Management supports assessment of software and configuration weaknesses across covered assets. Its findings become more useful when related to exposure and business consequences rather than treated as an undifferentiated patch queue. The selected offering and deployed coverage limit what the assessment can establish about the overall estate.
      >
      > Azure Update Manager can support remediation of some operating-system findings, but this is not a universal fix path or an assumed integration. Application defects, configuration weaknesses, and accepted risks require different actions and owners. Verification concerns whether the relevant weakness and exposure changed, not simply whether an update job completed.
      > Source: [Defender Vulnerability Management](https://learn.microsoft.com/en-us/defender-vulnerability-management/defender-vulnerability-management)

    - Azure Update Manager {#update-manager}
      > Message: Azure Update Manager supports update remediation, but successful execution is not risk closure.
      > Fact: Assessment and deployment cover supported Azure and Arc-enabled servers.
      > Fact: Maintenance windows constrain operational update scheduling.
      > Fact: Change control and recovery planning accompany patch deployment.
      > Fact: Post-update validation establishes outcome beyond job completion.
      > Azure Update Manager addresses an operational part of vulnerability management: assessment and deployment of supported updates. Azure and Arc-enabled server coverage must match the actual supported estate. An operating-system update can resolve some weaknesses, but application defects, configuration errors, and other exposures may need a different remediation route entirely.
      >
      > Maintenance windows coordinate changes with service constraints. Safe-release and incident-runbook principles add change control, recovery expectations, and responsibility for validating the result. A completed update job establishes execution status, not proof that the service is healthy or every relevant weakness has disappeared. Risk closure depends on checking the intended security and operational outcome.
      > Source: [Azure Update Manager](https://learn.microsoft.com/en-us/azure/update-manager/overview)

  - Internet-facing exposure {#external-exposure}
    > Message: External exposure discovery tests the asset boundary the organization assumes it owns.
    > Fact: Internet-visible assets may differ from the internal inventory.
    > Fact: Unmanaged deployments and unclear ownership create exposure.
    > Fact: Defender EASM contributes external discovery evidence.
    > Fact: Business impact and reachability inform remediation priority.
    > Internet-facing exposure concerns assets and paths observable outside the organization’s assumed boundary. An internal inventory describes expected ownership; external discovery supplies a different perspective that can reveal systems omitted from normal processes. A discovered asset still needs validation and context before it becomes reliable evidence of organizational exposure.
    >
    > Defender EASM supports this external view, while exposure prioritization connects findings with ownership and business significance. An unmanaged deployment or an unassigned retirement decision can sustain risk even without a newly reported vulnerability. Discovery, ownership validation, security review, and remediation are related activities rather than interchangeable conclusions from a scan.
    > Source: [External attack surface discovery and inventory](https://learn.microsoft.com/en-us/azure/external-attack-surface-management/overview)

    - Microsoft Defender EASM {#easm}
      > Message: Defender EASM discovers external assets; validated ownership turns observations into usable inventory.
      > Fact: Discovery focuses on internet-facing assets and external exposure.
      > Fact: Observed assets need validation and an accountable owner.
      > Fact: Exposure findings support vulnerability and remediation workflows.
      > Fact: External discovery does not replace application penetration testing.
      > Microsoft Defender External Attack Surface Management supplies an outside view of assets that may belong to the organization. The result is a set of observations to validate, not an automatic declaration that every discovered system is owned, vulnerable, or compromised. Ownership establishes where findings should enter normal inventory and security processes.
      >
      > Validated assets can then be assessed through vulnerability management and authorized testing. These activities answer different questions: discovery establishes potential exposure, while testing evaluates weaknesses within an agreed scope. External observation alone is neither proof of a successful attack nor a substitute for application penetration testing and accountable remediation.
      > Source: [Defender EASM overview](https://learn.microsoft.com/en-us/azure/external-attack-surface-management/overview)

  - OT & IoT {#ot-iot}
    > Message: OT and IoT protection must respect physical safety and service availability.
    > Fact: Connected operational devices can affect physical processes.
    > Fact: Supported visibility differs from office endpoint protection.
    > Fact: Safety, uptime, and maintenance windows constrain security changes.
    > Fact: Incident procedures need operational authority and context.
    > Operational technology and connected devices link digital activity to physical processes and business availability. A response suitable for an office workstation may disrupt production or introduce safety consequences when applied to an operational device. Security coverage therefore depends not only on visibility, but also on what intervention the environment can tolerate.
    >
    > Defender for IoT supplies supported visibility rather than a universal response model for every connected device. Business-continuity planning and incident runbooks define acceptable actions, maintenance constraints, and operational authority. Discovery and threat findings become actionable only when investigation and response preserve the environment’s safety and uptime requirements.
    > Source: [Defender for IoT capabilities and deployment options](https://learn.microsoft.com/en-us/azure/defender-for-iot/)

    - Microsoft Defender for IoT {#defender-iot}
      > Message: Defender for IoT visibility is bounded by deployment model, protocols, and operational constraints.
      > Fact: Discovery and monitoring cover supported OT and IoT scenarios.
      > Fact: Deployment choices and protocol support determine available evidence.
      > Fact: Findings need operational context in security operations.
      > Fact: Response authority must account for safety and uptime.
      > Microsoft Defender for IoT supports visibility into particular operational and connected-device environments. Deployment models and supported protocols determine which observations are available; the presence of connected equipment alone does not establish coverage. The relevant evidence must be interpreted in the context of the process the device supports and the impact of changing it.
      >
      > Findings need a path into security operations with an operational owner and appropriate change authority. Discovery is not equivalent to permission for disruptive intervention. Investigation and response procedures must respect safety, uptime, and maintenance constraints so that a security action does not become an avoidable interruption of physical operations.
      > Source: [Defender for IoT](https://learn.microsoft.com/en-us/azure/defender-for-iot/)

- Cloud & app security {#cloud-app-security}
  > Message: Cloud and application security connects delivery, configuration, and runtime without conflating them.
  > Fact: DevSecOps addresses delivery and software supply-chain risk.
  > Fact: CSPM examines configuration, exposure, and attack paths.
  > Fact: Workload protection addresses supported runtime threats.
  > Fact: Network and API controls protect additional boundaries.
  > Cloud and application security links the system being built to the environment where it runs. A code weakness, a risky deployment configuration, and suspicious runtime behavior require different evidence and remediation. Connecting them to the affected business service provides a coherent risk view without treating development checks and operational protection as the same control.
  >
  > Azure, hybrid, and multicloud coverage needs to match the resources and responsibilities actually in use. Network protection and API protection add traffic and application boundaries to posture and workload controls. Their conceptual relationship does not guarantee shared telemetry, universal onboarding, or protection for every resource in every environment.
  > Source: [Defender for Cloud overview](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

  - Cloud posture (CSPM) {#cloud-posture}
    > Message: CSPM prioritizes consequential combinations of configuration, identity, exposure, and data.
    > Fact: Attack paths provide context beyond individual recommendations.
    > Fact: Sensitive data can increase the consequence of an exposed resource.
    > Fact: Azure Policy can assess or enforce supported resource settings.
    > Fact: Finding a recommendation does not mean the resource is remediated.
    > Cloud security posture management examines how weaknesses combine. A resource’s configuration, reachable paths, identity permissions, and data sensitivity can make the same technical finding more or less consequential. Defender for Cloud supplies supported posture capabilities; exposure prioritization connects those findings to the service and information at risk rather than assigning equal urgency to every recommendation.
    >
    > Azure Policy can assess, deny, or remediate supported settings according to its configured effect and scope. A discovered recommendation is not evidence that such enforcement has happened. Data-posture context also depends on actual connectors and supported signals, not an assumed universal shared dashboard. Remediation still needs ownership and outcome verification.
    > Source: [Foundational CSPM, Defender CSPM, and workload protection](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

    - Microsoft Defender for Cloud {#mdc}
      > Message: Defender for Cloud combines posture, development security, and resource-specific workload protection.
      > Fact: Foundational CSPM and paid Defender CSPM are distinct within one platform.
      > Fact: DevOps security adds supported code-to-cloud context.
      > Fact: Workload protections have separate plans and onboarding requirements.
      > Fact: Platform enablement does not cover every resource or AI workload.
      > Microsoft Defender for Cloud is a cloud-native application protection platform connecting posture, development security, and workload protection. Those views relate delivery decisions to deployed exposure and runtime threats. Foundational CSPM and the paid Defender CSPM plan belong to the same platform, but they are not equivalent entitlements or a single all-inclusive enablement choice.
      >
      > Coverage follows resource type, supported environment, selected plans, and onboarding. Enabling the platform does not activate every server, container, storage, database, or API protection. AI threat detection likewise remains a supported-workload question rather than an assurance that every AI service or agent is protected by a general cloud subscription.
      > Source: [Defender for Cloud capabilities and plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

  - Workload protection {#workload-protection}
    > Message: Runtime protection follows each workload’s resource type, deployment, and enabled plan.
    > Fact: Running-service threats differ from configuration-posture findings.
    > Fact: Servers, containers, storage, and databases have distinct protections.
    > Fact: Supported deployment models and onboarding determine coverage.
    > Fact: One plan does not license or enable every workload protection.
    > Workload protection addresses threats against running services rather than only the settings used to deploy them. A resource can have a posture finding without an active attack, or experience suspicious behavior despite meeting configuration expectations. Runtime evidence and configuration evidence are therefore complementary inputs to investigation and remediation, not interchangeable assurance.
    >
    > Defender for Cloud spans both areas through resource-specific protections, including servers, containers, storage, and databases. Coverage depends on the actual deployment and enabled plan. Protecting one resource type does not establish licensing or onboarding for another, and coverage gaps and response ownership remain operational responsibilities even when the platform is present.
    > Source: [Resource-specific Defender for Cloud protection plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

    - Microsoft Defender for Servers {#defender-servers}
      > Message: Defender for Servers combines cloud-resource context with supported server protection.
      > Fact: Server coverage can include supported Azure, hybrid, and multicloud machines.
      > Fact: Capabilities depend on the selected Defender for Servers plan.
      > Fact: Supported plans can integrate Defender for Endpoint capabilities.
      > Fact: Entitlement, operating-system support, and onboarding determine actual coverage.
      > A cloud server is also an endpoint: its resource configuration and its operating-system activity provide different security evidence. Microsoft Defender for Servers brings server-focused protection into Defender for Cloud, and supported plan capabilities integrate Defender for Endpoint. This relationship connects cloud-resource context to endpoint investigation without making the two scopes identical.
      >
      > Actual protection depends on plan entitlement, supported systems, onboarding, and deployment settings. Azure, hybrid, or multicloud location alone is not proof of coverage. Existing endpoint onboarding and incident response need to align with the server protection model so that an alert has both a technical investigation path and an accountable operational owner.
      > Source: [Defender for Cloud workload plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

    - Microsoft Defender for Containers {#defender-containers}
      > Message: Container security needs separate evidence for images, clusters, and running workloads.
      > Fact: Defender for Containers spans supported posture, vulnerability, and runtime scenarios.
      > Fact: Image weaknesses and deployed workloads belong to the same delivery path.
      > Fact: Registry, cluster, and runtime coverage each need establishment.
      > Fact: A finding at one stage does not prove coverage at every stage.
      > Microsoft Defender for Containers relates image and cluster findings to supported runtime protection. An image weakness describes an artifact, cluster posture describes its hosting environment, and runtime evidence concerns what a running workload does. These perspectives connect DevSecOps and workload protection, but they are not interchangeable observations about the same object.
      >
      > Coverage must be understood separately for registries, clusters, and runtime activity in the supported environment. An assessed image does not establish that every cluster or running deployment is monitored. Operational ownership also crosses the delivery path: the team able to rebuild an image may differ from the team responsible for a production cluster and incident response.
      > Source: [Defender for Cloud workload plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

    - Microsoft Defender for Storage {#defender-storage}
      > Message: Storage threat detection, optional scanning, and data protection answer different questions.
      > Fact: Defender for Storage covers supported storage threat scenarios.
      > Fact: Malware scanning is an optional capability with its own scope.
      > Fact: Transaction coverage, cost, and data processing affect the design.
      > Fact: Access control, data posture, and recovery remain separate responsibilities.
      > Microsoft Defender for Storage supplies supported threat protections for storage workloads. Threat evidence concerns suspicious use of the storage service, while data posture concerns the significance and exposure of the information it holds. Optional malware scanning adds another question about content; it should not be assumed equivalent to all storage threat detection.
      >
      > Coverage depends on the supported scenario and operations in scope, with cost and data-processing requirements relevant to the choice. Neither detection nor optional scanning replaces authorization or a recovery design. Storage access, content handling, investigation, and restoration need their own owners and outcomes rather than a single assertion that the storage account is protected.
      > Source: [Defender for Cloud workload plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

    - Microsoft Defender for Databases {#defender-databases}
      > Message: Database threat protection must match the engine and deployment model.
      > Fact: Defender for Databases is a family of supported protection offerings.
      > Fact: Engine and deployment determine the applicable coverage.
      > Fact: Threat findings need database and incident-response ownership.
      > Fact: Data protection and backups remain necessary alongside detection.
      > Microsoft Defender for Databases describes supported database protection offerings, not one engine-independent security control. The database engine and deployment model determine which protection is applicable and what the resulting coverage means. A broad inventory label is therefore insufficient to establish that every business-critical database has monitored threat coverage.
      >
      > Threat detection addresses suspicious activity against supported workloads; it does not replace protection of the stored data or the ability to restore it. Database ownership and security incident ownership need to connect findings with investigation and remediation. Backups and restore remain independent requirements even when runtime threat detection is enabled and producing evidence.
      > Source: [Defender for Cloud workload plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

  - Network protection {#network-protection}
    > Message: Network protection constrains reachability while remaining a dependency of service availability.
    > Fact: Ingress, egress, and lateral paths have different control needs.
    > Fact: Firewall, WAF, DDoS, and private connectivity address different layers.
    > Fact: Identity-aware user access is distinct from workload network control.
    > Fact: Misconfigured or unavailable controls can interrupt legitimate service.
    > Network protection limits which systems can communicate and inspects selected traffic paths. Internet exposure, outbound access, and lateral movement are different questions, so a control on one path does not establish protection of another. Azure Firewall, WAF, DDoS Protection, and Private Link provide different security boundaries rather than interchangeable network shields.
    >
    > Identity-aware user connectivity protects another part of the access path. Network controls are also service dependencies: filtering abusive traffic can preserve capacity, but overly restrictive policy or unavailable enforcement can block legitimate use. Failure behavior, operational ownership, and testing of the security path therefore belong to application resiliency as well as security design.
    > Source: [Azure network security controls and responsibilities](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)

    - Azure Firewall {#azure-firewall}
      > Message: Azure Firewall enforces centralized network policy only on traffic that traverses it.
      > Fact: Managed traffic policy provides a network enforcement point.
      > Fact: Advanced inspection capabilities vary by SKU.
      > Fact: Routing, policy ownership, and logging determine operational usefulness.
      > Fact: Allowed or private connections still require application authorization.
      > Azure Firewall provides a managed policy point for network protection. Its practical coverage follows actual traffic paths: a centrally defined policy cannot inspect a flow that never traverses its enforcement point. Advanced inspection needs also depend on the selected SKU, so centralization alone does not establish that every required inspection capability is available.
      >
      > Rule ownership, exceptions, and logging turn traffic policy into an operable control. Private Link changes connectivity, while application authorization determines legitimate resource use; neither is replaced by firewall filtering. An allowed connection is not proof of a trustworthy caller or transaction, and a private connection is not inherently authorized.
      > Source: [Azure network security](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)

    - Azure Web Application Firewall {#waf}
      > Message: A WAF inspects web requests; it does not establish application authorization or secure code.
      > Fact: Supported Application Gateway and Front Door deployments provide enforcement paths.
      > Fact: HTTP inspection targets selected common web-attack patterns.
      > Fact: Bypass paths and origin access affect actual protection.
      > Fact: Rule tuning balances detection with legitimate-request availability.
      > Azure Web Application Firewall inspects supported HTTP traffic for selected attack patterns. Its enforcement depends on requests passing through the relevant Application Gateway or Front Door deployment. Origin access and bypass paths matter because a protected front end does not establish that the same inspection applies to every route into the application.
      >
      > Request inspection cannot establish whether application behavior or resource authorization is correct. Secure development and API protection remain separate responsibilities. Rule tuning and investigation of false positives also affect service availability: a blocking decision that catches malicious traffic can interrupt legitimate users when the policy does not fit the application.
      > Source: [Azure network security](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)

    - Azure DDoS Protection {#ddos}
      > Message: Network-layer DDoS mitigation supports continuity but is not universal availability protection.
      > Fact: Azure DDoS Protection covers supported Azure public IP scenarios.
      > Fact: Network-layer attacks can exhaust capacity while components remain healthy.
      > Fact: WAF addresses different application-layer concerns.
      > Fact: Scope and commercial protections differ from Front Door platform protections.
      > A service can become unavailable when network capacity is overwhelmed even if its application components remain healthy. Azure DDoS Protection addresses supported network-layer denial-of-service scenarios and contributes to business continuity for covered resources. Coverage follows the public-facing endpoint and service scope, not a general assumption that every application path is protected.
      >
      > WAF and Front Door platform protections have different scopes, and commercial protections are not interchangeable. DDoS mitigation belongs in a wider design that also considers application-layer attacks, capacity, incident response, and recovery. It does not remove the need for response procedures or prove that the entire business service can remain available under every failure or attack.
      > Source: [Azure network security](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)

    - Azure Private Link {#private-link}
      > Message: Private Link changes service reachability, not the legitimacy of the caller or data transfer.
      > Fact: Private endpoints provide a private path to supported services.
      > Fact: DNS determines whether intended clients use the expected path.
      > Fact: Public-access settings and alternate paths require separate decisions.
      > Fact: Authentication, least privilege, and exfiltration controls remain necessary.
      > Azure Private Link introduces private endpoints for supported services and changes the network path used to reach them. That path needs appropriate DNS and client reachability. A private endpoint is not, by itself, a conclusion about the service’s public-access settings or every alternate route by which the same data might be reached.
      >
      > Authentication and authorization still determine whether the caller should use the resource. Least privilege governs the actions and data available through the connection, while exfiltration analysis considers whether a transfer is legitimate. Private addressing narrows a connectivity boundary; it does not automatically make a caller trustworthy or a data movement acceptable.
      > Source: [Azure network security](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)

  - DevSecOps {#devsecops}
    > Message: DevSecOps connects developer checks, delivery posture, and safe remediation of deployed risk.
    > Fact: Code, dependency, secret, and infrastructure checks inspect different evidence.
    > Fact: Repository and pipeline posture complement developer-facing findings.
    > Fact: Defender for Cloud adds supported DevOps and code-to-cloud context.
    > Fact: Release gates, ownership, staged deployment, and rollback complete the workflow.
    > DevSecOps makes security decisions part of normal software delivery rather than a final inspection. Code, dependencies, secrets, infrastructure, repositories, and pipelines present different evidence and control points. GitHub security tools provide developer-facing capabilities, while Defender for Cloud adds supported DevOps posture and code-to-cloud context; neither perspective replaces the other.
    >
    > Findings need accountable remediation and explicit release decisions, including how priorities and exceptions are handled. Safe-release practices connect checks and policy gates with staged deployment and rollback. This matters because a security fix can create an operational outage even when it resolves the original defect. Deployment context helps explain the affected service and the team able to fix it.
    > Source: [DevOps security in Defender for Cloud](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-devops-introduction)

    - Code & dependency scanning {#code-scanning}
      > Message: Code and dependency scanning identify different software risks without proving complete security.
      > Fact: Code analysis finds supported insecure application patterns.
      > Fact: Dependency assessment examines third-party components.
      > Fact: Coverage and false positives constrain interpretation of results.
      > Fact: Findings need prioritization, engineering ownership, and verified fixes.
      > Code scanning examines application logic, while dependency assessment examines the third-party components the application consumes. These evidence sources can point to different remediation owners and changes. GitHub Code Security provides supported developer-facing capabilities, but a scanner’s language, pattern, and component coverage limits what a clean result can establish.
      >
      > Normal pull-request and delivery workflows provide a place to interpret serious findings and decide how they affect a release. False-positive review and remediation verification remain important because an alert is not automatically a confirmed defect, and its disappearance is not proof of overall security. Scanning complements secure engineering rather than certifying an application as safe.
      > Source: [GitHub security products for Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)

      - GitHub Code Security {#github-code-security}
        > Message: GitHub Code Security coverage and entitlement belong to the repository platform in use.
        > Fact: Supported offerings provide code and dependency security capabilities.
        > Fact: GitHub repositories and Azure DevOps use their respective offerings.
        > Fact: Purchase, configuration, and repository onboarding are platform-specific.
        > Fact: Developer findings complement Defender for Cloud deployment context.
        > GitHub Code Security supplies developer-facing findings for supported code and dependency security scenarios. The GitHub repository offering and the standalone Azure DevOps offering are purchased and configured in their respective platforms. A shared product name therefore does not establish that enabling coverage in one platform covers repositories in the other.
        >
        > Repository onboarding, entitlement, review workflow, and remediation ownership determine how findings lead to safer software. Explanation and a reviewed fix belong in the relevant engineering workflow. Defender for Cloud supplies complementary supported deployment and code-to-cloud context; it does not replace developer-facing scanning, and scanning alone does not establish runtime workload protection.
        > Source: [Code Security and Secret Protection in Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
        > Source: [GitHub Advanced Security products](https://docs.github.com/get-started/learning-about-github/about-github-advanced-security)

    - Secret scanning {#secret-scanning}
      > Message: A leaked credential requires revocation or rotation, not merely removal from a file.
      > Fact: Scanning detects exposed credentials in development workflows.
      > Fact: Push prevention is limited to supported secret types and scenarios.
      > Fact: Deleting or relocating a leaked value does not invalidate existing copies.
      > Fact: Workload identities can remove the need for some long-lived secrets.
      > Secret scanning addresses credentials that enter unsafe development workflows, with supported prevention helping stop some values from being committed. When exposure occurs, deleting the latest file content does not revoke copies already obtained. The credential needs revocation or rotation and investigation of its use, not merely a repository cleanup.
      >
      > Azure Key Vault protects values that remain necessary, but moving the same compromised value there is not remediation. Supported workload identity federation removes the need to store some long-lived credentials at all. That changes the credential-storage problem without removing the need for carefully scoped trust configuration, resource permissions, and least privilege.
      > Source: [Secret Protection in Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
      > Source: [Replacing credentials with workload identity patterns](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)

      - GitHub Secret Protection {#github-secret-protection}
        > Message: GitHub Secret Protection combines supported detection and push prevention with a response process.
        > Fact: Secret scanning and push protection depend on the repository offering.
        > Fact: Supported secret types and repository entitlement limit coverage.
        > Fact: Alerts and bypasses need review, rotation, and investigation.
        > Fact: Workload identities can reduce some underlying credential-storage risks.
        > GitHub Secret Protection implements supported secret detection and push-protection scenarios in the relevant GitHub or Azure DevOps offering. Prevention reduces some unsafe commits, but support for particular secret types and repository entitlement constrain coverage. A successful push is not proof that no sensitive credential exists in the change or elsewhere in the development workflow.
        >
        > An operating process also needs alert ownership, bypass review, credential rotation, and investigation of potential misuse. Detection does not invalidate a leaked value or eliminate the reason it was stored. Workload identities can reduce some long-lived credential-storage risks, while the trust and permissions associated with those identities still require governance.
        > Source: [Code Security and Secret Protection in Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)

    - AI code discovery {#ai-code-discovery}
      > Message: AI code discovery complements conventional scanning with findings that still require independent validation.
      > Fact: Agentic analysis investigates potential source-code weaknesses.
      > Fact: It complements rather than replaces known-vulnerability management.
      > Fact: Codename MDASH is a preview implementation with its own scope.
      > Fact: Validated findings and proposed fixes need engineering ownership.
      > AI-assisted code discovery investigates potential weaknesses in source code beyond conventional scanner findings. That evidence differs from inventorying known weaknesses in deployed assets, so source analysis and vulnerability management remain complementary processes. A discovery result is a candidate for validation rather than an automatic conclusion that the application is exploitable or its proposed fix is correct.
      >
      > Codename MDASH is one preview implementation with its own supported scope and access conditions. Findings belong in normal DevSecOps remediation with an accountable engineering owner. Independent checks need to establish the defect and whether a proposed change actually addresses it, while normal review and release controls continue to apply.
      > Source: [AI code security scope and exposure-management workflow](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)

      - Codename MDASH (preview) {#mdash}
        > Message: Codename MDASH is a controlled preview, not a license-enabled universal code scanner.
        > Fact: Multi-model agentic analysis helps discover and validate source-code vulnerabilities.
        > Fact: Preview access requires eligibility and approval.
        > Fact: An eligible Defender license alone does not grant access.
        > Fact: Supported scope and accountable remediation remain separate requirements.
        > Codename MDASH contributes multi-model agentic source-code analysis to AI code discovery. Its preview access is controlled by eligibility and approval, so an existing eligible Defender license should not be interpreted as permission to use the service. Preview participation and the code scope it supports remain distinct from general platform entitlement.
        >
        > Validated code findings can be prioritized and routed within an exposure-management workflow, with an engineering owner responsible for remediation. That relationship does not establish universal code-scanning availability or automatic correction of every weakness. Evaluation of a finding and its proposed fix still belongs within the relevant validation, review, and release process.
        > Source: [Codename MDASH documentation (preview)](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)

  - API protection {#api-protection}
    > Message: API gateways enforce policy; API threat detection investigates behavior beyond that enforcement decision.
    > Fact: API inventory identifies exposed interfaces and their consumers.
    > Fact: API Management enforces supported gateway access and traffic policies.
    > Fact: Defender for APIs supplies supported posture and threat information.
    > Fact: In-API authorization and bypass paths require separate protection.
    > API protection combines an inventory of exposed interfaces with access control, traffic policy, and runtime investigation. Azure API Management enforces supported gateway policies such as authentication, quotas, and request handling on traffic that passes through it. That enforcement describes a policy boundary, not a complete explanation of application behavior.
    >
    > Defender for APIs contributes supported posture and threat-detection information to investigation. Neither gateway enforcement nor threat detection establishes protection of paths that bypass the gateway, and neither replaces authorization inside the API. Inventory, known consumers, application ownership, and an incident path help connect suspicious use to a responsible team and an appropriate response.
    > Source: [Defender for Cloud posture and resource protections](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    > Source: [API Management gateway policies and capabilities](https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts)

    - Microsoft Defender for APIs {#defender-apis}
      > Message: Defender for APIs adds supported API posture and runtime evidence, not universal request coverage.
      > Fact: Capabilities contribute to Defender for Cloud investigations.
      > Fact: Supported API and gateway scenarios determine applicable coverage.
      > Fact: Onboarding is required for the relevant supported scenario.
      > Fact: Application ownership and incident routing turn findings into response.
      > Microsoft Defender for APIs contributes supported API posture and runtime threat information to Defender for Cloud. It complements gateway policies in Azure API Management rather than replacing their enforcement role. The supported API scenario, gateway, and onboarding requirements determine what the available evidence actually covers.
      >
      > A gateway integration is not evidence that every API or request is protected, including interfaces outside the supported or onboarded scope. Findings still need an application owner who understands the service and a route into the security incident process. That connection enables investigation and remediation without assuming the detection product itself establishes complete API inventory, authorization, or response responsibility.
      > Source: [Defender for Cloud workload plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

- AI security {#ai}
  > Message: AI security protects both employee adoption and applications the organization builds.
  > Fact: Employee AI use and custom agents create different control responsibilities.
  > Fact: Data, identities, runtime behavior, and reliability require complementary controls.
  > Fact: Governance connects ownership to evaluations, guardrails, and operational evidence.
  > Employee-facing AI can expose weaknesses in existing information access, while a custom agent also introduces tools, application permissions, and service dependencies. These are related risks, but a policy for employee sign-in does not define what an autonomous application may do. The security boundary must follow the actual data and action paths.
  >
  > Readiness and shadow-use discovery connect with application design, identity, evaluations, and observability. This lifecycle view explains why model selection alone is insufficient: useful AI depends on accountable ownership, appropriate information access, constrained execution, and a service that can be investigated and recovered.
  > Source: [Purview data security and compliance for AI](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)

  - Shadow AI {#shadow-ai}
    > Message: Shadow AI is a visibility and governance gap, not just prohibited websites.
    > Fact: Application use, agent activity, and prompt content are different observations.
    > Fact: Network, endpoint, SaaS, and registry evidence have different blind spots.
    > Fact: Discovery must connect to ownership and approved access boundaries.
    > An employee contacting an AI website, a local agent calling a tool, and a registered enterprise agent are not interchangeable inventory records. Destination discovery, agent discovery, payload inspection, and governance are separate capabilities, giving each observation a clear meaning. Blocking a website does not resolve every unmanaged agent or data flow.
    >
    > A useful inventory reconciles complementary signals with approved services and accountable owners. Discovery can identify a gap for investigation, but neither an absent registry record nor an absent network observation proves the full state of AI use. Coverage depends on which devices, services, and integration paths contribute evidence. Approved alternatives should address legitimate work needs, rather than relying solely on prohibitions that leave those needs unresolved.
    > Source: [Network-based Shadow AI discovery and its scope](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
    > Source: [Data security controls for AI](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)

    - Discover AI use {#discover-ai-use}
      > Message: An AI usage inventory does not reveal every prompt or individual agent.
      > Fact: Global Secure Access identifies cataloged AI applications from acquired traffic.
      > Fact: Supported endpoint integration adds device-side discovery evidence.
      > Fact: Data-risk insights and payload inspection answer different questions.
      > Global Secure Access combines acquired network traffic with the Defender for Cloud Apps catalog to identify AI application use. The resulting evidence can show contact with an AI service, but does not establish that its encrypted prompt was inspected or that sensitive information left the organization. Locally running models can also escape a destination-based inventory.
      >
      > Remote devices may not traverse a corporate proxy. Supported Defender for Endpoint integration can contribute device-side signals when onboarding and configuration are in place. Application discovery and data-security insights therefore complement one another without sharing identical coverage: usage, content exposure, and individual-agent identity require different evidence.
      > Source: [Global Secure Access Shadow AI discovery](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)

    - Traffic & prompt inspection {#ai-traffic-inspection}
      > Message: Prompt inspection only covers supported exchanges on an acquired traffic path.
      > Fact: Generative AI Insights is a preview inspection capability.
      > Fact: Local-only MCP activity is outside this network inspection path.
      > Fact: Inspection, DLP enforcement, and investigation logging have separate scopes.
      > Generative AI Insights uses TLS and deep packet inspection for supported prompts and remote MCP exchanges. Traffic acquisition and inspection prerequisites define the observable boundary; local-only MCP activity has no network exchange on that path. The documented Copilot Studio integration can capture supported MCP traffic without separate TLS inspection configuration.
      >
      > Visibility does not itself enforce every data policy. DLP must support the relevant location and action, while exported events need an appropriate investigation and retention design. Correlating prompt events with sign-ins or endpoint evidence can improve context, but does not establish an automatic universal integration. Payload access also introduces privacy and ingestion-cost responsibilities.
      > Source: [Generative AI Insights and inspection limitations](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)

    - Discover shadow agents (preview) {#shadow-agent-discovery}
      > Message: An agent discovery signal is not proof of approval or complete coverage.
      > Fact: Global Secure Access agent discovery is preview and prerequisite-dependent.
      > Fact: Network and endpoint observations provide complementary context.
      > Fact: Discovered activity must be reconciled with owners and registry records.
      > Global Secure Access can identify supported local and Copilot Studio agent activity, including shadow or unclassified activity, from acquired traffic. Local agent-type discovery has Windows and client prerequisites; this does not provide coverage across every device or hosting platform. An unknown agent may leave recognizable exchanges without providing a complete managed identity record.
      >
      > Network evidence explains destinations and exchanges, while endpoint evidence can add process and device context. Comparing these observations with registry records separates an inventory gap from an approved deployment. The resulting lifecycle decision may be investigation, containment, retirement, or onboarding; visibility alone does not grant authorization or apply every identity protection.
      > Source: [AI agent discovery in Global Secure Access (preview)](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery)

    - Govern AI access {#govern-ai-access}
      > Message: Approved AI access needs identity, network, and data boundaries together.
      > Fact: Entra sign-in and consent controls depend on application integration.
      > Fact: Network controls apply only to traffic on the enforcement path.
      > Fact: Autonomous permissions and connector boundaries need separate governance.
      > An AI application using enterprise sign-in can participate in identity and consent governance, but that does not automatically govern personal accounts or arbitrary API keys. Network restrictions can control reachable destinations without enterprise application sign-in, yet only acquired traffic follows that path. Domain blocking is consequently one boundary, not a complete access model.
      >
      > Autonomous agent permissions also differ from a person signing into an AI application. Power Platform data policies can restrict supported connector combinations and boundaries, not inspect every network request. Approval of a service therefore needs an explicit acceptable-data policy, accountable exceptions, and a review path for newly introduced services.
      > Source: [Global Secure Access security and traffic controls](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)
      > Source: [Power Platform connector and data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)

    - Agent inventory & governance {#agent-inventory-governance}
      > Message: A governed inventory connects each agent to purpose, authority, and lifecycle.
      > Fact: A registry records agents but does not authorize their actions.
      > Fact: Agent 365 and Entra Agent ID address complementary management and identity roles.
      > Fact: Discovery evidence can reveal gaps in the owned inventory.
      > An inventory becomes useful when an operational identity is associated with a purpose, accountable owner, approved permissions, and lifecycle state. A registry entry alone does not establish that the use is acceptable, that its behavior is safe, or that identity protections are active. Supported onboarding is necessary before expecting a particular identity control to apply.
      >
      > Agent 365 management workflows differ from Entra Agent ID authentication and access protections. Reconciling network and endpoint discoveries with those records makes unmanaged activity visible for a decision. Material changes in purpose or data access require renewed review rather than treating initial registration as permanent risk approval.
      > Source: [Microsoft Agent 365 overview](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
      > Source: [Microsoft Entra Agent ID](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)

      - Microsoft Agent 365 {#agent-365}
        > Message: Microsoft Agent 365 manages supported agent inventory and governance, not every agent automatically.
        > Fact: Its registry resides in the Microsoft 365 admin center.
        > Fact: Microsoft and third-party coverage depends on connected supported sources.
        > Fact: Agent 365 is distinct from Entra Agent ID and Azure Agent Grid.
        > Agent 365 brings supported inventory, governance, security, and observability experiences together around managed agent records. The registry can help connect an observed agent with ownership, availability, and permissions. What administrators can see or control depends on the connected platform, available permissions, and licensed features, rather than a universal discovery guarantee.
        >
        > Three distinct roles must remain separate: Agent 365 management, Entra Agent ID identity protections, and Agent Grid network security for enrolled workloads. Finding an unmanaged agent does not mean identity controls already apply. An apparently unified management view therefore still needs evidence about source coverage and the agent’s actual onboarding state.
        > Source: [Microsoft Agent 365 overview](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
        > Source: [Agent registry](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)

    - Agent traffic containment {#agent-traffic-containment}
      > Message: Network containment limits reachable destinations independently of model instructions.
      > Fact: Global Secure Access and Agent Grid protect different supported paths.
      > Fact: Agent Grid requires explicit enrollment of supported Azure workloads.
      > Fact: An allowed destination still needs backend authorization and action approval.
      > A network boundary can stop an agent reaching an unapproved destination even when its generated instructions say otherwise. It cannot determine whether every operation at an allowed business service is appropriate. Destination containment therefore complements resource authorization and approvals for consequential tools; network reachability is not permission.
      >
      > For the documented Copilot Studio integration, selected connector traffic follows an enforcement path with exclusions; the documented path uses a baseline security profile rather than Conditional-Access-linked profiles. Agent Grid instead protects explicitly enrolled supported Azure workloads. Neither boundary automatically captures every shadow agent, local exchange, or alternative tool path.
      > Source: [Global Secure Access for Copilot Studio agents](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-secure-web-ai-gateway-agents)

      - Azure Agent Grid (limited preview) {#agent-grid}
        > Message: Azure Agent Grid protects enrolled workloads within a limited-preview network boundary.
        > Fact: The documented scope includes supported ACI sandboxes and AKS deployments.
        > Fact: SPIFFE and mTLS workload identities are distinct from Entra Agent ID.
        > Fact: Supported external inspection can use a customer-owned Content Safety resource.
        > Agent Grid applies identity-based network, destination, MCP-tool, and supported inspection policies outside an enrolled workload. It is not a general employee Shadow AI discovery service. Limited-preview scope and explicit enrollment govern supported ACI and AKS hosting, so a workload’s mere presence in Azure is not evidence that these protections apply.
        >
        > Its SPIFFE and mTLS identity model is not connected to Entra Agent ID in the documented preview. A supported relationship with a customer-owned Content Safety resource concerns external inspection, not identity integration. Preview admission, hosting compatibility, region, and configuration remain prerequisites to establish before relying on coverage.
        > Source: [Azure Agent Grid scope, identity, and preview limitations](https://learn.microsoft.com/en-us/azure/agent-grid/overview)

  - Copilot data readiness {#copilot-readiness}
    > Message: Copilot readiness begins with trustworthy content access, not a model setting.
    > Fact: Existing permissions and oversharing shape what AI can surface.
    > Fact: Ownership, classification, and stale-content review support readiness.
    > Fact: Data-risk dashboards inform prioritization but do not prove complete coverage.
    > Copilot can make an existing permission problem more visible by finding information that was previously difficult to discover manually. Site access, sensitive content, ownership, and stale information create an ongoing operating responsibility. Correct access remains necessary even when the answer-generation experience is well configured.
    >
    > SharePoint Advanced Management can support content governance, while supported DSPM insights can help prioritize exposed data and protection gaps. Those experiences have their own permissions, data-source coverage, and preview constraints. A readiness assessment therefore needs evidence about the content that is actually in scope, alongside accountable decisions about access and lifecycle, rather than a dashboard-only sign-off.
    > Source: [SharePoint content governance and access management](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
    > Source: [Purview controls for AI data security](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)

    - Sensitive data exposure {#ai-data-exposure}
      > Message: Sensitive-data protection must follow both retrieval access and outbound disclosure.
      > Fact: A user or agent may retrieve information through existing permissions.
      > Fact: Prompts, responses, and connectors create different disclosure paths.
      > Fact: Labels, permission cleanup, and supported DLP controls are complementary.
      > AI can make information that was already accessible easier to discover, combine, and reuse. A permission review addresses what a user or agent may retrieve, while disclosure prevention addresses what can leave through a particular prompt, response, or connector action. Finding sensitive content in telemetry does not establish that either boundary stopped it.
      >
      > Information Protection classification and protection differ from supported DLP enforcement. A label does not make every interaction safe, and DLP coverage depends on the location and action. For example, an authorized internal retrieval and a later external connector transmission are separate points at which access and data-handling decisions matter.
      > Source: [Information protection and sensitivity labels](https://learn.microsoft.com/en-us/purview/information-protection)
      > Source: [Data loss prevention coverage and policy design](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)

    - Content lifecycle {#ai-content-lifecycle}
      > Message: Content lifecycle governs both AI answer quality and unnecessary exposure.
      > Fact: Authorized content can still be outdated or misleading.
      > Fact: Inactive sites and unclear ownership complicate remediation.
      > Fact: Retention and disposal must respect business and legal requirements.
      > A document can be correctly permissioned yet obsolete. If an AI assistant retrieves that document, the answer can be grounded in a source that is no longer operationally valid. Lifecycle therefore concerns ownership and meaning, not content cleanup solely as a storage-saving exercise.
      >
      > Inactive sites and ownerless information also make it harder to judge whether continued access is justified. Correction, archival, retention, and deletion are different decisions, each needing an accountable owner. Legal or business retention can prevent indiscriminate removal even when information is stale, so lifecycle work must reconcile answer quality with access risk and preservation duties.
      > Source: [Retention, deletion, and data lifecycle policies](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)

  - AI apps & agents {#ai-apps}
    > Message: An agent is a system of data, tools, identities, and dependencies—not just a model.
    > Fact: The task and permitted actions define the application boundary.
    > Fact: Evaluations test representative behavior; runtime controls constrain execution.
    > Fact: Model, retrieval, identity, and tool failures affect the whole service.
    > The model is one component alongside knowledge sources, tool APIs, identities, and runtime dependencies. A healthy model endpoint cannot compensate for unavailable retrieval, expired tool credentials, or an unauthorized action. The intended task and permitted operations therefore shape the design before a platform or model is selected.
    >
    > Timeouts, failure isolation, and acceptable degraded behavior make that design usable under dependency failure. A successful demonstration is not evidence that recovery works. Explicit prohibited actions and a user-visible recovery path also matter when the service returns a plausible but wrong result or cannot determine whether a consequential tool operation completed.
    > Source: [Foundry Agent Service concepts and capabilities](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)

    - Agent evaluations {#agent-evaluations}
      > Message: Release evidence must test actual identities and tool effects, not only plausible answers.
      > Fact: Representative cases cover task quality, safety, and tool behavior.
      > Fact: Backend authorization and approval failures may need separate integration tests.
      > Fact: Model, policy, identity, tool, or dataset changes can invalidate comparisons.
      > Fact: Passing selected tests does not establish universal safety.
      > Copilot Studio test sets can assess supported answers or conversations and expose per-case transcripts and activity maps. Evaluations run as the signed-in user; an administrator’s successful run does not establish an employee’s access. Documented authentication support covers No authentication or Authenticate with Microsoft, not Authenticate manually. Foundry uses agent-targeted datasets, task-specific rubrics, and supported built-in evaluators, with capability-specific region and permission requirements.
      >
      > Application tests must also inspect backend effects: denied approval, changed arguments, unauthorized access, moderation failure, and streaming errors cannot be judged from reassuring answer text alone. These are not automatic checks supplied by every evaluator. Results need the agent version, model, policy, tools, dataset, identity, and expected outcome for meaningful comparison and reevaluation.
      > Source: [Evaluate Foundry agents](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
      > Source: [Copilot Studio agent evaluations](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)

      - Microsoft Foundry evaluations {#foundry-evaluations}
        > Message: Foundry evaluations compare agent behavior against task-specific evidence.
        > Fact: Agent-targeted datasets support repeatable comparisons.
        > Fact: Rubrics can assess tool-use accuracy and application policy.
        > Fact: Built-in evaluator, region, and permission support varies.
        > A task-specific rubric explains what success means for the application instead of relying on an answer that merely sounds convincing. Foundry evaluations provide release evidence, not runtime prevention. Representative datasets and consistent criteria allow two agent versions to be compared on the same task and failure cases.
        >
        > Row-level outputs and tool-call evidence help investigate failures, alongside supported built-in quality, agent, and safety evaluators. These mechanisms do not imply that every evaluator automatically checks authorization. Regional and permission requirements differ by capability, and passing selected cases cannot establish complete safety for future requests.
        > Source: [Evaluate Foundry agents](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)

      - Copilot Studio evaluations {#copilot-evaluations}
        > Message: Copilot Studio results are only representative of the supported harness and test identity.
        > Fact: Test sets can contain generated, imported, or manually authored cases.
        > Fact: Evaluations run as the signed-in user, not every production user.
        > Fact: The documented authentication support excludes Authenticate manually.
        > Authentication, harness, and environment constrain what a result means. In the documented standard-harness workflow, supported answer or conversation evaluation exposes transcripts and activity maps. Its four documented safety evaluators cover hate/unfairness, sexual content, violence, and self-harm.
        >
        > Identity changes the evidence. No authentication and Authenticate with Microsoft are documented supported configurations; Authenticate manually is not. A successful administrator run cannot establish what a less-privileged employee can retrieve. Published-channel permissions and consequential tool effects still need appropriate separate tests, particularly where built-in evaluation cannot represent the deployed authentication path.
        > Source: [Copilot Studio agent evaluation](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)

    - Runtime guardrails {#guardrails}
      > Message: Runtime safety needs enforceable action boundaries as well as content checks.
      > Fact: Moderation does not authorize record access or tool execution.
      > Fact: Copilot Studio settings depend on harness, node, prompt, and tool configuration.
      > Fact: Foundry policy assignment differs for prompt and hosted agents.
      > Fact: Preview tool inspection and streaming/failure behavior limit effective coverage.
      > Copilot Studio provides managed moderation and threat detection. In the documented standard harness, agent moderation defaults to High, with node and prompt-tool differences; tool confirmation is separate and defaults to No. Execution credentials and Power Platform data policies determine other boundaries. A protection status is not certification that every action is authorized. Foundry instead assigns controls to supported intervention points. For prompt agents without the Microsoft Copilot harness, an explicit agent policy replaces inherited model policy. Hosted-agent boundary moderation is optional through rai_config; model-call filtering remains a separate boundary.
      >
      > Foundry agent content-safety and supported tool interception are documented as preview. Hosted-agent toolbox approval metadata must be enforced by the consuming runtime, not assumed to block at the endpoint. Asynchronous output checks can detect a violation after text is released, and a stream can initially return HTTP 200 then end in a filter error. Missing policies, misconfigured Invocations selectors, or some moderation failures can leave content unscreened. Independent backend authorization and exact-action approval remain necessary even when filtering fails.
      > Source: [Content Safety checks and their scope](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
      > Source: [Identity and authorization for AI agents](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)

      - Prompt injection {#prompt-injection}
        > Message: Untrusted content must never become authority to change agent behavior.
        > Fact: Direct prompts and retrieved documents create different injection paths.
        > Fact: Detection reduces risk but does not prove provenance or safety.
        > Fact: Foundry document-attack protection requires explicit applicable configuration.
        > Fact: Scoped tools, backend authorization, and approvals contain missed detections.
        > Prompt injection can arrive through a user message, retrieved page, email, or tool response. Foundry distinguishes user-prompt attacks from document attacks: the documented default enables the former, not the latter. Supported agent tool-response interception is preview and must actually cover the retrieval path. Standalone Prompt Shields returns detections; the application implements rejection, document exclusion, review, or continuation. Trusted system instructions should not be submitted as untrusted user text.
        >
        > Copilot Studio provides managed published-agent threat detection and runtime analytics rather than Foundry policy assignment. Neither approach turns a clean classifier result into permission. A retrieved instruction to transmit records must still fail independent destination and backend checks. Spotlighting is a separate preview model Chat Completions technique, not supported agent guardrails. Language and false-positive testing matter, especially because the documented attack models are primarily trained and evaluated in English; benign security material may describe attacks without carrying authority.
        > Source: [Prompt Shields attack patterns and detection](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection)

      - Harmful content {#harmful-content}
        > Message: Content moderation controls harmful material, not truth or business permission.
        > Fact: Input and output checks can have different effective settings.
        > Fact: Copilot Studio agent, node, and prompt-tool defaults are not identical.
        > Fact: Foundry blocking level and classified severity are different concepts.
        > Fact: Grounding, authorization, and harmful-content filtering remain separate.
        > For Copilot Studio’s documented standard harness, agent and generative-answers moderation default to High; nodes can override the agent. Managed prompt tools default to Moderate, with completion routing affecting precedence. Their slider is unavailable for Anthropic and Azure AI Foundry models selected in the prompt builder. Allow ungrounded responses is a separate setting, not a safety threshold or accuracy guarantee.
        >
        > In Foundry terminology, Low blocking rejects high-severity content; Medium rejects medium and high; High rejects low, medium, and high. Agent guardrails currently use Annotate and block; model controls can also support annotation-only behavior. Tool boundaries are supported only in preview paths, and disabling output harm controls requires the documented approval process. Cross-product labels are not interchangeable standards. Legitimate incident-response content helps reveal false positives, while a blocked-response design must distinguish policy rejection from service failure and account for content already released by asynchronous streaming.
        > Source: [Content Safety input and output checks](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)

      - Azure AI Content Safety {#content-safety}
        > Message: A safety classifier needs an explicit enforcement and failure-handling path.
        > Fact: Content Safety offers distinct harmful-content and prompt-attack capabilities.
        > Fact: Standalone API results do not automatically block model or tool calls.
        > Fact: Foundry integrations and Copilot Studio controls have different configuration boundaries.
        > Fact: Language, modality, region, and feature lifecycle constrain coverage.
        > A polite instruction to exfiltrate records may be a prompt attack without containing conventionally harmful language. Content Safety capabilities address different classifications, including harmful material and supported prompt manipulation. With a direct API, the caller must implement what follows a detection or timeout; a classification response does not itself intercept another request or authorize access.
        >
        > Foundry integrates supported classifiers at assigned model or agent intervention points, while Copilot Studio exposes managed moderation and threat protection through its own settings. Neither implies universal access to every standalone API or custom category. The existing documentation review also records feature-specific preview retirement notices for 2027-04-30, including groundedness detection and rapid custom categories; this is not retirement of the entire service. Lifecycle notices, model/agent support, language, and region need review for the chosen capability before operational reliance.
        > Source: [Azure AI Content Safety](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)

      - Tool-use approvals {#tool-approvals}
        > Message: Approval must gate the exact operation in the real execution path.
        > Fact: Content filtering and conversational confirmation do not establish business authorization.
        > Fact: Copilot Studio tool confirmation is No by default in the documented standard harness.
        > Fact: Hosted Foundry toolbox approval metadata requires runtime enforcement.
        > Fact: Denied, expired, changed, or uncertain operations need explicit handling.
        > Copilot Studio’s standard-harness tool confirmation is separate from authentication and backend permission. A tool using maker credentials retains that connection’s authority even if a conversational user confirms. An authorized manager’s approval can therefore require a separate workflow and backend enforcement. Explicit topic routing makes orchestration deliberate but does not replace caller, target, and action checks.
        >
        > Foundry MCP can request approval before a pending tool call resumes; hosted-agent toolbox metadata does not itself block direct endpoint invocation. The consuming runtime must enforce the decision. Its documented allowed_tools nonempty list restricts names, while an empty list means all server tools, not deny all. Application approval should bind identity, target, material arguments, scope, and validity; changed arguments need a new decision. Denied or expired actions must not execute. Recording results and reconciling uncertain completion before retries prevents duplicate consequential work. These are design requirements, not universal confirmation-dialog features.
        > Source: [Agent identity, authorization, and governance](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)

    - Agent identity {#agent-identity}
      > Message: An agent needs identifiable authority that can be audited and revoked independently.
      > Fact: Delegated user access differs from autonomous application permissions.
      > Fact: Shared human credentials obscure accountability and revocation.
      > Fact: Workload identity patterns and agent-specific governance are related but distinct.
      > Delegated access represents an agent acting for a user, whereas autonomous application permissions can authorize activity without that user’s active session. These imply different authority and audit boundaries. The underlying application-identity and resource-token pattern is distinct from the additional agent-specific identity model.
      >
      > Giving an agent an identifiable principal makes its activity attributable rather than hiding it behind a shared human account. That attribution must be accompanied by appropriately scoped resource permissions, secure credential handling, and a way to remove access. Identity establishes who is acting; it does not establish that every proposed action is acceptable or approved.
      > Source: [Agent ID identities, access, and lifecycle](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)

      - Microsoft Entra Agent ID {#agent-id}
        > Message: Entra Agent ID protects onboarded agents through supported identity integrations.
        > Fact: Authentication, authorization, governance, and protection are complementary roles.
        > Fact: Delegated access and autonomous permissions require different authority models.
        > Fact: Discovery, integration, and licensing determine which protections actually apply.
        > Entra Agent ID complements agent inventory and AI governance, rather than substituting for either. An operational record supplies ownership and lifecycle information; identity integration supplies the supported authentication and access boundary. Acceptable purpose and risk remain governance decisions even when an agent can authenticate successfully.
        >
        > Supported non-Microsoft platforms can participate, but this is not universal discovery or protection for unregistered agents. Each intended protection needs an appropriate onboarded integration and licensing. A user-delegated action and an autonomous application action also need different permission reasoning; a registry elsewhere in the environment does not automatically make either action governed.
        > Source: [Microsoft Entra Agent ID and integration requirements](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)

    - Model selection {#llm-selection}
      > Message: Model choice is a task-level tradeoff, not a single quality ranking.
      > Fact: Quality, safety, latency, context limits, and cost affect suitability.
      > Fact: Provider and deployment choices change data-processing constraints.
      > Fact: Model, configuration, and fallback changes need representative reevaluation.
      > A model that produces a strong demonstration may still be unsuitable for the task’s response time, context size, data-processing requirements, or total cost. Selection belongs inside system design: Foundry and Copilot Studio are different development and operating contexts, and a model name is not a complete architecture.
      >
      > Representative evaluations make these tradeoffs concrete by comparing actual tasks and failure cases. Fallback choices matter too: a replacement model can use tools differently or return a different quality of answer even when its API is reachable. Configuration and model changes therefore require new evidence, not an assumption that earlier evaluation results transfer unchanged.
      > Source: [Foundry agent models and service capabilities](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
      > Source: [Evaluate a Copilot Studio agent against test cases](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)

      - Microsoft Foundry {#foundry}
        > Message: Foundry supplies AI building blocks; effective safety depends on runtime and policy assignment.
        > Fact: Models, tools, evaluations, and observability support the application lifecycle.
        > Fact: Prompt-agent policy replacement differs from hosted-agent boundary policies.
        > Fact: Hosted moderation is optional and protocol-dependent.
        > Fact: Content inspection does not replace backend authorization or runtime-enforced approval.
        > Foundry’s documented preview agent guardrails inspect supported input, output, tool-call, and tool-response boundaries. For prompt agents without the Microsoft Copilot harness, a custom agent policy replaces inherited model policy rather than combining with it. Hosted agents instead have independent model, optional agent, and toolbox boundaries: omitting rai_config leaves agent-boundary moderation absent. Policies do not automatically protect externally registered agents or every connected/BYOM gateway path; provider, model, region, and deployment terms matter.
        >
        > Protocol support also matters: custom Invocations payloads need matching moderation selectors, and the reviewed documentation excludes Invocations WebSocket moderation. Asynchronous filtering may detect after release; terminal stream errors and some fail-open conditions require application handling. Toolbox approval metadata needs consuming-runtime enforcement, while backend access checks still decide authority. These implementation responsibilities distinguish Foundry’s explicit runtime integration choices from Copilot Studio’s more managed experience without establishing that either is universally safer. Evaluations and traces supply evidence, not authorization guarantees.
        > Source: [Foundry Agent Service](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)

      - Microsoft Copilot Studio {#copilot-studio}
        > Message: Low-code authoring still requires explicit governance of data, credentials, and tool effects.
        > Fact: Managed moderation and threat detection do not certify every answer or action.
        > Fact: Standard-harness agent/node and prompt-tool moderation defaults differ.
        > Fact: Tool confirmation, credentials, backend permissions, and data policies are separate controls.
        > Fact: Harness, model, channel, and evaluation limits affect the deployed behavior.
        > Copilot Studio provides managed agent experiences and Power Platform governance. In the documented standard harness, agent and generative-answers moderation default to High; managed prompt tools default to Moderate, with node overrides and completion-routing differences. The prompt slider is unavailable for selected Anthropic and Azure AI Foundry models. Allow ungrounded responses governs turns without a source or tool; disabling it does not prove every statement is factual or prevent general knowledge within a sourced response.
        >
        > Tool confirmation defaults to No. Maker-provided credentials can expose the connection’s authority rather than each user’s permissions; confirmation is not managerial approval or backend authorization. Data policies constrain supported connectors, endpoints, knowledge, channels, HTTP paths, and triggers, not every possible action. Foundry exposes different model/agent/runtime integration choices rather than a universally stronger or weaker safety level. Published channels, execution identities, harness differences, and representative evaluations all matter when determining what the configured agent actually does.
        > Source: [Copilot Studio evaluation and operational limitations](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)

    - Version & release control {#version-control}
      > Message: An AI release is the complete combination of code, prompts, models, tools, and knowledge.
      > Fact: Configuration and retrieval changes can alter behavior without code changes.
      > Fact: Representative evaluations need a traceable release identity.
      > Fact: Staged exposure, monitoring, and rollback apply to the whole agent.
      > A prompt edit, a tool-schema change, or a new retrieval document can change an agent’s behavior even when its executable code is identical. Release identity is therefore broader than a software build number. Reproducibility requires the released combination and awareness of dependencies that can change independently.
      >
      > Safe deployment practices apply to that whole combination: staged exposure limits the impact of a regression, monitoring reveals whether behavior changed, and evaluations provide repeatable comparisons. A rollback plan must identify the last known acceptable configuration and its dependencies. Restoring binaries alone does not necessarily restore the earlier model, content, policy, or tool behavior.
      > Source: [Safe deployment practices and release gates](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
      > Source: [Agent evaluation as a regression check](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)

    - AI threat detection {#ai-threat-detection}
      > Message: AI threat detection investigates attacks on a running system, not just unsafe text.
      > Fact: Runtime attack detection differs from moderation and pre-release evaluations.
      > Fact: AI workloads retain cloud, identity, data-store, and dependency risks.
      > Fact: Supported protection needs onboarding and useful application investigation context.
      > A running AI application still exposes conventional cloud configuration, identities, data stores, and tool dependencies. Suspicious AI activity belongs in that wider threat landscape; protection is not equivalent to a content filter. A moderation rejection can be useful evidence without being a complete incident investigation or proof that no backend action occurred.
      >
      > Defender for Cloud offers supported protection scenarios whose coverage and prerequisites need separate validation. Application observability adds the context needed to interpret an alert: which agent version, identity, request, and tool path were involved. Detection must connect to an operational response; it does not automatically prevent every attack or replace scoped authorization.
      > Source: [Defender for Cloud protection plans and supported workloads](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

      - Defender for Cloud AI protection {#defender-ai}
        > Message: Defender for Cloud AI coverage must match the actual provider, resource, and protection plan.
        > Fact: Supported generative AI workloads can receive posture and threat information.
        > Fact: A general cloud subscription does not establish every agent’s coverage.
        > Fact: Identity, data protection, and runtime authorization remain separate responsibilities.
        > AI posture information concerns the application’s security configuration and exposure, while threat information helps investigate suspicious runtime activity. Both belong within Defender for Cloud’s supported AI scenarios, not a universal control over every agent platform. Provider, resource type, plan, and onboarding define what is actually protected.
        >
        > Enabling a relevant protection plan does not make an agent’s tool permissions safe or establish who owns incident response. Scoped identities, data-handling controls, and backend authorization are still required. Evidence of coverage needs to be tied to the deployed workload and its supported onboarding state, alongside a clear route from alerts to investigation and remediation.
        > Source: [Defender for Cloud AI capabilities](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

  - AI gateway {#ai-gateway}
    > Message: An AI gateway centralizes shared traffic policy, not every business decision.
    > Fact: Policies only govern model and tool traffic routed through the gateway.
    > Fact: Authentication, routing, usage limits, and telemetry can share an entry point.
    > Fact: Resource authorization and acceptable tool actions remain application responsibilities.
    > A gateway provides a common place to apply selected policies rather than duplicating them in every model client. That role connects API Management, fairness controls, backend routing, and usage economics. Its boundary is the traffic that actually traverses it, not every AI request in the organization.
    >
    > A common entry point can establish which consumer is making a call and apply supported usage policy. It cannot infer all business rules inside the target application. For example, a valid model API request does not establish entitlement to a particular customer record or permission to complete a consequential tool operation.
    > Source: [API Management generative AI gateway capabilities](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)

    - Azure API Management {#api-management}
      > Message: AI gateway is an API Management capability, not a separate product.
      > Fact: Supported AI policies cover model APIs, agents, and tools.
      > Fact: Consumer identity enables meaningful authentication, limits, and telemetry.
      > Fact: Backend routing and token controls only affect routed supported traffic.
      > API Management implements the AI gateway role using supported gateway and policy capabilities. A model or tool consumer sends a request through that boundary, where configured authentication, usage, routing, and telemetry policies can apply. This implementation is distinct from the broader architectural role and from API protection as a security concern.
      >
      > That distinction prevents a product label from becoming a blanket coverage claim. An agent’s calls only receive the relevant gateway policy if its traffic is routed through the supported path. The identity used to group consumers also determines whether usage limits and reports reflect the intended teams, applications, or tenants.
      > Source: [AI gateway in Azure API Management](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)

    - Token quotas & fairness {#selective-throttling}
      > Message: Token limits distribute shared capacity; they do not increase model capacity.
      > Fact: Per-consumer token or request limits reduce noisy-neighbor impact.
      > Fact: Reliable caller identity is necessary for meaningful allocation.
      > Fact: Allowance exhaustion and backend saturation are different operating conditions.
      > A caller with a large context or many generated tokens can consume disproportionate shared capacity even when request counts look modest. Supported gateway token and request policies depend on reliably identified consumers. Such limits can protect a team’s allowance or distribute access, provided the relevant traffic actually follows the gateway path.
      >
      > A consumer exhausting its allowance is different from the upstream model running out of capacity. Raising a gateway quota cannot create new backend capacity. The application still needs defined handling for rejected requests and saturation, with bounded retry or degraded behavior so that repeated calls do not amplify contention or obscure the reason for refusal.
      > Source: [AI gateway token controls and monitoring](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)

    - Routing & fallback {#ai-routing}
      > Message: Fallback is a change in behavior and data handling, not merely a second URL.
      > Fact: Backends need compatible APIs, credentials, and usable capacity.
      > Fact: A replacement model can change quality and tool behavior.
      > Fact: Another region can change dependencies and data-processing obligations.
      > A gateway can centralize supported backend selection and failover, but routing does not make model endpoints interchangeable. API compatibility, credentials, capacity, model behavior, and data-handling constraints all shape the recovery choice. A reachable replacement endpoint can still be an unsuitable recovery choice if it cannot complete the actual task acceptably.
      >
      > Multi-region recovery adds regional dependencies and processing obligations to that assessment. Failure conditions also need to be explicit: an unavailable service and an application-level refusal are not necessarily reasons for the same rerouting decision. Representative fallback tests should cover task quality, tool behavior, and capacity, rather than only verifying that a second endpoint returns a response.
      > Source: [AI gateway routing, balancing, and resilience](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)

    - FinOps & token economics {#finops-tokenomics}
      > Message: The meaningful AI cost metric is cost per useful outcome, not token price alone.
      > Fact: Input/output tokens, tools, retries, evaluations, and operations all contribute cost.
      > Fact: Gateway usage signals are not a complete accounting system.
      > Fact: Quality and latency tradeoffs affect the economics of completed work.
      > A low token price can coexist with poor economics when an agent needs repeated attempts, expensive tools, or substantial operating effort to finish a task. Consumption signals support showback and chargeback, but tools, evaluations, retries, and operational work belong in the wider cost model. Request counts alone can miss important consumption differences.
      >
      > Gateway token telemetry and limits help explain and constrain supported traffic; actual billing and relevant pricing remain necessary for financial interpretation. A useful outcome denominator also needs an explicit definition, such as a correctly resolved request rather than any generated answer. Otherwise a cheaper but less effective configuration can appear more efficient than it is.
      > Source: [AI gateway usage controls and token observability](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)

    - Showback & chargeback {#chargeback}
      > Message: Usage attribution becomes chargeback only through an agreed financial allocation process.
      > Fact: Showback explains consumption; chargeback assigns financial responsibility.
      > Fact: Consumer identity and telemetry need deliberate dimensions.
      > Fact: Billing reconciliation and shared-cost rules are not generated automatically by a gateway.
      > A tenant, application, or consumer identifier can connect AI consumption to the party that caused it, provided instrumentation preserves that dimension. This technical attribution differs from financial responsibility: telemetry does not automatically produce an accurate invoice. Unsuccessful work and shared services can also contribute costs that token counts omit.
      >
      > Showback can make those patterns visible before an organization assigns charges. Chargeback additionally needs trusted reporting, reconciliation with billing, and finance-owned decisions about shared costs and exceptions. Application Insights may contribute useful dimensions, but its presence is not evidence that the full cost model or allocation rules have been implemented.
      > Source: [AI gateway consumer and usage telemetry](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
      > Source: [Azure cost allocation rules](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/allocate-costs)

  - AI observability {#ai-observability}
    > Message: AI observability connects task outcomes to the identities, tools, and dependencies behind them.
    > Fact: Quality, latency, errors, token use, and tool execution need combined interpretation.
    > Fact: Production findings can become privacy-reviewed regression cases.
    > Fact: Prompt and response logging creates data-protection responsibilities.
    > A final answer does not explain whether a tool failed, a dependency was slow, or an agent used excessive tokens before completing the task. Connecting task behavior with traces and application dependencies makes operational evidence useful for a real diagnosis. Metrics should describe useful outcomes as well as infrastructure health.
    >
    > Production requests can expose edge cases missing from an evaluation dataset. Suitable examples can improve regression tests after privacy review, rather than being copied indiscriminately from logs. Collecting every prompt and response is not a default observability strategy: sensitive payload access, retention, and the minimum detail required for investigation remain explicit design decisions.
    > Source: [Azure Monitor telemetry and analysis](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
    > Source: [Use agent evaluations to investigate quality](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)

    - Application Insights {#application-insights}
      > Message: Application Insights reveals agent behavior only where instrumentation provides evidence.
      > Fact: Application Insights is application monitoring within Azure Monitor.
      > Fact: Supported AI telemetry depends on instrumentation and platform integration.
      > Fact: Trace access, retention, and sensitive-payload handling need explicit controls.
      > Application Insights can relate a slow agent request to its application and tool dependencies rather than showing only a final error or response time. This application-focused evidence belongs within the broader Azure Monitor platform. Infrastructure and application telemetry describe different parts of the same operational chain, not disconnected monitoring products.
      >
      > Useful evidence depends on what the application instruments and which integrations are supported. Consumer and application dimensions can also support usage analysis, but do not constitute a complete financial allocation process. Access to traces, retention periods, and sensitive content handling need deliberate decisions so that diagnosing an AI request does not create a new uncontrolled data repository.
      > Source: [Azure Monitor and AI-agent monitoring](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)

- Governance & compliance {#governance-compliance}
  > Message: Governance assigns decisions and evidence; compliance requires an obligation-specific assessment.
  > Fact: Ownership, policies, evidence, and accepted risk are organizational responsibilities.
  > Fact: Technical control coverage differs from legal interpretation.
  > Fact: Products support compliance work but do not confer compliance automatically.
  > Governance establishes who has authority to make decisions, own controls, and accept risk. Compliance evaluates applicable obligations in the organization’s actual context. A configured control may contribute evidence, but its technical result is not the same as a legal interpretation or proof that operating procedures are effective.
  >
  > Security foundations and a maintained governance lifecycle turn principles into owned controls. Regulations, investigation requirements, data stewardship, and AI governance then introduce different evidence and decision needs. Microsoft Purview can support relevant governance and compliance work, but those areas do not collapse into one universal product checklist or remove accountability for how the controls are operated.
  > Source: [Microsoft Purview governance and compliance](https://learn.microsoft.com/en-us/purview/purview)

  - Security foundations {#security-foundations}
    > Message: Shared responsibility and Zero Trust are operating principles, not a product purchase.
    > Fact: Zero Trust combines explicit verification, least privilege, and assumed breach.
    > Fact: Platform and workload responsibilities need clear ownership.
    > Fact: Landing zones and Well-Architected guidance address different design levels.
    > Security foundations establish the trust assumptions and responsibilities behind individual controls. Explicit verification, least privilege, and assumed breach guide decisions across identities, data, and applications rather than belonging to a single product. Shared responsibility makes clear which protections the platform supplies and which remain with the organization or workload team.
    >
    > Azure landing zones organize common platform decisions, while the Azure Well-Architected Framework examines workload-specific tradeoffs. A platform baseline therefore does not automatically settle every application security or recovery question. Undocumented boundaries between platform and workload ownership can leave gaps even when each team believes a control has been addressed by the other.
    > Source: [Landing zone security design decisions](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/security)

    - Azure landing zones {#azure-landing-zone}
      > Message: Landing zones create a repeatable platform foundation without guaranteeing individual workload security or recovery.
      > Fact: Identity, networking, management, and governance are shared architecture concerns.
      > Fact: Landing zones are reference architecture and implementation guidance, not a standalone product.
      > Fact: Azure Policy can assess or enforce supported baseline requirements.
      > Fact: Assignments and exemptions need controlled rollout.
      > Azure landing zones organize shared platform responsibilities before individual workloads arrive. They establish common identity, network topology, management, ownership, and governance decisions. That consistency helps workload teams inherit a known foundation, but it does not establish that every application traffic path is secure or that a service can meet its recovery objectives.
      >
      > Azure Policy initiatives can make supported resource standards repeatable at the appropriate scope. Assignments and exemptions need staged, understood rollout because baseline enforcement can unexpectedly block legitimate deployment. Workload-specific design still needs its own assessment, including the tradeoffs examined by the Azure Well-Architected Framework rather than assuming platform adoption completes the architecture review.
      > Source: [Security in Azure landing zones](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/security)

    - Azure Well-Architected Framework {#well-architected}
      > Message: Well-Architected review turns workload tradeoffs into an owned improvement backlog.
      > Fact: The framework covers reliability, security, cost, operations, and performance.
      > Fact: Recovery time and acceptable data loss are business decisions.
      > Fact: Assessment is guidance and an improvement process, not a software entitlement.
      > The Azure Well-Architected Framework helps reason about competing workload qualities rather than providing a product license or a guarantee of good architecture. Security, reliability, cost, operational excellence, and performance can impose different pressures. An assessment is useful when it exposes those tradeoffs and leads to accountable improvements rather than only a completed checklist.
      >
      > Recovery objectives make reliability decisions concrete: acceptable downtime and data loss influence redundancy, backup, recovery design, and cost. Proposed arrangements still need evidence that they can meet those objectives. Shared platform guidance supports the workload, but its own requirements and an owned, measurable improvement backlog remain necessary.
      > Source: [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/)

  - Governance lifecycle {#governance-lifecycle}
    > Message: A control stays effective through ownership, safe change, evidence review, and eventual retirement.
    > Fact: Requirements and accountable owners precede technical enforcement.
    > Fact: Testing, approval, staged rollout, and rollback manage change risk.
    > Fact: Exceptions and changing obligations need reassessment.
    > Fact: Policy-as-code supports delivery but does not replace risk decisions.
    > A governance control moves from a business requirement through design, testing, approval, and deployment into ongoing operation. Enforcement is only one stage: a deny policy still needs an owner, monitored results, exception handling, and a decision about when to change or retire it. Unsafe changes can affect service availability as well as policy compliance.
    >
    > Regulations and internal standards supply requirements, while the lifecycle translates them into maintained controls and evidence. Reassessment is necessary when business use or obligations change; an old technical compliance result is not perpetual legal assurance. Policy-as-code makes technical changes repeatable without replacing accountable acceptance of risk or recovery from a harmful rollout.
    > Source: [Monitor governance and continuously improve controls](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/monitor-cloud-governance)
    > Source: [Policy-as-code workflow and validation gates](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)

    - Policy-as-code {#policy-as-code}
      > Message: Policy-as-code makes guardrail delivery reviewable and repeatable; Azure Policy remains the enforcement engine.
      > Fact: Definitions, initiatives, assignments, parameters, and exemptions belong in versioned change control.
      > Fact: Tests need compliant, noncompliant, and edge-case resources plus remediation checks.
      > Fact: GitHub Actions or Azure Pipelines can deliver reviewed changes.
      > Fact: Pipeline scope, production approval, and configuration drift remain governance concerns.
      > Policy-as-code applies software-delivery discipline to supported policy resources: version control, review, representative tests, and staged promotion. A definition stored in Git is not an active guardrail, and deploying it does not automatically repair existing resources. Azure Policy evaluates and enforces the deployed resources; the pipeline is a delivery mechanism rather than a second policy engine.
      >
      > GitHub Actions or Azure Pipelines can orchestrate validation and deployment without requiring one repository template. Their deployment identities need limited scope, with validation separate from production approval. Tests cover compliant, noncompliant, and edge-case resources, including remediation behavior, while comparison with the approved configuration reveals manual drift. Governance ownership and accepted risk remain outside what a successful pipeline run can prove.
      > Source: [Design Azure Policy as Code workflows](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)

  - Policy enforcement {#policy-enforcement}
    > Message: Enforcement translates an approved standard into supported behavior, remediation, and governed exceptions.
    > Fact: Denying, auditing, remediating, and accepting deviations are different decisions.
    > Fact: Assignments determine the context of a compliance result.
    > Fact: Owners remain responsible for exceptions, review, and retirement.
    > Policy enforcement turns a standard into technical behavior that a supported control can actually evaluate or apply. The choice between auditing, denying, remediating, or explicitly accepting a deviation changes both risk and operational impact. A denied deployment is not inherently a successful business outcome without understanding what the assignment was intended to achieve.
    >
    > Azure Policy supplies resource-configuration mechanisms, while the governance lifecycle supplies ownership and the authority to change or retire controls. Remediation and exceptions need accountable decisions rather than being left implicit in a compliance dashboard. Evidence about an assigned control must therefore be interpreted in its actual scope and business context.
    > Source: [Azure Policy evaluation, effects, and remediation](https://learn.microsoft.com/en-us/azure/governance/policy/overview)

    - Azure Policy {#azure-policy}
      > Message: Azure Policy evaluates assigned technical configurations, not an organization’s legal compliance.
      > Fact: Supported resource requirements can be assessed or enforced at scale.
      > Fact: Definitions, initiatives, scope, and effects shape the result.
      > Fact: Policy-as-code delivers resources but is not the evaluation engine.
      > Fact: Existing noncompliance and exemptions need accountable handling.
      > Azure Policy evaluates and enforces supported resource-configuration requirements through deployed definitions and assignments. Initiatives group requirements, while assignment scope and policy effects determine the relevant behavior. A compliance report therefore describes the assigned technical checks rather than certifying an organization against a law or proving every security risk has been addressed.
      >
      > Policy-as-code governs review and delivery of those resources, and cloud posture findings may motivate which requirements deserve attention. Neither supplies the ownership decisions around exceptions or existing noncompliance. Assignment design, exemption approval, and remediation responsibility remain part of the governance lifecycle rather than automatic consequences of a favorable compliance score.
      > Source: [Azure Policy overview](https://learn.microsoft.com/en-us/azure/governance/policy/overview)

  - Regulations & standards {#regulations}
    > Message: Regulatory applicability and sufficient evidence depend on context, not a product checklist.
    > Fact: Organization, activity, sector, and jurisdiction affect applicable obligations.
    > Fact: GDPR, the EU AI Act, and NIS2/DORA address different concerns.
    > Fact: Technical controls and assessment scores are not legal determinations.
    > Regulations and standards introduce requirements whose applicability depends on the organization, its activities, and the relevant jurisdiction. Privacy, AI, cybersecurity, and operational-resilience obligations overlap but do not impose one identical set of duties on every entity or system. Legal and compliance interpretation is therefore separate from selecting a technical control.
    >
    > Microsoft compliance guidance and Purview Compliance Manager can help organize assessment and evidence work. They do not determine the organization’s legal role or establish that a score is sufficient proof. Operating procedures, accountable decisions, and contractual or other nontechnical requirements may remain necessary even when the mapped technical controls are implemented and report compliant results.
    > Source: [Microsoft compliance offerings and responsibility boundaries](https://learn.microsoft.com/en-us/compliance/regulatory/offering-home)

    - GDPR {#gdpr}
      > Message: GDPR accountability follows personal-data processing beyond the configuration of security tools.
      > Fact: Purpose, access, retention, and data-subject obligations belong to the same lifecycle.
      > Fact: Technical protection supports but does not replace organizational processes.
      > Fact: Compliance Manager can organize actions and evidence, not certify GDPR compliance.
      > GDPR-related work connects the processing of personal data to its purpose, permitted access, retention, and accountability. Security controls contribute protection and evidence, but they do not supply the legal interpretation of the organization’s processing or complete its obligations toward data subjects. Those questions require organizational decisions and processes as well as technology.
      >
      > Microsoft Purview Compliance Manager can organize relevant assessment actions and supporting records. The value lies in maintained evidence tied to real operations, rather than a completed assessment being treated as certification. Access controls and deletion settings remain useful mechanisms, while responsibility for applicable duties and the adequacy of the evidence stays with the organization.
      > Source: [Microsoft GDPR compliance offering and supporting guidance](https://learn.microsoft.com/en-us/compliance/regulatory/gdpr)

    - EU AI Act {#eu-ai-act}
      > Message: AI Act obligations depend on organizational role and actual system use, not the deployment of an AI product.
      > Fact: Role, use case, and risk classification affect applicable obligations.
      > Fact: Evaluation, documentation, oversight, and data governance may support evidence.
      > Fact: Legal interpretation remains separate from technical deployment and evaluation.
      > EU AI Act considerations depend on the organization’s role and the actual use and classification of the AI system. Treating every system as having identical duties obscures the decisions that matter. Applicable obligations and the sufficiency of evidence therefore need legal interpretation rather than an assumption based on the AI platform selected.
      >
      > AI governance connects ownership to evaluation and oversight processes. Repeatable evaluations, documentation, and data-governance records may contribute evidence for that work, but they do not independently establish legal compliance. Deploying a Microsoft product does not determine the organization’s role or prove that the system’s intended use satisfies every applicable requirement.
      > Source: [Microsoft responsible AI resources](https://www.microsoft.com/ai/responsible-ai)

    - NIS2 & DORA {#nis2-dora}
      > Message: Cyber-risk and operational-resilience obligations require entity-specific interpretation and operational evidence.
      > Fact: NIS2 and DORA do not have interchangeable scopes or duties.
      > Fact: Entity, sector, jurisdiction, and implementing requirements affect applicability.
      > Fact: Recovery plans and exercises can contribute evidence, not legal certification.
      > NIS2 and DORA introduce cyber-risk and operational-resilience considerations whose applicability depends on the relevant entity, sector, jurisdiction, and implementing requirements. Their names should not be used as interchangeable labels for one technology checklist. Interpretation, reporting processes, and evidence ownership remain organizational responsibilities rather than outcomes of deploying a security product.
      >
      > Governance and resilience intersect when an incident disrupts an important service. Business continuity arrangements, recovery plans, and exercises can provide evidence of operational capability, but a written plan alone does not establish that recovery works. Legal scope and the evidence required for a particular obligation still need separate assessment from the technical architecture.
      > Source: [Microsoft regulatory compliance offerings](https://learn.microsoft.com/en-us/compliance/regulatory/offering-home)
      > Source: [Business continuity, availability, and disaster recovery](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)

    - Microsoft Purview Compliance Manager {#compliance-manager}
      > Message: Compliance Manager organizes assessment work and evidence without guaranteeing legal compliance.
      > Fact: Assessments and improvement actions support accountable compliance work.
      > Fact: Evidence needs validation against actual operating procedures.
      > Fact: A favorable score or completed assessment is not certification.
      > Microsoft Purview Compliance Manager organizes assessments, improvement actions, and supporting evidence. It can help turn broad obligations into a maintained body of work with accountable owners. Its value depends on whether the evidence reflects actual operations and whether the action’s scope matches what the organization needs to substantiate.
      >
      > Assessment completion and favorable scores are management evidence rather than legal advice, certification, or a compliance guarantee. Applicable obligations still need interpretation, and operating procedures can remain necessary beyond the technical settings represented in an assessment. Evidence validation and continued ownership keep the assessment meaningful when systems, responsibilities, or business processes change.
      > Source: [Purview compliance solutions](https://learn.microsoft.com/en-us/purview/purview)

  - Audit & investigation {#audit-investigation}
    > Message: Audit, security investigation, and legal discovery use related evidence for different purposes.
    > Fact: Evidence retention and reviewer authority need explicit boundaries.
    > Fact: SIEM hunting addresses security questions using selected supported records.
    > Fact: Purview Audit and eDiscovery serve different audit and legal workflows.
    > Audit and investigation preserve and interpret activity evidence under controlled permissions. Security teams may use selected records in a SIEM to answer incident questions, while legal matters can require preservation and review processes with different authority and handling rules. Evidence useful in both settings does not make the tools interchangeable.
    >
    > Microsoft Purview Audit supplies supported activity records, and eDiscovery supports relevant preservation and legal workflows. The records retained, the duration, and the people allowed to use them depend on purpose and supported coverage. Sending a record to a SIEM is not a substitute for legal preservation, just as a legal collection is not a complete security-detection strategy.
    > Source: [Purview Audit capabilities and retention](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)
    > Source: [Purview eDiscovery workflows](https://learn.microsoft.com/en-us/purview/ediscovery)

    - Microsoft Purview Audit {#purview-audit}
      > Message: Purview Audit provides supported activity evidence, not a complete explanation of every incident.
      > Fact: Supported workloads supply searchable audit activity.
      > Fact: Events, retention, and investigation features depend on licensing and configuration.
      > Fact: An event documents observed activity rather than proving intent.
      > Fact: SIEM use depends on connector, retention, and permission design.
      > Microsoft Purview Audit supplies activity records from supported workloads for audit and investigation. The available event types, retention period, and investigation features depend on licensing and configuration. An incident timeline can only be reconstructed from evidence that the relevant workload actually produced and that remains available within the configured boundary.
      >
      > A recorded event describes an observed activity; it is not necessarily a complete explanation of intent or every preceding action. Some records can also support SIEM investigation, subject to connector, retention, and permission design. Useful coverage therefore concerns the specific incident evidence required, not the general existence of an audit search interface.
      > Source: [Purview compliance solutions](https://learn.microsoft.com/en-us/purview/purview)

    - Microsoft Purview eDiscovery {#ediscovery}
      > Message: eDiscovery connects scoped preservation, collection, and review to controlled legal workflows.
      > Fact: Supported information can be preserved, searched, collected, and reviewed.
      > Fact: Case authority and reviewer permissions define access to sensitive evidence.
      > Fact: Preservation requirements can affect retention and disposal decisions.
      > Microsoft Purview eDiscovery supports preservation and review of supported information for investigations and legal workflows. A case connects the matter under examination to relevant sources, collection, and authorized review. The usefulness and defensibility of that process depend on case scope, supported locations, and controlled handling rather than merely obtaining search results.
      >
      > Preservation can change whether information may be disposed of, so eDiscovery intersects retention and cleanup decisions. Case authorization and reviewer permissions also protect sensitive information gathered for the matter. A general-purpose security search is not a substitute for the legal workflow, and an eDiscovery case does not imply that every organizational data source is supported or included.
      > Source: [Purview compliance solutions](https://learn.microsoft.com/en-us/purview/purview)

  - Data ownership & catalog {#data-governance}
    > Message: Data governance makes information findable and understandable without granting permission to use it.
    > Fact: Owners define meaning, quality expectations, and stewardship responsibilities.
    > Fact: A catalog supports discovery rather than replacing source access controls.
    > Fact: Classification and permission review address different protection questions.
    > Data governance assigns meaning, ownership, and quality expectations to information so that people can find and interpret important datasets. An inventory alone does not explain whether a dataset is appropriate for a business purpose or whom to contact when it is misleading. Stewardship connects discovery to accountable understanding and maintenance.
    >
    > Microsoft Purview Unified Catalog supports relevant discovery and governance workflows for supported assets. Classification identifies sensitivity, while access review addresses excessive permissions. A catalog can make an asset visible and understandable without being the mechanism that authorizes use of its underlying data, so discoverability and actual access remain distinct parts of the information lifecycle.
    > Source: [Purview data governance overview](https://learn.microsoft.com/en-us/purview/data-governance-overview)

    - Microsoft Purview Unified Catalog {#unified-catalog}
      > Message: Unified Catalog value depends on supported connections and maintained stewardship, not an inventory alone.
      > Fact: Supported assets and data products can be discovered and governed.
      > Fact: Owners, meaningful descriptions, and maintained connections keep entries useful.
      > Fact: Catalog discoverability does not grant access to underlying data.
      > Microsoft Purview Unified Catalog supports discovery and governance of assets and data products across supported sources. A useful entry relates the asset to an owner, meaningful descriptions, and a maintained source connection. Connector coverage and governance workflows need deliberate onboarding rather than an assumption that all organizational information appears automatically.
      >
      > Catalog usefulness also depends on continuing stewardship as datasets and their purposes change. Stale metadata can undermine understanding even when an asset is technically discoverable. Data protection and source-system authorization remain separate responsibilities: finding a data product in the catalog does not establish that the reader may access its underlying records or use them for every purpose.
      > Source: [Purview data governance solutions](https://learn.microsoft.com/en-us/purview/purview)

  - AI governance {#ai-governance}
    > Message: AI governance connects each use case to accountable ownership, measurable evidence, and permitted actions.
    > Fact: Inventories record owners, risk decisions, evaluation evidence, and approval boundaries.
    > Fact: Policy goals need measurable acceptance criteria and representative evaluations.
    > Fact: Supported Agent ID integrations provide identity controls, not behavioral approval.
    > Fact: Material changes can alter the basis of an earlier approval.
    > AI governance connects a use case and its owner to data boundaries, accepted risk, and evidence. A goal such as grounded answers needs measurable acceptance criteria and representative evaluation cases rather than only a policy statement. Repeatable evaluations inform approval; business owners remain responsible for deciding what evidence and risk are acceptable.
    >
    > Operational inventories maintain ownership and lifecycle records, while supported Microsoft Entra Agent ID integrations can link an agent to permitted resources. Neither identity enrollment nor inventory presence approves the agent’s purpose or behavior. Approval authority for new agents and material changes remains an organizational decision, and legal obligations need their own interpretation alongside technical governance.
    > Source: [Govern and protect AI data with Purview](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)
    > Source: [Agent inventory ownership and lifecycle](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)

    - Power Platform data policies {#power-platform-policies}
      > Message: Power Platform data policies govern supported connector and capability boundaries, not every payload or backend permission.
      > Fact: Business, Non-business, and Blocked classify connectors rather than record sensitivity.
      > Fact: Copilot Studio policies can govern supported knowledge, HTTP, channels, triggers, and unauthenticated chat.
      > Fact: Endpoint filtering and environment or tenant scope depend on supported controls.
      > Fact: Backend authorization, action approval, and content-aware Purview DLP remain separate.
      > Power Platform data policies separate Business and Non-business connector combinations and can block connector use; these groups do not classify each returned record. In Copilot Studio, supported controls also cover knowledge sources, HTTP requests, publishing channels, event triggers, and unauthenticated chat. Blocking the capability for chat without Microsoft Entra ID authentication constrains publishing that bypasses required sign-in. Supported endpoint filtering can restrict HTTP destinations and supported SharePoint or public-website knowledge sources, but not every connector supports it.
      >
      > Violations can appear as configuration or publishing errors. Effective coverage depends on the applicable environment or tenant scope and supported capabilities, not only the administrator’s connector list. An approved CRM connector still uses credentials and backend authorization that determine record access; a refund or external message can separately require confirmation or approval. Content moderation and content-aware Purview DLP solve different problems. These policies neither inspect every payload nor universally govern arbitrary Foundry code or tool calls.
      > Source: [Power Platform data policies](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)

- Business continuity {#business-continuity}
  > Message: Continuity protects the complete business service, not just its infrastructure.
  > Fact: Downtime and data-loss limits guide recovery design.
  > Fact: Data, identity, infrastructure, and people are recovery dependencies.
  > Fact: Backup, resilience, and disaster recovery address different failures.
  > Business continuity connects an important outcome, such as completing orders, to the resources and people needed to deliver it. A redundant server cannot sustain that outcome if authentication, data access, or an external dependency remains unavailable. Human error and cyber incidents also require different responses from a datacenter outage.
  >
  > Historical restoration, identity recovery, application resilience, and disaster recovery address different failure modes rather than substituting for one another. Azure's continuity concepts provide an implementation framework, but individual service commitments do not establish end-to-end recoverability. Recovery objectives and accountable operating ownership determine whether the combined design is adequate.
  > Source: [Business continuity, HA, and DR](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)

  - Recovery objectives {#recovery-objectives}
    > Message: Recovery targets become credible through end-to-end measurement.
    > Fact: RTO limits acceptable recovery time.
    > Fact: RPO limits acceptable loss of recent data.
    > Fact: Component SLAs do not establish business-service recovery.
    > Recovery time objective and recovery point objective describe different business tolerances. An application can return quickly while losing too much recent data, or recover all required data too slowly. Criticality and dependencies therefore influence both architecture and the order in which services are restored.
    >
    > These objectives guide backup and disaster-recovery design, including the cost, complexity, and reliability tradeoffs addressed by Azure Well-Architected. Evidence comes from an exercise covering detection, decisions, restoration, and usable service, not merely a component availability percentage. Dependencies that recover later can dominate elapsed time even when the main application meets its own target.
    > Source: [Recovery objectives and disaster recovery design](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)

  - Portability & exit strategies {#portability-exit}
    > Message: Selective portability preserves valuable options without promising instant recovery.
    > Fact: Planned exit and emergency recovery have different timescales.
    > Fact: A workable alternative needs an owner and tested deployment paths.
    > Fact: Cloud-native benefits can justify documented migration work.
    > Portability is an option maintained for a defined commercial, regulatory, or operational need. A workable transition needs business ownership, decision triggers, and tested environment-specific delivery paths alongside portable application and data assets. Source code or a container image alone does not provide an alternative operating service.
    >
    > A lowest-common-denominator design can sacrifice useful managed capabilities while still leaving identity, data, and operational dependencies. Selective portability weighs those costs against future migration effort. An exit path taking months may satisfy a planned transition objective but cannot establish a short outage recovery time without separate readiness and recovery evidence.
    > Source: [Risk-based portability and continuity planning, illustrated with Microsoft Sovereign Cloud](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/sovereign-business-continuity/overview)
    > Source: [Adaptive applications and portability tradeoffs](https://learn.microsoft.com/en-us/azure/architecture/solution-ideas/articles/adaptive-apps)

    - Application portability {#application-portability}
      > Message: Portable packaging is only one part of a movable application.
      > Fact: Application contracts can separate platform-specific implementations.
      > Fact: Data, identity, networking, and operations remain dependencies.
      > Fact: Target deployment and user transactions need validation.
      > A container can move executable packaging without reproducing the services around it. Running the complete service elsewhere requires reproducible delivery, state transfer, and a tested exit rather than merely moving executable packaging. A transaction can still depend on a particular identity authority, database behavior, message service, or platform API.
      >
      > Azure's adaptive application guidance provides an existing reference for contracts and target-specific implementations. Explicit adapters and deployment configuration make remaining bindings visible rather than pretending they disappear. The amount of abstraction is a design tradeoff: useful managed-service behavior can be retained when future migration work is understood and accepted.
      > Source: [Build portable applications with adaptive apps](https://learn.microsoft.com/en-us/azure/architecture/solution-ideas/articles/adaptive-apps)
      > Source: [Cloud-native design, external configuration, and backing-service boundaries](https://learn.microsoft.com/en-us/dotnet/architecture/cloud-native/definition)

    - Data portability {#data-portability}
      > Message: Data is portable only when the target can use it correctly and safely.
      > Fact: Export format alone does not establish a usable import.
      > Fact: Schema, metadata, permissions, and keys affect usability.
      > Fact: Transfer time, consistency, and cost affect transition feasibility.
      > An exported dataset can be readable yet incomplete for the intended application. Data ownership and meaning, encryption dependencies, and target validation determine whether the transferred information can support the intended service. Relationships, permissions, and service configuration may need separate reconstruction even when the customer-data export itself completes successfully.
      >
      > The existing Microsoft export guidance describes capabilities and exclusions, not equivalent behavior on every destination. A representative import provides evidence about authorized access, application interpretation, and reconciliation needs. Data volume and change rate also influence transfer duration and downtime, so portability planning belongs with a timed exit plan rather than a file-format checklist alone.
      > Source: [Microsoft customer-data export capabilities and exclusions](https://learn.microsoft.com/en-us/compliance/assurance/assurance-exporting-customer-data)
      > Source: [Continuity dependency and target-readiness checklist](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/sovereign-business-continuity/overview)

    - Tested exit plans {#tested-exit-plans}
      > Message: An exit plan is credible when the intended service works at the destination.
      > Fact: Ownership and decision triggers connect planning to execution.
      > Fact: Artifacts, data, identities, keys, capacity, and routing need readiness.
      > Fact: A months-long exit is not evidence of short-RTO recovery.
      > A tested exit connects a transition decision to an operating destination, rather than only documenting export commands. Application and data portability need governance ownership, while emergency recovery objectives require their own assessment of readiness and achievable transition time. A successful rehearsal includes the minimum useful service and the operating team that will sustain it.
      >
      > Availability of deployment artifacts, identities, keys, and DNS matters when the original provider is impaired. Timing a transition exposes assumptions about transfer, capacity, and remaining dependencies; return or rollback arrangements address an unsuccessful cutover. Material changes can invalidate prior evidence, so a historical rehearsal is not a permanent guarantee.
      > Source: [Continuity activation, return, readiness, and validation evidence](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/sovereign-business-continuity/overview)
      > Source: [Reliability testing strategy and realistic validation](https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy)

  - Backups & restore {#backups}
    > Message: A backup matters when it restores a usable business service.
    > Fact: Backups preserve recoverable historical states.
    > Fact: Replication can propagate deletion or corruption.
    > Fact: Retention, recycle bins, and versions are not equivalent backup coverage.
    > A successful backup job and successful business recovery answer different questions. The first establishes a protection operation; the second depends on restored data integrity, access, application dependencies, and elapsed recovery time. Current replicas differ from historical recovery points because unwanted changes can reach every replica, leaving no unaffected current copy for restoration.
    >
    > Azure Backup and Microsoft 365 Backup address supported workloads rather than every part of a business service. Protected history also needs authorized operators and a trustworthy recovery environment. Restore exercises provide the missing evidence that the required service, not just individual files, can return within its recovery objectives.
    > Source: [Azure Backup recovery capabilities and responsibilities](https://learn.microsoft.com/en-us/azure/backup/backup-overview)
    > Source: [Microsoft 365 Backup scope](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)

    - Azure Backup {#azure-backup}
      > Message: Azure Backup coverage must match both the workload and the recovery procedure.
      > Fact: Policies protect supported cloud and on-premises workloads.
      > Fact: Retention and vault protection are deliberate design choices.
      > Fact: Job success does not prove complete service recovery.
      > Azure Backup provides workload-specific protection and restoration mechanisms inside a broader backup strategy. Immutable recovery points help protect backup history, while measured recovery exercises establish whether the supported restore path can meet business needs. These controls answer different questions: whether history survives destructive change, and whether an authorized team can use that history to restore service.
      >
      > Workload support, retention, vault controls, and the actual restore path determine effective coverage. Recovering a supported dataset does not automatically reconstruct every application or identity dependency. A compromise of normal production administration can also affect the people and credentials used for recovery, making independent recovery access an important part of the operating design.
      > Source: [Azure Backup](https://learn.microsoft.com/en-us/azure/backup/backup-overview)

    - Microsoft 365 Backup {#m365-backup}
      > Message: Microsoft 365 recovery needs explicit protected scope and restore expectations.
      > Fact: Supported scenarios include SharePoint, OneDrive, and Exchange data.
      > Fact: Restore granularity and protected scope shape recovery.
      > Fact: Version history and retention serve different purposes.
      > Microsoft 365 Backup belongs within a service recovery plan rather than standing in for every Microsoft 365 protection feature. Backup, item version history, and Purview lifecycle retention provide distinct protection and recovery capabilities with different scopes and purposes. Those capabilities can coexist while preserving different states and addressing different operational or compliance needs.
      >
      > Recovery planning depends on which supported content is protected, how much must return, and what the intended restore operation actually restores. A small accidental change and a widespread destructive incident create different recovery demands. Business recovery targets and content dependencies determine sequencing; a supported product scope is not a promise that every tenant setting or workload is covered.
      > Source: [Microsoft 365 Backup](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)

    - Immutable recovery points {#immutable-backups}
      > Message: Protected history must survive destructive change and remain recoverable.
      > Fact: Immutability restricts supported destructive changes.
      > Fact: Soft-delete and administrative controls are distinct protections.
      > Fact: Workload support and irreversible settings require careful treatment.
      > An attacker or mistaken administrator can destroy recovery options by deleting backup history. Immutable recovery points belong with backup protection and least privilege because preserving history and controlling recovery authority address related but distinct risks. Authorized access still matters: protected data is not useful if nobody can safely recover it.
      >
      > Azure Backup immutable-vault controls have defined support and locking behavior. Immutability, soft-delete, and administrative separation therefore cannot be assumed to provide identical protection or apply to every workload. Irreversible settings affect future operations, while a preserved recovery point still needs a tested restore procedure and validation of usable service.
      > Source: [Immutable vault protection and locking behavior](https://learn.microsoft.com/en-us/azure/backup/backup-azure-immutable-vault-concept)

    - Version history {#versioning}
      > Message: Item history is useful recovery protection, not an independent disaster-recovery strategy.
      > Fact: Supported applications can restore earlier item states.
      > Fact: History availability depends on configured limits and access.
      > Fact: Backup and retention address different requirements.
      > Version history helps reverse an unwanted change to an individual item when a suitable earlier version remains available. Shared access boundaries, retention limits, and service dependencies can affect whether an earlier version remains available and usable for that recovery. History inside the affected service is not automatically an independent copy of the complete business environment.
      >
      > SharePoint version history is an existing implementation example, while Microsoft 365 Backup provides a separate recovery scope. Recovering one document and restoring service after a broad incident are different outcomes. Neither item history nor a retention rule alone establishes recovery of configuration, identity, dependencies, and all required business data.
      > Source: [SharePoint version history scope and limits](https://learn.microsoft.com/en-us/sharepoint/version-overview)
      > Source: [Compare with Microsoft 365 Backup recovery scope](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)

  - Identity recovery {#identity-recovery}
    > Message: Service recovery depends on regaining safe identity access.
    > Fact: Restored data is insufficient without usable authentication.
    > Fact: Emergency access and configuration recovery solve different needs.
    > Fact: Recovery tooling can depend on the impaired identity system.
    > Identity is part of the recovery path, not merely an application feature restored afterward. A circular dependency can arise when recovery tools require the same authentication system affected by the incident, blocking the very operations needed for restoration. Restoring data without usable administrative access or required decryption access can leave the business service unavailable.
    >
    > Microsoft Entra Backup and Recovery contributes supported directory restoration, while incident runbooks define authority and emergency access procedures. Directory recovery and emergency access are complementary rather than interchangeable. The useful outcome is safe access to the recovered service with the required identity configuration, not simply a completed object restoration operation.
    > Source: [Entra Backup and Recovery scope and limitations](https://learn.microsoft.com/en-us/entra/backup/overview)

    - Microsoft Entra Backup and Recovery {#entra-backup}
      > Message: Directory recovery scope is narrower than complete tenant recovery.
      > Fact: Recovery applies to supported Entra directory objects.
      > Fact: Standard and Premium capabilities differ.
      > Fact: Previously documented Premium preview status is not a current availability guarantee.
      > Microsoft Entra Backup and Recovery contributes to identity recovery by restoring supported directory objects to a prior state. Protection is limited to the supported directory objects and capabilities; it does not extend to every tenant setting or workload configuration. A restored directory object is only part of returning a dependent service to use.
      >
      > Standard and Premium capabilities differ; Premium's previously documented preview status is not a current availability guarantee, and its constraints affect the intended recovery process. Recovery access, permissions, dependent applications, and emergency procedures still need consideration. An exercise establishes whether the supported directory operation results in the intended safe administrative and service access.
      > Source: [Entra Backup and Recovery](https://learn.microsoft.com/en-us/entra/backup/overview)

  - Cyber recovery {#cyber-recovery}
    > Message: Recovery after a cyberattack is a trust decision, not just a restore.
    > Fact: Containment evidence informs a human decision to begin recovery.
    > Fact: Trusted administration and a suitably isolated recovery path are prerequisites.
    > Fact: Recovery points, data, and service behavior need validation.
    > Fact: Reconnection needs rehearsed security and business approval against RTO.
    > Cyber recovery coordinates investigation, identity recovery, protected backups, and service validation after malicious compromise. A technically successful restore can reintroduce a compromised identity, unsafe configuration, or attacker persistence. Trusted administrative access and a suitably isolated recovery environment reduce that risk; isolation does not itself establish that a backup or restored service is clean.
    >
    > Defender XDR and Microsoft Sentinel provide available investigation context, not recovery approval. Entra Backup and Recovery restores supported directory objects, not the entire environment. Azure Backup and Microsoft 365 Backup protect different supported workloads; restore destinations and isolation options depend on the workload. Authorized security and business owners decide when to reconnect, using integrity checks, remaining-risk evidence, and measured end-to-end recovery time against the service's RTO (recovery time objective).
    > Source: [Microsoft ransomware response and recovery guidance](https://learn.microsoft.com/en-us/defender-xdr/playbook-responding-ransomware-m365-defender)
    > Source: [Entra directory recovery scope](https://learn.microsoft.com/en-us/entra/backup/overview)
    > Source: [Azure Backup workload scope](https://learn.microsoft.com/en-us/azure/backup/backup-overview)
    > Source: [Microsoft 365 Backup workload scope](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)

  - Disaster recovery {#disaster-recovery}
    > Message: Disaster recovery restores the service through an owned, ordered recovery path.
    > Fact: Failover and failback require separate preparation.
    > Fact: Identity, networking, state, and capacity affect recovery.
    > Fact: Detection and decision delays count toward business disruption.
    > Disaster recovery addresses disruption that normal application resilience cannot absorb. A credible plan compares detection, decision, restoration, and achievable data recovery with business objectives rather than relying on a failover diagram alone. Dependencies outside the primary application can prevent useful service even after its compute resources return.
    >
    > Azure Site Recovery and service-native PaaS replication can implement supported portions of the plan, not the entire business outcome automatically. Recovery order and operational authority join those mechanisms into a usable sequence. Failback also needs attention because returning to normal operation can introduce further state, routing, and consistency problems.
    > Source: [Plan disaster recovery against business objectives](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)

    - Azure Site Recovery {#site-recovery}
      > Message: Infrastructure replication supports recovery but does not recover every application dependency.
      > Fact: Azure Site Recovery covers supported infrastructure scenarios.
      > Fact: Replication health is not proof of application recovery.
      > Fact: PaaS dependencies need their own recovery arrangements.
      > Azure Site Recovery replicates and orchestrates failover for supported machine and infrastructure scenarios. Healthy replication and a working recovered application are different outcomes; the replicated infrastructure can be available while the business service remains unusable. Application state, network access, identity, and routing can still prevent business transactions when the replicated machines themselves are available.
      >
      > The supported replication scenario therefore sits inside a broader disaster-recovery plan. Managed data services and other PaaS dependencies may require separate service-native mechanisms rather than Site Recovery protection. Recovery exercises establish application behavior after failover and the route back to normal operation; neither a configured replication relationship nor an infrastructure-only test establishes complete business recovery.
      > Source: [Azure Site Recovery](https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-overview)

    - PaaS data replication {#data-replication}
      > Message: Replication supports continuity; historical recovery still needs separate protection.
      > Fact: Managed services provide their own supported replication mechanisms.
      > Fact: Replication lag can affect recoverable data.
      > Fact: Deletion or corruption can propagate to current replicas.
      > PaaS replication keeps supported copies aligned and may provide a service-native failover path. Replication lag, failover decisions, and the risk that every current replica receives an unwanted change all affect whether replication can meet the intended recovery need. These characteristics differ from restoring a historical backup taken before the problem occurred.
      >
      > A usable failover also depends on the application reaching and using the selected data copy. Connection behavior, access, and consistency expectations belong in the recovery plan rather than being inferred from replica status. Exact guarantees depend on the managed service and configuration, so the presence of replication alone establishes neither zero data loss nor transparent application recovery.
      > Source: [Replication, availability, and recovery distinctions](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)

    - Recovery exercises {#recovery-exercises}
      > Message: Recovery exercises measure usable service, not just successful technical steps.
      > Fact: Restoration and failover test different recovery mechanisms.
      > Fact: Data integrity, access, and dependencies affect the result.
      > Fact: RTO, RPO, and return to normal operation are acceptance criteria.
      > A created recovery point is not an actual restore, and replication health is not proof of post-failover application behavior or usable service. A recovery exercise combines technical execution with evidence that authorized users can perform the intended business activity using sufficiently complete data. The measured outcome is compared with agreed recovery objectives.
      >
      > Azure Backup restore exercises and supported Site Recovery tests examine different paths. Both need safe boundaries so validation does not create an avoidable production incident. Results also expose failed assumptions about identity, networking, or return to normal operations; those gaps need accountable follow-up before the same recovery claim is relied on again.
      > Source: [Reliability testing and recovery validation](https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy)

  - Application resiliency {#application-resiliency}
    > Message: Resilience contains expected failures while preserving useful service.
    > Fact: Redundancy is a mechanism, not end-to-end availability.
    > Fact: Graceful degradation can preserve critical functions.
    > Fact: Identity and security dependencies can remain in the request path.
    > Application resiliency addresses the failures a workload is designed to absorb during normal operation. Zone placement, multi-region design, health-based routing, and retry isolation contain different failure modes and need to work together across the request path. Additional instances do not help when they all depend on the same failed data or authentication service.
    >
    > Business criticality determines which functions must remain available and which can degrade predictably. Azure reliability principles provide a reference for these design choices, but useful behavior must be evaluated across the complete request path. Controlled resilience testing checks those assumptions rather than inferring customer experience from the redundancy of an individual component.
    > Source: [Reliability design principles](https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles)

    - Availability zones {#availability-zones}
      > Message: Zone resilience requires aligned service configurations within a region.
      > Fact: Availability zones separate supported resources within one region.
      > Fact: Zonal placement differs from zone redundancy.
      > Fact: Service, tier, state, and dependency support determine protection.
      > Placing a resource in one availability zone does not by itself distribute that resource across zones. Zonal deployment and zone-redundant service configuration provide different placement and resilience behavior, with support dependent on the selected service and tier. Application state and dependencies determine whether a zone failure remains contained.
      >
      > Compute distributed across zones can still rely on a dependency that lacks equivalent protection. Azure zone support therefore has to be understood as part of the workload design rather than a universal switch. Zones address separation within a region; regional failure is a different scenario requiring its own business case and recovery design.
      > Source: [Availability zone architecture and service support](https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview)

    - Multi-region design {#multi-regional-deployments}
      > Message: A second region protects service only when it is ready to do useful work.
      > Fact: Regional protection adds cost and operating complexity.
      > Fact: State, identity, capacity, and routing need coordinated design.
      > Fact: A healthy endpoint does not prove a usable regional service.
      > Multi-region design addresses a failure boundary larger than an availability zone. State, identity, capacity, and operations must be prepared together for a second region to serve the workload rather than merely host its components. A secondary deployment that answers a probe can still lack current data, dependent services, or the capacity needed for real customer traffic.
      >
      > Azure Front Door can route supported HTTP traffic to healthy origins, but cannot create backend readiness. AI-related routing can also have model and processing constraints rather than equivalent behavior everywhere. Recovery exercises establish useful service after a regional transition, while consistency requirements and ongoing operating cost determine whether the additional complexity is justified.
      > Source: [Multi-region architecture tradeoffs](https://learn.microsoft.com/en-us/azure/well-architected/reliability/regions-availability-zones)

    - Health-based routing {#health-routing}
      > Message: Routing is only as useful as its definition of service health.
      > Fact: Probes influence which instances receive new traffic.
      > Fact: Regional routing and global failover address different scopes.
      > Fact: The selected backend still needs usable state and dependencies.
      > A process can respond while the transaction users need is failing. Health-based routing requires an explicit service-health decision, while Azure Front Door and Azure Traffic Manager implement different routing mechanisms and client interactions. A meaningful probe represents the service outcome without assuming that a responding page proves every dependency works.
      >
      > Rerouting is useful only when the alternate backend can serve the intended request. If both destinations share a failed dependency, moving traffic does not restore service. Probe design, client behavior, and the intended failure boundary therefore determine observed recovery, alongside the readiness of the backend's application and state.
      > Source: [Front Door routing and origin health](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-overview)
      > Source: [Traffic Manager DNS routing and endpoint health](https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-overview)

      - Azure Front Door {#front-door}
        > Message: Front Door routes web traffic; backend recovery remains a separate responsibility.
        > Fact: Azure Front Door is a global HTTP(S) entry point.
        > Fact: Origin health informs supported routing decisions.
        > Fact: Optional WAF protection covers traffic that traverses its path.
        > Azure Front Door provides an application entry point and origin routing rather than recovery of application state. Multi-region routing needs meaningful health signals, while WAF protection addresses inspection of supported requests rather than recovery of the backend service. An alternate origin still needs usable data, capacity, identity, and application behavior when traffic arrives.
        >
        > A Front Door WAF policy can inspect supported web requests on that path, but it does not replace application authorization or independent origin protection. A healthy page is also insufficient evidence that critical dependencies work. Routing, web protection, and backend readiness are complementary controls with different responsibilities, not one universal availability or security capability.
        > Source: [Azure network security and load balancing](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)

      - Azure Traffic Manager {#traffic-manager}
        > Message: DNS-based failover is experienced through client resolution and caching.
        > Fact: Traffic Manager distributes traffic through DNS answers.
        > Fact: It is not an HTTP reverse proxy.
        > Fact: Client caching and TTLs affect observed recovery time.
        > Azure Traffic Manager makes DNS-based routing decisions rather than carrying HTTP requests as a reverse proxy. Unlike Azure Front Door, its DNS-based mechanism makes observed client recovery depend on name resolution and caching rather than proxy routing alone. Endpoint-health detection and a changed DNS answer do not mean every client immediately uses the new destination.
        >
        > Caching and name-resolution behavior can extend the time users continue reaching an old endpoint. TTL choices therefore interact with client behavior and the business recovery objective rather than defining a universal failover guarantee. The selected endpoint must still be able to serve the application; DNS routing does not restore its data or dependencies.
        > Source: [Azure network security and load balancing](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)

    - Retry & isolation {#retry-isolation}
      > Message: Bounded retries and isolation contain failures instead of multiplying them.
      > Fact: Timeouts and retry limits bound dependency waits.
      > Fact: Circuit breakers and isolation restrict failure propagation.
      > Fact: Retried operations need duplicate-safe behavior.
      > Transient failures can justify another attempt, but retrying every failure without limits adds load precisely when a dependency is struggling. Attempts, timeouts, and concurrency need explicit limits so dependency failures do not produce unbounded waiting, repeated work, or escalating resource consumption. Isolation and circuit breakers address propagation differently from a retry, helping keep one impaired dependency from consuming the entire application's resources.
      >
      > A timeout can leave the outcome of an earlier request uncertain, so another attempt must account for duplicate work rather than assume the first did nothing. AI fallback adds another distinction: a successful response from an alternate model may not have equivalent behavior. Transport success alone establishes neither safe replay nor semantic equivalence.
      > Source: [Transient fault handling, retries, and dependency failures](https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults)

    - Resilience testing {#resilience-testing}
      > Message: A useful fault test validates a service hypothesis within safe boundaries.
      > Fact: Approved scope and abort criteria constrain the experiment.
      > Fact: Observed service behavior determines whether the hypothesis holds.
      > Fact: Fault injection does not replace restore testing.
      > Resilience testing examines an expected failure and the service behavior that should follow. Azure Chaos Studio fault injection and recovery exercises validate different mechanisms: tolerance of an injected failure versus actual restoration of the required service. Causing a fault is only the test input; evidence about user impact, degradation, and recovery determines whether the design behaved as intended.
      >
      > An approved scope, accountable decisions, and explicit abort conditions limit the chance that the experiment becomes an uncontrolled outage. Incident runbooks supply operating boundaries and recovery arrangements. A workload can tolerate an injected component failure yet remain unable to restore historical data, which is why resilience experiments and restore exercises answer different assurance questions.
      > Source: [Chaos Studio experiments and fault injection](https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-overview)

      - Azure Chaos Studio {#chaos-studio}
        > Message: Chaos Studio provides fault injection, not automatic proof of resilience.
        > Fact: Fault support depends on the Azure resource and scenario.
        > Fact: Experiments need a hypothesis and measurable service outcome.
        > Fact: Approval, impact monitoring, and stop authority are operating controls.
        > Azure Chaos Studio supplies supported faults for controlled resilience experiments. An experiment needs a specific service hypothesis; generating a fault successfully does not by itself establish the intended resilience outcome. Service observability provides evidence about how the workload behaves, while incident runbooks define the boundaries within which the experiment can proceed.
        >
        > A useful experiment can reveal that a supposedly isolated dependency causes broad user impact, even when the injection itself runs successfully. Resource support and the chosen fault constrain what was actually tested. Approval, monitoring, and the ability to stop and recover remain responsibilities of the operating team rather than consequences of using a managed service.
        > Source: [Azure Chaos Studio](https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-overview)

  - Operational reliability {#processes}
    > Message: Reliability depends on everyday operating decisions as well as resilient architecture.
    > Fact: Observability connects service behavior to accountable response.
    > Fact: Safe change reduces avoidable disruption.
    > Fact: Incident learning feeds improvements to design and procedures.
    > Operational reliability makes architecture usable through measurement, safe releases, and owned incident decisions. SLOs and error budgets connect user-facing reliability targets to observability, delivery decisions, and the runbooks used by accountable responders. Redundant infrastructure does not resolve an alert nobody receives, a change nobody can reverse, or a recovery decision with no authorized owner.
    >
    > Recurring incidents can therefore indicate an operating gap rather than a need for more infrastructure. Azure operational-excellence principles provide the existing reference for this discipline. Learning is useful when it changes the monitored signals, release controls, procedures, or design that allowed the incident, rather than producing a report without an accountable improvement path.
    > Source: [Operational excellence principles and practices](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/principles)

    - SLOs & error budgets {#sre}
      > Message: User-facing reliability targets make stability and delivery tradeoffs explicit.
      > Fact: SLIs measure service outcomes users experience.
      > Fact: SLOs define targets for those measurements.
      > Fact: Error budgets express the tolerated amount of unreliability.
      > An uptime percentage can miss failures where a system responds but cannot complete useful work. Service-level indicators instead measure the selected user outcome, such as successful transactions within an acceptable time. Service-level objectives set targets for those measurements, while an error budget expresses the tolerated unreliability used to inform operating and release decisions.
      >
      > Safe-release decisions can use the remaining budget to balance feature delivery with stability. The chosen measure and assessment period determine what that budget means; it is not an unlimited license to fail. Recovery time and recovery point objectives address disruption recovery and data loss, so they cannot be inferred directly from an availability objective.
      > Source: [Reliability targets and business requirements](https://learn.microsoft.com/en-us/azure/well-architected/reliability/metrics)

    - Service observability {#service-observability}
      > Message: Telemetry becomes useful when it explains impact and supports a response.
      > Fact: Metrics, logs, traces, and health signals provide different evidence.
      > Fact: Dependency behavior can explain user-facing failures.
      > Fact: Actionable alerts need an accountable responder.
      > Service observability is the ability to answer operational questions, not simply the presence of stored logs. Telemetry supports diagnosis when it connects user impact and dependency behavior with SLOs and the response decisions defined in operational runbooks. An alert is operationally useful when the team can determine what users cannot do and which decision or investigation follows.
      >
      > Azure Monitor supplies supported collection and analysis capabilities, while Azure Service Health contributes platform-incident context. Those sources complement rather than replace application evidence. A responding process or a platform advisory alone cannot establish the business effect; signal quality and response ownership determine whether telemetry shortens the path from symptom to useful action.
      > Source: [Azure Monitor telemetry, alerts, and investigation](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)

      - Azure Monitor {#azure-monitor}
        > Message: Azure Monitor visibility depends on deliberate instrumentation and collection.
        > Fact: Supported resources and applications can contribute telemetry.
        > Fact: Application Insights supplies application-observability capabilities.
        > Fact: Collection, retention, access, and cost need explicit design.
        > Azure Monitor supports operational investigation across configured resource and application telemetry, including supported AI observability scenarios. Application Insights contributes application observability, but the available coverage depends on instrumentation and collection choices rather than appearing automatically for every resource. A resource's existence does not imply that every useful diagnostic signal has been collected.
        >
        > The intended operational decision determines which data is worth collecting and how long it remains useful. Access controls and retention affect both investigation capability and exposure of sensitive telemetry, while collection choices influence cost. Alerts and accountable response still have to connect the available evidence to the service outcome being protected.
        > Source: [Azure Monitor](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)

      - Azure Service Health {#service-health}
        > Message: Platform health adds context but does not establish application health.
        > Fact: Service Health reports relevant Azure incidents and maintenance.
        > Fact: Advisories complement workload telemetry.
        > Fact: Notification recipients and impact decisions need ownership.
        > Azure Service Health supplies personalized context about relevant Azure service incidents, planned maintenance, and advisories. That information complements Azure Monitor telemetry; platform incident context is not itself proof of the application condition or the impact experienced by users. A platform event can be relevant without explaining every user symptom, and application failures can occur without a matching platform incident.
        >
        > Operational value comes from connecting the notification to affected dependencies and the service's own health evidence. An accountable responder determines business impact and the appropriate escalation or recovery path. Platform status therefore informs incident decisions; it does not replace workload monitoring, application diagnosis, or an owned response process.
        > Source: [Azure Service Health](https://learn.microsoft.com/en-us/azure/service-health/overview)

    - Safe releases {#devops}
      > Message: Safe releases make harmful changes easier to detect, contain, and reverse.
      > Fact: Reviews and tests reduce change-related risk.
      > Fact: Staged deployment limits initial exposure.
      > Fact: Rollback readiness is part of reliability design.
      > Safe releases connect delivery practices to the availability of the service being changed. GitHub Actions and Azure Pipelines implement delivery automation, but do not replace the reviews, testing, staged deployment, and rollback practices that control release risk. Security evidence and approval gates complement the evidence that a release behaves correctly.
      >
      > For AI-enabled services, release traceability also includes prompts, models, and tools rather than code alone. Early detection and a usable recovery path limit the effect of a bad change. A release platform cannot independently determine whether the restored version, data, and dependencies form a working service; the operating procedure and validation criteria supply that assurance.
      > Source: [Safe deployments, progressive exposure, and rollback](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)

      - GitHub Actions {#github-actions}
        > Message: Delivery automation inherits the authority of its workflows, runners, and credentials.
        > Fact: GitHub Actions automates build, test, and deployment workflows.
        > Fact: Workflow changes can affect deployment authority.
        > Fact: Runner isolation, credentials, and approval boundaries need protection.
        > GitHub Actions can implement the automated steps behind safe releases and policy-as-code. Workflow authority comes from its identities, runner environments, and approval boundaries, which determine what the configured jobs can access and change. Validation of an untrusted change and deployment to production therefore should not casually share the same effective permissions.
        >
        > The ability to alter a workflow can be as consequential as access to a deployment credential. Environment protections and review arrangements belong with runner and credential controls, while release procedures still need a working rollback path. A completed workflow establishes execution of configured jobs, not automatically a safe release or a verified return to healthy business service.
        > Source: [Microsoft guidance for safe deployment pipelines](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
        > Source: [GitHub Actions](https://docs.github.com/en/actions/about-github-actions/understanding-github-actions)

      - Azure Pipelines {#azure-pipelines}
        > Message: Pipeline safety depends on scoped deployment authority and protected execution.
        > Fact: Azure Pipelines automates build, test, and release.
        > Fact: Service connections and agents form security boundaries.
        > Fact: Approvals do not replace narrowly scoped permissions.
        > Azure Pipelines supplies delivery workflows in Azure DevOps, including implementations that support safe releases and policy deployment. Service connections, agents, and environment approvals form parts of the trust boundary controlling how build and release workflows obtain authority over target resources. A pipeline can change production only through the authority exposed by those connections and execution environments.
        >
        > Broad or shared credentials can make an unintended workflow change consequential beyond its intended scope. Workload-identity design can inform the credential approach, but no universal authentication configuration is implied. Approval controls and secure agent practices complement narrowly scoped deployment permissions; automation still requires evidence that a release produced the intended service outcome.
        > Source: [Azure Pipelines](https://learn.microsoft.com/en-us/azure/devops/pipelines/get-started/what-is-azure-pipelines)

    - Incident runbooks {#incident-runbooks}
      > Message: A runbook connects evidence, authority, and recovery when normal assumptions fail.
      > Fact: Roles, escalation, and communication need explicit ownership.
      > Fact: Containment can conflict with service restoration.
      > Fact: Manual alternatives matter when automation or identity is unavailable.
      > An incident runbook organizes decisions as well as technical steps. Security operations and operational reliability need coordinated decisions because containment can interrupt the access or traffic needed for restoration of the business service. Incident authority, evidence, and business impact determine when a service can safely return rather than leaving those decisions implicit in a script.
      >
      > Normal communications, identity, and automation tools may themselves be unavailable or compromised. Manual alternatives and recovery approvals therefore belong in the plan, not only in exceptional improvisation. Post-incident learning feeds revised procedures and ownership so the next response reflects what actually failed instead of repeating an untested sequence.
      > Source: [Design an incident management process](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/incident-response)

- Security operations {#security-operations}
  > Message: Security operations turns signals into accountable decisions and verified risk reduction.
  > Fact: Correlation and hunting develop evidence and context.
  > Fact: Containment and recovery need coordinated ownership.
  > Fact: Closed findings require verified remediation or an explicit risk decision.
  > Security operations joins exposure reduction, investigation, response, and verification into an operating loop. Correlation and hunting develop evidence, while bounded response automation performs selected actions; detecting an incident does not establish that it has already been contained. Findings also need owners beyond the analyst team when service changes are required to reduce risk.
  >
  > Containment can conflict with restoration, such as when isolation blocks recovery traffic. Incident command, evidence preservation, recovery approval, and communication therefore span security and service teams. AI assistance can accelerate selected tasks, but neither a generated conclusion nor a completed automated action transfers accountability for the resulting business and security outcome.
  > Source: [Microsoft Sentinel and Defender XDR](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)

  - Correlate attacks {#correlate-attacks}
    > Message: Attack correlation builds one evidence-based narrative across supported signals.
    > Fact: Related alerts can represent different stages of one compromise.
    > Fact: XDR and SIEM contribute different supported evidence.
    > Fact: Connectors, duplication, permissions, and ownership affect investigation quality.
    > A suspicious email, identity event, and endpoint process may be parts of the same incident rather than unrelated alerts. Defender XDR contributes supported product evidence, while Sentinel can add broader telemetry context to relate the stages and affected assets within an investigation. Correlation is useful when it preserves the relationships needed to understand what happened and which assets may be affected.
    >
    > Supported XDR integration can bring Defender incidents into a SIEM workflow, but it does not create visibility into unconnected systems. Connector coverage and duplication affect the incident view, while permissions and ownership affect whether investigators can follow it. Aggregating more alerts without that context can increase workload without producing a more reliable attack narrative.
    > Source: [SIEM and XDR integration and responsibilities](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)

    - Microsoft Defender XDR {#defender-xdr}
      > Message: Defender XDR correlates onboarded evidence; it does not create missing sensor coverage.
      > Fact: Supported Defender signals contribute to cross-domain incidents.
      > Fact: Coverage depends on underlying products, sensors, and onboarding.
      > Fact: Investigation and response depend on available evidence and permissions.
      > Microsoft Defender XDR can relate supported endpoint, email, identity, and cloud-app evidence within an incident. Phishing, credential theft, device activity, and SaaS access can form connected parts of an attack, with supported product signals supplying evidence about those stages. That narrative helps investigators avoid treating every product alert as an independent event.
      >
      > The contributing Defender products still determine what is observed. Endpoint onboarding, identity sensors, configuration, and supported application coverage remain necessary; correlation does not mean every organizational device or identity is protected. Coordinated investigation and response use the available evidence and authority, while discovery and access governance remain distinct tasks rather than automatic consequences of an XDR incident.
      > Source: [Sentinel and Defender XDR integration](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)

  - SIEM & hunting {#siem-hunting}
    > Message: Hunting depends on evidence coverage, not just the ability to write a query.
    > Fact: SIEM combines configured Microsoft and non-Microsoft telemetry.
    > Fact: Analytics and hunting investigate different threat hypotheses.
    > Fact: Security investigation is not interchangeable with legal eDiscovery.
    > SIEM and hunting bring heterogeneous observations into detection and investigation. Microsoft Sentinel provides a supported implementation of security analytics and hunting, which remain distinct from audit and eDiscovery requirements for evidence preservation and use. A threat hypothesis can only be evaluated against the events, time range, and detail that have actually been retained.
    >
    > Missing telemetry can make an apparently clean result inconclusive rather than exonerating the asset or user. Collection coverage and retention therefore shape which investigations are possible. Legal preservation and audit questions may need additional evidence handling beyond the SIEM workflow; storing security logs does not automatically satisfy every compliance or discovery obligation.
    > Source: [Sentinel data, analytics, hunting, and response](https://learn.microsoft.com/en-us/azure/sentinel/overview)

    - Microsoft Sentinel {#sentinel}
      > Message: Sentinel's value comes from configured evidence and an owned investigation workflow.
      > Fact: Microsoft Sentinel provides SIEM analytics, hunting, and response automation.
      > Fact: Coverage depends on configured data sources and connectors.
      > Fact: Ingestion, retention, detection quality, and handling need owners.
      > Microsoft Sentinel connects configured Microsoft and non-Microsoft telemetry with security analytics and investigation. Broader SIEM evidence, supported Defender XDR incident context, and reviewed response playbooks provide complementary capabilities rather than interchangeable evidence and execution functions. Bringing sources together is useful when the resulting detections and incidents answer an operational need rather than merely increase collected volume.
      >
      > Connector coverage and retention determine what an investigator can establish, while cost and ownership determine whether the capability remains sustainable. Response automation adds another authority boundary rather than guaranteeing that every detection is contained. Day-to-day incident handling and detection-quality review are operating responsibilities alongside the technical collection and analytics configuration.
      > Source: [Sentinel and Defender XDR](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)

  - Response automation {#response-automation}
    > Message: Automated response needs bounded authority and evidence of the intended outcome.
    > Fact: Repeatable steps can be implemented with rules and playbooks.
    > Fact: Approvals should reflect possible business impact.
    > Fact: Workflow completion does not prove successful containment.
    > Response automation turns repeatable investigation and containment steps into executable workflows. Supported Sentinel triggers and Logic Apps playbooks can implement these steps, with narrowly scoped identities and consequential-action approvals limiting their authority and business impact. A mistaken detection can otherwise produce a wider and faster disruption than a manual response.
    >
    > The useful result is the intended security state, not just a successful workflow status. Partial failure can leave some actions completed and others missing, while an uncertain action outcome can make a blind retry unsafe. Execution evidence and explicit verification allow the responder to distinguish successful containment, incomplete response, and an unintended effect that needs recovery.
    > Source: [Sentinel playbooks and automation rules](https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks)

    - Azure Logic Apps {#logic-apps}
      > Message: A playbook's real authority lies in its connectors, credentials, and actions.
      > Fact: Azure Logic Apps supplies workflow and connector mechanisms.
      > Fact: Supported Sentinel playbooks use those mechanisms for response.
      > Fact: Permissions, secrets, approvals, and failure handling form the boundary.
      > Azure Logic Apps implements workflows that can support security response and other integrations. Sentinel playbooks are a supported example, but compatibility and authorization remain specific to each connector rather than being universal across every connected system. Each connection contributes the authority and data access with which its configured actions execute.
      >
      > A workflow trigger, successful run, and verified security outcome are different forms of evidence. Credential ownership and failure handling matter when a connector loses access or only part of a response completes. The workflow owner remains responsible for confirming the intended effect and arranging recovery from unintended actions rather than treating orchestration status as conclusive proof.
      > Source: [Sentinel automation playbooks](https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks)

  - Exposure prioritization {#exposure-prioritization}
    > Message: The most important exposure is the one that enables consequential harm.
    > Fact: Asset importance and attack paths add context to severity.
    > Fact: Cloud posture and vulnerability evidence contribute different information.
    > Fact: Accepted risk is not the same as verified remediation.
    > Exposure prioritization relates technical findings to business assets and plausible ways an attacker could affect them. A severe weakness on an isolated low-impact asset and a reachable weakness on a critical service can have very different business consequences and remediation urgency. The urgency of a finding therefore cannot be determined from its severity label or a posture score alone.
    >
    > Supported exposure-management context can connect cloud posture and vulnerability evidence, but accountable owners still need feasible improvement work. Resolving a combination of exposures may remove an important path rather than merely increase a score. Closure records must distinguish verified risk reduction from a documented decision to accept the remaining risk.
    > Source: [Security Exposure Management and attack-path context](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)

    - Microsoft Security Exposure Management {#exposure-management}
      > Message: Shared exposure context supports prioritization, not automatic remediation.
      > Fact: Microsoft Security Exposure Management unifies supported exposure information.
      > Fact: Attack-path context informs improvement priorities.
      > Fact: Data-source coverage and individual capabilities vary.
      > Microsoft Security Exposure Management provides supported context about exposures and potential attack paths. That context informs prioritization and owned improvement work, but does not guarantee that every asset, exposure, or relevant relationship is represented in the available data. Missing sources can leave important relationships outside the visible exposure picture.
      >
      > The business value comes when relevant findings reach an accountable owner and the resulting change is checked. An improvement backlog therefore needs evidence of risk reduction and a distinct record for accepted risk. Neither a unified view nor an automatically closed task establishes that the affected service has actually become safer; scope and outcome remain separate questions.
      > Source: [Microsoft Security Exposure Management](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)

  - AI-assisted analysis {#ai-assisted-analysis}
    > Message: AI can organize evidence; its answer is not itself an observation.
    > Fact: Assistance can summarize, investigate, and explain available findings.
    > Fact: Grounding gaps and unsupported conclusions need analyst checks.
    > Fact: Decision authority remains with accountable people.
    > AI-assisted analysis can reduce the effort required to organize a large body of security evidence. An answer differs from an observation: a fluent summary can omit a relevant event or state an inference more strongly than the underlying records justify. Investigation remains grounded in accessible evidence.
    >
    > Microsoft Security Copilot is an existing example of supported assistance, not a universal source of missing telemetry. Audit and hunting workflows supply different parts of the evidence context. Analysts remain responsible for checking sources, gaps, and conclusions, and for separating a useful explanation from the authority to perform a consequential response.
    > Source: [Security Copilot capabilities and supported experiences](https://learn.microsoft.com/en-us/copilot/security/microsoft-security-copilot)

    - Microsoft Security Copilot {#security-copilot}
      > Message: Security Copilot assistance must be judged against its evidence and permissions.
      > Fact: Assistance applies to supported security workflows and experiences.
      > Fact: Grounding and accessible context affect answer quality.
      > Fact: Consequential actions need their own authority and approval.
      > Microsoft Security Copilot can assist selected investigation and explanation tasks in supported products and integrations. Useful assistance depends on grounding, permissions, and task context rather than treating a generated answer as an independent or complete view of the incident. An analyst needs to distinguish what the underlying records show from what the generated answer infers or leaves unresolved.
      >
      > Supported Sentinel workflows do not imply universal product integration or complete access to security evidence across the environment. Quality checks therefore remain part of the task rather than a one-time platform decision. When assistance moves from summarizing evidence toward changing access or containment state, tool-use approvals and accountable decision ownership define a separate execution boundary.
      > Source: [Security Copilot with Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-sentinel-defender-portal)

  - Agentic security {#agentic-security}
    > Message: Security agents delegate bounded work, not unlimited authority or accountability.
    > Fact: Task scope, permissions, ownership, and verification define the delegation.
    > Fact: Evidence gathering and consequential execution are separate boundaries.
    > Fact: More findings do not automatically mean less risk.
    > Agentic security coordinates selected discovery, investigation, or remediation tasks with supervision. Tools for changing access, isolating devices, or modifying controls can cause business harm even when their use is intended to improve security. Human checkpoints and appropriate authorization separate useful evidence gathering from consequential execution rather than assuming one delegation covers every action.
    >
    > Speed also changes the workload balance: an agent can enlarge the finding backlog faster than teams can remediate it. Exposure prioritization and accountable owners keep work connected to important risks. Supported platform context, including Microsoft Perception, does not remove the need to verify the result or establish authority for an individual agent's proposed operation.
    > Source: [Plan the operating model for agentic security](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)

    - Microsoft Perception {#perception}
      > Message: Platform availability and individual security-agent readiness are separate questions.
      > Fact: Microsoft Perception was formerly Project Perception.
      > Fact: Platform general availability and individual-agent preview status are distinct.
      > Fact: Supported workflows retain human oversight and accountable ownership.
      > Microsoft Perception provides the platform context for supported agentic security workflows. Exposure discovery, detection and investigation, and prioritized remediation are different responsibilities with distinct evidence needs, action boundaries, and accountable operating owners. A platform can coordinate those workflows without making every agent equally mature, suitable for a particular task, or authorized to change the environment.
      >
      > Previously documented platform general availability can coexist with individual agents remaining preview; historical availability does not guarantee current status for a particular agent. Permissions and supervision must be evaluated for the particular workflow. Measurable value comes from a verified discovery, investigation, or remediation outcome with an accountable owner, not simply from enabling an agent.
      > Source: [Perception availability and operating model](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)

    - Red: discover exposure {#red-team}
      > Message: Exposure discovery requires explicit authorization and validated findings.
      > Fact: Authorized scope bounds assets, methods, and reporting.
      > Fact: Discovery evidence does not authorize expanded testing.
      > Fact: Platform availability does not establish every discovery agent's availability.
      > Exposure discovery identifies possible weaknesses within a defined authorization boundary. Supported agent-assisted discovery informs exposure prioritization, but a finding does not authorize more intrusive activity or expansion beyond the approved assets and methods. Assets, allowed methods, and reporting responsibilities determine the legitimate scope of the work.
      >
      > A discovered exposure still needs validation and an accountable remediation path before it becomes reliable improvement work. Microsoft Perception platform positioning does not establish the maturity, permissions, or availability of every proposed discovery capability. The operating model retains human approval and ownership, and discovery results do not by themselves prove either an active compromise or completed risk reduction.
      > Source: [Agentic security roles and operating boundaries](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)

    - Blue: detect & investigate {#blue-team}
      > Message: Investigation separates observed evidence, agent inference, and authorized response.
      > Fact: Triage, detection development, and threat intelligence support investigation.
      > Fact: Coverage gaps can leave false negatives.
      > Fact: An agent conclusion is not automatically a verified incident.
      > Detection and investigation assemble evidence about suspicious activity while identifying what might still be missing. Supported Microsoft Perception assistance complements SIEM hunting and attack correlation, bringing available evidence into an investigation without eliminating the underlying visibility gaps. An analyst needs to understand both the observations behind a conclusion and the limits of the available telemetry.
      >
      > An absence of supporting records can reflect a coverage gap rather than an absence of malicious activity. Escalation and confirmation steps therefore remain important before consequential response. Agent assistance can accelerate triage and explanation, but investigation, incident verification, and the authority to contain are separate decisions; a confident generated conclusion does not collapse those boundaries.
      > Source: [Human oversight in agentic security operations](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)

    - Green: prioritize & remediate {#green-team}
      > Message: Remediation is complete when risk reduction is verified or residual risk is accepted.
      > Fact: Prioritized findings need accountable owners.
      > Fact: A closed task does not prove a successful fix.
      > Fact: Accepted risk needs a distinct documented decision.
      > Prioritized remediation converts exposure information into owned changes rather than simply distributing findings. Supported Microsoft Perception coordination can connect exposure prioritization to owned remediation work, but verification remains the condition for treating task closure as meaningful risk reduction. A ticket can be closed while the original weakness remains, especially when execution status substitutes for checking the affected control.
      >
      > An accountable owner needs a clear criterion for whether the change addressed the issue. When remediation is not undertaken, explicit acceptance records a different decision rather than manufacturing evidence of a fix. Agent coordination can help route work, but the verified security outcome and responsibility for residual business risk remain separate from task orchestration.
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
