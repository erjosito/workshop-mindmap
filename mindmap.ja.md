<!-- English source SHA256: b7dd6d55d1c3026a667e35354340f4fc3723ce5b943876b5a9631384c950d86f -->
# セキュリティとレジリエンシー {#security-resiliency}
> Message: セキュリティとレジリエンシーは、重要サービスを保護し、攻撃や障害の際も利用可能にすることで業務への損害を減らす。
> Fact: ID・データ・アプリケーションの保護: 誰が操作でき、どの情報やサービスに到達できるかを制御する。
> Fact: 検知と対応: 脅威のシグナルを調査と連携した封じ込めにつなげる。
> Fact: 事業継続: 障害に耐える設計、保護された復旧用コピー、訓練済みのサービス復旧を組み合わせる。
> Fact: ガバナンス: セキュリティ、運用、AI 導入に共通する業務上の優先順位と責任者を定める。
> 業務サービスは、人、ID、アプリケーション、データ、インフラストラクチャに依存する。セキュリティはこれらに対する不正アクセスや悪用を減らし、レジリエンシーは依存先の障害や侵害の影響を抑える。たとえば受注システムの保護には、アカウントの悪用防止、不審な活動の検知、信頼できる受注処理を再開する手段の確保が含まれる。
>
> ID とデータの制御は、脅威対策やクラウドアプリケーションの保護と補完し合う。セキュリティ運用が調査と対応を調整し、事業継続が設計、復旧、運用手順を結び付ける。ガバナンスはこれらを業務リスクと判断責任につなげる。AI アプリケーションも ID、データ、ツールを使うため、AI セキュリティはこれらの分野を横断する。
>
> Microsoft Entra、Defender、Purview、Azure は、それぞれアクセス、脅威対策、データガバナンス、安定運用と復旧を支援する。単一製品ですべてを解決するのではなく、サービスの依存関係と復旧の受入判断まで含めた運用設計によって価値が生まれる。
> Source: [ゼロ トラストの原則とセキュリティの柱](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview)
> Source: [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/)

- ID とアクセス {#identity-access}
  > Message: ID セキュリティは人とソフトウェアに必要なアクセスを与え、侵害されたアカウントに全体の支配権を渡さない。
  > Fact: 強力な認証と Conditional Access が、接続する主体とアクセス条件を確認する。
  > Fact: 最小特権と ID ライフサイクルが、権限を現在の責任に合わせる。
  > Fact: ワークロードと外部 ID には固有の所有者とライフサイクルが必要であり、安全な接続がアプリへのアクセスにもポリシーを広げる。
  > Fact: ID の復旧が、重要サービスの復元に必要な管理アクセスを維持する。
  > ID・アクセス管理は、主体が誰か、どの条件で接続できるか、どの操作を実行できるかという三つの判断を結び付ける。強力な認証はアカウント乗っ取りを減らし、Conditional Access はアクセス条件を評価し、最小特権は正規アカウントで可能な被害を限定する。ライフサイクル管理は責任の変化に合わせて権限を調整する。
  >
  > 従業員、パートナー、顧客、ソフトウェアでは、登録や資格情報の要件が異なる。例えばデプロイサービスには、従業員の共有パスワードではなく、本番権限を限定したソフトウェア ID が必要となる。ID を認識する接続はアプリへの経路にも制御を加える。復旧体制は、セキュリティ変更とサービス復元の両方を支える管理アクセスを守る。
  > Source: [Microsoft Entra 製品ファミリ](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)

  - 強力な認証 {#strong-authentication}
    > Message: フィッシング耐性のあるサインインは、パスワードに信頼を依存させずにアカウント乗っ取りを減らす。
    > Fact: 多要素認証（MFA）はサインインを強化するが、コードや承認要求はフィッシングの対象になり得る。
    > Fact: パスキーなどのフィッシング耐性のある方法は、再利用可能な認証用シークレットより強い保護を提供する。
    > Fact: Microsoft Entra ID が認証方法を提供し、Conditional Access が適切な認証強度を要求できる。
    > Fact: 登録と復旧を保護し、強力な認証方法を弱い経路で置き換えられないようにする。
    > 多要素認証（MFA）は、複数の種類の証拠でユーザーを確認する。要素数と同様に方法も重要であり、偽のサインインページにワンタイムコードを入力すれば、アカウントが危険にさらされ得る。Microsoft は、パスキー、Windows Hello for Business、証明書ベース認証など、フィッシング耐性のある方法を推奨している。
    >
    > Microsoft Entra ID が認証方法を提供し、Conditional Access がリソースに適した認証強度を要求する。例えば特権管理にフィッシング耐性のあるサインインを要求できる。登録、紛失した認証手段の交換、アカウント復旧にも相応の本人確認が必要である。同じアカウントへの迂回路を残さないよう、従来のサインイン経路にも対処する。
    > Source: [認証方法とその強度](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-methods)

    - Microsoft Entra ID {#entra-id}
      > Message: Microsoft Entra ID は、接続されたアプリに共通の ID 基盤を提供し、サインイン保護の分散を減らす。
      > Fact: シングルサインオンが、共通の ID サービスを通じてユーザーと統合アプリを結ぶ。
      > Fact: MFA とフィッシング耐性のある方法が、サインイン時の本人確認を強化する。
      > Fact: Conditional Access が、ID とデバイスの状況をリソースへのアクセス判断に反映する。
      > Fact: 一元的な ID 管理が、入社・異動・退職に伴う一貫したアクセス変更を支える。
      > Microsoft Entra ID は、Microsoft のクラウド ID・アクセス管理サービスである。シングルサインオンにより、接続されたアプリごとに別のパスワードを管理する代わりに、共通の ID 基盤で認証できる。多要素認証（MFA）とパスキーなどのフィッシング耐性のある方法が認証を強化し、Conditional Access が個々のリソースへのアクセス要件を評価する。
      >
      > ID の一元化によりアクセス変更を連携しやすくなるが、制御の到達範囲はアプリの統合状況で決まる。アプリ内の適切なロールと権限は引き続き必要であり、ライフサイクル管理は下流のアカウントも扱う。例えば退職者の中央アクセスの削除と、独立して残るアプリアクセスの削除を連携させる。
      > Source: [Microsoft Entra の概要](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)

  - コンテキストに応じたアクセス {#conditional-access}
    > Message: コンテキストに応じたアクセスは、成功したサインインを一律に扱わず、リソースと利用状況に保護を合わせる。
    > Fact: Entra Conditional Access が、ユーザー、アプリ、場所、デバイスのシグナルをアクセス規則にまとめる。
    > Fact: 認証強度と準拠デバイスの要件が、機密リソースを適切な条件で保護する。
    > Fact: Entra ID Protection がユーザーとサインインのリスクを加え、不審なアクセスに強い制御を適用できる。
    > Fact: レポート専用での検証と緊急アクセスが、重要な管理操作を締め出さずに安全な導入を支える。
    > Conditional Access は、シグナルとアクセス要件を結ぶ Microsoft Entra ID 内のポリシーエンジンである。第 1 要素の認証後に、アクセスをブロックしたり、多要素認証、特定の認証強度、準拠デバイスなどを要求したりできる。これにより、通常の共同作業と機密性の高い管理操作を異なる条件で扱える。
    >
    > Microsoft Entra ID Protection は ID リスクのシグナルを、Intune はデバイスの準拠状態を提供できる。例えば機密アプリへのアクセスに、フィッシング耐性のある認証と準拠した管理デバイスの両方を要求できる。レポート専用の評価で適用前の影響を確認し、緊急アクセスの仕組みによって設定ミスから管理アクセスを失う危険を減らす。
    > Source: [Conditional Access によるシグナルと判断の組み合わせ](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)

    - Microsoft Entra ID Protection {#id-protection}
      > Message: Microsoft Entra ID Protection は ID 侵害の兆候を、優先度を付けた調査とリスクベースのアクセス判断につなぐ。
      > Fact: リスク検出が、漏えいした資格情報や不審なサインインなどの ID 動作を可視化する。
      > Fact: リスクのあるユーザーとサインインのレポートが、アカウント全体の懸念と個別のアクセス試行を区別する。
      > Fact: リスクベースの Conditional Access が、強い本人確認や対応する修復を要求できる。
      > Fact: 調査と対応の責任者を定め、自動評価を説明責任のある行動につなげる。
      > Microsoft Entra ID Protection は、ID ベースのリスクを検出・調査し、修復を支援する。サインインリスクは個別のアクセス試行を、ユーザーリスクは ID 自体が侵害されている可能性を扱う。レポートで根拠となる検出を確認し、注意すべきアカウントを判断できる。
      >
      > Conditional Access はこの評価を使い、強い本人確認や、安全なパスワードリセットなどの対応可能な修復を要求できる。例えば不審なサインインに対し、通常と同じ扱いではなく追加の確認を求められる。担当者は証拠を確認し、曖昧な検出を解消し、アカウントへの対応を ID 攻撃全体の調査と連携させる。
      > Source: [Entra ID Protection](https://learn.microsoft.com/en-us/entra/id-protection/overview-identity-protection)

  - 最小特権 {#least-privilege}
    > Message: 最小特権はアクセスを業務に合わせ、誤操作による被害と侵害された ID の到達範囲を抑える。
    > Fact: ロールとリソースの範囲を絞り、人とソフトウェアに業務上必要な操作と情報だけを与える。
    > Fact: 特権アクセスと Entra PIM が、管理者が強い権限を保持する時間を減らす。
    > Fact: ID ライフサイクルとアクセスレビューが、責任の変化に合わせて利用権を削除する。
    > Fact: コンテンツ権限にも同じ原則を適用し、AI アシスタントによる情報提示を含む過剰共有を減らす。
    > 最小特権では、アクセス許可の操作、リソース、期間を適切に選ぶ。認証がアクセスを求める主体を確認し、認可がその主体に可能な操作を決める。例えばデプロイ状態の確認に、本番設定の変更権限や顧客記録の読み取り権限までは必要ない。
    >
    > Microsoft Entra Privileged Identity Management（PIM）などの特権アクセス制御は常設の管理権限を減らし、ID ライフサイクル管理は異動などで不要になったアクセスを削除する。同じ原則がソフトウェア ID とコンテンツ権限にも当てはまる。アシスタントはすでにアクセス可能な文書を見つけやすくするため、元の過剰な権限を減らすことが、無関係な情報の提示範囲を直接限定する。
    > Source: [ゼロ トラスト モデルにおける最小特権](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview)

    - 特権アクセス {#privileged-access}
      > Message: 特権アクセス制御は、強力な管理権限を常時さらさず、必要なときに利用できるようにする。
      > Fact: 通常業務と特権管理を分離し、強い権限の日常的な露出を減らす。
      > Fact: ジャストインタイムの昇格で、管理アクセスの範囲と期間を限定する。
      > Fact: Entra PIM が、対応するロールに承認、MFA、理由などの有効化要件を設定できる。
      > Fact: 監査証跡と検証済みの緊急手順が、昇格したアクセスの説明責任と復旧可能性を支える。
      > 特権 ID は、セキュリティ設定、本番システム、復旧体制を変更できる。権限が有効な時間を絞ることで、悪用と誤操作の機会を減らせる。通常業務と管理操作を分けることは、昇格したセッションの目的を明確にするうえでも役立つ。
      >
      > ジャストインタイムアクセスは、恒久的な管理権限の代わりに、定めたロールを一定期間だけ有効にする。Microsoft Entra Privileged Identity Management（PIM）は、対応するロールの有効化要件と監査履歴を提供する。例えば保守作業に、承認済みで範囲を絞った昇格を利用できる。ID ライフサイクル管理が有資格者を見直し、緊急手順が通常の承認経路を使えない場合の管理操作を維持する。
      > Source: [Privileged Identity Management とジャストインタイム アクセス](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure)

      - Microsoft Entra PIM {#pim}
        > Message: Microsoft Entra PIM は、管理ロールの資格を、記録を確認できる制御された一時的な昇格に変える。
        > Fact: 有資格の割り当てにより、管理者は作業に必要なときだけ対応するロールを有効化する。
        > Fact: 有効化ポリシーで、昇格前の承認、MFA、理由を要求できる。
        > Fact: 時間制限が常設の特権を減らし、通知と監査履歴が有効化を可視化する。
        > Fact: アクセスレビューで、機密性の高い Entra と Azure のロールの資格を維持すべき人を見直す。
        > Microsoft Entra Privileged Identity Management（PIM）は、ロールを利用する資格と、その権限を実際に保持する状態を分ける。有資格の管理者は必要時に有効化を要求し、構成されたポリシーに従って一定期間だけロールを利用する。業務上の柔軟性を維持しながら、常時有効な管理権限を減らせる。
        >
        > 例えば本番保守用のロールに、理由と承認を伴う時間限定の有効化を設定できる。通知と監査履歴で所有者が昇格を確認し、アクセスレビューで元の利用権を見直す。ロールの範囲と緊急アクセスの仕組みも設計に含める。PIM の機能とライセンスは、ロールのプロバイダーと利用シナリオによって異なる。
        > Source: [Privileged Identity Management](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure)

    - ID ライフサイクル {#identity-lifecycle}
      > Message: ID ライフサイクル管理は、参加時に役立ち、異動後も適切で、離脱時には削除できるアクセスを維持する。
      > Fact: 入社時の処理で、所有責任の明確な ID と初期の職務に必要なアクセスを用意する。
      > Fact: 異動時の処理で、職歴ごとに権限を蓄積せず、不要になった利用権を置き換える。
      > Fact: 退職とゲストの期限切れに伴い、ディレクトリと下流アプリのアクセスを削除する。
      > Fact: Entra ID Governance がワークフローと定期レビューを支え、アクセスを業務上の責任に合わせる。
      > ID に必要なアクセスは時間とともに変わる。入社・異動・退職の処理は、入社日、所属変更、契約終了など信頼できる業務イベントにアクセス変更を結び付ける。特に異動時に、新しい権限を追加するだけで古い権限を削除しないと、現在の責任を超えてアクセスが広がり続ける。
      >
      > Microsoft Entra ID Governance は、ライフサイクルワークフロー、利用権管理、アクセスレビューを支援する。外部ユーザーにも責任を持つスポンサーと利用期間が必要である。例えば委託先のプロジェクト終了時には、主たるディレクトリ ID だけでなく、グループ所属と接続先アプリのアカウントにも対処する。明確な所有責任と下流への対応範囲が、ライフサイクル管理を実効的にする。
      > Source: [ID ガバナンスとアクセスのライフサイクル](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)

      - Microsoft Entra ID Governance {#id-governance}
        > Message: Microsoft Entra ID Governance は、アクセスを業務所有者が判断し、大規模に申請・確認・終了できるようにする。
        > Fact: 利用権管理が、申請、承認、期限のポリシーとともにアクセスをパッケージ化する。
        > Fact: ライフサイクルワークフローが、入社、責任変更、退職に伴うタスクを自動化する。
        > Fact: アクセスレビューで、責任者が従業員とゲストの利用権の必要性を再評価する。
        > Fact: ガバナンスの記録が、承認と削除を運用・コンプライアンス確認の証拠につなぐ。
        > Microsoft Entra ID Governance は、時間の経過に伴う ID とアクセスの判断を連携する。利用権管理はアクセスをパッケージにまとめ、申請、承認、保持のポリシーを定める。ライフサイクルワークフローは雇用イベントに伴う対応可能なタスクを自動化し、アクセスレビューは責任者に既存の割り当ての再確認を促す。
        >
        > 例えばパートナーとのプロジェクトに、無期限の許可を個別に積み重ねる代わりに、承認者と期限を持つアクセスパッケージを使える。有用なレビューには、リソースと業務上の必要性を理解する所有者が必要である。コンテンツの共有権限やアプリの動作も別途確認する。グループ所属の判断は、サイトのリンクやアプリの操作の確認を補完するものであり、代替ではない。
        > Source: [Entra ID Governance](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)

  - ワークロード ID {#workload-identities}
    > Message: ソフトウェア固有の ID と限定した権限により、人の資格情報を借りずに自動化を実行できる。
    > Fact: ワークロード ID が、アプリ、サービス、パイプラインに固有の認証と所有責任の境界を与える。
    > Fact: 対応する環境では、マネージド ID とワークロード ID フェデレーションで長期資格情報を減らせる。
    > Fact: 最小特権でソフトウェアの権限を絞り、残る資格情報は Key Vault で保護する。
    > Fact: Entra Workload ID がソフトウェア ID を扱い、Agent ID がエージェント専用の ID とガバナンスの仕組みを加える。
    > ワークロード ID は、対話的に利用する従業員ではなくソフトウェアを表す。アプリやパイプラインが、業務に合った権限を持つ独自の ID で認証できる。リソースとプラットフォームが対応する場合、マネージド ID とワークロード ID フェデレーションによって、コードやデプロイ設定に長期資格情報を埋め込む必要を減らせる。
    >
    > 例えばデプロイパイプラインには、明確な所有者と、対象環境だけにデプロイできる権限を与える。残るシークレット、キー、証明書は Key Vault で保護し、保管庫へのアクセスも認可する。エージェントもマシン ID を必要とするが、所有責任とガバナンスには Entra Agent ID の専用構造を利用する場合がある。その適用はプラットフォームの統合に依存し、サービスプリンシパルの存在だけで決まるものではない。
    > Source: [ワークロード ID とアプリケーション認証](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)

    - Microsoft Entra Workload ID {#workload-id}
      > Message: Microsoft Entra Workload ID は、散在する資格情報ではなく ID としてアプリやサービスのアクセスを管理できるようにする。
      > Fact: アプリケーションとサービスプリンシパルが、ソフトウェアとテナントごとのリソースアクセスを表す。
      > Fact: マネージド ID が、対応リソースへのアクセスで開発者による資格情報管理を不要にする。
      > Fact: ワークロード固有のアクセス・リスクポリシーが、ユーザーのサインインとは別に対応するサービスプリンシパルを扱う。
      > Fact: 所有責任と権限レビューが、アプリの変更や廃止に合わせてソフトウェアアクセスの妥当性を維持する。
      > Microsoft Entra Workload ID は、認証と認可を必要とするアプリ、サービス、コンテナーを対象とする。アプリケーションオブジェクトがアプリを定義し、サービスプリンシパルが特定のテナント内でそれを表す。マネージド ID は、開発者による資格情報の管理を不要にする特別なサービスプリンシパルである。
      >
      > このモデルは、資格情報の維持管理とリソース権限を分けて考えるのに役立つ。マネージド ID を使うサービスにも、範囲を絞ったロールと責任者が必要となる。ワークロード固有のリスク・アクセスポリシーには独自の適用範囲があり、従業員向け制御がすべて引き継がれるわけではない。エージェント ID はマシン ID の概念を基盤に、委任された権限、所有責任、自律操作の問題も扱う。
      > Source: [ワークロード ID](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)

  - 顧客とパートナー {#external-identities}
    > Message: 外部 ID の設計により、パートナーとの共同作業と顧客のアプリ利用を、両者を従業員扱いせずに実現する。
    > Fact: 企業間（B2B）コラボレーションが、パートナーに組織リソースへの管理されたアクセスを提供する。
    > Fact: 顧客 ID・アクセス管理（CIAM）が、顧客向けアプリの登録とサインインを支える。
    > Fact: Microsoft Entra External ID が、異なるテナント構成でそれぞれの利用体験に対応する。
    > Fact: スポンサー、アクセス期限、復旧手順が、登録後の外部関係も管理可能にする。
    > パートナーとの共同作業と顧客のサインインは、異なる問題を解決する。企業間（B2B）コラボレーションでは、ゲストがすでに持つ ID などを使い、選択した組織リソースに参加する。顧客 ID・アクセス管理（CIAM）は、従業員とは分離した登録、サインイン、顧客アカウントの体験を顧客向けアプリに提供する。
    >
    > Microsoft Entra External ID は両方に対応するが、テナント構成とユーザーの利用経路は異なる。例えばプロジェクトに参加する仕入先にはスポンサーと利用期間が必要であり、小売の顧客には使いやすい登録とアカウント復旧の体験が必要となる。所有責任、アクセス削除、サポートの要件は実際の関係に合わせる。
    > Source: [External ID のシナリオと ID の境界](https://learn.microsoft.com/en-us/entra/external-id/external-identities-overview)

    - Microsoft Entra External ID {#external-id}
      > Message: Microsoft Entra External ID は、業務ゲストと顧客のアクセス境界を分け、それぞれに適したサインイン体験を提供する。
      > Fact: B2B コラボレーションにより、ゲストは自身の ID で従業員用テナントの選択したリソースを利用できる。
      > Fact: 外部テナントが、顧客向けアプリとアカウントを従業員環境から分離する。
      > Fact: 顧客用ユーザーフローが、セルフサービス登録とカスタマイズしたサインインを支える。
      > Fact: ライフサイクルと認証ポリシーは、共同作業か顧客利用かというシナリオに合わせる。
      > Microsoft Entra External ID は、外部ユーザー全員に同じアカウント方式を当てはめず、複数のシナリオをまとめて扱う。企業間（B2B）コラボレーションでは、パートナーとゲストが対応する既存の ID で認証し、従業員用テナントの選択されたリソースにアクセスする。顧客 ID・アクセス管理（CIAM）は、顧客アプリとアカウントに外部テナントを使う。
      >
      > 顧客アプリでは、ユーザーフローが登録手順と対応するサインイン方法を定義し、ブランド設定で体験を調整できる。パートナーのアクセスは、招待とガバナンスの処理により所有者と期限に結び付けられる。認証、復旧、ライセンス、ライフサイクルの設計は、選択したテナント構成とシナリオに合わせる。
      > Source: [外部 ID](https://learn.microsoft.com/en-us/entra/external-id/external-identities-overview)

  - 安全なユーザー接続 {#secure-connectivity}
    > Message: ID を認識する接続により、ネットワーク上の場所を包括的な信頼とせず、必要なアプリへユーザーを接続する。
    > Fact: Security Service Edge（SSE）が、さまざまな場所で働くユーザーに ID を認識するネットワーク制御を提供する。
    > Fact: Entra Internet Access が、インターネットと SaaS への経路を保護する。
    > Fact: Entra Private Access が、広いネットワーク到達性ではなく、ポリシーに基づくプライベートアプリへのアクセスを支える。
    > Fact: トラフィックの経路設定とアプリ内の認可を、ユーザーアクセスポリシーと組み合わせて設計する。
    > Security Service Edge（SSE）は、社内ネットワークの境界だけに頼らず、クラウドサービスを通じてアクセス制御を提供する。Microsoft では、Entra Internet Access と Entra Private Access をまとめて Global Secure Access と呼ぶ。前者はインターネットと SaaS（サービスとしてのソフトウェア）の通信を、後者は社内のプライベートリソースを対象とする。
    >
    > 例えばリモートの従業員には、特定の業務アプリへのアクセスが必要でも、無関係な内部リソースへのアクセスまでは必要ない。アプリ単位のアクセスはその到達範囲を絞る。制御はサービスが取得する通信に適用され、認証されたユーザーに何を許すかはアプリ側でも判断する。ワークロード間のネットワーク保護も補完的に必要となる。
    > Source: [Global Secure Access のアーキテクチャとトラフィック取得](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)

    - Microsoft Entra Internet Access {#entra-internet-access}
      > Message: Microsoft Entra Internet Access は通信経路に ID ベースの Web 制御を置き、未承認の AI 利用を調査しやすくする。
      > Fact: セキュア Web ゲートウェイが、取得したインターネット通信に ID ベースのポリシーとコンテンツフィルターを適用する。
      > Fact: Shadow AI discovery が、利用中の AI アプリを特定し、利用状況をユーザーと宛先に結び付ける。
      > Fact: Generative AI Insights が、アプリの発見に加えて、対応するプロンプトとリモート MCP の活動を可視化する。
      > Fact: 通信の取得範囲と検査設定が、可視化されるユーザー、アプリ、エージェントの活動を決める。
      > Microsoft Entra Internet Access は、Global Secure Access のうちインターネット向けの機能である。セキュア Web ゲートウェイが、サービスを経由する通信に Web アクセスポリシーを適用する。Shadow AI discovery は通信とアプリカタログから、ユーザーがアクセスする AI サービスを示し、教育やアクセス制限が必要な箇所の判断を支援する。
      >
      > 現在プレビューの Generative AI Insights は、対応するプロンプトとリモート Model Context Protocol（MCP）通信をイベント単位で可視化する。プロンプトと MCP の内容抽出には通常 Transport Layer Security（TLS）検査が必要だが、構成済みの Copilot Studio 統合では、その TLS 検査設定なしに MCP を記録できる。ローカル MCP 通信はこのネットワーク可視性の対象外となる。エージェントの発見は別のプレビュー機能で、プラットフォーム要件がある。これはネットワークの可視化と制御であり、エンドポイント検出ではない。
      > Source: [Microsoft Entra 製品ファミリ](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
      > Source: [Global Secure Access のシャドー AI 検出](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
      > Source: [Generative AI Insights（プレビュー）](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)

    - Microsoft Entra Private Access {#private-access}
      > Message: Microsoft Entra Private Access は、ID ベースのポリシーでプライベートアプリに接続し、広いネットワークアクセスより細かく到達範囲を絞る。
      > Fact: ゼロトラストネットワークアクセス（ZTNA）が、社内のプライベートリソースに ID ベースのアクセスモデルを適用する。
      > Fact: アプリ単位のアクセスと Conditional Access が、ユーザーとリソースに接続条件を合わせる。
      > Fact: Global Secure Access の経路設定が、リモートユーザーを対応するプライベート環境に接続する。
      > Fact: アプリへの到達性、クライアント要件、アプリ内の認可を踏まえて設計する。
      > Microsoft Entra Private Access は、Global Secure Access のプライベートリソース向け機能である。ゼロトラストネットワークアクセス（ZTNA）により、ID ベースのポリシーでハイブリッド環境やマルチクラウドのプライベートアプリにユーザーを接続する。アプリ単位のアクセスは、内部ネットワークへの広い到達性よりも対象を絞った接続を可能にする。
      >
      > 例えばリモートユーザーが社内の業務アプリを一つ必要としても、他のプライベートリソースまでアクセス範囲に含める必要はない。導入にはアプリへの到達性とクライアント要件の検討が必要であり、接続後の操作はアプリの権限で管理する。Azure Private Link は別の課題を解決するもので、ユーザーとアプリ間のアクセス管理ではなく、対応サービスのプライベートエンドポイントを提供する。
      > Source: [Microsoft Entra 製品ファミリ](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
      > Source: [Global Secure Access とプライベートアプリへのアクセス](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)

- データ保護 {#data-protection}
  > Message: データ保護は、適切な人が価値ある情報を使えるようにしながら、露出、漏えい、不要な保持を減らす。
  > Fact: 検出、分類、秘密度ラベルが、重要な情報と必要な取り扱いを明らかにする。
  > Fact: 最小特権のコンテンツアクセスとデータ損失防止（DLP）が、情報に到達できる人と移動先を制限する。
  > Fact: データ態勢と内部リスクの分析が、露出と有害となり得る利用に優先度を付ける。
  > Fact: 保持、クリーンアップ、暗号化が、必要な情報と管理されたアクセスを維持しつつ蓄積した露出を減らす。
  > データ保護は、情報の所在、機密性の理由、取り扱い規則の所有者を理解することから始まる。分類と秘密度ラベルが、その判断を認識できる形にする。コンテンツ権限は誰が情報に到達できるかを制御し、データ損失防止（DLP）は不適切な宛先への共有やコピーなどの操作を評価する。
  >
  > データ態勢は、機密性、アクセス、利用を組み合わせてリスクに優先度を付ける。内部リスク分析は、プライバシーに配慮しながら正規アクセスの有害となり得る利用を調べる。保持とクリーンアップは不要な情報を減らし、暗号化はキーと認可の管理を前提に機密性を守る。アシスタントは既存のアクセスや古い情報の影響を拡大し得るため、これらの層は AI 活用の準備も支える。
  > Source: [Microsoft Purview の概要](https://learn.microsoft.com/en-us/purview/purview)

  - 検出と分類 {#classification}
    > Message: 検出と分類は、把握できていない情報を、理解できる取り扱い判断に変える。
    > Fact: データ検出が機密情報の所在を特定し、実際に存在する場所へ保護を届ける。
    > Fact: 機密情報の種類と分類子が、パターン、補助的証拠、例を使って内容を認識する。
    > Fact: 秘密度ラベルが、業務上の機密性に一貫した認識しやすい意味を与える。
    > Fact: 分類を DLP と保護規則に反映し、所有者が業務への影響と検出品質を確認する。
    > 検出は情報の全体像を把握し、分類はその機密性と業務上の影響を解釈する。有用な分類体系は、機密の財務情報などの区分を、理解できる取り扱い規則に結び付ける。機密情報の種類は補助的な証拠とともにパターンを識別し、学習可能な分類子は例から区分を認識する。
    >
    > 秘密度ラベルは、この判断をユーザーと対応する制御が認識できる形で表す。例えば機密の業績予測には、見えるラベルだけでなく宛先の制限も必要となり得る。データ損失防止（DLP）は、共有操作を評価するときに対応する分類条件を使える。所有者が意味を定義し検出を確認することで、単に名前を付けるのではなく、意図した情報を自動化で守れる。
    > Source: [情報保護と分類](https://learn.microsoft.com/en-us/purview/information-protection)

    - 秘密度ラベル {#sensitivity-labels}
      > Message: 秘密度ラベルは、機密性についての共通理解を、見える取り扱い指針と対応する保護に変える。
      > Fact: 業務で定義したラベルが、ユーザーとポリシーエンジンに機密性を認識させる。
      > Fact: ユーザー指定、既定、自動のラベル付けが、異なる分類方法を支える。
      > Fact: 構成した暗号化と視覚的な表示が、移動する対応文書やメールを保護できる。
      > Fact: ラベルの適用範囲により、項目の保護と、サイトやグループなどのコンテナー設定を区別する。
      > Microsoft Purview Information Protection の秘密度ラベルは、組織の分類体系を表す。ラベルは情報を機密として識別し、設定に応じて対応コンテンツに表示や暗号化を適用できる。文書が元の保存場所を離れても、理解可能な取り扱い判断を維持するのに役立つ。
      >
      > 例えば機密のプロジェクト文書にラベルを付け、選択した宛先向けに暗号化できる。ユーザーによる指定や、対応する既定・自動の仕組みでラベルを適用する。項目ラベルとコンテナーラベルは効果が異なり、サイトやグループの設定が、その中の全文書に同じ項目保護を与えるわけではない。ラベルの定義、公開範囲、共有の想定を、意図した共同作業に合わせる。
      > Source: [秘密度ラベルの役割と適用先](https://learn.microsoft.com/en-us/purview/sensitivity-labels)

      - Microsoft Purview Information Protection {#information-protection}
        > Message: Microsoft Purview Information Protection は、利用・共有される情報の認識を、一貫したラベル付けと保護につなぐ。
        > Fact: 機密情報の種類と学習可能な分類子が、保護すべきデータの認識を支援する。
        > Fact: 秘密度ラベルが、対応するアプリとサービスで業務上の取り扱い規則を表す。
        > Fact: ラベルに基づく暗号化と表示が、構成した保護を対応コンテンツに結び付けて維持する。
        > Fact: 共通の分類が DLP の操作判断を支え、権限のガバナンスが元の情報へのアクセスを制御する。
        > Microsoft Purview Information Protection は、機密情報を検出・分類・保護する機能を提供する。機密情報の種類は補助的な証拠を伴うパターンを検出し、学習可能な分類子は例から区分を識別する。秘密度ラベルが、それらの結果と業務上の判断を一貫した取り扱い体系に変える。
        >
        > 例えば機密の提案書は、対応アプリで共有されるときにラベルと構成済みの暗号化を保持できる。ラベルは一つの層であり、データ損失防止（DLP）は個別の取り扱い操作を評価し、コンテンツ権限のガバナンスは誰が元の情報に到達できるかを扱う。人が直接開く代わりに AI アシスタントが情報を利用するときも、この補完関係は重要となる。
        > Source: [Purview Information Protection](https://learn.microsoft.com/en-us/purview/information-protection)

  - データ漏えいの防止 {#data-leakage}
    > Message: データ漏えい防止は、正当な業務が機密情報の不適切な開示につながることを防ぐ。
    > Fact: データ損失防止（DLP）は、機密性だけでなく内容、操作、宛先を評価する。
    > Fact: 警告、理由付きの例外、ブロックで、危険な取り扱いに応じた対応を行う。
    > Fact: Microsoft Purview DLP が、対応するサービス、デバイス、データフローにポリシーを実装する。
    > Fact: 共有、コピー、AI とのやり取りまで情報の流れを調べ、実際の利用に保護を合わせる。
    > データ損失防止（DLP）は、情報の個別の利用や移動が適切かを判断する。文書を読む権限があっても、外部の個人アカウントへ送ることまで許されるとは限らない。内容の認識、操作、宛先を組み合わせることで、その判断に必要な状況を把握する。
    >
    > 例えば機密記録の共有前に警告し、より危険な操作には対応可能な範囲で制限をかけられる。Microsoft Purview DLP は対応する場所にこうした制御を提供し、利用できる操作は場所とシナリオによって異なる。AI のプロンプト、応答、コネクターも評価対象の流れを増やす。明確な例外責任者と調整された検出により、正当な業務を不必要に妨げずに情報を保護する。
    > Source: [DLP ポリシー、場所、適用](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)

    - Microsoft Purview DLP {#dlp}
      > Message: Microsoft Purview DLP は、機密コンテンツの認識を、危険な共有や移動への実用的な制御に変える。
      > Fact: ポリシー条件が、機密情報、ラベル、操作の状況を組み合わせ、危険な取り扱いを認識する。
      > Fact: 構成した操作により、監査、ポリシーヒントの表示、対応する活動の制限を行える。
      > Fact: 対応する Microsoft 365、エンドポイント、その他の場所に、経路ごとに適したポリシーを適用する。
      > Fact: シミュレーション、アラート調査、例外の調整で、強制適用の前後に保護を改善する。
      > Microsoft Purview Data Loss Prevention（DLP）は、機密情報を認識し、その取り扱いを評価するポリシーを実装する。規則は分類と状況を組み合わせ、ポリシーヒントの表示や共有の制限など、対応する操作を実行できる。例えば普段は問題のない文書共有でも、宛先が外部であることで不適切となり得る。
      >
      > 対応する Microsoft 365 サービス、デバイス、その他の場所でポリシーが動作するが、利用できる条件と対応は経路ごとに異なる。AI の対象範囲もアプリと活動に依存する。シミュレーションと調査は、適用範囲を広げる前に所有者が検出と例外を調整するのに役立つ。DLP は、単なる機密キーワード一覧ではなく、運用されるデータ取り扱い制御となる。
      > Source: [Purview Data Loss Prevention](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)

  - 過剰共有の削減 {#access}
    > Message: 過剰共有を減らすことで、AI アシスタントが見つけやすくする情報を含め、元の不要なアクセスを限定する。
    > Fact: 権限レビューで、業務上の必要性を超える広いグループ、共有リンク、古い許可を特定する。
    > Fact: コンテンツ所有者が、アクセスを維持すべき人を確認し、機密情報の権限を修正する。
    > Fact: SharePoint Advanced Management が、コンテンツのガバナンス情報と対応するアクセス制御を提供する。
    > Fact: Entra ID Governance でグループとアプリの利用権を、コンテンツ単位の共有判断と合わせて見直す。
    > 過剰共有は、正規のユーザーやアプリが業務に必要な範囲を超えて情報に到達できる状態である。広いグループ所属、長期に残る共有リンク、以前のプロジェクトから残ったアクセスが原因となる。例えば機密チームサイトに全社グループを許可すると、誰も意図的に社外送信していなくても情報が広く露出する。
    >
    > AI アシスタントはこの既存アクセスを見つけやすくするため、元の権限を是正する重要性が増す。SharePoint Advanced Management はコンテンツ単位のガバナンスを支え、Entra ID Governance はグループ所属などの利用権を扱う。所有者は両方を結び付け、許可と、その許可で見える情報の両方を確認する必要がある。
    > Source: [SharePoint Advanced Management とコンテンツ アクセス ガバナンス](https://learn.microsoft.com/en-us/sharepoint/advanced-management)

    - SharePoint Advanced Management {#sam}
      > Message: SharePoint Advanced Management は、危険なコンテンツ露出を見つけ、所有責任とアクセス制御を整えるのに役立つ。
      > Fact: データアクセスガバナンスのレポートが、広い権限と共有パターンをレビュー対象として示す。
      > Fact: サイト所有権と非アクティブ状態のポリシーが、所有者不在や不要なコンテンツを減らす。
      > Fact: 制限付きアクセス制御が、既存権限に加えて特定グループへサイトアクセスを限定する。
      > Fact: 制限付きコンテンツ検出は、対応する AI 体験での表示を抑え、権限変更とは異なる役割を担う。
      > SharePoint Advanced Management（SAM）は、SharePoint と OneDrive のガバナンス制御を提供する。データアクセスガバナンスのレポートは過剰共有の可能性があるコンテンツの特定を助け、所有権と非アクティブ状態のポリシーはサイトを責任者とライフサイクルの判断に結び付ける。これにより、コンテンツの乱立が統制や回答品質を損なう前に、整理の優先度を付けられる。
      >
      > アクセスと検出の制御は異なる課題を解決する。制限付きアクセス制御は、サイトへのアクセスにグループベースの境界を追加し、ユーザーには元の権限も必要となる。制限付きコンテンツ検出は、対応する Copilot とエージェントの体験での表示を抑える。例えば高リスクサイトの検出を制限すると、その体験での当面の露出を抑えながら、所有者が実際の権限とコンテンツのライフサイクルを見直せる。
      > Source: [SharePoint Advanced Management](https://learn.microsoft.com/en-us/sharepoint/advanced-management)

  - データのセキュリティ態勢 {#data-posture}
    > Message: データ態勢は、機密性、アクセス、実際の利用を結び付け、重要な露出から是正できるようにする。
    > Fact: 機密データの検出により、業務上の影響が大きい情報を把握する。
    > Fact: アクセスと活動の状況から、重要情報の露出や危険な取り扱いを明らかにする。
    > Fact: Data Security Posture Management（DSPM）が、対応する知見をまとめ、保護作業に優先度を付ける。
    > Fact: データ所有者、ID チーム、クラウド所有者が、露出を生む複数の層にまたがって是正する。
    > データ態勢は、機密情報の有無だけを評価するものではない。所在、到達できる人、利用方法、適用される保護を確認する。例えば機密の計画と広いアクセスグループが残る古いプロジェクトサイトは、同じ機密性でも厳格に管理された保管場所とは異なる優先度で扱う。
    >
    > Data Security Posture Management（DSPM）はデータ中心の視点を提供し、クラウドセキュリティ態勢管理（CSPM）はリソース設定やインフラの状況を加える。対象範囲が同一でなくても、両者から共通の優先事項を導ける。是正には、コンテンツ整理、利用権の縮小、リソース変更の組み合わせが必要となる場合があり、責任者が露出の変化を確認する。
    > Source: [Data Security Posture Management とリスクの分析情報](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)

    - Microsoft DSPM（プレビュー） {#dspm}
      > Message: Microsoft DSPM はデータリスクの知見と保護のワークフローをまとめ、重要な露出への対応に集中できるようにする。
      > Fact: 統合されたデータの視点が、機密情報をアクセス、活動、保護の状況に結び付ける。
      > Fact: ラベル、DLP、Insider Risk Management の知見を使い、データセキュリティ作業に優先度を付ける。
      > Fact: セキュリティ目標が、過剰共有、危険な宛先、AI 関連の露出に対する対応可能なワークフローを導く。
      > Fact: 態勢の指標で、接続された情報源と保護ポリシーにまたがるリスク低減を追跡する。
      > Microsoft Data Security Posture Management（DSPM）は、Purview の体験で対応するデータセキュリティの知見を統合する。インフラではなく情報を中心に、機密データの所在、アクセスできる人、利用方法、保護状態を分析する。情報保護、データ損失防止（DLP）、Insider Risk Management の知見が、対応箇所の選択を支える。
      >
      > セキュリティ目標は、機密データの過剰共有や AI とのやり取りでの露出を減らすなど、対応可能なワークフローをまとめる。例えば広く共有された機密の保管場所に優先度を付け、関連する保護作業と指標を追跡できる。統合体験は Purview の概要でプレビューとされ、従来の DSPM 体験とは区別される。接続された情報源と、収集・ポリシーの設定によって知見の範囲が決まる。
      > Source: [Microsoft Purview のソリューション分野と DSPM の提供状況](https://learn.microsoft.com/en-us/purview/purview)
      > Source: [Data Security Posture Management](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)

  - 内部リスク {#insider-risk}
    > Message: 内部リスク管理は、正規アクセスによる被害を減らしつつ、相応で証拠に基づく確認によって人を守る。
    > Fact: 内部リスクには、許可されたアクセスの意図的な悪用だけでなく、偶発的な開示も含まれる。
    > Fact: 活動パターンと業務の状況を使い、危険な動作と通常業務を見分ける。
    > Fact: Purview Insider Risk Management が、シグナルの相関分析、優先順位付け、ケース調査を支える。
    > Fact: プライバシー保護、ケースへのアクセス制限、人による監督で、公正で説明可能な対応を維持する。
    > 内部リスクは、偶発的なデータ開示や意図的な悪用など、正規のアクセスを通じて生じ得る被害を扱う。例えば大量の文書ダウンロードは、プロジェクト準備として正常な場合も、不適切な持ち出しの一部である場合もある。意味の判断には、対象情報、前後の活動、業務状況が必要となる。
    >
    > Microsoft Purview Insider Risk Management は相関分析とケース確認を支え、監査と調査は証拠と制御された調査アクセスを提供する。適切なプログラムでは、ケース情報の確認者、検出結果の評価方法、エスカレーションの条件を定める。通常と異なる動作だけで本人の意図は判断できないため、プライバシー、比例性、人による確認が中心となる。
    > Source: [内部リスクのシグナル、ポリシー、プライバシー](https://learn.microsoft.com/en-us/purview/insider-risk-management)

    - Microsoft Purview Insider Risk Management {#insider-risk-management}
      > Message: Microsoft Purview Insider Risk Management は、関連する活動シグナルを、内部の有害となり得る行動を確認できるケースにまとめる。
      > Fact: 構成したポリシーが、データ漏えいや知的財産の窃取などのリスクについて、対応するシグナルを相関分析する。
      > Fact: アラートとケースのワークフローが、担当者の優先順位付けと状況調査を支える。
      > Fact: 既定の仮名化、ロールベースアクセス、監査ログが、調査対象者のプライバシーを保護する。
      > Fact: ケース確認と相応のエスカレーションが、個別の取り扱い操作に対する DLP 制御を補完する。
      > Microsoft Purview Insider Risk Management は、意図的または偶発的な内部の危険な活動を特定・調査するのに役立つ。構成したポリシーで関連するイベントとリスク指標を選び、アラートから状況確認を経て、必要に応じてケースへ進める。調査担当者は、単独のイベントだけでなく一連の活動を評価できる。
      >
      > ユーザーは既定で仮名化され、ロールベースのアクセス制御と監査ログがケースのプライバシーを守る。例えば機密ファイルに対する不審な活動パターンを調査してから、エスカレーションの妥当性を判断できる。データ損失防止（DLP）は、個別の取り扱い操作を制御することでこの分析を補完する。意図や影響の解釈には、人による確認が不可欠である。
      > Source: [Microsoft Purview のソリューション分野](https://learn.microsoft.com/en-us/purview/purview)
      > Source: [内部リスクのポリシー、ワークフロー、プライバシー](https://learn.microsoft.com/en-us/purview/insider-risk-management)

  - 保持と整理 {#legacy-data}
    > Message: 保持とクリーンアップは、必要な情報を利用可能に保ち、古いデータによるリスク、コスト、混乱の蓄積を防ぐ。
    > Fact: 保持スケジュールが、保存期間を業務、法的、規制上の必要性に結び付ける。
    > Fact: 目的を終えた情報を整理し、露出と誤解を招く検索結果を減らす。
    > Fact: Purview Data Lifecycle Management が、対応する保持・削除ポリシーを適用する。
    > Fact: 証拠保全と復旧用バックアップは目的が異なり、廃棄と整合させる必要がある。
    > 保持は何をいつまで残すかを定め、クリーンアップは正当な目的を失った情報を扱う。すべてを無期限に残すと露出が増え、関連する最新情報を見つけにくくなる。例えば正式な記録を別途保存済みでも、古いプロジェクトの下書きが将来の業務や AI の回答を混乱させる場合がある。
    >
    > Microsoft Purview Data Lifecycle Management は、対応する情報の保持・削除ポリシーを提供する。コンテンツ所有者と法務関係者が、廃棄に影響する保全要件も含めて規則を定める。バックアップは損失や停止からの復旧を目的とし、保持は保存と最終的な廃棄を目的とする。整理が必要な証拠と復旧目標の両方を尊重するよう、連携させる。
    > Source: [Data Lifecycle Management と保持](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)

    - Microsoft Purview Data Lifecycle Management {#data-lifecycle}
      > Message: Microsoft Purview Data Lifecycle Management は、保持の判断を、対応する Microsoft 365 コンテンツ全体の一貫した保存と廃棄に変える。
      > Fact: 保持ポリシーが、対応ワークロードに共通の保持、削除、保持後削除の規則を適用する。
      > Fact: 保持ラベルが、特定の文書やメッセージに異なる取り扱いが必要な場合の項目単位の処理を支える。
      > Fact: メールボックスのアーカイブと非アクティブなメールボックスが、経時的な保存容量と保全の要件に対応する。
      > Fact: 所有責任、保全要件、Records Management に基づき、重要情報や規制対象情報の取り扱いを決める。
      > Microsoft Purview Data Lifecycle Management は、必要なコンテンツを保持し、不要になったコンテンツを削除するツールを提供する。保持ポリシーは対応する Microsoft 365 ワークロードに共通規則を適用し、保持ラベルは個別の項目に異なる処理を可能にする。例えば通常の連絡には共通の保持規則を使い、特定の法務文書には異なる期間を設定できる。
      >
      > メールボックスのアーカイブと非アクティブなメールボックスは、さらに別のライフサイクル要件を支える。業務所有者が目的と期間を定め、廃棄前には eDiscovery の保全要件を考慮する。重要な記録には、Purview Records Management の追加制御が必要となる場合がある。これらは保存と廃棄の判断であり、バックアップからのサービス復旧とは異なる。
      > Source: [Microsoft Purview のコンプライアンス ソリューション](https://learn.microsoft.com/en-us/purview/purview)
      > Source: [保持ポリシー、ラベル、ライフサイクル機能](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)

  - 暗号化とキー {#encryption}
    > Message: 暗号化は機密性を守り、制御され復旧可能なキーアクセスが、その保護を業務で利用可能に保つ。
    > Fact: 保存時と転送時の暗号化が、保存情報と通信経路を保護する。
    > Fact: キーの所有責任と最小特権により、復号機能を利用・管理できる主体を決める。
    > Fact: Azure Key Vault が、アプリに必要なキー、シークレット、証明書を管理する。
    > Fact: ローテーション、復旧、移行性の計画が、機密性と重要データへの継続アクセスの両方を守る。
    > 暗号化は、適切な復号機能によってのみ情報を読めるようにする。保存時の保護は格納された情報を、転送時の保護は通信経路を対象とする。実際の境界は、端点と、平文の取得や関連キーの利用を許可される主体にも依存する。
    >
    > Azure Key Vault はキー、シークレット、証明書の管理を支え、そのアクセスはアプリの業務権限とは別に管理する。例えばデータベースを復元できても、必要な復号機能を回復できなければ利用できない。したがってキーの所有責任には、ローテーション、復旧、侵害時対応が含まれる。移行性の計画でも、移動後の情報を制御された方法で利用できるようにする。
    > Source: [Key Vault のシークレット、キー、証明書](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)

    - Azure Key Vault {#key-vault}
      > Message: Azure Key Vault はアプリのシークレット、キー、証明書を一元化し、コードへの分散を避けてアクセスとライフサイクルを制御する。
      > Fact: シークレット管理により、パスワード、トークン、接続文字列をソースや複製された設定から分離する。
      > Fact: キーと証明書の管理が、暗号関連の情報を取得・利用するための管理された場所をアプリに提供する。
      > Fact: Entra の認証と保管庫の認可が、各機能を取得・利用できる呼び出し元を制限する。
      > Fact: アクセスログ、ローテーション、復旧計画が、資格情報の利用を維持管理しやすくし、回復性を高める。
      > Azure Key Vault は、シークレット、キー、証明書の管理された保存とアクセスを提供する。アプリは機密値をコードに埋め込む代わりに、管理された保管庫の項目を参照できる。Microsoft Entra ID が呼び出し元を認証し、保管庫の認可が許可される操作を決める。保管庫自体へのアクセスにも、マネージド ID によって必要な資格情報を減らせる。
      >
      > 例えばデータベースパスワードが必要なアプリは、管理された保管庫から取得し、所有者の運用でパスワードの変更とアプリの利用を連携できる。アクセスログは確認を支える。論理的な削除により削除済みの項目を回復でき、消去保護は保持期間中の早期の完全削除を防ぐ。保管庫を回復するときには、同時に復元されないロールの割り当てや統合にも対処する。ソース管理で見つかったシークレットには失効や交換が必要であり、露出した同じ値を保管庫へ移すだけでは開示を取り消せない。
      > Source: [エンドツーエンドの Azure セキュリティ](https://learn.microsoft.com/en-us/azure/security/fundamentals/end-to-end)
      > Source: [Key Vault のシークレット、キー、証明書](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)
      > Source: [論理的な削除と消去保護](https://learn.microsoft.com/en-us/azure/key-vault/general/soft-delete-overview)

- 脅威対策 {#threat-protection}
  > Message: 脅威対策は、攻撃の早期阻止とシステムをまたぐ証拠の関連付けによって業務被害を抑える。
  > Fact: エンドポイント・メール・IDの保護：攻撃の侵入口と移動を検出する。
  > Fact: SaaSとOTのセキュリティ：クラウドアプリと運用機器へ可視性を広げる。
  > Fact: 脆弱性管理と露出管理：悪用される前に弱点や管理外のアクセス経路を減らす。
  > Fact: セキュリティ運用：関連する証拠を結び付け、影響を受けたサービスの封じ込めを調整する。
  > 攻撃が一つの技術領域だけで完結するとは限らない。例えば、フィッシングメールからアカウントが盗まれ、その後ノートPCで不審な動作が起きる場合がある。メール、ID、エンドポイントの保護はそれぞれ異なる段階を捉え、観測結果を結び付けることで対応担当者は影響範囲を把握し、攻撃を中断できる。
  >
  > SaaS（サービスとしてのソフトウェア）アプリとOT（運用技術）には、それぞれ異なる理由で対策が必要となる。SaaSは業務データやアプリ権限を保持し、OTは安全性と可用性が対応を制約する物理プロセスを支える。脆弱性管理と外部露出の発見は攻撃者が利用できる機会を減らす。セキュリティ運用は接続されたシステムから得られるシグナルを使い、予防的な検出結果と進行中の脅威の証拠を、責任者のいる調査・対応プロセスへつなぐ。
  > Source: [Microsoft Sentinel と Defender XDR](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)

  - エンドポイント {#endpoints}
    > Message: エンドポイントのセキュリティは、デバイスを業務に適した状態に保ち、侵害時の被害を抑える。
    > Fact: デバイス管理：安全な設定を整え、利用者の業務アプリを維持する。
    > Fact: エンドポイントの検出と対応（EDR）：不審な動作を調査し、攻撃を封じ込める。
    > Fact: Microsoft IntuneとDefender for Endpoint：管理と脅威対策を組み合わせる。
    > Fact: 条件付きアクセス：構成したデバイス準拠要件で業務アプリを保護する。
    > ノートPC、スマートフォン、サーバーは重要なデータを保持し、業務システムへの侵入の足場にもなり得る。デバイス管理は期待する設定とアプリの制御を整える。EDR（エンドポイントの検出と対応）は活動から侵害の証拠を見つけ、対応担当者が影響を受けたシステムを調査・封じ込めできるようにする。
    >
    > Microsoft Intuneは対応するデバイスとアプリを管理し、Microsoft Defender for Endpointはデバイスの脅威対策を提供する。構成されたDefender、Intune、Microsoft Entraの環境では、デバイスリスクが準拠性に影響し、条件付きアクセスがアプリ利用に準拠デバイスを要求できる。これにより明示的なポリシーを通じて検出結果が業務アクセスへ結び付く。デバイスとサーバーの対応範囲や利用できる対応操作は、プラットフォームと展開によって異なる。
    > Source: [エンドポイントの保護と対応機能](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint)
    > Source: [Conditional Access での Intune コンプライアンス シグナル](https://learn.microsoft.com/en-us/intune/intune-service/protect/conditional-access)
    > Source: [Microsoft Intune overview](https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/what-is-intune)

    - Microsoft Defender for Endpoint {#mde}
      > Message: Microsoft Defender for Endpointは、デバイスを起点とする攻撃の阻止と侵害の経緯の把握を支援する。
      > Fact: 脅威の防止：対応デバイスで一般的な攻撃機会や悪意ある実行を減らす。
      > Fact: エンドポイントの検出と対応（EDR）：活動を調査し、侵害されたマシンを封じ込める。
      > Fact: Defender XDR：デバイスの証拠をID、メール、クラウドアプリのインシデントと結び付ける。
      > Fact: セキュリティ統合：対応するデバイスシグナルをアプリ発見やリスクに基づくアクセスに活用する。
      > デバイスの証拠は、どの活動が不審で他のイベントとどう関係するかを通じて、攻撃者がマシン上で行ったことを説明する。Microsoft Defender for Endpointは予防機能とEDR（エンドポイントの検出と対応）を組み合わせ、調査の文脈と対応可能な操作を提供して攻撃を抑える。
      >
      > 拡張された検出と対応のソリューションであるMicrosoft Defender XDRは、エンドポイントのシグナルを他のセキュリティ領域と関連付ける。例えば、悪意あるメッセージと受信者のデバイスでの不審な活動を同じ調査で扱える。Defender for Cloud Appsとの対応する統合はクラウドアプリの発見にも役立ち、デバイスリスクは構成されたアクセス設計に利用できる。可視性はセンサーのオンボーディングとプラットフォームの機能で決まる。業務上重要なマシンの封じ込めには、合意された対応責任者とサービス影響の考慮が必要となる。
      > Source: [Defender XDR の製品統合](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
      > Source: [Microsoft Defender for Endpoint overview](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint)
      > Source: [Defender for Endpoint cloud-app discovery integration](https://learn.microsoft.com/en-us/defender-cloud-apps/mde-integration)

    - Microsoft Intune {#intune}
      > Message: Microsoft Intuneは、デバイスの管理と業務データの保護によって安全な業務アプリ利用を支える。
      > Fact: デバイス管理（MDM）：デバイスを登録し、設定やアプリを一貫して適用する。
      > Fact: アプリケーション管理（MAM）：個人デバイスでの利用も含め、対応アプリ内の業務データを保護する。
      > Fact: コンプライアンスポリシー：デバイスが組織のセキュリティ要件を満たすか評価する。
      > Fact: Microsoft Entraの条件付きアクセス：準拠性のシグナルでリソースへのアクセスを制御する。
      > Microsoft Intuneはクラウドベースのエンドポイント管理サービスである。MDM（モバイルデバイス管理）は登録されたデバイスの設定やアプリを管理する。MAM（モバイルアプリケーション管理）は業務アプリとそのデータに重点を置く。対応する範囲で両者を組み合わせたり別々に使ったりすることで、会社所有、個人所有、共有の各デバイスを適切に扱える。
      >
      > 例えば、個人のスマートフォンでは個人のコンテンツ全体を管理せず、業務アプリ内の組織データを保護する必要がある。コンプライアンスポリシーがデバイス要件を評価し、Microsoft Entraの条件付きアクセスがその状態でアクセスを制御できる。Defender for Endpointは対応する統合を通じて脅威の証拠を加える。Intuneの中心的な役割はエンドポイントのインシデント調査ではなく、構成、アプリ保護、準拠性の管理にある。
      > Source: [Microsoft Intune の概要](https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/what-is-intune)
      > Source: [Intune compliance and Conditional Access](https://learn.microsoft.com/en-us/intune/intune-service/protect/conditional-access)

  - メールとコラボレーション {#email-collaboration}
    > Message: メールとコラボレーションの保護は、人が信頼するメッセージや共有コンテンツを通じた攻撃を中断する。
    > Fact: フィッシング・なりすまし対策：資格情報の窃取や業務操作の誘導を減らす。
    > Fact: リンク・添付ファイル保護：メッセージから悪意あるコンテンツへ至る経路を検査する。
    > Fact: 利用者の報告と調査：不審なメッセージを迅速な対応に役立つ証拠に変える。
    > Fact: Defender for Office 365：対応するMicrosoft 365の経路を保護し、関連する攻撃活動を結び付ける。
    > 攻撃者は身近な連絡手段を使い、資格情報の開示、有害なファイルの実行、不正な依頼の承認を促す。メールとコラボレーションの保護は、メッセージや共有コンテンツへの制御と明確な報告経路を組み合わせ、一人の受信者の気付きが他の利用者の保護にも役立つようにする。
    >
    > Microsoft Defender for Office 365は、対応するMicrosoft 365ワークロードに保護・調査機能を追加する。強力な認証は資格情報窃取による一部の被害を抑え、調査では元のメッセージと後続のサインインやデバイス活動を結び付ける。例えば、報告されたフィッシングメールをきっかけに、受信者がリンクを利用したか、影響するアカウントを封じ込める必要があるかを調べられる。
    > Source: [Defender for Office 365 の保護と調査](https://learn.microsoft.com/en-us/defender-office-365/mdo-about)

    - Microsoft Defender for Office 365 {#defender-office}
      > Message: Microsoft Defender for Office 365は、メッセージ経由の攻撃を阻止し、Microsoft 365全体への影響を調べる支援をする。
      > Fact: Safe LinksとSafe Attachments：有害なアクセス先やファイルへの防御を追加する。
      > Fact: フィッシング対策：なりすましや受信者を誘導する試みに対応する。
      > Fact: 調査と対応：影響するメッセージと利用者を追跡し、修復につなげる。
      > Fact: Defender XDR：メールとコラボレーションの証拠をインシデント全体と関連付ける。
      > Microsoft Defender for Office 365は、メールボックスに組み込まれたセキュリティを拡張し、対応するメールとコラボレーションのシナリオに保護を追加する。Safe LinksとSafe Attachmentsは悪意あるリンクやファイルに対応し、フィッシング対策は送信者への信頼や受信者の行動を悪用する攻撃を減らす。
      >
      > 配信前だけでなく配信後の調査も重要となる。対応担当者は標的となった利用者と、メッセージに関連する活動の後にIDやエンドポイントの侵害が起きたかを把握する必要がある。Microsoft Defender XDRはこれらの観点を結び付ける。プラン1は追加の保護を中心とし、プラン2は高度な調査、ハンティング、自動化、フィッシングシミュレーションなどを追加する。利用できる機能は選択したプランと対応ワークロードによって決まる。
      > Source: [Defender XDR の製品統合](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
      > Source: [Defender for Office 365 protection and plan capabilities](https://learn.microsoft.com/en-us/defender-office-365/mdo-about)

  - ID への攻撃 {#identity-attacks}
    > Message: IDの脅威対策は、盗まれたアクセスが業務システムの支配へ広がるのを抑える。
    > Fact: 資格情報・トークンの悪用：正規のアクセスに見える攻撃を捉える。
    > Fact: 動作に基づく検出：不審な認証、権限変更、横展開を調べる。
    > Fact: Defender for Identity：ID基盤の証拠で攻撃者の活動を追跡する。
    > Fact: Entra ID Protectionと強力な認証：調査とリスクに基づくアクセス防御を組み合わせる。
    > パスワードやトークンを盗まれると、攻撃者は正規のIDを使って行動できる。侵入後には、より強い権限や他のシステムへのアクセスを求めることがある。IDの脅威対策は認証と後続の動作を調べ、通常の管理作業と不審な利用を区別して、影響するアカウントを特定する。
    >
    > Microsoft Defender for Identityは、対応するID基盤の検出と調査の文脈を提供する。Microsoft Entra ID Protectionは対応するシナリオのユーザー・サインインリスクを評価し、構成されたアクセスポリシーによる修復要求やアクセス制限を支える。強力な認証は資格情報を使った侵入機会を減らす。これらは予防、アクセス判断、侵害後の調査を担い、組織のポリシーとインシデント対応を通じて結び付けることで効果的な対応につながる。
    > Source: [Defender for Identity のシグナルと検出](https://learn.microsoft.com/en-us/defender-for-identity/what-is)
    > Source: [Microsoft Entra ID Protection overview](https://learn.microsoft.com/en-us/entra/id-protection/overview-identity-protection)

    - Microsoft Defender for Identity {#defender-identity}
      > Message: Microsoft Defender for Identityは、IDを悪用してアクセスを広げる攻撃者の発見を支援する。
      > Fact: 動作分析：不審な認証やIDの活動を検出する。
      > Fact: 権限と横展開の文脈：重要なアカウントやシステムへ至る経路を理解する。
      > Fact: IDの調査：影響する利用者、アカウント、活動を関連付けて封じ込めに役立てる。
      > Fact: Defender XDR：IDの証拠をエンドポイント、メールなどのインシデントシグナルと結び付ける。
      > Microsoft Defender for Identityは、対応するIDシグナルを動作分析、脅威インテリジェンス、攻撃パターンで分析する。これにより、不審な資格情報の利用や、より強い権限を得ようとする動きを含むID環境内の移動を特定できる。サインインの発生を記録するだけでなく、そのIDを巡る動作を説明する点に価値がある。
      >
      > 調査の文脈は、対応担当者が影響するIDの範囲を把握し、Microsoft Defender XDR内の他の証拠と関連付けるのに役立つ。IDの態勢評価は、特権アカウントへの移動を可能にする弱点も示す。Microsoft Entra ID Protectionは、対応するIDリスクの評価と修復でこれを補完する。調査で見える活動は、センサーの展開、接続された情報源、対応するID環境によって決まる。
      > Source: [Defender XDR の製品統合](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
      > Source: [Microsoft Defender for Identity overview](https://learn.microsoft.com/en-us/defender-for-identity/what-is)
      > Source: [Microsoft Entra ID Protection overview](https://learn.microsoft.com/en-us/entra/id-protection/overview-identity-protection)

  - SaaS と OAuth アプリ {#saas-security}
    > Message: SaaSのセキュリティは、人のアプリ利用と接続アプリの権限を管理して業務データを保護する。
    > Fact: クラウドアプリの発見：承認済みの台帳にないアプリも含め、利用されているサービスを把握する。
    > Fact: SaaSの態勢・活動監視：リスクのある設定を減らし、不審なデータアクセスを調べる。
    > Fact: OAuthアプリのガバナンス：別のサービスへのアクセスを許可するアプリ権限を確認する。
    > Fact: アクセスのライフサイクル：利用者、所有者、業務要件の変化に合わせて不要な利用権を削除する。
    > SaaS（サービスとしてのソフトウェア）では、さまざまな場所から利用できるアプリへ業務活動とデータが移る。そのためセキュリティには、実際のアプリ利用の把握、適切なサービス設定、不審な活動の証拠が必要となる。Microsoft Defender for Cloud Appsは、対応する発見、態勢管理、脅威対策の機能を提供する。
    >
    > OAuthは、許可された権限を使ってアプリが別のサービスへアクセスする仕組みである。例えば、利用者の業務ファイルの読み取りを許可されたアプリは、利用者の対話型セッションとは別のアクセス経路になる。アプリの目的、権限、動作を確認することで不要なアクセスを抑えられる。IDガバナンスは、利用権レビューやライフサイクル管理で監視を補完し、人や業務要件が変わってもアクセスを適切に保つ。
    > Source: [Cloud Apps の検出、アプリリスク、SaaS 保護](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)

    - Microsoft Defender for Cloud Apps {#mdca}
      > Message: Microsoft Defender for Cloud Appsは、アプリの発見、設定、権限、活動を結び付けてSaaSのリスク管理を支える。
      > Fact: クラウドの発見：アプリ利用を特定し、リスク指標でサービスを評価する。
      > Fact: SaaSセキュリティ態勢管理（SSPM）：接続された対応アプリのセキュリティ設定を改善する。
      > Fact: アプリガバナンス：業務データへのアクセスを持つOAuth対応アプリを調べる。
      > Fact: Defender XDR：不審なSaaS活動を攻撃全体の調査と関連付ける。
      > Microsoft Defender for Cloud Appsは、SaaS（サービスとしてのソフトウェア）の利用と、そこに保存されるデータを扱う。クラウドの発見は利用中のアプリを特定し、リスクの評価を支援する。SSPM（SaaSセキュリティ態勢管理）は、接続された対応アプリの構成に関する推奨事項を示し、アプリごとに異なる設定を実行可能な改善へつなげる。
      >
      > アプリガバナンスは、権限によって別のサービスのデータへアクセスするOAuth対応アプリを調べる。脅威シグナルはMicrosoft Defender XDR内の他の証拠と関連付けられ、侵害された利用者やアプリの調査に役立つ。対応する範囲でAIサービスの利用発見にも使えるが、サービスの発見とすべてのプロンプトの検査は異なる。Defender for Cloud AppsはSaaSに重点を置き、Microsoft Defender for Cloudは主にクラウドのインフラとワークロードを扱う。
      > Source: [Defender for Cloud Apps の概要](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)

  - 脆弱性管理 {#vulnerability-management}
    > Message: 脆弱性管理は、弱点の検出結果を優先順位付きの検証済み修正へ変え、攻撃の機会を減らす。
    > Fact: 資産・ソフトウェア台帳：評価が必要なシステムとコンポーネントを把握する。
    > Fact: リスクに基づく優先順位：重大度に露出、進行中の脅威、業務影響を組み合わせる。
    > Fact: 修復責任：パッチ、構成、アプリの変更を実行できるチームへ割り当てる。
    > Fact: 検証：変更後に弱点とサービスの健全性を再評価する。
    > 脆弱性の検出結果は弱点を示すが、業務上の重要性は存在場所と攻撃者が到達できる経路によって異なる。重要サービスを支える公開システムは、隔離された影響の小さい資産より優先される場合がある。台帳とリスクの文脈によって、攻撃機会を実質的に減らす作業を選べる。
    >
    > Microsoft Defender Vulnerability Managementは対応する資産と弱点の評価を提供し、Defender for Cloudはクラウドワークロードと態勢の文脈を加える。Azure Update Managerは対応する更新の展開を実行できるが、アプリや構成の変更が必要な検出結果もある。ソースコードの問題発見は別の証拠を調べ、既知のコンポーネント脆弱性以外の欠陥を見つけることがある。各検出結果には責任者、修復の判断、セキュリティとサービス動作の再評価が必要となる。
    > Source: [脆弱性評価と修復ワークフロー](https://learn.microsoft.com/en-us/defender-vulnerability-management/defender-vulnerability-management)
    > Source: [Microsoft Defender for Cloud capabilities and plans](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    > Source: [Codename MDASH pipeline and preview requirements](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)

    - Microsoft Defender Vulnerability Management {#defender-vulnerability-management}
      > Message: Microsoft Defender Vulnerability Managementは、最も大きなリスクを生む弱点へセキュリティ・IT部門の修復を集中させる。
      > Fact: 資産の可視化：対応システムのソフトウェアや構成の弱点を発見する。
      > Fact: 継続的な評価：ソフトウェアやデバイスの状態変化に合わせて弱点を追跡する。
      > Fact: 脅威を踏まえた優先順位：脆弱性の証拠に脅威と業務の文脈を組み合わせる。
      > Fact: 修復ワークフロー：推奨事項を責任者に割り当て、リスク削減の進捗を追跡する。
      > Microsoft Defender Vulnerability Managementは、脆弱性を単独で示すのではなく、影響を受ける資産と関連付ける。ソフトウェア台帳と構成評価は検出結果の範囲の把握に役立ち、継続的な評価はデバイスやソフトウェアの変化による範囲の変動を示す。
      >
      > 優先順位付けは脅威と業務の文脈を使い、影響の大きい弱点に作業を集中させる。対処にはアプリ更新、設定の強化、OS更新などが必要になる。Azure Update Managerは適用可能なサーバー更新を支援し、他の修正は担当チームのプロセスで進める。機能と評価範囲は提供内容と展開環境で異なるため、台帳と修復ワークフローは実際の対象システムを反映する必要がある。
      > Source: [Defender Vulnerability Management](https://learn.microsoft.com/en-us/defender-vulnerability-management/defender-vulnerability-management)

    - Azure Update Manager {#update-manager}
      > Message: Azure Update Managerは、更新の評価と展開を調整し、サーバーの露出リスクを減らす。
      > Fact: 更新評価：対応するWindows・Linuxサーバーの不足している更新を把握する。
      > Fact: ハイブリッド管理：AzureのマシンとAzure Arcで接続したサーバーを対象にする。
      > Fact: メンテナンス期間：サービスの可用性要件に合わせて更新をスケジュールする。
      > Fact: 結果の追跡：インストール結果を調べ、セキュリティとアプリの健全性を検証する。
      > Azure Update Managerは、AzureとAzure Arc接続マシンの対応サーバーOSについて、更新の評価と展開を一元化する。更新の準拠状況を示す表示により、オンプレミスや他のクラウドを含む環境で、不足している更新の特定と展開の整理を支援する。
      >
      > メンテナンス期間は、インストールをサービス依存関係、再起動要件、運用責任と調整する。例えば複数サーバーで構成するサービスでは、パッチ中も処理能力を維持するために段階的な変更が必要になる。インストール結果から後続作業を判断し、アプリの確認と再評価で意図した業務・セキュリティ上の成果を確かめる。更新は対象ソフトウェアの弱点に対応する一方、アクセス制御やアプリ設計の問題には別の修復が必要となる。
      > Source: [Azure Update Manager](https://learn.microsoft.com/en-us/azure/update-manager/overview)

  - インターネットに公開された露出 {#external-exposure}
    > Message: 外部露出管理は、責任者や修復の対象から漏れているインターネット公開資産を発見する。
    > Fact: 外部からの発見：インターネットから見えるドメイン、ホスト、サービスを特定する。
    > Fact: 所有責任の検証：発見資産を担当チームや供給元に結び付ける。
    > Fact: 露出の優先順位：到達可能な弱点と重要な業務サービスに注力する。
    > Fact: Defender EASM：内部の資産台帳を補完する外部視点の把握を維持する。
    > 内部台帳には、古いキャンペーンサイト、供給元がホストするサービス、買収で引き継いだインフラなどが載っていないことがある。外部からの発見はインターネットに見えるものを調べ、組織が想定する境界の外の資産を明らかにする。最初の価値は、公開サービスの所有者と現在も必要かどうかを把握することにある場合が多い。
    >
    > Microsoft Defender External Attack Surface Management（EASM）は、外部からの発見と台帳管理を提供する。発見された関係は、信頼できる所有記録として使う前に検証する。その後、露出と業務影響で弱点を優先付けし、修復を割り当て、不要なサービスを廃止できる。例えば、保守されていない公開サイトには追加のパッチではなく廃止が適切な場合がある。
    > Source: [外部攻撃面の検出とインベントリ](https://learn.microsoft.com/en-us/azure/external-attack-surface-management/overview)

    - Microsoft Defender EASM {#easm}
      > Message: Microsoft Defender EASMは、管理対象と認識していなかった資産も含め、インターネット上の組織の姿を外部から可視化する。
      > Fact: 発見シード：既知の組織資産から始め、観測されたインフラのつながりをたどる。
      > Fact: 動的な台帳：発見したドメイン、ホスト、関連するインターネット資産を整理する。
      > Fact: 攻撃面のインサイト：公開された弱点や基本的なセキュリティ管理上の懸念を示す。
      > Fact: 資産の検証：所有責任を確認し、重要な検出結果を修復担当へ送る。
      > Microsoft Defender External Attack Surface Management（EASM）は、発見シードと呼ばれる既知の資産から始め、観測されたつながりをたどって追加のインフラを発見する。内部台帳にない公開サービスを明らかにし、インターネット上の組織の姿の変化を把握できる。
      >
      > 台帳とダッシュボードは、外部の観測結果を調査すべき領域として整理する。発見された関係は、特に供給元や共有インフラでは、所有責任を検証するための仮説となる。確認後は資産を所有者へ割り当て、脆弱性の修復や廃止の判断に組み込める。EASMは外部の可視性を提供し、詳細なアプリ検査はこの台帳の視点だけでは分からない動作や弱点を調べる。
      > Source: [Defender EASM の概要](https://learn.microsoft.com/en-us/azure/external-attack-surface-management/overview)

  - OT と IoT {#ot-iot}
    > Message: OTとIoTのセキュリティは、物理的な安全と業務継続を考慮しながら接続された運用環境を保護する。
    > Fact: 運用の可視化：物理プロセスを支える接続機器と通信を把握する。
    > Fact: リスクの削減：不要なアクセスを制限し、機器や保守の要件に合わせて変更を計画する。
    > Fact: 脅威監視：通常の運転状況を踏まえて不審な動作を調査する。
    > Fact: Defender for IoTと対応手順：セキュリティの証拠を運用上安全な判断へつなげる。
    > OT（運用技術）は物理プロセスを制御・監視し、IoT（モノのインターネット）機器はネットワーク接続された計測や機能を追加する。生産用コントローラー、建物設備、接続機器は、オフィスのPCと寿命や管理手段が異なる場合がある。何と通信しているかを把握することが保護の基礎となる。
    >
    > セキュリティ判断には安全性、稼働継続、保守の制約を考慮する必要がある。例えば、コントローラーを直ちに隔離すると担当するプロセスが停止する可能性があるため、封じ込めには合意した運用手順が必要となる。Microsoft Defender for IoTは対応する発見と監視を提供する。事業継続計画とインシデント手順書は、調査と、運用プロセスの変更・停止を承認できる担当者を結び付ける。
    > Source: [Defender for IoT の機能と展開方法](https://learn.microsoft.com/en-us/azure/defender-for-iot/)
    > Source: [Defender for IoT operational monitoring](https://learn.microsoft.com/en-us/azure/defender-for-iot/organizations/overview)

    - Microsoft Defender for IoT {#defender-iot}
      > Message: Microsoft Defender for IoTは、エンドポイントのエージェントでは見えにくい管理外の運用機器や不審な通信を可視化する。
      > Fact: エージェントレスのネットワーク監視：各機器にエージェントを入れず、対応するOT・IoT環境を観測する。
      > Fact: 機器と通信の発見：設備の識別情報と運用上の接続を把握する。
      > Fact: リスクと脅威のインサイト：対応するプロトコルとシグナルから弱点や異常な動作を特定する。
      > Fact: 運用を踏まえた対応：安全性と稼働継続の要件とともに検出結果をセキュリティ部門へ届ける。
      > Microsoft Defender for IoTは、OT（運用技術）とIoT（モノのインターネット）環境向けの専門的な可視性を提供する。従来のエンドポイントエージェントが適さない場所でも、ネットワーク監視によって機器と機器間の通信を把握できる。機器やプロトコルの知識を使い、観測したトラフィックを運用環境の情報へ変える。
      >
      > OT展開ではネットワークセンサーが必要な通信を観測できる必要があり、得られる情報は展開モデルと対応プロトコルによって決まる。検出結果は、対応する統合と解釈に必要な運用の文脈とともにセキュリティ運用へ届けられる。対応手順には現場の安全要件、保守期間、機器の停止権限を反映し、PC向けの封じ込め手順をそのまま適用しない。
      > Source: [Defender for IoT](https://learn.microsoft.com/en-us/azure/defender-for-iot/)
      > Source: [Defender for IoT operational monitoring](https://learn.microsoft.com/en-us/azure/defender-for-iot/organizations/overview)

- クラウドとアプリのセキュリティ {#cloud-app-security}
  > Message: クラウドとアプリのセキュリティは、開発するコードから稼働するサービスまでのリスクを減らす。
  > Fact: DevSecOps：コード、依存関係、シークレットの弱点を本番到達前に発見する。
  > Fact: クラウド態勢管理（CSPM）：安全でない展開を特定し、影響の大きい露出を優先する。
  > Fact: ワークロード保護（CWPP）：稼働するサーバー、コンテナー、データサービスへの攻撃を検出する。
  > Fact: ネットワーク・API保護：到達経路を制御し、アプリの入口を保護する。
  > クラウドアプリはコードのリリース、インフラ変更、日々の利用によって変化するため、セキュリティもそのライフサイクルに沿う必要がある。DevSecOps（開発・セキュリティ・運用の統合）は配信過程の弱点を扱い、CSPM（クラウドセキュリティ態勢管理）は展開された構成と露出を評価する。元の定義で問題を修正すると、次の展開で同じ問題が再発するのを防げる。
  >
  > CWPP（クラウドワークロード保護プラットフォーム）の機能は稼働中のリソースへの脅威を検出する。ネットワーク制御は接続を制限し、API保護はゲートウェイポリシー、アプリの認可、不審な利用の調査を組み合わせる。Microsoft Defender for Cloudは開発、態勢、ワークロードの観点をまとめる。適用できる保護はリソース種別、プロバイダー、展開によって異なる。これらの層はそれぞれ異なる攻撃方法に対応する。
  > Source: [Defender for Cloud の概要](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

  - クラウドのセキュリティ態勢（CSPM） {#cloud-posture}
    > Message: CSPMは、セキュリティの弱点を発見し、最も重要な修正を優先することでクラウド侵害のリスクを減らす。
    > Fact: 継続的な評価：変化するクラウド環境の安全でない構成を特定する。
    > Fact: リスクに基づく優先順位：重要なサービスやデータへの脅威に修復作業を集中させる。
    > Fact: 構成のガードレール：Azure Policyでリソース設定を評価・強制する。
    > Fact: Microsoftのソリューション：Defender for CloudがAzure、AWS、Google CloudにCSPMを提供する。
    > クラウドのリソース、権限、ネットワークアクセスは絶えず変化する。安全に展開したサービスでも、その後の変更によって露出することがある。CSPM（クラウドセキュリティ態勢管理）は環境の弱点を継続的に評価し、攻撃者に悪用される前の露出低減を支援する。
    >
    > 評価からは推奨事項、つまり個々の弱点と修正案に関する検出結果が得られる。優先順位付けは、限られた修復作業をどこへ振り向けるかの判断を支える。例えば、インターネットに公開された脆弱なアプリのIDが顧客データベースを読み取れるなら、重要なデータへの経路になり得る。このようにつながった一連の段階を攻撃経路と呼ぶ。個別の推奨事項は一つの弱点を説明し、攻撃経路分析は弱点とアクセス関係を結び付け、重大な侵害に至る可能性と、その経路を修正で断ち切れる場所を示す。
    >
    > Azure Policyは構成のガードレールで評価を補完する。監査ポリシーは合意した基準から外れるリソースを特定でき、拒否ポリシーは違反するリソース変更を阻止できる。その他の効果では設定の変更や必要な構成の展開を行える。適切な効果はリソースと組織の展開要件によって異なる。
    >
    > Microsoft Defender for Cloudは、対応するAzure、AWS、Google Cloudのリソースでこれらの機能を実装する。基本のCSPMはセキュリティ評価と推奨事項を提供する。有料のDefender CSPMプランは、攻撃経路分析やリスクの優先順位付けなどを追加する。
    > Source: [基本 CSPM、Defender CSPM、ワークロード保護](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    > Source: [Azure Policy evaluation and effects](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
    > Source: [Foundational CSPM and Defender CSPM capabilities](https://learn.microsoft.com/en-us/azure/defender-for-cloud/concept-cloud-security-posture-management)

    - Microsoft Defender for Cloud {#mdc}
      > Message: Microsoft Defender for Cloudは、クラウドアプリのライフサイクル全体で露出を減らし、攻撃を検出する支援をする。
      > Fact: クラウド態勢管理（CSPM）：安全でない構成、脆弱性、想定される攻撃経路を優先付けする。
      > Fact: DevOpsセキュリティ：展開前にコードやインフラ定義の弱点を特定する。
      > Fact: ワークロード保護（CWPP）：稼働するサーバー、コンテナー、ストレージ、データベースへの脅威を検出する。
      > Fact: マルチクラウド対応：Azure、AWS、Google Cloud、ハイブリッド環境のセキュリティ運用を支える。
      > クラウドアプリのセキュリティには、開発者、プラットフォーム部門、セキュリティ運用部門が関わる。それぞれが見るのは、コードの弱点、安全でない展開リソース、不審な活動という異なる側面である。Microsoft Defender for Cloudは、開発セキュリティ、CSPM（クラウドセキュリティ態勢管理）、CWPP（クラウドワークロード保護プラットフォーム）の機能を組み合わせ、これらの観点をまとめる。この組み合わせをCNAPP（クラウドネイティブアプリケーション保護プラットフォーム）と呼ぶ。
      >
      > 例えば、インターネットに公開された脆弱なアプリには、予防的な修正と攻撃の監視の両方が必要となる。開発セキュリティの検出結果はアプリや展開定義の弱点への対処を支援する。態勢評価はプラットフォーム部門による露出の特定と改善の優先順位付けを助ける。ランタイム保護は、展開されたサービスへの不審な活動の検出をセキュリティ部門に提供する。
      >
      > このためDefender for CloudはCSPMだけよりも広い範囲を扱う。CSPMは侵害の可能性を高める条件を特定し、ワークロード保護は稼働中のリソースへの脅威を検出する。リソース別の提供内容にはDefender for Servers、Containers、Storage、Databasesがある。クラウドのセキュリティアラートは、Microsoft Defender XDRの調査にも役立つ。
      >
      > マルチクラウド対応は、プロバイダーをまたぐ共通のセキュリティ手法が必要な組織に有用である。利用できる保護はクラウド、リソース種別、選択した機能によって異なる。基本のCSPMは無料の評価機能を提供し、有料のDefender CSPMプランは高度な態勢管理機能を追加する。ワークロード保護は別途選択するプランを使う。この違いは展開や購入の判断に関わる。
      > Source: [Defender for Cloud の機能とプラン](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
      > Source: [Defender for Cloud DevOps security](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-devops-introduction)
      > Source: [Foundational CSPM and Defender CSPM capabilities](https://learn.microsoft.com/en-us/azure/defender-for-cloud/concept-cloud-security-posture-management)

  - ワークロード保護 {#workload-protection}
    > Message: ワークロード保護は、稼働中のサービスへの攻撃を検出し、侵害が広がる前の対応を支える。
    > Fact: クラウドワークロード保護（CWPP）：態勢評価と並行して展開済みリソースへの脅威を監視する。
    > Fact: サーバーとコンテナー：OSやアプリの実行時活動を調べる。
    > Fact: ストレージとデータベース：業務データを保持するサービスの不審な利用を検出する。
    > Fact: Defender for Cloud：リソース別の保護を選び、アラートを対応へつなぐ。
    > CWPP（クラウドワークロード保護プラットフォーム）は、稼働中のワークロードを保護する機能の分類であり、独立した名前のMicrosoft製品ではない。態勢評価は侵害の可能性を高める条件を特定し、ランタイム保護は展開済みサービスへの脅威の証拠を探す。すでに公開されている脆弱なアプリには両方が役立つ。
    >
    > 必要な証拠はワークロードによって異なる。サーバーとコンテナーはOSや実行環境の動作を示し、ストレージとデータベースは不審なデータアクセスやサービス利用を示す。Microsoft Defender for Cloudはこれらにリソース別のプランを提供する。対象範囲はクラウド、リソース種別、有効な機能、必要なコンポーネントで決まる。効果的な運用では、業務影響を考慮して脅威を封じ込められる調査担当者やサービス所有者へアラートを届ける。
    > Source: [リソース別の Defender for Cloud 保護プラン](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

    - Microsoft Defender for Servers {#defender-servers}
      > Message: Microsoft Defender for Serversは、クラウドサーバーの文脈とマシン単位の保護・調査を結び付ける。
      > Fact: ハイブリッド・マルチクラウドのサーバー：各環境の対応するWindows・Linuxマシンを保護する。
      > Fact: Defender for Endpoint統合：エンドポイントの防止、検出、調査、対応を加える。
      > Fact: 脆弱性の文脈：サーバーの弱点を特定し、修復を優先する。
      > Fact: プランに基づく保護：追加機能と展開コンポーネントをサーバー環境に合わせる。
      > クラウドサーバーも、攻撃者がコードを実行したり資格情報を悪用したりできるマシンである。Microsoft Defender for Serversは、Defender for Cloudにサーバー保護を提供し、Defender for Endpoint統合によってクラウドリソースの視点とOS上の証拠を組み合わせる。
      >
      > Defender for Serversのプランには、対応サーバーOS向けのDefender for Endpoint機能が含まれる。統合設定とオンボーディングで必要なセンサーとデータの流れを整える。脆弱性の証拠は予防作業の優先順位付けを助け、エンドポイントの検出と対応は不審な活動の調査を支える。追加の保護はプランごとに異なる。Azure、ハイブリッド、マルチクラウドの展開には適切な接続と構成が必要で、サーバーの保護範囲はPC管理と区別して計画する。
      > Source: [Defender for Cloud のワークロード プラン](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
      > Source: [Defender for Servers and Endpoint integration](https://learn.microsoft.com/en-us/azure/defender-for-cloud/integration-defender-for-endpoint)

    - Microsoft Defender for Containers {#defender-containers}
      > Message: Microsoft Defender for Containersは、脆弱なイメージから不審な実行時活動まで、コンテナー化されたサービスを保護する。
      > Fact: コンテナーの台帳と態勢：対応するクラスター、ワークロード、リスクのある構成を特定する。
      > Fact: 脆弱性評価：コンテナーイメージや対応する展開済みリソースの弱点を発見する。
      > Fact: ランタイム脅威検出：Kubernetesのクラスター、ノード、ワークロードの不審な活動を調べる。
      > Fact: 開発から実行までの文脈：イメージ修正を開発部門へ、進行中の脅威を対応担当へ届ける。
      > コンテナーはビルド成果物と稼働サービスを結ぶ。イメージ内の脆弱なパッケージは複数のワークロードへ繰り返し展開され得る一方、安全でないクラスター設定は別の侵害経路になる。Microsoft Defender for Containersは、対応する態勢、脆弱性、ランタイムの機能を組み合わせてこれらの層を扱う。
      >
      > イメージの検出結果は開発者による成果物の更新・再ビルドを助け、Kubernetesを理解したランタイム検出は展開後の活動の調査を助ける。例えば、脆弱なイメージを修正して影響するワークロードを置き換えることは配信経路への対処となり、不審な実行時活動の調査は進行中かもしれないインシデントへの対処となる。レジストリ、クラスター、ノード、センサーの対象範囲は環境と選択した機能によって異なる。
      > Source: [Defender for Cloud のワークロード プラン](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
      > Source: [Defender for Containers capabilities](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-containers-introduction)

    - Microsoft Defender for Storage {#defender-storage}
      > Message: Microsoft Defender for Storageは、対応するAzureストレージの不審なデータアクセスや有害なコンテンツを特定する。
      > Fact: 活動監視：通常と異なるアクセスパターンやストレージアカウントの悪用を検出する。
      > Fact: 機密データの脅威の文脈：重要な情報に影響する不審な活動へ調査を集中する。
      > Fact: マルウェアスキャン：保存・アップロードされた対応オブジェクトに悪意あるコンテンツがないか調べる。
      > Fact: 対応ワークフロー：検出結果をストレージ所有者と構成済みの封じ込めプロセスへつなぐ。
      > ストレージは業務情報の保管場所であり、アプリがファイルをやり取りする場所でもある。Microsoft Defender for Storageは対応するストレージの活動を分析し、データ窃取や悪用の可能性がある動作を含め、有害かもしれないアクセスを特定する。機密データの文脈は、影響の大きいアラートを調査担当者が判断するのに役立つ。
      >
      > マルウェアスキャンは別の問題、つまりストレージに入ったり残ったりした悪意あるコンテンツが、利用者や後続システムへ届く問題を扱う。その範囲と構成はファイル処理の流れに合わせる。スキャン機能、対象トランザクション、費用、データ処理要件は設計に影響する。アクセス制御はデータに到達できる主体を減らし、バックアップは復旧を支える。これらは脅威検出と相互補完する。
      > Source: [Defender for Cloud のワークロード プラン](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
      > Source: [Defender for Storage capabilities](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-storage-introduction)

    - Microsoft Defender for Databases {#defender-databases}
      > Message: Microsoft Defender for Databasesは、業務アプリが依存するデータサービスの脅威を可視化する。
      > Fact: エンジン別の保護：データベースと展開モデルに合った提供内容を選ぶ。
      > Fact: 脅威検出：対応するサービスシグナルで不審なデータベース活動を特定する。
      > Fact: 調査の文脈：検出結果を影響するデータベースと業務サービスへ結び付ける。
      > Fact: 連携した対応：アクセス制御と復旧の保護を維持しながらデータベース所有者と対応する。
      > Microsoft Defender for Databasesは、エンジンに依存しない単一の制御ではなく、複数の保護の総称である。データベースサービスごとにインターフェイスと証拠が異なるため、該当する提供内容と展開モデルが脅威検出や関連保護の範囲を決める。
      >
      > アラートは、どのアプリがデータベースに依存し、誰が安全な対応を承認できるか分かると有用になる。例えば、不審なアクセスの調査では、正当なアプリ活動を理解するためにセキュリティ部門とデータベース所有者の両方が必要になることがある。データのアクセス制御とバックアップは、それぞれアクセスの制限とデータの復元を担う。ワークロード脅威監視は、これらの制御を取り巻く調査・封じ込めの証拠を加える。
      > Source: [Defender for Cloud のワークロード プラン](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

  - ネットワーク保護 {#network-protection}
    > Message: ネットワーク保護は、正当なサービスに必要な経路を維持しながら、攻撃が移動できる範囲を制限する。
    > Fact: 分割とAzure Firewall：ワークロード間やインターネットへの不要な接続を制限する。
    > Fact: Private Link：対応サービスへのプライベート経路を提供し、公開露出を減らす。
    > Fact: Web Application Firewall（WAF）：Web要求を検査し、アプリへの攻撃に対応する。
    > Fact: DDoS対策と回復性の設計：悪用トラフィックに対して可用性を守る。
    > ネットワーク制御は、到達範囲を制限し、選択した通信経路を検査して攻撃機会を減らす。ネットワーク分割はシステム間の移動を制限し、Azure Firewallは通信ポリシーを一元化し、Private Linkは対応サービスへのプライベートエンドポイントを作る。これらは通信の行き先を扱い、認証と認可は呼び出し元に許可する操作を扱う。
    >
    > WAF（Webアプリケーションファイアウォール）はHTTP要求を検査し、DDoS（分散型サービス拒否）対策は対応する大量通信のシナリオを緩和する。それぞれの役割はIDを考慮した利用者接続とも異なる。セキュリティ経路自体もサービスの依存先であり、ルーティング、DNS、ポリシー変更、制御の可用性は正当な利用者に影響する。通常の通信と障害時の動作を検証することで、保護機能が回避可能な停止原因になるのを防ぐ。
    > Source: [Azure のネットワーク セキュリティ制御と責任](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
    > Source: [Azure DDoS Protection scope and capabilities](https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-overview)

    - Azure Firewall {#azure-firewall}
      > Message: Azure Firewallは、クラウドワークロードへの通信、外向き通信、ワークロード間通信を制御するマネージドなポリシー適用点を提供する。
      > Fact: 通信ポリシーの一元化：ファイアウォールを通る通信にネットワーク・アプリケーションルールを適用する。
      > Fact: ステートフルな制御：個々のパケットだけでなく接続全体の文脈で評価する。
      > Fact: 脅威対策：選択したSKUのインテリジェンスや検査機能を使う。
      > Fact: 運用の可視性：通信ログでアクセスを調査し、安全にポリシーを調整する。
      > Azure Firewallはマネージドなネットワークファイアウォールである。クラウド環境へ出入りする通信やワークロード間の通信に、共通のポリシー適用点を提供できる。ポリシーが作用するのは実際にファイアウォールを通る通信であるため、意図する検査経路とネットワーク設計を一致させるルーティングが重要となる。
      >
      > ステートフルなフィルタリングは接続の文脈を追跡する。機能はBasic、Standard、Premiumで異なり、例えばStandardには脅威インテリジェンスに基づくフィルタリング、Premiumにはシグネチャベースの侵入検知・防御がある。ポリシーの責任者とログは、接続の許可・拒否の説明と、アプリを止めないルール調整に役立つ。プライベートエンドポイントとアプリの認可は、到達範囲と許可操作を扱う補完的な制御である。
      > Source: [Azure のネットワーク セキュリティ](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
      > Source: [Azure Firewall capabilities and SKUs](https://learn.microsoft.com/en-us/azure/firewall/overview)

    - Azure Web Application Firewall {#waf}
      > Message: Azure Web Application Firewallは、アプリ到達前に要求を検査し、Web攻撃への露出を減らす。
      > Fact: HTTP要求の検査：Web通信から一般的な攻撃パターンを特定する。
      > Fact: マネージドルールとカスタムルール：維持管理される保護とアプリ固有のポリシーを組み合わせる。
      > Fact: Front DoorまたはApplication Gateway：対応する要求経路に制御を配置する。
      > Fact: ポリシー調整とオリジン保護：正当な通信を検査経路に保ちながら攻撃を阻止する。
      > WAF（Webアプリケーションファイアウォール）は、HTTP要求を攻撃に関連するパターンと照らし合わせて評価する。Azure WAFは対応するAzure Front DoorやApplication Gatewayで動作する。マネージドルールは維持管理される保護を提供し、カスタムルールはアプリ固有の条件を表す。利用できるルール機能はサービスと階層で異なり、Front Door Standardはカスタムルール、Premiumは完全なWAF機能群を提供する。
      >
      > WAFは要求が通る経路上に必要となる。オリジンへの直接アクセスを制限すると検査点の迂回を防ぎやすい。ルール調整と誤検知の調査は、セキュリティと正当な利用者のアクセスの両方を守る。安全なコードとAPIの認可は、特定の注文を閲覧する権限の有無など、要求パターンの検査だけでは判断しきれないアプリの動作を扱う。
      > Source: [Azure のネットワーク セキュリティ](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
      > Source: [Azure WAF on Front Door](https://learn.microsoft.com/en-us/azure/web-application-firewall/afds/afds-overview)

    - Azure DDoS Protection {#ddos}
      > Message: Azure DDoS Protectionは、ネットワークの接続先に大量通信が送られた際も公開サービスへの到達性を守る。
      > Fact: ネットワーク層の緩和：対応するレイヤー3・4のサービス拒否攻撃に対処する。
      > Fact: 通信監視と適応的な調整：保護対象リソースの異常な通信を認識する。
      > Fact: 攻撃のテレメトリ：メトリックとアラートでインシデント対応を支える。
      > Fact: 多層の可用性対策：対象のパブリックIP保護をWAFや回復性のあるアプリ設計と組み合わせる。
      > DDoS（分散型サービス拒否）攻撃は、容量を使い尽くして正当な利用者がサービスへ到達できなくする。Azure DDoS Protectionは、対象パブリックIPの通信を監視し、攻撃を検出するとネットワーク層の緩和を適用する。これはアプリのインスタンス自体が正常でも起こり得る可用性リスクに対応する。
      >
      > サービスが保護するのはネットワークのレイヤー3・4であり、Webアプリケーション層にはWAFなどの補完的な制御が必要となる。Network ProtectionとIP Protectionは展開と商用条件のモデルが異なるため、対象リソースやサポートの特典を設計に合わせる。攻撃のメトリックとアラートは対応・継続判断を支える。容量計画、アプリの回復性、復旧訓練は、ほかの中断原因に対処する。
      > Source: [Azure のネットワーク セキュリティ](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
      > Source: [Azure DDoS Protection scope and capabilities](https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-overview)

    - Azure Private Link {#private-link}
      > Message: Azure Private Linkは、対応サービスへのアクセスをプライベートエンドポイントへ移し、公開露出を減らす。
      > Fact: プライベートエンドポイント：仮想ネットワーク内のアドレスから特定の対応サービスリソースへ到達する。
      > Fact: プライベートなサービス経路：パブリックインターネットのアクセス経路ではなくMicrosoftバックボーンで通信する。
      > Fact: DNSと公開アクセスの設計：アプリを意図したプライベート経路へ導き、不要な公開経路を閉じる。
      > Fact: IDと認可：プライベート接続を使う呼び出し元にも最小特権の権限を適用する。
      > Azure Private Linkは、利用側の仮想ネットワーク内のプライベートエンドポイントを通じて対応サービスへアクセスできるようにする。例えばアプリは、特定のストレージアカウントへ公開アクセス経路ではなくプライベート経路で接続できる。エンドポイントは特定のサービスリソースに対応し、接続先の制限に役立つ。
      >
      > アプリの名前解決がプライベートエンドポイントへ向かうよう、適切なDNSとルーティングが必要となる。パブリックネットワークアクセスの設定はサービス側の別の判断であり、意図する露出範囲に合わせる。認証、認可、他の外向き経路の制御も重要である。プライベート接続はネットワーク経路を確立し、最小特権は呼び出し元が使えるデータや操作を定める。
      > Source: [Azure のネットワーク セキュリティ](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
      > Source: [Azure Private Link overview](https://learn.microsoft.com/en-us/azure/private-link/private-link-overview)

  - DevSecOps {#devsecops}
    > Message: DevSecOpsは、開発・レビュー・リリースの進め方にセキュリティを組み込み、本番のリスクを減らす。
    > Fact: コードと依存関係のチェック：変更を修正しやすい段階で欠陥や脆弱な部品を見つける。
    > Fact: シークレット保護：漏えいした資格情報を検出し、対応するシークレットがリポジトリへ入るのを防ぐ。
    > Fact: 配信のガードレール：リポジトリとパイプラインを保護し、検出結果をリリース判断に組み込む。
    > Fact: コードからクラウドへの文脈：開発の弱点を展開サービスへ結び付け、安全なリリースで修復する。
    > DevSecOps（開発・セキュリティ・運用の統合）は、通常のエンジニアリング作業へセキュリティを組み込む。コードと依存関係のスキャンはアプリのロジックやサードパーティー部品を検査し、シークレット保護は資格情報を扱う。AI支援のコードの問題発見は追加の欠陥を調べられる。リポジトリとパイプラインの制御は、誰がソフトウェアを変更・リリースできるかを含め、配信過程自体を守る。
    >
    > 検出結果は、責任者が開発ワークフロー内で評価・修正できると有用になる。Microsoft Defender for Cloudは対応するDevOps態勢とコードからクラウドへの文脈を加え、GitHubのセキュリティツールは開発者向けのスキャン機能を提供する。例えば公開されたクラウドサービスの元の定義を特定すると、展開後の修正を繰り返す代わりに原因を直せる。テスト、段階展開、ロールバック計画は、セキュリティ修正を回避可能な停止なしに本番へ届けるのを支える。
    > Source: [Defender for Cloud の DevOps セキュリティ](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-devops-introduction)

    - コードと依存関係のスキャン {#code-scanning}
      > Message: コードと依存関係のスキャンは、リリースで利用者へ届く前にセキュリティの弱点を取り除く支援をする。
      > Fact: コード分析：アプリのロジックから安全でないパターンやデータの流れを見つける。
      > Fact: 依存関係の評価：サードパーティー部品の既知の脆弱性を特定する。
      > Fact: プルリクエストへのフィードバック：変更内容と責任者が明確な段階で結果を確認する。
      > Fact: GitHub Code Security：対応するスキャンと修復ワークフローをソフトウェア配信に組み込む。
      > アプリのコードとサードパーティーの依存関係は、異なるリスク源になる。コード分析はロジックやデータの流れから欠陥の可能性を調べ、依存関係の評価は使用する部品のバージョンを既知の弱点と関連付ける。組み合わせることで、自分たちが書くソフトウェアと再利用するソフトウェアの両方を把握できる。
      >
      > プルリクエストや配信のワークフローは、弱点を導入・修正する判断の近くに検出結果を置く。例えば依存関係の更新では、リリース前にセキュリティ改善と互換性を確認できる。GitHub Code Securityは該当するリポジトリ向けの提供内容で開発者向け機能を提供する。検出結果の評価、スキャナーの対象範囲の理解、変更のテストが必要であり、業務ロジックや認可要件にも開発者のレビューが必要となる。
      > Source: [Azure DevOps 向けの GitHub セキュリティ製品](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
      > Source: [GitHub Advanced Security products](https://docs.github.com/get-started/learning-about-github/about-github-advanced-security)

      - GitHub Code Security {#github-code-security}
        > Message: GitHub Code Securityは、開発者が配信過程で確認・修正できる場所へコードと依存関係の検出結果を届ける。
        > Fact: コードスキャン：対応するリポジトリのフローでセキュリティ欠陥の可能性を示す。
        > Fact: 依存関係のセキュリティ：脆弱な部品と変更が持ち込むリスクを確認する。
        > Fact: 修復へのフィードバック：結果をコードと修正責任を持つ開発担当へ結び付ける。
        > Fact: プラットフォーム別の提供内容：対象リポジトリに構成したGitHubまたはAzure DevOpsの製品を使う。
        > GitHub Code Securityは、アプリのコードと依存関係に対して開発者向けのセキュリティ機能を提供する。問題を導入した変更と修復できるチームに結果を結び付けることで、通常のコードレビューやテストと並行してセキュリティを確認できる。
        >
        > GitHubとAzure DevOpsにはそれぞれの提供内容と構成がある。Azure DevOpsの独立したCode Securityにはコードスキャン、依存関係スキャン、セキュリティ概要が含まれる。GitHubの製品も、文書化されたコード・依存関係のセキュリティ機能を提供する。利用権とワークフローの設定は選択したプラットフォームに従う。Microsoft Defender for Cloudはこれらの開発者向けツールを置き換えるのではなく、展開とコードからクラウドへの文脈を補完する。
        > Source: [Azure DevOps の Code Security と Secret Protection](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
        > Source: [GitHub Advanced Security 製品](https://docs.github.com/get-started/learning-about-github/about-github-advanced-security)

    - シークレット スキャン {#secret-scanning}
      > Message: シークレットスキャンは資格情報の漏えいを減らし、漏えいで露出したアクセス経路を閉じる支援をする。
      > Fact: シークレットの検出：安全でないリポジトリの内容から対応する資格情報を特定する。
      > Fact: プッシュ保護：保護されたフローで変更をプッシュする際に、対応するシークレットをブロックする。
      > Fact: 漏えい対応：資格情報を取り消すかローテーションし、利用状況を調べる。
      > Fact: より安全な認証：必要な秘密はKey Vaultで管理し、適した展開用秘密はワークロードIDフェデレーションへ置き換える。
      > APIキーや展開用資格情報などのシークレットは、それを含むソースファイルの外にあるリソースへのアクセスを許可する。スキャンは対応する資格情報のパターンを見つけ、プッシュ保護はリポジトリへの混入を阻止できる。GitHub Secret Protectionは、各リポジトリ向けの提供内容で対応する検出・防止機能を実装する。
      >
      > 資格情報が漏えいした場合、最新ファイルから削除しても、取り消すかローテーションするまでコピーされた値は使用できる。そのため対応には、古い資格情報の無効化、利用状況の調査、依存するアプリの安全な更新を含める。Azure Key Vaultは必要なシークレットの取り扱いを改善する。ワークロードIDフェデレーションは、信頼されたワークロードのトークンをアクセストークンへ交換して、一部の長期展開資格情報を不要にする。信頼条件とリソース権限は狭く設定する。
      > Source: [Azure DevOps の Secret Protection](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
      > Source: [ワークロード ID パターンによる資格情報の置き換え](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)
      > Source: [GitHub Advanced Security products](https://docs.github.com/get-started/learning-about-github/about-github-advanced-security)
      > Source: [Microsoft Entra workload identity federation](https://learn.microsoft.com/en-us/entra/workload-id/workload-identity-federation)
      > Source: [GitHub push protection behavior](https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection)

      - GitHub Secret Protection {#github-secret-protection}
        > Message: GitHub Secret Protectionは、資格情報がリポジトリへ入るのを防ぎ、検出した漏えいを対処につなげる。
        > Fact: シークレットスキャン：リポジトリの内容から対応する種類の資格情報を特定する。
        > Fact: プッシュ保護：対応するシークレットがリポジトリへ入る前に漏えいを止める。
        > Fact: バイパスの確認と責任者：正当な例外と未解決の露出を区別する。
        > Fact: 資格情報への対応：ファイルの修正だけでなく取り消し、ローテーション、調査へアラートをつなぐ。
        > GitHub Secret Protectionは、対応するリポジトリのワークフローで検出と防止を組み合わせる。シークレットスキャンは対応する資格情報のパターンを見つけ、プッシュ保護は混入を止められる。これにより、シークレットを扱う開発者の近くでフィードバックし、安全でない方法を早期に修正できる。
        >
        > GitHubとAzure DevOpsにはそれぞれの提供内容、構成、利用権がある。対象範囲は対応するシークレットの種類と有効なワークフローで決まる。有用な運用ではバイパスを確認し、責任者を割り当て、影響するアプリを安全に更新しながら漏えいした資格情報を速やかに無効化する。ワークロードIDは一部の展開用資格情報の保存を不要にし、そもそも存在しなくてよいシークレットを検出に頼って守る必要を減らす。
        > Source: [Azure DevOps の Code Security と Secret Protection](https://learn.microsoft.com/en-us/azure/devops/release-notes/2025/sprint-257-update)
        > Source: [GitHub Advanced Security products](https://docs.github.com/get-started/learning-about-github/about-github-advanced-security)
        > Source: [GitHub push protection behavior](https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection)

    - AI によるコードの問題発見 {#ai-code-discovery}
      > Message: AI支援のコードの問題発見は、パターン照合より深い文脈理解を要するソースコードの弱点調査を支える。
      > Fact: エージェント型の分析：コードの文脈と関連動作から欠陥の可能性を調べる。
      > Fact: 検出結果の検証：対処可能と判断する前に証拠と確信度を評価する。
      > Fact: 開発による修復：責任者を割り当て、修正をレビューし、影響する動作をテストする。
      > Fact: 補完的な対象範囲：従来のスキャン、依存関係評価、脆弱性管理と併用する。
      > AI支援のコードの問題発見は、エージェント型の分析でソースコードの欠陥の可能性を調べる。目的は、単純なスキャナールールに表しにくいコードの文脈やつながりを推論することにある。証拠はアプリの実装に関するもので、展開済みソフトウェア部品の既知の脆弱性台帳とは異なる。
      >
      > Codename MDASHは、複数モデルによる分析・検証パイプラインを使うプレビュー実装である。検出結果には開発者による評価、責任者、修正案のテストが必要となる。例えば認可の問題が疑われる場合、意図するアクセスルールに照らした確認と回帰テストを行ってからリリースする。AI支援の発見は既存のスキャナーと修復ライフサイクル全体を補完する。
      > Source: [AI コード セキュリティの範囲と露出管理フロー](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)

      - Codename MDASH（プレビュー） {#mdash}
        > Message: Codename MDASHは、複数モデルのエージェント型分析でセキュリティ・開発部門のコード脆弱性調査を支える。
        > Fact: 文脈に基づく分析：専門化されたAI分析でソースコードを優先付けして調べる。
        > Fact: 検証パイプライン：候補の精度を高め、重複をまとめて対処可能な結果にする。
        > Fact: 開発ワークフロー：通常のコードレビューとテストで検出結果や修正案を確認する。
        > Fact: 露出管理の結果：組織的な追跡と修復へ検出結果を届ける。
        > Codename MDASHは、Microsoftのプレビュー段階のエージェント型コードスキャナーである。文書化されたパイプラインは、コードの準備と優先付け、専門化された複数モデルによる分析、弱点候補の検証、結果の重複排除を行う。これらの段階は、単なる一致の一覧ではなく、セキュリティ部門と開発部門が評価できる文脈付きの結果を提供することを目指す。
        >
        > 結果はMicrosoft Security Exposure Managementへ公開して追跡・トリアージできる。開発者向け統合や修正案は調査を開発作業へつなぎ、レビューとテストによって問題への安全な対処を確かめる。プレビュー利用にはDefender XDRへアクセスできる適格なプラン、顧客の適格性、Microsoftの承認が必要であり、ライセンスだけで利用許可にはならない。対応言語と展開条件が適切な利用範囲を定める。
        > Source: [Codename MDASH ドキュメント（プレビュー）](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)

  - API 保護 {#api-protection}
    > Message: API保護は、正当な利用側の業務インターフェイスを維持しながら、不正アクセスや悪用を抑える。
    > Fact: API台帳：公開インターフェイス、業務所有者、想定する利用側を把握する。
    > Fact: 認証と認可：呼び出し元を確認し、アクセスできる操作とデータを定める。
    > Fact: ゲートウェイポリシー：要求経路で資格情報を検証し、クォータやレート制限を適用する。
    > Fact: ランタイム検出：サービスの文脈と責任ある対応を伴って不審な利用を調べる。
    > API（アプリケーションプログラミングインターフェイス）は、業務機能とデータを他のソフトウェアへ公開する。保護は、どのインターフェイスが存在し、なぜ必要で、誰が所有するかの把握から始まる。認証は呼び出し元を確認し、認可はアプリ内の特定の記録や操作を含め、その主体に何を許可するかを決める。
    >
    > Azure API Managementは、通過する通信に資格情報の確認、クォータ、要求処理などのゲートウェイポリシーを適用できる。Microsoft Defender for APIsは、対応する態勢と脅威の情報を追加する。例えば通常と異なる要求動作は、想定する利用側と影響する業務サービスが分かると調査に役立つ。オリジンや迂回経路にも保護が必要であり、アプリ所有者とセキュリティ運用には合意した対応経路が必要となる。
    > Source: [Defender for Cloud の態勢とリソース保護](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
    > Source: [API Management のゲートウェイ ポリシーと機能](https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts)
    > Source: [Defender for APIs capabilities and onboarding scope](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-apis-introduction)

    - Microsoft Defender for APIs {#defender-apis}
      > Message: Microsoft Defender for APIsは、リスクのあるAPI露出の特定と、不審な実行時利用の調査を支援する。
      > Fact: オンボード済みAPIの台帳：保護プランの対象となるインターフェイスを把握する。
      > Fact: 態勢のインサイト：未使用や認証なしのエンドポイントなど、対応する検出結果を示す。
      > Fact: ランタイム脅威検出：APIの通信パターンから不審な動作を特定する。
      > Fact: Defender for Cloudの文脈：APIの検出結果を優先順位付けやインシデント調査へつなぐ。
      > Microsoft Defender for APIsは、対応するAPIシナリオ向けのDefender for Cloudプランである。文書化されたAzure API Management統合は、オンボード済みAPIの台帳と態勢情報を提供し、未使用、公開、認識可能な認証制御の不足といったインターフェイスの特定に役立つ。
      >
      > ランタイム分析は対応するAPI通信から不審なパターンを調べ、調査のための検出結果を生成する。これはゲートウェイの強制を補完する。API Managementが構成された要求ポリシーを適用し、Defender for APIsが脅威の可視性を加える。範囲は対応するAPI Managementの構成とオンボーディングによって決まる。アプリ所有者は業務の文脈で結果を解釈して対応を調整する必要があり、呼び出し元がアクセスできる記録や操作は引き続きアプリ内の認可で定める。
      > Source: [Defender for Cloud のワークロード プラン](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
      > Source: [Defender for APIs capabilities and onboarding scope](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-apis-introduction)

- AI セキュリティ {#ai}
  > Message: 有用な AI には、信頼できる情報、操作の制限、責任ある運用体制が必要である。
  > Fact: シャドー AI の検出とアクセス ガバナンスにより、未承認の利用を管理された導入へつなげる。
  > Fact: Copilot データ準備により、過剰共有を減らし、AI が取得する情報の品質を高める。
  > Fact: エージェント ID、評価、実行時ガードレールにより、業務操作を行うアプリケーションを制御する。
  > Fact: AI ゲートウェイと可観測性により、共有容量を管理し、サービス全体の障害を把握する。
  > 従業員による AI 導入と独自エージェント開発では、リスクが異なる。Copilot は既存情報を見つけやすくするため、アクセス権とコンテンツ所有者が重要になる。ツールを呼び出すエージェントには、さらに ID、操作範囲の制限、実行失敗時の対応が必要である。
  >
  > シャドー AI の検出は業務上の需要と管理の不足を明らかにし、承認済みの代替手段が安全な導入を実用的にする。データ準備は取得可能な情報を扱い、評価は動作を検証し、実行時ガードレールは実行中に介入する。ゲートウェイ制御と運用トレースは、サービスの利用継続と調査を支える。これらを組み合わせることで、業務上の責任を実際のデータ経路と操作経路に結び付ける。
  > Source: [AI 向けの Purview データ セキュリティとコンプライアンス](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)

  - シャドー AI {#shadow-ai}
    > Message: シャドー AI のガバナンスは、見えない需要を、承認され責任の明確な働き方へ変える。
    > Fact: AI 利用とシャドー エージェントの検出により、利用者が依存するサービスとエージェントを把握する。
    > Fact: トラフィックとプロンプトの検査により、宛先一覧に、対応する内容やツール呼び出しの文脈を加える。
    > Fact: エージェント インベントリとアクセス ガバナンスにより、観測された活動を所有者、権限、承認済みサービスに結び付ける。
    > Fact: 通信の制限で到達可能な宛先を絞り、承認済みの代替手段で正当な業務需要に応える。
    > シャドー AI には、公開チャット サイトへのアクセスだけでなく、未承認のアプリケーションやエージェントも含まれる。サービスの宛先、エージェントのプロセス、プロンプトの内容は、それぞれ異なる問いに答える。ネットワーク、エンドポイント、サービスの記録を組み合わせることで、誰が AI を使い、情報がどこへ移動し、どの活動を調べるべきかが分かる。
    >
    > 検出は、サービスの承認と登録、アクセス制限、所有者の割り当て、廃止といった判断につながって初めて有用になる。検査と通信制限は設定された経路を対象とし、エージェントの記録はライフサイクル上の責任を明確にする。承認済みの代替手段を提供すれば、未承認利用を生んだ業務需要に応え、管理境界を持続可能にできる。
    > Source: [ネットワークベースのシャドー AI 検出と範囲](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
    > Source: [AI 向けのデータ セキュリティ制御](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)

    - AI 利用の検出 {#discover-ai-use}
      > Message: AI 利用の検出により、実際の導入状況に基づいてリスク評価の対象を絞れる。
      > Fact: クラウド アプリの検出により、AI サービスと利用状況を把握し、アプリのリスクを評価する。
      > Fact: エンドポイントのシグナルにより、リモート勤務者を含む、対応するオンボード済みデバイスへ検出を広げる。
      > Fact: Global Secure Access は取得した通信を Cloud Apps カタログと照合し、AI の接続先を明らかにする。
      > Fact: データ セキュリティの知見を加えることで、利用が多いサービスと危険なデータ フローを区別して優先付けする。
      > アプリケーション インベントリは、AI サービスの承認と需要把握の出発点になる。Defender for Cloud Apps は検出とアプリのリスク情報を提供し、対応する Defender for Endpoint との統合はデバイス側のシグナルを補う。Global Secure Access は取得した通信と Cloud Apps カタログから AI アプリの利用を識別する。
      >
      > 宛先の検出が答えるのは、どのサービスに接続したかであり、個々のプロンプトの内容ではない。データ セキュリティの知見は、機密情報の露出という別の問いを扱う。これらを組み合わせると、承認済みの導入経路が必要な人気サービスと、調査すべき特定のデータ取り扱いリスクを区別できる。
      > Source: [Global Secure Access のシャドー AI 検出](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
      > Source: [Endpoint and Cloud Apps discovery integration](https://learn.microsoft.com/en-us/defender-cloud-apps/mde-integration)

    - トラフィックとプロンプトの検査 {#ai-traffic-inspection}
      > Message: 対応する AI 通信を検査することで、実際にネットワークを通るデータとツール操作が分かる。
      > Fact: Generative AI Insights（プレビュー）は、アプリの宛先に加え、対応するプロンプトとリモート MCP 通信を記録する。
      > Fact: TLS 検査で暗号化されたプロンプト内容を取り出し、プロトコル検査でリモートの Model Context Protocol 操作を識別する。
      > Fact: トランザクションと ID の情報により、通信を利用者、宛先、関連するネットワーク活動に結び付ける。
      > Fact: SIEM へのエクスポートが調査を支え、別の DLP ポリシーが対応する機密データ操作を制御する。
      > Global Secure Access の Generative AI Insights は、取得した経路上の対応するプロンプト要求と、リモートの Model Context Protocol（MCP）通信を記録する。プロンプト内容の抽出には Transport Layer Security（TLS）検査が必要である。Copilot Studio との統合では、TLS 検査を別途設定せずに MCP 通信を取得できる。ローカル内で完結する MCP 通信は、このネットワーク観測経路の対象外となる。
      >
      > 利用者、宛先、トランザクションの識別子により、通信記録を調査に活用できる。診断設定から Log Analytics や Microsoft Sentinel へイベントを配信し、相関分析と保持を行える。記録には機密の内容が含まれ得るため、アクセスと保持には意図的なプライバシー管理が必要である。データ損失防止（DLP）は、固有の対応場所と操作を持つ別の適用機能である。
      > Source: [Generative AI Insights と検査の制限](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)

    - シャドー エージェントの検出（プレビュー） {#shadow-agent-discovery}
      > Message: シャドー エージェントの検出は、アプリ一覧では見逃しやすい自律的な活動を明らかにする。
      > Fact: Global Secure Access の AI エージェント検出（プレビュー）は、対応するローカルおよび Copilot Studio のエージェント活動を識別する。
      > Fact: 利用者、デバイス、宛先の関連付けにより、誰がエージェントを動かし、どの外部サービスへ接続するかが分かる。
      > Fact: 未分類エージェントの検出は、既知のカタログ項目にないエージェント的な通信を認識する。
      > Fact: エンドポイントの証拠と Agent 365 の記録により、検出結果を調査、所有責任、オンボードにつなげる。
      > エージェントは、利用者が分かりやすい AI サイトを訪問しなくても、モデル API やリモート ツールを呼び出せる。Global Secure Access は取得した通信を分析し、対応するエージェント種別と未分類のエージェント的活動を識別する。利用者、デバイス、宛先を関連付けることで、未知のエージェントの到達範囲を調べやすくする。
      >
      > ローカル エージェントの種別検出には、対応する Windows クライアントと Defender の前提条件が必要であり、Copilot Studio の活動には統合の有効化が必要である。ネットワーク上の観測は、エンドポイント検出と Agent 365 の統合ビューを補完する。管理済み記録との照合により、承認済みエージェントの活動か、誰が調査、オンボード、制限を担当するかを判断できる。この機能はプレビューである。
      > Source: [Global Secure Access の AI エージェント検出（プレビュー）](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery)

    - AI アクセスの管理 {#govern-ai-access}
      > Message: AI アクセス ガバナンスは、利用者とエージェントが実際に使う経路でサービス承認を実効化する。
      > Fact: サービス承認で、許可する用途、データ境界、責任者、例外を定める。
      > Fact: Entra のサインインと同意の制御により、統合済みアプリと要求されるアクセスを管理する。
      > Fact: Internet Access と Cloud Apps の制御で、対応する宛先とアプリ利用のリスクに対処する。
      > Fact: Power Platform データ ポリシーで対応するコネクタの組み合わせを制限し、エージェントのデータ フローを承認済み境界内に保つ。
      > 承認済みサービスの一覧には、技術的な境界と変更を見直す所有者が必要である。Entra の ID 制御は、企業の認証とアクセス許可を使うアプリに適用される。ネットワーク制御は、別のサインイン方式を使うサービスであっても、取得した通信の接続先を制限できる。Cloud Apps は判断に必要なアプリの利用状況とリスク情報を補う。
      >
      > Copilot Studio などの Power Platform シナリオでは、データ ポリシーが対応するコネクタと許可される組み合わせを管理する。これは、すべての要求の内容を検査する境界とは異なる。自律エージェントには実行 ID 自体の認可も必要であり、人のサインイン ポリシーだけではエージェントのアプリケーション権限は定まらない。例外には、想定するデータ用途と見直し条件を記録する。
      > Source: [Global Secure Access のセキュリティとトラフィック制御](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)
      > Source: [Power Platform のコネクタとデータポリシー](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)
      > Source: [Copilot Studio connector and data-policy boundaries](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention)

    - エージェントのインベントリとガバナンス {#agent-inventory-governance}
      > Message: 所有者の明確なエージェント インベントリにより、権限、リスク判断、廃止を大規模に管理できる。
      > Fact: エージェントの記録で、目的、業務所有者、運用 ID を必要な権限に結び付ける。
      > Fact: 検出結果との照合により、未知の活動や所有者不在を見つけ、調査やオンボードにつなげる。
      > Fact: Microsoft Agent 365 は対応するレジストリとライフサイクルのワークフローを提供し、Entra Agent ID は ID 基盤を提供する。
      > Fact: 変更時と廃止時のレビューにより、アクセスをエージェントの現在の業務上の役割に合わせ続ける。
      > エージェント インベントリは、稼働中のエージェントを責任者、承認された作業、アクセス権に関連付けられて初めて有用になる。検出記録は観測された活動を示し、レジストリ記録は管理と公開のライフサイクルを表す。両者を比較すれば、所有者の割り当て、承認判断、対応する統合が必要なエージェントを特定できる。
      >
      > Microsoft Agent 365 はレジストリとガバナンスの機能をまとめ、Entra Agent ID は専用のエージェント ID と対応するアクセス保護を提供する。リスクの承認は、データ アクセスと想定操作に基づく組織の判断である。ツール、所有者、目的の重要な変更では見直しを行い、廃止では記録を隠すだけでなく関連アクセスも取り除く。
      > Source: [Microsoft Agent 365 の概要](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
      > Source: [Microsoft Entra Agent ID](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)

      - Microsoft Agent 365 {#agent-365}
        > Message: Microsoft Agent 365 は、エージェント導入を統治するための共通の管理ビューを提供する。
        > Fact: Microsoft 365 管理センターのエージェント レジストリで、所有者、利用状況、ライフサイクル状態を把握する。
        > Fact: ガバナンスのワークフローで、承認、アクセス判断、所有者のいないエージェントへの対応を支える。
        > Fact: Entra、Purview、Defender の連携シグナルにより、対応するシナリオでエージェント リスクを優先付けする。
        > Fact: Microsoft とサードパーティのプラットフォーム統合により、単一の作成基盤を超えた管理ビューを構成する。
        > Agent 365 は、エージェントの管理、ガバナンス、セキュリティ、業務価値の可視化を組み合わせる。レジストリは、エージェントを所有者、利用状況、公開ライフサイクルに関連付け、承認、制限、所有者の修正が必要な対象を判断しやすくする。連携したセキュリティ シグナルは文脈を補い、基盤となる ID やデータの制御を置き換えるものではない。
        >
        > 同じ Copilot Studio エージェントでも公開状態によって複数の行になる場合があるため、各行を別の実行体と見なすのではなく、発行元とライフサイクルを確認する。利用できる管理操作と可視性は、エージェント種別と接続済みプラットフォームに左右される。Entra Agent ID は相互補完的な ID 基盤であり、Azure Agent Grid は別のネットワーク セキュリティ製品である。
        > Source: [Microsoft Agent 365 の概要](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
        > Source: [エージェント レジストリ](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)

    - エージェント トラフィックの封じ込め {#agent-traffic-containment}
      > Message: ネットワークによる封じ込めは、生成された指示が誤ってもエージェントの到達範囲を制限する。
      > Fact: 宛先ポリシーにより、エージェントが接続できる外部サービスとツールのエンドポイントを絞る。
      > Fact: Global Secure Access は、対応する Copilot Studio コネクタ通信にネットワーク制御を適用する。
      > Fact: Azure Agent Grid（限定プレビュー）は、明示的に登録した対応 Azure ワークロードの外側でポリシーを適用する。
      > Fact: リソースの認可とツール承認により、接続が許可された後に実行できる操作を制御する。
      > エージェントは取得したコンテンツやツールの応答に影響され得る。ネットワーク制限は、プロンプトの外側に追加の境界を設け、データの送信先と到達できるツールを絞る。例えば、承認済みサポート サービスを読むエージェントに、不特定のアップロード サイトへの接続まで許可する必要はない。
      >
      > Copilot Studio と Global Secure Access の統合には通信の転送が必要であり、条件付きアクセスに関連付けたプロファイルではなく、テナントのベースライン セキュリティ プロファイルを使う。モデル呼び出し、一部のナレッジ経路、カスタム ツール種別などに文書化された対象外がある。Agent Grid は、限定プレビューで対応するコンピューティング経路上の明示的な登録ワークロードを対象とする。ネットワークで許可した宛先でも、アプリの認可と重要なツール操作の承認は必要である。
      > Source: [Copilot Studio エージェント向けの Global Secure Access](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-secure-web-ai-gateway-agents)
      > Source: [Agent Grid enrollment and preview scope](https://learn.microsoft.com/en-us/azure/agent-grid/overview)

      - Azure Agent Grid（限定プレビュー） {#agent-grid}
        > Message: Azure Agent Grid は、登録済みエージェント ワークロードの外側に ID ベースのネットワーク制御を設ける。
        > Fact: 限定プレビューで対応する ACI サンドボックスと AKS デプロイのうち、明示的に登録したワークロードを保護対象とする。
        > Fact: SPIFFE ワークロード ID により、変化する IP アドレスではなくワークロード自体にネットワーク ポリシーを追従させる。
        > Fact: 宛先と MCP ツールのポリシーにより、サンドボックスの外側で接続先サービスと対応するツール呼び出しを制限する。
        > Fact: 顧客所有の Azure AI Content Safety で対応する Prompt Shields 検査を行い、フロー ログでポリシー判断を確認する。
        > Agent Grid は、登録済みワークロードの外側にネットワークの適用境界を加える。オープンなワークロード ID 標準である SPIFFE に基づく短期 ID を発行し、相互認証された暗号化トンネルで通信を運ぶ。ポリシーはワークロード ID を選び、その通信を許可、遮断、検査できる。コンピューティングの接続は登録の準備であり、保護は登録済みメンバーに適用される。
        >
        > 限定プレビューでは、指定された Azure Container Instances（ACI）サンドボックスと Azure Kubernetes Service（AKS）の構成をサポートする。Foundry ホステッド エージェント、Container Apps、Copilot Studio などの他のホストは、このプレビューの対象外である。Prompt Shields 検査には、接続した顧客所有の Content Safety リソースを使う。このプレビューでは Grid のワークロード ID は Entra Agent ID に接続されておらず、リージョンとホストの要件も重要な設計条件となる。
        > Source: [Azure Agent Grid の範囲、ID、プレビューの制限](https://learn.microsoft.com/en-us/azure/agent-grid/overview)

  - Copilot 向けのデータ準備 {#copilot-readiness}
    > Message: Copilot データ準備は、情報をより安全に発見し、より有用に再利用できる状態にする。
    > Fact: 権限と共有のレビューにより、業務上の必要を超えて広がったアクセスを減らす。
    > Fact: 秘密度の分類とデータ セキュリティの知見により、重要な露出情報から整理する。
    > Fact: コンテンツ所有者とライフサイクルの管理により、古い資料が誤解を招く回答源になることを防ぐ。
    > Fact: SharePoint Advanced Management と対応する DSPM の知見で、ガバナンスと対応の優先付けを支える。
    > Copilot は、既にアクセス権を持ちながら以前は見つけにくかったコンテンツを利用者に提示できる。そのため準備は、誰がサイトにアクセスでき、誰が内容を所有し、情報が引き続き利用に適しているかという情報資産の確認から始まる。過剰共有の削減はアクセス境界を改善し、古い内容の修正は回答品質を改善する。
    >
    > SharePoint Advanced Management はコンテンツ ガバナンスを支え、対応する Data Security Posture Management（DSPM）の知見は露出と保護の不足の優先付けを助ける。これらは情報アクセスの作業領域であり、AI 導入全般の計画を置き換えるものではない。所有責任、アクセス レビュー、コンテンツのライフサイクル判断は展開後も続く。
    > Source: [SharePoint のコンテンツ ガバナンスとアクセス管理](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
    > Source: [AI データ セキュリティ向けの Purview 制御](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)

    - 機密データの露出 {#ai-data-exposure}
      > Message: AI のデータ露出を減らすには、取得できる情報と開示できる先の両方を制御する。
      > Fact: 最小特権と過剰共有の整理で、利用者やエージェントが取得できる機密情報を絞る。
      > Fact: Information Protection のラベルで秘密度を識別し、対応する利用環境で保護を適用する。
      > Fact: DLP ポリシーで、情報の流れにおける対応する危険な操作を監査または制限する。
      > Fact: プロンプト、応答、コネクタの経路から、取得情報が再利用や外部開示へ変わる箇所を把握する。
      > AI は情報の発見、組み合わせ、再利用を容易にする。そのためアクセスの確認では、取得する ID と、結果を返したり別のシステムへ送ったりする経路を考える必要がある。不要なアクセスを取り除けば、情報がプロンプトやツール結果に入る前に、取得元で露出を減らせる。
      >
      > Microsoft Purview Information Protection は分類と対応する保護を提供し、データ損失防止（DLP）は対応するデータ操作にポリシーを適用する。これらは相互補完的である。例えば、従業員が社内文書に正当にアクセスできても、その内容を外部 AI サービスへ送ることは制限され得る。適用する制御は、具体的な場所と操作に対応している必要がある。
      > Source: [情報保護と秘密度ラベル](https://learn.microsoft.com/en-us/purview/information-protection)
      > Source: [データ損失防止の対応範囲とポリシー設計](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)

    - コンテンツのライフサイクル {#ai-content-lifecycle}
      > Message: コンテンツのライフサイクル管理は、保持すべき記録を失わずに、AI が現行情報を使えるようにする。
      > Fact: コンテンツ所有者が、正確性、アクセス、継続的な業務利用に責任を持つ。
      > Fact: レビューと修正により、古い手順が業務上の回答を左右することを避ける。
      > Fact: アーカイブと情報源の選択により、保持する記録と AI の現役情報源に適した内容を分ける。
      > Fact: 保持と廃棄のルールにより、法務と業務の義務を守りながら不要な露出を減らす。
      > アクセス権が正しくても、古い文書が良い回答源とは限らない。所有者は、内容が引き続き正確で有用か、修正が必要か、アーカイブすべきか、削除できるかを判断する。これらの判断は、回答品質と、発見可能な機密情報の量の両方に影響する。
      >
      > 保持と整理は関連するが異なる。例えば、旧手順は法的記録として残す必要があっても、業務で AI が使う情報源は現行手順にすべき場合がある。ライフサイクルの判断では必要な記録を保存し、過去の証拠と現在の指針の違いを明確にする。
      > Source: [保持、削除、データ ライフサイクルのポリシー](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)

  - AI アプリとエージェント {#ai-apps}
    > Message: 本番エージェントは業務アプリケーションであり、判断と操作に明確な境界が必要である。
    > Fact: タスクとモデルの設計で、目的を適切なナレッジ、ツール、許容する失敗時の動作に結び付ける。
    > Fact: エージェント ID と実行時ガードレールで、データ アクセス、ツール実行、不適切な内容を制限する。
    > Fact: エージェント評価とバージョン管理で、動作変更を検証可能にし、リリースを戻せるようにする。
    > Fact: 脅威検出とアプリケーションの回復性で、依存サービスをまたぐ調査と復旧を支える。
    > エージェントは、モデル、検索、ツール、実行 ID を組み合わせる。設計はタスクの契約から始まる。何を実現し、どの情報を使い、何を禁止し、完了できない場合に利用者がどう回復するかを定める。モデル選定はシステムの一部であって、セキュリティ境界そのものではない。
    >
    > 評価はリリース前に代表的な動作を検証し、ガードレールとバックエンドの認可は実際の実行を制限する。モデル API、データ ストア、ID サービス、ツールは、それぞれ独立に故障し得る。重要な操作の結果が不明な場合には、再試行の前にバックエンドの結果を照合し、一時的な障害によって業務操作が重複しないようにする。
    > Source: [Foundry Agent Service の概念と機能](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)

    - エージェントの評価 {#agent-evaluations}
      > Message: エージェント評価により、有用で安全な動作の再現可能な証拠に基づいてリリースを判断できる。
      > Fact: 代表的なデータセットで、明示した合格基準に沿ってタスク成功、回答品質、ツール動作を検証する。
      > Fact: Foundry のルーブリックと Copilot Studio のテスト セットで、各基盤に適した方法でリリース候補を比較する。
      > Fact: ID を考慮したテストとバックエンドの証拠により、回答文だけでは分からない権限違反や重要な副作用を明らかにする。
      > Fact: 結果をバージョン管理し、モデル、プロンプト、検索、ポリシーの変更を回帰とロールバックの判断に結び付ける。
      > 評価は期待する動作を定め、代表的なケースを繰り返し実行する。Foundry はタスク固有のルーブリックと組み込み評価器を、Copilot Studio はテスト セットとケース別の会話記録やアクティビティ マップを提供する。集計スコアはリリース比較に役立ち、個別の失敗は修正点を明らかにする。
      >
      > ID と実行経路もテストの一部である。Copilot Studio の評価はサインイン中の利用者として実行され、指定された認証方式を対象とするため、管理者の結果が従業員のアクセスを代表するとは限らない。アプリケーション レベルでは、承認拒否、不正なバックエンド操作、モデレーション障害に加え、利用可能であるべき正当な要求も試す。エージェントの説明文だけでなく、実際のツールの効果を確認する。
      >
      > 結果には、評価したエージェントの版、モデル、ツール、ポリシー、データセット、ID を残す。評価はリリース判定を支え、実行時の認可とガードレールは実通信で境界を適用する。この役割の違いから、ベンチマークのスコアだけではリリース条件を定められないことが分かる。
      > Source: [Foundry エージェントの評価](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
      > Source: [Copilot Studio エージェントの評価](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)

      - Microsoft Foundry の評価 {#foundry-evaluations}
        > Message: Foundry の評価は、アプリ固有の期待を、エージェントのリリースを比較できる証拠に変える。
        > Fact: タスク固有のルーブリックで、ポリシー順守やツール利用の正確性などの基準を表す。
        > Fact: 組み込みの品質、エージェント、安全性評価器で、同じ代表データセットを異なる観点から評価する。
        > Fact: エージェントを対象とする実行で、応答とツール呼び出しの証拠を取得し、ケース単位で失敗を分析する。
        > Fact: 一貫したデータセットと基準により、エージェントや依存先の変更による回帰を明らかにする。
        > Microsoft Foundry は、対応するエージェントを、タスクに合わせたルーブリックとデータセットで評価できる。ルーブリックは、回答の説得力だけを見るのではなく、重み付きの評価基準を記述する。組み込み評価器を加えれば、品質、安全性、エージェント動作を併せて測定できる。
        >
        > 評価の証拠は、個々のケースとツール呼び出しまでたどれる必要があり、それによって低いスコアの原因を説明し修正できる。同じスキーマと指標での実行は、有意義な比較を支える。リージョン制限と権限は機能ごとに異なり、バックエンドの認可には実際の ID と操作経路を通すテストも必要である。
        > Source: [Foundry エージェントの評価](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)

      - Copilot Studio の評価 {#copilot-evaluations}
        > Message: Copilot Studio のテスト セットは、ナレッジや動作が変わっても品質確認を繰り返せるようにする。
        > Fact: 生成、インポート、手動作成したテスト セットで、個別の質問や会話を検証する。
        > Fact: 複数のテスト方法で、回答品質と対応するコンテンツ安全性の観点を評価する。
        > Fact: ケース別の会話記録とアクティビティ マップで、結果に寄与したリソースを確認する。
        > Fact: サインイン中の利用者として実行するため、テスト ID もリリース判断の証拠の一部になる。
        > 文書化された標準ハーネスを使うエージェントでは、Copilot Studio の評価でテスト セットを繰り返し実行し、回答を期待する応答や品質基準と比較する。同じケースを使うことで、ナレッジ、指示、ツールの変更後の回帰を発見できる。結果には集計スコアと個別の会話記録、アクティビティ マップが含まれ、対応する API と自動化によりリリース手順へ組み込める。
        >
        > 評価はサインイン中の利用者として実行される。対応する構成は「認証なし」と「Microsoft で認証する」であり、「手動で認証する」は未対応である。そのため管理者の成功結果だけでは、他の利用者とのアクセスの違いを見落とし得る。未対応の認証経路や重要なバックエンドへの効果には、適切な別のテスト方法が必要である。
        > Source: [Copilot Studio エージェントの評価](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)

    - 実行時のガードレール {#guardrails}
      > Message: 実行時ガードレールは、稼働中のエージェントを内容、アクセス、操作の境界内に保つ。
      > Fact: コンテンツ モデレーションとプロンプト インジェクション検査は、利用者入力、取得資料、応答にある異なるリスクを検査する。
      > Fact: ツール制限、最小特権、承認により、モデルへの指示とは独立して業務への影響を絞る。
      > Fact: Copilot Studio は管理型の保護を、ハーネス固有のモデレーション、資格情報、コネクタ管理と組み合わせる。
      > Fact: Foundry は対応するモデル、エージェント、ツールの境界に明示的なポリシーを適用し、実効範囲はランタイムに依存する。
      > 内容の検査は、情報が許容されるか、操作を誘導する内容かを判定する。認可は、ある ID が操作を実行できるかを判定する。返金を行うサポート エージェントには両方が必要である。返金 API は注文の所有関係と上限を確認し、重要な返金にはその注文と金額に対する承認を要求できる。これはアプリ設計の例であり、両製品が自動で提供する返金保護ではない。
      >
      > Copilot Studio は公開済みエージェントに管理型の脅威検出を提供する。標準ハーネスではエージェントのモデレーションの既定値は High だが、トピックやプロンプト ツールの設定が実際の経路に影響する。対応するツールの実行前確認は別設定で既定値は No であり、実行資格情報によってバックエンドに届く権限が決まる。
      >
      > Foundry のエージェント向けコンテンツ安全性ガードレールはプレビューで、ツール呼び出しと応答の検査には対応ツールが必要である。Copilot ハーネスを使わないプロンプト エージェントでは、明示したポリシーが継承したモデル ポリシーを置き換える。一方、ホステッド エージェントではモデルと任意のエージェント境界のポリシーが独立し、後者には rai_config が必要である。Toolbox の承認メタデータは、利用するランタイムで適用する。
      >
      > 失敗時の動作も適用の一部である。ホステッド エージェントの非同期モデレーションは、テキストの送信後に違反を検出することがあり、HTTP 200 でもストリームがフィルター エラーで終わり得る。ポリシー不在、Invocations の選択設定の不一致、一部のモデレーション障害では未検査のまま通る場合がある。実際のプロトコルで試し、独立した操作制限を維持する。
      > Source: [Content Safety のチェックと範囲](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
      > Source: [AI エージェントの ID と認可](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
      > Source: [Copilot Studio moderation and overrides](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-source-settings)
      > Source: [Foundry policy assignment and runtime scope](https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview)
      > Source: [Hosted-agent streaming and failure behavior](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agent-guardrails)
      > Source: [Tool confirmation and credentials](https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-tools-custom-agent)
      > Source: [Hosted-agent toolbox approval enforcement](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/use-toolbox-hosted-agent)

      - プロンプト インジェクション {#prompt-injection}
        > Message: プロンプト インジェクション対策は、信頼できない内容がエージェントの操作権限になることを防ぐ。
        > Fact: 信頼の分離により、利用者の文章、取得文書、ツール結果を、特権的な指示ではなくデータとして扱う。
        > Fact: Prompt Shields は、直接のユーザー プロンプト攻撃と、渡された文書に隠れた指示を区別する。
        > Fact: チャットへの入力だけでなく、実際の検索とツール応答の経路を検査対象にする。
        > Fact: ツールの範囲、バックエンドの認可、重要な操作の承認により、検出を逃れた場合の影響を絞る。
        > プロンプト インジェクションは、AI システムが処理する内容を使って動作を変えようとする。例えば、検索されたサポート文書に、顧客記録を別の宛先へ送る指示が含まれている場合がある。この指示は信頼できない文書の一部であり、処理手順や呼び出し元の権限を変更する許可ではない。
        >
        > Azure AI Content Safety の Prompt Shields は攻撃の検出結果を返し、単独 API の呼び出し側が遮断、除外、エスカレーションを実装する。Foundry ではユーザー プロンプト攻撃の検出は既定で有効だが、文書攻撃には明示的な設定が必要である。エージェントのツール応答検査はプレビューで、対応ツールに限られる。Copilot Studio は、独自の保護画面を通じ、公開済みエージェントに管理型の脅威検出を提供する。
        >
        > 検出は最小特権とツール承認を補完する。直接入力と取得コンテンツの経路を別々に試し、攻撃を説明する正当な文書や、アプリで使う言語も含める。Prompt Shields は主に英語で学習と評価が行われているため、日本語の性能は英語の結果から推測せず評価する。
        > Source: [Prompt Shields の攻撃パターンと検出](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection)
        > Source: [Foundry supported tool boundaries](https://learn.microsoft.com/en-us/azure/foundry/guardrails/intervention-points)
        > Source: [Copilot Studio managed threat detection](https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-agent-runtime-view)

      - 有害コンテンツ {#harmful-content}
        > Message: コンテンツ モデレーションは、正当な専門業務の利用を保ちながら有害なやり取りを減らす。
        > Fact: 有害カテゴリとしきい値で、アプリが拒否すべき入力と出力の内容を定める。
        > Fact: Copilot Studio には、既定値と優先順位が異なるエージェント、トピック、プロンプト ツールの設定がある。
        > Fact: Foundry ポリシーで、対象境界に対応するリスク、介入点、ブロック レベルを選ぶ。
        > Fact: 許可と禁止の代表例により、誤検出、見逃し、不適切なブロック時の応答を明らかにする。
        > 有害コンテンツのフィルターは、憎悪、性的内容、自傷、暴力などのリスクを扱い、事実の根拠やアクセス権の確認とは別である。正当なインシデント対応の記事が、虐待を支持せずに説明する場合もあるため、厳しいしきい値はアプリが支える業務に照らして評価する必要がある。
        >
        > Copilot Studio の標準ハーネスでは、エージェントと生成型回答のモデレーションは既定で High であり、トピック設定がエージェント設定に優先する。管理型のプロンプト ツールは既定で Moderate で、完了後の応答経路が上書きに影響する。プロンプト ビルダーで Anthropic または Azure AI Foundry モデルを選ぶと、モデレーションのスライダーは使えない。
        >
        > Foundry のブロック レベルと分類された重大度は異なる。Low は高重大度、Medium は中と高、High は低から高をブロックする。エージェント向けコンテンツ安全性制御と対応するツール境界はプレビューである。ブロックとサービス障害の利用者への表示を設計し、非同期ストリーミングでは後から検出する前に内容が届き得ることも考慮する。
        > Source: [Content Safety の入力・出力チェック](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
        > Source: [Copilot Studio moderation precedence](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-source-settings)
        > Source: [Prompt-tool moderation settings](https://learn.microsoft.com/en-us/microsoft-copilot-studio/prompt-model-settings)
        > Source: [Foundry blocking levels and agent scope](https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview)

      - Azure AI Content Safety {#content-safety}
        > Message: Azure AI Content Safety は、アプリ固有の安全制御に使える再利用可能な検出機能を提供する。
        > Fact: テキストと画像の分析で、対応する有害コンテンツのカテゴリと重大度を分類する。
        > Fact: Prompt Shields は、利用者入力や渡された文書でモデルの動作を変えようとする試みを検出する。
        > Fact: 単独 API はアプリの判断材料を返し、Foundry は対応する分類器をガードレール ポリシーへ統合する。
        > Fact: 機能ごとの言語、モダリティ、ライフサイクルの範囲を確認し、アプリに適した検査を選ぶ。
        > Content Safety は異なる問いを扱う。有害コンテンツ分類は暴力などのカテゴリを識別し、Prompt Shields は動作を誘導するパターンを識別する。丁寧な文章のインジェクションが有害カテゴリの分類を通過する例は、これらを同じ機能と見なせない理由を示す。
        >
        > 単独 API の呼び出し側は、内容の許可、遮断、審査、除外と、検査失敗時の動作を決める。Foundry は対応する制御を設定した境界へ統合し、Copilot Studio は、単一のスライダーですべての単独 API を公開するのではなく、独自の管理型モデレーションを提供する。リソースの認可とツール承認は、別の操作制御として必要である。
        >
        > 利用可能性は機能、言語、統合により異なる。文書化された 2027 年 4 月 30 日の廃止には、Groundedness 検出やカスタム カテゴリ（rapid）などの指定されたプレビュー機能が含まれるが、Content Safety 全体や Foundry ガードレール全体の廃止ではない。アプリの実際の内容と言語に必要な機能を選び、検証する。
        > Source: [Azure AI Content Safety](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
        > Source: [Prompt Shields behavior and defaults](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection)

      - ツール利用の承認 {#tool-approvals}
        > Message: ツール承認は、エージェントの提案と重要な業務操作の間に、権限ある判断を置く。
        > Fact: 実行前に、対象操作、対象リソース、重要な引数を特定して承認する。
        > Fact: 最小特権は常時のアクセスを絞り、承認ゲートは許可可能な個別操作を進めるか判断する。
        > Fact: Copilot Studio のツール確認は、資格情報や業務上必要な承認ワークフローとは別である。
        > Fact: Foundry の承認は、ホステッド エージェントの Toolbox メタデータを含め、実行経路で適用する必要がある。
        > 返金やアクセス変更を提案するエージェントが、自らの操作を認可すべきではない。有効な承認は、呼び出し元、リソース、重要な引数に結び付け、金額や受取人が変われば新しい判断を求める。拒否または期限切れなら実行を止め、完了が不明なら再試行の前に照合する。これらはアプリ設計の要件であり、すべての確認ダイアログが備える機能ではない。
        >
        > Copilot Studio の標準ハーネスでは、対応するツールに実行前のエンド ユーザー確認があり、既定値は No である。利用者の確認は上司の承認を代替せず、作成者提供の資格情報の権限も狭めない。Foundry の MCP 統合では、アプリが承認要求と応答を扱う。Toolbox を使うホステッド エージェントでは、require_approval メタデータだけでエンドポイントが呼び出しを止めることはなく、利用ランタイムが各呼び出しを保留し、判断を適用する必要がある。
        > Source: [エージェントの ID、認可、ガバナンス](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)

    - エージェント ID {#agent-identity}
      > Message: 独立したエージェント ID により、アクセスの帰属、レビュー、個別の取り消しが可能になる。
      > Fact: エージェント専用のプリンシパルで、操作を共有の人間用アカウントではなく責任の明確なエージェントに結び付ける。
      > Fact: 委任アクセスは利用者の権限を使い、アプリケーション権限は異なる範囲で自律的なアクセスを可能にする。
      > Fact: ワークロード ID の方式で、マシンとサービス間の呼び出しの認証と資格情報を管理する。
      > Fact: Entra Agent ID は、対応する統合に専用のエージェント ID とガバナンスのモデルを加える。
      > バックエンドが認識する ID によって、実行できるアクセス確認と監査記録が決まる。従業員との会話であっても、ツールがその従業員の権限を使うとは限らない。そのため、利用者の委任アクセスと自律的なアプリケーション権限は、明示的に設計し検証する必要がある。
      >
      > ID を分ければ、無関係な利用者やエージェントを停止せずに、帰属の確認、アクセス レビュー、取り消しを行える。リソース権限と資格情報の扱いも、この分離を維持しなければならない。Entra Agent ID はこの基盤にエージェント固有の機能を加え、検出とインベントリは活動の発見と所有責任の確立を補完する。
      > Source: [Agent ID の ID、アクセス、ライフサイクル](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)

      - Microsoft Entra Agent ID {#agent-id}
        > Message: Microsoft Entra Agent ID は、オンボード済みエージェントに専用の ID とガバナンスの基盤を与える。
        > Fact: エージェント ID で、エージェントを独立した非人間のプリンシパルとして認証、認可する。
        > Fact: エージェント ID ブループリントで、関連 ID のテンプレートと一貫した管理を提供する。
        > Fact: 対応する統合経路により、Microsoft と他社のエージェントを ID モデルへ取り込む。
        > Fact: 所有責任、ライフサイクル、対応するアクセス保護で、エージェントの権限を企業ガバナンスに結び付ける。
        > Entra Agent ID は、エージェント ID と ID ブループリントにより Entra の機能を拡張する。個々の ID はエージェントの権限と活動を区別し、ブループリントは関連するエージェント ID を作るテンプレートとなる。これにより、広い権限の共有人間用資格情報に頼らず、増えるエージェントを管理しやすくする。
        >
        > ID 制御でアクセスを管理するには、対応する統合経路を使う必要がある。ID 基盤、個別のセキュリティ保護、Agent 365 の管理には、それぞれ異なる前提条件とライセンスがある。検出したシャドー エージェントにも、オンボードと権限の判断が必要である。利用者からの委任権限と自律的なアプリケーション アクセスは、設計上明確に区別する。
        > Source: [Microsoft Entra Agent ID と統合要件](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)

    - モデル選択 {#llm-selection}
      > Message: タスクの品質、運用、データの要件を同時に満たすモデルと基盤を選ぶ。
      > Fact: モデルの評判だけでなく、タスク評価で有用な成果、安全性、ツール動作を比較する。
      > Fact: 待ち時間、コンテキスト制限、ワークフロー全体の費用から、高機能なモデルが実用的か判断する。
      > Fact: デプロイとデータ処理の選択で、情報をどこで、どの条件で扱うかを定める。
      > Fact: Foundry と Copilot Studio は統合と管理の文脈が異なり、フォールバック先にも同じ評価が必要である。
      > モデル選定は順位付けの競争ではなく、システム設計上のトレードオフである。一般的なベンチマークで優れたモデルでも、アプリの言語、検索情報源、ツール処理には適さない場合がある。代表的なタスクのケースにより、待ち時間と費用に加えて、その違いを明らかにできる。
      >
      > プラットフォームは、統合上の責任、ID 経路、実効的な安全制御も左右する。処理するデータには、デプロイ形態とプロバイダーの条件が関わる。フォールバックのモデルや構成も一つのリリース候補であり、エンドポイントに接続できるだけで採用せず、同じ重要タスクで評価する。
      > Source: [Foundry のエージェントモデルとサービス機能](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
      > Source: [テストケースによる Copilot Studio エージェントの評価](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)

      - Microsoft Foundry {#foundry}
        > Message: Microsoft Foundry は、モデル、ツール、ランタイムの選択を AI アプリのライフサイクルにまとめる。
        > Fact: Agent Service は、異なるオーケストレーション要件に対し、管理型プロンプト エージェントと独自コードのホスティングを提供する。
        > Fact: モデルと再利用可能な Toolbox で、タスク設計を対応する推論とツール統合に結び付ける。
        > Fact: 評価とトレースで、リリース前後のタスク品質と実行動作を把握する。
        > Fact: ID とガードレールを明示的に設定し、選んだランタイムに合わせて境界を構成する。
        > Foundry は、AI アプリの開発と運用のための構成要素を提供する。プロンプト エージェントは、指示、モデル選択、ツールを設定として表し、ホステッド エージェントは管理されたホストで独自のコードを実行する。評価と可観測性により、これらの選択をタスクの成果と実行時依存関係の証拠に結び付ける。
        >
        > 安全性の設定はランタイムに依存する。エージェント向けコンテンツ安全性ガードレールはプレビューで、対応する境界とツールだけを検査する。Copilot ハーネスを使わないプロンプト エージェントでは、明示したエージェント ポリシーが継承したモデル ポリシーを置き換える。ホステッド エージェントではモデルのフィルターが残り、rai_config により独立したエージェント境界のモデレーションを任意で加える。Agent Service 外で登録したエージェントに、これらが自動適用されるわけではない。
        >
        > ツールの資格情報、バックエンドの認可、承認の適用はアプリ側の判断として残る。ホステッド エージェントの Toolbox 承認メタデータはランタイムで処理する必要がある。プロトコル設定、ストリーム終端のエラー、モデレーション障害時の動作も重要であり、ポリシー名を選ぶことと、デプロイ済みの制御を実際に試すことは異なる。
        > Source: [Foundry Agent Service](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
        > Source: [Foundry policy assignment and runtime scope](https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview)
        > Source: [Hosted-agent streaming and failure behavior](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agent-guardrails)

      - Microsoft Copilot Studio {#copilot-studio}
        > Message: Copilot Studio は、ローコードのエージェント開発を、管理されたナレッジと業務ツールにつなげる。
        > Fact: トピック、ナレッジ ソース、コネクタで、タスクに合った会話と操作を組み立てる。
        > Fact: Power Platform データ ポリシーで、対応するコネクタ、エンドポイント、公開機能を制限する。
        > Fact: 管理型の脅威検出と設定可能なモデレーションにより、製品固有の設定を通じて実行時に保護する。
        > Fact: テスト セットとケース別の証拠で、指示、ナレッジ、ツールの変更に伴う品質レビューを支える。
        > Copilot Studio は、ローコード作成、管理型オーケストレーション、Power Platform 管理に近い形で実装したい場合に適している。ツールで業務システムへ接続するため、コネクタ権限と公開権限は単なる実装詳細ではなく、中心的な設計判断になる。
        >
        > 公開済みエージェントには管理型の脅威検出がある。標準ハーネスには、既定値と優先順位が異なるエージェント、トピック、プロンプト ツールのモデレーション設定がある。「根拠のない応答を許可する」は別のナレッジ設定であり、事実の正確性を保証しない。ツール確認も別設定で、対応するツールでは既定値が No である。
        >
        > 作成者提供の資格情報を使うツールは、会話中の利用者ではなく、その接続の権限で動作し得る。そのため機密性の高い操作には、範囲を絞った資格情報とバックエンドの認可を使い、必要なら業務承認のワークフローも設ける。評価は対象の利用者 ID と公開経路を含める。適用する設定は、ハーネス、モデル、チャネルの違いに左右される。
        > Source: [Copilot Studio の評価と運用上の制限](https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-agent-evaluation-intro)
        > Source: [Knowledge and moderation settings](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-source-settings)
        > Source: [Tool confirmation and execution credentials](https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-tools-custom-agent)
        > Source: [Published-agent threat detection](https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-agent-runtime-view)

    - バージョンとリリースの管理 {#version-control}
      > Message: リリース管理は、コードだけでなくエージェントの動作を追跡し、元に戻せるようにする。
      > Fact: プロンプト、モデルの版、検索情報源、ツール、ポリシー、構成をまとめてリリース記録に残す。
      > Fact: 代表的な評価をゲートにし、展開を広げる前に動作の回帰を見つける。
      > Fact: 段階的な展開と運用監視により、テスト ケースで見逃した影響を把握する。
      > Fact: ロールバック基準と依存関係の記録で、動作が許容できなくなった場合に戻す対象を特定する。
      > エージェントはコードのコミットがなくても動作が変わり得る。プロンプト、モデル設定、検索情報源、ツールの変更が回答や操作を変えるためである。リリースの識別にはその組み合わせを記録し、固定した依存先と独立に変わる依存先を区別する必要がある。
      >
      > 安全なデプロイの考え方はエージェント全体に適用する。評価の証拠で昇格を判断し、段階的な公開で影響を絞り、監視で本番の動作を確認する。実行ファイルを戻すだけで以前のサービスに戻ると考えず、ロールバック計画で対象の構成と依存関係を特定する。
      > Source: [安全な展開手法とリリースゲート](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
      > Source: [回帰チェックとしてのエージェント評価](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)

    - AI の脅威検出 {#ai-threat-detection}
      > Message: AI 脅威検出は、稼働中の不審な活動を調査と対応の経路につなげる。
      > Fact: 実行時のセキュリティ監視で、リリース前の回答テストを超えた AI ワークロードの不審な活動を識別する。
      > Fact: クラウドの態勢管理とワークロード保護で、AI リスクに構成、ID、依存関係の文脈を加える。
      > Fact: エージェントの版、実行 ID、ツールのトレースにより、影響を受けた処理を特定する。
      > Fact: アラート所有者と対応手順により、検出を封じ込めと是正措置につなげる。
      > 稼働中の AI アプリも、ID、データ ストア、外部依存先を持つクラウド ワークロードである。脅威検出はシステムへの不審な活動を扱い、コンテンツ モデレーションは要求や応答の特定の内容を扱う。そのため評価、予防、セキュリティ監視は異なる問いに答える。
      >
      > Microsoft Defender for Cloud は、リソースとプランごとのオンボードを通じて、対応する AI 態勢管理と脅威保護を提供する。調査には、影響を受けたエージェントの版、ID、ツール経路を特定するアプリ側の証拠も必要である。責任の明確なアラート所有者と対応プロセスが、シグナルを封じ込めと修復につなげる。
      > Source: [Defender for Cloud の保護プランと対応ワークロード](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)

      - Defender for Cloud の AI 保護 {#defender-ai}
        > Message: Defender for Cloud は、AI ワークロードのリスクと攻撃の証拠をクラウドのセキュリティ運用に加える。
        > Fact: AI セキュリティ態勢の機能で、対応ワークロードを検出し、クラウドの文脈で露出を特定する。
        > Fact: AI 脅威保護で、対応するシグナルを用いて不審な生成 AI 活動のアラートを作る。
        > Fact: Defender XDR との統合により、AI ワークロードのアラートを広いインシデントと相関分析する。
        > Fact: リソース別のオンボードと対応責任者の割り当てで、対応する保護を運用上の行動につなげる。
        > Defender for Cloud には、目的の異なる AI 態勢管理と脅威保護がある。態勢管理は弱点を特定し優先付けし、脅威保護は対応する生成 AI の活動を監視してセキュリティ アラートを提供する。Defender XDR との統合は、調査中にアラートと他の活動を相関分析する助けになる。
        >
        > 文書化された AI 脅威保護は、対応する Azure OpenAI と Azure AI Model Inference のモデルを対象とし、画像や音声ではなくテキスト トークンを検査する。適用範囲とオンボードは、リソースと該当プランに依存する。有効な運用にはアラート所有者、エージェントの文脈、対応手順が必要であり、ID の認可とアプリのガードレールも相互補完的な制御として残る。
        > Source: [Defender for Cloud の AI 機能](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
        > Source: [AI threat-protection scope and incident correlation](https://learn.microsoft.com/en-us/azure/defender-for-cloud/ai-threat-protection)

  - AI ゲートウェイ {#ai-gateway}
    > Message: AI ゲートウェイは、共有するモデルとツールの通信に一貫したアクセス、容量、利用のポリシーを与える。
    > Fact: API Management で、ゲートウェイを通る対応通信の認証と選択したポリシーを集中管理する。
    > Fact: トークン クォータで利用者間の共有消費量を配分し、一部の大量利用の影響を減らす。
    > Fact: ルーティングとフォールバックで、失敗時の動作を定めて互換性のあるバックエンドへ呼び出しを分散する。
    > Fact: トークン経済性とショーバックで、利用の証拠を業務価値と費用責任に結び付ける。
    > ゲートウェイは、利用側と対応するモデルやツール API の間に共通のポリシー適用点を作る。多くのアプリがバックエンドを共有し、一貫したアクセス ルール、利用者の識別、使用量の証拠を必要とする場合に有用である。Azure API Management は、別製品ではなく既存のゲートウェイの一部として AI ゲートウェイ機能を提供する。
    >
    > クォータは容量の配分を助け、ルーティングとサーキット ブレーカーは接続先の選択と障害を扱う。これには周辺の設計も必要である。代替モデルを評価し、データ処理の条件を守り、費用報告を請求と照合する。ゲートウェイはそこを通る通信を管理し、業務操作の可否は引き続きバックエンドの認可で決まる。
    > Source: [API Management の生成 AI ゲートウェイ機能](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)

    - Azure API Management {#api-management}
      > Message: Azure API Management は、共有 AI バックエンドと利用者に再利用可能な API ポリシーを適用する。
      > Fact: ゲートウェイ認証と対応するバックエンド資格情報で、モデルとツール API へのアクセスを管理する。
      > Fact: トークン制限ポリシーで、明示的な利用者別カウンター キーを使って消費量を配分する。
      > Fact: バックエンド プールとサーキット ブレーカーで、負荷を分散し、不調な接続先への反復呼び出しを避ける。
      > Fact: トークン メトリックと Application Insights の統合で、利用者別の消費量と運用動作を把握する。
      > AI ゲートウェイは独立製品ではなく、API Management の機能群である。既存の API ゲートウェイを、対応するモデル API、リモートの Model Context Protocol（MCP）サーバー、エージェント API へ広げる。共通の入口により、利用側全体へアクセス、レート、監視のポリシーを一貫して適用できる。
      >
      > トークン ポリシーは利用者固有のカウンター キーを使え、バックエンド プールとサーキット ブレーカーはルーティングと障害を管理する。トークン メトリックには、Application Insights でのアプリ別、利用者別の分析用ディメンションを含められる。利用可能な機能はティアと API スキーマに依存し、バックエンド容量、業務上の認可、会計上の照合は別の設計責任として残る。
      > Source: [Azure API Management の AI ゲートウェイ](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)

    - トークン クォータと公平性 {#selective-throttling}
      > Message: 利用者別の制限により、一つの処理が全員の AI 容量や予算を使い切ることを防ぐ。
      > Fact: 信頼できる利用者識別により、要求数とトークン制限を正しいアプリやチームに割り当てる。
      > Fact: トークン レート制限で短時間の負荷を抑え、期間クォータで長期の利用枠を配分する。
      > Fact: API Management ポリシーで、ゲートウェイを通るモデル通信に対応する制限を適用する。
      > Fact: 明確な拒否、回数を絞った再試行、縮退動作により、利用枠の枯渇が負荷を増幅しないようにする。
      > 要求数だけでは、短い質問と大量文書の分析を同じ一回として扱う。トークンを考慮する制御はこの違いを捉え、利用者別のキーで共有サービスの利用枠を配分できる。API Management は、対応するモデル API に対し、分単位のトークン制限と設定した期間のクォータを提供する。
      >
      > 利用者の利用枠の枯渇と、バックエンド容量の飽和は別の失敗である。ゲートウェイのクォータを増やしてもモデル容量は増えない。アプリは拒否を予測可能に扱い、再試行を制限して、容量不足のサービスへ反復要求を集中させないようにする。公平性のポリシーは他の利用者の有用なアクセスを守るためにある。
      > Source: [AI ゲートウェイのトークン制御と監視](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)

    - ルーティングとフォールバック {#ai-routing}
      > Message: ルーティングで AI の可用性を高めるには、代替先が同じ許容可能な業務を実行できる準備が必要である。
      > Fact: 定めた優先順位や分散方式で、互換性のあるエンドポイントへ呼び出しを配分する。
      > Fact: サーキット ブレーカーと制限付きの障害処理で、不調なバックエンドへの反復要求を避ける。
      > Fact: 障害前に代替先を評価し、タスク品質、ツール動作、資格情報、利用可能容量を確認する。
      > Fact: 複数リージョンの復旧では、第二のエンドポイントだけでなく、データ処理の条件と依存関係も考慮する。
      > ゲートウェイはバックエンド選択と障害ポリシーを集中管理できる。API Management はバックエンド プールとサーキット ブレーカーを提供し、処理の分散と利用不能なサービスの一時回避を支える。これらはルーティングを改善するが、第二のエンドポイントにも適切な容量と動作が必要である。
      >
      > 別のモデルやリージョンでは、回答、ツール利用、データ処理上の義務が変わり得る。復旧設計では、どの失敗なら切り替えるかを定め、代表タスクを代替先で試す。アプリによる拒否を迂回すべき障害と自動的に見なしてはならず、重要なツール操作の結果が不明なら、別の場所で無差別に再試行せず照合する。
      > Source: [AI ゲートウェイのルーティング、負荷分散、回復性](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)

    - FinOps とトークンの経済性 {#finops-tokenomics}
      > Message: AI の費用最適化は、トークン単価だけでなく、有用な成果一件当たりの費用を下げるべきである。
      > Fact: 成果単位の経済性により、支出を正しく完了した業務タスクと比較する。
      > Fact: 入力と出力のトークン、ツール、再試行、評価、運用負荷を処理全体の費用に含める。
      > Fact: 品質と待ち時間を比較し、失敗した作業を増やす安価な構成を見分ける。
      > Fact: ゲートウェイの消費量テレメトリと請求の照合で、予算とショーバックの判断を支える。
      > トークン単価が安くても、完了に長いプロンプト、再試行、多くのツール呼び出しが必要なら、費用は小さくならない。正しく解決した要求など、有用な成果を先に定義し、それを分母として総消費量と運用作業を比較する。
      >
      > API Management は、ゲートウェイ通信に対する対応済みのトークン テレメトリと利用制限を提供する。そのシグナルを、モデル料金、実際の請求、モデル以外の費用と組み合わせる。品質、待ち時間、やり直しのトレードオフが明らかになり、ショーバックにより、消費を生んだチームやアプリへ利用量を対応付けられる。
      > Source: [AI ゲートウェイの利用制御とトークンの可観測性](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)

    - 費用の可視化と配賦 {#chargeback}
      > Message: ショーバックは AI の消費を可視化し、チャージバックは合意した配賦ルールで費用責任を割り当てる。
      > Fact: 利用者 ID とアプリのディメンションで、消費量を生んだチームやサービスに結び付ける。
      > Fact: ショーバックの報告で、金銭を移す前に消費量と費用の要因を説明する。
      > Fact: チャージバックのルールで、合意した会計プロセスに沿って直接費と共通費を配賦する。
      > Fact: 請求との照合で、トークン総数だけでは分からない料金、共有サービス、失敗した作業の費用も扱う。
      > ショーバックは、誰がサービスを使い、何が支出を生んだかに答える。チャージバックはさらに費用責任を割り当てる。どちらにも一貫した利用者 ID と、トークンだけを全費用とせず、共有基盤、ツール、運用作業を説明する配賦モデルが必要である。
      >
      > Application Insights は、計装で値を与えれば、アプリと利用者のディメンションを分析に利用できる。利用報告は実際の請求と合意した共通費ルールに照合する。テレメトリのディメンションは帰属を支え、その消費量をどう請求へ変えるかは会計プロセスで決める。
      > Source: [AI ゲートウェイの利用者と利用状況のテレメトリ](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
      > Source: [Azure のコスト配分ルール](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/allocate-costs)

  - AI の可観測性 {#ai-observability}
    > Message: AI の可観測性は、利用者のタスクが結果、失敗、業務操作に至った過程を説明する。
    > Fact: 相関したトレースで、要求を検索、モデル呼び出し、ツール、依存サービスへ結び付ける。
    > Fact: 品質、待ち時間、エラー、トークン使用量で、利用者の成果が悪化した異なる原因を捉える。
    > Fact: プライバシーを考慮したテレメトリで、機密のプロンプトと応答の収集を絞り、アクセスと保持を管理する。
    > Fact: 本番で得た知見を回帰テストへ変え、将来のエージェント評価とリリースを改善する。
    > 遅い回答や誤った回答は、検索、ツール、モデル呼び出し、アプリの依存先のいずれからも生じ得る。可観測性は、それらの段階を利用者のタスクに結び付け、集計された要求数だけでなく、特定の実行を調査できるようにする。Application Insights は、より広い Azure Monitor 基盤の中で対応する計装を提供する。
    >
    > 機密の内容を既定ですべて記録せず、品質、費用、障害の理解に必要な証拠を収集する。アクセス、保持、ペイロードの扱いは明示的な設計判断である。適切な本番の例はプライバシーを確認して評価ケースへ変え、実際のインシデントと今後のリリース確認を結び付ける。
    > Source: [Azure Monitor のテレメトリと分析](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
    > Source: [エージェント評価による品質調査](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)

    - Application Insights {#application-insights}
      > Message: Application Insights は、AI アプリの性能を各実行の背後にある依存関係へ結び付ける。
      > Fact: 要求、失敗、依存先呼び出しのテレメトリを共通の実行コンテキストに関連付ける。
      > Fact: 対応する AI 計装で、エージェントの動作調査に必要なモデルとツールの証拠を加える。
      > Fact: アプリと利用者のディメンションで、利用分析と費用の帰属を支える。
      > Fact: Azure Monitor の文脈で、アプリの症状を広いサービスの健全性と運用調査につなげる。
      > Application Insights は、Azure Monitor のアプリケーション パフォーマンス監視機能である。適切に計装すると、遅いエージェント要求をモデル呼び出し、検索、ツールまで追い、アプリの症状を依存サービスに関連付けられる。得られる詳細は、実際に使う SDK とプラットフォーム統合に依存する。
      >
      > アプリ、エージェントの版、利用者のディメンションは、調査と利用分析の有用性を高める。値は適切に設計して収集する必要があり、それだけで費用配賦のモデルを提供するわけではない。機密のプロンプトと応答の扱い、トレースへのアクセス、保持期間は、運用目的に合わせて選ぶ。
      > Source: [Azure Monitor と AI エージェント監視](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
      > Source: [Foundry agent instrumentation and integration](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)

- ガバナンスとコンプライアンス {#governance-compliance}
  > Message: ガバナンスはリスク判断の責任を明確にし、義務を運用でき説明できる制御へ変える。
  > Fact: セキュリティの基盤とガバナンス ライフサイクルで、責任共有を所有者が明確な、テストされ維持される制御へ結び付ける。
  > Fact: 規制と監査証跡により、適用される義務を判断記録、運用記録、調査プロセスへ結び付ける。
  > Fact: データ スチュワードシップと AI ガバナンスで、情報利用の承認、結果の評価、リスク変化への対応を担う人を定める。
  > ガバナンスは、サービスやデータセットの所有者、制御の承認者、例外リスクの受容者、改善費用の負担者といった意思決定権限を定める。責任共有でプロバイダーと利用組織の役割を分け、ガバナンス ライフサイクルで要件を設計、テスト、運用、廃止まで管理する。これによりチームやサービスが増えてもセキュリティを再現可能にする。
  >
  > コンプライアンスでは、その仕組みを義務ごとに評価する。プライバシー、AI、業務のレジリエンスでは、個人データに関する請求への対応、AI 評価記録、復旧演習など、必要な証拠と手続きが異なる。監査と調査は、何が起きたかを説明する記録を保全する。データ スチュワードと AI 所有者は技術設定だけでは分からない業務上の文脈を補う。法の適用は活動、組織の役割、法域に依存するため、専門家が境界を解釈し、制御の所有者が裏付けとなる証拠を維持する。
  > Source: [Microsoft Purview のガバナンスとコンプライアンス](https://learn.microsoft.com/en-us/purview/purview)

  - セキュリティの基盤 {#security-foundations}
    > Message: 責任共有とゼロ トラストは、プラットフォームとワークロードのチームに共通のセキュリティ判断基盤を与える。
    > Fact: 責任共有により、クラウド プロバイダーが提供する保護と、利用組織が設計・運用する保護を明確にする。
    > Fact: ゼロ トラストは明示的な検証、最小特権、侵害を想定した設計を組み合わせ、アクセスと侵害の拡大を抑える。
    > Fact: Azure ランディング ゾーンは共通基盤を整え、Well-Architected Framework は個別ワークロードの選択を業務要件に照らして評価する。
    > 責任共有では、サービス モデルと実際の運用分担から考える。マネージド サービスではインフラ運用をプロバイダーへ移せても、ID、データ利用、アプリケーション設定の管理は利用組織に残る。所有者を明確にすることで、制御を選ぶ前に責任の抜けや引き継ぎを把握できる。
    >
    > ゼロ トラストは設計の考え方である。関連する証拠で要求を検証し、必要なアクセスだけを与え、既に一部が侵害されている可能性を想定する。最小特権は ID が行えることを減らし、分離と監視は悪用の封じ込めと検知を助ける。Azure ランディング ゾーンはプラットフォーム共通の判断を一貫して適用し、Azure Well-Architected Framework は個別ワークロードのセキュリティ、信頼性などのトレードオフを評価する。両者で組織共通の基準と実際のアプリケーション リスクを結び付ける。
    > Source: [ランディング ゾーンのセキュリティ設計判断](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/security)

    - Azure ランディング ゾーン {#azure-landing-zone}
      > Message: Azure ランディング ゾーンは、明確なセキュリティ境界と運用責任を持つ再利用可能な基盤をワークロードへ提供する。
      > Fact: ID、サブスクリプション、管理グループにより、所有責任と共通標準を適用する範囲を整理する。
      > Fact: 共通ネットワークとセキュリティ運用により、通信の境界と監視・対応の共通基盤を整える。
      > Fact: Azure Policy により、対応する構成標準を反復可能な評価とガードレールに変え、新しいワークロードにも適用する。
      > Azure ランディング ゾーンは、クラウド基盤を整理するための参照アーキテクチャと実装ガイダンスである。ID、接続、管理、ガバナンスを共通化することで、各ワークロード チームが基盤を一から考える負担を減らす。サブスクリプションと管理グループの構造は、共通制御の適用先と運用担当も決める。
      >
      > ネットワーク構成と通信境界は、ワークロードに必要な通信を支える必要がある。ポリシー イニシアチブは適切な範囲で、対応リソースの要件を評価・適用できる。割り当てを段階導入し、代表的な展開をテストし、例外を記録することで基準の変更を安全に進める。ワークロード チームはこの基盤上にアプリケーション固有の認可、復旧、通信制御を設計し、Well-Architected のレビューで残る設計判断を評価する。
      > Source: [Azure ランディング ゾーンのセキュリティ](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/security)
      > Source: [Azure Policy の定義、割り当て、効果](https://learn.microsoft.com/en-us/azure/governance/policy/overview)

    - Azure Well-Architected Framework {#well-architected}
      > Message: Azure Well-Architected Framework は、業務上の優先事項をワークロード設計の明示的なトレードオフと改善へ変える。
      > Fact: 信頼性とセキュリティにより、可用性、復旧、保護の選択を障害や侵害の影響へ結び付ける。
      > Fact: コスト最適化とパフォーマンス効率により、支出と需要、スループット、応答時間の要件を両立させる。
      > Fact: オペレーショナル エクセレンスにより、可観測性、安全な変更、責任者のいる改善バックログで設計を継続的に支える。
      > このフレームワークは、信頼性、セキュリティ、コスト最適化、オペレーショナル エクセレンス、パフォーマンス効率の 5 本の柱でワークロードを評価する。原則と評価ツールを使い、設計が業務上の優先事項に合う理由を説明する。プラットフォームの共通基準を出発点に、アプリケーション固有の依存関係、利用者、障害モードを検討する。
      >
      > 例えば、復旧時間や許容データ損失を小さくするには、冗長化、バックアップ、運用準備の強化が必要になり、費用と複雑さも増え得る。これらを一緒に評価すると、単一の柱のチェックリストでは見えにくいトレードオフが分かる。判断を記録し、改善担当者を定め、計測と演習で結果を検証することで、一度限りのスコアではなく維持されるアーキテクチャにつなげる。
      > Source: [Azure Well-Architected Framework](https://learn.microsoft.com/en-us/azure/well-architected/)

  - ガバナンスのライフサイクル {#governance-lifecycle}
    > Message: ガバナンス ライフサイクルは、業務リスク、システム、義務が変わっても制御の有用性を維持する。
    > Fact: 要件と所有責任を定め、リスクや義務を目的、責任者、受け入れ基準が明確な制御へ変える。
    > Fact: Policy-as-code と段階展開で、広く強制する前に技術変更をレビュー、テストし、元に戻せるようにする。
    > Fact: 監視と例外レビューで運用証拠を使い、制御の改善、リスク判断の更新、不要な要件の廃止を行う。
    > 制御は要件と、その結果に責任を持つ人の決定から始まる。設計で意図する動作と証拠を定め、代表例をテストし、承認で展開可能な条件を決める。Policy-as-code は、定義のバージョン管理と検証ゲートで技術的な配信を反復可能にする。一方、ライフサイクルは人の役割とリスク判断も管理する。
    >
    > 例えば、展開先リージョンを制限するルールでは、強制範囲を広げる前に許可・禁止の両方をテストする。正当な業務が阻害された場合に備え、所有者は承認済みの版と正式なロールバック経路を用意する。展開後は監視で実際の結果を確認し、例外から要件の調整箇所を見つける。定期レビューでは規制、業務利用、証拠の変化を考慮し、例外の失効や更新、不要な制御の廃止を意図的に判断する。
    > Source: [ガバナンスの監視と制御の継続的改善](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/monitor-cloud-governance)
    > Source: [Policy-as-code のフローと検証ゲート](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)

    - Policy-as-code {#policy-as-code}
      > Message: Policy-as-code は、ガードレールの変更を追跡可能にし、環境をまたぐ配信を安全にする。
      > Fact: 定義、イニシアチブ、割り当て、例外をバージョン管理し、変更ごとの内容を理解してレビュー・承認できるようにする。
      > Fact: DevSecOps のテストで、適合、不適合、境界条件のリソースを確認し、本番への影響を事前に把握する。
      > Fact: GitHub Actions または Azure Pipelines で承認済みポリシーを段階展開し、ドリフト検査で実環境と承認済みの版を比較する。
      > Policy-as-code は、ソフトウェア配信の規律を技術的ガバナンスへ適用する。ポリシー リソースのバージョン管理で変更内容と理由を記録し、相互レビューと自動検証で正当な展開の阻止や意図しないリソース変更を見つける。修復と評価は運用への影響が異なるため、別々にテストする。
      >
      > GitHub Actions や Azure Pipelines は、範囲を限定した ID と承認ゲートでスクリプト検査と対応する Azure Policy リソースの展開を実行できる。展開済み割り当てを評価するのは Azure Policy であり、パイプラインは各環境への配信を管理する。段階展開、既知の承認済み版、ロールバック判断は誤った展開からの復旧を支える。実際の定義、割り当て、除外を承認済みの版と比較すれば、展開成功だけでは見えない手動変更のドリフトも検出できる。
      > Source: [Azure Policy as Code ワークフローの設計](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)

  - ポリシーの適用 {#policy-enforcement}
    > Message: ポリシーの強制適用は、逸脱への応答を選ぶことで、承認済み標準を一貫した運用へ変える。
    > Fact: 監査と拒否は目的が異なる。監査は逸脱を可視化し、拒否は条件に一致する変更を阻止する。
    > Fact: 対応する修復機能で、所有責任と権限を明確にした管理下の変更により、既存の不適合へ対処する。
    > Fact: Azure Policy の割り当てと管理された例外で、適切なリソースへガードレールを適用し、リスク判断の責任を保つ。
    > 承認済み標準は、応答を明確にして初めて運用になる。監査は現在の露出と展開影響の把握に役立ち、拒否は条件に一致する不適合な変更を防ぐ。対応する変更・展開効果を使えば、特定の構成を修正できる。そのため各制御には、単なる強制指示ではなく、結果、範囲、所有者の定義が必要となる。
    >
    > Azure Policy は対応するリソース要件についてこれらを実装する。既存リソースには、変更権限と運用承認を含む意図的な修復計画が必要である。例外には、特定範囲で要件を免除する理由、リスク受容者、再評価時期を記録する。監視の結果をガバナンス ライフサイクルへ戻すことで、標準の実用性と有効性を維持する。
    > Source: [Azure Policy の評価、効果、修復](https://learn.microsoft.com/en-us/azure/governance/policy/overview)

    - Azure Policy {#azure-policy}
      > Message: Azure Policy は、組織が管理する範囲で構成ルールを評価し、リソースのガードレールを大規模に適用する。
      > Fact: 定義とイニシアチブで要件を共通化し、割り当てで管理グループ、サブスクリプション、より小さなリソース範囲へ適用する。
      > Fact: audit で逸脱を把握し、deny で条件に一致する変更を阻止することで、可視化から予防へ段階導入できる。
      > Fact: modify と deployIfNotExists で対象構成を是正し、修復タスクでは権限を付与したマネージド ID を使って対象の既存リソースへ対処する。
      > Azure Policy は、対応するリソース プロパティとポリシー定義のルールを比較する。イニシアチブは関連する定義をまとめ、割り当ては範囲とパラメーターを指定する。これにより、展開可能なリージョンや必須の診断設定などをチーム横断で繰り返し適用できる。適合性の結果は、リソースが割り当てられた要件を満たすかを示し、担当者の対応優先順位付けに役立つ。
      >
      > 効果が応答を決める。audit は逸脱を報告し、deny は条件に一致する変更を阻止する。modify と deployIfNotExists は対応する構成を変更・展開できる。対象となる既存リソースには修復タスクを使い、変更には割り当てのマネージド ID に適切な権限が必要である。範囲、除外、運用責任も制御設計の一部となる。Policy-as-code はレビューと展開の流れを提供し、クラウド態勢の検出結果は新設・改訂すべきガードレールの判断に役立つ。
      > Source: [Azure Policy の概要](https://learn.microsoft.com/en-us/azure/governance/policy/overview)

  - 規制と標準 {#regulations}
    > Message: 適用されるルールを理解すると、人を守り重要サービスを維持するための制御と証拠に優先順位を付けられる。
    > Fact: GDPR は個人データの利用を、適法な目的、本人の権利、ライフサイクル全体での説明責任ある取扱いへ結び付ける。
    > Fact: EU AI Act は AI の用途と組織の役割を、リスク管理、透明性、人による監督の義務へ結び付ける。
    > Fact: NIS2 と DORA はサイバーリスクと運用レジリエンスを扱い、Compliance Manager は範囲を定めた評価、対応、証拠の整理を支援する。
    > 規制は定められた範囲で法的義務を課し、標準は体系的な要件を提供する。標準が契約や規制上の期待事項になる場合もある。適用は主体、活動、法域、役割に依存する。評価では製品のチェックリストから始めず、その範囲を明確にし、関連する義務を担当者、運用手順、証拠へ対応付ける。
    >
    > ここでの例は異なる課題を扱う。GDPR は個人データ処理と権利、EU AI Act は AI のリスクと役割に応じた義務、NIS2 は対象分野のサイバーセキュリティと国内実施法、DORA は金融分野のデジタル運用レジリエンスを対象とする。詳細な要件、例外、適用日は最新情報に基づく専門的な解釈が必要である。Microsoft Purview Compliance Manager は顧客とプロバイダーの責任を含む評価・改善作業を整理し、実際の運用証拠が組織の判断を支える。
    > Source: [Microsoft のコンプライアンス提供内容と責任の境界](https://learn.microsoft.com/en-us/compliance/regulatory/offering-home)
    > Source: [欧州委員会 GDPR の原則](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/principles-gdpr_en)
    > Source: [欧州委員会 AI Act の枠組みと実施](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
    > Source: [欧州委員会 NIS2 の範囲と要件](https://digital-strategy.ec.europa.eu/en/policies/nis2-directive)
    > Source: [ESMA DORA の範囲とレジリエンスの柱](https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/digital-operational-resilience-act-dora)
    > Source: [Compliance Manager の評価、対応、責任](https://learn.microsoft.com/en-us/purview/compliance-manager)

    - GDPR {#gdpr}
      > Message: GDPR は、業務目的を本人の権利とリスクに見合う保護措置へ結び付け、個人データ利用の説明責任を明確にする。
      > Fact: 適法性と目的の限定により、個人データを処理する理由と本人への説明を明確にする。
      > Fact: データ最小化と保存期間の制限で不要な収集・保持を減らし、正確性と適切な安全管理も維持する。
      > Fact: データ主体の権利と説明責任に対応するため、責任者のいる対応手順、リスク評価、取扱いの証拠を整える。
      > 一般データ保護規則（GDPR）は、事項的・地理的な適用範囲に入る個人データ処理を規律する。管理者は処理の目的と手段を決め、処理者は管理者のために処理する。役割によって責任が異なるため、この区別が重要となる。適用範囲、適法な根拠、国際移転、該当する例外は、データベースの所在地だけでなく実際の処理に即して評価する。
      >
      > 目的の限定は収集を明確な用途に結び付け、データ最小化は必要量に絞り、保存期間の制限は保持期間を制約する。例えばサービスは連絡先が必要な理由を記録し、関連担当者だけにアクセスを絞り、保持期間の判断を定める。データ主体からの請求、侵害対応、高リスクとなる可能性が高い処理のデータ保護影響評価には責任の明確な手順が必要である。Compliance Manager は関連する改善対応と証拠を整理し、データ保護の制御は運用上の保護措置の一部を実装する。
      > Source: [Microsoft の GDPR コンプライアンス提供内容と支援ガイダンス](https://learn.microsoft.com/en-us/compliance/regulatory/gdpr)
      > Source: [欧州委員会 GDPR の原則](https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/principles-gdpr_en)

    - EU AI 法 {#eu-ai-act}
      > Message: EU AI Act は、AI の義務を意図する用途と組織の役割へ結び付け、人へのリスクにガバナンスで対処する。
      > Fact: リスクベースの分類で、禁止される行為、高リスク用途、透明性義務を区別し、すべての AI を一律に扱わない。
      > Fact: 提供者と導入者の役割により、文書化、リスク管理、人による監督、監視の責任が決まる。
      > Fact: AI ガバナンスで適用される義務を担当者、評価証拠、用途変更時の再レビューへ結び付ける。
      > EU AI Act は、システムの用途、組織の役割、法的な適用範囲に応じて義務を定めるリスクベースの枠組みである。提供者と導入者は異なる役割であり、汎用 AI モデルには別途の義務がある。チャットボットやエージェントという名称より、意図する目的と実際の提供・利用方法が重要となる。具体的な禁止行為、透明性要件、高リスクのルールは、該当する条文に照らして評価する。
      >
      > ガバナンスは、台帳、分類の根拠、所有責任、文書化、適切な人の監督を通じて要件を運用に落とし込む。エージェント評価は動作について反復可能な証拠を提供し、データ、実行可能な操作、意図する用途の重大な変更は再評価につながる。適用は段階的で、欧州委員会の最新ガイダンスは実施状況や改正の変化も反映するため、個別システムの適用条項と日付は最新の法的確認が必要である。この概要は個別導入の法的分類を決めるものではない。
      > Source: [Microsoft の責任ある AI の資料](https://www.microsoft.com/ai/responsible-ai)
      > Source: [欧州委員会 AI Act の枠組みと実施](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)

    - NIS2 と DORA {#nis2-dora}
      > Message: NIS2 と DORA は、サイバーリスクの統治を、混乱時にも重要サービスを維持する能力へ結び付ける。
      > Fact: NIS2 は対象分野に対し、サイバーセキュリティのリスク管理、経営層の説明責任、重大インシデントの報告を結び付ける。
      > Fact: DORA は金融分野について、ICT リスク、インシデント対応、レジリエンス テスト、外部委託先への依存に焦点を当てる。
      > Fact: 事業継続と復旧演習により、計画をサービス復旧と運用準備の実証へ変える。
      > NIS2 は指定された分野と主体を対象とし、国内法で実施される EU 指令である。DORA は金融分野のデジタル運用レジリエンスに関する EU 規則である。情報通信技術（ICT）への依存は組織をまたいで混乱を広げ得るため、技術的制御に加えて、供給者リスク、インシデント連携、経営責任が重要となる。
      >
      > 両者は適用範囲と法的仕組みが異なる。主体の種類、分野、法域、国内実施要件、関連する分野別ルールにより、適用義務と相互関係が決まるため、置き換え可能なチェックリストとして扱わない。復旧計画と演習は、重要サービスを復旧し依存先を管理できるかを示す。担当者は適用される報告手順と証拠の取扱いも整える必要がある。復旧能力と当局への通知は、異なる運用上の問いに答えるためである。
      > Source: [Microsoft の規制コンプライアンス提供内容](https://learn.microsoft.com/en-us/compliance/regulatory/offering-home)
      > Source: [事業継続、可用性、ディザスター リカバリー](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)
      > Source: [欧州委員会 NIS2 の範囲と要件](https://digital-strategy.ec.europa.eu/en/policies/nis2-directive)
      > Source: [ESMA DORA の範囲とレジリエンスの柱](https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/digital-operational-resilience-act-dora)

    - Microsoft Purview Compliance Manager {#compliance-manager}
      > Message: Microsoft Purview Compliance Manager は、評価要件を担当者のいる改善作業とレビュー可能な証拠へ変える。
      > Fact: 評価は規制、標準、ポリシーの制御をまとめ、対象サービスと責任範囲を明確にする。
      > Fact: 改善アクションで、実装とテストを担当者、状態、メモ、裏付けとなる証拠へ結び付ける。
      > Fact: リスクベースのコンプライアンス スコアで優先順位を付け、Microsoft 管理、顧客管理、共有制御の区別で実行責任を明確にする。
      > Compliance Manager は組み込みおよびカスタム評価を提供し、分散したチェックリストではなく一貫した形で要件を整理する。評価は対象サービスを明確にし、Microsoft が管理する制御、顧客が実装する制御、双方で担う制御をまとめる。利用できる規制テンプレートは組織のライセンス契約に依存する。
      >
      > 改善アクションには実装ガイダンスがあり、作業の割り当て、テスト記録、証拠の保持を行える。例えば、担当者はプライバシー手順を記録し、運用記録を添付して、テスト結果を残せる。証拠には裏付けるシステム、範囲、期間を明記し、運用が変われば更新する。コンプライアンス スコアは重み付けされた対応の進捗をまとめ、労力の優先配分を助ける。法的解釈や運用手順の有効性は、状況に応じた評価が引き続き必要となる。
      > Source: [Purview のコンプライアンス ソリューション](https://learn.microsoft.com/en-us/purview/purview)
      > Source: [Compliance Manager の評価、対応、責任](https://learn.microsoft.com/en-us/purview/compliance-manager)

  - 監査と調査 {#audit-investigation}
    > Message: 監査と調査は、活動を説明可能にし、セキュリティ、内部調査、法的調査に必要な情報を保全する。
    > Fact: Microsoft Purview Audit は、誰が何をいつ行ったかを再構成するための、対応する操作記録を提供する。
    > Fact: Microsoft Purview eDiscovery はケース、保全、コンテンツ検索を整理し、案件とライセンスに応じたレビュー機能を提供する。
    > Fact: 証拠の取扱いでは、保持、調査者のアクセス制御、収集記録を結び付け、説明可能な調査を支える。
    > 操作記録と業務コンテンツは異なる問いに答える。監査記録はアクセスや管理変更などの出来事の再構成に役立ち、eDiscovery は範囲を定めた調査や法的案件に関連する情報を特定・保全する。最初に調査目的を定めると、必要な記録、コンテンツの場所、期間、閲覧を許可する人が明確になる。
    >
    > 調査開始時に証拠を利用できるよう、保持と保全を意図的に設計する。収集範囲、取扱い、レビュー権限の記録は、調査結果の説明と再現を助ける。選択した監査イベントは、セキュリティ情報イベント管理（SIEM）やハンティングで他のテレメトリとの相関にも使える。セキュリティの流れには対応コネクタと保持設計があり、法的案件には独自の保全・レビュープロセスがある。Purview の現行 eDiscovery はケースを中心とし、高度なレビュー機能はライセンスに依存する。
    > Source: [Purview Audit の機能と保持](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)
    > Source: [Purview eDiscovery のワークフロー](https://learn.microsoft.com/en-us/purview/ediscovery)
    > Source: [現行の Microsoft Purview eDiscovery](https://learn.microsoft.com/en-us/purview/edisc)

    - Microsoft Purview Audit {#purview-audit}
      > Message: Microsoft Purview Audit は、対応する Microsoft サービスの操作を検索可能な監査記録から再構成し、調査を支援する。
      > Fact: 統合監査記録は、対応する利用者と管理者の操作を共通の検索体験に集約する。
      > Fact: 操作、利用者、日付の条件で調査対象を絞り、エクスポートと対応 API で追加分析につなげる。
      > Fact: Audit Standard と Premium では保持と調査機能が異なるため、調査に必要な期間に証拠の範囲を合わせる。
      > Purview Audit は、対応する利用者と管理者の操作を記録し、権限を持つ調査者が検索できるようにする。操作、利用者、期間で絞ることでインシデントの時系列を作り、記録のエクスポートや対応 API により分析を進められる。例えば、不審な出来事の前後に記録されたアクセスや管理変更を調べ、他の証拠と関連付けられる。
      >
      > 必要な操作がワークロードで記録され、該当する保持期間内に残っている必要がある。Audit Premium は保持ポリシー、対象記録の長期保持、インテリジェントな分析情報などを追加するが、具体的な利用権と保持動作はライセンス、記録種別、設定に依存する。すべての先行操作が残ると想定せず、代表的な時系列で確認する。監査へのアクセスを制御し、SIEM で使う場合は対応する収集経路と保持を設計する。
      > Source: [Purview のコンプライアンス ソリューション](https://learn.microsoft.com/en-us/purview/purview)
      > Source: [Microsoft Purview Audit の機能と保持](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)

    - Microsoft Purview eDiscovery {#ediscovery}
      > Message: Microsoft Purview eDiscovery は、調査や法的案件に関連する電子情報を、アクセスが管理されたケースへ整理する。
      > Fact: ケース管理で案件、データの場所、調査権限を定め、機微なレビュー作業を管理する。
      > Fact: 保留、検索、エクスポートで、対応する Microsoft 365 サービスの関連コンテンツを特定・保全する。
      > Fact: Premium のレビュー セット、絞り込み、分析で、詳細調査が必要な案件の収集情報を整理・分析する。
      > 電子情報開示は、調査や法的案件に関連する電子保存情報を特定して提供するプロセスである。現行の Purview では、ケースが検索、保留、エクスポートの管理単位となる。対象には Exchange Online、SharePoint、OneDrive、Teams など、文書化された Microsoft 365 の場所にあるコンテンツが含まれる。ケース権限で調査担当者へのアクセスを限定する。
      >
      > 保全要件は通常の保持・廃棄判断を変え得るため、ケース所有者は組織の法務手順と保留を調整する。レビュー セット、絞り込み、分析などの Premium 機能は詳細な検討を支え、ライセンスに依存する。例えば、権限のあるチームが関連メールボックスとサイトを指定して保全し、検索を絞り、取扱いを記録しながら該当資料をレビューできる。従来の体験は、文書化された 21Vianet の例外を除き 2025 年に廃止されたため、実装では現行 eDiscovery のガイダンスを使う。
      > Source: [Purview のコンプライアンス ソリューション](https://learn.microsoft.com/en-us/purview/purview)
      > Source: [現行の Microsoft Purview eDiscovery](https://learn.microsoft.com/en-us/purview/edisc)

  - データの所有責任とカタログ {#data-governance}
    > Message: データ所有責任と維持されたカタログにより、理解でき、信頼でき、責任を持って使える情報を見つけられる。
    > Fact: データ所有者とスチュワードが、業務上の説明責任を定義、利用目的、品質要件へ結び付ける。
    > Fact: カタログのメタデータと系列で、データの意味、出所、変更による下流利用への影響を示す。
    > Fact: フェデレーション型ガバナンスは共通標準と各領域の専門知識を組み合わせ、分類とアクセス制御が機密データの取扱いを管理する。
    > カタログは説明、所有責任、定義、データ系列を通じて、技術的な資産一覧を業務で使える知識へ変える。データ所有者は適切な利用と品質に責任を持ち、スチュワードは利用者が適切なデータを選ぶための文脈を維持する。例えば、同じ「売上」のデータセットでも計算規則や更新頻度が異なり、その差はレポートや AI の結果に影響する。
    >
    > フェデレーション型ガバナンスは、組織共通の標準の下で業務領域に責任を持たせる。検出と分類は資産と機密性を明らかにし、元データのアクセス制御が閲覧・変更権限を決める。カタログ権限とデータソース権限は別である。製品計画では、Microsoft が Purview Unified Catalog と従来のデータ ガバナンス機能の廃止を発表している点が重要となる。新しいデータ ガバナンス アカウントは作成できず、既存機能は 2027 年 11 月 12 日までメンテナンス モードとなり、ガバナンスは Fabric へ集約される。Purview のデータ セキュリティとコンプライアンスは影響を受けない。既存環境では、所有責任、メタデータ、ソース固有の要件を保つ移行評価が必要である。
    > Source: [Purview データ ガバナンスの概要](https://learn.microsoft.com/en-us/purview/data-governance-overview)
    > Source: [Microsoft データ ガバナンス戦略と廃止の発表](https://aka.ms/DG-Deprecation)

    - Microsoft Purview Unified Catalog {#unified-catalog}
      > Message: 既存の Purview Unified Catalog は信頼できるデータ利用を整理するが、廃止の発表を踏まえた移行計画が不可欠である。
      > Fact: ガバナンス ドメインとデータ製品で資産を業務目的ごとにまとめ、必要な情報と責任者を見つけやすくする。
      > Fact: 整備されたメタデータ、品質、データ系列により、スチュワードが信頼性を説明し、対応する資産間の変更影響を追跡できる。
      > Fact: Fabric へのデータ ガバナンス集約に備え、移行計画で蓄積した知識を保つ。既存機能は 2027 年 11 月 12 日までメンテナンス モードとなる。
      > Microsoft Purview Unified Catalog は、ガバナンス ドメイン、データ製品、所有者、整備されたメタデータで技術資産に業務文脈を結び付ける。データ製品は用途に応じて資産をまとめ、品質と系列は適合性や依存関係の理解を助ける。対象範囲は接続済みのソースと維持されたメタデータに依存する。カタログのロール自体は元データへのアクセスを付与しない。
      >
      > Microsoft は Unified Catalog と従来の Purview データ ガバナンス機能の廃止を発表した。新しいデータ ガバナンス アカウントは作成できず、既存機能は 2027 年 11 月 12 日までメンテナンス モードとなり、ガバナンスは Fabric へ集約される。これは Purview のデータ セキュリティやコンプライアンスの廃止ではない。既存利用者は、所有責任、説明、品質管理、系列、ソース対応をどう引き継ぐか評価する必要がある。自動移行や完全な機能同等性を想定せず、実際の要件と移行先の設計を照合する。
      > Source: [Purview のデータ ガバナンス ソリューション](https://learn.microsoft.com/en-us/purview/purview)
      > Source: [Unified Catalog の機能と廃止の通知](https://learn.microsoft.com/en-us/purview/unified-catalog)
      > Source: [Microsoft データ ガバナンス戦略と廃止の発表](https://aka.ms/DG-Deprecation)

  - AI ガバナンス {#ai-governance}
    > Message: AI ガバナンスは、用途ごとに所有者、証拠、明確な運用境界を結び付け、説明責任のある導入を実現する。
    > Fact: AI 台帳に目的、所有者、データ、許可された操作を記録し、実際の用途に基づいて承認を判断する。
    > Fact: エージェント評価と人の監督により、リスク方針を受け入れ基準、リリース証拠、重大変更後の再レビューへ変える。
    > Fact: ID 制御と Power Platform データ ポリシーを対応範囲で適用し、アクセスとコネクタの境界によって承認意図を運用へ結び付ける。
    > AI ガバナンスは、システムの目的、責任者、受容できるリスクを明確にするところから始まる。台帳は用途をデータソース、ID、許可操作、承認状態へ結び付ける。対応環境ではエージェント レジストリの記録も役立つ。一方、EU AI Act などの法的義務の評価は、実際の用途と組織の役割に依存する。
    >
    > 「根拠に基づいて回答する」という原則は、代表的なテスト ケースと受け入れ基準に変えることで実用的になる。評価はリリース判断を支え、人による監督とレビューは重大な用途や条件変化へ対処する。目的、データアクセス、操作の重大な変更は過去の証拠を無効にし得るため、再承認が必要になる。Entra Agent ID は対応する統合経路で ID 制御を提供する。Power Platform データ ポリシーは、対象環境で対応するコネクタの組み合わせやエージェント機能を制限し、バックエンドの認可や操作承認はそれぞれ別の境界を補う。
    > Source: [Purview による AI データの管理と保護](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)
    > Source: [エージェント インベントリの所有責任とライフサイクル](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)
    > Source: [Entra Agent ID と対応する ID 統合](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
    > Source: [Foundry エージェントの評価証拠](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
    > Source: [Copilot Studio のデータ ポリシー制御と適用](https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention)

    - Power Platform のデータポリシー {#power-platform-policies}
      > Message: Power Platform データ ポリシーは、対応するコネクタの組み合わせとエージェント機能を制御し、危険なデータ経路を減らす。
      > Fact: Business、Non-business、Blocked のグループで、対応するコネクタの組み合わせを分離し、またはコネクタの利用を阻止する。
      > Fact: Copilot Studio のポリシー制御で認証を必須にし、対応する HTTP 要求、ナレッジ ソース、チャネル、トリガーを制限できる。
      > Fact: 対応するエンドポイント フィルターで接続先を絞り、環境スコープと強制動作のテストで影響を受けるアプリやエージェントを確認する。
      > データ ポリシーは、Power Platform のアプリ、フロー、Copilot Studio エージェントがサービスへ接続する方法を管理する。Business と Non-business は対応する組み合わせを分離し、Blocked はブロック可能な対象の利用を阻止する。これはガバナンス上のコネクタ分類であり、取得レコードごとの機密性の分類ではない。Copilot Studio では「Chat without Microsoft Entra ID authentication in Copilot Studio」をブロックすると、必要な認証設定なしでの公開を防げる。
      >
      > 例えば、サポート エージェントに承認済み業務コネクタ、対応する HTTP 接続先の制限、サインインを適用し、顧客ごとのレコードアクセスはバックエンドの認可で別途制限できる。返金や外部送信には操作承認が必要な場合もある。エンドポイント フィルターの対応はコネクタと機能に依存し、すべての内容を検査するものではない。コンテンツを認識する Purview データ損失防止（DLP）は別の層を扱う。高度なコネクタ ポリシーは対応範囲が異なり、仮想コネクタには対応しない。Copilot Studio の仮想制御は専用ガバナンス ルールへ移行しつつあるため、同一範囲と想定せず、該当するポリシー種別の実装ガイダンスを使う。
      > Source: [Power Platform のデータポリシー](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)
      > Source: [Copilot Studio のデータ ポリシー制御と適用](https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention)

- 事業継続 {#business-continuity}
  > Message: 事業継続は、重要な業務サービスを稼働させ続ける、または合意した復旧目標内に復旧させることで、業務の中断を抑える。
  > Fact: 復旧目標（RTO/RPO）: 重要サービスごとに許容できる停止時間とデータ損失を定める。
  > Fact: レジリエンスとディザスター リカバリー（DR）: 障害に耐え、大規模な中断後にサービスを復旧する。
  > Fact: バックアップとサイバー リカバリー: 喪失、破損、侵害の後にデータとサービスを復旧する。
  > Fact: 復旧訓練: 技術的な復旧と、業務再開に必要な判断を通して練習する。
  > 事業継続は、受注、医療の提供、決済処理など、継続すべき業務活動から考える。対象には人、プロセス、供給業者、連絡手段、テクノロジーが含まれる。オンライン小売業では、Web サイトの復旧は一部にすぎず、顧客には認証、決済、注文情報へのアクセスも必要となる。
  >
  > 目標復旧時間（RTO）は、サービス復旧までの許容時間を定める。目標復旧時点（RPO）は、時間で表した許容データ損失を定める。たとえば、2 時間以内の復旧と、直近 15 分を超えない更新損失を求めるサービスがある。こうした業務要件が、設計、復旧の優先順位、投資を方向付ける。
  >
  > レジリエンスは、可用性ゾーンに構成要素を分散するなどして、障害中もサービスを継続できるようにする。ディザスター リカバリーは、より大きな中断に対する計画的な復旧やフェールオーバー経路を用意する。バックアップは、削除や破損に備えて以前のデータ状態を残す。サイバー攻撃後のサイバー リカバリーでは、さらに信頼できる管理アクセスを確立し、復旧したシステムを検証し、再接続を制御する。それぞれ異なる中断シナリオに対応する仕組みである。
  >
  > 復旧訓練は、これらの能力を結び付ける。チームは依存関係、復旧順序、連絡、業務再開の承認を練習し、業務サービスが利用可能になるまでの時間を計測する。Microsoft の実装例には、対応するバックアップと復元シナリオ向けの Azure Backup、対応する複製とフェールオーバーシナリオ向けの Azure Site Recovery がある。
  > Source: [事業継続、HA、DR](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)

  - 復旧目標 {#recovery-objectives}
    > Message: 復旧目標は、中断に対する業務の許容範囲を、具体的な設計と復旧の優先順位に変える。
    > Fact: 目標復旧時間（RTO）: 利用可能なサービスを業務が待てる時間を定める。
    > Fact: 目標復旧時点（RPO）: 失っても許容できる直近のデータ量を時間で定める。
    > Fact: サービスの依存関係: ID、データ、供給業者の復旧を重要な業務成果に合わせる。
    > Fact: 復旧の実測: 訓練結果を目標と比較し、投資と改善につなげる。
    > 目標復旧時間（RTO）は、中断後にサービスを復旧するまでの目標時間である。目標復旧時点（RPO）は、許容するデータ損失を時間幅で表す。たとえば RTO が 2 時間、RPO が 15 分なら、更新の損失を直近 15 分以内に抑え、2 時間以内に利用可能なサービスへ戻すことを目指す。復旧の高速化と復旧可能なデータ状態の取得頻度という、異なる設計判断に関わる。
    >
    > 目標の対象は、認証、ネットワーク、データ、外部依存先を含む業務サービスである。検知、判断、復元、検証はいずれも復旧時間を消費する。可用性の割合は別の指標であり、復旧順序を定めるものではない。訓練で設計と運用が目標を満たすか確認し、目標を厳しくすると費用や複雑さが増す箇所を明らかにする。
    > Source: [復旧目標とディザスター リカバリー設計](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)

  - 移植性と撤退戦略 {#portability-exit}
    > Message: 移植性と撤退計画は、業務要件が変わったときに重要サービスを移す実行可能な選択肢を確保する。
    > Fact: アプリケーションとデータの移植性: 移行先固有の再構築作業を減らし、利用可能な情報を維持する。
    > Fact: 検証済みの撤退計画: 展開、データ転送、運用準備を実行可能な移行に結び付ける。
    > Fact: 選択的なプラットフォーム依存: 移行の手間とクラウド固有機能の価値を比較する。
    > Fact: ガバナンスと DevSecOps: 撤退責任、判断条件、代替環境への展開を最新に保つ。
    > 撤退戦略は、契約、規制、プロバイダーの適合性、運用要件が変わった際の実行可能な代替策を用意する。アプリケーションの移植性は展開とプラットフォームへの結合を扱い、データの移植性はスキーマ、意味、アクセスを含む利用可能な転送を扱う。検証済みの撤退計画は、これらを移行先の容量、ID、鍵、ルーティング、運用責任と組み合わせる。
    >
    > 移植性は選択的に確保する。プロバイダー固有機能をすべて避けると、将来節約できる移行作業以上の費用や複雑さが現在生じることがある。共通の最小機能だけで設計するより、移行時の作業を明確にして受容する方が適切な場合もある。ガバナンスが責任者、判断条件、移行期間を管理し、DevSecOps が移行先別の成果物とセキュリティ制御の再現性を維持する。
    >
    > 計画的な撤退と緊急復旧では時間軸が異なる。数か月かかる移行にも商業的価値はあるが、プロバイダー停止中の短い復旧目標を支えられるのは、十分な独立性を持ち、別途訓練された経路である。
    > Source: [Microsoft Sovereign Cloud を例としたリスクベースの移植性・継続計画](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/sovereign-business-continuity/overview)
    > Source: [適応型アプリケーションと移植性のトレードオフ](https://learn.microsoft.com/en-us/azure/architecture/solution-ideas/articles/adaptive-apps)

    - アプリケーションの移植性 {#application-portability}
      > Message: アプリケーションの移植性は、別の環境でサービスを動かすための再構築を減らす。
      > Fact: アプリケーションの契約: 業務上の振る舞いをプラットフォーム固有の実装から分離する。
      > Fact: コンテナーとオープンなプロトコル: 移行作業の削減に有効な箇所で、パッケージと通信を標準化する。
      > Fact: 移行先別のアダプター: ID、ネットワーク、マネージドサービスとの結合を明示する。
      > Fact: 再現可能な展開: 移行先でアプリケーション全体と運用上の依存関係をテストする。
      > ソースコードやコンテナーイメージの移動は、稼働するサービスを移す作業の一部にすぎない。アプリケーションの移植性では、アプリケーションが必要とする振る舞いと、それを提供する環境を分離する。コンテナーは実行環境のパッケージを標準化し、オープンなプロトコルと明示的なアダプターは特定実装に結び付くコードを減らせる。
      >
      > 状態、ID、ネットワークアクセス、プラットフォーム API、運用ツールには、移行先でも機能する設計が必要となる。たとえば同じコンテナーが起動しても、データベースの接続先や認証方法が使えず処理できない場合がある。移行先別の再現可能な展開とサービステストが、こうした結合を明らかにする。データの移植性は状態の転送を扱い、検証済みの撤退計画はサービスと運用の組み合わせが利用可能かを確かめる。パッケージ化だけでクラウド間フェールオーバーが完成するわけではない。
      > Source: [適応型アプリによる移植可能なアプリケーションの構築](https://learn.microsoft.com/en-us/azure/architecture/solution-ideas/articles/adaptive-apps)
      > Source: [クラウドネイティブ設計、外部構成、支援サービスの境界](https://learn.microsoft.com/en-us/dotnet/architecture/cloud-native/definition)

    - データの移植性 {#data-portability}
      > Message: データの移植性は、情報を別のプラットフォームへ移した後も業務で利用できる状態を確保する。
      > Fact: エクスポートとインポートの形式: スキーマ、メタデータ、レコードの意味を維持する。
      > Fact: 権限と暗号化: 正当なアクセスと、転送データを読むための鍵を確保する。
      > Fact: 整合した転送: 移行中の変更を突き合わせ、取り込み結果を検証する。
      > Fact: 移行の実現性: 転送時間、費用、移行先の動作を考慮する。
      > エクスポートファイルは、移行先で解釈して処理できて初めて役に立つ。データの移植性には、バイト列だけでなくスキーマ、関係、メタデータ、業務上の意味も含まれる。カタログと責任を持つデータ所有者は、まとめて扱う情報と、取り込み後の正しさを明確にする。
      >
      > たとえば受注レコードを移しても、顧客 ID や必要な復号鍵がなければ移行先で使えない場合がある。権限と暗号化の依存関係を移行後も満たし、コピー中の更新について整合性と突き合わせの方法を決める必要がある。転送時間と費用は移行可能な時間帯を制約する。顧客データのエクスポートにはサービス構成が含まれない場合があるため、撤退計画の検証では取り込んだデータと移行先アプリケーションの動作の両方を確認する。
      > Source: [Microsoft の顧客データ エクスポート機能と除外事項](https://learn.microsoft.com/en-us/compliance/assurance/assurance-exporting-customer-data)
      > Source: [継続性の依存関係と移行先の準備チェックリスト](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/sovereign-business-continuity/overview)

    - 検証済みの撤退計画 {#tested-exit-plans}
      > Message: 検証済みの撤退計画は、プラットフォームを離れる選択肢を、責任者が明確で訓練された業務移行に変える。
      > Fact: 判断条件と責任者: 誰が撤退を開始し、どの条件で実行するかを定める。
      > Fact: 移行先の準備: アプリ展開、データ転送、ID、鍵、容量を組み合わせる。
      > Fact: 移行のリハーサル: ルーティング、運用手順、ロールバックや復帰の経路を検証する。
      > Fact: 独立した復旧経路: プロバイダー停止を想定する場合、必要な成果物へのアクセスをテストする。
      > 検証済みの撤退計画は、業務上の判断を、実際に利用者へサービスを提供できる移行先につなげる。アプリケーションとデータの移植性を、容量、認可、鍵へのアクセス、ルーティング、移行先の運用チームと調整する。リハーサルでは期待するサービス成果と、移行失敗時の復帰やロールバック手順を検証する。
      >
      > 計画には責任者、発動条件、重要な変更後の再検証が必要となる。契約上の計画的撤退には数か月を使えても、緊急復旧には数時間しかない場合がある。プロバイダー停止を対象とするなら、展開成果物、DNS、ID、鍵に独立した経路から到達できなければならない。その経路が十分速いかは、計画的撤退の実現性とは別に、目標復旧時間（RTO）のテストで確認する。
      > Source: [継続性の発動、復帰、準備、検証の証拠](https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/sovereign-business-continuity/overview)
      > Source: [信頼性のテスト戦略と現実的な検証](https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy)

  - バックアップと復元 {#backups}
    > Message: バックアップは以前のデータ状態を残し、削除、破損、侵害からサービスを復旧できるようにする。
    > Fact: 履歴の復旧ポイント: 現在のレプリカに不要な変更が含まれても、以前の状態へ戻す。
    > Fact: Azure Backup と Microsoft 365 Backup: 異なる対応ワークロードを適切な復元方法で保護する。
    > Fact: 復旧履歴の保護: 不変性と管理制御を組み合わせ、復旧の選択肢を維持する。
    > Fact: 復元の検証: 業務の復旧目標に合わせ、利用可能なデータ、権限、依存先を復旧する。
    > バックアップは、データ損失や不要な変更の後に復元できる履歴状態を残す。複製の目的は現在のコピーを利用可能に保つことであり、同じ破損や削除も伝わり得る。バージョン履歴、保持、ごみ箱はより限定した要件に対応するため、バックアップ戦略で備える障害シナリオと併せて評価する。
    >
    > Azure Backup はクラウドとオンプレミスの対応ワークロードを、Microsoft 365 Backup は Microsoft 365 の対応データを対象とする。復元先と前提条件は異なる。保護には、復旧履歴の維持に加え、本番の管理に支障があっても正当な復旧アクセスを確保することが含まれる。
    >
    > 攻撃後は、目に見える暗号化より前の時点にも侵害が含まれている場合がある。そのためサイバー リカバリーでは、調査に基づく復旧ポイントの選定、適切な隔離、整合性確認、制御された再接続を追加する。復元訓練では、データ、権限、サービス依存先が時間内に利用可能になるかを測る。バックアップ製品自体が万能なクリーンルームを提供したり、攻撃者の排除を証明したりするわけではない。
    > Source: [Azure Backup の復旧機能と責任](https://learn.microsoft.com/en-us/azure/backup/backup-overview)
    > Source: [Microsoft 365 Backup の範囲](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)

    - Azure Backup {#azure-backup}
      > Message: Azure Backup は、対応する Azure とオンプレミスのワークロードのポリシーベースの保護と復元を一元化する。
      > Fact: バックアップポリシー: 復旧ポイントの作成と保持を、ワークロードの復旧要件に合わせる。
      > Fact: ワークロードに応じた復元: 対象に適した復旧手順で、対応データやワークロードを復元する。
      > Fact: コンテナーの保護: 対応する不変性とアクセス制御で破壊的変更を制限する。
      > Fact: 復旧運用: 正当な復元アクセス、整合性確認、サービス復旧時間を訓練する。
      > Azure Backup はバックアップと復元を一元管理するサービスであり、フェールオーバーの調整とは役割が異なる。ポリシーは、保護対象の復旧可能な状態を作成して保持する方法を定める。対応ワークロードと復元粒度によって対処できるデータ損失が決まるため、復旧手順を保護対象に合わせる必要がある。
      >
      > コンテナーの保護と範囲を絞った管理権限は、復旧履歴を維持する。不変コンテナーの動作と取り消せないロックは意図的に設定する必要があり、運用バックアップには異なる保護境界がある。通常の本番管理が侵害されても使える、信頼できるアクセス経路も復旧手順に必要となる。有効な訓練ではデータを復元し、権限、整合性、依存関係をサービスの復旧目標に照らして確認する。対応する複製とフェールオーバーは、別途 Azure Site Recovery が扱う。
      > Source: [Azure Backup](https://learn.microsoft.com/en-us/azure/backup/backup-overview)

    - Microsoft 365 Backup {#m365-backup}
      > Message: Microsoft 365 Backup は、大規模な損失や不要な変更の後に、保護対象の共同作業データとメールデータを復元する。
      > Fact: 保護範囲: バックアップする SharePoint サイト、OneDrive アカウント、Exchange Online メールボックスを選ぶ。
      > Fact: 特定時点への復旧: 対応データを選択した以前の状態へ戻す。
      > Fact: ワークロード別の復元: サイト、アカウント、メールボックス項目の復旧を業務シナリオに合わせる。
      > Fact: 復旧計画: 保護データを、利用可能なアクセス、検証、サービスの復旧目標と組み合わせる。
      > Microsoft 365 Backup は、対応する Microsoft 365 ワークロード内でバックアップと復旧を提供する。削除、上書き、ランサムウェアが大量の共同作業データやメールに影響した場合に役立つ。どのサイト、アカウント、メールボックスに復旧対象が用意されるかは、選択した保護範囲で決まる。
      >
      > 復元動作はワークロードによって異なる。SharePoint サイトと OneDrive アカウントはコンテンツを以前の状態に戻し、Exchange はメールボックス項目の復旧に対応する。復元先と利用可能な復旧ポイントをインシデントに合わせる必要がある。バージョン履歴と Purview の保持は目的と復旧範囲が異なる。Microsoft Entra Backup and Recovery Premium も Microsoft 365 Backup から有効化するが、固有の制限を持つ別のディレクトリ復旧機能である。業務復旧には、正当なアクセス、データ検証、依存サービスも含まれる。
      > Source: [Microsoft 365 Backup](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)

    - 不変の復旧ポイント {#immutable-backups}
      > Message: 不変の復旧ポイントは、保護されたバックアップ履歴への破壊的変更を制限し、復元の選択肢を維持する。
      > Fact: 履歴の保護: 保護期間中に復旧ポイントを失う操作を阻止する。
      > Fact: Azure Backup の不変コンテナー: 対応する復旧データにコンテナー単位の保護を適用する。
      > Fact: 取り消せないロック: 運用への影響を理解したうえで、後から不変性を無効にできなくする。
      > Fact: 復旧アクセスの制御: 保持されたコピーと、復元権限を持つ信頼できる ID を組み合わせる。
      > 攻撃者や誤操作した管理者が履歴を削除すると、復旧手段が失われる。不変性は、定めた保護期間中の破壊的操作を制限する。論理的な削除は削除後の回復を扱う補完的な仕組みであり、同じ制御ではない。
      >
      > Azure Backup ではコンテナーの不変性を有効化してからロックでき、ロックは取り消せない。保護期間にはポリシーの保持期間または設定した期間を使える。運用バックアップはこの不変性の対象外であり、サービスがロックを強制する場合でも、書き込み一回型ストレージの適用はリージョンやワークロードによって異なる。これらを容量や保持要件と併せて設計で判断する。残されたデータを復元するには、信頼できる ID のアクセスも必要である。
      > Source: [不変コンテナーの保護とロック動作](https://learn.microsoft.com/en-us/azure/backup/backup-azure-immutable-vault-concept)

    - バージョン履歴 {#versioning}
      > Message: バージョン履歴は、個々の項目の以前の状態を残し、日常的なコンテンツ復旧を容易にする。
      > Fact: 項目の履歴: 以前のバージョンを調べ、内容がどう変わったかを把握する。
      > Fact: 以前のバージョンの復元: サービス全体を再構築せずに不要な編集を取り消す。
      > Fact: SharePoint と OneDrive: 対応する項目やファイルの履歴を運用上の復旧に使う。
      > Fact: 重ね合わせた保護: バージョン数の制限と保持判断を、より広いバックアップ要件と組み合わせる。
      > バージョン履歴は、項目やファイルの以前の状態を記録する。編集ミスや内容の破損があった場合、利用者は以前の版を確認して復元できる。SharePoint と OneDrive では、以前の版を復元するとそれが現在のバージョンになり、サイト全体を戻すのではなく対象を絞った復旧ができる。
      >
      > 利用できる履歴は、設定されたバージョンの制限と、項目に引き続きアクセスできるかに左右される。共有された権限、サービスの依存関係、保持動作も復旧可能性に影響する。バックアップ計画はより広い損失シナリオと復旧範囲を扱い、保持ポリシーは情報を残す期間を扱う。これらは項目単位の履歴を補完するものであり、相互に置き換えられるものではない。
      > Source: [SharePoint バージョン履歴の範囲と制限](https://learn.microsoft.com/en-us/sharepoint/version-overview)
      > Source: [Microsoft 365 Backup の復旧範囲との比較](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)

  - ID の復旧 {#identity-recovery}
    > Message: ID の復旧は、管理者と依存サービスが安全に復旧するために必要な、信頼できるアクセスを取り戻す。
    > Fact: 緊急アクセス: 通常の認証が使えない場合にも利用できる管理経路を確保する。
    > Fact: ディレクトリ構成の復旧: 対応するオブジェクト、プロパティ、アクセス関係を復元する。
    > Fact: 信頼できる管理: 本番アクセスの侵害時に、安全な ID と資格情報を確立する。
    > Fact: 依存関係の訓練: 再接続前に、復旧ツールの権限とサービス認証をテストする。
    > 管理者が認証できず、サービスが必要なアクセスを得られなければ、アプリケーションデータを復元しても復旧に使えない。ID の復旧には、緊急時の運用経路と、必要な ID 構成の復元が含まれる。復旧ツール自体が被災した ID システムに依存する場合があり、代替経路がなければ循環した依存関係になる。
    >
    > 侵害後は安全でない経路を再利用せず、信頼できる管理者 ID と資格情報を確立する必要がある。Microsoft Entra Backup and Recovery が復元するのは対応するディレクトリオブジェクトとプロパティであり、テナント全体、すべての資格情報、すべてのワークロード設定ではない。訓練では実際の権限、ID の依存関係、承認をテストする。オブジェクトの復元はサイバー リカバリーの一段階であり、信頼できる運用と承認された再接続には別の検証が必要となる。
    > Source: [Entra Backup and Recovery の範囲と制限](https://learn.microsoft.com/en-us/entra/backup/overview)

    - Microsoft Entra Backup and Recovery {#entra-backup}
      > Message: Microsoft Entra Backup and Recovery は、対応する ID オブジェクトを以前の状態へ復元し、ディレクトリへの有害な変更を戻す。
      > Fact: 自動ディレクトリバックアップ: 対応する Entra オブジェクトとプロパティの以前の状態を残す。
      > Fact: 差分レポート: 復旧範囲を選ぶ前に、現在の構成とバックアップを比較する。
      > Fact: 選択的な復旧: 対応する種類や特定のオブジェクトを復元し、復旧履歴を確認する。
      > Fact: Standard と Premium: ID 復旧の要件に合う履歴期間と性能を選ぶ。
      > このサービスは、誤変更や侵害の後に対応する Microsoft Entra ディレクトリオブジェクトを復元する。差分レポートが変更された属性とリンクを示すため、管理者は復旧対象を判断できる。対象は特定の ID オブジェクトとポリシーオブジェクトであり、テナントやワークロード全体のバックアップではない。
      >
      > Standard は Entra ID P1 または P2 に含まれ、日次バックアップを最大 7 日保持する。文書でプレビューとされる Premium は従量課金で、最大 30 日保持し、レポートと復旧の初期準備時間を短縮する。ワークフォーステナント、適切なロール、プラン別の前提条件が必要となる。完全削除されたオブジェクトをこの機能で再作成することはできず、オンプレミスの Active Directory が管理するオブジェクトには別の復旧手段が必要となる。信頼できる緊急アクセスとサービスの検証は、より広い ID 復旧計画で扱う。
      > Source: [Entra Backup and Recovery](https://learn.microsoft.com/en-us/entra/backup/overview)

  - サイバー リカバリー {#cyber-recovery}
    > Message: サイバー リカバリーは、悪意ある侵害の後に信頼を再確立しながら、利用可能な業務サービスを復旧する。
    > Fact: 調査と封じ込め: 復旧方法を決める前に、インシデントの範囲を明らかにし、証拠を保全する。
    > Fact: 信頼できる管理: 安全な ID、資格情報、侵害された本番とは別の運用経路を使って復旧する。
    > Fact: 隔離した復元と検証: 復旧ポイントを選定し、データとアプリの動作を確認して再接続を制御する。
    > Fact: 訓練された業務復旧: セキュリティと業務の承認者を定め、全工程を RTO と比較する。
    > サイバー リカバリーは、以前の状態にも攻撃者のアクセスや永続化の仕組みが残り得る点で、通常の停止からの復旧と異なる。セキュリティ運用は調査と封じ込めの証拠を提供する。利用可能な Defender XDR のインシデント情報と Sentinel のテレメトリが範囲の特定を支援するのは、オンボード済みの対象と保持された記録の範囲内である。安全な連絡と証拠保全が、復旧開始を判断する権限を持つ対応者とサービス責任者を支える。
    >
    > 信頼できる管理アクセスが前提となる。通常の管理者や本番システムが侵害されても、復旧チームには安全な ID、資格情報、必要な ID 構成が求められる。Entra Backup and Recovery は対応するディレクトリオブジェクトとプロパティを復元できるが、テナント全体を復旧したり、権限の信頼性を保証したりするものではない。復旧ポイントの選定にもインシデントの証拠を使う。観測した暗号化より前の時点でも、それ以前の侵害を含み得る。
    >
    > Azure Backup と Microsoft 365 Backup は、対応する復旧方法、復元先、前提条件が異なる。適切に隔離された復旧環境、データの整合性確認、アプリケーション検証は別途設計する必要がある。どちらの製品も万能なクリーンルームを提供せず、攻撃者の排除を証明しない。指名されたセキュリティと業務の責任者が、残存リスク、必要なアクセス、依存関係を評価して制御された再接続を承認し、その後も再侵害を監視する。
    >
    > 訓練では、調査に基づく判断、信頼できる管理、復元、検証、再接続、業務承認を通して練習する。目標復旧時間（RTO）との比較には、合意したサービス停止開始から、承認された利用可能なサービスまでの経過時間を使う。その間の調査、封じ込め、判断の遅延も含め、復元ジョブの時間だけでは測らない。
    > Source: [Microsoft のランサムウェア対応と復旧ガイダンス](https://learn.microsoft.com/en-us/defender-xdr/playbook-responding-ransomware-m365-defender)
    > Source: [Entra のディレクトリ復旧の範囲](https://learn.microsoft.com/en-us/entra/backup/overview)
    > Source: [Azure Backup のワークロード範囲](https://learn.microsoft.com/en-us/azure/backup/backup-overview)
    > Source: [Microsoft 365 Backup のワークロード範囲](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)

  - ディザスター リカバリー {#disaster-recovery}
    > Message: ディザスター リカバリーは、通常の耐障害性で吸収できない中断から、利用可能なサービスへ戻る順序立った経路を用意する。
    > Fact: 業務の復旧目標: 許容する停止時間とデータ損失に基づいて復旧を設計する。
    > Fact: 複製と復元: 対応範囲に応じて Site Recovery やデータサービス固有の復旧機能を使う。
    > Fact: 依存先の復旧順序: ID、ネットワーク、状態、移行先の容量を一体で準備する。
    > Fact: フェールオーバーとフェールバック: 切り替え、サービス検証、通常運用への制御された復帰を訓練する。
    > ディザスター リカバリーは、サービスが通常の仕組みで稼働を継続できない中断を扱う。目標復旧時間（RTO）は復旧までの時間、目標復旧時点（RPO）は許容するデータ損失を定める。検知と判断も技術的復元と同じ復旧時間枠を消費するため、サービス全体の順序が重要となる。
    >
    > Azure Site Recovery は対応インフラストラクチャの複製とフェールオーバーを調整し、マネージドデータサービスは固有の複製と復旧方法を使う。復旧先には認証、ネットワーク経路、容量、利用可能なアプリケーション状態も必要となる。通常の運用場所へ戻すフェールバックには、データとルーティングの判断が別途必要である。訓練では、副系の構成要素が起動することだけでなく、こうした依存関係と業務上の受入れを検証する。
    > Source: [業務目標に基づくディザスター リカバリー計画](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)

    - Azure Site Recovery {#site-recovery}
      > Message: Azure Site Recovery は、プライマリ拠点の障害時に復旧先で稼働できるよう、対応するインフラストラクチャを準備する。
      > Fact: 継続的な複製: 対応する仮想マシンやインフラストラクチャの復旧用コピーを維持する。
      > Fact: 復旧の調整: フェールオーバーと依存ワークロードの復帰順序を調整する。
      > Fact: テストフェールオーバー: 複製の正常性とアプリの準備を区別し、復旧動作と依存関係を検証する。
      > Fact: フェールバック計画: ワークロードとトラフィックを通常運用へ制御して戻す準備をする。
      > Azure Site Recovery は、対応する Azure とオンプレミスのマシンなど、文書化されたインフラストラクチャを複製、フェールオーバー、フェールバックで復旧する。Azure Backup とは役割が異なり、複製は代替の実行経路を準備し、バックアップは履歴の復旧状態を残す。
      >
      > 復旧計画では、アプリケーションの状態、ID、ネットワーク接続、復旧先の容量を考慮する必要がある。テストフェールオーバーでは、本番を保護するテスト設計で、復旧ワークロードが実際にアプリを提供できるかを検証する。結果はサービスの復旧時間とデータ損失の目標に照らして測る。マネージド PaaS サービスには、それぞれ文書化された復旧機能が必要であり、Site Recovery はすべての Azure サービスに共通するフェールオーバー層ではない。
      > Source: [Azure Site Recovery](https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-overview)

    - PaaS データのレプリケーション {#data-replication}
      > Message: PaaS データの複製は、代替コピーを準備し、データサービス障害後のアプリ継続や復旧を支える。
      > Fact: サービス固有の複製: マネージドデータサービスが対応する冗長化とフェールオーバー方式を使う。
      > Fact: 整合性と複製遅延: 復旧コピーにどの更新が含まれるかを把握する。
      > Fact: アプリケーションの再接続: 切り替え後の接続先、認可、利用可能なトランザクションを復旧する。
      > Fact: 履歴バックアップ: 複製でも伝わり得る破損や削除に備え、以前の状態を残す。
      > サービスとしてのプラットフォーム（PaaS）のデータサービスでは、複製の管理方法が異なる。そのため選んだサービスが対応する動作を起点に復旧を設計する。複製はコピーの状態をそろえる仕組みであり、整合性モデルと遅延が、切り替え後に残る書き込みと目標復旧時点に影響する。
      >
      > アプリケーションは、有効な認可と適切な整合性の前提で、選択されたコピーへ接続できなければならない。たとえばレプリカが正常でも、アプリが停止した接続先を向いたままなら受注処理は復旧しない。訓練では実際のトランザクション経路を検証する。複製は不要な削除や破損もコピーし得るため、履歴バックアップは同じ仕組みの別名ではなく、補完する復旧経路となる。
      > Source: [レプリケーション、可用性、復旧の違い](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)

    - 復旧訓練 {#recovery-exercises}
      > Message: 復旧訓練は、人、依存関係、復旧ツールが、受入れ可能な業務サービスを時間内に復旧できるかを示す。
      > Fact: 復元とフェールオーバーの訓練: バックアップ復元と災害復旧の発動を異なる経路としてテストする。
      > Fact: 業務サービスの検証: データ整合性、ID、ネットワーク、利用可能なアプリ動作を確認する。
      > Fact: サイバー復旧の判断: 信頼できる管理、隔離、再接続、セキュリティと業務の承認を練習する。
      > Fact: 実測に基づく改善: 経過時間とデータ損失を目標と比較し、責任者が指摘事項を解消する。
      > 復旧訓練では、中断シナリオと観測できる業務成果を定める。バックアップ復元は履歴データの回復を、Site Recovery のテストフェールオーバーは対応する代替インフラ経路を検証する。どちらにも権限、依存先、アプリ確認、通常運用への復帰計画が必要であり、訓練が本番を中断しない安全策を設ける。
      >
      > 目標復旧時間（RTO）と目標復旧時点（RPO）が、時間とデータ損失の受入目標となる。サイバー リカバリーではさらに、調査に基づく復旧ポイント選定、信頼できる管理、隔離した復元、検証、制御された再接続を、指名したセキュリティと業務の承認者と訓練する。合意したサービス停止開始から、承認された利用可能なサービスまでを計測し、その間の調査、封じ込め、判断の遅延も含める。
      >
      > 誤った前提を責任者が修正し、その結果を確認して初めて指摘事項が改善になる。単にテスト完了を記録するだけでなく、次の訓練までに運用手順、アクセスの確保、復旧計画へ教訓を反映する。
      > Source: [信頼性テストと復旧の検証](https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy)

  - アプリケーションの回復性 {#application-resiliency}
    > Message: アプリケーションのレジリエンシーは、想定する障害を局所化し、利用者が重要な作業を続けられるようにする。
    > Fact: 可用性ゾーンとマルチリージョン設計: 業務の重要度に見合う範囲で障害を分離する。
    > Fact: 正常性ベースのルーティング: 必要な処理を提供できる接続先へ新しいトラフィックを送る。
    > Fact: 再試行・サーキットブレーカー・分離: 一時的な障害を吸収し、依存先の障害の波及を抑える。
    > Fact: レジリエンステスト: ワークロード全体でサービス継続や予測可能な機能縮退を検証する。
    > レジリエンシーは、障害時も維持すべき利用者の成果から考える。ゾーンへの分散はリージョン内の障害を扱い、マルチリージョン設計はより大きな場所の障害を扱う一方、状態、容量、運用の複雑さを増す。正常性ベースのルーティングは、代替アプリと依存先が提供可能であって初めて役立つ。
    >
    > アプリケーション内の制御も重要である。回数を制限した再試行は一時的な障害を吸収し、サーキットブレーカーは障害依存先への反復呼び出しを止め、分離はその依存先が消費する資源を制限する。機能縮退は任意機能が故障しても必須機能を残す。たとえば推薦機能が停止しても購入手続きを続ける設計がある。テストには、個別のインフラ資源だけでなく、実際の要求経路にある ID とセキュリティの依存先も含める。
    > Source: [信頼性の設計原則](https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles)

    - 可用性ゾーン {#availability-zones}
      > Message: 可用性ゾーンは、対応するワークロードの構成要素をリージョン内で分離し、データセンター障害の影響を減らす。
      > Fact: 障害の分離: サービス構成要素を一つの Azure リージョン内の異なる場所へ分散する。
      > Fact: ゾーン指定の配置: ワークロード側で配置と冗長化を管理する資源のゾーンを選ぶ。
      > Fact: ゾーン冗長: 複数ゾーンに資源を分散する、対応サービスの構成を使う。
      > Fact: 全体の可用性: アプリの状態、依存先、切り替え動作をゾーン設計に合わせる。
      > 可用性ゾーンは Azure リージョン内の分離を提供する。局所的なデータセンター障害によって、重要な構成要素の全インスタンスが失われることを防ぐのが目的である。結果は、リージョンにゾーンが存在することだけではなく、選択したサービスと構成に左右される。
      >
      > ゾーン指定の資源は特定のゾーンに配置し、ゾーン冗長のサービス構成はサービスの設計に従って複数ゾーンへ分散する。アプリのレプリカ、データの可用性、依存する ID やネットワーク経路も配置に適合させる必要がある。対応するサービスやレベルは異なる。リージョン全体の障害はマルチリージョン設計で別に扱い、復旧訓練ではゾーン障害後のサービス全体の動作を確認する。
      > Source: [可用性ゾーンのアーキテクチャとサービス対応](https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview)

    - マルチリージョン設計 {#multi-regional-deployments}
      > Message: マルチリージョン設計は、リージョン障害が地域内の耐障害性を超えた際に、重要サービスの別の稼働場所を確保する。
      > Fact: リージョン障害の分離: 一つのリージョンの障害範囲を越えて、利用可能なサービス容量を配置する。
      > Fact: 状態と ID の準備: 復旧先にデータ、認可、依存関係を用意する。
      > Fact: グローバルルーティング: Azure Front Door などで、準備できたリージョンのアプリへ利用者を導く。
      > Fact: 復旧のトレードオフ: 訓練を通じ、切り替え時間、データ損失、費用、運用の複雑さを比較する。
      > 第 2 リージョンは、第 1 リージョンで失われた業務処理を実行できて初めて役に立つ。コンピューティングの複製だけでなく、データ状態、ID、ネットワーク経路、十分な容量をそろえる必要がある。必要な復旧速度によって、中断前に準備すべき範囲と、発動時に残せる作業量が決まる。
      >
      > Azure Front Door は配信元の正常性に基づいて対応する HTTP トラフィックを送れるが、バックエンドの状態を持つ依存先を復旧するものではない。認証やトランザクションを処理できないエンドポイントは、応答していても準備済みのサービスとはいえない。訓練では切り替え判断と依存先を含め、利用者から見た復旧を測る。AI ワークロードでは代替ルーティングによってモデルの振る舞いや処理制約が変わる場合もあり、それらも準備要件に含まれる。
      > Source: [マルチリージョン アーキテクチャのトレードオフ](https://learn.microsoft.com/en-us/azure/well-architected/reliability/regions-availability-zones)

    - 正常性に基づくルーティング {#health-routing}
      > Message: 正常性ベースのルーティングは、意味のあるサービス確認をトラフィック判断に変え、障害先へ利用者を送らないようにする。
      > Fact: 準備状態のプローブ: 単に応答するかではなく、必要なサービスを実行できるかを測る。
      > Fact: 代替先の容量: 状態と依存関係が機能する別の提供先を準備する。
      > Fact: Azure Front Door: 対応する Web アプリで HTTP(S) の配信元ルーティングを使う。
      > Fact: Azure Traffic Manager: DNS による接続先選択を使い、クライアントのキャッシュを復旧設計に含める。
      > 正常性ベースのルーティングは、明示した正常性のシグナルに応じて新しいトラフィックを送る。プロセスが応答していても、必要なデータベースや認証経路が故障している場合がある。そのため有効なプローブは、必要な処理を提供する準備状態を示す。代替先が同じ故障依存先を共有していないことも重要である。
      >
      > Azure Front Door と Azure Traffic Manager では仕組みが異なる。Front Door は要求を配信元へ送る HTTP(S) の入口であり、Traffic Manager は DNS により接続先を選ぶ。DNS の有効期間とクライアントのキャッシュは、接続先を変更するまでの時間に影響する。どちらも復旧可能なアプリ状態を作るものではない。そのためテストでは、プローブの動作、代替先の準備、利用者から見た復旧を組み合わせて確認する。
      > Source: [Front Door のルーティングと配信元の正常性](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-overview)
      > Source: [Traffic Manager の DNS ルーティングとエンドポイントの正常性](https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-overview)

      - Azure Front Door {#front-door}
        > Message: Azure Front Door は、利用者が正常なアプリケーション配信元へ到達できるよう支援する、グローバルな Web の入口を提供する。
        > Fact: グローバルな HTTP(S) 配信: 分散した Web アプリとコンテンツに共通の入口を用意する。
        > Fact: 配信元の正常性とルーティング: 対応する要求を利用可能なアプリの提供先へ送る。
        > Fact: Web Application Firewall（WAF）: Front Door 経由の Web 要求を検査する。
        > Fact: バックエンドの準備: 配信元アクセス、アプリ認可、データ復旧をルーティングと調整する。
        > Azure Front Door は、Microsoft のエッジネットワークを使うグローバルな HTTP(S) アプリケーション配信サービスである。分散した Web アプリに共通の入口を用意し、配信元の正常性をルーティング判断に使う。配信元とは要求を処理するアプリの提供先であり、正常性チェックは利用者が必要とするサービスを反映する必要がある。
        >
        > Front Door の Web Application Firewall（WAF）ポリシーは、その入口を通る対応要求を検査できる。配信元へのアクセス制御とアプリの認可は別の責任となる。同様に、別リージョンへのルーティングではデータベース状態を再構築できず、不足する ID 依存先も用意できない。利用者を切り替える前に、マルチリージョン設計でバックエンドと状態を持つサービスを準備する必要がある。
        > Source: [Azure のネットワーク セキュリティと負荷分散](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)

      - Azure Traffic Manager {#traffic-manager}
        > Message: Azure Traffic Manager は DNS を使い、複数の場所にある利用可能なサービス接続先へクライアントを導く。
        > Fact: DNS による選択: 設定したルーティング方式に従い接続先を返す。
        > Fact: 接続先の監視: 正常性チェックで障害のある提供先の選択を避ける。
        > Fact: Azure と外部の接続先: 単一のホスティング場所に限らない分散アプリを支える。
        > Fact: クライアントを含む復旧: DNS キャッシュ、有効期間、代替サービスの準備を考慮する。
        > Traffic Manager は DNS ベースのトラフィック分散サービスである。名前解決時に公開接続先を選び、クライアントはその提供先へ直接接続する。正常性監視とルーティング方式が応答を決める。Azure Front Door とは異なり、個々のアプリ要求を中継する HTTP リバースプロキシではない。
        >
        > この仕組みではクライアントの動作が切り替え時間に影響する。リゾルバーやクライアントがキャッシュの期限まで以前の DNS 応答を保持し、確立済みの接続が既存の接続先を使い続ける場合がある。そのため復旧テストではプローブ間隔だけでなく、実際のクライアントアクセスを観測する。選択先には、有用なサービスを提供する容量、状態、認可も必要となる。
        > Source: [Azure のネットワーク セキュリティと負荷分散](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
        > Source: [Traffic Manager の DNS ルーティングと接続先の正常性](https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-overview)

    - 再試行と隔離 {#retry-isolation}
      > Message: 再試行と分離のパターンは、一時的な障害を吸収し、一つの依存先の故障が広い停止に波及することを抑える。
      > Fact: タイムアウトと回数制限付き再試行: 待ち時間と再試行を利用者の応答時間枠内に抑える。
      > Fact: バックオフとサーキットブレーカー: 復旧に時間が必要な依存先への反復的な負荷を減らす。
      > Fact: 資源の分離: 故障した依存先が消費する同時実行数と容量を制限する。
      > Fact: 重複に安全な操作: 影響の大きい処理を繰り返す前に、不明な結果を突き合わせる。
      > 一時的な障害とは、後の試行では成功する可能性のある短期的な失敗である。再試行が役立つのは、試行回数、経過時間、負荷を制限した場合である。バックオフは試行間隔を空け、サーキットブレーカーは故障が続く依存先への呼び出しを一時停止する。分離はその依存先が枯渇させる資源を制限し、無関係な処理を継続させる。
      >
      > タイムアウトは呼び出し元が結果を受け取れなかったことを意味し、必ずしも操作の失敗ではない。たとえば決済が完了した後に応答だけが失われる場合がある。安全に繰り返すには、一貫した操作 ID など重複に安全な仕組み、または不明な結果の突き合わせが必要となる。代替先へのルーティングにも互換性が必要であり、別のサービスやモデルから正常応答が返るだけでは元の結果と同等とは限らない。
      > Source: [一時的障害の処理、再試行、依存先の障害](https://learn.microsoft.com/en-us/azure/architecture/best-practices/transient-faults)

    - 回復性のテスト {#resilience-testing}
      > Message: レジリエンステストは、構成要素や依存先が故障したとき、サービスが約束した動作を維持できるかを明らかにする。
      > Fact: 障害仮説: 特定の故障でも維持すべき利用者の成果を定める。
      > Fact: 制御した障害注入: 範囲、中止基準、ロールバックを明確にして、承認された障害を起こす。
      > Fact: サービスの可観測性: 障害実行だけでなく、トランザクションと機能縮退を測る。
      > Fact: 復旧への学習: 誤った前提を責任者のいる改善と、別途の復元訓練につなげる。
      > レジリエンステストは、任意の依存機能が故障しても購入手続きが使えるか、といった具体的な問いを扱う。受入基準は、成功するトランザクション、上限内の待ち時間、予測可能な機能縮退など、観測できるサービス動作で表す。結果はテレメトリで確かめる。障害注入コマンドの完了は、刺激を与えた証拠にすぎない。
      >
      > 承認範囲、安全境界、中止基準、ロールバックによってテスト環境を保護する。Azure Chaos Studio は対応する障害注入の仕組みを提供し、運用手順は権限と対応を定める。レジリエンステストは障害中の振る舞いを調べるものであり、バックアップ復元と災害復旧の発動には別の復旧訓練が必要である。指摘事項には責任者を付け、設計と運用を改善する。
      > Source: [Chaos Studio の実験と障害注入](https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-overview)

      - Azure Chaos Studio {#chaos-studio}
        > Message: Azure Chaos Studio は、制御された障害シナリオを繰り返し実行できるようにし、アプリの耐障害性を評価する。
        > Fact: マネージドな障害注入: 対応する資源や依存先の故障を模擬する。
        > Fact: Workspaces と Scenarios: 現行のリソースモデルで対象範囲を定め、停止パターンを実行する。
        > Fact: Scenario レポートと監視: 注入した障害と、アプリの実際のサービス動作を比較する。
        > Fact: 制御された実行: テストごとに権限、影響範囲、停止条件を制限する。
        > Azure Chaos Studio はマネージドの耐障害性テストサービスである。現行の Workspaces リソースモデルは、定義した範囲の資源を検出し、停止パターンを表す Scenarios を実行する。Scenario レポートが起きたことを記録し、アプリケーション監視が受入基準を満たしたかを示す。
        >
        > たとえばゾーン障害のシナリオでは、残ったアプリ経路で重要なトランザクションが継続するかを調べられる。承認された環境、適切な資源権限、限定した影響、停止と回復の手段が必要となる。注入できる内容は、利用可能なシナリオと対応資源によって決まる。Experiments (classic) は Workspaces に置き換えられつつある旧リソースモデルであり、既存テストでもすべての障害が同じ設定だと考えず、モデルを区別する必要がある。
        > Source: [Azure Chaos Studio](https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-overview)

  - 運用の信頼性 {#processes}
    > Message: 運用の信頼性は、利用者中心の計測、安全な変更、責任ある対応を結び付け、安定したサービスを維持する。
    > Fact: SLO とエラーバジェット: 利用者から見た信頼性を定め、機能提供と安定性の配分に使う。
    > Fact: サービスの可観測性: メトリック、ログ、トレースを顧客影響と調査につなげる。
    > Fact: 安全なリリース: テスト、段階的展開、復旧経路により変更に起因する障害を抑える。
    > Fact: インシデント手順と学習: 対応者の権限を明確にし、事故を検証済みの改善へ変える。
    > 信頼できる設計には、信頼できる運用プロセスが必要である。サービスレベル目標（SLO）は利用者が得るべき体験を表し、エラーバジェットは許容する未達を明確にする。可観測性はその体験の証拠を提供し、対応者が注目すべき依存先を特定する。
    >
    > 安全なリリースはレビュー、テスト、段階的な公開で変更リスクを減らす。障害時の運用手順は、通常の自動化が使えない場合の代替策も含め、対応者をエスカレーション、連絡、復旧の判断につなげる。事後の学習は設計や手順を変更し、改善を検証する。これらを組み合わせることで、可用性をインフラの購入だけと考えず、冗長化を日常のサービス提供に生かせる。
    > Source: [オペレーショナル エクセレンスの原則と手法](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/principles)

    - SLO とエラー バジェット {#sre}
      > Message: SLO とエラーバジェットは、利用者の期待を、新機能と安定性の配分を判断する証拠に変える。
      > Fact: サービスレベル指標（SLI）: 時間内に完了した処理など、利用者の成功を測る。
      > Fact: サービスレベル目標（SLO）: 指標の目標値と評価期間を定める。
      > Fact: エラーバジェット: 目標に対して許される未達を明確にする。
      > Fact: 信頼性に基づく提供: バジェットの消費状況から、調査、安全なリリース、安定化作業の優先順位を決める。
      > サイト信頼性エンジニアリング（SRE）は、技術判断を計測可能なサービス動作につなげる。サービスレベル指標（SLI）は、合意した時間内に正常完了した購入要求の割合など、選んだ成果を測る。サービスレベル目標（SLO）は期間を定めて目標値を設定する。指標と期間によってエラーバジェットの意味が決まる。
      >
      > エラーバジェットは、その目標に対して許容する信頼性の未達である。急速な消費は、すべてのリリースを同じ安全性と見なさず、調査と変更リスクの再検討を促す。可観測性が計測結果を提供し、安全なリリースのプロセスがそれを判断に使う。目標復旧時間と目標復旧時点は、中断後の復旧とデータ損失を扱い、可用性や待ち時間の SLO とは異なる問いに答える。
      > Source: [信頼性の目標と業務要件](https://learn.microsoft.com/en-us/azure/well-architected/reliability/metrics)

    - サービスの可観測性 {#service-observability}
      > Message: サービスの可観測性は、利用者への影響を説明し、対応に間に合う速さで故障した依存先を特定する。
      > Fact: メトリック・ログ・トレース: 傾向、詳細イベント、要求の経路を結び付ける。
      > Fact: 利用者中心のシグナル: 重要な処理と待ち時間を信頼性目標に照らして測る。
      > Fact: Azure Monitor と Service Health: ワークロードのテレメトリと関連する基盤情報を組み合わせる。
      > Fact: 行動につながるアラート: 意味のある症状を、調査と復旧の経路が明確な対応者へ届ける。
      > 可観測性は、外部に現れる情報からサービス内部の動作を理解できるようにする。メトリックは傾向や割合を、ログはイベントを記録し、トレースは依存先をまたぐ要求の各段階をつなぐ。これらを組み合わせると、同じ利用者の処理に影響するデータベースの遅延、アプリのエラー、認証障害を区別しやすくなる。
      >
      > Azure Monitor はワークロードのテレメトリ収集と分析を支援し、Azure Service Health は関連する Azure の障害や保守情報を加える。基盤の情報は実際の顧客影響の証拠を補完するもので、置き換えるものではない。サービスレベル目標で重要なシグナルを選び、運用手順でアラートを責任ある対応者へつなげる。収集、保持、アクセスは、目的なくデータをためるのではなく、こうした判断に役立つよう設計する。
      > Source: [Azure Monitor のテレメトリ、アラート、調査](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)

      - Azure Monitor {#azure-monitor}
        > Message: Azure Monitor はアプリとインフラのテレメトリを統合し、サービスの正常性の説明と対応判断を支援する。
        > Fact: テレメトリの統合: 対応するクラウドとハイブリッド環境のメトリック、ログ、トレース、イベントを収集・分析する。
        > Fact: Application Insights: アプリの要求、性能、依存先の動作を調査する。
        > Fact: 運用分析: 関連するテレメトリで、資源の症状を利用者の問題につなげる。
        > Fact: アラートと対応: 選んだ正常性条件を通知と責任者のいる調査経路に変える。
        > Azure Monitor は、対応するクラウドとハイブリッド資源向けの Microsoft の可観測性サービスである。メトリック、ログ、トレース、イベントを共通の分析環境に集約する。Application Insights はアプリ中心の可視性を提供し、個々の資源を別々に見るのではなく、遅い要求や失敗した要求を依存先へ関連付ける。
        >
        > 有用な監視範囲は、計装と収集設定によって決まる。保持するシグナル、照会できる利用者、費用管理、対応が必要なアラートは運用設計で定める。同じ考え方は AI アプリとエージェントにも当てはまり、対応する監視機能にも適切なテレメトリが必要となる。サービスレベル目標と運用手順が、収集した証拠を実際の対応に結び付ける。
        > Source: [Azure Monitor](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)

      - Azure Service Health {#service-health}
        > Message: Azure Service Health は、関連する Azure の障害と保守の情報を対応者へ届け、運用判断を速める。
        > Fact: 利用環境に応じた正常性: 使用するサービスやリージョンに関係する Azure の問題を把握する。
        > Fact: 計画保守と勧告: 可用性に影響し得る変更に備える。
        > Fact: 正常性アラート: 関連する基盤イベントを担当チームへ通知する。
        > Fact: ワークロードとの関連付け: 基盤情報を Azure Monitor の実際の利用者影響の証拠と組み合わせる。
        > Azure Service Health は、インシデント、計画保守、勧告など、現在と今後の Azure の問題に関する情報を提供する。利用環境に合わせたサービスの表示は、グローバルな公開状態ページだけを見るより、自組織の Azure 利用との関連性が高い。通知によって、サービスへ影響し得るイベントを適切な運用チームが把握できる。
        >
        > 基盤情報は調査の背景であり、アプリの業務成果を直接測るものではない。ワークロードはプロバイダーの障害と無関係に故障することも、レジリエンスが機能して障害中も使えることもある。Service Health とアプリや資源のテレメトリを組み合わせることで、対応者はそれらを区別し、適切な連絡や復旧措置を選べる。
        > Source: [Azure Service Health](https://learn.microsoft.com/en-us/azure/service-health/overview)

    - 安全なリリース {#devops}
      > Message: 安全なリリースは、問題を早く発見し、不具合のある変更が影響する利用者を限定して、変更起因の停止を減らす。
      > Fact: レビューと自動テスト: 展開前に欠陥を検出し、承認された変更の証拠を残す。
      > Fact: 段階的展開: 最初は小範囲に公開し、正常性の証拠に基づいて拡大する。
      > Fact: ロールバックと復旧: コード、構成、データの変更が失敗した際の実行可能な対応を用意する。
      > Fact: GitHub Actions と Azure Pipelines: 保護された展開権限で、再現可能な配信を自動化する。
      > リリースは稼働中のサービスを変えるため、安全性には本番へ入れる経路と、動作悪化時の対応の両方が含まれる。レビューとテストで既知の欠陥を減らし、段階的展開で影響を限定しながら、テレメトリで実際のサービス成果を確認する。展開完了を成功条件にするのではなく、証拠に基づいて公開範囲を広げる。
      >
      > ロールバックには互換性のある以前の状態と、単純には戻せないデータや構成の変更への対処が必要となる。GitHub Actions と Azure Pipelines は再現可能なワークフローを実装し、DevSecOps はセキュリティ検査とポリシーの証拠を加える。AI アプリではプロンプト、モデルのバージョン、ツールもリリース範囲に含まれる。これらの実践で変更を追跡可能かつ復旧可能にし、DevOps を特定の配信製品と同一視しない。
      > Source: [安全な展開、段階的な公開、ロールバック](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)

      - GitHub Actions {#github-actions}
        > Message: GitHub Actions は、イベント駆動のワークフローでリポジトリの変更を再現可能にビルド、テスト、展開する。
        > Fact: リポジトリのイベント: 変更やプルリクエストなどを契機に、検証や配信を開始する。
        > Fact: ジョブとランナー: 設定した環境で、再現可能なビルド、テスト、展開を実行する。
        > Fact: リリースの証拠: ソースのリビジョンを検証結果と展開ワークフローに関連付ける。
        > Fact: 権限の保護: 信頼できない変更の検証を、本番変更の資格情報と承認から分離する。
        > GitHub Actions は継続的インテグレーションと継続的デリバリー（CI/CD）のプラットフォームである。ワークフローはリポジトリのイベントに反応し、ランナー上で実行するジョブを含む。これにより、プルリクエストを一貫して検証し、特定したソースのリビジョンをレビュー済みのリリース経路へ進められる。
        >
        > ワークフローは、ID、ランナー環境、資格情報が与える権限で実行する。信頼できない変更の検証に本番展開権限を渡すべきではない。保護された環境、承認境界、制御されたランナーアクセスによって、自動化を安全なリリース設計に組み込む。同じ配信方式はコードとしてのポリシーの検証にも使えるが、安全策は自動化自体ではなく、設定したワークフローと運用制御によって成立する。
        > Source: [安全な展開パイプラインに関する Microsoft のガイダンス](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
        > Source: [GitHub Actions](https://docs.github.com/en/actions/about-github-actions/understanding-github-actions)

      - Azure Pipelines {#azure-pipelines}
        > Message: Azure Pipelines は Azure DevOps の配信プロセスで、再現可能なビルド、テスト、リリースを自動化する。
        > Fact: 継続的インテグレーション: 稼働中のサービスへ届く前に、変更を一貫してビルド・テストする。
        > Fact: リリースワークフロー: 検証済み成果物を必要な展開段階へ進める。
        > Fact: エージェントとサービス接続: 作業の実行場所と、展開先へ接続する権限を分けて管理する。
        > Fact: 承認とアクセス保護: 本番変更を意図したリリース経路に制限する。
        > Azure Pipelines は Azure DevOps で継続的インテグレーション、テスト、配信を組み合わせる。反復作業を自動化することで、手作業で展開を組み直すのではなく、特定した成果物と既知の検証結果をリリースに使える。クラウドとオンプレミスのアプリに対応し、レビュー済みのコードとしてのポリシーの配信にも使える。
        >
        > エージェントが作業を実行し、サービス接続が外部の展開先へのアクセスを提供する。そのため、権限、資格情報、実行環境はリリースのセキュリティ境界に含まれる。環境の承認と保護された接続で、検証と本番権限を分離する。対応する箇所ではワークロード ID の設計で資格情報の露出を減らせるが、最小権限と、展開や検証失敗時の責任者は引き続き必要である。
        > Source: [Azure Pipelines](https://learn.microsoft.com/en-us/azure/devops/pipelines/get-started/what-is-azure-pipelines)

    - インシデント ランブック {#incident-runbooks}
      > Message: インシデント対応手順は、中断によって通常の前提が崩れたときも、対応者が連携して判断できるようにする。
      > Fact: 役割とエスカレーション: 指揮、判断権限、専門家の支援を明確にする。
      > Fact: 証拠と連絡: 有用な観測結果を残し、対応者と業務責任者の認識をそろえる。
      > Fact: 封じ込めと復旧: 損害を抑える操作を、復元と再接続の承認と調整する。
      > Fact: 手動の代替策と学習: 自動化の停止時にも使える手順を確保し、事故後に改善する。
      > 対応手順は、認識できるインシデント条件を、操作、責任者、判断点へ結び付ける。誰が事故を宣言し、重大な変更を承認し、影響を伝え、復旧を認めるかを明確にする。たとえばネットワーク隔離が証拠を守る一方で復元通信を妨げる場合、セキュリティ運用とサービス運用に共通の指揮が必要となる。
      >
      > 通常のツールが利用不能または侵害されても、手順にアクセスして実行できなければならない。手動の代替策と安全な連絡手段で、影響されたサービスへの依存を減らす。復旧判断には構成要素の再起動だけでなく、検証と業務上の受入れを含める。訓練と事後レビューで古い前提を発見し、更新した手順を検証して、次の対応者へ実行可能なプロセスを引き継ぐ。
      > Source: [インシデント管理プロセスの設計](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/incident-response)

- セキュリティ運用 {#security-operations}
  > Message: セキュリティ運用は、散在するシグナルを連携した対応へ変え、攻撃の影響と将来の露出を減らす。
  > Fact: 攻撃相関と SIEM ハンティング: システムをまたぐ観測結果を結び、インシデントの範囲を明らかにする。
  > Fact: 対応の自動化: 定めた権限の下で、反復する調査と封じ込めを速める。
  > Fact: 露出の優先順位付け: 重要な資産と攻撃機会へ予防的な修正を向ける。
  > Fact: アナリストと支援ワークフロー: AI で証拠の整理を速めつつ、事故の責任と復旧判断を維持する。
  > セキュリティ運用は検知、調査、対応、予防を結び付ける。相関分析は関連アラートを攻撃の流れにつなぎ、セキュリティ情報イベント管理（SIEM）は収集済みの Microsoft と非 Microsoft のテレメトリへ分析を広げる。ハンティングは既存検知で答えられない問いを検証する。露出の情報は次の事故に備えた改善を方向付ける。
  >
  > 自動化と AI 支援は特定の作業を速めるが、範囲を限定した権限、確認できる証拠、責任者が必要となる。アナリストは観測と推論を区別し、対応が意図した安全な状態を実現したかを検証する。製品が提供できる証拠は、対応機能、オンボード範囲、保持記録の範囲内である。
  >
  > 封じ込めと業務復旧には調整が必要となる。システムの隔離が復元も妨げる場合があるため、対応手順で指揮、証拠保全、連絡、復旧開始の承認を定める。サイバー リカバリーではさらに、信頼できる管理、隔離した復元、検証、別途の再接続承認を行う。検知や復元成功が業務承認を与えるわけではない。
  > Source: [Microsoft Sentinel と Defender XDR](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)

  - 攻撃の相関分析 {#correlate-attacks}
    > Message: 攻撃の相関分析は、別々の観測結果をつなぎ、一つの侵害の範囲と進行を理解できるようにする。
    > Fact: 共通の対象と時刻: アカウント、デバイス、メール、アプリの観測結果を関連付ける。
    > Fact: インシデントの文脈: 孤立したアラートを繰り返し分類するのではなく、つながった活動を調べる。
    > Fact: Microsoft Defender XDR: オンボード済み Defender 製品の対応する証拠を相関させる。
    > Fact: Microsoft Sentinel: 広い設定済みテレメトリと明確な事故責任で調査を拡張する。
    > 攻撃は、異なるアラートを生成する複数のシステムを横断する。たとえばフィッシングメール、不審なサインイン、デバイス上のプロセスは、独立した三つの問題ではなく、関連する段階かもしれない。相関分析は共通の情報を使い、調査者が範囲、順序、対応の優先順位を評価するのを助ける。関係付けは証拠に裏付けられた調査上の解釈として扱う。
    >
    > Microsoft Defender XDR は対応する Defender シグナルを結び、Microsoft Sentinel は Microsoft と非 Microsoft の広いテレメトリを追加できる。対応する統合は事故対応をつなぐが、コネクタ範囲、権限、インシデント責任を明示して設計する必要がある。重複記録は調査を混乱させ、未配置のセンサーは空白を残す。目的は一つのキューへアラートを増やすことではなく、攻撃の流れを明確にして対応を連携させることである。
    > Source: [SIEM と XDR の統合と責任](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)

    - Microsoft Defender XDR {#defender-xdr}
      > Message: Microsoft Defender XDR は、セキュリティ領域をまたぐ証拠を結び付け、組織的な攻撃の調査と対応を支援する。
      > Fact: 領域横断のインシデント: 端末、ID、メール、アプリの検知を攻撃の流れとして関連付ける。
      > Fact: 調査の文脈: 対応する Defender の証拠を通じ、影響されたアカウント、デバイス、活動を追跡する。
      > Fact: 連携した対応: インシデントのワークフロー内で、対応する調査・対応機能を使う。
      > Fact: Microsoft Sentinel 統合: 対応する Defender のインシデント情報を、より広い SIEM 調査へ取り込む。
      > 拡張された検知と対応（XDR）は、領域をまたぐセキュリティの証拠を統合する。Microsoft Defender XDR は、Defender for Endpoint、Defender for Office 365、Defender for Identity、Defender for Cloud Apps などの対応するシグナルを組み合わせる。仮の例として、フィッシングが資格情報の悪用、不審なデバイスプロセス、クラウドデータへのアクセスへつながる場合、関連付いたインシデントで進行を追いやすくなる。
      >
      > 各製品は異なる部分の証拠を提供する。端末の証拠はデバイス活動を、メールと共同作業の証拠は配信と関連検知を、ID の証拠はアカウント動作を示し、Cloud Apps は対応するサービスとしてのソフトウェア（SaaS）の活動を加える。利用できる範囲はセンサー、構成、オンボードで決まる。連携した対応には各製品の対応機能と権限を使い、Microsoft Sentinel のセキュリティ情報イベント管理（SIEM）で他の設定済み情報源へ調査を広げられる。
      > Source: [Sentinel と Defender XDR の統合](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)

  - SIEM とハンティング {#siem-hunting}
    > Message: SIEM と脅威ハンティングは、保持したセキュリティイベントを検証可能な調査に変え、複数システムの不審な活動を明らかにする。
    > Fact: セキュリティ情報イベント管理（SIEM）: 異なるテレメトリを共通の分析ワークフローへ集める。
    > Fact: 検知分析: 収集イベントを横断し、調査が必要なパターンを特定する。
    > Fact: 脅威ハンティング: 既存アラートが見逃した可能性のある活動について仮説を検証する。
    > Fact: Microsoft Sentinel: 範囲と保持を設計し、対応する収集、分析、ハンティングを実装する。
    > セキュリティ情報イベント管理（SIEM）は、異なるシステムのセキュリティテレメトリと分析を集約する。検知分析は調査すべきパターンを探す。脅威ハンティングは既存ルールの発報を待たず、問いや仮説から出発して、それを支持または否定する証拠を検索する。
    >
    > たとえば調査者は、不審なアカウントが一定期間に他のシステムへアクセスしたかを調べる。結論は、どのイベント、詳細、期間が収集・保持されているかに左右される。範囲に空白があれば、結果が空でも判断できない場合がある。Microsoft Sentinel はこれらを支援するが、監査や法的調査には追加の保全・証拠要件がある。SIEM は eDiscovery と相互に置き換えられるシステムではない。
    > Source: [Sentinel のデータ、分析、ハンティング、対応](https://learn.microsoft.com/en-us/azure/sentinel/overview)

    - Microsoft Sentinel {#sentinel}
      > Message: Microsoft Sentinel は、多様なセキュリティデータを一つの検知、ハンティング、対応の流れに集約する。
      > Fact: データコネクタ: 設定した Microsoft と非 Microsoft のセキュリティテレメトリを収集する。
      > Fact: セキュリティ分析とハンティング: 保持データを横断して不審なパターンを見つけ、仮説を調べる。
      > Fact: Defender XDR の文脈: 対応する領域横断インシデントを、より広い SIEM 調査へ結び付ける。
      > Fact: 自動化とプレイブック: 設定したルールと認可済みワークフローで反復的な対応を進める。
      > Microsoft Sentinel はクラウドネイティブなセキュリティ情報イベント管理（SIEM）のソリューションである。コネクタは選択した情報源をセキュリティ分析とハンティングへ取り込む。情報源ごとに別のツールで調べるのではなく、環境をまたぐ証拠を関連付けられる。調査の有用性は情報源の範囲、イベントの詳細、保持期間で決まる。
      >
      > 対応する Defender XDR 統合は、インシデントと関連証拠を、より広い SIEM の作業へつなぐ。自動化ルールと Azure Logic Apps のプレイブックで、範囲を限定した権限と適切な承認の下、特定の対応を実装できる。取り込み、保持、費用、インシデント責任は付随設定ではなく設計判断である。設定済みの AI 利用シグナルを含め、情報源が提供できるのは実際に利用可能な記録だけである。
      > Source: [Sentinel と Defender XDR](https://learn.microsoft.com/en-us/security/zero-trust/siem-xdr-implement)
      > Source: [Microsoft Sentinel の分析とハンティングの概要](https://learn.microsoft.com/en-us/azure/sentinel/overview)

  - 対応の自動化 {#response-automation}
    > Message: 対応の自動化は、反復的な事故対応を減らし、操作、権限、結果を追跡可能にする。
    > Fact: 反復的な対応手順: 情報の補完、振り分け、対応する封じ込め操作を自動化する。
    > Fact: Sentinel のルールとプレイブック: インシデント条件をレビュー済みの実行可能なワークフローへつなげる。
    > Fact: 限定した権限と承認: 証拠収集を影響の大きい変更から分離する。
    > Fact: 結果の検証: 部分成功を記録し、不明な操作を突き合わせ、意図した安全な状態を確認する。
    > 対応の自動化は、既知の調査・対応手順を実行可能なワークフローに変える。Microsoft Sentinel の自動化ルールは、Azure Logic Apps のワークフローと連携を使うプレイブックを起動できる。たとえばインシデント情報を補完し、担当チームへ振り分けた後で、認可された封じ込めへ進む流れがある。
    >
    > ワークフローの ID には必要な権限だけを与え、重大な変更には適切な承認境界を設ける。操作は部分的に成功したり、実行後にタイムアウトしたりするため、何が変わり何が不明かを実行証拠に残す必要がある。再試行前の回復では実状態を突き合わせ、有害な重複操作を防ぐ。意図した安全な状態を検証し、自動化が故障した際は運用手順が手動の代替策と責任ある判断を提供する。
    > Source: [Sentinel のプレイブックと自動化ルール](https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks)

    - Azure Logic Apps {#logic-apps}
      > Message: Azure Logic Apps は、サービスを実行可能なワークフローで結び、ツールをまたぐセキュリティ対応を進める。
      > Fact: トリガーと処理段階: 開始条件と後続の操作を表現する。
      > Fact: コネクタ: 設定したシステム間で情報を交換し、対応する操作を実行する。
      > Fact: Sentinel プレイブック: Logic Apps で反復可能なインシデント対応を実装する。
      > Fact: 権限と障害の境界: 接続権限、承認、不完全な実行からの回復を制御する。
      > Azure Logic Apps は、サービスを統合するワークフローとコネクタの仕組みを提供する。Microsoft Sentinel のプレイブックは Logic Apps を使い、手動または設定済み自動化ルールから一連の対応を実行する。これにより、文書に指示を残すだけでなく、反復する引き継ぎや対応操作を実行可能にできる。
      >
      > 各コネクタは固有の権限を持つ認証済み接続を使う。そのため資格情報、権限、承認によってワークフローが変更できる範囲が決まる。障害処理では、実行前に失敗した操作と結果が不明な操作を区別し、部分成功の証拠を残す必要がある。運用上の検証は、ワークフローの終了だけでなく、結果のセキュリティ状態を確認する。
      > Source: [Sentinel の自動化プレイブック](https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks)

  - 露出の優先付け {#exposure-prioritization}
    > Message: 露出の優先順位付けは、限られた修復作業を、重要な業務サービスへ損害を与えやすい弱点に向ける。
    > Fact: 資産の重要性: 侵害された場合に大きな影響が出るシステムとデータを特定する。
    > Fact: 到達可能性と攻撃経路: 弱点を、重大な結果につながるアクセス経路と結び付ける。
    > Fact: 態勢と脆弱性の証拠: 不適切な構成を、悪用可能なソフトウェアと所有者の情報に組み合わせる。
    > Fact: 検証済みの改善: 実行可能な修正を割り当て、リスク受容と実証した修復を別々に追跡する。
    > 大量の指摘事項だけでは、どの変更が最もリスクを減らすかは分からない。優先順位付けでは、業務の重要性、技術的な露出、現実的な攻撃者のアクセスを組み合わせる。攻撃経路とは、弱点と権限を通って価値のある資産へ至るつながりであり、一部を修正することで経路を断てる場合がある。
    >
    > クラウドセキュリティ態勢管理（CSPM）は構成の指摘を、脆弱性管理はソフトウェアの弱点の証拠を提供する。重要サービスの到達可能な弱点と、隔離された影響の小さい資産の重大な問題では、緊急度が異なり得る。Microsoft Security Exposure Management は、データが利用できる範囲で共通の文脈を支援する。責任者は実行可能な改善を選んで効果を検証し、明示的なリスク受容を検証済みの修正と分けて扱う。
    > Source: [Security Exposure Management と攻撃経路のコンテキスト](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)

    - Microsoft Security Exposure Management {#exposure-management}
      > Message: Microsoft Security Exposure Management は資産とセキュリティの文脈を結び、重大な露出に改善作業を集中させる。
      > Fact: 統合した資産の文脈: ワークロードや攻撃対象領域をまたいで、対応する露出情報を関連付ける。
      > Fact: 重要資産への集中: 弱点が影響し得る業務システムとの関係で評価する。
      > Fact: 攻撃経路の探索: 価値のある資産へ至り得るアクセスと弱点のつながりを調べる。
      > Fact: 改善の責任: 共通の文脈で変更を優先付け、結果としてリスクが減ったかを検証する。
      > Microsoft Security Exposure Management は、対応する態勢と資産の情報を共通の表示に集める。この文脈によって、各指摘を独立したスコア項目として扱うのではなく、弱点と重要システムの関係を理解できる。潜在的な攻撃経路は資産、アクセス、弱点を結び、どこを改善すればリスクを遮断できるかを示す。
      >
      > 範囲は利用可能な情報源と機能に左右される。製品は改善の作業一覧を方向付けるが、受け手の責任者には実行可能な変更と、露出が減った証拠が必要となる。検証済みの修正と明示的なリスク受容は異なる結果であり、分けて管理する。関連する AI コードセキュリティの指摘も、責任ある改善作業にする前に対象範囲の検証が必要となる。
      > Source: [Microsoft Security Exposure Management](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)

  - AI 支援による分析 {#ai-assisted-analysis}
    > Message: AI 支援分析は、セキュリティの証拠を整理する負担を減らし、アナリストが判断に集中できるようにする。
    > Fact: 証拠の要約: 出典をたどれる形で、事故の詳細を理解しやすくまとめる。
    > Fact: 調査支援: 関連する活動を説明し、追加の問いを調べる手助けをする。
    > Fact: Microsoft Security Copilot: セキュリティのワークフローと連携内で、対応する支援を提供する。
    > Fact: アナリストによる検証: 結論を使う前に、根拠、欠けた証拠、操作権限を確認する。
    > AI 支援は、利用可能なインシデント情報を整理し、技術的な詳細を説明し、調査結果の一貫した説明を下書きできる。これにより、反復的な読み取りや報告の負担を減らす。Microsoft Security Copilot は対応するセキュリティ支援を提供し、有用な文脈は接続製品、利用可能なデータ、利用者の権限によって決まる。
    >
    > 生成された説明は解釈であって、新しい観測ではない。アナリストは元の記録と比較し、空白を調べ、別の説明も検証する。たとえば流暢な事故要約でも、テレメトリが保持されていない期間を省いているかもしれない。検証した結論と操作の権限は、モデルの出力とは別に扱う。監査とハンティングのワークフローが定める証拠要件を、支援機能も尊重する必要がある。
    > Source: [Security Copilot の機能と対応する体験](https://learn.microsoft.com/en-us/copilot/security/microsoft-security-copilot)

    - Microsoft Security Copilot {#security-copilot}
      > Message: Microsoft Security Copilot は、自然言語でセキュリティ情報を調査、要約、説明できるよう防御担当者を支援する。
      > Fact: 自然言語による支援: 分析のすべてを手作業で組み立てずに、セキュリティの問いを調べる。
      > Fact: 事故と脅威の文脈: 対応する証拠を要約し、調査結果を整理する。
      > Fact: 単独と組み込みの体験: 対応する Microsoft セキュリティのワークフローで支援を使う。
      > Fact: 権限を踏まえた利用: 出典の根拠を検証し、重大な操作の承認を維持する。
      > Security Copilot は、インシデント対応、脅威ハンティング、情報収集、態勢管理などを支援する生成 AI のセキュリティアシスタントである。単独の体験と、Defender XDR や Microsoft Sentinel など対応製品への組み込み体験を提供する。価値は、利用可能な情報の解釈と説明を速めることであり、事故を独立に証明することではない。
      >
      > 回答の有用性は、接続機能、権限、作業に使える証拠によって決まる。特に結論からアクセス変更や封じ込めへ進む前に、アナリストは出典の根拠と出力品質を確認する必要がある。支援された調査が操作のワークフローへ移る場合、ツール使用の承認が別の権限境界を定める。アシスタントは、欠けたテレメトリを観測済みの証拠に変えるものではない。
      > Source: [Microsoft Sentinel と Security Copilot](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-sentinel-defender-portal)
      > Source: [Microsoft Security Copilot の概要と対応する利用体験](https://learn.microsoft.com/en-us/copilot/security/microsoft-security-copilot)

  - エージェント型セキュリティ {#agentic-security}
    > Message: エージェント型セキュリティは、範囲を定めた作業を委任し、証拠から責任ある検証済みの成果までを速める。
    > Fact: 発見と調査: 対応するエージェントで情報を集め、露出や不審な活動を調べる。
    > Fact: 優先順位と修復の引き継ぎ: 重大な指摘を、対応できるチームへ届ける。
    > Fact: 監督と承認: 作業範囲、ツール権限、変更の確認点を定める。
    > Fact: 成果中心の運用: 品質を確認し、不完全な作業を突き合わせ、実際のリスク低減を検証する。
    > エージェント型セキュリティは要約の依頼にとどまらず、複数の調査や処理段階を含み得る限定された作業を委任する。Microsoft Perception は、露出管理と対応にわたる対応済みのプレイブックとエージェントを調整する。発見、調査、修復は関係する責務だが、エージェント権限として同じものではない。
    >
    > 人が目的と範囲を選び、重大な操作を認可し、結果を検証する。高速なエージェントは組織の解消能力を超える量の指摘を生み得るため、業務の文脈、受け手の責任者、引き継ぎの受諾が重要となる。品質確認では陽性の指摘だけでなく、無害という結論や証拠の欠落も調べる。不完全または不明な実行は、リスク低減に数えず、突き合わせの対象として残す。
    > Source: [エージェント型セキュリティの運用モデルの計画](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)

    - Microsoft Perception {#perception}
      > Message: Microsoft Perception は、対応するセキュリティエージェントをプレイブックで調整し、調査と露出管理を責任者のいる成果へ進める。
      > Fact: Microsoft 提供のプレイブック: 選んだセキュリティ目的に沿って対応エージェントを組み合わせる。
      > Fact: 事故と露出の文脈: Defender ポータルの関連項目から作業を始め、その文脈で結果を確認する。
      > Fact: 明確な引き継ぎ: 調査、検知、修復の後続作業を受け手の責任者へ届ける。
      > Fact: 人による監督: アクセス、承認、費用を制御し、品質と完了した成果を確認する。
      > 旧 Project Perception である Microsoft Perception は、エージェント型セキュリティの連携基盤を提供する。Microsoft 提供のプレイブックが、事故調査や露出の確認などの目的に沿ってエージェントの作業を組み合わせる。使用する全エージェントの設定が必要で、現時点では独自プレイブックの作成には対応しない。対応する Microsoft Defender ポータルの体験で作業を開始し、結果を確認する。
      >
      > 運用モデルは発見、調査、優先順位を付けた後続作業をつなぎ、人が範囲を選び結果を検証する。設定、実行、閲覧、承認の権限を意図的に割り当て、受け手が作業を引き受ける必要がある。公開文書では Perception は一般提供とされるが、個々のエージェントにはプレビューや別のライセンス、入力範囲の制限が残る場合がある。そのため基盤の提供状況だけでは、特定エージェントや機能がすべての環境で利用可能とは判断できない。
      > Source: [Perception の提供状況と運用モデル](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)

    - レッド：露出の発見 {#red-team}
      > Message: 露出の発見は、弱点が事故になる前に、重大な問題を防御担当者が見つけるのを助ける。
      > Fact: 認可された発見: 明示的に合意した範囲内で資産と露出を調べる。
      > Fact: 検証の文脈: 観測した内容と、重要サービスへ影響し得る理由を明らかにする。
      > Fact: Microsoft Perception: 対応するエージェントのワークフローで特定の発見作業を支援する。
      > Fact: 責任ある後続作業: 検証した指摘をリスクベースの優先順位と責任者のいる修復へ渡す。
      > Red の発見役割は、防御担当者が理解して減らすべき露出を探す。認可によって対象資産と活動の範囲を定める。指摘には、観測内容、影響資産、潜在的な業務への影響を確認できる証拠が必要となる。発見は検証と改善への入力であり、テスト範囲を拡大する指示ではない。
      >
      > Microsoft Perception は、設定した権限内で対応する発見ワークフローを支援できる。基盤の一般提供と個々の発見エージェントの提供状況は別の問いであり、作業の認可と検証要件も別に確認する。露出の優先順位付けは、検証した指摘を業務上の重要性と受け手の責任者につなぎ、所有者のいない一覧ではなく、有用な予防作業へ変える。
      > Source: [エージェント型セキュリティの役割と運用境界](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)

    - ブルー：検出と調査 {#blue-team}
      > Message: 検知と調査は、不審な活動を、事故と必要な対応についての証拠に基づく判断へ変える。
      > Fact: アラートのトリアージ: 緊急度を評価し、深い調査が必要な活動を選ぶ。
      > Fact: 攻撃調査: イベント、対象、脅威情報を関連付けて範囲を明らかにする。
      > Fact: 検知の改善: 調査の教訓とハンティングを使い、重要な可視性の空白を埋める。
      > Fact: エージェントによる証拠整理: アナリストの確認とエスカレーションを伴う、対応する Perception ワークフローを使う。
      > Blue の役割は、不審な活動を調査し、検知能力を改善することである。トリアージが直近の懸念を分類し、調査が観測結果を影響されたアカウント、デバイス、サービスへ結び付ける。脅威インテリジェンスとハンティングは文脈を追加し、同じ振る舞いが他にもあるかを検証する。検知の改善は、その教訓を将来の可視性へ変える。
      >
      > Microsoft Perception は対応するトリアージと調査を支援できる。それでもアナリストは、関連記録がないため無害と結論する危険も含め、証拠と空白を理解する必要がある。レビューとエスカレーションで、エージェントが生成した結論、検証済みの事故、認可された対応を区別する。作業がエージェントと人の間を移っても、事故の責任は明確に保つ。
      > Source: [エージェント型セキュリティ運用での人の監督](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)

    - グリーン：優先付けと修復 {#green-team}
      > Message: 優先順位付けと修復は、露出の指摘を、業務リスクを実際に減らす責任者のいる変更へ変える。
      > Fact: リスクベースの優先順位: 資産の重要性、攻撃の文脈、実現性で改善を選ぶ。
      > Fact: 受諾された引き継ぎ: 各変更に受け手の責任者、範囲、完了予定を定める。
      > Fact: 制御した修復: 本番の制御を変える前に、承認と検証を計画する。
      > Fact: 検証した完了: 改善を確認し、正式なリスク受容は修正と別に追跡する。
      > Green の役割は、露出分析を環境を改善できるチームへつなぐことである。優先順位付けは重大かつ実行可能な作業を選び、引き継ぎは受け手が範囲と期待結果を受諾すると実行可能になる。変更の承認と検証基準によって、推奨から本番改善までの経路を明確にする。
      >
      > Microsoft Perception は対応する後続ワークフローを調整できるが、エージェントのセッション終了と業務成果の完了は異なる。完了には、変更が元の露出を解消した証拠、または指名されたリスク責任者による残存リスクの正式受容が必要となる。両者は別の成果であり、受容は技術的な修正を示すのではなく判断を記録する。元の条件を再確認することで、自動化を実際の改善へ向ける。
      > Source: [エージェント型セキュリティの責任と修復フロー](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)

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
  > Why: 強制適用は制御のライフサイクルの一段階である。拒否ポリシーにも、所有者、動作テスト、展開承認、結果の監視、例外処理、変更・廃止の判断が必要になる。
  > Source: [ガバナンスの監視と改善の責任](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/monitor-cloud-governance)
- [ガバナンスのライフサイクル](#governance-lifecycle) -> [規制と標準](#regulations) : 義務と業務リスクの変更時に制御を再評価する
  > Why: 規制や内部標準が与える要件を、ライフサイクルが所有者の明確な制御と証拠へ変える。法や業務の変化に伴うレビューは、制御範囲、受け入れ基準、例外判断の変更につながる。
  > Source: [ガバナンスリスクと制御の有効性の再評価](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/monitor-cloud-governance)
- [Policy-as-code](#policy-as-code) -> [Azure Policy](#azure-policy) : バージョン管理された定義、割り当て、除外を適用基盤に配信する
  > Why: Policy-as-code は定義と割り当てをバージョン管理、テスト、段階展開する。Azure Policy は展開済み割り当てを評価し、その効果を適用する。これにより制御の安全な配信と実行時の評価・修復を区別できる。
  > Source: [Azure Policy as Code の作成、テスト、修復、展開フロー](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
- [Policy-as-code](#policy-as-code) -> [DevSecOps](#devsecops) : ガードレール自体にエンジニアリングの規律を適用する
  > Why: ポリシー変更は本番展開を阻止したりリソースを変更したりする。バージョン管理、相互レビュー、代表的なテスト、段階展開でそのリスクを減らし、アプリケーションのパイプラインでも自身のインフラが適合するか評価できる。
  > Source: [展開フローへのポリシー評価の統合](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
- [Policy-as-code](#policy-as-code) -> [GitHub Actions](#github-actions) : レビュー済みポリシーのテストと段階展開を自動化する
  > Why: GitHub ワークフローはレビュー済み変更に対し、ポリシー検査と展開のスクリプトを実行できる。範囲を限定した展開 ID と独立した本番承認により、リポジトリのレビューを管理された展開へ結び付ける。
  > Source: [一元化されたポリシー展開フローに関する Microsoft のガイダンス](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
- [Policy-as-code](#policy-as-code) -> [Azure Pipelines](#azure-pipelines) : ポリシーの検証、承認、展開に CI/CD ゲートを使う
  > Why: Azure Pipelines は環境をまたぐポリシー検証と昇格ゲートを統括できる。展開 ID と承認権限でガードレールを導入できる人を管理し、展開済みリソースは Azure Policy が評価する。
  > Source: [ポリシー検証と Azure Pipelines の統合](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code)
- [コンテキストに応じたアクセス](#conditional-access) -> [Microsoft Entra ID](#entra-id) : Conditional Access は Entra ID の機能
  > Why: Conditional Access は Entra ID 内のリソースアクセスポリシーエンジンである。認証が主体を確認し、その後ポリシーがアクセスのシグナルと要件を評価する。共通の ID サービスにより、統合アプリ間で判断を一貫させられる。
  > Source: [Conditional Access のシグナル、判断、適用](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)
- [コンテキストに応じたアクセス](#conditional-access) -> [Microsoft Intune](#intune) : デバイスのコンプライアンスをアクセスポリシーの判断材料にできる
  > Why: Intune がデバイスの準拠を評価し、Conditional Access が許可条件としてその状態を要求できる。例えば構成した準拠要件を満たさないデバイスは、対応するアクセスポリシーの適用により機密アプリを開けなくなる。
  > Source: [Intune と Conditional Access の統合](https://learn.microsoft.com/en-us/intune/intune-service/protect/conditional-access)
- [最小特権](#least-privilege) -> [過剰共有の削減](#access) : データ権限に原則を適用する
  > Why: コンテンツへのアクセスも管理者ロールと同じく認可の判断である。不要なグループ所属、広い共有リンク、古い許可を削除すると、ユーザーやそのアクセス権で動くアシスタントが取得できる情報が減る。過剰共有の是正は、情報に最小特権を適用することである。
  > Source: [SharePoint Advanced Management のアクセス ガバナンス](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
- [ワークロード ID](#workload-identities) -> [Azure Key Vault](#key-vault) : 対応する場合はシークレット不要のアクセスを優先し残るシークレットを保護する
  > Why: 対応する場合、マネージド ID やフェデレーションでアプリに保存する認証用シークレットをなくせる。Key Vault は、それでも必要な資格情報、キー、証明書を保護し、認可によって各項目を取得・利用できるワークロードを制限する。
  > Source: [Key Vault の認証とアクセスモデル](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)
- [ワークロード ID](#workload-identities) -> [Microsoft Entra Agent ID](#agent-id) : アプリケーション ID と専用のエージェント ID を区別する
  > Why: エージェントにはソフトウェア認証に加え、個々のエージェントと所有責任を表す専用の ID 構造が必要となる場合がある。Entra Agent ID は対応する統合経路でその構造を提供し、すべてのアプリ ID をエージェントと見なすのではなく、エージェント固有のガバナンスへ議論を広げる。
  > Source: [Agent ID の ID フレームワークとプラットフォーム統合](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [ID への攻撃](#identity-attacks) -> [Microsoft Entra ID Protection](#id-protection) : ID 脅威検出とサインインリスク制御を組み合わせる
  > Why: IDの調査は影響するアカウントと活動を特定する。Entra ID Protectionは対応するユーザー・サインインリスクを評価し、構成されたアクセスポリシーで修復の要求やアクセス制限を行えるようにして、インシデント対応と後続のアクセス判断をつなぐ。
  > Source: [Identity Protection のリスク検出と修復](https://learn.microsoft.com/en-us/entra/id-protection/overview-identity-protection)
- [エンドポイント](#endpoints) -> [コンテキストに応じたアクセス](#conditional-access) : 対応するデバイスリスクのシグナルをアクセス判断に使える
  > Why: 構成されたDefender、Intune、Entraの環境では、デバイスリスクがIntuneの準拠性に影響し、条件付きアクセスがアプリ利用に準拠を要求できる。明示的なポリシーによってデバイスの安全性を業務データの保護へつなぐ。
  > Source: [Conditional Access におけるデバイス コンプライアンス](https://learn.microsoft.com/en-us/intune/intune-service/protect/conditional-access)
- [SaaS と OAuth アプリ](#saas-security) -> [Microsoft Entra ID Governance](#id-governance) : アプリへのアクセスと利用権のライフサイクルを確認する
  > Why: 利用者の異動やアプリの業務所有者の不在によって、SaaSへのアクセスが不適切になることがある。IDガバナンスは利用権とライフサイクルの変化を確認し、悪意あるアプリ活動の監視と併せて古いアクセスを減らす。
  > Source: [ID ガバナンスのアクセスとライフサイクル機能](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)
- [過剰共有の削減](#access) -> [Microsoft Entra ID Governance](#id-governance) : 利用権レビューとコンテンツ権限を連携させる
  > Why: コンテンツへのアクセスは、グループ所属やアプリの利用権を経由することが多い。Entra ID Governance はそれらの許可の確認を支援し、サイトと共有リンクのレビューはコンテンツ単位の権限経路を調べる。両方を連携すると、利用権の削除で意図したアクセスが実際に取り除かれるかを確認できる。
  > Source: [ID ガバナンスとアクセスレビュー](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview)
  > Source: [SharePoint のコンテンツ アクセス ガバナンス](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
- [検出と分類](#classification) -> [Microsoft Purview DLP](#dlp) : 分類をコンテンツ認識型の保護ポリシーに反映する
  > Why: DLP は操作対象の情報を認識する必要がある。機密情報の種類、秘密度ラベル、その他の対応条件が、分類を監査・警告・制限のポリシーに結び付け、業務上の機密性をデータ移動に関する具体的な判断に変える。
  > Source: [DLP の分類とポリシー条件](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
- [機密データの露出](#ai-data-exposure) -> [Microsoft Purview DLP](#dlp) : 対応する AI データ損失制御を適用する
  > Why: DLP は、AI 対話への情報転送など、対応する操作に対して機密データのポリシーを監査や制限として具体化する。
  > Source: [Purview の AI データ セキュリティの対応範囲](https://learn.microsoft.com/en-us/purview/ai-microsoft-purview)
- [機密データの露出](#ai-data-exposure) -> [Microsoft Purview Information Protection](#information-protection) : 機密コンテンツにラベルと保護を使う
  > Why: 秘密度ラベルは再利用される情報を識別し、対応する環境へ保護を引き継ぐことで、アクセス整理と操作単位の DLP を補完する。
  > Source: [情報保護のラベルと保護機能](https://learn.microsoft.com/en-us/purview/information-protection)
- [Copilot 向けのデータ準備](#copilot-readiness) -> [SharePoint Advanced Management](#sam) : 過剰共有とコンテンツの無秩序な増加を減らす
  > Why: SharePoint Advanced Management はサイトのアクセス、所有責任、コンテンツ管理を支え、Copilot が既存情報を見つけやすくする前に過剰共有を減らす。
  > Source: [SharePoint Advanced Management の機能](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
- [Copilot 向けのデータ準備](#copilot-readiness) -> [Microsoft DSPM（プレビュー）](#dspm) : データリスクとポリシーの対応範囲を評価する
  > Why: 対応する DSPM の知見は、露出した機密情報と保護の不足を優先付けし、リスクに基づく順序で準備を進める助けになる。
  > Source: [Data Security Posture Management の範囲と分析情報](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
- [コンテンツのライフサイクル](#ai-content-lifecycle) -> [保持と整理](#legacy-data) : 責任ある保持判断で古いコンテンツを減らす
  > Why: 保持と整理は、古い内容を修正、アーカイブ、保持、削除のどれにするかを定め、AI の回答品質と露出を記録保持義務と両立させる。
  > Source: [Data Lifecycle Management の保持と削除](https://learn.microsoft.com/en-us/purview/data-lifecycle-management)
- [AI 利用の検出](#discover-ai-use) -> [Microsoft Defender for Cloud Apps](#mdca) : 対応する AI と SaaS の利用を検出・評価する
  > Why: Defender for Cloud Apps は検出した AI サービスを利用状況やアプリのリスク情報に結び付け、承認審査の根拠を提供する。
  > Source: [Defender for Cloud Apps の検出とアプリリスク](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)
- [AI 利用の検出](#discover-ai-use) -> [Microsoft Defender for Endpoint](#mde) : 対応するエンドポイント シグナルでクラウドアプリ検出を充実させる
  > Why: 対応する Endpoint と Cloud Apps の統合により、オンボード済みデバイスから検出情報を得て、社内プロキシを通らないリモート勤務も把握しやすくなる。
  > Source: [Defender for Endpoint と Cloud Apps の統合](https://learn.microsoft.com/en-us/defender-cloud-apps/mde-integration)
- [AI 利用の検出](#discover-ai-use) -> [Microsoft DSPM（プレビュー）](#dspm) : 対応する AI 活動と機密データの露出を確認する
  > Why: DSPM はサービス利用の検出に、対応するデータ露出の知見を加え、アプリの利用量だけでなく情報リスクに基づく優先付けを支える。
  > Source: [DSPM のデータと活動リスクの分析情報](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
- [AI 利用の検出](#discover-ai-use) -> [Microsoft Entra Internet Access](#entra-internet-access) : 取得トラフィックとクラウドアプリ カタログから AI アプリ利用を検出する
  > Why: Global Secure Access は取得した通信の AI 宛先を Cloud Apps カタログで識別する。内容の検査は、それとは別の、より詳細な観測である。
  > Source: [Global Secure Access のシャドー AI 検出](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-shadow-ai-discovery)
- [トラフィックとプロンプトの検査](#ai-traffic-inspection) -> [Microsoft Entra Internet Access](#entra-internet-access) : 必要な転送と TLS 構成で対応するプロンプトとリモート MCP トラフィックを検査する
  > Why: Generative AI Insights は Internet Access の検査経路を使い、対応するプロンプトとリモート MCP の内容を ID やネットワーク トランザクションに関連付ける。
  > Source: [Generative AI Insights の検査と制限](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)
- [トラフィックとプロンプトの検査](#ai-traffic-inspection) -> [Microsoft Purview DLP](#dlp) : 検査だけで漏えいを防ぐと想定せず可視性と対応するコンテンツ認識型データ保護を組み合わせる
  > Why: 検査は通信内容を明らかにし、DLP は対応する機密データ操作を監査または制限の対象として評価する。それぞれの適用範囲をデータ フローに対応付ける必要がある。
  > Source: [DLP の対応する場所とポリシー適用](https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp)
- [トラフィックとプロンプトの検査](#ai-traffic-inspection) -> [Microsoft Sentinel](#sentinel) : 調査と相関分析のため対応する Generative AI Insights イベントをエクスポートする
  > Why: Generative AI Insights の診断エクスポートは、サインイン、エンドポイント活動、インシデントと相関分析できるプロンプトや MCP のイベントを Sentinel に提供する。
  > Source: [Generative AI Insights のテレメトリとエクスポート](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-generative-ai-insights)
- [シャドー エージェントの検出（プレビュー）](#shadow-agent-discovery) -> [Microsoft Entra Internet Access](#entra-internet-access) : 取得したネットワーク トラフィックから対応するエージェント活動を検出する
  > Why: Global Secure Access は、取得した通信内の対応するエージェント活動を利用者、デバイス、宛先に関連付ける。既知の種別以外の未分類通信も含まれる。
  > Source: [AI エージェント検出の前提条件と対応範囲](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery)
- [シャドー エージェントの検出（プレビュー）](#shadow-agent-discovery) -> [Microsoft Defender for Endpoint](#mde) : 対応するエンドポイント検出シグナルでネットワークのエージェント検出を補完する
  > Why: エンドポイント検出は、ネットワークの観測にデバイスとプロセスの情報を加え、エージェント活動を生むローカル ソフトウェアの特定を助ける。
  > Source: [ネットワークとエンドポイントのエージェント検出の役割](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery)
- [シャドー エージェントの検出（プレビュー）](#shadow-agent-discovery) -> [エージェントのインベントリとガバナンス](#agent-inventory-governance) : 観測したエージェントと承認済みの所有責任・登録を照合する
  > Why: 検出した活動を所有者の明確なインベントリと照合することで、承認、オンボード、調査、廃止の判断につなげる。
  > Source: [エージェント レジストリの所有責任、状態、ライフサイクル](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)
- [シャドー エージェントの検出（プレビュー）](#shadow-agent-discovery) -> [Microsoft Agent 365](#agent-365) : 統合エージェント ビューで対応するネットワークとエンドポイントの検出を確認する
  > Why: Agent 365 は対応するネットワークとエンドポイントの検出結果を管理済み記録と併せて表示し、管理上の不足の調査を支える。
  > Source: [AI エージェント検出と統合エージェント ビュー](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery)
- [AI アクセスの管理](#govern-ai-access) -> [Microsoft Entra Internet Access](#entra-internet-access) : 対応するインターネット アクセス ポリシーを適用する
  > Why: Internet Access は取得した通信に宛先制限を適用し、企業サインインに統合されたアプリ以外にも承認済みサービスの境界を広げる。
  > Source: [Global Secure Access のアーキテクチャとトラフィック取得](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)
- [AI アクセスの管理](#govern-ai-access) -> [Microsoft Entra ID](#entra-id) : Entra 統合 AI アプリのユーザー サインインと同意を管理する
  > Why: Entra のサインインとアクセス許可のガバナンスは、統合された AI アプリを企業 ID に結び付け、アプリが要求するアクセスを制御する。
  > Source: [Entra の ID とアクセス機能](https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra)
- [AI アクセスの管理](#govern-ai-access) -> [Microsoft Defender for Cloud Apps](#mdca) : アプリリスクを評価し対応するアプリ制御を適用する
  > Why: Cloud Apps は利用状況とアプリのリスクの証拠を加え、AI サービスの実際の利用に沿った承認と対応する制御の選択を支える。
  > Source: [Cloud Apps のリスク評価と保護機能](https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps)
- [AI アクセスの管理](#govern-ai-access) -> [Power Platform のデータポリシー](#power-platform-policies) : 対応する Copilot Studio コネクタ利用を制限する
  > Why: Power Platform データ ポリシーは、対応するコネクタの組み合わせを制限し、エージェントの利用可否だけでなく、承認済みエージェント内のデータ移動も管理する。
  > Source: [Power Platform のデータポリシーとコネクタ境界](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)
- [エージェントのインベントリとガバナンス](#agent-inventory-governance) -> [Microsoft Entra Agent ID](#agent-id) : 責任ある ID と対応するアクセス・ライフサイクル制御でエージェントをオンボードする
  > Why: Entra Agent ID は登録済みエージェントに認証とガバナンスのための ID を与え、共有資格情報ではなくエージェント自体に権限と対応するアクセス保護を結び付ける。
  > Source: [Agent ID の ID、セキュリティ、ガバナンス](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [エージェントのインベントリとガバナンス](#agent-inventory-governance) -> [AI ガバナンス](#ai-governance) : 登録とアクセス判断をリスク審査・承認に合わせる
  > Why: 目的、所有者、データ アクセスに関するインベントリの証拠により、AI のリスク承認と重要な変更のレビューを実行可能にする。
  > Source: [Agent 365 のガバナンスと管理責任](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
- [Microsoft Agent 365](#agent-365) -> [Microsoft Entra Agent ID](#agent-id) : エージェントのインベントリ・制御プレーンと ID フレームワークを区別する
  > Why: Agent 365 は管理とガバナンスの文脈を提供し、Entra Agent ID は対応するアクセス保護やライフサイクル管理を適用するエージェント ID を提供する。
  > Source: [Agent 365 の管理、ガバナンス、セキュリティの柱](https://learn.microsoft.com/en-us/microsoft-agent-365/overview)
- [エージェント トラフィックの封じ込め](#agent-traffic-containment) -> [Microsoft Entra Internet Access](#entra-internet-access) : 全エージェントへの対応を想定せず対応する統合でネットワーク制御を適用する
  > Why: Copilot Studio 統合は対応するコネクタ通信を Global Secure Access へ転送し、モデルの指示とは独立してテナントのベースライン ポリシーで宛先を制限する。
  > Source: [Copilot Studio のネットワーク制御と非対応経路](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-secure-web-ai-gateway-agents)
- [エージェント トラフィックの封じ込め](#agent-traffic-containment) -> [実行時のガードレール](#guardrails) : ネットワーク適用とアプリ認可・ツール利用制御を組み合わせる
  > Why: 通信の封じ込めは到達可能な宛先を絞り、実行時の認可と承認は許可済み宛先で実行できる操作を制限する。
  > Source: [Agent Grid のネットワーク適用範囲](https://learn.microsoft.com/en-us/azure/agent-grid/overview)
  > Source: [エージェント ID とアクセス認可](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [Azure Agent Grid（限定プレビュー）](#agent-grid) -> [Azure AI Content Safety](#content-safety) : Grid に接続された Content Safety リソースで対応する Prompt Shields 検査を構成する
  > Why: 接続した顧客所有の Azure AI Content Safety リソースが、対応する Agent Grid 通信に Prompt Shields 検査を提供し、登録済みワークロードの外側で確認を行う。
  > Source: [Agent Grid の検査、ID、プレビューの制限](https://learn.microsoft.com/en-us/azure/agent-grid/overview)
- [プロンプト インジェクション](#prompt-injection) -> [Azure AI Content Safety](#content-safety) : Prompt Shields は対応する攻撃パターンを検出する
  > Why: Content Safety の Prompt Shields はユーザー プロンプトと文書の攻撃パターンを分類する。単独 API の呼び出し側は検出後の実行判断を実装し、対応する Foundry 制御は設定した境界で遮断できる。
  > Source: [Prompt Shields の攻撃検出の概念](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection)
- [プロンプト インジェクション](#prompt-injection) -> [ツール利用の承認](#tool-approvals) : 悪意ある指示がエージェントに影響した場合の結果を制限する
  > Why: 提案された操作そのものに結び付いた承認ゲートは、注入された指示がモデルの判断に影響しても、重要なツール呼び出しを止められる。
  > Source: [Agent ID の認可とガバナンス](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [有害コンテンツ](#harmful-content) -> [Azure AI Content Safety](#content-safety) : 対応する入力・出力の安全性チェックを適用する
  > Why: Content Safety は対応する入力と出力の経路に有害カテゴリの分類器を提供する。用途に合ったしきい値と正当な専門内容のテストにより、有害性の低減と使いやすさを両立させる。
  > Source: [Content Safety の分類器と対応機能](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
- [ツール利用の承認](#tool-approvals) -> [最小特権](#least-privilege) : 認可はエージェントが実際に変更できる範囲を制限する
  > Why: 最小特権は実行 ID ができる操作全体を絞り、承認はその範囲内の一つの操作を認可する。両者の組み合わせで誤判断による影響を限定する。
  > Source: [ゼロ トラストの最小特権原則](https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview)
- [エージェント ID](#agent-identity) -> [Microsoft Entra Workload ID](#workload-id) : 基礎となるアプリケーション ID パターンを確認する
  > Why: ワークロード ID はマシンのプリンシパルが認証してリソースへアクセスする仕組みを扱い、エージェント ID はその呼び出しに固有の所有責任とガバナンスの文脈を加える。
  > Source: [ワークロード ID の概念](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)
  > Source: [専用エージェント ID の概念](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [エージェントの評価](#agent-evaluations) -> [バージョンとリリースの管理](#version-control) : 重要な変更後に回帰テストを再実行する
  > Why: プロンプト、モデル、検索、ツール、ポリシーをバージョン管理することで、評価結果を比較でき、回帰時に戻すリリース構成を特定できる。
  > Source: [Foundry エージェントの評価](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
- [エージェントの評価](#agent-evaluations) -> [実行時のガードレール](#guardrails) : リリース前テストと実行時制御は補完的
  > Why: 評価は代表的な実経路でガードレールと認可が機能するかを検証し、実行時制御はその境界を実際の要求と操作に適用する。
  > Source: [エージェント評価の範囲](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
  > Source: [実行時のコンテンツ安全機能](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview)
- [バージョンとリリースの管理](#version-control) -> [安全なリリース](#devops) : プロンプト、モデル、ツール、コードに配信の規律を適用する
  > Why: 安全なリリースの手法は、段階的な公開、監視、ロールバックをプロンプト、モデル、ツール、構成にも広げる。これらは実行ファイルの展開がなくても動作を変えるためである。
  > Source: [安全な展開手法](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
- [AI アプリとエージェント](#ai-apps) -> [アプリケーションの回復性](#application-resiliency) : 依存先の障害と機能縮退を計画する
  > Why: エージェントの処理はモデル、検索、ID、ツールに依存する。タイムアウト、障害の分離、バックエンド結果の照合により、依存先の障害が誤操作や業務操作の重複につながることを防ぐ。
  > Source: [信頼性の設計原則と障害分析](https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles)
- [AI ガバナンス](#ai-governance) -> [エージェントの評価](#agent-evaluations) : 合意した品質・リスク基準に対する証拠を保持する
  > Why: 「回答は根拠に基づく」といった方針には測定可能な受け入れ基準が必要になる。評価は承認判断に使える反復可能な証拠を提供し、業務所有者は代表的なケースと受容できるリスクを選ぶ責任を持つ。
  > Source: [エージェント評価の基準と結果](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
- [AI ガバナンス](#ai-governance) -> [Microsoft Entra Agent ID](#agent-id) : エージェントのアクセスと説明責任を管理する
  > Why: ガバナンスは、エージェントの承認済み目的と所有者を、許可されたリソースへ結び付ける。Entra Agent ID は対応する統合経路で ID とアクセスを制御し、エージェントのライフサイクルに沿って権限を管理できるようにする。
  > Source: [Agent ID のガバナンスと ID 保護](https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id)
- [EU AI 法](#eu-ai-act) -> [AI ガバナンス](#ai-governance) : 法的助言で適用義務を評価する
  > Why: AI Act の役割・用途に応じた義務には、分類根拠の記録と責任者が必要になる。AI ガバナンスはその記録を維持し、必要な評価と監督を調整し、意図する用途や能力の変更時に再評価する。
  > Source: [Microsoft の責任ある AI の資料とガバナンスの背景](https://www.microsoft.com/ai/responsible-ai)
- [GDPR](#gdpr) -> [Microsoft Purview Compliance Manager](#compliance-manager) : 適用評価と証拠を整理するが認証ではない
  > Why: GDPR の説明責任には、プライバシー対策の担当者と実際の運用記録が必要になる。Compliance Manager は評価対象の制御をまとめ、改善対応を割り当て、証拠を保持することで、不足と追加対応を管理しやすくする。
  > Source: [Compliance Manager の評価と共同責任](https://learn.microsoft.com/en-us/purview/compliance-manager)
- [NIS2 と DORA](#nis2-dora) -> [事業継続](#business-continuity) : 適用される運用回復性の要件を確認する
  > Why: 個々のセキュリティ制御が設計どおりでも、ICT インシデントは重要サービスを停止させ得る。事業継続は依存関係、復旧計画、演習をサービスの再開へ結び付け、適用されるレジリエンス義務に関係する運用証拠を生み出す。
  > Source: [事業継続、可用性、復旧の概念](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)
- [監査と調査](#audit-investigation) -> [SIEM とハンティング](#siem-hunting) : コンプライアンス調査とセキュリティ監視は異なるフローを担う
  > Why: 選択した監査イベントにより、SIEM 分析者は利用者の活動と他のテレメトリを相関し、インシデントの時系列を作れる。セキュリティの調査目的に合う対応取り込み経路と保持を選び、法的な保全とコンテンツのレビューは適切なケースの流れで管理する。
  > Source: [Purview Audit の機能と記録](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)
  > Source: [Sentinel のセキュリティ分析とハンティング](https://learn.microsoft.com/en-us/azure/sentinel/overview)
- [クラウドのセキュリティ態勢（CSPM）](#cloud-posture) -> [Azure Policy](#azure-policy) : 対応するリソース ガードレールを評価・適用する
  > Why: CSPMの検出結果は構成のガードレールに役立つ。Azure Policyの監査は逸脱を特定し、拒否は該当する変更を阻止し、対応する変更・展開の効果は必要な構成を整える。選ぶ効果によって基準の適用方法が決まる。
  > Source: [Azure Policy の効果、評価、修復](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
- [クラウドのセキュリティ態勢（CSPM）](#cloud-posture) -> [データのセキュリティ態勢](#data-posture) : クラウド露出と機密データリスクのレビューを調整する
  > Why: データ態勢は、クラウド露出の分析に情報の価値と機密性を加える。例えば顧客記録にアクセスできる到達可能なサービスは、他の条件が似た影響の小さいリソースより優先される場合がある。対応する評価から得られる証拠を組み合わせて判断する。
  > Source: [Defender for Cloud の態勢管理](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
  > Source: [Data Security Posture Management](https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about)
- [ワークロード保護](#workload-protection) -> [Microsoft Defender for Cloud](#mdc) : 適切なリソース固有の保護プランを選ぶ
  > Why: Defender for Cloudはリソース別プランでワークロード保護を実装する。サーバーやコンテナーの動作にはストレージやデータベースの活動とは異なるテレメトリが必要となるため、プランの選択と展開によって保護の分類を実際のサービス環境に対応付ける。
  > Source: [Defender for Cloud の CSPM とワークロード保護プラン](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
- [Microsoft Defender for Servers](#defender-servers) -> [Microsoft Defender for Endpoint](#mde) : サーバープランはエンドポイント保護を統合できる
  > Why: Defender for Serversには、対応サーバーOS向けのDefender for Endpoint機能が含まれる。この統合はクラウドリソースの文脈をマシン単位の防止と調査へつなぎ、構成されたプロビジョニングとオンボーディングが必要なセンサーの範囲を整える。
  > Source: [Defender for Servers と Endpoint の統合](https://learn.microsoft.com/en-us/azure/defender-for-cloud/integration-defender-for-endpoint)
- [脆弱性管理](#vulnerability-management) -> [Microsoft Defender for Cloud](#mdc) : クラウド ワークロードの脆弱性と態勢のコンテキストを含める
  > Why: Defender for Cloudは、対応するワークロードの検出結果を構成や露出の文脈に関連付ける。これにより脆弱なクラウドサービスを、重大度だけでなく到達可能な攻撃経路と業務上の役割で優先付けできる。
  > Source: [Defender for Cloud のセキュリティ態勢とワークロード対応範囲](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
- [脆弱性管理](#vulnerability-management) -> [AI によるコードの問題発見](#ai-code-discovery) : 既知の資産脆弱性とソースコードの問題発見を区別する
  > Why: 展開資産の評価は既知のソフトウェアや構成の弱点を特定し、AI支援のソース分析はアプリコードの欠陥を調べる。両方の証拠を組み合わせることで、パッチ可能なコンポーネントの脆弱性以外も修復対象にできる。
  > Source: [AI コード セキュリティの範囲とフロー](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)
- [DevSecOps](#devsecops) -> [安全なリリース](#devops) : 通常の配信フローにセキュリティチェックを統合する
  > Why: 開発ワークフローはセキュリティの検出結果を本番修正へ届ける実行経路になる。テスト、ポリシーゲート、段階展開、ロールバックが、リスク削減とサービス健全性の確認を組み合わせ、安全な修復のリリースを支える。
  > Source: [安全な展開ゲートと段階的な公開](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
- [DevSecOps](#devsecops) -> [Microsoft Defender for Cloud](#mdc) : DevOps 態勢と開発の検出結果をコードからクラウドへのセキュリティ コンテキストに結び付ける
  > Why: Defender for Cloudは、対応するリポジトリ、パイプライン、コードからクラウドへの文脈を加える。展開済みの弱点を元の定義と開発責任者へ結び付けることで、GitHubの開発者向けスキャンと併せて、開発フロー内で持続的な修正を優先できる。
  > Source: [Defender for Cloud の DevOps セキュリティとコードからクラウドへのコンテキスト](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-devops-introduction)
- [シークレット スキャン](#secret-scanning) -> [Azure Key Vault](#key-vault) : 露出した資格情報をローテーションしシークレットの扱いを改善する
  > Why: 漏えい対応では、まず露出した資格情報を無効化し、次に依存アプリを更新してKey Vaultによる保存・取得へ改善する。古いアクセス経路を閉じるとともに、同じ取り扱いの失敗を繰り返す可能性を減らす。
  > Source: [Key Vault のシークレットとアプリケーションアクセス](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)
- [シークレット スキャン](#secret-scanning) -> [ワークロード ID](#workload-identities) : フェデレーションで長期の展開資格情報を減らす
  > Why: スキャンは保存された資格情報を検出し、対応するワークロードIDフェデレーションは一部の展開用シークレット自体を保存不要にする。狭い信頼条件とリソース権限により、ワークロードは長期の共有資格情報を維持せずアクセストークンを取得できる。
  > Source: [ワークロード ID の認証パターン](https://learn.microsoft.com/en-us/entra/workload-id/workload-identities-overview)
- [API 保護](#api-protection) -> [Azure API Management](#api-management) : ゲートウェイ ポリシーは API 脅威検出を補完する
  > Why: API Managementは、ゲートウェイを通る要求に資格情報の確認、クォータ、レート制限などのポリシーを適用する。これらがアクセスや悪用を制限し、ランタイム脅威検出が不審な動作を調べる。バックエンドの認可と迂回経路の保護も合わせて設計する。
  > Source: [API Management のゲートウェイとポリシーの概念](https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts)
- [AI の脅威検出](#ai-threat-detection) -> [Microsoft Defender for Cloud](#mdc) : 対応する AI 態勢と保護範囲を確認する
  > Why: Defender for Cloud は、対応する AI のセキュリティ所見をワークロード全体の態勢や脅威の文脈に結び付け、ID、リソース、依存先をまとめて調査する助けになる。
  > Source: [Defender for Cloud の対応保護機能](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction)
- [トークン クォータと公平性](#selective-throttling) -> [Azure API Management](#api-management) : 利用者ごとにトークン・要求ポリシーを適用する
  > Why: API Management のトークン制限ポリシーは、明示的なカウンター キーで、モデル バックエンドを共有する利用者に対応するレート枠と期間枠を割り当てる。
  > Source: [AI ゲートウェイのトークン制御と利用ポリシー](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
- [ルーティングとフォールバック](#ai-routing) -> [Azure API Management](#api-management) : 互換バックエンド間で対応 AI トラフィックをルーティングする
  > Why: API Management のバックエンド プールとサーキット ブレーカーは、対応する分散と障害ポリシーを集中管理する。互換性のある動作、資格情報、バックエンド容量があって初めて、そのルーティングが有効になる。
  > Source: [AI ゲートウェイのバックエンド ルーティングと回復性](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
- [ルーティングとフォールバック](#ai-routing) -> [マルチリージョン設計](#multi-regional-deployments) : 容量、動作、データ処理要件を含める
  > Why: リージョンの代替先には、第二の URL だけでなく、利用可能なモデル容量、許容されるデータ処理、同じ障害を乗り越えられる依存先が必要である。
  > Source: [マルチリージョン信頼性設計のトレードオフ](https://learn.microsoft.com/en-us/azure/well-architected/reliability/regions-availability-zones)
- [FinOps とトークンの経済性](#finops-tokenomics) -> [Azure API Management](#api-management) : 対応 AI トラフィックを計測・管理する
  > Why: API Management のトークン テレメトリは要求数だけでは分からない消費量を捉える。料金、請求、成果の指標と組み合わせることで、有意義な AI の単位経済性を把握できる。
  > Source: [AI ゲートウェイのトークン監視とガバナンス](https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities)
- [費用の可視化と配賦](#chargeback) -> [Application Insights](#application-insights) : 利用者タグ付きテレメトリをコスト配分の入力に使う
  > Why: Application Insights のアプリと利用者のディメンションで利用量を責任チームに結び付け、請求と共通費のルールで最終的な配賦を決める。
  > Source: [Azure Monitor のテレメトリと分析](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
  > Source: [コスト配分の概念とルール](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/allocate-costs)
- [AI の可観測性](#ai-observability) -> [エージェントの評価](#agent-evaluations) : 観測した失敗で代表的なテストケースを改善する
  > Why: プライバシーを確認した本番トレースは、実際の検索、ツール、利用経路の失敗を明らかにし、次のリリースの回帰テストに活用できる。
  > Source: [代表例による Foundry エージェントの評価](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/evaluate-agent)
- [Application Insights](#application-insights) -> [Azure Monitor](#azure-monitor) : Application Insights は Azure Monitor の一部
  > Why: Application Insights は Azure Monitor 内でアプリ性能の視点を提供し、要求と依存先の証拠を、より広い運用シグナルと併せて調査できるようにする。
  > Source: [Azure Monitor のアーキテクチャと Application Insights](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
- [Azure ランディング ゾーン](#azure-landing-zone) -> [ネットワーク保護](#network-protection) : ネットワークとセキュリティの基盤を確立する
  > Why: ランディング ゾーンはワークロード導入前に共通接続、通信境界、ネットワーク責任を定める。各チームはその基盤を使い、サービスに必要な許可経路、分離、検査を設計する。
  > Source: [ランディング ゾーンのセキュリティ設計領域](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/security)
- [Azure ランディング ゾーン](#azure-landing-zone) -> [Azure Policy](#azure-policy) : 基本のガバナンス制御を実装する
  > Why: 適切な範囲でポリシー イニシアチブが対応リソース要件を評価・適用すると、アーキテクチャ標準が再現可能になる。正当なワークロード展開を予期せず阻止しないよう、割り当てと除外を慎重に段階適用する。
  > Source: [Azure Policy の範囲、イニシアチブ、効果](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
- [Azure Well-Architected Framework](#well-architected) -> [復旧目標](#recovery-objectives) : 信頼性設計を業務上の重要度に合わせる
  > Why: 復旧時間と許容データ損失は、構成とコストを決める業務上の判断である。Well-Architected の信頼性ガイダンスを使い、提案された冗長化、バックアップ、復旧方法が目標を満たせるかを検討する。
  > Source: [ディザスター リカバリー計画と復旧目標](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)
- [バックアップと復元](#backups) -> [PaaS データのレプリケーション](#data-replication) : 履歴復旧とレプリケーションは異なる障害に対処する
  > Why: 複製は別コピーを最新に保てるが、不要な削除や破損も複製する。バックアップは履歴復元の復旧ポイントを残す。複製をバックアップと呼ばず、障害シナリオに応じて両方を選ぶ。
  > Source: [可用性、レプリケーション、ディザスター リカバリーの違い](https://learn.microsoft.com/en-us/azure/reliability/concept-business-continuity-high-availability-disaster-recovery)
- [不変の復旧ポイント](#immutable-backups) -> [Azure Backup](#azure-backup) : 対応するバックアップ保護制御を構成する
  > Why: Azure Backup の不変コンテナーは、保護期間中の破壊的操作を制限して復旧履歴を維持する。有効化はロック前なら取り消せるが、ロックは取り消せない。運用バックアップは対象外であり、サービスによるロックの強制と WORM ストレージの適用は対応範囲が異なる。
  > Source: [Azure Backup の不変コンテナーの動作](https://learn.microsoft.com/en-us/azure/backup/backup-azure-immutable-vault-concept)
- [ID の復旧](#identity-recovery) -> [ID とアクセス](#identity-access) : 緊急アクセスを維持し ID の依存先を復旧する
  > Why: 復旧ツールはインシデントに影響された同じ ID システムを必要とすることが多い。緊急アクセスと対応 ID オブジェクトの復元を計画し、通常認証が障害時に使える権限と依存先をテストする。
  > Source: [Entra Backup and Recovery の範囲](https://learn.microsoft.com/en-us/entra/backup/overview)
- [セキュリティ運用](#security-operations) -> [サイバー リカバリー](#cyber-recovery) : 封じ込めの証拠が復旧開始の判断を支える
  > Why: 攻撃が続いている間にサービスを復元すると、侵害を再発させるおそれがある。Defender XDR のインシデント証拠と対応する Microsoft Sentinel のテレメトリは、関連ワークロードのオンボードと記録の利用可能性を前提に、影響範囲、封じ込め、復旧準備の判断材料となる。復旧開始を決めるのは権限を持つインシデント対応者とサービス責任者であり、製品が業務上の承認を与えるわけではない。復元の成功だけでは、攻撃者の排除や再接続の安全性は証明できない。
  > Source: [ランサムウェアの調査、封じ込め、復旧](https://learn.microsoft.com/en-us/defender-xdr/playbook-responding-ransomware-m365-defender)
- [ID の復旧](#identity-recovery) -> [サイバー リカバリー](#cyber-recovery) : 再接続より先に信頼できる管理アクセスを確立する
  > Why: 管理者を信頼できない状態でデータを復元すると、攻撃者に制御を戻す可能性がある。復旧には、安全な管理者 ID と資格情報、および依存サービスに必要な ID 構成が求められる。Entra Backup and Recovery が復元するのは対応するディレクトリ オブジェクトとプロパティであり、テナントや環境全体ではない。アクセス、前提条件、対応範囲の制限を事前に把握する必要がある。ディレクトリ オブジェクトの復元だけでは、信頼できるアクセスや安全な再接続は確立されない。
  > Source: [Entra Backup and Recovery の対応範囲と前提条件](https://learn.microsoft.com/en-us/entra/backup/overview)
  > Source: [ランサムウェア復旧時の信頼できるアクセス](https://learn.microsoft.com/en-us/defender-xdr/playbook-responding-ransomware-m365-defender)
- [バックアップと復元](#backups) -> [サイバー リカバリー](#cyber-recovery) : 復旧ポイントには隔離と整合性の検証が必要である
  > Why: 観測した暗号化より前の復旧ポイントにも、それ以前の侵害が含まれる可能性がある。Azure Backup は対応する Azure とオンプレミスのワークロードを、Microsoft 365 Backup は対応する Microsoft 365 データを対象とし、復元先と前提条件はワークロードごとに異なる。復旧ポイントの選定、適切に隔離された復旧環境、データとサービスの整合性検証は、バックアップ ジョブの成功とは別の要件である。どちらの製品も、攻撃者の排除を証明したり、あらゆるワークロード向けのクリーンルーム環境を提供したりするものではない。
  > Source: [Azure Backup の対応ワークロード](https://learn.microsoft.com/en-us/azure/backup/backup-overview)
  > Source: [Microsoft 365 Backup の対応ワークロードと復元先](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview)
  > Source: [ランサムウェア復旧の検証](https://learn.microsoft.com/en-us/defender-xdr/playbook-responding-ransomware-m365-defender)
- [サイバー リカバリー](#cyber-recovery) -> [復旧訓練](#recovery-exercises) : サービスの RTO に照らして承認付きの再接続を訓練する
  > Why: 再接続の判断を訓練していないと、技術的に成功した復元を無駄にするおそれがある。サイバー リカバリー訓練では、責任者を明確にし、信頼できる管理アクセス、復旧ポイントの選定、復元、検証、再接続、セキュリティと業務の承認を通して実施する。合意したサービス停止の開始から、承認された利用可能なサービスへの復帰までを計測し、その間の調査、封じ込め、判断の遅延も含めてサービスの RTO と比較する。バックアップやフェールオーバーのテスト完了だけでは、安全かつ時間内のサービス復旧は証明できない。
  > Source: [復旧訓練と測定可能なサービス成果](https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy)
  > Source: [ランサムウェア復旧の責任](https://learn.microsoft.com/en-us/defender-xdr/playbook-responding-ransomware-m365-defender)
- [ディザスター リカバリー](#disaster-recovery) -> [復旧目標](#recovery-objectives) : 合意した RTO と RPO に応じ復旧パターンを選ぶ
  > Why: 復旧目標は、中断前に災害復旧経路へどこまで準備するかを決める。RTO は検知、判断、復元、利用可能なサービスの検証を含み、RPO は復旧可能なデータ状態を制約する。依存先を含む全順序を訓練すると、目標との差を埋める投資や運用変更を特定できる。
  > Source: [業務目標を中心とするディザスター リカバリー設計](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)
- [復旧訓練](#recovery-exercises) -> [Azure Backup](#azure-backup) : バックアップ ジョブ成功だけに頼らず復元をテストする
  > Why: Azure Backup の復元訓練は、保持した復旧ポイントを利用可能な復旧の証拠に変える。権限のある対応者が対応データを復元し、整合性とアプリのアクセスを確認し、依存先の復旧をサービス目標と比較する。結果から権限、手順、保護設計に必要な変更を特定する。
  > Source: [Azure Backup の復旧機能](https://learn.microsoft.com/en-us/azure/backup/backup-overview)
  > Source: [信頼性のテスト戦略](https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy)
- [復旧訓練](#recovery-exercises) -> [Azure Site Recovery](#site-recovery) : 対応するフェールオーバーとフェールバックを検証する
  > Why: Site Recovery のテストフェールオーバーでは、対応する復旧計画とともに、アプリの起動、ネットワークと ID の依存関係、通常運用への復帰を訓練する。テスト環境を本番から分離して稼働中のサービスを守りながら、実際のアプリ動作と復旧時間を検証する。
  > Source: [Site Recovery のレプリケーションと復旧計画](https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-overview)
- [マルチリージョン設計](#multi-regional-deployments) -> [Azure Front Door](#front-door) : 適切な場合に正常な配信元へ HTTP トラフィックを送る
  > Why: 停止時、ユーザーには正常なリージョンのアプリへの到達経路が必要。Front Door は配信元正常性で対応 HTTP トラフィックをルーティングできるが、アプリと状態を持つ依存先自体が対象リージョンで提供可能である必要がある。
  > Source: [Front Door のグローバル ルーティングと配信元正常性](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-overview)
- [ネットワーク保護](#network-protection) -> [アプリケーションの回復性](#application-resiliency) : ネットワーク制御は機密性だけでなく可用性も保護できる
  > Why: 通信のフィルタリングは悪用時のサービス容量を守るが、ルーティング、DNS、セキュリティポリシーの障害は正当な要求も遮断し得る。セキュリティ経路を検証済みのサービス依存先として扱うことで、保護とアプリの可用性を結び付ける。
  > Source: [Azure のネットワーク セキュリティ アーキテクチャ](https://learn.microsoft.com/en-us/azure/security/fundamentals/network-overview)
  > Source: [信頼性の設計原則](https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles)
- [Azure Front Door](#front-door) -> [Azure Web Application Firewall](#waf) : Front Door は Web トラフィック保護に WAF を利用できる
  > Why: グローバルなアプリ入口は対応 Web トラフィックの検査にも有用。Front Door WAF ポリシーはその経路を通る要求を保護する。配信元アクセスとアプリ認可には個別の制御が必要。
  > Source: [Front Door の Web Application Firewall](https://learn.microsoft.com/en-us/azure/web-application-firewall/afds/afds-overview)
- [Azure DDoS Protection](#ddos) -> [事業継続](#business-continuity) : 対応するネットワーク層のサービス拒否リスクを減らす
  > Why: 大量通信はアプリの構成要素が正常でも業務サービスを中断させ得る。DDoS緩和は対象リソースの到達性を守り、事業継続計画はインシデント時の判断と、アプリ層・容量・復旧に関する補完策を調整する。
  > Source: [Azure DDoS Protection の機能と対象リソース](https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-overview)
- [攻撃の相関分析](#correlate-attacks) -> [Microsoft Sentinel](#sentinel) : Defender インシデントと広範なセキュリティ テレメトリを組み合わせる
  > Why: 攻撃はメール、ID、エンドポイント、クラウドリソース、非 Microsoft システムを横断し得る。対応 XDR 統合は Defender インシデントを広範な SIEM フローに取り込む。コネクタ、重複、権限、責任を明示的に計画する。
  > Source: [Defender XDR と Sentinel の統合](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration)
- [Microsoft Defender XDR](#defender-xdr) -> [Microsoft Defender for Endpoint](#mde) : オンボード済みエンドポイントのシグナルを相関させる
  > Why: Defender for Endpoint は、ホスト上で攻撃がどう実行されたかを説明する、対応するデバイスの観測結果を提供する。XDR はそれを ID、メール、アプリの証拠に関連付け、より広い事故の評価を支援する。利用できる文脈は端末のオンボードとセンサー範囲に左右される。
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
  > Why: MDASHはコードの検出結果をMicrosoft Security Exposure Managementへ公開し、組織的に追跡・トリアージできる。ソースレベルの証拠を責任ある修復へつなぐ一方、プレビューの適格性、承認、対応スキャン範囲はMDASH固有の条件となる。
  > Source: [AI コード セキュリティの提供状況と露出フロー](https://learn.microsoft.com/en-us/security-exposure-management/ai-code-security-overview)
- [レッド：露出の発見](#red-team) -> [Microsoft Perception](#perception) : 対応する露出発見エージェントのフローを調整する
  > Why: Perception は設定したエージェントと Microsoft 提供のプレイブックで、対応する発見作業を調整する。明示的な認可範囲が調査対象資産を定め、確認済みの証拠を露出管理の責任者へ渡して優先付けする。利用できる範囲は、基盤の提供状況とは別に、個々の発見エージェントの提供状況と権限で決まる。
  > Source: [エージェント型セキュリティの運用モデルと責任](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
- [ブルー：検出と調査](#blue-team) -> [Microsoft Perception](#perception) : 対応する調査・検出エージェントを調整する
  > Why: Perception の対応する調査ワークフローは、事故の証拠を収集・関連付けし、アナリストが文脈を組み立てる時間を減らせる。確認者は観測、欠けた記録、別の説明を調べ、結論を受け入れるかエスカレーションする。エージェントが分析に加わっても、事故の責任者は明確に維持する。
  > Source: [エージェント型セキュリティの監督と運用モデル](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
- [グリーン：優先付けと修復](#green-team) -> [Microsoft Perception](#perception) : 人の責任と検証で態勢改善を優先付けする
  > Why: Perception は対応する修復の後続作業を調整できるが、改善は受け手の責任者が範囲と検証基準を引き受けて初めて実行可能になる。完了には検証済みの修正、または指名されたリスク責任者の正式受容を記録する。後者は技術的な低減を示すのではなく、残存リスクを記録する。
  > Source: [エージェント型セキュリティの修復責任](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
- [エージェント型セキュリティ](#agentic-security) -> [ツール利用の承認](#tool-approvals) : 重大なエージェント操作を監督する
  > Why: セキュリティ エージェントはデバイス隔離、アクセス変更、制御変更の強力なツールを持つ場合がある。証拠収集と重大操作の実行を分離し、適切な認可と人の確認点を求める。
  > Source: [エージェント型セキュリティ運用モデルでの人の監督](https://learn.microsoft.com/en-us/security/agentic-security/operations/plan-operating-model)
- [エージェント型セキュリティ](#agentic-security) -> [露出の優先付け](#exposure-prioritization) : 発見を責任ある修復に結び付ける
  > Why: 露出の優先順位付けは、業務の重要性、攻撃の文脈、修復の実現性を組み合わせ、エージェントの指摘を管理可能な改善作業へ変える。受け手が作業を引き受け、変更結果を検証する。リスク受容は別に追跡し、分析の高速化と実証されたリスク低減を混同しない。
  > Source: [Exposure Management のコンテキストと優先付け](https://learn.microsoft.com/en-us/security-exposure-management/microsoft-security-exposure-management)
- [セキュリティ運用](#security-operations) -> [インシデント ランブック](#incident-runbooks) : サイバー インシデント対応とサービス復旧を連携させる
  > Why: 攻撃の封じ込めと業務サービスの復旧は、隔離が復旧トラフィックを妨げるなど衝突し得る。インシデント前に、セキュリティとサービス運用で指揮、証拠保全、復旧承認、連絡に合意する。
  > Source: [インシデント対応の責任と手順](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/incident-response)
