<!-- English source SHA256: d2b2f7ea1f8adcee4f432e54c41f0e06d50616e4929404d9b2fafb87873f9d15 -->
# セキュリティとレジリエンシー {#security-resiliency}
> Source: [ゼロ トラストの原則とセキュリティの柱](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview)
> Source: [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/)
> Talk: ビジネス上の成果、最も現実的なリスクシナリオ、対策を正当化するために必要な証拠について合意する。
> Talk: 優先する分岐を一つ選び、能力の不足を Microsoft ソリューションと測定可能な次のステップに結び付ける。
> お客様のリスクと望む成果から始め、必要な能力と Microsoft ソリューションを検討する。相互リンクは具体的な関係を示し、自動的な統合やライセンス上の利用権を意味しない。
> 製品の位置付けは 2026-12-16 時点の Microsoft 公開ドキュメントで確認済み。プレビューの範囲、リージョンでの提供状況、ライセンスは案件ごとに引き続き確認が必要。

- ID とアクセス {#identity-access}
  > 適切な人、ワークロード、エージェントに、必要な期間だけ適切なアクセスを付与する。
  > Talk: 自動化や外部ユーザーも含め、重要データへのアクセスや本番環境の変更が可能な ID から始める。
  > Talk: 侵害された場合に最大の被害をもたらす ID や権限はどれか。
  > Source: [Microsoft Entra 製品ファミリ](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
  - 強力な認証 {#strong-authentication}
    > Source: [認証方法とその強度](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-methods)
    > Talk: 基本的な MFA の適用とフィッシング耐性を区別し、機密性の高いアカウントと復旧経路を優先する。
    > Talk: パスワード、従来のサインイン方法、弱い登録プロセスが、今も侵入経路となっているのはどこか。
    > フィッシング耐性のある認証でアカウント乗っ取りを抑え、パスワードへの依存を減らす。すべての MFA 方法にフィッシング耐性があるわけではない。
    - Microsoft Entra ID {#entra-id}
      > Talk: 機能を個別に紹介するのではなく、サインインの流れでシングル サインオン、認証強度、アクセスポリシーを結び付ける。
      > Talk: 一元管理された ID 制御の対象外に残っているアプリケーションやユーザー層はどれか。
      > ユーザーとアプリケーション向けのクラウド ID・アクセス管理。シングル サインオン、MFA、パスキー、Conditional Access に対応する。利用可能な機能はプランと構成による。
      > Source: [Microsoft Entra の概要](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
  - コンテキストに応じたアクセス {#conditional-access}
    > Source: [Conditional Access によるシグナルと判断の組み合わせ](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)
    > Talk: 管理対象外のデバイス、リスクのあるサインイン、機密性の高いアプリケーションで、アクセスをどう変えるべきか確認する。
    > Talk: ポリシー変更のテスト、例外処理、緊急アクセスの維持をどう行うか。
    > ユーザー、デバイス、アプリケーション、場所、リスクなどのシグナルに基づきアクセスポリシーを適用する。Conditional Access は Entra ID の機能であり、独立した ID プロバイダーではない。
    - Microsoft Entra ID Protection {#id-protection}
      > Talk: リスク検出を、調査や対応するリスクベースのアクセスポリシーなど、責任者のいる対応に結び付ける。
      > Talk: リスクのある ID を誰が確認し、アクセス制限の前にどの証拠が必要か。
      > リスクのあるユーザーとサインインを検出し、リスクベースのポリシーで修復を支援する。Conditional Access とエンドポイントのシグナルを補完する。
      > Source: [Entra ID Protection](https://learn.microsoft.com/en-us/entra/id-protection/overview-identity-protection)
  - 最小特権 {#least-privilege}
    > Source: [ゼロ トラスト モデルにおける最小特権](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview)
    > Talk: 認証できることと、認証後に利用できる権限を区別する。
    > Talk: 正当な業務を妨げず、今日削除できる常設権限はどれか。
    > 不要な常設アクセスを取り除く。ID が何にサインインできるかと、サインイン後に何ができるかの両方を確認する。
    - 特権アクセス {#privileged-access}
      > Source: [Privileged Identity Management とジャストインタイム アクセス](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure)
      > Talk: 恒久的な管理者アクセスを、期間限定の有効化、承認、監査証跡と比較する。
      > Talk: 本当に昇格権限が必要な運用作業はどれで、必要な期間はどの程度か。
      > 管理アクセスを恒久的に割り当てるのではなく、期間を限定し、必要に応じて承認を求め、監査可能にする。
      - Microsoft Entra PIM {#pim}
        > Talk: 理由と適切な有効化期間を指定し、対応するロールの有効化を実演する。
        > Talk: 常時有効ではなく有効化の資格を持つ状態にすべきロールはどれで、例外を誰が確認するか。
        > Microsoft Entra Privileged Identity Management は、対応する Entra および Azure ロールに対し、ジャストインタイムの特権ロール有効化とアクセスレビューを提供する。
        > Source: [Privileged Identity Management](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure)
    - ID ライフサイクル {#identity-lifecycle}
      > Source: [ID ガバナンスとアクセスのライフサイクル](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)
      > Talk: 入社、異動、退職の一例を、従業員、ゲスト、アプリケーションアクセスにわたって追う。
      > Talk: 責任が不明確なため、役割変更や退職後もアクセスが残るのはどこか。
      > ゲストやパートナーも含め、入社・異動・退職時のアクセスを現在の職責に合わせる。
      - Microsoft Entra ID Governance {#id-governance}
        > Talk: アクセスパッケージ、レビュー、ライフサイクル ワークフローを、説明責任を持つ業務責任者に結び付ける。
        > Talk: 繰り返し行うアクセス判断のうち、まだ手作業なのは何で、不要なアクセスをどう削除するか。
        > エンタイトルメント管理、アクセスレビュー、ライフサイクル ワークフローでアクセスを管理する。ガバナンスはアクセスを維持すべき人の判断を助けるが、データの権限を置き換えるものではない。
        > Source: [Entra ID Governance](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)
  - ワークロード ID {#workload-identities}
    > Source: [ワークロード ID とアプリケーション認証](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)
    > Talk: 自動化の ID を人のユーザーとは別に棚卸しし、不要な長期シークレットを見直す。
    > Talk: マネージド ID やフェデレーションへ移行できるアプリケーションはどれで、どの権限が残るか。
    > ユーザーアカウントを共有せずにアプリケーションと自動化を保護する。対応する場合は、長期資格情報よりマネージド ID やワークロード ID フェデレーションを優先する。
    - Microsoft Entra Workload ID {#workload-id}
      > Talk: アプリケーションの ID、資格情報モデル、付与権限を、それぞれ独立した判断として確認する。
      > Talk: 各サービス ID の責任者は誰で、現在のアクセスが必要な理由を説明できるか。
      > アプリケーション、サービス、コンテナー向けの ID 機能。ワークロードの権限、資格情報、対応するリスクポリシーを、従業員アクセスとは別に確認する。
      > Source: [ワークロード ID](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)
  - 顧客とパートナー {#external-identities}
    > Source: [External ID のシナリオと ID の境界](https://learn.microsoft.com/en-us/entra/external-id/external-identities-overview)
    > Talk: パートナーとの従業員コラボレーションと、顧客向けアプリケーションへの登録・サインインを区別する。
    > Talk: 解決する外部ユーザーの利用フローはどれで、アクセス削除とサポートの責任者は誰か。
    > 企業間コラボレーションと顧客向けアプリケーションの ID を区別する。テナントモデルとユーザーの利用フローは異なる。
    - Microsoft Entra External ID {#external-id}
      > Talk: 機能を選ぶ前に、想定するテナントモデルと外部ユーザーの体験から始める。
      > Talk: この利用者層にはどの認証、ブランド設定、ライフサイクル、ライセンス要件が適用されるか。
      > パートナーとのコラボレーションや顧客 ID のシナリオなど、外部ユーザーのアクセスを保護する。用途に合ったテナントとライセンスモデルを確認する。
      > Source: [外部 ID](https://learn.microsoft.com/en-us/entra/external-id/external-identities-overview)
  - 安全なユーザー接続 {#secure-connectivity}
    > Source: [Global Secure Access のアーキテクチャとトラフィック取得](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)
    > Talk: 特定アプリケーションへのアクセス付与と、ネットワーク全体への広いアクセス付与を比較する。
    > Talk: インターネットやプライベート アプリケーションへの利用フローで、今もネットワーク上の場所を主な信頼シグナルとしているものはどれか。
    > 社内ネットワークにいるだけでユーザーを信頼せず、インターネットおよびプライベート アプリケーションへ ID を考慮したアクセスを適用する。
    - Microsoft Entra Internet Access {#entra-internet-access}
      > Talk: ID を考慮した Web 制御を、シャドー AI アプリの検出と、対応するプロンプトやエージェント トラフィックの検査に結び付ける。
      > Talk: 実際に転送されるトラフィック、有効な検査機能、プライバシーとライセンスの制約は何か。
      > Global Secure Access の ID 中心のセキュア Web・AI ゲートウェイ機能。シャドー AI 検出はアプリ利用を特定し、Generative AI Insights は対応するプロンプトとリモート MCP の可視性を追加する。検査とエージェントの対応範囲は、取得したトラフィック、構成、対応プラットフォーム、機能の提供状況による。エンドポイント検出製品ではない。
      > Source: [Microsoft Entra 製品ファミリ](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
      > Source: [Global Secure Access のシャドー AI 検出](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
      > Source: [Generative AI Insights（プレビュー）](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)
    - Microsoft Entra Private Access {#private-access}
      > Talk: プライベート アプリケーションを一つ選び、アクセス経路、ユーザーポリシー、展開の前提条件を検討する。
      > Talk: アプリケーション単位に限定できる VPN の用途と、別途検証が必要な用途はどれか。
      > プライベート アプリケーションとリソースへのゼロ トラスト ネットワーク アクセス。すべての VPN シナリオをそのまま置き換えられると考えず、アプリケーションへの到達性とクライアント要件を評価する。
      > Source: [Microsoft Entra 製品ファミリ](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)

- データ保護 {#data-protection}
  > 重要なデータを検出し、露出状況を把握し、ライフサイクル全体で保護する。これらの制御は AI の有効化前後の両方で重要。
  > Talk: 機密文書を、作成と検出から共有、AI 利用、保持、削除まで追う。
  > Talk: 露出させてはいけない情報は何で、現在それを誰が発見できるか。
  > Source: [Microsoft Purview の概要](https://learn.microsoft.com/en-us/purview/purview)
  - 検出と分類 {#classification}
    > Source: [情報保護と分類](https://learn.microsoft.com/en-us/purview/information-protection)
    > Talk: 業務への影響と取り扱いルールに結び付く、少数で意味のある分類体系に合意する。
    > Talk: データ所有者は最も機密性の高い情報を特定し、現在の分類方法を説明できるか。
    > 機密情報を特定し、一貫した分類体系を適用する。ラベルは機密性を表すが、ラベルを付けるだけですべての保護制御が自動設定されるわけではない。
    - 秘密度ラベル {#sensitivity-labels}
      > Source: [秘密度ラベルの役割と適用先](https://learn.microsoft.com/en-us/purview/sensitivity-labels)
      > Talk: ラベルの意味と、それに関連する暗号化、共有などの設定を区別する。
      > Talk: ユーザーがラベルを選ぶべき場所と、既定値や対応する自動化が適切な場所はどこか。
      > 必要に応じて、ユーザー適用、既定、自動のラベルを利用する。ラベルの意味、公開範囲、暗号化、共有の動作を意図的に定義する。
      - Microsoft Purview Information Protection {#information-protection}
        > Talk: お客様が実際に使うアプリケーション間で、ラベル付き情報の共有フローを実演する。
        > Talk: 最初の展開に含める機密コンテンツ、ユーザー、対応する場所はどれか。
        > 対応するアプリケーションとサービス全体で、秘密度ラベルと関連機能を使い機密情報を検出、分類、保護する。
        > Source: [Purview Information Protection](https://learn.microsoft.com/en-us/purview/information-protection)
  - データ漏えいの防止 {#data-leakage}
    > Source: [DLP ポリシー、場所、適用](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
    > Talk: 機密コンテンツを未承認の宛先へコピーするなど、特定の漏えい経路を優先する。
    > Talk: ポリシーで教育、警告、理由の要求、操作のブロックを行うべきなのはいつか。
    > 機密コンテンツの不適切な取り扱いを検出し制限する。対応範囲はエンドポイント、Microsoft 365、ブラウザー、AI アプリケーションで異なる。
    - Microsoft Purview DLP {#dlp}
      > Talk: 通常業務を妨げ得る制御を強制する前に、可視化とポリシー調整から始める。
      > Talk: DLP アラートと例外を誰が処理し、過度な負担を避けながら漏えいの減少をどう測定するか。
      > Microsoft Purview Data Loss Prevention はコンテンツとコンテキストを使い、機密データの移動を検出し、設定された制御を適用する。広範な強制適用の前に検出とポリシー調整から始める。
      > Source: [Purview Data Loss Prevention](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
  - 過剰共有の削減 {#access}
    > Source: [SharePoint Advanced Management とコンテンツ アクセス ガバナンス](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
    > Talk: AI で情報が見つけやすくなると、既存の権限問題がより顕在化するのであり、重要性が下がるわけではないと説明する。
    > Talk: 広範なリンク、古いメンバーシップ、所有者のいないサイトで、想定する利用者以外に情報を露出させているものはどれか。
    > 既存の権限、広範な共有リンク、古いアクセスを確認する。AI はすでにアクセス可能な情報を見つけやすくするが、過剰な権限を安全にはしない。
    - SharePoint Advanced Management {#sam}
      > Talk: コンテンツの発見を減らすことと、実際にアクセスできる人を変えることを区別する。
      > Talk: Copilot の利用拡大前に、所有者による共有、アクセス、ライフサイクルのレビューが必要なサイトはどれか。
      > コンテンツの無秩序な増加を抑え、ライフサイクルを管理し、過剰共有を防ぐ SharePoint と OneDrive のガバナンス制御。コンテンツ検出の制限と実際のアクセス制限は異なる問題に対応する。
      > Source: [SharePoint Advanced Management](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
  - データのセキュリティ態勢 {#data-posture}
    > Source: [Data Security Posture Management とリスクの分析情報](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
    > Talk: 機密コンテンツ、露出、ユーザー行動、業務影響の組み合わせで優先順位を付ける。
    > Talk: 最初に対策すべきデータリスクは何で、クラウド、データ、ID の責任者はどう連携するか。
    > ユーザー、アプリケーション、AI にわたる機密データの露出を優先付けする。Purview 中心のデータリスクとクラウド インフラストラクチャの態勢を区別する。
    - Microsoft DSPM（プレビュー） {#dspm}
      > Talk: データリスクの調査で、Purview の体験における検出、優先付け、保護を結び付ける。
      > Talk: 必要な機能のうち、プレビューと従来の体験にそれぞれ含まれるものは何で、その成熟度を許容できるか。
      > Microsoft Data Security Posture Management は Purview の体験でデータリスクの検出、保護、調査を統合する。新しい統合体験はプレビューであり、従来の DSPM 体験と区別する。
      > Source: [Microsoft Purview のソリューション分野と DSPM の提供状況](https://learn.microsoft.com/en-us/purview/purview)
      > Source: [Data Security Posture Management](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
  - 内部リスク {#insider-risk}
    > Source: [内部リスクのシグナル、ポリシー、プライバシー](https://learn.microsoft.com/en-us/purview/insider-risk-management)
    > Talk: リスクシグナルを意図の証拠と見なさず、プライバシー保護を伴う相応の調査を検討する。
    > Talk: ケースを確認できるのは誰で、どの承認と証拠基準が適用されるか。
    > リスクの可能性がある行動を、相応の制御、プライバシー保護、適切な組織的監督の下で調査する。
    - Microsoft Purview Insider Risk Management {#insider-risk-management}
      > Talk: 適切な人の監督の下で、シグナル確認、コンテキストを踏まえた調査、エスカレーションを確認する。
      > Talk: ポリシーを正当化する漏えいや不正利用のシナリオはどれで、誤検知をどう扱うか。
      > シグナルを相関させ、潜在的なデータ漏えいなどの内部リスクの特定と調査を支援する。シグナルは確認が必要であり、意図を証明するものではない。
      > Source: [Microsoft Purview のソリューション分野](https://learn.microsoft.com/en-us/purview/purview)
  - 保持と整理 {#legacy-data}
    > Source: [Data Lifecycle Management と保持](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)
    > Talk: 義務のため情報を保持する必要性と、インシデント後に復旧する必要性を区別する。
    > Talk: 明確な所有者や保持理由がないのに、露出リスクを生む古い情報はどれか。
    > 保存、アーカイブ、削除する情報を決める。ストレージ費用と露出を生む古いデータも含める。コンプライアンスのための保持と、復旧のためのバックアップは目的が異なる。
    - Microsoft Purview Data Lifecycle Management {#data-lifecycle}
      > Talk: 合意した保持・削除の判断を、対応する Microsoft 365 コンテンツのポリシーに反映する。
      > Talk: 訴訟ホールド、記録要件、業務上の例外が整理計画に影響するのはどこか。
      > 対応する Microsoft 365 情報に保持・削除ポリシーを適用する。Records Management は、記録として宣言された情報に追加の制御を提供する。
      > Source: [Microsoft Purview のコンプライアンス ソリューション](https://learn.microsoft.com/en-us/purview/purview)
  - 暗号化とキー {#encryption}
    > Source: [Key Vault のシークレット、キー、証明書](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)
    > Talk: 暗号化されているかだけでなく、誰が復号できるかも検討する。
    > Talk: キーアクセス、ローテーション、復旧、資格情報侵害への対応の責任者は誰か。
    > 保存時と転送時の情報を保護し、暗号化キーの責任者を定義する。暗号化は認可の代わりではない。
    - Azure Key Vault {#key-vault}
      > Talk: アプリケーションのシークレットやキーの使用を、アクセス制御、ローテーション、復旧まで追う。
      > Talk: シークレットそのものを不要にできるか。キーや資格情報の変更からどう復旧するか。
      > アプリケーションのシークレット、キー、証明書を管理する。アクセス、ローテーション、削除保護、復旧を計画する。安全に取得したシークレットでも、その後の利用が安全とは限らない。
      > Source: [エンドツーエンドの Azure セキュリティ](https://learn.microsoft.com/en-us/azure/security/fundamentals/end-to-end)

- 脅威対策 {#threat-protection}
  > デバイス、メール、ID、SaaS、運用環境全体で攻撃を防止・検出する。対応範囲はオンボーディングと対応するシグナルによる。
  > Talk: メール、デバイス、ID、アプリケーションにまたがる攻撃を追い、既存の制御間の不足を特定する。
  > Talk: 攻撃の侵入口はどこで、現在どこで可視性が失われるか。
  > Source: [Microsoft Sentinel と Defender XDR](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)
  - エンドポイント {#endpoints}
    > Source: [エンドポイントの保護と対応機能](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint)
    > Source: [Conditional Access での Intune コンプライアンス シグナル](https://learn.microsoft.com/en-us/intune/intune-service/protect/conditional-access)
    > Talk: デバイスの構成・管理と、侵害の検出・対応を区別する。
    > Talk: 管理されていない、監視されていない、または封じ込めが難しいユーザーデバイスやサーバーはどれか。
    > ユーザーデバイスとサーバーを保護し、不審な活動を検出して調査と封じ込めを支援する。
    - Microsoft Defender for Endpoint {#mde}
      > Talk: 不審なデバイスのアラートから、調査、封じ込め、検証された対応まで確認する。
      > Talk: オンボード済みのデバイスグループはどれで、業務上重要なマシンの隔離を誰が許可されているか。
      > エンドポイントの予防、検出、調査、対応。統合が構成されていれば、デバイスシグナルはクラウドアプリ検出やアクセス判断も支援できる。
      > Source: [Defender XDR の製品統合](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
    - Microsoft Intune {#intune}
      > Talk: デバイス構成、アプリケーション保護、コンプライアンスを実際のユーザーアクセスのシナリオに結び付ける。
      > Talk: 企業所有、個人所有、共有のデバイスに適切な管理方法は何か。
      > デバイス構成、アプリケーション保護、コンプライアンスを管理する。デバイス管理とエンドポイント脅威検出は補完的な能力であり、互換の製品ではない。
      > Source: [Microsoft Intune の概要](https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/what-is-intune)
  - メールとコラボレーション {#email-collaboration}
    > Source: [Defender for Office 365 の保護と調査](https://learn.microsoft.com/en-us/defender-office-365/mdo-about)
    > Talk: メッセージ到着からユーザー報告、アナリスト対応までフィッシングのシナリオを検討する。
    > Talk: コラボレーションのリンク、添付ファイル、外部共有が、チームの現在の想定をすり抜けるのはどこか。
    > フィッシング、悪意のあるリンクや添付ファイル、コラボレーションの脅威を減らす。技術的制御を報告とユーザー教育に組み合わせる。
    - Microsoft Defender for Office 365 {#defender-office}
      > Talk: お客様のコラボレーション ワークロードに対応する保護・調査フローを実演する。
      > Talk: 適切なプランを決める予防、調査、トレーニング要件は何か。
      > 対応する Microsoft 365 コラボレーション ワークロードを保護し、関連する攻撃を調査する。高度な調査とトレーニング機能は選択したプランによる。
      > Source: [Defender XDR の製品統合](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
  - ID への攻撃 {#identity-attacks}
    > Source: [Defender for Identity のシグナルと検出](https://learn.microsoft.com/en-us/defender-for-identity/what-is)
    > Talk: リスクのあるサインインの防止と、すでに侵害された ID の悪用の検出を区別する。
    > Talk: ハイブリッド ID 環境を移動する攻撃者に気付けるか。
    > ハイブリッド環境も含め、資格情報の窃取と不審な ID 行動を検出する。予防ポリシーと脅威検出を区別する。
    - Microsoft Defender for Identity {#defender-identity}
      > Talk: 意味のある調査に必要な、対応する ID インフラストラクチャのシグナルを特定する。
      > Talk: これらの検出は Entra のサインインリスクとチームの既存の対応プロセスをどう補完するか。
      > 対応する ID インフラストラクチャのシグナルで ID の脅威を検出・調査する。Entra ID Protection を補完するもので、同じサービスの別名ではない。
      > Source: [Defender XDR の製品統合](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
  - SaaS と OAuth アプリ {#saas-security}
    > Source: [Cloud Apps の検出、アプリリスク、SaaS 保護](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)
    > Talk: ユーザーがアクセスする SaaS サービスと、組織データへのアクセスを付与されたアプリケーションの両方を確認する。
    > Talk: アプリへの同意を誰が承認でき、未使用または過剰な権限のうち何を見直すべきか。
    > クラウドアプリの利用を検出し、SaaS の態勢を評価し、OAuth 権限でデータにアクセスするアプリケーションを確認する。
    - Microsoft Defender for Cloud Apps {#mdca}
      > Talk: クラウド インフラストラクチャの態勢ではなく、SaaS 利用、アプリ ガバナンス、関連する脅威として説明する。
      > Talk: 初期調査で対象とするアプリケーション、権限、ユーザー活動はどれか。
      > クラウドアプリ検出、SaaS セキュリティ態勢、アプリ ガバナンス、脅威対策。Defender for Cloud と異なり、主に SaaS 利用とクラウドアプリケーションに焦点を当てる。
      > Source: [Defender for Cloud Apps の概要](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)
  - 脆弱性管理 {#vulnerability-management}
    > Source: [脆弱性評価と修復ワークフロー](https://learn.microsoft.com/en-us/defender-vulnerability-management/defender-vulnerability-management)
    > Talk: スキャンで終わらず、検出結果を優先付け、割り当て、修復、検証まで追う。
    > Talk: 責任者、業務影響、修復経路が不明確なため未解決の脆弱性はどれか。
    > 既知の弱点を見つけ、露出と業務影響で優先付けし、修復を割り当てて完了を検証する。コードの問題発見は関連するが別のフロー。
    - Microsoft Defender Vulnerability Management {#defender-vulnerability-management}
      > Talk: 資産と露出のコンテキストを使い、ソフトウェアと構成の検出結果を優先順位付きのバックログにする。
      > Talk: 対象資産はどれで、セキュリティと運用は修復によるリスク低減をどう検証するか。
      > 対応する資産全体のソフトウェアと構成の弱点を検出し、修復を優先付けする。利用可能な機能は提供形態と展開済みの対応範囲による。
      > Source: [Defender Vulnerability Management](https://learn.microsoft.com/en-us/defender-vulnerability-management/defender-vulnerability-management)
    - Azure Update Manager {#update-manager}
      > Talk: OS のパッチ適用を、すべての脆弱性への答えではなく、修復手段の一つとして位置付ける。
      > Talk: 評価、保守時間帯、更新後の検証の調整が必要な対応サーバーはどれか。
      > 対応する Azure および Arc 対応サーバーの更新を評価・管理する。パッチ適用は修復手段の一つであり、すべての露出が OS 更新で解消されるわけではない。
      > Source: [Azure Update Manager](https://learn.microsoft.com/en-us/azure/update-manager/overview)
  - インターネットに公開された露出 {#external-exposure}
    > Source: [外部攻撃面の検出とインベントリ](https://learn.microsoft.com/en-us/azure/external-attack-surface-management/overview)
    > Talk: 組織が所有していると考える資産と、外部の観察者が発見できる資産を比較する。
    > Talk: 明確な所有者、最新のセキュリティレビュー、廃止判断がない公開システムはどれか。
    > 外部から発見可能な資産を特定し、管理されていない露出、所有責任の不足、潜在的な攻撃経路を調査する。
    - Microsoft Defender EASM {#easm}
      > Talk: ペネトレーション テストの代替と示唆せず、外部検出を所有責任と露出のレビュー開始に利用する。
      > Talk: 新たに発見した資産をどう検証・割り当てし、通常のセキュリティプロセスへ組み込むか。
      > Microsoft Defender External Attack Surface Management はインターネット公開資産を検出し、外部攻撃面の理解を支援する。アプリケーションのペネトレーション テストを置き換えるものではない。
      > Source: [Defender EASM の概要](https://learn.microsoft.com/en-us/azure/external-attack-surface-management/overview)
  - OT と IoT {#ot-iot}
    > Source: [Defender for IoT の機能と展開方法](https://learn.microsoft.com/en-us/azure/defender-for-iot/)
    > Talk: セキュリティ対策を提案する前に、運用の可用性、安全性、変更の制約から始める。
    > Talk: 生産中断のリスクを避けつつ十分な可視性を得られていない接続環境はどれか。
    > 関連する場合は、運用技術と接続デバイスの環境も含める。可用性、安全性、変更可能な時間帯が、セキュリティ制御の適用方法を制約することが多い。
    - Microsoft Defender for IoT {#defender-iot}
      > Talk: 環境の対応プロトコルと運用制約に照らして展開方法を検証する。
      > Talk: 検出結果を誰が調査し、物理的な運用に影響し得る操作を誰が承認するか。
      > 対応する OT と IoT 環境を検出・監視し、セキュリティリスクと脅威を確認する。適切な展開モデルと対応プロトコルを検証する。
      > Source: [Defender for IoT](https://learn.microsoft.com/en-us/azure/defender-for-iot/)

- クラウドとアプリのセキュリティ {#cloud-app-security}
  > クラウド構成、ワークロード、ネットワーク、API、ソフトウェア サプライチェーンを保護する。お客様が利用する Azure、ハイブリッド、マルチクラウドを対象にする。
  > Talk: コードからクラウドまでの一つのリスクの流れを保ちつつ、構成態勢、開発セキュリティ、実行時保護を区別する。
  > Talk: コードや構成の弱点から、露出する業務サービスまで追跡できるか。
  > Source: [Defender for Cloud の概要](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
  - クラウドのセキュリティ態勢（CSPM） {#cloud-posture}
    > Source: [基本 CSPM、Defender CSPM、ワークロード保護](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    > Talk: 区別のない検出一覧より、構成、ID、露出、機密データの悪用可能な組み合わせを優先する。
    > Talk: 重要サービスに影響するクラウドリスクはどれで、誰が受容または修復できるか。
    > リスクのある構成、攻撃経路、機密クラウドデータの露出を特定する。すべての推奨事項を同等に扱わず、弱点の組み合わせで優先付けする。
    - Microsoft Defender for Cloud {#mdc}
      > Talk: 同じプラットフォームに属する、含まれる基本 CSPM と有料の Defender CSPM プランを区別する。
      > Talk: すべて有効と想定せず、態勢、DevSecOps、ワークロード保護の要件を明確なオンボーディングとプランの判断に対応付ける。
      > 態勢、開発セキュリティ、ワークロード保護を組み合わせるクラウドネイティブ アプリケーション保護プラットフォーム。各プランは異なるリソースや機能を対象とし、製品を有効にしてもすべてのプランは有効にならない。
      > Source: [Defender for Cloud の機能とプラン](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
  - ワークロード保護 {#workload-protection}
    > Source: [リソース別の Defender for Cloud 保護プラン](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    > Talk: 不適切な構成の防止と、稼働中のワークロードに対する脅威の検出を区別する。
    > Talk: 保護が必要なワークロード種別は何で、対応範囲の不足と対応責任をどう追跡するか。
    > 構成だけでなく稼働中のサービスも保護する。リソース種別と展開モデルに応じて保護を選ぶ。
    - Microsoft Defender for Servers {#defender-servers}
      > Talk: 対象範囲を選ぶ前に、サーバー群、対応環境、プラン固有の保護を確認する。
      > Talk: サーバー保護を既存のエンドポイントのオンボーディングとインシデント対応にどう合わせるか。
      > 対応する Azure、ハイブリッド、マルチクラウドのマシン向けの Defender for Cloud サーバー保護。プラン固有の機能には Defender for Endpoint 統合が含まれる場合がある。
      > Source: [Defender for Cloud のワークロード プラン](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    - Microsoft Defender for Containers {#defender-containers}
      > Talk: コンテナーをイメージ評価からクラスター態勢、実行時検出まで追う。
      > Talk: 開発と本番の間の不足を避けるため、含めるべきレジストリ、クラスター、運用責任者は誰か。
      > 対応する環境で、態勢、脆弱性評価、実行時保護にまたがる Kubernetes とコンテナーのセキュリティ機能。
      > Source: [Defender for Cloud のワークロード プラン](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    - Microsoft Defender for Storage {#defender-storage}
      > Talk: ストレージの脅威シナリオから始め、脅威検出とオプションのマルウェア スキャン要件を区別する。
      > Talk: 検証が必要な対応ストレージ操作、データフロー、費用、取り扱い制約は何か。
      > 対応するストレージシナリオの脅威検出と、マルウェア スキャンなどのオプション機能。トランザクションの対応範囲、費用、データ処理要件を確認する。
      > Source: [Defender for Cloud のワークロード プラン](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    - Microsoft Defender for Databases {#defender-databases}
      > Talk: 一つの万能なスイッチと想定せず、エンジンと展開モデルに応じてデータベース保護を選ぶ。
      > Talk: 脅威監視や合意済みの対応責任者がない、業務上重要なデータベースはどれか。
      > 対応するデータベースエンジンと展開モデル向けの保護ファミリであり、一つの万能なデータベース保護スイッチではない。
      > Source: [Defender for Cloud のワークロード プラン](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
  - ネットワーク保護 {#network-protection}
    > Source: [Azure のネットワーク セキュリティ制御と責任](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
    > Talk: 受信、送信、横方向の移動を別々に追う。ID を考慮したユーザーアクセスは別の制御層。
    > Talk: 侵害されたワークロードが、適切な検査や制限なしに機密サービスやインターネットへ到達できるのはどこか。
    > 横方向の移動とインターネットへの露出を制御する。ID を考慮したユーザーアクセスとワークロードのネットワーク制御は、経路の異なる部分を保護する。
    - Azure Firewall {#azure-firewall}
      > Talk: 一元化されたトラフィックポリシーと、特定のワークロード フローに必要な検査から始める。
      > Talk: 制御が必要なトラフィック経路はどれで、ルールの責任、例外、ログをどう維持するか。
      > 一元化されたトラフィックポリシーと脅威対策のためのマネージド ネットワーク ファイアウォール。高度な検査機能は SKU によって異なる。
      > Source: [Azure のネットワーク セキュリティ](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
    - Azure Web Application Firewall {#waf}
      > Talk: Web リクエスト攻撃のシナリオで、HTTP 検査とアプリケーション認可、安全なコードを区別する。
      > Talk: 正当なユーザーを不要にブロックせずに、誰がルールを調整し誤検知を調査するか。
      > 対応する Application Gateway または Front Door の展開で、WAF により HTTP トラフィックの一般的な Web 攻撃を検査する。WAF は安全なアプリケーションコードの代わりではない。
      > Source: [Azure のネットワーク セキュリティ](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
    - Azure DDoS Protection {#ddos}
      > Talk: ネットワーク層のサービス拒否リスクを、対応する公開エンドポイントの可用性に結び付ける。
      > Talk: 利用中のプラットフォーム機能を超える保護が必要なエンドポイントと対応手順はどれか。
      > 対応する Azure パブリック IP シナリオ向けのネットワーク層 DDoS 緩和。範囲と商用の保護は WAF や Front Door のプラットフォーム保護と異なる。
      > Source: [Azure のネットワーク セキュリティ](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
    - Azure Private Link {#private-link}
      > Talk: プライベート接続を、DNS、パブリックアクセス、認可にも対処する設計の一部として扱う。
      > Talk: 想定したクライアントは引き続きサービスに到達できるか。意図しないアクセス経路は何が残るか。
      > プライベート エンドポイント経由で対応サービスにアクセスする。パブリックアクセス設定、DNS、認証、データ流出経路も確認する。
      > Source: [Azure のネットワーク セキュリティ](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
  - DevSecOps {#devsecops}
    > リポジトリとパイプラインのセキュリティとともに、コード、依存関係、シークレット、インフラストラクチャのチェックを配信フローに組み込む。Defender for Cloud は DevOps 態勢の可視性とコードからクラウドへのコンテキストを追加し、GitHub セキュリティツールは開発者向けの補完的機能を提供する。検出結果を責任者、修復、リリース判断と結び付ける。
    > Talk: 開発者向けのチェックを、リポジトリとパイプラインの態勢、クラウドのコンテキスト、責任ある修復に結び付ける。
    > Talk: リリースを止めるべき検出結果はどれで、開発者とセキュリティ担当は優先順位と例外にどう合意するか。
    > Source: [Defender for Cloud の DevOps セキュリティ](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-devops-introduction)
    - コードと依存関係のスキャン {#code-scanning}
      > Source: [Azure DevOps 向けの GitHub セキュリティ製品](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
      > Talk: 安全でないコードパターンと脆弱なサードパーティ コンポーネントを区別し、適切なチームへ修復を割り当てる。
      > Talk: スキャンは通常のプルリクエストに組み込まれているか。重大な問題が持ち込まれたらどうなるか。
      > 展開前に、安全でないコードパターンと脆弱な依存関係を見つける。対応範囲と誤検知を確認する。スキャンは安全なソフトウェアを保証しない。
      - GitHub Code Security {#github-code-security}
        > Talk: 対象プラットフォームで開発者向けの検出結果と、説明からレビュー済みの修正までの経路を示す。
        > Talk: 対象にすべきリポジトリはどれで、GitHub または Azure DevOps の提供形態と利用権を理解しているか。
        > 対応する GitHub と Azure DevOps の提供形態におけるコードと依存関係のセキュリティ機能。Azure DevOps の単独製品と GitHub リポジトリ向け製品は、それぞれのプラットフォームで購入・構成する。
        > Source: [Azure DevOps の Code Security と Secret Protection](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
        > Source: [GitHub Advanced Security 製品](https://docs.github.com/get-started/learning-about-github/about-github-advanced-security)
    - シークレット スキャン {#secret-scanning}
      > Source: [Azure DevOps の Secret Protection](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
      > Source: [ワークロード ID パターンによる資格情報の置き換え](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)
      > Talk: 露出した資格情報を、単なるファイル編集ではなくローテーションと調査の作業として扱う。
      > Talk: 対応するシークレット種別のコミットをどう防ぎ、防止が失敗したら誰が対応するか。
      > 露出した資格情報を検出し、対応するシークレット種別のコミットを阻止する。漏えいした資格情報はローテーションする。最新ファイルから削除するだけでは不十分。
      - GitHub Secret Protection {#github-secret-protection}
        > Talk: お客様のリポジトリ プラットフォームで、対応するシークレット検出とプッシュ保護を実演する。
        > Talk: アラート、バイパス、資格情報のローテーション、非対応のシークレット種別をチームはどう扱うか。
        > 対応する GitHub と Azure DevOps の提供形態でのシークレット スキャンとプッシュ保護。対応するシークレット種別とリポジトリの利用権を確認する。
        > Source: [Azure DevOps の Code Security と Secret Protection](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
    - AI によるコードの問題発見 {#ai-code-discovery}
      > Source: [AI コード セキュリティの範囲と露出管理フロー](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)
      > Talk: エージェント型のコード分析を補完的な問題発見として位置付け、結果には検証とエンジニアリングの責任者が必要とする。
      > Talk: 従来のスキャンで対応できていないコードリスクは何で、検証済みの結果をどうバックログに入れるか。
      > エージェント型分析で、従来のスキャナーの検出結果を超えるコードの弱点を調査する。検出結果を検証し、通常のエンジニアリング制御に修復を組み込む。
      - Codename MDASH（プレビュー） {#mdash}
        > Talk: プレビュー参加には既存の Defender ライセンスだけでなく、資格と承認が必要と明確にする。
        > Talk: アクセスが承認された場合、どのコード範囲、検証基準、修復責任者があれば有用な評価になるか。
        > Microsoft の複数モデルを使うエージェント型コードスキャナーが、ソースコードの脆弱性の発見と検証を支援する。プレビューアクセスは資格と承認で管理され、対象となる Defender ライセンスだけでは利用できない。
        > Source: [Codename MDASH ドキュメント（プレビュー）](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)
  - API 保護 {#api-protection}
    > Source: [Defender for Cloud の態勢とリソース保護](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    > Source: [API Management のゲートウェイ ポリシーと機能](https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts)
    > Talk: ゲートウェイによるアクセス・トラフィックポリシーの適用と、API 脅威の発見・検出を区別する。
    > Talk: 業務上重要な API の存在、利用者、不審な利用への対応責任者を把握しているか。
    > API のアクセス、インベントリ、実行時の動作を保護する。ゲートウェイの強制適用と脅威検出は補完的。
    - Microsoft Defender for APIs {#defender-apis}
      > Talk: 態勢と実行時検出を用途に対応付ける前に、対応する API とゲートウェイのシナリオを検証する。
      > Talk: API の検出結果をアプリケーションチームとセキュリティ インシデントのプロセスにどう届けるか。
      > Defender for Cloud を通じ、対応する API シナリオの態勢の問題を発見し脅威を検出する。対応ゲートウェイとオンボーディング要件を検証する。
      > Source: [Defender for Cloud のワークロード プラン](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

- AI セキュリティ {#ai}
  > データ、ID、判断、サービスの信頼性を保護しながら有用な AI を活用する。従業員の AI 利用の保護と、自社で構築する AI アプリケーションの保護を区別する。
  > Talk: 従業員の AI 利用の保護と、組織が構築する AI アプリケーション・エージェントの保護を区別する。
  > Talk: Copilot の導入、エージェントの構築、未承認の AI 利用の検出のどれを目指しているか。
  > Source: [AI 向けの Purview データ セキュリティとコンプライアンス](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)
  - シャドー AI {#shadow-ai}
    > Source: [ネットワークベースのシャドー AI 検出と範囲](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
    > Source: [AI 向けのデータ セキュリティ制御](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)
    > Talk: ブロックしたいという意図だけでなく、未承認の AI 利用の背景にある業務上の需要を検討する。
    > Talk: 活動を隠さず安全に働くために役立つ検出シグナルと承認済みの代替手段は何か。
    > 未承認の AI アプリケーションとエージェントを検出し、対応するトラフィックを検査し、承認済みの ID・ネットワーク境界を確立する。ネットワーク、エンドポイント、SaaS、エージェント インベントリのシグナルを組み合わせる。一つの制御ですべての AI 対話を発見・管理することはできない。
    - AI 利用の検出 {#discover-ai-use}
      > Talk: 死角を明確にしつつ、利用可能なネットワーク、エンドポイント、アプリ、データのシグナルを組み合わせる。
      > Talk: 現在のインベントリに現れずに使えるデバイス、ブラウザー、サービスはどれか。
      > クラウドアプリ検出、エンドポイントのシグナル、データリスクの分析情報を組み合わせる。Global Secure Access は取得したネットワーク トラフィックと Defender for Cloud Apps のカタログで AI アプリ利用を特定する。アプリケーションの棚卸しと、プロンプト内容の検査や個別エージェントの特定は異なる。
      > Source: [Global Secure Access のシャドー AI 検出](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
    - トラフィックとプロンプトの検査 {#ai-traffic-inspection}
      > Talk: 接続した AI サービスを知ることと、送信されたプロンプトやリモート MCP 操作を検査することを区別する。
      > Talk: 合法かつ確実に検査できるトラフィックはどれで、保持されたプロンプトやツールのペイロードに誰がアクセスできるか。
      > Microsoft Entra Internet Access で取得トラフィックを検査する。Generative AI Insights（プレビュー）は TLS とディープ パケット インスペクションで対応するプロンプトとリモート MCP ペイロードを検査する。ローカルのみの MCP 活動はこのネットワーク経路で見えない。対応する Copilot Studio 統合は、別途 TLS 検査を構成せず MCP トラフィックを取得できる。
      > Source: [Generative AI Insights と検査の制限](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)
    - シャドー エージェントの検出（プレビュー） {#shadow-agent-discovery}
      > Talk: カタログ項目に一致しない未知のエージェント型トラフィックも含め、観測した活動と承認済みインベントリを照合する。
      > Talk: 必要な対応範囲に向け、転送、TLS 検査、対応 Windows クライアントと Defender バージョン、または Copilot Studio 統合が整っているか。
      > Global Secure Access の AI エージェント検出（プレビュー）は、取得トラフィックから、シャドーや未分類を含む対応するローカルおよび Copilot Studio のエージェント活動を特定する。ローカルのエージェント種別検出には Windows とクライアントの前提条件があり、すべてのデバイスやホスティング基盤を横断する万能な検出ではない。
      > Source: [Global Secure Access の AI エージェント検出（プレビュー）](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery)
    - AI アクセスの管理 {#govern-ai-access}
      > Source: [Global Secure Access のセキュリティとトラフィック制御](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)
      > Source: [Power Platform のコネクタとデータポリシー](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)
      > Talk: ID、ネットワーク、コンテンツの制御を選ぶ前に、許可するサービスと許容するデータ利用に合意する。
      > Talk: ドメインのブロックリストだけに頼らず、例外と新しい AI サービスをどう審査するか。
      > 許可するサービスを決め、適切なユーザー ID、ネットワーク、データの制御を適用する。統合アプリには Entra のサインインと同意の制御、対応トラフィックには Global Secure Access を使う。ドメインのブロックだけでは完全な AI ガバナンスにならず、ユーザーのアクセスポリシーがすべての自律エージェントを自動的に管理するわけではない。
    - エージェントのインベントリとガバナンス {#agent-inventory-governance}
      > Talk: 検出した活動を、登録エージェント、説明責任を持つ所有者、承認済み権限、ライフサイクルの判断と比較する。
      > Talk: 管理対象外のエージェントのうち、ブロック、調査、廃止、または統制された ID でのオンボーディングが必要なのはどれか。
      > ネットワークとエンドポイントの検出を、所有者のいるエージェント インベントリと照合する。Microsoft Agent 365 はレジストリとガバナンスのフロー、Entra Agent ID はオンボード済みエージェントの ID と対応するアクセス保護を提供する。登録、検出、認可、トラフィック検査はそれぞれ異なる課題を解決する。
      > Source: [Microsoft Agent 365 の概要](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
      > Source: [Microsoft Entra Agent ID](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
      - Microsoft Agent 365 {#agent-365}
        > Talk: エージェント レジストリで、接続されたプラットフォーム全体の所有責任、可用性、権限、対応セキュリティシグナルを確認する。
        > Talk: 接続済みの Microsoft とサードパーティのエージェント ソースはどれで、ライセンスや統合の前提条件は何が残るか。
        > Microsoft 365 管理センターのレジストリを使うエージェント管理、ガバナンス、セキュリティ、可観測性。対応する検出とプラットフォーム統合で Microsoft とサードパーティのエージェント シナリオを支援する。対応範囲と制御は接続ソース、権限、ライセンス機能による。Azure Agent Grid ではない。
        > Source: [Microsoft Agent 365 の概要](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
        > Source: [エージェント レジストリ](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)
    - エージェント トラフィックの封じ込め {#agent-traffic-containment}
      > Talk: 未承認活動の発見から、承認済みエージェントが到達できる宛先、モデルサービス、ツールの強制制御へ進む。
      > Talk: エージェントは対応する管理基盤や登録済み Azure コンピューティングで動作しているか。その適用境界の外に残るトラフィックは何か。
      > エージェントのプロンプト外のネットワーク層で、宛先とツール トラフィックを制限する。Global Secure Access は対応するエージェント統合経路を、Azure Agent Grid は明示的に登録した対応 Azure ワークロードを保護する。どちらもすべてのシャドー エージェントを自動的に制御すると説明してはいけない。
      > Source: [Copilot Studio エージェント向けの Global Secure Access](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-secure-web-ai-gateway-agents)
      - Azure Agent Grid（限定プレビュー） {#agent-grid}
        > Talk: 対応範囲を提案する前に、限定プレビューへの参加承認、対応 ACI または AKS ホスティング、リージョン、明示的なワークロード登録を確認する。
        > Talk: SPIFFE と mTLS のワークロード ID を Entra Agent ID と区別する。文書化されたプレビューは両者を接続しない。
        > 対応する ACI サンドボックスと AKS 展開に登録されたワークロードのネットワーク セキュリティ。ID ベースのネットワーク、宛先、MCP ツール、検査のポリシーをワークロードの外で適用する。限定プレビューであり、このプレビューでは SPIFFE ワークロード ID は Entra Agent ID に接続されない。一般的な従業員のシャドー AI 検出サービスではない。
        > Source: [Azure Agent Grid の範囲、ID、プレビューの制限](https://learn.microsoft.com/en-us/azure/agent-grid/overview)
  - Copilot 向けのデータ準備 {#copilot-readiness}
    > Source: [SharePoint のコンテンツ ガバナンスとアクセス管理](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
    > Source: [AI データ セキュリティ向けの Purview 制御](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)
    > Talk: 権限、機密コンテンツ、所有責任、古い情報をモデル設定ではなく導入の前提条件として扱う。
    > Talk: 試験導入で既存情報が見つけやすくなる前に、確認すべきコンテンツは何か。
    > AI の広範な導入前に、過剰共有を減らし、機密コンテンツを分類し、古い情報を整理する。Copilot は基礎となる権限ガバナンスを置き換えない。
    - 機密データの露出 {#ai-data-exposure}
      > Source: [情報保護と秘密度ラベル](https://learn.microsoft.com/en-us/purview/information-protection)
      > Source: [データ損失防止の対応範囲とポリシー設計](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
      > Talk: ユーザーやエージェントが取得できる情報と、プロンプト、応答、コネクタを通じて流出し得る情報を追う。
      > Talk: 権限の整理と対応する漏えい防止制御の両方が必要な機密データの利用フローはどれか。
      > ユーザーやエージェントが取得できる情報と、プロンプト、応答、コネクタ経由で組織外に出る可能性のある情報を確認する。
    - コンテンツのライフサイクル {#ai-content-lifecycle}
      > Source: [保持、削除、データ ライフサイクルのポリシー](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)
      > Talk: 古いコンテンツや所有者のいないコンテンツを、露出と AI 生成回答の品質の両方に結び付ける。
      > Talk: 非アクティブなコンテンツの修正、アーカイブ、保持、削除を誰が決められるか。
      > 回答品質を下げ露出を増やし得る、非アクティブなサイト、古いコンテンツ、不明確な所有責任を特定する。
  - AI アプリとエージェント {#ai-apps}
    > Source: [Foundry Agent Service の概念と機能](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
    > Talk: 希望するモデルを議論する前に、タスク、許可操作、ID、失敗時の動作を定義する。
    > Talk: エージェントが絶対にしてはいけないことは何で、誤った場合にユーザーはどう復旧するか。
    > プラットフォームやモデルを選ぶ前に、タスク、許可ツール、知識ソース、ID モデル、失敗時の動作を定義する。
    - エージェントの評価 {#agent-evaluations}
      > Source: [Foundry エージェントの評価](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
      > Source: [Copilot Studio エージェントの評価](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)
      > Talk: 代表的なタスクと失敗例を使い、測定可能なリリース基準に合意する。
      > Talk: リリースを止める証拠は何で、どの本番変更で再評価すべきか。
      > 代表的なデータセットでタスク成功、回答品質、安全性、ツール動作をテストする。評価はリリース判断を支援するが、あらゆる状況でのエージェントの安全性を証明することはできない。
      - Microsoft Foundry の評価 {#foundry-evaluations}
        > Talk: 単一の実演ではなく、同じタスク固有のデータセットと評価基準でエージェントのバージョンを比較する。
        > Talk: 実際のタスクを判断するため、対応する評価器、環境、人のレビューのうち何が必要か。
        > タスク固有の評価基準と組み込み評価器で Foundry エージェントを評価する。代表的なテストで変更を比較する。指標とリージョンの提供状況は異なる。
        > Source: [Foundry エージェントの評価](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
      - Copilot Studio の評価 {#copilot-evaluations}
        > Talk: エージェントが支援すべき会話と成果を中心に、繰り返し実行できるテストセットを作る。
        > Talk: 認証、テストハーネス、環境の制約は評価の代表性を制限するか。
        > Copilot Studio エージェントに対し再現可能なテストセットを実行し、応答品質と対応する安全性の側面を測定する。認証、ハーネス、環境の制限を確認する。
        > Source: [Copilot Studio エージェントの評価](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)
    - 実行時のガードレール {#guardrails}
      > Source: [Content Safety のチェックと範囲](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
      > Source: [AI エージェントの ID と認可](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
      > Talk: リリース前の評価と、実行中に境界を強制する制御を区別する。
      > Talk: コンテンツチェック、ツール権限、アプリケーション ロジック、人の承認に置くべき安全策はどれか。
      > リリース前だけでなく実行中にも制御を適用する。コンテンツチェックを、認可、ツール制限、アプリケーション固有の安全策と組み合わせる。
      - プロンプト インジェクション {#prompt-injection}
        > Source: [Prompt Shields の攻撃パターンと検出](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection)
        > Talk: 取得文書とツール結果は信頼されない入力であり、エージェントの指示を変更する権威ではないと説明する。
        > Talk: 現在のツールと権限の下で、注入された指示はどの被害を生み得るか。
        > ユーザー入力と取得コンテンツを信頼されないものとして扱う。検出はリスク低減に役立つが、隔離、範囲限定のツール、最小特権を置き換えない。
      - 有害コンテンツ {#harmful-content}
        > Source: [Content Safety の入力・出力チェック](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
        > Talk: 許容利用のしきい値と、問題が検出された際の適切なユーザー体験に合意する。
        > Talk: コンテンツ安全性の問題と、事実誤認やタスク未完了をどう区別するか。
        > 許容利用のしきい値を設定し、問題が検出された入力・出力を処理する。コンテンツフィルターは事実の正確性を確認するものではない。
      - Azure AI Content Safety {#content-safety}
        > Talk: 具体的な有害コンテンツやプロンプト インジェクションのシナリオを、対応する安全機能に対応付ける。
        > Talk: 検証が必要な言語、しきい値、失敗時の応答、アプリケーション統合は何か。
        > 安全性 API は有害コンテンツ検出や Prompt Shields などの制御を支え、Microsoft Foundry のガードレールの基盤となる。機能、言語の対応範囲、提供状況は異なる。
        > Source: [Azure AI Content Safety](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
      - ツール利用の承認 {#tool-approvals}
        > Source: [エージェントの ID、認可、ガバナンス](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
        > Talk: 強制可能な操作境界を、システムプロンプトだけでなく認可と実行の経路に置く。
        > Talk: 承認が必要な操作はどれで、誰が承認でき、承認を得られないとどうなるか。
        > エージェントが実行できる操作を制限し、影響に応じて人の承認を要求する。制御はプロンプトだけでなく、アプリケーションの認可と実行の経路に置く。
    - エージェント ID {#agent-identity}
      > Source: [Agent ID の ID、アクセス、ライフサイクル](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
      > Talk: ユーザーの代理で動くエージェントと、アプリケーション権限で自律的に動くものを区別する。
      > Talk: エージェントを特定し、アクセスを限定し、活動を確認し、独立して取り消せるか。
      > 人の広範な資格情報を共有せず、識別可能で統制されたアクセスをエージェントに与える。委任されたユーザーアクセスと自律的なアプリケーション権限を区別する。
      - Microsoft Entra Agent ID {#agent-id}
        > Talk: 人の資格情報を共有する代わりに、オンボード済みエージェントに責任ある所有者、明示的な権限、ライフサイクルを与える。
        > Talk: この Microsoft またはサードパーティのエージェント統合で、対応・ライセンス対象となる ID、Conditional Access、リスク、ガバナンスの機能は何か。
        > 対応する Microsoft 以外のプラットフォームも含め、オンボード済み AI エージェントを認証、認可、統制、保護する ID フレームワーク。委任ユーザーアクセスと自律権限を区別する。Agent ID 単体は未登録エージェントの万能な検出ではなく、個々の保護には適切な統合とライセンスが必要。
        > Source: [Microsoft Entra Agent ID と統合要件](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
    - モデル選択 {#llm-selection}
      > Source: [Foundry のエージェントモデルとサービス機能](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
      > Source: [テストケースによる Copilot Studio エージェントの評価](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)
      > Talk: 安全性、待機時間、運用費用、データ処理制約も含め、実際のタスクで候補モデルを比較する。
      > Talk: モデルの動作や展開条件のどの変更で、新たな評価やアーキテクチャ判断が必要になるか。
      > タスク品質、安全性、費用、待機時間、コンテキスト制限、展開・データ処理の選択肢を比較する。モデルや構成が変わったら再評価する。
      - Microsoft Foundry {#foundry}
        > Talk: 一つの AI アプリケーションを、モデル選択からツール、評価、展開、可観測性まで追う。
        > Talk: モデル提供者の条件、展開方法、運用責任のうち何がソリューションを制約するか。
        > モデル、ツール、評価、可観測性で AI アプリケーションとエージェントを構築・運用するプラットフォーム。モデルのアクセスと展開条件は提供者と展開方法で異なる。
        > Source: [Foundry Agent Service](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
      - Microsoft Copilot Studio {#copilot-studio}
        > Talk: エージェントの想定ワークフローから始め、作成機能とともにコネクタ、権限、ガバナンスを確認する。
        > Talk: 変更の公開、データアクセスの承認、利用拡大前の評価ができるのは誰か。
        > ローコードのエージェント開発とオーケストレーション。コネクタ権限、データポリシー、エージェント評価とともにプラットフォーム ガバナンスを利用する。
        > Source: [Copilot Studio の評価と運用上の制限](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)
    - バージョンとリリースの管理 {#version-control}
      > Source: [安全な展開手法とリリースゲート](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
      > Source: [回帰チェックとしてのエージェント評価](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
      > Talk: プロンプト、ツール、知識、モデルバージョン、構成を追跡可能なリリース入力として扱う。
      > Talk: 最後の正常バージョンを再現し、有害な動作変更をロールバックできるか。
      > プロンプト、コード、ツール、知識、モデルバージョン、構成を追跡する。重要な変更には再現可能なテストとロールバック計画を使う。
    - AI の脅威検出 {#ai-threat-detection}
      > Source: [Defender for Cloud の保護プランと対応ワークロード](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
      > Talk: 稼働中の AI ワークロードへの攻撃検出と、コンテンツのフィルターやリリース前のエージェントテストを区別する。
      > Talk: SOC に届けるべき不審な活動は何で、調査担当者はどのアプリケーション コンテキストを必要とするか。
      > 対応する AI ワークロードの不審な活動と露出を監視する。実行時攻撃の検出はコンテンツ モデレーションやリリース前評価とは異なる。
      - Defender for Cloud の AI 保護 {#defender-ai}
        > Talk: AI リソースと提供者を、対応する態勢・脅威保護の範囲に照らして検証する。
        > Talk: アプリケーションを保護済みと見なす前に、必要なオンボーディング、プラン、インシデント対応の手順は何か。
        > Defender for Cloud は、対応する生成 AI ワークロードの AI 態勢と脅威保護を含む。対応範囲とオンボーディングは提供者、リソース、プランによる。
        > Source: [Defender for Cloud の AI 機能](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
  - AI ゲートウェイ {#ai-gateway}
    > Source: [API Management の生成 AI ゲートウェイ機能](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
    > Talk: AI の入口に置くべき共通の認証、ルーティング、利用、トラフィックのポリシーを特定する。
    > Talk: ゲートウェイに委ねずアプリケーションに残すべき業務上の認可判断は何か。
    > アーキテクチャ上必要な場合、モデルとツールのトラフィックポリシーを一元化する。ゲートウェイは制御の適用を助けるが、すべての業務認可ルールを理解するわけではない。
    - Azure API Management {#api-management}
      > Talk: 具体的なモデルやツールのトラフィック フローを使い、AI ゲートウェイ機能を API Management の一部として位置付ける。
      > Talk: 各利用者に必要な認証、クォータ、ルーティング、テレメトリのポリシーは何か。
      > AI ゲートウェイ機能は、認証、ルーティング、クォータ、テレメトリで対応するモデル API、エージェント、ツールを管理する。AI ゲートウェイは API Management の機能で、別製品ではない。
      > Source: [Azure API Management の AI ゲートウェイ](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
    - トークン クォータと公平性 {#selective-throttling}
      > Source: [AI ゲートウェイのトークン制御と監視](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
      > Talk: 利用者間で公平なアクセスを割り当てることと、上流モデルの容量を増やすことを区別する。
      > Talk: 利用者が割当量を使い切った場合や共有バックエンドが飽和した場合、どうするべきか。
      > 利用者ごとのトークンやリクエスト制限で、過剰利用する隣接利用者の影響を減らす。ゲートウェイ制限は基盤モデルの展開に追加容量を生み出さない。
    - ルーティングとフォールバック {#ai-routing}
      > Source: [AI ゲートウェイのルーティング、負荷分散、回復性](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
      > Talk: フォールバック選択時は可用性だけでなく、動作、互換性、データ処理の変更も検討する。
      > Talk: 再ルーティングを正当化する障害はどれで、フォールバックの品質と容量をどうテストするか。
      > 互換性のあるバックエンドに呼び出しを分散し、障害処理を計画する。代替モデルやリージョンは動作やデータ処理義務を変え得る。
    - FinOps とトークンの経済性 {#finops-tokenomics}
      > Source: [AI ゲートウェイの利用制御とトークンの可観測性](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
      > Talk: トークン、ツール、再試行、評価、運用の費用を、有用な業務成果一件当たりの費用に換算する。
      > Talk: 品質や待機時間のどのトレードオフを許容し、支出ガードレールの責任者は誰か。
      > トークン単価だけでなく、業務成果一件当たりの費用を理解する。入力・出力トークン、ツール、再試行、評価、運用負担を含める。
    - 費用の可視化と配賦 {#chargeback}
      > Source: [AI ゲートウェイの利用者と利用状況のテレメトリ](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
      > Source: [Azure のコスト配分ルール](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/allocate-costs)
      > Talk: 利用者 ID と利用テレメトリを、信頼できる配分レポートに変換する方法に合意する。
      > Talk: ゲートウェイ設定ではなく明示的な財務判断が必要な共通費用と例外は何か。
      > 利用者 ID とテレメトリでチームやアプリケーションに利用量を帰属させる。請求の配分には報告と財務のプロセスが必要で、ゲートウェイが自動的に生成するものではない。
  - AI の可観測性 {#ai-observability}
    > Source: [Azure Monitor のテレメトリと分析](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
    > Source: [エージェント評価による品質調査](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
    > Talk: タスク品質、ツール実行、待機時間、エラー、トークン利用を実際の運用判断に結び付ける。
    > Talk: トラブルシューティングに必要なプロンプトや応答の詳細は何で、記録すべきでないものは何か。
    > 品質、待機時間、エラー、トークン利用、ツール実行を追跡する。すべてを既定で記録せず、機密プロンプトと応答を保護する。
    - Application Insights {#application-insights}
      > Talk: アプリケーションとツールの依存関係を横断してエージェント要求を追跡するための計装を検証する。
      > Talk: テレメトリに誰がアクセスでき、機密コンテンツと保持をどう制御するか。
      > Azure Monitor のアプリケーション パフォーマンス監視機能には、対応する AI エージェントのテレメトリが含まれる。計装とプラットフォーム統合が観測可能な内容を決める。
      > Source: [Azure Monitor と AI エージェント監視](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)

- ガバナンスとコンプライアンス {#governance-compliance}
  > 所有責任、ポリシー、証拠、リスク判断を確立する。ツールはコンプライアンスを支援できるが、組織を自動的に準拠させるものではない。
  > Talk: 技術的制御の対応範囲と、組織の法的解釈、責任、証拠の義務を区別する。
  > Talk: 投資を促す義務、説明責任を持つ所有者、証拠要件は何か。
  > Source: [Microsoft Purview のガバナンスとコンプライアンス](https://learn.microsoft.com/en-us/purview/purview)
  - セキュリティの基盤 {#security-foundations}
    > Source: [ランディング ゾーンのセキュリティ設計判断](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/security)
    > Talk: 製品一覧を議論する前に、共同責任とゼロ トラストの原則に合意する。
    > Talk: 信頼、所有責任、プラットフォームとワークロードの責任について、未文書化の想定は何か。
    > 共同責任とゼロ トラストの方針に合意する。明示的に検証し、最小特権を使い、侵害を想定する。これらは運用原則であり、一つの製品ではない。
    - Azure ランディング ゾーン {#azure-landing-zone}
      > Talk: ランディング ゾーンを、一貫した ID、ネットワーク、管理、ガバナンスの基盤として位置付ける。
      > Talk: 確立済みのプラットフォーム標準は何で、個別設計が必要なワークロード固有の制御は何か。
      > Azure の ID、ネットワーク、管理、ガバナンスを整理する参照アーキテクチャと実装ガイダンス。独立製品でも、アプリケーションの回復性の保証でもない。
      > Source: [Azure ランディング ゾーンのセキュリティ](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/security)
    - Azure Well-Architected Framework {#well-architected}
      > Talk: ワークロードへの質問で、セキュリティ、信頼性、費用、性能、運用のトレードオフを明らかにする。
      > Talk: 最初に評価すべき重要ワークロードはどれで、改善バックログを誰が実行できるか。
      > 信頼性、セキュリティ、費用、運用、性能にわたるワークロードのトレードオフ評価のガイダンス。フレームワークと評価手法であり、ソフトウェアライセンスではない。
      > Source: [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/)
  - ガバナンスのライフサイクル {#governance-lifecycle}
    > 要件と責任を定義し、制御を設計し、変更をテスト・承認し、安全に展開し、証拠を監視し、例外を確認し、古い制御を更新・廃止する。Policy-as-code は技術面を再現可能にするが、ライフサイクルには人、リスク判断、説明責任も含まれる。
    > Talk: 一つの制御を、業務要件から承認と展開、証拠レビュー、例外期限、廃止まで追う。
    > Talk: 各段階の責任者、再評価の契機、安全でない制御変更のロールバック方法は何か。
    > Source: [ガバナンスの監視と制御の継続的改善](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/monitor-cloud-governance)
    > Source: [Policy-as-code のフローと検証ゲート](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
    - Policy-as-code {#policy-as-code}
      > ポリシー定義、イニシアチブ、割り当て、パラメーター、除外をソース管理でバージョン管理する。レビュー済み変更と CI/CD で、対応する Azure Policy リソースをテストし段階展開する。これは配信手法であり、別の適用エンジンやガバナンス責任の代替ではない。
      > Talk: ガードレール変更をアプリ変更と同様に扱う。プルリクエスト、責任者、自動テスト、承認、段階展開、復元可能なバージョン履歴を使う。
      > Talk: 準拠、非準拠、境界ケースのリソースをどうテストし、修復を検証し、承認済み構成からの手動の逸脱を検出するか。
      > Source: [Azure Policy as Code ワークフローの設計](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
  - ポリシーの適用 {#policy-enforcement}
    > Source: [Azure Policy の評価、効果、修復](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
    > Talk: ポリシーの文言を、適用可能なガードレール、修復責任者、例外プロセスに変換する。
    > Talk: 拒否、監査、修復、明示的受容すべき逸脱はそれぞれ何か。
    > 承認済みの標準を技術的ガードレールに変換し、例外を文書化し、非準拠を修復する担当を決める。
    - Azure Policy {#azure-policy}
      > Talk: 対応するリソース構成ポリシーを実演し、準拠結果が証明すること・しないことを説明する。
      > Talk: 割り当ての適用先はどこで、除外の承認と既存の非準拠の修正を誰が行うか。
      > 対応するリソース構成を大規模に評価・適用する。ポリシー準拠レポートは割り当てられた技術的制御を示し、法的認証ではない。
      > Source: [Azure Policy の概要](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
  - 規制と標準 {#regulations}
    > Source: [Microsoft のコンプライアンス提供内容と責任の境界](https://learn.microsoft.com/en-us/compliance/regulatory/offering-home)
    > Talk: 技術的制御へ対応付ける前に、お客様の法務・コンプライアンス専門家と適用範囲を確認する。
    > Talk: 利用可能なツールを超える証拠、運用手順、契約判断が必要な義務は何か。
    > 法務とコンプライアンスの専門家と適用範囲を判断する。以下の名称は確認のきっかけであり、法的解釈や製品が規制を満たすという主張ではない。
    - GDPR {#gdpr}
      > Source: [Microsoft の GDPR コンプライアンス提供内容と支援ガイダンス](https://learn.microsoft.com/en-us/compliance/regulatory/gdpr)
      > Talk: 個人データのライフサイクルの議論で、アクセス、保持、説明責任、プロセス要件を特定する。
      > Talk: 適用義務を判断し、セキュリティ制御に求める証拠を検証できるのは誰か。
      > 個人データの処理、アクセス、保持、説明責任、データ主体に関する義務を検討する。要件は技術的なデータ保護ツールを超える。
    - EU AI 法 {#eu-ai-act}
      > Source: [Microsoft の責任ある AI の資料](https://www.microsoft.com/ai/responsible-ai)
      > Talk: すべてのシステムに同じ義務があると想定せず、組織の役割と具体的な AI 用途から始める。
      > Talk: 法務専門家が確認すべき評価、文書、監督、データ ガバナンスの証拠は何か。
      > 法的助言に基づき、組織の役割と適用される AI システムの義務を特定する。評価、文書化、監督、データ ガバナンスは証拠に寄与し得る。
    - NIS2 と DORA {#nis2-dora}
      > Source: [Microsoft の規制コンプライアンス提供内容](https://learn.microsoft.com/en-us/compliance/regulatory/offering-home)
      > Source: [事業継続、可用性、ディザスター リカバリー](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)
      > Talk: サイバーリスクと運用回復性の対策を議論する前に、対象組織と業種の要件を区別する。
      > Talk: 解釈、報告プロセス、実施済み復旧対策の証拠の責任者は誰か。
      > 適用されるサイバーリスクと運用回復性の義務を検討する。範囲と義務は業種、組織、法域、実施要件によって異なる。
    - Microsoft Purview Compliance Manager {#compliance-manager}
      > Talk: 認証を主張せず、評価と改善アクションが作業と証拠をどう整理するか示す。
      > Talk: 各アクションの証拠を誰が検証し、実運用に評価を合わせ続けるか。
      > 評価、改善アクション、コンプライアンスの証拠を整理する。評価とスコアは作業管理を助けるが、法的助言やコンプライアンスの保証ではない。
      > Source: [Purview のコンプライアンス ソリューション](https://learn.microsoft.com/en-us/purview/purview)
  - 監査と調査 {#audit-investigation}
    > Source: [Purview Audit の機能と保持](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)
    > Source: [Purview eDiscovery のワークフロー](https://learn.microsoft.com/en-us/purview/ediscovery)
    > Talk: 運用上のセキュリティ調査と、法的な保全・レビュー要件を区別する。
    > Talk: どの証拠が、どの期間、誰の権限の下で利用可能であるべきか。
    > 適切な活動証拠を保持し、管理されたアクセスと説明可能なプロセスでインシデントや法的案件を調査する。
    - Microsoft Purview Audit {#purview-audit}
      > Talk: 関連ワークロードと構成で、必要なイベントと保持が利用可能か検証する。
      > Talk: 現在保持している監査情報で、代表的なインシデントを再構成できるか。
      > 対応するワークロードの監査活動を検索・保持する。利用可能なイベント、保持、調査機能はライセンスと構成による。
      > Source: [Purview のコンプライアンス ソリューション](https://learn.microsoft.com/en-us/purview/purview)
    - Microsoft Purview eDiscovery {#ediscovery}
      > Talk: 範囲を限定したケースを、保全と検索から管理された収集とレビューまで確認する。
      > Talk: ケースの承認、アクセス管理、関連情報が対応する場所にあることの確認を誰が行うか。
      > 調査と法的ワークフローのため、対応する情報を保全、検索、収集、レビューする。ケースと権限の範囲を慎重に定める。
      > Source: [Purview のコンプライアンス ソリューション](https://learn.microsoft.com/en-us/purview/purview)
  - データの所有責任とカタログ {#data-governance}
    > Source: [Purview データ ガバナンスの概要](https://learn.microsoft.com/en-us/purview/data-governance-overview)
    > Talk: 単なる棚卸しではなく、データ検出を責任ある所有者、共通の意味、品質への期待に結び付ける。
    > Talk: 必要とする人が現在見つけられず、理解できず、信頼できない重要データセットはどれか。
    > 業務データの所有責任、意味、品質への期待、発見可能性を確立する。カタログはデータアクセス制御を補完し、置き換えない。
    - Microsoft Purview Unified Catalog {#unified-catalog}
      > Talk: 一つのデータ製品と、対応ソース全体での所有責任・検出フローから始める。
      > Talk: カタログを有用に保つため必要なコネクタ、メタデータの責任、データ管理プロセスは何か。
      > 対応ソース全体でデータ製品と資産を管理・検出する。コネクタの対応範囲とガバナンスのフローには意図的なオンボーディングが必要。
      > Source: [Purview のデータ ガバナンス ソリューション](https://learn.microsoft.com/en-us/purview/purview)
  - AI ガバナンス {#ai-governance}
    > Source: [Purview による AI データの管理と保護](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)
    > Source: [エージェント インベントリの所有責任とライフサイクル](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)
    > Talk: AI 用途、所有者、評価、受容したリスク、許可操作の判断証跡を維持する。
    > Talk: 新規エージェントや重大な変更を誰が承認でき、どの証拠が必要か。
    > AI 用途、説明責任を持つ所有者、リスク判断、評価証拠、承認境界のインベントリを維持する。
    - Power Platform のデータポリシー {#power-platform-policies}
      > Talk: コネクタ利用の境界と、Purview DLP のコンテンツ認識型検査を区別する。
      > Talk: Copilot Studio エージェントに対し、許可、制限、審査すべきコネクタの組み合わせと環境は何か。
      > Power Platform と Copilot Studio でコネクタの組み合わせとその他の対応データ利用シナリオを分類・制限する。コネクタポリシーはコンテンツ認識型 Purview DLP と同じ機能ではない。
      > Source: [Power Platform のデータポリシー](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)

- 事業継続 {#business-continuity}
  > 重要な業務サービスの稼働を維持し、または合意した限度内で復旧する。人的ミス、サイバー攻撃、依存先の障害、インフラストラクチャ停止に備える。
  > Talk: 業務サービスから始め、データ、ID、インフラストラクチャ、運用上の依存関係を追う。
  > Talk: 各サービスはどれだけ停止でき、どれだけのデータ損失を許容できるか。
  > Source: [事業継続、HA、DR](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)
  - 復旧目標 {#recovery-objectives}
    > Source: [復旧目標とディザスター リカバリー設計](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)
    > Talk: 業務影響を、重要サービスごとの明示的な復旧時間と許容データ損失の目標に変換する。
    > Talk: 目標はエンドツーエンドでテスト済みか、それとも個々のコンポーネントの SLA から推定しただけか。
    > 目標復旧時間（RTO）、目標復旧時点（RPO）、業務上の重要度、依存関係を定義する。これらの目標が設計を導く。サービスの SLA はエンドツーエンドの復旧計画ではない。
  - 移植性と撤退戦略 {#portability-exit}
    > 提供者、商業条件、規制、運用要件が変わった際に、選択したワークロードを移せる実行可能な選択肢を維持する。計画的な撤退と緊急復旧では時間軸と準備要件が異なる。移植性だけでは復旧目標も使用可能な代替環境も保証しない。
    > Talk: 何を、どの対象へ、どの期間内に移動可能に保つ必要があり、その柔軟性にどれだけの継続的な追加費用を払う価値があるか。
    > Talk: 選択的な移植性を選ぶ。正当な価値のあるクラウドネイティブ機能を維持し、移行費用を、共通の最低限の機能だけを使う設計の機能・性能・運用費用と比較する。
    > Source: [Microsoft Sovereign Cloud を例としたリスクベースの移植性・継続計画](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/sovereign-business-continuity/overview)
    > Source: [適応型アプリケーションと移植性のトレードオフ](https://learn.microsoft.com/en-us/azure/architecture/solution-ideas/articles/adaptive-apps)
    - アプリケーションの移植性 {#application-portability}
      > アプリケーションの契約を環境固有の実装から分離し、展開を再現可能にする。コンテナー、オープンプロトコル、明示的なアダプターは移行作業を減らせるが、データサービス、ID、ネットワーク、プラットフォーム API、運用が、移行先でアプリ全体が動くかを決める。移植可能なパッケージは、即利用できるクラウド間フェールオーバーではない。
      > Talk: ユーザートランザクションを、実行環境、データストア、ID、メッセージング、可観測性、展開ツール全体で追い、実際のプラットフォーム依存を明らかにする。
      > Talk: 移植可能なインターフェースや対象固有アダプターを使うべき依存はどれで、将来の移行作業の受容・文書化を正当化するマネージド サービスの利点は何か。
      > Source: [適応型アプリによる移植可能なアプリケーションの構築](https://learn.microsoft.com/en-us/azure/architecture/solution-ideas/articles/adaptive-apps)
      > Source: [クラウドネイティブ設計、外部構成、支援サービスの境界](https://learn.microsoft.com/en-us/dotnet/architecture/cloud-native/definition)
    - データの移植性 {#data-portability}
      > 何をどの形式でエクスポートでき、移行先がどうインポート・利用するか特定する。スキーマとメタデータの互換性、整合性、権限、暗号化の依存、転送時間、費用を検証する。顧客データのエクスポートはサービス構成全体のエクスポートではなく、他基盤で同等の動作を保証しない。
      > Talk: 代表的なデータセットをエクスポートし、想定する移行先への、利用可能で認可された十分に完全なインポートを証明できるか。
      > Talk: 別途再構築が必要なデータ、構成、権限、キー依存は何で、移動に必要な停止時間、転送費用、データ照合はどれほどか。
      > Source: [Microsoft の顧客データ エクスポート機能と除外事項](https://learn.microsoft.com/en-us/compliance/assurance/assurance-exporting-customer-data)
      > Source: [継続性の依存関係と移行先の準備チェックリスト](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/sovereign-business-continuity/overview)
    - 検証済みの撤退計画 {#tested-exit-plans}
      > 判断の契機、検証済み対象、展開成果物、データ転送、ID・キーアクセス、容量、ルーティング、運用手順、ロールバックまたは復帰の取り決めを含む責任者付きの移行計画を維持する。意図するサービス成果を訓練し、重大な変更後に再検証する。数か月かかる文書化された撤退は、短い RTO を満たす停止復旧経路の証拠ではない。
      > Talk: 合意した撤退目標と最低サービス水準に対し、管理された移行の時間を測り、データ整合性、残る依存、費用、責任者を記録する。
      > Talk: 元の提供者が利用不能でも、成果物、ID、キー、DNS へのアクセスを含め必要な経路を実行できるか。どの変更で前回の訓練が無効になるか。
      > Source: [継続性の発動、復帰、準備、検証の証拠](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/sovereign-business-continuity/overview)
      > Source: [信頼性のテスト戦略と現実的な検証](https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy)
  - バックアップと復元 {#backups}
    > Source: [Azure Backup の復旧機能と責任](https://learn.microsoft.com/en-us/azure/backup/backup-overview)
    > Source: [Microsoft 365 Backup の範囲](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)
    > Talk: バックアップ ジョブの成功と、利用可能で十分に速い業務サービスの復旧を区別する。
    > Talk: 権限、依存関係、クリーンな復旧環境も含む最後の復元テストはいつか。
    > 復旧可能な履歴コピーを保持し、復元をテストする。レプリケーション、保持、ごみ箱、バージョン履歴は有用だが、バックアップ戦略と同じではない。
    - Azure Backup {#azure-backup}
      > Talk: 対応ワークロードのバックアップポリシーを、保持、コンテナー保護、実行可能な復元手順に対応付ける。
      > Talk: 本番管理者やシステムの侵害後も、認可された復旧担当者が必要なデータを復元できるか。
      > 対応するクラウドとオンプレミスのワークロードに対するポリシーベースのバックアップと復元。ワークロード対応、コンテナー保護、保持、実際の復元手順を確認する。
      > Source: [Azure Backup](https://learn.microsoft.com/en-us/azure/backup/backup-overview)
    - Microsoft 365 Backup {#m365-backup}
      > Talk: インシデントのシナリオに必要な対応 Microsoft 365 データと復旧粒度を特定する。
      > Talk: どの量のコンテンツを、どの順序で、どの業務復旧目標内に復元すべきか。
      > SharePoint、OneDrive、Exchange のシナリオなど、対応する Microsoft 365 データのバックアップと復旧。保護範囲、復元粒度、復旧の期待を検証する。
      > Source: [Microsoft 365 Backup](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)
    - 不変の復旧ポイント {#immutable-backups}
      > Source: [不変コンテナーの保護とロック動作](https://learn.microsoft.com/en-us/azure/backup/backup-azure-immutable-vault-concept)
      > Talk: バックアップコピーが、本番アクセスとは独立して削除や改ざんからどう保護されるか確認する。
      > Talk: 不可逆な設定はどれで、有効化前に対応範囲と運用手順をどう検証するか。
      > 適切な不変性、論理削除、管理制御でバックアップ削除・改ざんのリスクを減らす。各機能のワークロード対応と不可逆な設定を確認する。
    - バージョン履歴 {#versioning}
      > Source: [SharePoint バージョン履歴の範囲と制限](https://learn.microsoft.com/en-us/sharepoint/version-overview)
      > Source: [Microsoft 365 Backup の復旧範囲との比較](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)
      > Talk: アイテム単位のバージョン復旧を、有用な運用上の保護であり、完全に独立した復旧戦略ではないと位置付ける。
      > Talk: バージョンにも影響する、または設定済みの履歴を超える障害シナリオはどれか。
      > 対応する個別アイテムの以前のバージョンを復旧する。バージョン履歴は運用復旧に有用だが、それ自体では独立した完全なディザスター リカバリー戦略にならない。
  - ID の復旧 {#identity-recovery}
    > Source: [Entra Backup and Recovery の範囲と制限](https://learn.microsoft.com/en-us/entra/backup/overview)
    > Talk: ID を復旧の依存先として扱う。管理者が認証できなければデータ復元だけでは役立たない。
    > Talk: 安全な管理アクセスを回復し、重要サービスが必要とする ID 構成を復元できるか。
    > ID 構成の復元と緊急アクセスの維持を計画する。管理者が安全に認証できなければアプリケーションデータの復旧だけでは不十分。
    - Microsoft Entra Backup and Recovery {#entra-backup}
      > Talk: すべてのテナント設定がバックアップされると想定せず、対応ディレクトリ オブジェクトと復旧範囲を検証する。
      > Talk: 必要な Standard または Premium 機能はどれで、想定する復旧プロセスにプレビュー状態を許容できるか。
      > 対応する Entra ディレクトリ オブジェクトを以前の状態へ復旧する。Standard と Premium では機能が異なり、確認した文書では Premium はプレビュー。すべてのテナント・ワークロード設定のバックアップではない。
      > Source: [Entra Backup and Recovery](https://learn.microsoft.com/en-us/entra/backup/overview)
  - ディザスター リカバリー {#disaster-recovery}
    > Source: [業務目標に基づくディザスター リカバリー計画](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)
    > Talk: フェールオーバー計画に復旧順序、容量、ID、ネットワーク、フェールバック、責任を含める。
    > Talk: 主なコンピューティングを復旧しても業務サービスの動作を妨げる依存先は何か。
    > フェールオーバー、フェールバック、復旧順序、ネットワーク、容量、運用責任を計画する。アプリケーション自体の外部依存も含める。
    - Azure Site Recovery {#site-recovery}
      > Talk: アプリケーション全体の復旧計画に照らして、対応するマシン複製とオーケストレーションのシナリオを検証する。
      > Talk: 別途復旧対策が必要な PaaS 依存先はどれで、フェールオーバーとフェールバックをいつ訓練するか。
      > 対応する仮想マシンとインフラストラクチャのシナリオで、複製とフェールオーバーをオーケストレーションする。すべての Azure PaaS サービスの万能な復旧を提供するものではない。
      > Source: [Azure Site Recovery](https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-overview)
    - PaaS データのレプリケーション {#data-replication}
      > Source: [レプリケーション、可用性、復旧の違い](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)
      > Talk: サービス固有の複製とフェールオーバーを、破損や不要な変更後の履歴復旧とは別に議論する。
      > Talk: 損失や誤った伝播の可能性があるデータは何で、フェールオーバー後にアプリケーションをどう再接続するか。
      > マネージド データサービスでサービス固有の複製とフェールオーバーを選ぶ。複製は破損や不要な変更も伝播し得るため、適切なバックアップ戦略を維持する。
    - 復旧訓練 {#recovery-exercises}
      > Source: [信頼性テストと復旧の検証](https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy)
      > Talk: 通常運用への復帰も含め、合意した RTO と RPO に対し復旧訓練を測定する。
      > Talk: 前回テストで崩れた想定は何で、次回までに不足を埋める責任者は誰か。
      > 合意した RTO/RPO に対し、復元とフェールオーバーをテストする。アプリ動作、ID、ネットワーク依存、通常運用への復帰を含める。
  - アプリケーションの回復性 {#application-resiliency}
    > Source: [信頼性の設計原則](https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles)
    > Talk: 冗長性をエンドツーエンドの可用性と同一視せず、起こりやすいコンポーネントと依存先の障害を前提に設計する。
    > Talk: ユーザーに見せるべきでない障害はどれで、制御された機能縮退を許容できるのはどこか。
    > 想定されるコンポーネント障害と緩やかな機能縮退に備えて設計する。業務重要度に冗長性を合わせ、個別サービスだけでなくワークロード全体をテストする。
    - 可用性ゾーン {#availability-zones}
      > Source: [可用性ゾーンのアーキテクチャとサービス対応](https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview)
      > Talk: リソースをゾーンに配置することと、ゾーン冗長のサービス構成を選ぶことを区別する。
      > Talk: コンピューティング、データ、ネットワークなどすべての依存先は想定するゾーン障害に対応しているか。
      > リージョン内のデータセンターに対応リソースを分散する。ゾーン配置とゾーン冗長は異なり、すべてのサービスや階層が両方に対応するわけではない。
    - マルチリージョン設計 {#multi-regional-deployments}
      > Source: [マルチリージョン アーキテクチャのトレードオフ](https://learn.microsoft.com/en-us/azure/well-architected/reliability/regions-availability-zones)
      > Talk: リージョン停止への保護と、データ整合性、容量、運用の複雑さ、費用を比較する。
      > Talk: セカンダリ リージョンは ID、データ、依存サービスも含め、実際にワークロードを提供できるか。
      > 業務上、費用と複雑さが正当化される場合にリージョン障害へ対処する。状態、ルーティング、ID、容量、フェールオーバーを一緒に設計する。
    - 正常性に基づくルーティング {#health-routing}
      > Source: [Front Door のルーティングと配信元の正常性](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-overview)
      > Source: [Traffic Manager の DNS ルーティングとエンドポイントの正常性](https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-overview)
      > Talk: プロセスの応答だけでなく、意味のあるユーザートランザクションを反映するプローブを使う。
      > Talk: 再ルーティングの契機は何で、別の異常な依存先へユーザーを送ることをどう避けるか。
      > 意味のあるプローブで正常なインスタンスへユーザーを誘導する。リージョン内のアプリルーティングとグローバル フェールオーバーは関連するが異なる課題を解決する。
      - Azure Front Door {#front-door}
        > Talk: アプリケーション状態の復旧を示唆せず、グローバル HTTP 入口で配信元の正常性とルーティングを説明する。
        > Talk: トラフィック移動時に代替配信元には利用可能なデータ、容量、認可があるか。
        > 配信元ルーティング、正常性チェック、オプションの WAF を持つグローバル HTTP(S) 入口。対応するデータとアプリ設計なしに、状態を持つバックエンドを復旧させることはできない。
        > Source: [Azure のネットワーク セキュリティと負荷分散](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
      - Azure Traffic Manager {#traffic-manager}
        > Talk: DNS ベースのルーティングと、クライアントキャッシュが観測されるフェールオーバーに与える影響を説明する。
        > Talk: エンドポイントのプロトコル、TTL の選択、クライアントの動作は復旧目標と両立するか。
        > DNS ベースのトラフィック分散とエンドポイント フェールオーバー。クライアントの DNS キャッシュと TTL が動作に影響する。HTTP リバースプロキシではない。
        > Source: [Azure のネットワーク セキュリティと負荷分散](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
    - 再試行と隔離 {#retry-isolation}
      > Source: [一時的障害の処理、再試行、依存先の障害](https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults)
      > Talk: 依存先の障害を増幅しない方法として、上限付き再試行、タイムアウト、サーキット ブレーカー、隔離を議論する。
      > Talk: 安全に再試行できる操作はどれで、重複処理や連鎖する負荷をどう防ぐか。
      > 上限付き再試行、タイムアウト、サーキット ブレーカー、隔離で障害を封じ込める。無制限の再試行は停止を増幅し得る。
    - 回復性のテスト {#resilience-testing}
      > Source: [Chaos Studio の実験と障害注入](https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-overview)
      > Talk: 承認済みの障害仮説、限定範囲、明示的な停止・復旧条件から始める。
      > Talk: 単に障害を注入しただけでなく、回復性設計が機能することを示す観測可能な結果は何か。
      > 承認済み範囲とロールバック計画を持つ管理された環境で障害の想定を検証する。障害注入は復元テストの代わりではない。
      - Azure Chaos Studio {#chaos-studio}
        > Talk: Azure ワークロードに関する特定の想定を試す、対応する障害を選ぶ。
        > Talk: 実験を承認し、顧客影響を監視し、安全境界に達したら止められるのは誰か。
        > 対応する Azure リソースへのマネージド障害注入。明確な安全境界、仮説、測定可能な成果を持つ管理されたテストを選ぶ。
        > Source: [Azure Chaos Studio](https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-overview)
  - 運用の信頼性 {#processes}
    > Source: [オペレーショナル エクセレンスの原則と手法](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/principles)
    > Talk: 回復性が日々の運用でも続くよう、監視、対応者、安全な変更、学習を結び付ける。
    > Talk: インフラ不足ではなく、責任やプロセスの不足を示す繰り返しのインシデントはどれか。
    > 可観測性、責任ある対応者、安全な変更、学習を組み合わせる。運用プロセスなしに冗長性を購入しても、重要な障害要因が未解決のまま残る。
    - SLO とエラー バジェット {#sre}
      > Source: [信頼性の目標と業務要件](https://learn.microsoft.com/en-us/azure/well-architected/reliability/metrics)
      > Talk: ユーザー向けの成果で信頼性を定義し、エラー バジェットで変更判断を導く。
      > Talk: 単純な稼働時間では見落とす業務影響を示すサービス レベル指標は何か。
      > サイト信頼性エンジニアリングの手法で、ユーザー向けのサービス レベル目標を定義し、信頼性を追跡し、機能提供と安定性のバランスを取る。
    - サービスの可観測性 {#service-observability}
      > Source: [Azure Monitor のテレメトリ、アラート、調査](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
      > Talk: メトリック、ログ、トレース、正常性シグナルを実行可能な診断や対応に結び付ける。
      > Talk: 誰かを起こすアラートはどれで、誰が対応し、ユーザー影響をどう確認するか。
      > 対応につながるメトリック、ログ、トレース、正常性シグナルを収集する。対応者と、アラートと顧客影響の関係を定義する。
      - Azure Monitor {#azure-monitor}
        > Talk: 必要な運用判断から始め、それを支えるテレメトリとアラートを特定する。
        > Talk: 想定だけで済ませず設定が必要な収集、保持、アクセス、対応の責任は何か。
        > アプリケーションと AI エージェント監視も含む、対応クラウド・ハイブリッド リソース全体の統合可観測性。テレメトリの収集、保持、アクセスには意図的な構成が必要。
        > Source: [Azure Monitor](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
      - Azure Service Health {#service-health}
        > Talk: 関連する Azure インシデントと保守の情報を、アプリ自体の正常性シグナルと組み合わせる。
        > Talk: サービス正常性通知を受け取り、プラットフォームの事象が業務サービスに影響するか判断するのは誰か。
        > 関連する Azure サービスのインシデント、計画保守、勧告の個別情報とアラート。ワークロード監視と組み合わせる。プラットフォームの正常性だけではアプリの正常性を証明しない。
        > Source: [Azure Service Health](https://learn.microsoft.com/en-us/azure/service-health/overview)
    - 安全なリリース {#devops}
      > Source: [安全な展開、段階的な公開、ロールバック](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
      > Talk: レビュー、テスト、段階展開、ロールバックをサービスの信頼性設計の一部として扱う。
      > Talk: 有害な変更を早期に検出し、元の作成者に依存せずサービスを復旧できるか。
      > レビュー、段階展開、自動テスト、ロールバックで変更による停止を減らす。DevOps は実践手法であり、配信プラットフォームはその実装を支援する。
      - GitHub Actions {#github-actions}
        > Source: [安全な展開パイプラインに関する Microsoft のガイダンス](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
        > Talk: ランナーと資格情報の境界を確認しつつ、ビルド、テスト、承認、展開までワークフローを追う。
        > Talk: ワークフローを変更したり本番展開を承認できるのは誰で、失敗したリリースをどうロールバックするか。
        > GitHub ベースの配信でビルド、テスト、展開のフローを自動化する。環境、資格情報、ランナー、承認境界を保護する。
        > Source: [GitHub Actions](https://docs.github.com/en/actions/about-github-actions/understanding-github-actions)
      - Azure Pipelines {#azure-pipelines}
        > Talk: ビルドとリリースの自動化を、保護されたサービス接続、エージェント、承認境界に結び付ける。
        > Talk: 意図しない本番変更を可能にするパイプライン権限や共有資格情報はどれか。
        > Azure DevOps のビルド、テスト、リリース自動化。保護されたサービス接続、承認、安全なエージェント運用を適用する。
        > Source: [Azure Pipelines](https://learn.microsoft.com/en-us/azure/devops/pipelines/get-started/what-is-azure-pipelines)
    - インシデント ランブック {#incident-runbooks}
      > Source: [インシデント管理プロセスの設計](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/incident-response)
      > Talk: 現実的なインシデント一例で、検出、指揮の役割、連絡、封じ込め、復旧、学習を確認する。
      > Talk: 通常の ID、通信、自動化ツールが利用できなくてもランブックを実行できるか。
      > インシデントの役割、エスカレーション、連絡、封じ込め、復旧、事後学習を定義する。自動化が使えない場合の手動代替も含める。

- セキュリティ運用 {#security-operations}
  > セキュリティシグナルを、調査されたインシデント、責任ある判断、検証済みの修復へつなげる。露出の削減を検出と対応に結び付ける。
  > Talk: セキュリティとサービスのチームを横断し、検出結果をシグナルから証拠、判断、修復、検証まで追う。
  > Talk: アナリストの時間を消費する反復作業は何で、検出結果の責任者が失われるのはどこか。
  > Source: [Microsoft Sentinel と Defender XDR](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)
  - 攻撃の相関分析 {#correlate-attacks}
    > Source: [SIEM と XDR の統合と責任](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)
    > Talk: 各アラートを無関係な事象とせず、領域を横断するインシデントの流れを組み立てる。
    > Talk: デバイス、ID、メール、アプリの境界を越えると、調査のどこでコンテキストが失われるか。
    > 各アラートを個別に調査せず、領域全体のシグナルを組み合わせて攻撃を理解する。
    - Microsoft Defender XDR {#defender-xdr}
      > Talk: 実際にオンボード済みの Defender 製品全体で利用できる調査と協調対応を示す。
      > Talk: インシデントの全体像に不足を生む欠落製品、シグナル、権限はどれか。
      > オンボード済みの Defender 製品間でインシデントを相関させ、調査と対応を調整する。対応範囲は基礎となる製品とデータソースによる。
      > Source: [Sentinel と Defender XDR の統合](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
  - SIEM とハンティング {#siem-hunting}
    > Source: [Sentinel のデータ、分析、ハンティング、対応](https://learn.microsoft.com/en-us/azure/sentinel/overview)
    > Talk: 製品固有の検出を超えて必要となる、より広範な Microsoft と非 Microsoft のシグナルを特定する。
    > Talk: 現在のテレメトリと保持では調査できない脅威仮説はどれか。
    > より広範なセキュリティ テレメトリを収集し、分析を作成し、Microsoft と非 Microsoft のシステム全体で脅威を調査する。
    - Microsoft Sentinel {#sentinel}
      > Talk: 優先する検出・ハンティング用途から始め、データコネクタ、分析、対応フローに対応付ける。
      > Talk: 取り込み費用、保持の選択、検出品質、日々のインシデント処理の責任者は誰か。
      > 分析、ハンティング、対応自動化を備えるクラウドネイティブのセキュリティ情報とイベント管理。コネクタの対応範囲、取り込み費用、保持、運用責任を計画する。
      > Source: [Sentinel と Defender XDR](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)
  - 対応の自動化 {#response-automation}
    > Source: [Sentinel のプレイブックと自動化ルール](https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks)
    > Talk: 想定される業務影響に応じた承認と検証を保ちながら、反復手順を自動化する。
    > Talk: 安全に自動化できる対応手順はどれで、部分的な失敗や意図しない操作をどう検出するか。
    > 適切な承認と証拠を伴う反復対応手順を自動化する。自動化が意図したセキュリティ成果を完了したか検証する。
    - Azure Logic Apps {#logic-apps}
      > Talk: プレイブックをトリガーからコネクタ権限、操作、失敗処理まで追う。
      > Talk: ワークフロー、資格情報、各操作の完了証拠の責任者は誰か。
      > Sentinel プレイブックやその他の統合で使うワークフローとコネクタのプラットフォーム。コネクタ権限、シークレット、失敗処理を確認する。
      > Source: [Sentinel の自動化プレイブック](https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks)
  - 露出の優先付け {#exposure-prioritization}
    > Source: [Security Exposure Management と攻撃経路のコンテキスト](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)
    > Talk: 重大度ラベルだけでなく、業務上重要な資産と現実的な攻撃経路で検出結果を順位付けする。
    > Talk: 一緒に解決するとリスクを大きく下げる露出の組み合わせはどれか。
    > 資産の重要度と潜在的攻撃経路で、最初に修正するものを決める。受容リスクと検証済み修復を区別する。
    - Microsoft Security Exposure Management {#exposure-management}
      > Talk: 対応する露出データと攻撃経路のコンテキストを、責任者付きの改善バックログに結び付ける。
      > Talk: 欠落するデータソースはどれで、検証済み修正と受容リスクをどう区別するか。
      > 対応するセキュリティ露出情報と攻撃経路のコンテキストを統合し、改善作業を優先付けする。データソースの対応範囲と個別機能は異なる。
      > Source: [Microsoft Security Exposure Management](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)
  - AI 支援による分析 {#ai-assisted-analysis}
    > Source: [Security Copilot の機能と対応する体験](https://learn.microsoft.com/en-us/copilot/security/microsoft-security-copilot)
    > Talk: アナリストの判断への説明責任を保ちつつ、AI で証拠収集と要約の負担を減らす。
    > Talk: 時間がかかるタスクは何で、不完全な回答や根拠のない回答を見抜くチェックは何か。
    > アナリストの証拠要約、調査、結果説明を支援する。証拠の確認と行動の判断には引き続きアナリストが責任を持つ。
    - Microsoft Security Copilot {#security-copilot}
      > Talk: 基礎となる証拠に照らして支援を評価できる、対応するセキュリティ ワークフローを選ぶ。
      > Talk: 出力に基づいて行動する前に必要な権限、根拠ソース、品質チェック、人の判断は何か。
      > 対応するセキュリティ フローと製品内での AI 支援。行動前に根拠、権限、出力品質を検証する。
      > Source: [Microsoft Sentinel と Security Copilot](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-sentinel-defender-portal)
  - エージェント型セキュリティ {#agentic-security}
    > Source: [エージェント型セキュリティの運用モデルの計画](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
    > Talk: エージェントに委任する前に、範囲を限定したタスクと権限、承認、責任、検証を定義する。
    > Talk: 業務に害を及ぼし得る操作は何で、人の判断のためどこで停止すべきか。
    > 監督、承認、明確な責任、成果の確認を伴い、露出と対応のフロー全体で範囲限定のセキュリティタスクを調整する。
    - Microsoft Perception {#perception}
      > Talk: プラットフォームの一般提供と、提案する個々のセキュリティ エージェントの成熟度・提供状況を区別する。
      > Talk: 測定可能な価値を生む監督付きフローはどれで、成果に引き続き責任を持つのは誰か。
      > 旧称 Project Perception。公開文書ではプラットフォームは一般提供とされるが、個別エージェントはプレビューの場合がある。人の監督の下でエージェント型セキュリティ フローを調整する。
      > Source: [Perception の提供状況と運用モデル](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
    - レッド：露出の発見 {#red-team}
      > Source: [エージェント型セキュリティの役割と運用境界](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
      > Talk: 露出の発見を、明示的に認可された資産、手法、報告の境界内に保つ。
      > Talk: 範囲を誰が承認し、対応可能な露出と見なす前に検出結果を誰が検証するか。
      > 偵察など、認可された露出の発見と検証。範囲と権限に合意する。すべての攻撃的テスト機能が一般提供されていると想定しない。
    - ブルー：検出と調査 {#blue-team}
      > Source: [エージェント型セキュリティ運用での人の監督](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
      > Talk: トリアージと調査を、証拠品質、検出範囲、対応判断に結び付ける。
      > Talk: エージェントが見落とした可能性は何で、行動前にアナリスト確認が必要な結論はどれか。
      > アラートのトリアージ、攻撃調査、検出の開発、脅威インテリジェンスの適用を行う。エージェントの結論で行動する前に、証拠と偽陰性リスクを確認する。
    - グリーン：優先付けと修復 {#green-team}
      > Source: [エージェント型セキュリティの責任と修復フロー](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
      > Talk: 優先付けした検出結果を、担当者と明確な検証基準を持つ作業に変える。
      > Talk: タスクを完了扱いにするだけでなく、リスク低減をどう証明するか。
      > 態勢改善を優先付けし、責任ある担当者へ修復を割り当てる。検証または文書化されたリスク判断の後にのみ作業を終了する。

## Connections

- [移植性と撤退戦略](#portability-exit) -> [ガバナンスのライフサイクル](#governance-lifecycle) : プラットフォーム依存と撤退判断に責任を持ち定期的に再評価する
  > Why: 撤退の選択肢には業務責任者、受容した依存、費用、必要な移行期間がある。契約、義務、ワークロード設計、利用可能な移行先が変わればガバナンスで再検討する。調達時の文言だけでは実行可能な撤退を示さない。
  > Source: [リスクベースの移植性判断と継続的な検証](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/sovereign-business-continuity/overview)
  > Source: [ガバナンスの監視と再評価](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/monitor-cloud-governance)
- [移植性と撤退戦略](#portability-exit) -> [DevSecOps](#devsecops) : 代替展開を再現可能でレビュー・テスト済みにする
  > Why: 移植性には、移植可能なソースコードだけでなく、展開可能な成果物、明示的なプラットフォームとの結合、移行先で動くセキュリティ制御が必要。環境固有の展開経路を配信フローでバージョン管理・テストする。コンテナーをビルドするだけのパイプラインは利用可能な代替サービスを証明しない。
  > Source: [適応型アプリケーションの契約と対象固有の展開手順](https://learn.microsoft.com/en-us/azure/architecture/solution-ideas/articles/adaptive-apps)
  > Source: [安全な展開ゲートと検証](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
- [ガバナンスのライフサイクル](#governance-lifecycle) -> [ポリシーの適用](#policy-enforcement) : 設計、展開、証拠、例外、廃止を通じて制御を運用する
  > Why: 強制適用は制御の一生の一段階。拒否ポリシーにも責任者、テスト済みの動作、展開承認、結果の監視、例外処理、変更・廃止の時期の判断が必要。
  > Source: [ガバナンスの監視と改善の責任](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/monitor-cloud-governance)
- [ガバナンスのライフサイクル](#governance-lifecycle) -> [規制と標準](#regulations) : 義務と業務リスクの変更時に制御を再評価する
  > Why: 規制と内部標準は要件を提供し、ライフサイクルはそれを責任者のいる制御と証拠に変える。義務や業務用途が変われば想定を再確認する。過去の技術的準拠結果は永久の法的保証ではない。
  > Source: [ガバナンスリスクと制御の有効性の再評価](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/monitor-cloud-governance)
- [Policy-as-code](#policy-as-code) -> [Azure Policy](#azure-policy) : バージョン管理された定義、割り当て、除外を適用基盤に配信する
  > Why: Policy-as-code はポリシーリソースの作成、レビュー、テスト、昇格方法を管理する。Azure Policy は展開済みリソースを評価・適用する。JSON ファイルを Git に保存するだけでは、ガードレールの有効化や既存リソースの修正にはならない。
  > Source: [Azure Policy as Code の作成、テスト、修復、展開フロー](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
- [Policy-as-code](#policy-as-code) -> [DevSecOps](#devsecops) : ガードレール自体にエンジニアリングの規律を適用する
  > Why: ポリシー変更は本番展開を阻止したりリソースを変更したりし得る。バージョン管理、相互レビュー、代表的テスト、段階的昇格がリスクを減らす。アプリのパイプラインも自らのインフラの準拠を評価できる。
  > Source: [展開フローへのポリシー評価の統合](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
- [Policy-as-code](#policy-as-code) -> [GitHub Actions](#github-actions) : レビュー済みポリシーのテストと段階展開を自動化する
  > Why: GitHub ワークフローはレビュー済み変更後に、ポリシーリソースのスクリプト化されたチェックと展開を実行できる。展開 ID に必要な範囲だけを与え、検証と本番承認を分離する。特定のリポジトリ テンプレートは必須ではない。
  > Source: [一元化されたポリシー展開フローに関する Microsoft のガイダンス](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
- [Policy-as-code](#policy-as-code) -> [Azure Pipelines](#azure-pipelines) : ポリシーの検証、承認、展開に CI/CD ゲートを使う
  > Why: Azure Pipelines は自動チェックと昇格ゲートで同じ Policy-as-code ライフサイクルを調整できる。パイプラインは配信手段でありポリシーエンジンではない。その ID と承認権限もガバナンス境界の一部。
  > Source: [ポリシー検証と Azure Pipelines の統合](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
- [コンテキストに応じたアクセス](#conditional-access) -> [Microsoft Entra ID](#entra-id) : Conditional Access は Entra ID の機能
  > Why: 認証は誰がサインインするかを確認し、Conditional Access は現在の条件でそのサインインがリソースへ到達してよいか判断する。これらは一つの ID 制御プレーンの一部であり、無関係な二製品ではない。
  > Source: [Conditional Access のシグナル、判断、適用](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)
- [コンテキストに応じたアクセス](#conditional-access) -> [Microsoft Intune](#intune) : デバイスのコンプライアンスをアクセスポリシーの判断材料にできる
  > Why: Intune は管理デバイスの準拠を評価し、Entra はその状態をアクセス判断に使える。関連する準拠と Conditional Access のポリシーを構成した場合にのみ、デバイス管理の結果がアクセスゲートになる。
  > Source: [Intune と Conditional Access の統合](https://learn.microsoft.com/en-us/intune/intune-service/protect/conditional-access)
- [最小特権](#least-privilege) -> [過剰共有の削減](#access) : データ権限に原則を適用する
  > Why: アシスタントはユーザーがすでに読む権限を持つコンテンツを提示できる。したがって過剰なコンテンツ権限の削減は、AI フィルターに基礎アクセスモデルの修復を期待するのでなく、データに最小特権を適用すること。
  > Source: [SharePoint Advanced Management のアクセス ガバナンス](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
- [ワークロード ID](#workload-identities) -> [Azure Key Vault](#key-vault) : 対応する場合はシークレット不要のアクセスを優先し残るシークレットを保護する
  > Why: ワークロード ID は埋め込みパスワードなしで対応リソースに認証できる。Key Vault は引き続き必要なシークレット、キー、証明書を保護する。Key Vault 自体へのアクセスも認可が必要。
  > Source: [Key Vault の認証とアクセスモデル](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)
- [ワークロード ID](#workload-identities) -> [Microsoft Entra Agent ID](#agent-id) : アプリケーション ID と専用のエージェント ID を区別する
  > Why: エージェントにはマシン認証に加え、固有の所有責任とガバナンスが必要。すべてのサービス プリンシパルが自動的に統制されたエージェントになると想定せず、基盤のワークロード ID と対応する Agent ID 統合を比較する。
  > Source: [Agent ID の ID フレームワークとプラットフォーム統合](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [ID への攻撃](#identity-attacks) -> [Microsoft Entra ID Protection](#id-protection) : ID 脅威検出とサインインリスク制御を組み合わせる
  > Why: 資格情報悪用の調査と、リスクのあるサインインを許可するかの判断は攻撃の異なる段階に対応する。すべての検出が自動的にアクセスポリシーを起動すると想定せず、ID の検出とユーザー・サインインリスクを相関させる。
  > Source: [Identity Protection のリスク検出と修復](https://learn.microsoft.com/en-us/entra/id-protection/overview-identity-protection)
- [エンドポイント](#endpoints) -> [コンテキストに応じたアクセス](#conditional-access) : 対応するデバイスリスクのシグナルをアクセス判断に使える
  > Why: エンドポイント保護は感染デバイスの駆除だけではない。対応する Defender、Intune、Entra 構成ではデバイスリスクが準拠に影響し、業務アプリへのアクセスにも影響できる。
  > Source: [Conditional Access におけるデバイス コンプライアンス](https://learn.microsoft.com/en-us/intune/intune-service/protect/conditional-access)
- [SaaS と OAuth アプリ](#saas-security) -> [Microsoft Entra ID Governance](#id-governance) : アプリへのアクセスと利用権のライフサイクルを確認する
  > Why: ユーザー、所有者、業務要件が変わるため SaaS アプリは導入後もリスクになり得る。アクセスレビューとライフサイクルのプロセスはアプリ脅威監視を補完するが、悪意あるアプリ動作の調査を置き換えない。
  > Source: [ID ガバナンスのアクセスとライフサイクル機能](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)
- [過剰共有の削減](#access) -> [Microsoft Entra ID Governance](#id-governance) : 利用権レビューとコンテンツ権限を連携させる
  > Why: グループ所属とアプリ利用権は大量のコンテンツへのアクセスを与え得る。サイト・共有権限とともに利用権を確認する。ID のアクセスレビューだけではコンテンツ共有リンクの完全なスキャンにならない。
  > Source: [ID ガバナンスとアクセスレビュー](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)
  > Source: [SharePoint のコンテンツ アクセス ガバナンス](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
- [検出と分類](#classification) -> [Microsoft Purview DLP](#dlp) : 分類をコンテンツ認識型の保護ポリシーに反映する
  > Why: DLP には重要情報を識別する方法が必要。機密情報の種類、ラベル、その他の対応条件はデータ分類の判断を、活動への警告、監査、制限が可能なポリシーに変える。
  > Source: [DLP の分類とポリシー条件](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
- [機密データの露出](#ai-data-exposure) -> [Microsoft Purview DLP](#dlp) : 対応する AI データ損失制御を適用する
  > Why: AI 利用で機密データを見つけるだけでは開示を止められない。リスクのある操作を対応する DLP の場所と適用機能に対応付け、すべてのプロンプトが対象と想定せずポリシーをテストする。
  > Source: [Purview の AI データ セキュリティの対応範囲](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)
- [機密データの露出](#ai-data-exposure) -> [Microsoft Purview Information Protection](#information-protection) : 機密コンテンツにラベルと保護を使う
  > Why: ラベルは元コンテンツの機密性を表し、対応する体験に保護設定を引き継げる。権限整理と DLP を補完するが、すべての AI 対話を自動的に安全にするわけではない。
  > Source: [情報保護のラベルと保護機能](https://learn.microsoft.com/en-us/purview/information-protection)
- [Copilot 向けのデータ準備](#copilot-readiness) -> [SharePoint Advanced Management](#sam) : 過剰共有とコンテンツの無秩序な増加を減らす
  > Why: Copilot は手動で見つけにくかったコンテンツを発見して既存のアクセス問題を顕在化させ得る。準備をモデル構成の作業とせず、導入前にサイトアクセス、所有責任、古いコンテンツを確認する。
  > Source: [SharePoint Advanced Management の機能](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
- [Copilot 向けのデータ準備](#copilot-readiness) -> [Microsoft DSPM（プレビュー）](#dspm) : データリスクとポリシーの対応範囲を評価する
  > Why: 準備作業には露出データと保護不足の証拠が必要。対応する DSPM の分析情報が優先付けを支援する。ダッシュボードを完全な対応範囲と同一視せず、プレビューの体験、データソース、権限を検証する。
  > Source: [Data Security Posture Management の範囲と分析情報](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
- [コンテンツのライフサイクル](#ai-content-lifecycle) -> [保持と整理](#legacy-data) : 責任ある保持判断で古いコンテンツを減らす
  > Why: 古いコンテンツは AI 回答を悪化させ、発見可能な機密情報を増やし得る。保持と削除は業務・法的要件に従う必要があるため、無差別な削除ではなく責任ある判断が必要。
  > Source: [Data Lifecycle Management の保持と削除](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)
- [AI 利用の検出](#discover-ai-use) -> [Microsoft Defender for Cloud Apps](#mdca) : 対応する AI と SaaS の利用を検出・評価する
  > Why: AI サービスもユーザー、リスク属性、データフローを持つクラウドアプリ。クラウドアプリ検出はインベントリとリスク評価の出発点を提供するが、すべてのプロンプトやローカルモデルを可視化しない。
  > Source: [Defender for Cloud Apps の検出とアプリリスク](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)
- [AI 利用の検出](#discover-ai-use) -> [Microsoft Defender for Endpoint](#mde) : 対応するエンドポイント シグナルでクラウドアプリ検出を充実させる
  > Why: リモートユーザーは企業プロキシを通らない場合がある。対応する Endpoint と Cloud Apps の統合はデバイス側の検出シグナルを提供できるが、導入と構成に依存し、万能なプロンプト検査ではない。
  > Source: [Defender for Endpoint と Cloud Apps の統合](https://learn.microsoft.com/en-us/defender-cloud-apps/mde-integration)
- [AI 利用の検出](#discover-ai-use) -> [Microsoft DSPM（プレビュー）](#dspm) : 対応する AI 活動と機密データの露出を確認する
  > Why: AI サービスへの接続を知ることと、機密情報の露出を知ることは異なる。利用検出と対応するデータ セキュリティの分析情報を組み合わせ、実際に対象となるユーザー、場所、活動種別を確認する。
  > Source: [DSPM のデータと活動リスクの分析情報](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
- [AI 利用の検出](#discover-ai-use) -> [Microsoft Entra Internet Access](#entra-internet-access) : 取得トラフィックとクラウドアプリ カタログから AI アプリ利用を検出する
  > Why: 転送されたネットワーク トラフィックは承認済みアプリの棚卸しにない AI サイト、モデル API、既知のリモート MCP サービスを示し得る。カタログベースの検出はアプリ利用を示し、プロンプトのペイロードが復号されたことを意味しない。
  > Source: [Global Secure Access のシャドー AI 検出](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
- [トラフィックとプロンプトの検査](#ai-traffic-inspection) -> [Microsoft Entra Internet Access](#entra-internet-access) : 必要な転送と TLS 構成で対応するプロンプトとリモート MCP トラフィックを検査する
  > Why: Generative AI Insights は宛先の棚卸しを超えて対応するプロンプトとリモート MCP の内容を扱う。範囲はトラフィック取得と検査の前提条件による。ローカルのみの MCP 活動には、この経路が検査できるネットワーク ペイロードがない。
  > Source: [Generative AI Insights の検査と制限](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)
- [トラフィックとプロンプトの検査](#ai-traffic-inspection) -> [Microsoft Purview DLP](#dlp) : 検査だけで漏えいを防ぐと想定せず可視性と対応するコンテンツ認識型データ保護を組み合わせる
  > Why: 検査は可視性を提供し、DLP は対応する機密データ操作を監査・制限すべきか判断する。保証された自動統合とせず、補完的制御としてそれぞれの対応範囲を検証する。
  > Source: [DLP の対応する場所とポリシー適用](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
- [トラフィックとプロンプトの検査](#ai-traffic-inspection) -> [Microsoft Sentinel](#sentinel) : 調査と相関分析のため対応する Generative AI Insights イベントをエクスポートする
  > Why: 調査担当者がサインイン、エンドポイント活動、インシデントと比較できれば、プロンプトや MCP イベントにコンテキストが加わる。文書化されたログ経路で対応イベントをエクスポートし、アクセス、保持、プライバシー、取り込み費用を計画する。
  > Source: [Generative AI Insights のテレメトリとエクスポート](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)
- [シャドー エージェントの検出（プレビュー）](#shadow-agent-discovery) -> [Microsoft Entra Internet Access](#entra-internet-access) : 取得したネットワーク トラフィックから対応するエージェント活動を検出する
  > Why: 未知のエージェントも識別可能なネットワーク活動を残す場合がある。Global Secure Access は対応種別や未分類のエージェント型トラフィックを検出できるが、観測範囲はクライアント、基盤、TLS、統合の前提条件で決まる。
  > Source: [AI エージェント検出の前提条件と対応範囲](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery)
- [シャドー エージェントの検出（プレビュー）](#shadow-agent-discovery) -> [Microsoft Defender for Endpoint](#mde) : 対応するエンドポイント検出シグナルでネットワークのエージェント検出を補完する
  > Why: ネットワーク観測は宛先とやり取りを示し、エンドポイント観測はデバイスとプロセスのコンテキストを提供する。対応シグナルを照合してシャドー エージェントを調査する。どちらの単独ソースも完全なインベントリを保証しない。
  > Source: [ネットワークとエンドポイントのエージェント検出の役割](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery)
- [シャドー エージェントの検出（プレビュー）](#shadow-agent-discovery) -> [エージェントのインベントリとガバナンス](#agent-inventory-governance) : 観測したエージェントと承認済みの所有責任・登録を照合する
  > Why: 利用中のエージェントが見えても、所有者や権限が承認済みとは限らない。検出活動とレジストリを比較し、調査、ブロック、廃止、オンボーディングを判断する。
  > Source: [エージェント レジストリの所有責任、状態、ライフサイクル](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)
- [シャドー エージェントの検出（プレビュー）](#shadow-agent-discovery) -> [Microsoft Agent 365](#agent-365) : 統合エージェント ビューで対応するネットワークとエンドポイントの検出を確認する
  > Why: 統合ビューは管理者が検出活動と管理エージェントの記録を関連付けるのを助ける。可視インベントリは対応検出ソースと統合による。ビューにないことはエージェント不存在の証拠ではない。
  > Source: [AI エージェント検出と統合エージェント ビュー](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery)
- [AI アクセスの管理](#govern-ai-access) -> [Microsoft Entra Internet Access](#entra-internet-access) : 対応するインターネット アクセス ポリシーを適用する
  > Why: 企業サインインと統合されていないアプリでも、ネットワーク制御で到達可能な AI 宛先を制限できる。この適用経路を通るのは取得トラフィックだけなので、転送、例外、管理対象外デバイスの不足を確認する。
  > Source: [Global Secure Access のアーキテクチャとトラフィック取得](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)
- [AI アクセスの管理](#govern-ai-access) -> [Microsoft Entra ID](#entra-id) : Entra 統合 AI アプリのユーザー サインインと同意を管理する
  > Why: Entra 統合 AI アプリは企業のサインインと権限ガバナンスに参加できる。個人 AI アカウント、任意の API キー、テナントの ID プロバイダーを使わないツールを自動制御するわけではない。
  > Source: [Entra の ID とアクセス機能](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
- [AI アクセスの管理](#govern-ai-access) -> [Microsoft Defender for Cloud Apps](#mdca) : アプリリスクを評価し対応するアプリ制御を適用する
  > Why: 許可・ブロックの判断にはアプリのリスクと実利用を考慮すべき。Cloud Apps は検出と対応制御を追加するが、利用可能な適用手段はアプリと統合で異なる。
  > Source: [Cloud Apps のリスク評価と保護機能](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)
- [AI アクセスの管理](#govern-ai-access) -> [Power Platform のデータポリシー](#power-platform-policies) : 対応する Copilot Studio コネクタ利用を制限する
  > Why: 承認済みエージェントでも不適切なコネクタの組み合わせからデータを露出させ得る。Power Platform のデータポリシーは対応コネクタとデータ境界を管理し、エージェントが行い得るすべてのネットワーク要求を検査するものではない。
  > Source: [Power Platform のデータポリシーとコネクタ境界](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)
- [エージェントのインベントリとガバナンス](#agent-inventory-governance) -> [Microsoft Entra Agent ID](#agent-id) : 責任ある ID と対応するアクセス・ライフサイクル制御でエージェントをオンボードする
  > Why: レジストリは管理対象のエージェントを示し、統制された ID は操作の認証と認可を提供する。ID ベースの保護を期待する前に、対応する統合でオンボードする。
  > Source: [Agent ID の ID、セキュリティ、ガバナンス](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [エージェントのインベントリとガバナンス](#agent-inventory-governance) -> [AI ガバナンス](#ai-governance) : 登録とアクセス判断をリスク審査・承認に合わせる
  > Why: 登録は運用記録であり完全なリスク承認ではない。所有責任、目的、データアクセス、ライフサイクルの証拠で許容できるエージェントと重大変更の審査担当を決める。
  > Source: [Agent 365 のガバナンスと管理責任](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
- [Microsoft Agent 365](#agent-365) -> [Microsoft Entra Agent ID](#agent-id) : エージェントのインベントリ・制御プレーンと ID フレームワークを区別する
  > Why: Agent 365 は棚卸しとガバナンスの体験を統合し、Entra は対応するエージェント ID とアクセス保護を提供する。両者は補完的。管理対象外エージェントの発見はすべての ID 制御が適用済みであることを意味しない。
  > Source: [Agent 365 の管理、ガバナンス、セキュリティの柱](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
- [エージェント トラフィックの封じ込め](#agent-traffic-containment) -> [Microsoft Entra Internet Access](#entra-internet-access) : 全エージェントへの対応を想定せず対応する統合でネットワーク制御を適用する
  > Why: Copilot Studio 統合は選択したコネクタのトラフィックをネットワーク適用経路へ流す。文書化された除外は重要。この経路は現在 Conditional Access 連動プロファイルでなく、ベースライン セキュリティ プロファイルを使う。
  > Source: [Copilot Studio のネットワーク制御と非対応経路](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-secure-web-ai-gateway-agents)
- [エージェント トラフィックの封じ込め](#agent-traffic-containment) -> [実行時のガードレール](#guardrails) : ネットワーク適用とアプリ認可・ツール利用制御を組み合わせる
  > Why: ネットワークルールは未承認宛先への到達を防げるが、許可宛先でのすべての操作の適切さは判断できない。リソース認可と重大なツール操作の承認を別の実行時境界として維持する。
  > Source: [Agent Grid のネットワーク適用範囲](https://learn.microsoft.com/en-us/azure/agent-grid/overview)
  > Source: [エージェント ID とアクセス認可](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [Azure Agent Grid（限定プレビュー）](#agent-grid) -> [Azure AI Content Safety](#content-safety) : Grid に接続された Content Safety リソースで対応する Prompt Shields 検査を構成する
  > Why: Agent Grid は顧客所有の Content Safety リソースで、登録ワークロードの外から対応コンテンツ検査を適用できる。プレビュー範囲と構成を確認する。この接続は Entra Agent ID との統合を意味しない。
  > Source: [Agent Grid の検査、ID、プレビューの制限](https://learn.microsoft.com/en-us/azure/agent-grid/overview)
- [プロンプト インジェクション](#prompt-injection) -> [Azure AI Content Safety](#content-safety) : Prompt Shields は対応する攻撃パターンを検出する
  > Why: 悪意ある指示はユーザープロンプトや取得コンテンツから届き得る。Prompt Shields は対応パターンの検出を助けるが、検出サービスはすべてのプロンプト インジェクションの認識や安全な封じ込めを保証しない。
  > Source: [Prompt Shields の攻撃検出の概念](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection)
- [プロンプト インジェクション](#prompt-injection) -> [ツール利用の承認](#tool-approvals) : 悪意ある指示がエージェントに影響した場合の結果を制限する
  > Why: 敵対的指示の一部は検出を回避すると想定する。独立した認可チェックと重大ツールへの人の承認は、危険な操作が提案された際の影響範囲を減らす。モデルの意欲は許可ではない。
  > Source: [Agent ID の認可とガバナンス](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [有害コンテンツ](#harmful-content) -> [Azure AI Content Safety](#content-safety) : 対応する入力・出力の安全性チェックを適用する
  > Why: モデルがコンテンツを受け取る前と、応答がユーザーに届く前の両方でチェックが必要な場合がある。シナリオに対応する分類器としきい値を選び、誤検知と有害コンテンツの見逃しを評価する。
  > Source: [Content Safety の分類器と対応機能](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
- [ツール利用の承認](#tool-approvals) -> [最小特権](#least-privilege) : 認可はエージェントが実際に変更できる範囲を制限する
  > Why: 承認は特定の操作を進めるべきかを答え、最小特権は ID がそもそも実行できる操作を制限する。誤承認で不要に広い常設アクセスを与えないよう両方を使う。
  > Source: [ゼロ トラストの最小特権原則](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview)
- [エージェント ID](#agent-identity) -> [Microsoft Entra Workload ID](#workload-id) : 基礎となるアプリケーション ID パターンを確認する
  > Why: エージェントはリソーストークン取得にアプリ ID を使うことが多い。委任とアプリケーションアクセス、資格情報処理を理解し、これらの基礎パターンと追加のエージェント固有 ID・ガバナンスモデルを区別する。
  > Source: [ワークロード ID の概念](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)
  > Source: [専用エージェント ID の概念](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [エージェントの評価](#agent-evaluations) -> [バージョンとリリースの管理](#version-control) : 重要な変更後に回帰テストを再実行する
  > Why: プロンプト、モデル、検索ソース、ツールの変更は、従来のアプリコードを変えずに動作を変え得る。依存先をバージョン管理し、昇格前に代表的評価を実行し、比較とロールバック判断用に結果を保持する。
  > Source: [Foundry エージェントの評価](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
- [エージェントの評価](#agent-evaluations) -> [実行時のガードレール](#guardrails) : リリース前テストと実行時制御は補完的
  > Why: 評価は選択したテスト例での動作を示し、実行時制御は実際の要求と操作に働く。ベンチマーク合格でも認可と安全境界は必要で、ガードレールは回答品質全体を証明しない。
  > Source: [エージェント評価の範囲](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
  > Source: [実行時のコンテンツ安全機能](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
- [バージョンとリリースの管理](#version-control) -> [安全なリリース](#devops) : プロンプト、モデル、ツール、コードに配信の規律を適用する
  > Why: エージェントの構成変更もコード展開と同様にサービスを壊し得る。実行バイナリだけでなくリリース全体に、段階公開、監視、ロールバック基準を適用する。
  > Source: [安全な展開手法](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
- [AI アプリとエージェント](#ai-apps) -> [アプリケーションの回復性](#application-resiliency) : 依存先の障害と機能縮退を計画する
  > Why: モデル API、検索ストア、ID サービス、ツールは実行時の依存先。正常なモデルのエンドポイントでエージェント全体も信頼できると想定せず、タイムアウト、障害隔離、許容される機能縮退を計画する。
  > Source: [信頼性の設計原則と障害分析](https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles)
- [AI ガバナンス](#ai-governance) -> [エージェントの評価](#agent-evaluations) : 合意した品質・リスク基準に対する証拠を保持する
  > Why: 「回答に根拠が必要」などのポリシーには測定可能な受け入れ基準が必要。評価は承認判断の再現可能な証拠を提供するが、代表例と許容リスクの選択には業務責任者が責任を持つ。
  > Source: [エージェント評価の基準と結果](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
- [AI ガバナンス](#ai-governance) -> [Microsoft Entra Agent ID](#agent-id) : エージェントのアクセスと説明責任を管理する
  > Why: ガバナンスにはエージェント、所有者、許可リソースの強制可能な結び付きが必要。対応 Agent ID 統合はその ID・アクセス制御を提供し、目的や動作を自動承認するわけではない。
  > Source: [Agent ID のガバナンスと ID 保護](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [EU AI 法](#eu-ai-act) -> [AI ガバナンス](#ai-governance) : 法的助言で適用義務を評価する
  > Why: 法的義務は組織の役割、AI システムの利用とリスク分類による。ガバナンスは責任と証拠のプロセスを提供するが、Microsoft 製品の導入だけでは法的準拠の判断にならない。
  > Source: [Microsoft の責任ある AI の資料とガバナンスの背景](https://www.microsoft.com/ai/responsible-ai)
- [GDPR](#gdpr) -> [Microsoft Purview Compliance Manager](#compliance-manager) : 適用評価と証拠を整理するが認証ではない
  > Why: プライバシー義務には技術設定だけでなく責任あるプロセスと証拠が必要。Compliance Manager は関連評価アクションと裏付け記録を整理できるが、評価完了は GDPR 準拠を認証しない。
  > Source: [Compliance Manager の評価と共同責任](https://learn.microsoft.com/en-us/purview/compliance-manager)
- [NIS2 と DORA](#nis2-dora) -> [事業継続](#business-continuity) : 適用される運用回復性の要件を確認する
  > Why: インシデントで重要サービスが停止すると、サイバーセキュリティのガバナンスと運用回復性が交わる。復旧計画、訓練、証拠は義務を支援できるが、法的範囲と業種固有要件には別評価が必要。
  > Source: [事業継続、可用性、復旧の概念](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)
- [監査と調査](#audit-investigation) -> [SIEM とハンティング](#siem-hunting) : コンプライアンス調査とセキュリティ監視は異なるフローを担う
  > Why: 監査記録は法的調査とセキュリティ調査の両方を支援し得るが、問い、保持要件、権限、ツールは異なる。SIEM を eDiscovery の代替とせず、取り込むべき対応記録を決める。
  > Source: [Purview Audit の機能と記録](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)
  > Source: [Sentinel のセキュリティ分析とハンティング](https://learn.microsoft.com/en-us/azure/sentinel/overview)
- [クラウドのセキュリティ態勢（CSPM）](#cloud-posture) -> [Azure Policy](#azure-policy) : 対応するリソース ガードレールを評価・適用する
  > Why: 態勢の検出結果はリスク構成を特定し、ポリシーは対応するリソース設定を評価、拒否、修復できる。推奨事項の発見でリソースが修正済みになるわけではないため、適切な効果と展開範囲を選ぶ。
  > Source: [Azure Policy の効果、評価、修復](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
- [クラウドのセキュリティ態勢（CSPM）](#cloud-posture) -> [データのセキュリティ態勢](#data-posture) : クラウド露出と機密データリスクのレビューを調整する
  > Why: 露出リソースに機密情報があれば影響が大きくなる。インフラ露出とデータ機密性を優先付けに組み合わせ、万能な共有ダッシュボードを想定せず、実際のコネクタと対応シグナルを確認する。
  > Source: [Defender for Cloud の態勢管理](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
  > Source: [Data Security Posture Management](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
- [ワークロード保護](#workload-protection) -> [Microsoft Defender for Cloud](#mdc) : 適切なリソース固有の保護プランを選ぶ
  > Why: CSPM は態勢を評価し、ワークロード保護は特定リソース種別への脅威に対応する。Defender for Cloud は両方を含むが、一つのプランの有効化ですべてのサーバー、コンテナー、ストレージ、データベース保護の利用権や有効化を得るわけではない。
  > Source: [Defender for Cloud の CSPM とワークロード保護プラン](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
- [Microsoft Defender for Servers](#defender-servers) -> [Microsoft Defender for Endpoint](#mde) : サーバープランはエンドポイント保護を統合できる
  > Why: クラウドサーバーも OS レベルの保護と調査が必要なエンドポイント。対応する Defender for Servers プランは Endpoint 機能を統合する。利用権、オンボーディング、対応 OS、展開設定を検証する。
  > Source: [Defender for Servers と Endpoint の統合](https://learn.microsoft.com/en-us/azure/defender-for-cloud/integration-defender-for-endpoint)
- [脆弱性管理](#vulnerability-management) -> [Microsoft Defender for Cloud](#mdc) : クラウド ワークロードの脆弱性と態勢のコンテキストを含める
  > Why: 脆弱性一覧は影響するクラウド ワークロードと露出に関連付けると対応しやすくなる。すべてを同等に緊急のパッチと扱わず、対応する Defender for Cloud 評価とコンテキストで修復を優先付けする。
  > Source: [Defender for Cloud のセキュリティ態勢とワークロード対応範囲](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
- [脆弱性管理](#vulnerability-management) -> [AI によるコードの問題発見](#ai-code-discovery) : 既知の資産脆弱性とソースコードの問題発見を区別する
  > Why: 展開資産の既知の弱点のスキャンと、ソースコードの新たな欠陥の分析は異なる証拠を調べる。両者は補完的であり、AI コードの問題発見は脆弱性の棚卸し、パッチ、検証の代替ではない。
  > Source: [AI コード セキュリティの範囲とフロー](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)
- [DevSecOps](#devsecops) -> [安全なリリース](#devops) : 通常の配信フローにセキュリティチェックを統合する
  > Why: セキュリティの検出結果は開発者が通常の配信を通じて対処できて初めてリスクを減らす。スキャンとポリシーゲートを段階展開・ロールバックと組み合わせ、修正が回避可能な本番停止を生まないようにする。
  > Source: [安全な展開ゲートと段階的な公開](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
- [DevSecOps](#devsecops) -> [Microsoft Defender for Cloud](#mdc) : DevOps 態勢と開発の検出結果をコードからクラウドへのセキュリティ コンテキストに結び付ける
  > Why: リポジトリとパイプラインの態勢は、弱点が展開ワークロードへ届いた経緯と修正担当を説明し得る。Defender for Cloud は対応 DevOps・コードからクラウドのコンテキストを追加するが、GitHub の開発者向けスキャンツールを置き換えない。
  > Source: [Defender for Cloud の DevOps セキュリティとコードからクラウドへのコンテキスト](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-devops-introduction)
- [シークレット スキャン](#secret-scanning) -> [Azure Key Vault](#key-vault) : 露出した資格情報をローテーションしシークレットの扱いを改善する
  > Why: リポジトリから漏えいシークレットを削除しても取得済みコピーは無効にならない。取り消し・ローテーション、利用調査、保存・取得の改善を行う。同じ侵害済み値をコンテナーへ移しても修復ではない。
  > Source: [Key Vault のシークレットとアプリケーションアクセス](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)
- [シークレット スキャン](#secret-scanning) -> [ワークロード ID](#workload-identities) : フェデレーションで長期の展開資格情報を減らす
  > Why: シークレット スキャンは安全でないフローに入った後の資格情報を検出する。対応ワークロード ID フェデレーションは一部の長期資格情報をそもそも保存不要にする。信頼構成とリソース権限にはなお最小特権が必要。
  > Source: [ワークロード ID の認証パターン](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)
- [API 保護](#api-protection) -> [Azure API Management](#api-management) : ゲートウェイ ポリシーは API 脅威検出を補完する
  > Why: ゲートウェイは通過トラフィックに認証、クォータ、要求処理などのポリシーを適用する。API 脅威検出は不審な動作を探す。どちらも迂回経路の保護を保証せず、API 内の認可を置き換えない。
  > Source: [API Management のゲートウェイとポリシーの概念](https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts)
- [AI の脅威検出](#ai-threat-detection) -> [Microsoft Defender for Cloud](#mdc) : 対応する AI 態勢と保護範囲を確認する
  > Why: AI ワークロードにもクラウド構成、ID、データストア、実行時の脅威がある。一般的なクラウド サブスクリプションがすべてのエージェント基盤を対象にすると想定せず、具体的な Defender for Cloud AI 保護と前提条件を確認する。
  > Source: [Defender for Cloud の対応保護機能](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
- [トークン クォータと公平性](#selective-throttling) -> [Azure API Management](#api-management) : 利用者ごとにトークン・要求ポリシーを適用する
  > Why: 一人の呼び出し元が共有モデル容量や予算を使い切り得る。呼び出し元を確実に識別し、関連モデルのトラフィックがゲートウェイを通る場合、対応するトークン・要求ポリシーで利用者間に予算を配分できる。
  > Source: [AI ゲートウェイのトークン制御と利用ポリシー](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
- [ルーティングとフォールバック](#ai-routing) -> [Azure API Management](#api-management) : 互換バックエンド間で対応 AI トラフィックをルーティングする
  > Why: ゲートウェイは対応するバックエンド選択とフェールオーバーを一元化できる。容量、API 動作、資格情報、データ処理、モデル互換性を考慮して初めてフォールバックが機能する。ルーティングだけで互換になるわけではない。
  > Source: [AI ゲートウェイのバックエンド ルーティングと回復性](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
- [ルーティングとフォールバック](#ai-routing) -> [マルチリージョン設計](#multi-regional-deployments) : 容量、動作、データ処理要件を含める
  > Why: 別リージョンの第二モデル エンドポイントは、使える容量と許容動作がある場合にのみ復旧の選択肢になる。第二の URL だけでなく、リージョン依存とデータ処理制約を復旧設計に含める。
  > Source: [マルチリージョン信頼性設計のトレードオフ](https://learn.microsoft.com/en-us/azure/well-architected/reliability/regions-availability-zones)
- [FinOps とトークンの経済性](#finops-tokenomics) -> [Azure API Management](#api-management) : 対応 AI トラフィックを計測・管理する
  > Why: トークン利用は要求数だけで見落とす消費シグナルを示す。対応ゲートウェイのテレメトリと制限をモデル価格・実請求と組み合わせる。ゲートウェイは完全な原価計算システムではない。
  > Source: [AI ゲートウェイのトークン監視とガバナンス](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
- [費用の可視化と配賦](#chargeback) -> [Application Insights](#application-insights) : 利用者タグ付きテレメトリをコスト配分の入力に使う
  > Why: テレメトリのテナント、アプリ、利用者 ID は使用量の発生元を説明できる。これらの軸を明示的に設計し、請求と共通費用と照合する。テレメトリは正確な請求書を自動生成しない。
  > Source: [Azure Monitor のテレメトリと分析](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
  > Source: [コスト配分の概念とルール](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/allocate-costs)
- [AI の可観測性](#ai-observability) -> [エージェントの評価](#agent-evaluations) : 観測した失敗で代表的なテストケースを改善する
  > Why: 本番トレースは実験室のテストセットで見逃す実際の質問、ツール失敗、境界ケースを示す。適切でプライバシー確認済みの例を回帰ケースにし、インシデントの学びを将来のリリースに生かす。
  > Source: [代表例による Foundry エージェントの評価](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
- [Application Insights](#application-insights) -> [Azure Monitor](#azure-monitor) : Application Insights は Azure Monitor の一部
  > Why: Application Insights は広範な Azure Monitor 基盤内でアプリ中心のテレメトリを提供する。アプリのトレースと基盤監視を無関係な製品とせず、遅いエージェント要求を依存先とインフラに関連付ける。
  > Source: [Azure Monitor のアーキテクチャと Application Insights](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
- [Azure ランディング ゾーン](#azure-landing-zone) -> [ネットワーク保護](#network-protection) : ネットワークとセキュリティの基盤を確立する
  > Why: ランディング ゾーンは個々のワークロード導入前に共通ネットワーク構成、責任、セキュリティ境界を定める。チームにはなおシナリオ固有の制御が必要で、ガイダンス採用だけで全トラフィック経路が安全になるわけではない。
  > Source: [ランディング ゾーンのセキュリティ設計領域](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/security)
- [Azure ランディング ゾーン](#azure-landing-zone) -> [Azure Policy](#azure-policy) : 基本のガバナンス制御を実装する
  > Why: 適切な範囲でポリシー イニシアチブが対応リソース要件を評価・適用すると、アーキテクチャ標準が再現可能になる。正当なワークロード展開を予期せず阻止しないよう、割り当てと除外を慎重に段階適用する。
  > Source: [Azure Policy の範囲、イニシアチブ、効果](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
- [Azure Well-Architected Framework](#well-architected) -> [復旧目標](#recovery-objectives) : 信頼性設計を業務上の重要度に合わせる
  > Why: 復旧時間と許容データ損失は設計と費用を決める業務判断。Well-Architected の信頼性ガイダンスで、提案する冗長性、バックアップ、復旧の方針が目標を満たせるか検討する。
  > Source: [ディザスター リカバリー計画と復旧目標](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)
- [バックアップと復元](#backups) -> [PaaS データのレプリケーション](#data-replication) : 履歴復旧とレプリケーションは異なる障害に対処する
  > Why: 複製は別コピーを最新に保てるが、不要な削除や破損も複製する。バックアップは履歴復元の復旧ポイントを残す。複製をバックアップと呼ばず、障害シナリオに応じて両方を選ぶ。
  > Source: [可用性、レプリケーション、ディザスター リカバリーの違い](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)
- [不変の復旧ポイント](#immutable-backups) -> [Azure Backup](#azure-backup) : 対応するバックアップ保護制御を構成する
  > Why: 攻撃者や管理者が復旧ポイントを削除するとバックアップの有用性が下がる。対応する不変コンテナーの制御は破壊的変更を制限する。依存する前に有効化、ロック動作、保護ワークロードの対応を理解する。
  > Source: [Azure Backup の不変コンテナーの動作](https://learn.microsoft.com/en-us/azure/backup/backup-azure-immutable-vault-concept)
- [ID の復旧](#identity-recovery) -> [ID とアクセス](#identity-access) : 緊急アクセスを維持し ID の依存先を復旧する
  > Why: 復旧ツールはインシデントに影響された同じ ID システムを必要とすることが多い。緊急アクセスと対応 ID オブジェクトの復元を計画し、通常認証が障害時に使える権限と依存先をテストする。
  > Source: [Entra Backup and Recovery の範囲](https://learn.microsoft.com/en-us/entra/backup/overview)
- [ディザスター リカバリー](#disaster-recovery) -> [復旧目標](#recovery-objectives) : 合意した RTO と RPO に応じ復旧パターンを選ぶ
  > Why: フェールオーバー図は復旧の確約ではない。検出時間、判断時間、復元手順、達成可能なデータ復旧を、主要アプリ外の依存先も含め業務の RTO・RPO と比較する。
  > Source: [業務目標を中心とするディザスター リカバリー設計](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)
- [復旧訓練](#recovery-exercises) -> [Azure Backup](#azure-backup) : バックアップ ジョブ成功だけに頼らず復元をテストする
  > Why: ジョブ成功は復旧ポイント作成を証明するが、時間内のサービス復元を証明しない。復元を訓練し、データ整合性、アクセス、依存先、実測復旧時間を検証する。
  > Source: [Azure Backup の復旧機能](https://learn.microsoft.com/en-us/azure/backup/backup-overview)
  > Source: [信頼性のテスト戦略](https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy)
- [復旧訓練](#recovery-exercises) -> [Azure Site Recovery](#site-recovery) : 対応するフェールオーバーとフェールバックを検証する
  > Why: 複製の正常性はフェールオーバー後のアプリ動作を検証しない。訓練自体から本番を保護しながら、対応 Site Recovery 計画、ネットワーク・ID 依存、通常運用への復帰経路をテストする。
  > Source: [Site Recovery のレプリケーションと復旧計画](https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-overview)
- [マルチリージョン設計](#multi-regional-deployments) -> [Azure Front Door](#front-door) : 適切な場合に正常な配信元へ HTTP トラフィックを送る
  > Why: 停止時、ユーザーには正常なリージョンのアプリへの到達経路が必要。Front Door は配信元正常性で対応 HTTP トラフィックをルーティングできるが、アプリと状態を持つ依存先自体が対象リージョンで提供可能である必要がある。
  > Source: [Front Door のグローバル ルーティングと配信元正常性](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-overview)
- [ネットワーク保護](#network-protection) -> [アプリケーションの回復性](#application-resiliency) : ネットワーク制御は機密性だけでなく可用性も保護できる
  > Why: 悪用トラフィックの除去はサービス容量を守るが、過剰な制限や利用不能な制御は正当な要求も中断し得る。セキュリティ経路を、障害時動作と運用責任も含むサービス依存先として設計・テストする。
  > Source: [Azure のネットワーク セキュリティ アーキテクチャ](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
  > Source: [信頼性の設計原則](https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles)
- [Azure Front Door](#front-door) -> [Azure Web Application Firewall](#waf) : Front Door は Web トラフィック保護に WAF を利用できる
  > Why: グローバルなアプリ入口は対応 Web トラフィックの検査にも有用。Front Door WAF ポリシーはその経路を通る要求を保護する。配信元アクセスとアプリ認可には個別の制御が必要。
  > Source: [Front Door の Web Application Firewall](https://learn.microsoft.com/en-us/azure/web-application-firewall/afds/afds-overview)
- [Azure DDoS Protection](#ddos) -> [事業継続](#business-continuity) : 対応するネットワーク層のサービス拒否リスクを減らす
  > Why: ネットワーク容量が圧迫されると全コンポーネントが正常でもサービスは利用不能になる。DDoS 緩和は対象リソースの継続性を支えるが、アプリ層保護、容量計画、復旧訓練の代替ではない。
  > Source: [Azure DDoS Protection の機能と対象リソース](https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-overview)
- [攻撃の相関分析](#correlate-attacks) -> [Microsoft Sentinel](#sentinel) : Defender インシデントと広範なセキュリティ テレメトリを組み合わせる
  > Why: 攻撃はメール、ID、エンドポイント、クラウドリソース、非 Microsoft システムを横断し得る。対応 XDR 統合は Defender インシデントを広範な SIEM フローに取り込む。コネクタ、重複、権限、責任を明示的に計画する。
  > Source: [Defender XDR と Sentinel の統合](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
- [Microsoft Defender XDR](#defender-xdr) -> [Microsoft Defender for Endpoint](#mde) : オンボード済みエンドポイントのシグナルを相関させる
  > Why: デバイスの不審プロセスは大きな攻撃の一段階かもしれない。対応・オンボード済みの範囲のみでエンドポイントのシグナルは領域横断のインシデントを充実させる。相関は組織の全デバイスが保護済みであることを意味しない。
  > Source: [Defender XDR の領域横断の検出と対応](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender)
- [Microsoft Defender XDR](#defender-xdr) -> [Microsoft Defender for Office 365](#defender-office) : 対応するメールとコラボレーションのシグナルを相関させる
  > Why: フィッシングメールは資格情報窃取とエンドポイント侵害に先行し得る。対応する検出と他領域の相関は、各アラートを個別終了するのでなく攻撃の追跡を助ける。
  > Source: [Defender XDR の接続されたセキュリティ領域](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender)
- [Microsoft Defender XDR](#defender-xdr) -> [Microsoft Defender for Identity](#defender-identity) : 対応する ID 脅威シグナルを相関させる
  > Why: ID 侵害は別々のホスト・アクセスイベントを結び付け得る。Defender for Identity は対応する ID 検出を XDR 調査に提供し、範囲はセンサー、構成、対応 ID 環境で決まる。
  > Source: [Defender XDR の ID と領域横断の調査](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender)
- [Microsoft Defender XDR](#defender-xdr) -> [Microsoft Defender for Cloud Apps](#mdca) : 対応する SaaS 脅威シグナルを相関させる
  > Why: 攻撃者は侵害アカウントから SaaS アプリやクラウドデータへ移動できる。対応 Cloud Apps シグナルは XDR に攻撃のその部分を追加するが、アプリ検出とアクセス ガバナンスは別のタスク。
  > Source: [Defender XDR のクラウドアプリ セキュリティ統合](https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender)
- [対応の自動化](#response-automation) -> [Microsoft Sentinel](#sentinel) : セキュリティ フローから対応する自動化とプレイブックを起動する
  > Why: 反復する調査・対応手順は Sentinel ルールを契機にプレイブックで実装できる。範囲限定の権限、重大操作の承認、実行証拠を使う。自動化の誤りは手動より速く広がり得る。
  > Source: [Sentinel の自動化ルールと Logic Apps プレイブック](https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks)
- [露出の優先付け](#exposure-prioritization) -> [クラウドのセキュリティ態勢（CSPM）](#cloud-posture) : クラウドの検出結果をリスク優先付けに組み込む
  > Why: 構成ミスの緊急度は周囲の資産、経路、業務影響による。対応する態勢結果を露出の議論に取り込み、スコア最大化だけでなく重大な攻撃機会を修正する。
  > Source: [Security Exposure Management のリスク コンテキスト](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)
- [露出の優先付け](#exposure-prioritization) -> [脆弱性管理](#vulnerability-management) : 資産と攻撃のコンテキストで弱点を優先付けする
  > Why: 隔離された影響の小さい資産の重大脆弱性と、重要システムの到達可能な弱点は緊急度が異なり得る。対応する露出コンテキストを脆弱性の証拠、責任、修復可能性と組み合わせる。
  > Source: [Security Exposure Management の優先付け](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)
- [Codename MDASH（プレビュー）](#mdash) -> [Microsoft Security Exposure Management](#exposure-management) : 対応する露出管理フローでコードの検出結果を確認する
  > Why: コードの結果は責任ある修復を伴う露出フローに入ると有用になる。MDASH は独自の対応範囲とアクセス条件を持つプレビューのままであり、誰でも利用できるコードスキャンと位置付けない。
  > Source: [AI コード セキュリティの提供状況と露出フロー](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)
- [レッド：露出の発見](#red-team) -> [Microsoft Perception](#perception) : 対応する露出発見エージェントのフローを調整する
  > Why: エージェント支援の発見は露出特定を助けるが、明示的な認可範囲に留める必要がある。プラットフォームの提供状況と、個別発見エージェントの提供、権限、検証要件を区別する。
  > Source: [エージェント型セキュリティの運用モデルと責任](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
- [ブルー：検出と調査](#blue-team) -> [Microsoft Perception](#perception) : 対応する調査・検出エージェントを調整する
  > Why: 調査エージェントは証拠を収集・関連付けできるが、アナリストは観測されたことと欠落の可能性を理解すべき。生成された結論を検証済みインシデントと同一視せず、エスカレーションと確認の手順を定める。
  > Source: [エージェント型セキュリティの監督と運用モデル](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
- [グリーン：優先付けと修復](#green-team) -> [Microsoft Perception](#perception) : 人の責任と検証で態勢改善を優先付けする
  > Why: 露出発見だけでは、誰かが修正するか正式受容するまでリスクは減らない。修復フローには担当者と変更が問題を解決した証拠が必要であり、自動終了されたタスクだけでは足りない。
  > Source: [エージェント型セキュリティの修復責任](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
- [エージェント型セキュリティ](#agentic-security) -> [ツール利用の承認](#tool-approvals) : 重大なエージェント操作を監督する
  > Why: セキュリティ エージェントはデバイス隔離、アクセス変更、制御変更の強力なツールを持つ場合がある。証拠収集と重大操作の実行を分離し、適切な認可と人の確認点を求める。
  > Source: [エージェント型セキュリティ運用モデルでの人の監督](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
- [エージェント型セキュリティ](#agentic-security) -> [露出の優先付け](#exposure-prioritization) : 発見を責任ある修復に結び付ける
  > Why: エージェントの速度は組織の修正能力を増やさず検出量を増やし得る。業務と攻撃のコンテキストで優先付け、担当割り当て、リスク低減の検証を行い、自動化でバックログだけを増やさないようにする。
  > Source: [Exposure Management のコンテキストと優先付け](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)
- [セキュリティ運用](#security-operations) -> [インシデント ランブック](#incident-runbooks) : サイバー インシデント対応とサービス復旧を連携させる
  > Why: 攻撃の封じ込めと業務サービスの復旧は、隔離が復旧トラフィックを妨げるなど衝突し得る。インシデント前に、セキュリティとサービス運用で指揮、証拠保全、復旧承認、連絡に合意する。
  > Source: [インシデント対応の責任と手順](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/incident-response)
