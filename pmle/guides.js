/* PMLE 기초 정리 데이터: 주제별 개념 정리. related는 관련 문제 id.
   html 안에서 <button class="qref" data-id="N">QN</button>을 쓰면 해당 문제로 이동 */
var GUIDES = [
{
  id: "exam",
  title: "시험 가이드 · 출제 범위",
  updated: "2026-11-14",
  related: [],
  html: `
<section>
  <h2>0. 이 가이드를 쓰는 법</h2>
  <p>Google이 공개한 <b>Professional Machine Learning Engineer 認定試験ガイド</b>(일본어판, 5쪽)를 바탕으로 정리했습니다. 원문: <code>services.google.com/fh/files/misc/professional_machine_learning_engineer_exam_guide_japanese.pdf</code></p>
  <ul>
    <li><b>출제 비중</b>을 보고 어디에 시간을 쓸지 정합니다. 문제의 출제 빈도(<code>freq</code>)와 섹션(<code>section</code>) 판단도 이 범위를 기준으로 합니다.</li>
    <li>문제마다 소절 번호(예: 3.2)를 달아 두면 “통계” 탭에서 <mark>섹션별 정답률</mark>을 볼 수 있습니다.</li>
    <li>시험 가이드에 <b>이름이 직접 나온 서비스</b>는 출제 범위 안이라는 뜻입니다.</li>
    <li>사례 연구(事例紹介)는 없습니다.</li>
    <li>가이드 머리말: “<b>この試験はコーディングのスキルを直接評価するものではありません</b>”. Python·SQL 기초로 코드 조각을 읽을 수 있으면 됩니다.</li>
  </ul>
</section>

<section>
  <h2>1. 출제 비중</h2>
  <p>비중은 “<b>試験内容の約 〜%</b>(약)”입니다. 반올림 때문에 합하면 101%입니다.</p>
  <div class="tbl"><table><thead><tr><th>섹션</th><th>일본어 이름</th><th>비중</th></tr></thead><tbody>
    <tr><td class="strong">1. 로우코드 AI 솔루션 구축</td><td>ローコード AI ソリューションの構築</td><td>약 13%</td></tr><tr><td class="strong">2. 팀 내·팀 간 협업으로 데이터·모델 관리</td><td>チーム内およびチーム間の連携によるデータとモデルの管理</td><td>약 16%</td></tr><tr><td class="strong">3. 프로토타입을 ML 모델로 확장</td><td>プロトタイプの ML モデルへのスケーリング</td><td>약 21%</td></tr><tr><td class="strong">4. 모델 서빙·확장</td><td>モデルのサービングとスケーリング</td><td>약 20%</td></tr><tr><td class="strong">5. ML 파이프라인 자동화·오케스트레이션</td><td>ML パイプラインの自動化とオーケストレーション</td><td>약 18%</td></tr><tr><td class="strong">6. AI 솔루션 모니터링</td><td>AI ソリューションのモニタリング</td><td>약 13%</td></tr>
  </tbody></table></div>
  <p><b>특징</b>: 섹션 3(학습·확장, 약 21%)과 섹션 4(서빙, 약 20%)가 가장 큽니다. 둘을 합치면 40%가 넘으므로 <mark>Agent Platform의 커스텀 트레이닝·하드웨어 선택·엔드포인트 배포·확장</mark>이 중심입니다. 섹션마다 <b>생성 AI(Gemini 튜닝, Model Garden, LLM-as-a-Judge, Model Armor)</b> 항목이 섞여 있습니다.</p>
</section>

<section>
  <h2>2. 섹션별 출제 항목 (원문 표기)</h2>
  <h3>섹션 1: ローコード AI ソリューションの構築 (약 13%)</h3>
  <div class="tbl"><table><thead><tr><th>소절</th><th>원문</th><th>고려 사항</th></tr></thead><tbody>
    <tr><td class="strong">1.1</td><td>Gemini Enterprise Agent Platform で BigQuery ML または AutoML を使用した ML モデルの開発<br><small>BigQuery ML·AutoML로 ML 모델 개발</small></td><td>BigQuery ML または Agent Platform AutoML における、ビジネス課題に応じた各種モデル（分類、回帰、予測、クラスタリングなど）の構築 / BigQuery ML を使用した特徴量エンジニアリングまたは特徴量選択の実行 / BigQuery ML を使用した予測の生成 / Agent Platform AutoML を使用したモデルのトレーニング / BigQuery を使用した Gemini モデルのファインチューニング</td></tr>
    <tr><td class="strong">1.2</td><td>Google Cloud AI API または基盤モデルを使用した AI ソリューションの構築<br><small>Google Cloud AI API·기반 모델로 AI 솔루션 구축</small></td><td>Gemini Enterprise Agent Platform の Model Garden から、特定のタスクに応じたモデルの評価と選択 / 業界固有の API（Document AI API、Vision API、Translate API など）を使用したアプリケーションの構築 / 特定のユースケース向けのソリューションの構築とモデルのチューニング（Gemini、Imagen、Veo、Model Garden のサービスとしてのモデルなど） / 費用、レイテンシ、可用性を考慮した Gemini ベースのアプリケーションの最適化</td></tr>
  </tbody></table></div>

  <h3>섹션 2: チーム内およびチーム間の連携によるデータとモデルの管理 (약 16%)</h3>
  <div class="tbl"><table><thead><tr><th>소절</th><th>원문</th><th>고려 사항</th></tr></thead><tbody>
    <tr><td class="strong">2.1</td><td>ML 用データの探索と前処理<br><small>ML용 데이터 탐색·전처리</small></td><td>効率的なテスト、トレーニング、サービングのための、さまざまなデータタイプ（表形式、テキスト、画像など）の整理と探索 / 規模と複雑さに応じた、適切なデータ前処理ツールの選択（BigQuery [SQL]、Dataflow、Apache Spark、インメモリ Python フレームワークなど） / Gemini Enterprise Agent Platform Feature Store での特徴量の作成と統合 / データ プライバシーの確保と機密情報（個人を特定できる情報 [PII] など）の取り扱い</td></tr>
    <tr><td class="strong">2.2</td><td>ノートブック（Gemini Enterprise Agent Platform Workbench、Colab Enterprise など）を使用したモデルのプロトタイピング<br><small>노트북으로 모델 프로토타이핑</small></td><td>ノートブック環境の構築と実行時におけるコラボレーションとセキュリティのベスト プラクティスの適用 / Agent Platform Workbench または Colab Enterprise ノートブックでの一般的なフレームワーク（PyTorch、sklearn、JAX など）を使用したモデル開発 / ノートブック環境における、Model Garden のさまざまな基盤モデルとオープンソースモデルを使用したプロトタイプモデルの作成</td></tr>
    <tr><td class="strong">2.3</td><td>ML テストのトラッキングと実行<br><small>ML 실험 추적·실행</small></td><td>開発とテストに適した Google Cloud 環境（Gemini Enterprise Agent Platform の Experiments、Gemini Enterprise Agent Platform Pipelines、Kubeflow Pipelines など）をフレームワークに応じて選択 / 予測 AI ソリューションと生成 AI ソリューションの評価（モデル評価指標、LLM-as-a-Judge など） / モデルのアーティファクト、バージョン、リネージの追跡と比較（Agent Platform の Experiments、Gemini Enterprise Agent Platform ML Metadata など）</td></tr>
  </tbody></table></div>

  <h3>섹션 3: プロトタイプの ML モデルへのスケーリング (약 21%)</h3>
  <div class="tbl"><table><thead><tr><th>소절</th><th>원문</th><th>고려 사항</th></tr></thead><tbody>
    <tr><td class="strong">3.1</td><td>費用、複雑さ、レイテンシ、スケーラビリティを考慮し、タスクに応じたモデルの構築<br><small>비용·복잡도·지연·확장성을 고려한 모델 구축</small></td><td>モデルタイプの選択（ARIMA、DNN、LLM など） / プロダクトの選択（Agent Platform AutoML、BigQuery ML、Agent Platform Pipelines など） / デプロイ戦略の選択 / 解釈可能性要件のあるモデル手法</td></tr>
    <tr><td class="strong">3.2</td><td>モデルのトレーニング<br><small>모델 학습</small></td><td>Google Cloud（Cloud Storage、BigQuery など）上のトレーニング データ（表形式、テキスト、音声、画像、動画など）の整理 / さまざまなソースからの構造化データと非構造化データのトレーニング パイプラインへの取り込み / さまざまなソフトウェア開発キット（SDK）を使用したモデルのトレーニング（Agent Platform カスタム トレーニング、GKE 上の Kubeflow、Agent Platform AutoML、表形式ワークフローなど）と、Google Cloud でのトレーニングの整理 / ML モデルのトレーニング失敗のトラブルシューティング / ハイパーパラメータ チューニング / Agent Platform や Model Garden の基盤モデルのファインチューニングと、チューニングを検討すべきタイミング</td></tr>
    <tr><td class="strong">3.3</td><td>トレーニングに適したハードウェアの選択<br><small>학습용 하드웨어 선택</small></td><td>コンピューティング オプションとアクセラレータ オプションの評価（CPU、GPU、TPU など） / データ並列処理戦略とモデル並列処理戦略を用いた、GPU と TPU の分散トレーニングにおけるオプションの把握</td></tr>
  </tbody></table></div>

  <h3>섹션 4: モデルのサービングとスケーリング (약 20%)</h3>
  <div class="tbl"><table><thead><tr><th>소절</th><th>원문</th><th>고려 사항</th></tr></thead><tbody>
    <tr><td class="strong">4.1</td><td>モデルのサービング<br><small>모델 서빙</small></td><td>適切なサービス（Agent Platform、Model Garden、Cloud Run、GKE など）を使用した、バッチ推論とオンライン推論用のモデルのデプロイ / ビルド済みコンテナとカスタム コンテナを使用した、さまざまなフレームワーク（PyTorch、XGBoost など）のモデルのパッケージ化とサービング / Gemini Enterprise Agent Platform Model Registry でのモデルの整理とバージョン管理 / モデル バージョンを比較するためのモデル ロールアウト戦略（A/B テストやカナリア デプロイなど）の実装 / 推論の前処理と後処理のためのソリューションの開発</td></tr>
    <tr><td class="strong">4.2</td><td>オンライン モデル サービングのスケーリング<br><small>온라인 서빙 확장</small></td><td>Agent Platform Feature Store を使用した特徴の管理とサービング / パブリック エンドポイントとプライベート エンドポイントへのモデルのデプロイ / 適切なハードウェア（CPU、GPU、TPU、エッジなど）の選択 / スループットに基づいたサービング バックエンドのスケーリング（Gemini Enterprise Agent Platform Inference、コンテナ化されたサービングなど） / 本番環境でのトレーニングとサービングのための ML モデルのチューニング</td></tr>
  </tbody></table></div>

  <h3>섹션 5: ML パイプラインの自動化とオーケストレーション (약 18%)</h3>
  <div class="tbl"><table><thead><tr><th>소절</th><th>원문</th><th>고려 사항</th></tr></thead><tbody>
    <tr><td class="strong">5.1</td><td>エンドツーエンドの ML パイプラインの開発<br><small>엔드투엔드 ML 파이프라인 개발</small></td><td>データとモデルの検証 / マネージド サービスまたは非マネージド サービスを使用し、テンプレートまたはカスタム ソリューションから行うパイプラインの構築とオーケストレーション（Agent Platform Pipelines、Managed Service for Apache Airflow、Ray on Gemini Enterprise Agent Platform など） / トレーニングとサービングの間で一貫したデータ前処理の保証</td></tr>
    <tr><td class="strong">5.2</td><td>モデル再トレーニングの自動化<br><small>모델 재학습 자동화</small></td><td>適切な再トレーニング ポリシーの決定 / 継続的インテグレーション、継続的デリバリー、継続的トレーニング（CI / CD / CT）パイプライン（Cloud Build など）を使用したモデルのデプロイ</td></tr>
  </tbody></table></div>

  <h3>섹션 6: AI ソリューションのモニタリング (약 13%)</h3>
  <div class="tbl"><table><thead><tr><th>소절</th><th>원문</th><th>고려 사항</th></tr></thead><tbody>
    <tr><td class="strong">6.1</td><td>AI ソリューションに対するリスクの特定<br><small>AI 솔루션 위험 식별</small></td><td>適切なセキュリティ ツール（正規表現、安全フィルタ、Model Armor など）を使用し、データやモデルの意図しない悪用や漏洩（データの引き出し、悪意のあるプロンプト、LLM とのセンシティブ データの共有など）を防ぐ、安全な AI システムの構築 / 責任ある AI への取り組みへの準拠（バイアスのモニタリングなど） / Agent Platform におけるモデルの説明可能性（Agent Platform Inference など）</td></tr>
    <tr><td class="strong">6.2</td><td>AI ソリューションのモニタリング、テスト、トラブルシューティング<br><small>AI 솔루션 모니터링·테스트·문제 해결</small></td><td>Gemini Enterprise Agent Platform における Model Monitoring の設定と活用による、本番環境モデルの継続評価指標の確立 / 一般的な問題（トレーニング サービング スキュー、データドリフト、コンセプト ドリフト、特徴アトリビューションのドリフトなど）のモニタリング / 生成 AI ソリューションのモニタリング、テスト、評価</td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>3. 서비스 이름 (새 이름으로 출제)</h2>
  <p>PMLE 일본어 시험 가이드는 <b>이미 새 이름</b>을 씁니다. 모의고사·옛 문서에 옛 이름이 나오면 새 이름으로 바꿔 읽습니다(자세한 표는 일본어 용어집).</p>
  <div class="tbl"><table><thead><tr><th>시험 가이드 표기(새 이름)</th><th>옛 이름</th></tr></thead><tbody>
    <tr><td class="strong">Gemini Enterprise Agent Platform (Agent Platform)</td><td>Vertex AI</td></tr>
    <tr><td class="strong">Agent Platform AutoML / Workbench / Pipelines / Experiments / ML Metadata / Feature Store / Model Registry / Model Monitoring</td><td>Vertex AI AutoML / Workbench / Pipelines / Experiments / ML Metadata / Feature Store / Model Registry / Model Monitoring</td></tr>
    <tr><td class="strong">Managed Service for Apache Airflow</td><td>Cloud Composer</td></tr>
    <tr><td class="strong">Ray on Gemini Enterprise Agent Platform</td><td>Ray on Vertex AI</td></tr>
    <tr><td class="strong">Gemini Enterprise Agent Platform Inference</td><td>Vertex AI 예측(Prediction)으로 보임(확인 필요)</td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>4. 이전 시험에서 이미 다룬 범위</h2>
  <p>PDE·PCD 노트에 같은 서비스 문제가 있습니다(다른 시험 노트라 링크는 걸 수 없음). 홈에서 해당 시험 노트를 열어 검색하세요.</p>
  <div class="tbl"><table><thead><tr><th>PMLE 소절</th><th>겹치는 내용</th><th>참고할 노트</th></tr></thead><tbody>
    <tr><td class="strong">1.1, 3.1</td><td>BigQuery ML 모델 종류·CREATE MODEL·TRANSFORM, AI.GENERATE_TEXT</td><td>PDE (섹션 4)</td></tr>
    <tr><td class="strong">1.2</td><td>Model Garden, Gemini 앱 비용·지연, RAG Engine·Vector Search</td><td>PDE, PCA</td></tr>
    <tr><td class="strong">2.1, 4.2</td><td>Dataflow·Spark·BigQuery 전처리 선택, Feature Store, Sensitive Data Protection(PII)</td><td>PDE (섹션 2·4)</td></tr>
    <tr><td class="strong">4.1, 5.2</td><td>Cloud Run·GKE 배포, 트래픽 분할·카나리, Cloud Build CI/CD</td><td>PCD (섹션 1·2·3)</td></tr>
    <tr><td class="strong">5.1</td><td>Managed Service for Apache Airflow(옛 Composer) DAG 오케스트레이션</td><td>PDE (섹션 5)</td></tr>
    <tr><td class="strong">6.1</td><td>Model Armor, 책임 있는 AI</td><td>PCA</td></tr>
  </tbody></table></div>
</section>
`
},
{
  id: "s1",
  title: "1. 로우코드 AI 솔루션 구축 (13%)",
  updated: "2026-12-10",
  related: [1, 2, 3, 4, 5, 6, 7, 201, 202, 203, 204, 205, 206, 207, 301, 302, 303, 304, 305, 306, 307, 401, 402, 403, 404, 405, 406, 407],
  html: `
<section>
  <h2>0. 이 섹션</h2>
  <p><b>ローコード AI ソリューションの構築</b>(시험 내용의 약 13%). 문제를 반영할 때마다 아래 표의 “핵심 개념·판단 기준”을 채우고 노트 문제를 링크합니다.</p>
  <div class="tbl"><table><thead><tr><th>세트</th><th>문제 수</th><th>오답</th><th>찍음</th></tr></thead><tbody>
    <tr><td>1세트</td><td>7</td><td>2</td><td>2</td></tr>
    <tr><td>2세트</td><td>7</td><td>1</td><td>1</td></tr>
    <tr><td>3세트</td><td>7</td><td>1</td><td>1</td></tr>
    <tr><td>4세트</td><td>7</td><td>1</td><td>2</td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>1.1 Gemini Enterprise Agent Platform で BigQuery ML または AutoML を使用した ML モデルの開発 (BigQuery ML·AutoML로 ML 모델 개발)</h2>
  <div class="tbl"><table><thead><tr><th>출제 항목</th><th>핵심 개념·판단 기준</th><th>노트 문제</th></tr></thead><tbody>
    <tr><td>BigQuery ML 또는 Agent Platform AutoML에서 과제별 모델(분류·회귀·예측·클러스터링) 구축<br><small>BigQuery ML または Agent Platform AutoML における、ビジネス課題に応じた各種モデル（分類、回帰、予測、クラスタリングなど）の構築</small></td><td>시계열 예측(SQL만, 계절성·공휴일) → <mark>ARIMA_PLUS</mark>(외부 변수까지면 ARIMA_PLUS_XREG). 날짜를 숫자로 넣는 LINEAR_REG는 주기성을 못 잡음. 매장별처럼 여러 시계열은 <code>TIME_SERIES_ID_COL</code>. 라벨 없음 + <b>정해진 클래스</b>(긍정/부정/중립) → 원격 모델 + <mark>AI.GENERATE_TEXT</mark>(Gemini 프롬프트 분류). KMEANS는 클러스터의 의미를 보장하지 않음, 지도 학습(LOGISTIC_REG)은 라벨 필요. 분류 모델 평가: 임곗값별 재현율·위양성률 = <mark><code>ML.ROC_CURVE</code></mark>, 한 임곗값의 종합 지표 = <code>ML.EVALUATE</code>, 수렴 = <code>ML.TRAINING_INFO</code>, 특징 통계 = <code>ML.FEATURE_INFO</code>. 놓침 감소 = 임곗값 낮춤. 라벨 없음 + 그룹 수도 모름(데이터에서 그룹 <b>발견</b>) → <mark>KMEANS</mark>, k를 바꿔 <code>ML.EVALUATE</code>(Davies-Bouldin 지수, 낮을수록 좋음)로 비교, 해석은 <code>ML.CENTROIDS</code>(정해진 클래스면 KMEANS 오답, Q7). 라벨 있는 이진 분류(해지) + 표 형식 + <b>비선형 상호작용·정확도 중시</b> → <mark>BOOSTED_TREE_CLASSIFIER</mark>(경사 부스팅 결정 트리, 카테고리 자동 처리). 단순·해석 중시면 LOGISTIC_REG. LINEAR_REG = 회귀, KMEANS = 비지도, ARIMA_PLUS = 시계열이라 분류에 오답. <b>비지도 대응표</b>: 비슷한 고객 그룹 → <mark>KMEANS</mark>, 많은 수치 특징 → 소수 합성 변수(차원 축소) → <mark>PCA</mark>, 사용자 × 상품 추천 → <mark>MATRIX_FACTORIZATION</mark>, 계절성·휴일 효과 → ARIMA_PLUS. 연속값 예측·라벨로 분류는 지도 학습</td><td><button class="qref" data-id="1">Q1</button> <button class="qref" data-id="7">Q7</button> ✕ <button class="qref" data-id="201">2세트 Q1</button> △ <button class="qref" data-id="205">2세트 Q5</button> <button class="qref" data-id="401">4세트 Q1</button> △ <button class="qref" data-id="407">4세트 Q7</button></td></tr>
    <tr><td>BigQuery ML로 특징량 엔지니어링·특징량 선택<br><small>BigQuery ML を使用した特徴量エンジニアリングまたは特徴量選択の実行</small></td><td>추론 때도 같은 전처리 → <mark>CREATE MODEL의 TRANSFORM 절</mark>(모델에 저장, ML.PREDICT가 자동 적용). 표준화·원-핫은 자동이라 비닝(ML.QUANTILE_BUCKETIZE)·교차(ML.FEATURE_CROSS)만 명시. SELECT 절·뷰는 추론 쪽 재현 책임이 남음</td><td><button class="qref" data-id="2">Q2</button></td></tr>
    <tr><td>BigQuery ML로 예측 생성<br><small>BigQuery ML を使用した予測の生成</small></td><td>시계열 모델 → <code>ML.FORECAST</code>(HORIZON·신뢰 구간), 그 외 모델 → <code>ML.PREDICT</code>. 성분 분해는 <code>ML.EXPLAIN_FORECAST</code>. <b>개별 예측의 근거</b>(신청자 한 명) → <mark><code>ML.EXPLAIN_PREDICT</code></mark>(예측 + 행 단위 특징 기여도), 모델 전체 중요도 → <code>ML.GLOBAL_EXPLAIN</code>. <code>ML.FEATURE_INFO</code>는 입력 통계라 근거 아님(✕). BigQuery만으로 의미 검색 → <mark><code>AI.GENERATE_EMBEDDING</code>(옛 ML.GENERATE_EMBEDDING) + <code>VECTOR_SEARCH</code></mark>(대량이면 벡터 인덱스 = 근사 최근접 이웃, 없으면 전수 탐색). LIKE·KMEANS·ML.EVALUATE는 의미 검색 아님. 이미 있는 Agent Platform 엔드포인트를 SQL만으로(Python 없이) → <mark>리모트 모델(<code>CREATE MODEL ... REMOTE WITH CONNECTION ... OPTIONS(endpoint=...)</code>) + <code>ML.PREDICT</code></mark>(연결 서비스 계정에 호출 권한). BigQuery ML로 재구현(이중 관리)·내보내기 + Python·전량 사전 계산은 오답. 모델 파일(TensorFlow·ONNX)을 BigQuery 안에서 돌리면 모델 가져오기. 반대로 BigQuery ML 모델을 <b>저지연 온라인 추론(100ms)</b>에 → <mark><code>EXPORT MODEL</code>(Cloud Storage) → Agent Platform 엔드포인트 배포</mark>(또는 <code>model_registry='VERTEX_AI'</code>로 등록 후 배포. AutoML 계열·ARIMA_PLUS·리모트 모델은 대상 외). 매번 ML.PREDICT 쿼리는 초 단위, 사전 계산 테이블·<b>구체화된 뷰</b>는 결과 캐시라 임의 입력 불가</td><td><button class="qref" data-id="1">Q1</button> <button class="qref" data-id="202">2세트 Q2</button> <button class="qref" data-id="301">3세트 Q1</button> <button class="qref" data-id="304">3세트 Q4</button> ✕ <button class="qref" data-id="404">4세트 Q4</button> ✕</td></tr>
    <tr><td>Agent Platform AutoML로 모델 학습<br><small>Agent Platform AutoML を使用したモデルのトレーニング</small></td><td>자사 고유 클래스 + 라벨 이미지 + 전문 지식 없음 → <mark>AutoML 이미지 분류</mark>. 엣지 배포면 처음부터 <mark>AutoML Edge</mark>로 학습 → TensorFlow Lite 등으로 내보내기(Cloud 모델은 엣지로 못 내보냄). 데이터 분할: 시간 순서가 있는 데이터 → <mark>시계열 분할(Chronological)</mark>(오래된 → 학습, 최신 → 테스트). <b>기본값인 무작위 분할</b>은 미래 정보가 학습에 섞여 평가가 낙관적. 그룹이 겹치면 안 되면 수동 분할, 불균형이면 계층화. 평가 지표가 <b>비정상적으로 높고</b> 특징 하나가 중요도 압도적 → <mark>타깃 누수</mark> 의심, 예측 시점에 확정되지 않는 열(해지 절차 완료일 등) 제외. 학습 부족·특징 추가는 무관. <b>최적화 목표</b>: 이진 분류 기본값은 ROC-AUC 최대화, 양성 극소(1% 미만) + 놓침 최소화 → <mark>PR-AUC 최대화</mark>(ROC는 TN이 많으면 낙관적). 예산 노드 시간 증가·소수 클래스 삭제는 목표 대체 불가</td><td><button class="qref" data-id="6">Q6</button> ✕ <button class="qref" data-id="206">2세트 Q6</button> ✕ <button class="qref" data-id="305">3세트 Q5</button> △ <button class="qref" data-id="403">4세트 Q3</button> △</td></tr>
    <tr><td>BigQuery로 Gemini 모델 미세 조정<br><small>BigQuery を使用した Gemini モデルのファインチューニング</small></td><td>—</td><td>미출제</td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>1.2 Google Cloud AI API または基盤モデルを使用した AI ソリューションの構築 (Google Cloud AI API·기반 모델로 AI 솔루션 구축)</h2>
  <div class="tbl"><table><thead><tr><th>출제 항목</th><th>핵심 개념·판단 기준</th><th>노트 문제</th></tr></thead><tbody>
    <tr><td>Model Garden에서 작업에 맞는 모델 평가·선택<br><small>Gemini Enterprise Agent Platform の Model Garden から、特定のタスクに応じたモデルの評価と選択</small></td><td>자체 VPC 호스팅(외부 API 불가) → <mark>오픈 웨이트(셀프 배포)</mark> + <mark>라이선스</mark>(상용·자체 호스팅 허용) 확인. Google 호스팅 API면 MaaS. 언어 수·파라미터 수 자체는 기준 아님(작업별 성능·가속기 비용). 인프라 관리 없음 + <b>사용량 과금</b> + 바로 API 호출(시제품) → <mark>관리형 API(MaaS)</mark>, 엔드포인트 불필요. 내 엔드포인트 배포·GKE 추론 서버는 머신·가속기·스케일링 관리 + 노드 시간 과금, 처음부터 튜닝은 공수</td><td><button class="qref" data-id="5">Q5</button> △ <button class="qref" data-id="405">4세트 Q5</button></td></tr>
    <tr><td>업계 특화 API(Document AI API, Vision API, Translate API 등)로 앱 구축<br><small>業界固有の API（Document AI API、Vision API、Translate API など）を使用したアプリケーションの構築</small></td><td>문서에서 항목(키-값·엔티티) 추출, 학습 없이 → <mark>Document AI 폼 파서·특화형 프로세서</mark>(손글씨·여러 레이아웃 OK). Vision API <code>DOCUMENT_TEXT_DETECTION</code>은 글자+좌표만(항목 의미 없음). Vision API 라벨 감지는 <b>범용 라벨</b>만 → 자사 고유 클래스(외관 불량 등)는 AutoML. 반대로 이미지 부적절 콘텐츠(성인·폭력 등 <b>범용 기준</b>) + 공수 최소 → <mark>Vision API 세이프서치 감지</mark>(카테고리별 가능성 반환, 임곗값만 정함). 정형 텍스트 대량·저비용 번역 + 일반 품질 + 문체 조정 불필요 → <mark>Cloud Translation API</mark>(고유 용어는 용어집, 문체·문맥 조정은 Gemini). 음성 → 글(통화 녹음 전사) → <mark>Speech-to-Text</mark>(화자 분리·자동 구두점), 텍스트 언어 판별 → <mark>Translation API 언어 감지</mark>. Text-to-Speech는 반대 방향(글 → 음성). 원칙: 사전 학습 API → 커스텀 → 기반 모델 → 자체 학습 순</td><td><button class="qref" data-id="3">Q3</button> △ <button class="qref" data-id="6">Q6</button> ✕ <button class="qref" data-id="203">2세트 Q3</button> <button class="qref" data-id="303">3세트 Q3</button> <button class="qref" data-id="307">3세트 Q7</button></td></tr>
    <tr><td>사용 사례별 솔루션 구축·모델 튜닝(Gemini, Imagen, Veo, Model Garden의 서비스형 모델)<br><small>特定のユースケース向けのソリューションの構築とモデルのチューニング（Gemini、Imagen、Veo、Model Garden のサービスとしてのモデルなど）</small></td><td>출력 형태로 고름: 정지 이미지 생성·편집(배경 교체 등) → <mark>Imagen</mark>, 동영상 → <mark>Veo</mark>, 텍스트·멀티모달 이해 → Gemini. 음성 + 슬라이드 양쪽에 정보가 있는 강의 동영상의 장 구성·요약 → <mark>동영상을 멀티모달 Gemini에 직접 입력</mark>(긴 강의는 장 단위 분할). 음성 문자 변환만·썸네일만은 정보 누락 이미지 생성은 Gemini 이미지 생성 모델로 이행 중(최신 목록 확인). 최신 공개 정보(제품 발표·시장 동향)에 낡은·틀린 답 + 문서 기반 없음 → <mark>Google 검색 그라운딩</mark>(검색 결과를 근거로 답, 출처 링크). 사내 문서면 RAG·자체 데이터 그라운딩. 미세 조정·temperature 0·“사실만” 지시는 모르는 지식을 못 채움. Gemini 응답을 하류 시스템이 파싱(정해진 필드의 JSON) → <mark>응답 스키마 지정(구조화 출력)</mark>(<code>response_mime_type: application/json</code> + <code>response_schema</code>, 생성 단계에서 구조 강제). “JSON만” 지시 반복·temperature 0·정규식 추출 + 재시도는 보장 아님. 모든 요청에 공통인 어조·필수 문구(면책)·용어 주석 → <mark>시스템 지시</mark>(사용자 입력과 별도 영역, 한곳에서 관리). 매 요청 앞에 연결은 덮어쓰이기 쉬움, 후처리 연결은 생성 제어 불가, 튜닝은 과대(방침 변경마다 재학습)</td><td><button class="qref" data-id="207">2세트 Q7</button> <button class="qref" data-id="302">3세트 Q2</button> <button class="qref" data-id="306">3세트 Q6</button> <button class="qref" data-id="402">4세트 Q2</button> <button class="qref" data-id="406">4세트 Q6</button></td></tr>
    <tr><td>비용·지연 시간·가용성을 고려한 Gemini 앱 최적화<br><small>費用、レイテンシ、可用性を考慮した Gemini ベースのアプリケーションの最適化</small></td><td>같은 긴 입력을 반복 전송 → <mark>컨텍스트 캐시</mark>(명시적 캐시는 TTL 스토리지 요금 있음 → 재사용 많을수록 이득). temperature·maxOutputTokens는 출력 쪽이라 입력 비용 무관. 그 밖에 작은 모델(Flash-Lite). 실시간 불필요한 대량 생성 + 비용 최소 → <mark>배치 추론</mark>(옛 배치 예측, 실시간 대비 50% 할인, 입력·출력은 GCS JSONL·BigQuery). 온라인 API 병렬 호출·Cloud Run functions 경유는 단가 그대로, 미세 조정은 비용 절감 아님</td><td><button class="qref" data-id="4">Q4</button> <button class="qref" data-id="204">2세트 Q4</button></td></tr>
  </tbody></table></div>
</section>
`
},
{
  id: "s2",
  title: "2. 팀 내·팀 간 협업으로 데이터·모델 관리 (16%)",
  updated: "2026-12-10",
  related: [8, 9, 10, 11, 12, 13, 14, 15, 208, 209, 210, 211, 212, 213, 214, 215, 308, 309, 310, 311, 312, 313, 314, 315, 408, 409, 410, 411, 412, 413, 414, 415],
  html: `
<section>
  <h2>0. 이 섹션</h2>
  <p><b>チーム内およびチーム間の連携によるデータとモデルの管理</b>(시험 내용의 약 16%). 문제를 반영할 때마다 아래 표의 “핵심 개념·판단 기준”을 채우고 노트 문제를 링크합니다.</p>
  <div class="tbl"><table><thead><tr><th>세트</th><th>문제 수</th><th>오답</th><th>찍음</th></tr></thead><tbody>
    <tr><td>1세트</td><td>8</td><td>2</td><td>1</td></tr>
    <tr><td>2세트</td><td>8</td><td>0</td><td>2</td></tr>
    <tr><td>3세트</td><td>8</td><td>0</td><td>1</td></tr>
    <tr><td>4세트</td><td>8</td><td>1</td><td>1</td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>2.1 ML 用データの探索と前処理 (ML용 데이터 탐색·전처리)</h2>
  <div class="tbl"><table><thead><tr><th>출제 항목</th><th>핵심 개념·판단 기준</th><th>노트 문제</th></tr></thead><tbody>
    <tr><td>데이터 유형(표 형식·텍스트·이미지)별 정리·탐색<br><small>効率的なテスト、トレーニング、サービングのための、さまざまなデータタイプ（表形式、テキスト、画像など）の整理と探索</small></td><td>GCS의 대량 이미지·PDF(비정형)를 BigQuery로 가져오지 않고 메타데이터와 SQL 결합 → <mark>BigQuery 오브젝트 테이블</mark>(파일 1개 = 1행, uri·size·updated, 연결 서비스 계정으로 접근, 생성 AI 함수 입력 가능). 구조화 파일(CSV·Parquet)은 외부 테이블·BigLake. base64 저장·수동 CSV 목록·Cloud SQL BLOB은 오답. 모델링 전 <mark>EDA(탐색적 데이터 분석)</mark>의 목적 = 결측·이상치·분포 치우침·특징 간 상관·누수 징후 파악 → 전처리·모델 선택·평가 방침(하이퍼파라미터·배포 인프라·지연 목표는 다른 단계). 학습 테이블의 <b>중복 행</b> → 무작위 분할 시 학습·평가 양쪽에 들어가 <mark>평가 과대</mark>(+ 중복 패턴으로 학습 치우침) → 데이터 검증에서 검출해 <b>분할 전에</b> 제거. 오류 정지·자동 제거·추론 지연은 일어나지 않음. <b>라벨 품질</b>: 같은 이미지에 작업자마다 다른 라벨 → 원인은 기준 모호 → <mark>판정 기준을 예시와 함께 명문화 + 작업자 간 일치도 측정</mark>하며 개선(라벨 품질 = 모델 성능 상한). 작업자 1명으로 통일(편향)·엇갈린 사례 제외(경계 사례 손실)·모델 대형화(노이즈 과적합)는 오답. <b>결측값</b>: 결측이 무작위가 아니고 의미가 있음(이력 없는 신규 고객) → <mark>결측 플래그 열 + 대체값</mark>(“이력 없음”을 명시). 행 삭제(세그먼트 손실)·평균만 대체(기존 고객과 구별 불가)·열 제외(과잉)는 오답. <b>고카디널리티 범주</b>(상품 ID 200만 종): 원-핫은 차원 폭발·희소 → <mark>임베딩</mark>(학습되는 저차원 밀집 벡터, 비슷한 상품이 가까워짐 → Vector Search로 유사 검색 가능). 새 ID 대응·충돌 허용이면 해싱. ID를 수치로(순서 오해)·상위 100개만(롱테일 손실)·열 제외(고유 정보 손실)는 오답. <b>학습 데이터 보관 비용</b>: 최근분은 자주, 오래된 건 감사로 가끔 → <mark>라이프사이클 규칙</mark>(age 조건 + SetStorageClass)으로 Nearline·Coldline 자동 이동(접근 패턴 모르면 Autoclass). 전부 Archive(검색·조기 삭제 요금)·삭제(감사 요건 위반)·압축만(단가 그대로)은 오답</td><td><button class="qref" data-id="308">3세트 Q8</button> <button class="qref" data-id="309">3세트 Q9</button> <button class="qref" data-id="315">3세트 Q15</button> △ <button class="qref" data-id="408">4세트 Q8</button> <button class="qref" data-id="409">4세트 Q9</button> <button class="qref" data-id="410">4세트 Q10</button> △ <button class="qref" data-id="411">4세트 Q11</button></td></tr>
    <tr><td>규모·복잡도에 맞는 전처리 도구 선택(BigQuery SQL, Dataflow, Apache Spark, 인메모리 Python)<br><small>規模と複雑さに応じた、適切なデータ前処理ツールの選択（BigQuery [SQL]、Dataflow、Apache Spark、インメモリ Python フレームワークなど）</small></td><td>배치·스트리밍 같은 로직 + 운영 최소 → <mark>Dataflow(Apache Beam)</mark>. 작은 데이터 = pandas, BigQuery 정형 배치 = SQL, 기존 Spark 코드 = Managed Service for Apache Spark(클러스터면 사이징·튜닝 운영이 남음). 수백만 이미지 리사이즈·정규화 → TFRecord, 실행 시간 짧게 → <mark>Dataflow 병렬 처리</mark>(파일마다 독립 변환, 자동 스케일링, WriteToTFRecord). BigQuery·Cloud SQL은 이미지 처리 기반 아님, 노트북 단일 루프는 규모 부족</td><td><button class="qref" data-id="8">Q8</button> △ <button class="qref" data-id="214">2세트 Q14</button></td></tr>
    <tr><td>Agent Platform Feature Store에서 특징 생성·통합<br><small>Gemini Enterprise Agent Platform Feature Store での特徴量の作成と統合</small></td><td><mark>Feature Store</mark>: 특징량 정의 일원 관리 + 학습(BigQuery 오프라인 원천)과 온라인 서빙을 같은 정의로 → 팀 간 불일치·학습-서빙 스큐 해소. BigQuery 직접 조회는 밀리초 응답 아님, Memorystore는 메타데이터·버전 관리 없음. 계속 갱신되는 특징으로 <b>학습 데이터</b> 생성 → 라벨 타임스탬프 시점의 값만 결합 = <mark>포인트 인 타임 조회</mark>(오프라인 서빙, BigQuery). 최신값 일률 결합·전체 기간 평균은 미래 정보 누수. 특징을 <b>의미·계산 원천·갱신 빈도와 함께</b> 다른 팀이 검색·재사용 → <mark>특징 레지스트리</mark>(BigQuery 특징 데이터 위의 메타데이터 층: 특징 그룹·특징, 학습 조회·온라인 서빙의 기점). Wiki SQL·CSV 사본·노트북 배포는 신선도·일관성 없음</td><td><button class="qref" data-id="9">Q9</button> <button class="qref" data-id="208">2세트 Q8</button> <button class="qref" data-id="313">3세트 Q13</button></td></tr>
    <tr><td>데이터 프라이버시·기밀 정보(PII) 취급<br><small>データ プライバシーの確保と機密情報（個人を特定できる情報 [PII] など）の取り扱い</small></td><td>Sensitive Data Protection 비식별화. 숨기되 <b>같은 사람끼리 결합</b> 필요 → <mark>결정적 토큰화(가명화)</mark>·암호 해시(재식별도 필요하면 결정적 암호화·FPE + Cloud KMS). 마스킹·열 삭제는 결합 키까지 없앰. BigQuery에서 기밀 열 빼고 참조 + 복제 금지 → <mark>승인된 뷰</mark>(필요한 열만, 뷰에만 권한). 열별 권한은 정책 태그, 행은 행 액세스 정책, 값 가림은 동적 데이터 마스킹. 복사본·공지만·수동 추출은 오답. 고객 데이터를 특정 지역 밖으로 금지(학습·추론 포함) → <mark>저장·처리 리전을 허용 지역으로 한정</mark> + <mark>조직 정책 <code>gcp.resourceLocations</code></mark>(허용 밖 리소스 생성 거부, 설정 실수 예방). 암호화·익명화·글로벌 멀티 리전은 위치 요건 대체 불가. <b>어느 열에 PII가 있는지 모름</b>(열 이름으로 판단 불가, 대량) → <mark>Sensitive Data Protection 검사</mark>(infoType 검출기로 값 스캔, 종류·위치 보고, 조직 전체는 데이터 프로파일) → 그 뒤 비식별화·정책 태그. 열 이름 정규식·10행 육안·전체 접근 제한만은 오답. 다른 부서와 공유한 뒤 <b>누가 어느 테이블을 얼마나 읽었나</b> → <mark>데이터 액세스 감사 로그</mark>(BigQuery는 예외적으로 기본 ON·끌 수 없음)를 Cloud Logging에서 집계(로그 싱크 → BigQuery). 자기 신고·프로젝트 분할 후 과금 추정·공유 중단은 오답</td><td><button class="qref" data-id="10">Q10</button> ✕ <button class="qref" data-id="212">2세트 Q12</button> <button class="qref" data-id="311">3세트 Q11</button> <button class="qref" data-id="312">3세트 Q12</button> <button class="qref" data-id="415">4세트 Q15</button></td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>2.2 ノートブック（Gemini Enterprise Agent Platform Workbench、Colab Enterprise など）を使用したモデルのプロトタイピング (노트북으로 모델 프로토타이핑)</h2>
  <div class="tbl"><table><thead><tr><th>출제 항목</th><th>핵심 개념·판단 기준</th><th>노트 문제</th></tr></thead><tbody>
    <tr><td>노트북 환경 구축·실행 시 협업·보안 모범 사례<br><small>ノートブック環境の構築と実行時におけるコラボレーションとセキュリティのベスト プラクティスの適用</small></td><td>인터넷 금지 → <mark>외부 IP 없음 + Private Google Access</mark>(Google API만 내부 경로) + <mark>VPC Service Controls</mark>(반출 방지). Cloud NAT는 인터넷으로 <b>내보내는</b> 장치라 오답. 인증은 연결된 서비스 계정(키 JSON 배포 금지). <mark>Colab Enterprise</mark> = 노트북·런타임이 <b>프로젝트 리소스</b> → IAM·조직 정책, 런타임 템플릿으로 머신·네트워크 표준화(개인 Colab과 차이). 정지 잊음으로 GPU 비용 증가 + 수고 최소 → <mark>유휴 종료</mark>(무조작 시 자동 정지, 기본 활성·180분, 정지해도 디스크 보존·디스크 요금은 계속). 삭제·재생성 규칙·예산 알림·GPU 금지는 오답. 개발·프로덕션 환경 분리(프로덕션은 일부만) → <mark>프로젝트 분리 + 프로젝트 단위 IAM</mark>(프로젝트 = IAM·과금·할당량 경계). 이름 접두사·전원 편집자 + 신청제·SA 키 배포는 기술적 통제 아님. 노트북 코드 공유 + 이력 + 리뷰 + 여러 명 통합 → <mark>Git 리포지토리 + 풀 리퀘스트</mark>(Workbench JupyterLab Git 확장). .ipynb diff가 읽기 어려우므로 출력 제거 후 커밋·로직은 Python 모듈로 분리. 날짜별 사본·공유 드라이브 직접 편집·채팅은 오답. 노트북 작업 대부분이 전처리·시각화이고 GPU는 학습에만 → <mark>Workbench는 CPU로 유지 + 학습만 GPU 커스텀 트레이닝 작업</mark>(실행 중에만 과금, 끝나면 반납). GPU 상시 가동·전부 GPU·전부 CPU(학습 시간 요건 미달)는 오답</td><td><button class="qref" data-id="11">Q11</button> ✕ <button class="qref" data-id="15">Q15</button> <button class="qref" data-id="209">2세트 Q9</button> <button class="qref" data-id="310">3세트 Q10</button> <button class="qref" data-id="314">3세트 Q14</button> <button class="qref" data-id="413">4세트 Q13</button></td></tr>
    <tr><td>Workbench·Colab Enterprise에서 PyTorch·sklearn·JAX로 모델 개발<br><small>Agent Platform Workbench または Colab Enterprise ノートブックでの一般的なフレームワーク（PyTorch、sklearn、JAX など）を使用したモデル開発</small></td><td>—</td><td>미출제</td></tr>
    <tr><td>노트북에서 Model Garden의 기반 모델·오픈소스 모델로 프로토타입<br><small>ノートブック環境における、Model Garden のさまざまな基盤モデルとオープンソースモデルを使用したプロトタイプモデルの作成</small></td><td>—</td><td>미출제</td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>2.3 ML テストのトラッキングと実行 (ML 실험 추적·실행)</h2>
  <div class="tbl"><table><thead><tr><th>출제 항목</th><th>핵심 개념·판단 기준</th><th>노트 문제</th></tr></thead><tbody>
    <tr><td>프레임워크에 맞는 개발·실험 환경 선택(Experiments, Agent Platform Pipelines, Kubeflow Pipelines)<br><small>開発とテストに適した Google Cloud 環境（Gemini Enterprise Agent Platform の Experiments、Gemini Enterprise Agent Platform Pipelines、Kubeflow Pipelines など）をフレームワークに応じて選択</small></td><td>—</td><td>미출제</td></tr>
    <tr><td>예측 AI·생성 AI 평가(모델 평가 지표, LLM-as-a-Judge)<br><small>予測 AI ソリューションと生成 AI ソリューションの評価（モデル評価指標、LLM-as-a-Judge など）</small></td><td>자유 서술 생성 결과 + 참조 답변 부족 → <mark>LLM-as-a-judge</mark>(평가 기준을 프롬프트로, 평가용 모델이 채점, Gen AI evaluation service). RAG 근거 충실성은 질문·컨텍스트·답변으로 평가. 분류 지표(F1)·토큰 수·지연은 생성 품질 아님. 예측 AI(분류): 양성이 극히 적은데 정확도가 높음 → <mark>정확도는 부적절</mark>, 정밀도·재현율·<mark>PR-AUC</mark>로 평가(Agent Platform 모델 평가가 PR-AUC·ROC-AUC·임곗값별 지표·혼동 행렬 제공). MSE는 회귀 지표. 놓침·오탐 비용이 비대칭 → 혼동 행렬 셀마다 비용을 매겨 <mark>기대 비용 최소 임곗값</mark>(놓침이 비싸면 재현율↑ 방향). 정확도·정밀도 최대화, 0.5 고정은 오답. <b>모델 비교의 공정성</b>: 담당자마다 다른 평가 데이터 → 개선 판단 불가 → <mark>고정 평가 데이터셋 1개</mark>(버전 관리, 학습에 사용 금지) 위에서 모든 비교, 갱신하면 과거 모델도 재측정. 각자 결과 평균(잣대가 다름)·매번 무작위 생성(분할 편차)·학습 데이터 점수(일반화 아님)는 오답</td><td><button class="qref" data-id="14">Q14</button> <button class="qref" data-id="211">2세트 Q11</button> △ <button class="qref" data-id="213">2세트 Q13</button> △ <button class="qref" data-id="412">4세트 Q12</button> ✕</td></tr>
    <tr><td>모델 아티팩트·버전·리니지 추적·비교(Experiments, ML Metadata)<br><small>モデルのアーティファクト、バージョン、リネージの追跡と比較（Agent Platform の Experiments、Gemini Enterprise Agent Platform ML Metadata など）</small></td><td>실행(run)별 파라미터·지표 기록·비교·재현 → <mark>Experiments</mark>(내부적으로 ML Metadata에 리니지 저장). Cloud Logging·수동 BigQuery는 비교·리니지 없음, <b>Model Registry는 최종 모델의 버전·배포 관리</b>. 모델 → 학습 실행 → 데이터셋 추적(감사) → <mark>ML Metadata 리니지</mark>(Pipelines가 자동 기록). Audit Logs = API 호출 이력, Asset Inventory = 리소스 구성 이력. <mark>재현성</mark> = 환경 고정(버전 고정 컨테이너 이미지를 Artifact Registry에 두고 <b>다이제스트</b>로 참조, 태그는 가변) + 무작위성 고정(난수 시드·결정적 데이터 분할). 최신 자동 갱신·머신 변경·로그 보존은 재현 수단 아님. 공유 데이터가 몰래 갱신되는 사고 → <mark>데이터 버전 고정</mark>(GCS 객체 버전 관리, BigQuery 테이블 스냅샷) + <mark>실행별 참조 버전 기록</mark>(Experiments·ML Metadata). 채팅 연락·권한 축소·팀별 복사는 오답. 프로덕션 모델 <b>인수인계</b> → <mark>모델 카드</mark>(목적·이용 범위·알려진 한계 + 학습 데이터 출처·전처리·평가 결과·공정성 검증 기록). 환경은 스크린숏이 아니라 컨테이너·의존성 고정, 권한은 후임 계정에 IAM 부여(인증 정보 공유 금지), GPU 사용률은 부수 정보</td><td><button class="qref" data-id="12">Q12</button> <button class="qref" data-id="13">Q13</button> <button class="qref" data-id="210">2세트 Q10</button> <button class="qref" data-id="215">2세트 Q15</button> <button class="qref" data-id="414">4세트 Q14</button></td></tr>
  </tbody></table></div>
</section>
`
},
{
  id: "s3",
  title: "3. 프로토타입을 ML 모델로 확장 (21%)",
  updated: "2026-12-10",
  related: [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 316, 317, 318, 319, 320, 321, 322, 323, 324, 325, 416, 417, 418, 419, 420, 421, 422, 423, 424, 425],
  html: `
<section>
  <h2>0. 이 섹션</h2>
  <p><b>プロトタイプの ML モデルへのスケーリング</b>(시험 내용의 약 21%). 문제를 반영할 때마다 아래 표의 “핵심 개념·판단 기준”을 채우고 노트 문제를 링크합니다.</p>
  <div class="tbl"><table><thead><tr><th>세트</th><th>문제 수</th><th>오답</th><th>찍음</th></tr></thead><tbody>
    <tr><td>1세트</td><td>10</td><td>2</td><td>4</td></tr>
    <tr><td>2세트</td><td>10</td><td>2</td><td>4</td></tr>
    <tr><td>3세트</td><td>10</td><td>2</td><td>4</td></tr>
    <tr><td>4세트</td><td>10</td><td>2</td><td>3</td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>3.1 費用、複雑さ、レイテンシ、スケーラビリティを考慮し、タスクに応じたモデルの構築 (비용·복잡도·지연·확장성을 고려한 모델 구축)</h2>
  <div class="tbl"><table><thead><tr><th>출제 항목</th><th>핵심 개념·판단 기준</th><th>노트 문제</th></tr></thead><tbody>
    <tr><td>모델 유형 선택(ARIMA, DNN, LLM)<br><small>モデルタイプの選択（ARIMA、DNN、LLM など）</small></td><td>라벨 데이터가 적고(클래스당 수백 장) 처음부터 학습하면 과적합 → <mark>전이 학습</mark>(사전 학습 모델의 하위 층 재사용 + 상위 층만 재학습) + 데이터 증강. 모델 확대·학습률 증가·검증 데이터 축소는 오답. 데이터 적음 + 촬영 각도·조명 변화에 약함 + 추가 수집 불가 → <mark>데이터 증강</mark>(회전·반전·밝기·대비, 학습 데이터에만). 단순 복제는 과적합↑, 테스트 데이터 혼입은 누수, 해상도↓는 무관. 고정밀 대형 모델(Model Garden)을 리소스 제한 환경용으로 정확도 유지하며 작게 → <mark>지식 증류</mark>(교사 출력 확률 분포로 학생 학습, 양자화·가지치기와 조합). 처음부터 작은 모델·층 무작위 삭제·요청 솎아 내기는 오답. 고정 클래스 + 라벨 충분 + 대량·저지연·저비용 → LLM이 아니라 <mark>경량 전용 분류 모델</mark>(LLM 프롬프트는 라벨 없을 때 Q7, 미세 조정해도 추론 비용 큼). 트리 앙상블: <mark>배깅</mark>(랜덤 포레스트) = 복원 추출 표본으로 <b>독립·병렬</b> 학습 → 평균·다수결 → 분산↓(과적합 억제), <mark>부스팅</mark>(경사 부스팅·XGBoost) = 앞 트리 오류를 다음 트리가 <b>순차</b> 보정 → 편향↓(정확도↑). 트리 깊이는 하이퍼파라미터일 뿐 정의 아님, 둘 다 지도 학습·분류/회귀 모두 가능</td><td><button class="qref" data-id="219">2세트 Q19</button> <button class="qref" data-id="222">2세트 Q22</button> △ <button class="qref" data-id="319">3세트 Q19</button> <button class="qref" data-id="321">3세트 Q21</button> <button class="qref" data-id="416">4세트 Q16</button> ✕</td></tr>
    <tr><td>제품 선택(AutoML, BigQuery ML, Agent Platform Pipelines)<br><small>プロダクトの選択（Agent Platform AutoML、BigQuery ML、Agent Platform Pipelines など）</small></td><td>수천만 임베딩에서 요청마다 상위 k를 수십 ms(추천 후보 생성·RAG 검색) → <mark>Vector Search 인덱스 + 근사 최근접 이웃(ANN)</mark>(ScaNN 기반 관리형, BigQuery 임베딩 → GCS → 인덱스 → 인덱스 엔드포인트). BigQuery 안의 분석·배치 검색은 VECTOR_SEARCH. 전수 내적·RDB ORDER BY는 지연 초과, 매일 밤 캐시는 실행 시 맥락 반영 불가</td><td><button class="qref" data-id="325">3세트 Q25</button> △</td></tr>
    <tr><td>배포 전략 선택<br><small>デプロイ戦略の選択</small></td><td>정시 1회·실시간 불필요 → <mark>배치 추론</mark>(예약 실행, 결과는 테이블). 데이터가 BigQuery면 <mark>BigQuery ML + ML.PREDICT 예약 쿼리</mark>. 즉시 응답 → 온라인 엔드포인트. 엣지는 현장 오프라인·초저지연일 때만(매장 수가 많다는 이유로 엣지 X)</td><td><button class="qref" data-id="24">Q24</button> ✕</td></tr>
    <tr><td>해석 가능성 요건이 있는 모델 기법<br><small>解釈可能性要件のあるモデル手法</small></td><td>표 데이터 + 개별 예측 설명 필수(규제) → <mark>트리 계열(GBDT) + 특징량 기여도</mark>(로컬 설명). Agent Platform은 Explainable AI, BigQuery ML은 ML.EXPLAIN_PREDICT. “정확도 최대화”만인 DNN·앙상블은 함정, 클러스터링은 스코어링 아님. 특징 수천 개(학습 시간·과적합) + 해석 가능성 유지하며 줄이기 → <mark>특징 선택</mark>(중요도·상관·L1 정규화, 원래 열 유지). 주성분 분석(PCA)은 합성 변수라 해석 어려움, 무작위 선택·층 추가는 오답</td><td><button class="qref" data-id="16">Q16</button> <button class="qref" data-id="316">3세트 Q16</button></td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>3.2 モデルのトレーニング (모델 학습)</h2>
  <div class="tbl"><table><thead><tr><th>출제 항목</th><th>핵심 개념·판단 기준</th><th>노트 문제</th></tr></thead><tbody>
    <tr><td>Google Cloud(Cloud Storage, BigQuery)의 학습 데이터(표·텍스트·음성·이미지·동영상) 정리<br><small>Google Cloud（Cloud Storage、BigQuery など）上のトレーニング データ（表形式、テキスト、音声、画像、動画など）の整理</small></td><td>대규모 정형 학습 데이터 → <mark>BigQuery</mark>(SQL 결합·전처리, 학습에서 직접 읽기·내보내기), 파일(이미지·동영상·TFRecord) → Cloud Storage. Cloud SQL(OLTP)·Memorystore(캐시)·Firestore(문서)는 부적합. 데이터가 적어(800장) 평가가 분할 방식에 좌우 → <mark>k-겹 교차 검증</mark>(k번 학습·평가 평균, 불균형이면 층화, 같은 환자는 그룹 분할). 1회 홀드아웃·테스트 1%·같은 테스트 반복은 오답. 대규모(1조 행) 로그에서 학습 데이터 <b>샘플링</b> → 무작위 추출 기본 + 목적 변수 불균형이면 <mark>층화 샘플링</mark>(클래스별 비율 제어) + 추출 후 <mark>모집단 대표성 검증</mark>(특징 분포 비교). 앞부분 연속 추출·목적 변수 상위 선별(편향)·무조건 전체(체감 효과)는 오답</td><td><button class="qref" data-id="23">Q23</button> <button class="qref" data-id="320">3세트 Q20</button> △ <button class="qref" data-id="424">4세트 Q24</button></td></tr>
    <tr><td>여러 소스의 정형·비정형 데이터를 학습 파이프라인에 수집<br><small>さまざまなソースからの構造化データと非構造化データのトレーニング パイプラインへの取り込み</small></td><td>Cloud SQL·CSV·외부 API를 BigQuery로 모아 결합(Cloud SQL은 연합 쿼리·Datastream, CSV는 로드·외부 테이블). 일일 갱신은 예약 쿼리·Dataform·Airflow로 자동화</td><td><button class="qref" data-id="23">Q23</button></td></tr>
    <tr><td>여러 SDK로 학습(커스텀 트레이닝, GKE의 Kubeflow, AutoML, 표 형식 워크플로)<br><small>さまざまなソフトウェア開発キット（SDK）を使用したモデルのトレーニング（Agent Platform カスタム トレーニング、GKE 上の Kubeflow、Agent Platform AutoML、表形式ワークフローなど）と、Google Cloud でのトレーニングの整理</small></td><td>기존 Kubeflow·GKE 자산 유지 + GPU를 다른 워크로드와 공유 → <mark>GKE의 Kubeflow</mark>. 클러스터 관리 없이 학습만·운영 부담 최소 → Agent Platform 커스텀 트레이닝·Pipelines(KFP 그대로). Cloud Run·단일 VM·SQL 전면 이전은 오답. 기존 코드가 <b>Ray</b> + 관리형 → <mark>Ray on Agent Platform</mark>(Beam·Spark로 재작성 X). 기존 scikit-learn 등 표준 프레임워크 Python 패키지 + 변경 최소 + 관리형 → <mark>커스텀 트레이닝 + 사전 빌드 학습 컨테이너</mark>(비표준이면 커스텀 컨테이너). SQL 재작성·Cloud Run 서비스·VM 직접은 오답</td><td><button class="qref" data-id="22">Q22</button> <button class="qref" data-id="25">Q25</button> <button class="qref" data-id="224">2세트 Q24</button></td></tr>
    <tr><td>학습 실패 문제 해결<br><small>ML モデルのトレーニング失敗のトラブルシューティング</small></td><td>첫 단계 OOM → <mark>배치 크기 축소 + 스트리밍 입력(tf.data)</mark>, 그다음 머신 메모리 증설. 학습률·에포크는 메모리와 무관(NaN 손실이면 학습률). 입력 병목이면 prefetch·병렬 읽기. 학습 손실↓·검증 손실↑ → <mark>과적합</mark>: 정규화(L1·L2)·드롭아웃·조기 종료·데이터 증강(모델 키우기·학습률 증가·검증 데이터 혼입은 오답). 둘 다 높으면 과소적합, 진동·NaN이면 학습률. GPU 사용률 낮음 + 읽기 대기(입력 병목) → <mark>샤드 병렬 읽기 + prefetch</mark>(tf.data interleave·병렬 map·AUTOTUNE). GPU 교체·배치 1·에포크 증가는 오답. 학습 <b>초기에만</b> 손실 발산 + 후반 안정 + 빠른 수렴 → <mark>학습률 워밍업 + 감쇠 스케줄</mark>(작게 시작해 올리고 점점 낮춤). 최대 학습률 고정·배치 1·에포크 증가는 오답. 회귀에서 MSE 손실 때문에 예측이 <b>이상치에 끌려감</b>(제곱으로 큰 오차가 손실 지배) → <mark>MAE·Huber 손실</mark>로 변경(또는 목적 변수 로그 변환). 학습률↓·에포크↑는 손실 모양 그대로, 모델 확대는 이상치 과적합. 손실이 갑자기 <b>NaN</b> + 기울기가 극단적으로 큼(<b>기울기 폭주</b>, RNN·깊은 망) → <mark>기울기 클리핑</mark>(노름이 임곗값 초과 시 축소) + 학습률↓. 층 추가(증폭 악화)·배치 확대(간접)·평가 지표 변경(학습 무관)은 오답</td><td><button class="qref" data-id="17">Q17</button> △ <button class="qref" data-id="216">2세트 Q16</button> △ <button class="qref" data-id="223">2세트 Q23</button> △ <button class="qref" data-id="317">3세트 Q17</button> △ <button class="qref" data-id="417">4세트 Q17</button> △ <button class="qref" data-id="418">4세트 Q18</button> △</td></tr>
    <tr><td>하이퍼파라미터 튜닝<br><small>ハイパーパラメータ チューニング</small></td><td>시도 1회 비용 큼 + 파라미터 많음 → <mark>베이즈 최적화</mark>(Agent Platform 하이퍼파라미터 튜닝 기본, Vizier). 그리드는 조합 폭발, 랜덤은 과거 결과 미활용. 병렬 시도↑ → 시간↓ 효율↓(<b>이유</b>: 동시에 시작한 시도는 서로의 결과를 못 봐 랜덤 탐색에 가까워짐. 개별 학습 정확도·탐색 공간·에포크는 그대로). 조기 중단으로 비용 절감. <b>탐색 공간 스케일</b>: 학습률처럼 여러 자릿수(0.00001~0.1) → <mark>로그 스케일</mark>(UNIT_LOG_SCALE, 자릿수마다 균등). 선형 균등이면 후보 90%가 0.01~0.1에 몰림. 한 자릿수 안(드롭아웃·층 수)은 선형, 1 근처를 촘촘히(모멘텀)는 역로그. 범위 미리 좁히기·정수 지정은 오답</td><td><button class="qref" data-id="20">Q20</button> △ <button class="qref" data-id="220">2세트 Q20</button> ✕ <button class="qref" data-id="419">4세트 Q19</button> ✕</td></tr>
    <tr><td>기반 모델 미세 조정과 튜닝을 검토할 시점<br><small>Agent Platform や Model Garden の基盤モデルのファインチューニングと、チューニングを検討すべきタイミング</small></td><td>순서: 프롬프트(few-shot) → 지식 부족이면 RAG → <b>형식·스타일·행동</b>이 안정 안 됨 + 좋은 입출력 쌍 수백~수천이면 <mark>지도 미세 조정(SFT)</mark>. RAG로 예시를 넣는 건 few-shot과 같은 방식. temperature↑는 역효과, 처음부터 사전 학습은 비현실적. RAG에서 관련 문서를 못 가져옴(검색 재현율↓) → <mark>검색 단계</mark> 개선: 도메인에 맞는 임베딩 모델 재선정·<mark>청크 설계</mark>(크기·겹침)·하이브리드 검색·재순위. 모델 크기·temperature·프롬프트 서식은 생성 단계라 무효. 관리형은 Agent Search(옛 Vertex AI Search). LLM 도메인 적응 + 전체 파라미터 미세 조정은 계산 자원·비용상 어려움 → <mark>PEFT(LoRA)</mark>(원래 가중치 동결 + 작은 어댑터만 학습, 메모리·시간·저장↓, Model Garden에서 튜닝 → 평가 → 엔드포인트). 처음부터 사전 학습·추론 배치↑·어휘 축소는 오답. 여러 단계 추론에서 중간을 건너뛰어 오답 + 모델 변경·튜닝 없이 먼저 → <mark>Chain-of-Thought 프롬프트</mark>(단계적 사고 예시·“단계적으로 생각하라” 지시, Agent Studio에서 저장·비교). maxOutputTokens↓·temperature↑·프롬프트 축소는 오답. 여러 명이 프롬프트를 계속 고쳐 효과를 모름 → <mark>프롬프트 버전 관리 + 고정 평가 세트로 변경 전후 점수 비교</mark>(Gen AI evaluation service). 감으로 직접 반영·지시 계속 추가(길이 ≠ 품질)·매번 파인 튜닝은 오답. 계속 변하는 사내 시스템 데이터(Cloud Run의 재고) 참조 → <mark>함수 호출</mark>(조회 함수를 도구로 선언 → 모델이 함수·인수 반환 → 앱이 API 실행 → 결과로 답변). 프롬프트에 전량 삽입·파인 튜닝·시스템 지시 갱신은 변동을 못 따라감</td><td><button class="qref" data-id="21">Q21</button> ✕ <button class="qref" data-id="221">2세트 Q21</button> ✕ <button class="qref" data-id="322">3세트 Q22</button> △ <button class="qref" data-id="323">3세트 Q23</button> <button class="qref" data-id="420">4세트 Q20</button> <button class="qref" data-id="421">4세트 Q21</button></td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>3.3 トレーニングに適したハードウェアの選択 (학습용 하드웨어 선택)</h2>
  <div class="tbl"><table><thead><tr><th>출제 항목</th><th>핵심 개념·판단 기준</th><th>노트 문제</th></tr></thead><tbody>
    <tr><td>컴퓨팅·가속기 옵션 평가(CPU, GPU, TPU)<br><small>コンピューティング オプションとアクセラレータ オプションの評価（CPU、GPU、TPU など）</small></td><td>행렬 연산 중심 + 커스텀 연산 없음 + 큰 배치 → <mark>TPU</mark>. TPU 미지원 연산·일부 CPU 실행 → GPU. 커스텀 C++ 연산 다수·빠른 프로토타입 → CPU. 고정밀·잦은 분기는 TPU 부적합. 로컬 SSD는 I/O만. 비용 절감으로 <mark>Spot VM</mark>(언제든 중단) → <mark>체크포인트</mark>(가중치 + 옵티마이저 상태)를 Cloud Storage에 정기 저장·재개 시 복원(AIP_CHECKPOINT_DIR). 로그 통지·에포크 감소·타임아웃 단축은 오답. 장시간 <b>분산</b> 학습에서 워커 하드웨어 장애(동기식은 1대만 빠져도 전체 실패) → 같은 <mark>체크포인트 정기 저장 + 마지막 지점부터 재개</mark>. 워커 증설·상세 로그·에포크 감소는 내결함성 아님. GPU 메모리 부족으로 배치가 작음 + 정확도 유지 + 처리량 개선 → <mark>혼합 정밀도 학습</mark>(16비트 float16·bfloat16 계산 + 32비트 마스터 가중치, 메모리 약 ½·Tensor Core·TPU 고속, float16은 손실 스케일링). 배정밀도·층 추가는 메모리↑, 데이터 증가는 무관. <b>학습 메모리 견적</b> = 가중치 + 기울기(1배) + 옵티마이저 상태(Adam 2배) + 중간 활성화(배치 비례) → fp32 80억 파라미터면 128GB + 활성화(가중치의 4배 이상). 가중치만은 추론 기준, 데이터셋 크기·실행 시간 비례는 오답</td><td><button class="qref" data-id="19">Q19</button> △ <button class="qref" data-id="218">2세트 Q18</button> <button class="qref" data-id="318">3세트 Q18</button> ✕ <button class="qref" data-id="423">4세트 Q23</button> △ <button class="qref" data-id="425">4세트 Q25</button></td></tr>
    <tr><td>데이터 병렬·모델 병렬 분산 학습(GPU·TPU)<br><small>データ並列処理戦略とモデル並列処理戦略を用いた、GPU と TPU の分散トレーニングにおけるオプションの把握</small></td><td>모델이 디바이스 하나에 <b>안 들어감</b> → <mark>모델 병렬</mark>(층 분할·텐서 분할). 들어가면 데이터 병렬(전체 복사본, 처리량↑). 변형: 샤딩 데이터 병렬(FSDP·ZeRO). 실전은 둘을 조합. 데이터 병렬에서 노드를 늘려도 처리량 정체 + <b>기울기 집계 통신</b>이 병목 → <mark>Reduction Server</mark>(집계 전담 리듀서 노드 = CPU VM, 링 all-reduce 대비 통신 약 절반, GPU 다중 노드·NCCL 대상). 배치 1·1노드·모델 병렬 전환은 오답. 전제: 분산은 통신 부하로 <mark>디바이스 n배 ≠ 속도 n배</mark>(스케일 효율 &lt; 100%) → 실측해 고성능 1대와 총비용 비교, 실효 배치↑로 학습률 재조정. “항상 싸다·정확도↑·튜닝 불필요”는 오답. 커스텀 트레이닝 분산 구성 = 역할별 <mark>워커 풀</mark>(<code>workerPoolSpecs</code> [0] 주 워커 <b>복제본 1개</b> / [1] 워커 / [2] 파라미터 서버·Reduction Server / [3] 평가자), 풀마다 머신 유형·가속기·복제본 수를 따로 명시. 풀 1개·복제본 1개 제약은 <b>TPU VM</b> 쪽. 머신 통일 강제·데이터 크기로 자동 결정은 오답. 복제본 4배 → <b>실효 배치 4배</b> → 1에포크 갱신 횟수 ¼ → 같은 학습률이면 수렴 느림 → <mark>학습률 상향(배치에 비례, 선형 스케일링) + 워밍업</mark>. 학습률 인하(악화)·분산 중단(목적 포기)·모델 확대(무관)는 오답</td><td><button class="qref" data-id="18">Q18</button> △ <button class="qref" data-id="217">2세트 Q17</button> △ <button class="qref" data-id="225">2세트 Q25</button> <button class="qref" data-id="324">3세트 Q24</button> ✕ <button class="qref" data-id="422">4세트 Q22</button></td></tr>
  </tbody></table></div>
</section>
`
},
{
  id: "s4",
  title: "4. 모델 서빙·확장 (20%)",
  updated: "2026-12-11",
  related: [9, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 326, 327, 328, 329, 330, 331, 332, 333, 334, 335, 348, 426, 427, 428, 429, 430, 431, 432, 433, 434, 435, 439],
  html: `
<section>
  <h2>0. 이 섹션</h2>
  <p><b>モデルのサービングとスケーリング</b>(시험 내용의 약 20%). 문제를 반영할 때마다 아래 표의 “핵심 개념·판단 기준”을 채우고 노트 문제를 링크합니다.</p>
  <div class="tbl"><table><thead><tr><th>세트</th><th>문제 수</th><th>오답</th><th>찍음</th></tr></thead><tbody>
    <tr><td>1세트</td><td>11</td><td>3</td><td>2</td></tr>
    <tr><td>2세트</td><td>10</td><td>3</td><td>1</td></tr>
    <tr><td>3세트</td><td>10</td><td>0</td><td>2</td></tr>
    <tr><td>4세트</td><td>11</td><td>3</td><td>1</td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>4.1 モデルのサービング (모델 서빙)</h2>
  <div class="tbl"><table><thead><tr><th>출제 항목</th><th>핵심 개념·판단 기준</th><th>노트 문제</th></tr></thead><tbody>
    <tr><td>배치·온라인 추론용 배포(Agent Platform, Model Garden, Cloud Run, GKE)<br><small>適切なサービス（Agent Platform、Model Garden、Cloud Run、GKE など）を使用した、バッチ推論とオンライン推論用のモデルのデプロイ</small></td><td>대량·정기·지연 무관 → <mark>배치 추론</mark>(엔드포인트 불필요), 요청마다 즉시 응답 → 온라인 엔드포인트. 배치 추론 입력·출력은 BigQuery 테이블·Cloud Storage 모두 가능 → <mark>입력·분석이 BigQuery면 입출력 모두 BigQuery</mark>(중간 파일·변환 없음). 1건씩 온라인 전송·Firestore 경유·GCS만 출력은 오답. 기존 서비스 메시·모니터링에 통합하려 <mark>GKE 셀프 호스트</mark> → 모델 아티팩트 내보내기 + <mark>추론 서버(TF Serving·TorchServe 등)와 컨테이너화</mark> → Deployment·Service 배포, 스케일링·모니터링도 직접(“파일만 두면 자동 API”는 없음, 관리형 엔드포인트 호출·BigQuery ML은 방침 위반). 대량 배치 추론이 마감 초과 + <mark>행이 독립</mark> → <mark>컴퓨팅 노드(레플리카) 수 증가로 병렬화</mark>(BigQuery·JSON Lines 입력은 노드에 자동 배분, 거의 선형 단축. CSV는 자동 분할 ✕). 1건씩 온라인 전송(느려짐)·건수 삭감(요건 위반)·타임아웃 연장(시간 그대로)은 오답. <mark>단일 리전 장애</mark>에도 추론 유지 → 엔드포인트·Model Registry는 리전 리소스이므로 <mark>여러 리전에 엔드포인트 배치 + 장애 시 전환</mark>(아티팩트는 각 리전에서 읽을 수 있는 GCS, 전환 자동화·정기 훈련). 같은 리전 내 영역 분산·레플리카 증설·고성능 머신·재시도는 오답. 배치 추론 결과(BigQuery) <mark>일부 행만 오류</mark> → <mark>오류 행 추출·원인 분석 + 상류 입력 품질 검증 추가</mark>(BigQuery 쿼리·Dataflow를 Pipelines 단계로). 무시(누락)·전체 폐기(과잉)·평균값 채우기(은폐)는 오답</td><td><button class="qref" data-id="226">2세트 Q26</button> <button class="qref" data-id="232">2세트 Q32</button> ✕ <button class="qref" data-id="330">3세트 Q30</button> <button class="qref" data-id="431">4세트 Q31</button> <button class="qref" data-id="432">4세트 Q32</button></td></tr>
    <tr><td>사전 빌드·커스텀 컨테이너로 패키징·서빙(PyTorch, XGBoost)<br><small>ビルド済みコンテナとカスタム コンテナを使用した、さまざまなフレームワーク（PyTorch、XGBoost など）のモデルのパッケージ化とサービング</small></td><td>지원 프레임워크 + 전후처리 없음 → 사전 빌드. 자체 전후처리·미지원 프레임워크 → <mark>커스텀 컨테이너</mark>: 지정 포트(AIP_HTTP_PORT)의 HTTP 서버 + 헬스(AIP_HEALTH_ROUTE)·예측(AIP_PREDICT_ROUTE) 경로 응답. 포트·경로·모델 위치(AIP_STORAGE_URI)는 서빙 기반이 <mark>환경 변수</mark>로 주입 → 컨테이너는 읽기만(같은 이미지를 여러 구성·레플리카에 재사용). 하드코딩·수동 설정 파일·외부 설정 서비스 조회는 오답(외부 서비스는 플랫폼이 모르는 비밀용). 모델은 GCS·이미지 둘 다 가능, GPU 선택. <mark>표준 프레임워크·버전 + 전후처리 없음 + 작업 최소 → 사전 빌드 컨테이너</mark>(PyTorch = TorchServe <code>model.mar</code>, XGBoost = <code>model.bst</code>·<code>joblib</code>·<code>pkl</code>). 커스텀 Dockerfile·ONNX 변환·GKE 자체 구축은 과함</td><td><button class="qref" data-id="26">Q26</button> △ <button class="qref" data-id="35">Q35</button> △ <button class="qref" data-id="426">4세트 Q26</button></td></tr>
    <tr><td>Model Registry에서 모델 정리·버전 관리<br><small>Gemini Enterprise Agent Platform Model Registry でのモデルの整理とバージョン管理</small></td><td>어느 버전이 프로덕션·평가 완료인지 관리 → <mark>Model Registry</mark>: 파생 버전을 한 모델 아래 버전으로 묶고 평가·배포 상태 추적, <mark>별칭(alias)</mark>으로 역할 표시(승격 = 별칭 이동, 참조는 <code>model@production</code>). Artifact Registry는 컨테이너·패키지용, GCS 폴더·Git은 상태 관리 불가. 여러 프로젝트에서 이용 + 실체 한 곳(이중 관리 회피) → <mark>한 프로젝트에서 관리 + 이용 측 서비스 계정에 필요한 IAM 권한 부여</mark>(최소 권한, 환경 분리 유지). 프로젝트별 복사(버전 불일치)·<mark>공개 버킷(allUsers, 무제한 노출)</mark>·프로젝트 통합(환경 분리 희생)은 오답</td><td><button class="qref" data-id="32">Q32</button> <button class="qref" data-id="434">4세트 Q34</button> ✕</td></tr>
    <tr><td>모델 버전 비교용 롤아웃 전략(A/B 테스트, 카나리)<br><small>モデル バージョンを比較するためのモデル ロールアウト戦略（A/B テストやカナリア デプロイなど）の実装</small></td><td>프로덕션 트래픽으로 검증 + 즉시 롤백 → <mark>같은 엔드포인트에 신구 모델 + 트래픽 분할</mark>(카나리: 소량→확대, A/B: 고정 비율 비교, 롤백 = 비율만 되돌림). 배포 해제 후 배포·새 엔드포인트 전면 전환은 검증·롤백 불가. 긴급 롤백 + 다운타임 최소 → <mark>배포된 채 남긴 구 버전으로 트래픽 배분 100%</mark>(URL 그대로, 즉시). 엔드포인트 재작성·재업로드·재학습은 정지·지연. 실제 트래픽 검증 + 새 모델 결과 반환 일절 금지 → <mark>섀도 배포(미러링)</mark>(요청 복제, 결과는 기록만. 엔드포인트 트래픽 분할로는 불가 → LB 미러링·호출 측 복제). 1% 카나리도 반환이라 탈락, 오프라인 평가는 실제 트래픽 아님. 오프라인 정확도↑인데 <mark>비즈니스 지표(클릭률)가 안 오름</mark> → <mark>오프라인 지표와 비즈니스 지표의 대응 + 평가 데이터와 실제 트래픽 차이(대표성·기존 추천의 선택 편향)</mark> 검증, 최종 판단은 A/B 테스트. A/B 테스트 설계 = <mark>이용자 무작위 그룹 배정 + 같은 기간 그룹별 비즈니스 지표 비교</mark>(배정·행동을 BigQuery에 기록, 표본 수·기간 사전 산정). 시간대별·지역별·도입 전후 비교는 다른 요인이 섞여 오답. 모델 크기·GPU·레플리카는 인프라라 무관</td><td><button class="qref" data-id="27">Q27</button> <button class="qref" data-id="235">2세트 Q35</button> <button class="qref" data-id="326">3세트 Q26</button> <button class="qref" data-id="334">3세트 Q34</button> <button class="qref" data-id="335">3세트 Q35</button>(배포 전 검증, 5.1) <button class="qref" data-id="348">3세트 Q48</button>(장애 초동 롤백, 6.2) <button class="qref" data-id="439">4세트 Q39</button></td></tr>
    <tr><td>추론 전처리·후처리<br><small>推論の前処理と後処理のためのソリューションの開発</small></td><td>비즈니스 규칙 점수 보정 같은 후처리 → 커스텀 컨테이너의 예측 경로 안에서 구현. Python만이면 Custom Prediction Routine(preprocess·predict·postprocess). <mark>여러 클라이언트</mark>가 쓰면 전처리·후처리 <b>둘 다</b> 서빙 측에 집약(모델과 같은 버전으로 배포, 스큐 방지). 일부라도 클라이언트로 나누면 오답. 같은 원리로 <mark>앙상블</mark> 서빙 + 운영·갱신 용이 → <mark>모델별 독립 배포 + 서버 측 호출·통합 서비스</mark>(모델 하나만 교체 가능, 평균·가중치 로직 1곳). 1파일 결합(전체 재작성)·클라이언트에서 평균(전 클라이언트 수정)·최고 모델 1개(요건 위반)는 오답. 예상 밖 형식 요청(필드 누락·범위 밖)으로 무의미한 예측 → <mark>서빙 측 입력 검증 + 명시적 오류 반환</mark>(커스텀 컨테이너 preprocess 또는 앞단 Cloud Run, 오류율은 Monitoring 감시). 고정값 반환(오류 은폐)·클라이언트별 검증(편차·누락)·재학습은 오답</td><td><button class="qref" data-id="26">Q26</button> △ <button class="qref" data-id="33">Q33</button> ✕ <button class="qref" data-id="331">3세트 Q31</button> △ <button class="qref" data-id="333">3세트 Q33</button></td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>4.2 オンライン モデル サービングのスケーリング (온라인 서빙 확장)</h2>
  <div class="tbl"><table><thead><tr><th>출제 항목</th><th>핵심 개념·판단 기준</th><th>노트 문제</th></tr></thead><tbody>
    <tr><td>Feature Store로 특징 관리·서빙<br><small>Agent Platform Feature Store を使用した特徴の管理とサービング</small></td><td>온라인 추론에서 특징량을 저지연 조회 → Feature Store <mark>온라인 서빙</mark>(BigQuery 오프라인 원천에서 온라인 스토어로 동기화). 종류: Bigtable 온라인 서빙(대용량), 최적화된 온라인 서빙(초저지연·벡터 검색). 엄격한 응답 예산(예: 100ms) + 학습과 같은 정의 → 온라인 서빙. 요청마다 BigQuery 쿼리(지연 초과)·클라이언트 계산(스큐)·시작 시 전체 메모리 적재(규모·신선도)는 오답. 짧은 시간 윈도 특징(예: 최근 5분 거래 수) + <mark>수 초 신선도</mark> → <mark>스트리밍으로 온라인 스토어 지속 갱신</mark>(Pub/Sub → Dataflow 윈도 집계 → 온라인 스토어, 추론 시 읽기만). 일별 배치는 신선도 ✕, 추론마다 전체 이력 집계는 지연 ✕, 가중치에 포함은 불가. 특징 정의 변경 + 새 정의로 재학습한 모델 반영 → <mark>특징 생성 측과 모델을 짝으로 동시 전환</mark>(또는 신구 특징 병행 제공 + 점진 전환, 특징 버전을 모델 메타데이터에 기록). 모델 먼저·생성 측 먼저 시차 전환(그 기간 스큐)·“모델 자동 적응”은 오답</td><td><button class="qref" data-id="9">Q9</button> <button class="qref" data-id="28">Q28</button> <button class="qref" data-id="329">3세트 Q29</button> △ <button class="qref" data-id="430">4세트 Q30</button></td></tr>
    <tr><td>공개·비공개 엔드포인트에 배포<br><small>パブリック エンドポイントとプライベート エンドポイントへのモデルのデプロイ</small></td><td>인터넷 노출 금지·VPC 안에서만 → <mark>Private Service Connect 프라이빗 엔드포인트</mark>(VPC 내부 IP로만 접근, 트래픽이 인터넷에 안 나감). 퍼블릭 + IAM(인가만)·VPC SC(반출 방지만)는 공개 도달성이 남아 보조 방어. VPC 피어링 방식은 이전 방식. 호출 권한 통제(IAM): 엔드포인트 호출만 허용 → <mark><code>aiplatform.endpoints.predict</code>만 담은 커스텀 역할</mark>(사전 정의 이용자 역할도 배포·삭제 포함). 편집자·관리자 + 운영 규칙·감사 로그, 키 발급만은 오답. 입력·예측(페이로드)을 앱 수정 없이 축적 → <mark>엔드포인트 요청 / 응답 로깅</mark>(샘플링 비율 지정 → BigQuery 테이블). Cloud Monitoring 지표(집계값)·Cloud Audit Logs(누가 언제 호출)는 페이로드 없음, 앱에서 쓰기는 앱 수정. 모델 아티팩트·추론 결과를 <mark>자사 관리 키</mark>로 암호화 → <mark>CMEK</mark>(Cloud KMS 키를 리소스에 지정, 로테이션·비활성화를 자사가 통제, 대상은 저장 데이터). Google 관리 기본 키 + 로그·IAM만·압축은 키 요건 미충족. 누가 언제 어느 엔드포인트에 <mark>관리 작업</mark>을 했나 → <mark>Cloud Audit Logs</mark>(관리 활동 로그는 기본 ON, predict 호출자까지는 데이터 액세스 로그 활성화). Monitoring(집계)·요청/응답 로깅(페이로드)·수작업 기록은 오답. 요청 1건이 수십 MB(고해상도 이미지)로 <mark>전용 엔드포인트로도 페이로드 상한 초과</mark> → <mark>Cloud Storage에 두고 참조(URI)만 요청에 담아 서빙 측(커스텀 컨테이너)에서 읽기</mark>. base64(약 1.3배)·여러 장 묶기·극단 압축(정확도 희생)은 오답</td><td><button class="qref" data-id="29">Q29</button> <button class="qref" data-id="227">2세트 Q27</button> <button class="qref" data-id="228">2세트 Q28</button> <button class="qref" data-id="328">3세트 Q28</button> <button class="qref" data-id="332">3세트 Q32</button> <button class="qref" data-id="428">4세트 Q28</button></td></tr>
    <tr><td>하드웨어 선택(CPU, GPU, TPU, 엣지)<br><small>適切なハードウェア（CPU、GPU、TPU、エッジなど）の選択</small></td><td>네트워크 불안정·오프라인·클라우드 왕복 불가 + 초저지연(예: 50ms) → <mark>엣지 디바이스에 배포해 로컬 추론</mark>(학습은 클라우드, 내보내서 장치에 배포). 클라우드 온라인 엔드포인트·GCS 업로드 + 이벤트 추론은 네트워크 의존이라 오답. 사용률 낮음·큐잉 없음인데 지연 높음 → 딥러닝 추론에 <mark>GPU</mark> 할당(레플리카 증가는 처리량 대책이라 무효). <mark>먼 클라이언트만 느림 = 네트워크 왕복(거리)</mark> → 엔드포인트는 리전 리소스이므로 <mark>가까운 리전에도 배포 + 가까운 쪽 라우팅</mark>(머신 증강 무효, 타임아웃 연장 = 요건 포기, 입찰처럼 입력이 실행 시점에 정해지면 배치 사전 계산 불가)</td><td><button class="qref" data-id="31">Q31</button> ✕ <button class="qref" data-id="34">Q34</button> ✕ <button class="qref" data-id="230">2세트 Q30</button> ✕</td></tr>
    <tr><td>처리량 기반 서빙 백엔드 확장(Agent Platform Inference, 컨테이너 서빙)<br><small>スループットに基づいたサービング バックエンドのスケーリング（Gemini Enterprise Agent Platform Inference、コンテナ化されたサービングなど）</small></td><td>시간대별 변동 트래픽 + 피크 지연 + 유휴 비용 → <mark>최소 레플리카 작게·최대 크게 + 자동 스케일링</mark>(지표: CPU 사용률·GPU 듀티 사이클·요청 수). min = max 고정은 낭비 또는 피크 지연, 야간 삭제·재생성은 재배포 시간·장애 위험. 온라인 엔드포인트는 기본 최소 1노드 상시 과금. 자체 모델 온라인 추론 비용 = <mark>노드 수·종류 × 가동 시간</mark>(요청 수·모델 크기·학습 자원 아님, 유휴에도 최소 레플리카 과금), 관리형 생성 AI API는 토큰 과금. 절감 = 최소 레플리카 재검토·머신 적정화·저빈도 모델 정리. 엔드포인트 <mark>건전성 지속 감시</mark> → 이용자 관점(<mark>오류율·지연 백분위수</mark>·처리량, 증상 감지) + 리소스 관점(<mark>레플리카 수·CPU/가속기 사용률</mark>, 원인 구분). 학습 데이터 행 수·학습 완료 시각·Registry 버전 수는 런타임 상태가 아니라 오답. 요청이 <mark>“상한 도달” 오류</mark>로 거부 → 먼저 <mark>할당량(quota) 현재 값·상한 확인 → 상향 신청</mark>, 할당량 사용률은 Monitoring으로 알림(공유 공개 엔드포인트 = 요청 레이트 할당량, 전용 엔드포인트 = 서빙 CPU·GPU 할당량 + 최대 레플리카). 재시도는 <mark>지수 백오프</mark>만, 간격 없는 재전송(부하 악화)·재학습·엔드포인트 재생성은 오답. 저빈도 소형 모델 다수가 모델마다 최소 1레플리카로 유휴 비용 누적 → <mark>배포 리소스 풀로 같은 VM에 코호스트</mark>(VM 공유, 사전 빌드 컨테이너·같은 이미지 등 제약). 같은 엔드포인트에 여러 모델 = 트래픽 분할용(VM은 모델마다), 머신 고성능화·최대 레플리카↑는 오답. 급증 시 <mark>스케일 아웃 후 처리 가능까지의 지연</mark>(기동·모델 로딩) → <mark>최소 레플리카를 급증 수준으로 미리 ↑</mark>(최대↑는 상한일 뿐, 타임아웃 단축·버전 추가 무관). 요구가 비용이면 최소↓, 기동 지연이면 최소↑. 배포 직후·새 레플리카의 <mark>첫 몇 요청만 느리고 이후 안정</mark> → 계산 그래프 컴파일·라이브러리 지연 로드 같은 <mark>일회성 초기화</mark>(가중치 로드는 헬스 체크 전 완료) → <mark>워밍업 요청</mark>으로 미리 끝내기 또는 최소 레플리카 확보, 확인은 Monitoring 지연 시간 지표. 네트워크 경로·“추론하며 학습”·자동 스케일링은 오답. 스케일링 지표는 <mark>실제 병목</mark>: GPU 추론 → <mark>가속기 듀티 사이클</mark>, CPU 추론 → CPU 사용률, 대기열 지배 → 레플리카당 요청 수(디스크·모델 크기·모델 수는 부하 아님). <mark>지연 vs 처리량 구분</mark>: 작은 요청 대량 + 처리량↑ → <mark>요청 묶기(배칭, 가속기 병렬성)</mark> + <mark>레플리카↑(수평 확장)</mark>. 레플리카↑는 지연엔 대개 무효지만 처리량엔 유효. 모델·입력 확대는 처리량↓, 타임아웃 연장은 무관</td><td><button class="qref" data-id="30">Q30</button> <button class="qref" data-id="229">2세트 Q29</button> <button class="qref" data-id="231">2세트 Q31</button> <button class="qref" data-id="233">2세트 Q33</button> △ <button class="qref" data-id="234">2세트 Q34</button> ✕ <button class="qref" data-id="427">4세트 Q27</button> △ <button class="qref" data-id="429">4세트 Q29</button> <button class="qref" data-id="433">4세트 Q33</button> ✕ <button class="qref" data-id="435">4세트 Q35</button> ✕</td></tr>
    <tr><td>프로덕션 학습·서빙용 모델 튜닝<br><small>本番環境でのトレーニングとサービングのための ML モデルのチューニング</small></td><td>정확도 저하 최소로 추론 지연 단축 → <mark>양자화</mark>(float32 → float16·int8, 계산량·메모리 대역 감소). 같은 계열: 지식 증류, 가지치기. 해상도·레이어 수 증가는 계산량이 늘어 지연 악화. 같은 입력이 반복 + <mark>결정적 모델</mark> → <mark>입력을 키로 예측 결과 캐시</mark>(히트 시 추론 생략, 모델 갱신 시 무효화). 레플리카↑(반복 그대로·비용↑)·경량화(1건당만 개선)·타임아웃 단축(실패 증가)은 원인 미대응</td><td><button class="qref" data-id="34">Q34</button> ✕ <button class="qref" data-id="327">3세트 Q27</button></td></tr>
  </tbody></table></div>
</section>
`
},
{
  id: "s5",
  title: "5. ML 파이프라인 자동화·오케스트레이션 (18%)",
  updated: "2026-12-11",
  related: [25, 36, 37, 38, 39, 40, 41, 42, 43, 44, 236, 237, 238, 239, 240, 241, 242, 243, 244, 335, 336, 337, 338, 339, 340, 341, 342, 343, 344, 432, 436, 437, 438, 439, 440, 441, 442, 443, 444],
  html: `
<section>
  <h2>0. 이 섹션</h2>
  <p><b>ML パイプラインの自動化とオーケストレーション</b>(시험 내용의 약 18%). 문제를 반영할 때마다 아래 표의 “핵심 개념·판단 기준”을 채우고 노트 문제를 링크합니다.</p>
  <div class="tbl"><table><thead><tr><th>세트</th><th>문제 수</th><th>오답</th><th>찍음</th></tr></thead><tbody>
    <tr><td>1세트</td><td>10</td><td>0</td><td>0</td></tr>
    <tr><td>2세트</td><td>9</td><td>1</td><td>2</td></tr>
    <tr><td>3세트</td><td>10</td><td>0</td><td>0</td></tr>
    <tr><td>4세트</td><td>10</td><td>1</td><td>1</td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>5.1 エンドツーエンドの ML パイプラインの開発 (엔드투엔드 ML 파이프라인 개발)</h2>
  <div class="tbl"><table><thead><tr><th>출제 항목</th><th>핵심 개념·판단 기준</th><th>노트 문제</th></tr></thead><tbody>
    <tr><td>데이터·모델 검증<br><small>データとモデルの検証</small></td><td>학습 <b>전</b> 새 데이터의 스키마(타입·범주 허용 값)·통계(분포) 이탈 → <mark>파이프라인 데이터 검증 단계</mark>에서 참조 스키마·기준 통계와 비교해 실패(TFDV: StatisticsGen → SchemaGen → ExampleValidator). 학습 <b>후</b> 배포 전 = 모델 검증(기준 모델보다 나은가). 학습 후 평가로만 거르기·서빙 측 검증·수동 SQL은 오답. 열화 모델 절대 금지 + 자동 판단 → <mark>같은 테스트 데이터로 현행 모델과 비교해 웃돌 때만 배포하는 조건 분기</mark>(KFP <code>dsl.If</code>, 통과 시 Model Registry 등록 → Endpoints). 무조건 배포·배포 후 롤백·다음 날 육안 확인은 게이트 없음. TFX 컴포넌트: 데이터 통계·스키마 이탈 검출 = <mark>StatisticsGen + ExampleValidator</mark>(SchemaGen이 스키마 추론), 모델 품질 = Evaluator, 서빙 동작 = InfraValidator(이름에 Validator가 있어도 데이터 검증 아님). 순서: ExampleGen → StatisticsGen → SchemaGen → ExampleValidator → Transform → Trainer → Evaluator → InfraValidator → Pusher. 프로덕션 반영 전 자동 검증 2관점 → <mark>품질 게이트(공통 테스트 데이터 지표가 기준 충족)</mark> + <mark>동작 검증(서빙 환경에서 로드·응답)</mark>. 학습 GPU 사용률·파일 크기·학습 시간은 품질과 무관. 역할 구분: <mark>데이터 검증 = 학습 전·입력 데이터 품질(스키마·통계)</mark>, <mark>모델 검증 = 학습 후·성능·타당성(지표 기준·현행 대비·공정성·서빙 동작)</mark>. 순서 반대·추론 시에만·같은 처리는 오답. 배치 추론에서 일부 행만 오류(입력 형식 오류·결측) → 오류 행 원인 분석 후 <mark>상류 입력 품질 검증 단계</mark>(BigQuery 쿼리·Dataflow)를 파이프라인에 추가해 재발 방지</td><td><button class="qref" data-id="42">Q42</button> <button class="qref" data-id="236">2세트 Q36</button> <button class="qref" data-id="240">2세트 Q40</button> ✕ <button class="qref" data-id="335">3세트 Q35</button> <button class="qref" data-id="341">3세트 Q41</button> <button class="qref" data-id="432">4세트 Q32</button>(4.1)</td></tr>
    <tr><td>파이프라인 구축·오케스트레이션(Agent Platform Pipelines, Managed Service for Apache Airflow, Ray on Agent Platform)<br><small>マネージド サービスまたは非マネージド サービスを使用し、テンプレートまたはカスタム ソリューションから行うパイプラインの構築とオーケストレーション（Agent Platform Pipelines、Managed Service for Apache Airflow、Ray on Gemini Enterprise Agent Platform など）</small></td><td>Pipelines = ML 워크플로(KFP·TFX), Airflow = 일반 작업 스케줄링, <mark>Ray on Agent Platform</mark> = 관리형 Ray 클러스터(Python 분산 계산·강화 학습·분산 학습, 기존 Ray 코드 그대로). <mark>KFP SDK 정의 + 서버리스·클러스터 관리 회피 → Agent Platform Pipelines</mark>(단계별 아티팩트·캐시·ML Metadata 리니지). 재학습 입력 BigQuery 테이블이 매번 바뀌어 과거 실행의 데이터 특정 불가 → <mark>실행 시점 테이블 스냅샷 + 참조를 ML Metadata 아티팩트로 기록</mark>(리니지로 추적·같은 조건 재현). 사람이 테이블 이름 입력·입력 갱신 중지(재학습 의미 상실)·로그로 추측은 오답. 컴포넌트 세분성: 전부 1개로 묶으면 <mark>단계별 캐시·실패 단계 재실행·리니지 기록 상실</mark>(변경마다 전체 재실행, 단계별 GPU 지정도 못 살림). 너무 잘게는 기동 오버헤드 → 의미 있는 단위로 분할. 행 수 상한·GPU 불가·실행 불가는 오답. 규제 환경에서 파이프라인 데이터의 <mark>승인된 경계 밖 반출 금지</mark> → <mark>VPC Service Controls 서비스 경계</mark>(자격 증명 유출 시에도 경계 밖 API 복사 차단). 감사 로그 사후 대응·서비스 계정 권한 확대·암호화만은 오답. 감사: 프로덕션 모델별 생성 실행·데이터·코드 목록 → <mark>파이프라인이 기록한 ML Metadata 계보 조회 → 리포트 자동 생성</mark>. 담당자 보고·모델 파일 분석·과금 명세는 증적 불가로 오답. GKE에 Kubeflow 직접 설치는 기존 GKE 자산이 있을 때만(Q22), 단일 스크립트·VM cron은 오답. <mark>기존 Airflow DAG 자산 + ML 단계 추가 → Managed Service for Apache Airflow DAG에 ML 태스크</mark>(KFP로 전면 재작성·Scheduler 자작·Dataflow는 오답, Airflow에서 Pipelines 호출 조합 가능). 원칙: 기존 자산에 맞춘다. 입력·코드가 같은 단계가 매번 실행 → <mark>실행 캐시 활성화</mark>(기본 활성, 캐시 키 = 입력 + 컴포넌트 사양 + 파이프라인 이름, <code>enable_caching=False</code> 제거·태스크 단위 <code>set_caching_options</code>). 머신 증강·수동 실행·단일 컴포넌트 통합은 오답. 같은 절차를 여러 프로젝트에서 경로·하이퍼파라미터만 바꿔 재사용 → <mark>파이프라인 파라미터화 + 1회 컴파일</mark>(Artifact Registry에 템플릿 등록·버전 관리, 실행 시 <code>parameter_values</code>로 값만 교체). 프로젝트별 복사·하드코딩·데이터 통합은 오답. 컴포넌트 이미지를 가변 태그(<code>:latest</code>)로 참조해 결과가 갑자기 바뀜 → <mark>다이제스트(<code>@sha256</code>) 또는 덮어쓰지 않는 고정 버전 태그</mark>로 참조(2세트 Q10 재현성과 같은 원리). 매번 재빌드·최신 태그 통일·로그 보존 연장은 오답. 같은 원리로 requirements <mark>범위 지정</mark> 의존 라이브러리가 마이너 업데이트되어 실패 → <mark>엄격한 버전 고정 + 업데이트는 명시적 변경</mark>(Cloud Build 빌드·테스트 후 반영). 재시도(비호환은 매번 실패)·requirements 삭제·매번 최신 업데이트는 오답. 외부 API 일시 오류로 가끔 실패(재실행하면 성공) → <mark>해당 태스크에 재시도 횟수 + 백오프</mark>(KFP <code>set_retry</code>, Airflow <code>retries</code>), 항구 결함은 알림. 전체 재실행·수동화·시간대 이동은 오답. 실행 권한: <mark>파이프라인 전용 서비스 계정 + 필요 권한만 + 특정 버킷·데이터셋 단위 부여</mark>(기본 Compute Engine SA·소유자·개인 계정은 오답). 컴포넌트 간 데이터셋·모델 전달 + 계보 → <mark>입출력을 아티팩트로 선언</mark>(<code>Input[Dataset]</code>·<code>Output[Model]</code>, 실행별 고유 위치 + ML Metadata 자동 기록). 고정 경로·표준 출력 로그·base64 파라미터는 오답. 실행 시 조건(데이터 양 임곗값 등)으로 단계 실행/생략 → <mark>파이프라인 정의에 조건 분기(KFP <code>dsl.If</code>)</mark>(앞 단계 출력으로 전환, 불필요 단계는 컨테이너 기동 자체 회피, 그래프에 분기 표시). 컨테이너 내부 판정 후 즉시 종료(기동 비용·가시성 ✕)·파이프라인 2종 수동 선택·항상 실행은 오답. 단계마다 필요한 리소스가 다름(데이터 준비 CPU, 학습 GPU) + 비용 억제 → <mark>컴포넌트(태스크)별 머신·액셀러레이터 지정</mark>(<code>set_accelerator_type</code>·<code>set_cpu_limit</code> 등, 머신 유형 직접 지정은 커스텀 학습 작업으로 실행). 전체 GPU(낭비)·전체 CPU(부족)·파이프라인 분할 + 수동 기동은 오답. 여러 <mark>팀</mark>이 비슷한 파이프라인을 따로 구현 + 표준화·재사용 → <mark>검증된 공통 컴포넌트·파이프라인을 템플릿으로 공개</mark>(Artifact Registry KFP 저장소), 각 팀이 참조·조합. 거대 통합(유지보수↓)·기반 팀 집중 + 티켓(병목)·공유 회의(중복 그대로)는 오답. <mark>특징 파이프라인과 학습 파이프라인 분리</mark>의 이점 → 특징을 독립 산출물로 <mark>여러 모델이 재사용 + 각자 다른 빈도로 실행</mark>(특징 일별, 재학습 주별), 책임 분리. 정확도↑·데이터 양↓·실행 시간 “必ず” 단축은 오답</td><td><button class="qref" data-id="25">Q25</button> <button class="qref" data-id="36">Q36</button> <button class="qref" data-id="37">Q37</button> <button class="qref" data-id="41">Q41</button> <button class="qref" data-id="237">2세트 Q37</button> △ <button class="qref" data-id="238">2세트 Q38</button> <button class="qref" data-id="239">2세트 Q39</button> <button class="qref" data-id="242">2세트 Q42</button> <button class="qref" data-id="243">2세트 Q43</button> △ <button class="qref" data-id="336">3세트 Q36</button> <button class="qref" data-id="337">3세트 Q37</button> <button class="qref" data-id="338">3세트 Q38</button> <button class="qref" data-id="339">3세트 Q39</button> <button class="qref" data-id="342">3세트 Q42</button> <button class="qref" data-id="344">3세트 Q44</button> <button class="qref" data-id="436">4세트 Q36</button> <button class="qref" data-id="437">4세트 Q37</button> <button class="qref" data-id="441">4세트 Q41</button> <button class="qref" data-id="442">4세트 Q42</button></td></tr>
    <tr><td>학습·서빙 간 일관된 전처리<br><small>トレーニングとサービングの間で一貫したデータ前処理の保証</small></td><td>학습·서빙 전처리 불일치(예: 결측값 중앙값 vs 0) = 학습-서빙 스큐 → 재발 방지는 <mark>공통 전처리 컴포넌트·변환 정의 공유</mark>(학습에서 계산한 통계·변환을 아티팩트로 저장해 서빙에서 재사용, TFX Transform). 같은 계열: TRANSFORM(Q2), 서빙 측 집약(Q33), Feature Store(Q9·Q28). 값 수정·리뷰 강화·재학습·입력 거부는 구조가 그대로라 오답. 특징 정의 변경 후 과거 2년분 재계산 = <mark>백필(バックフィル)</mark> → <mark>각 시점에 당시 이용 가능했던 정보만</mark>으로 계산(포인트 인 타임, 최신 값 사용은 미래 정보 누수 → 평가 과대·프로덕션 급락). 롤백(옛 정의로 복귀)·카나리(일부 트래픽 선적용)는 다른 개념</td><td><button class="qref" data-id="38">Q38</button> <button class="qref" data-id="438">4세트 Q38</button> △</td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>5.2 モデル再トレーニングの自動化 (모델 재학습 자동화)</h2>
  <div class="tbl"><table><thead><tr><th>출제 항목</th><th>핵심 개념·판단 기준</th><th>노트 문제</th></tr></thead><tbody>
    <tr><td>재학습 정책 결정<br><small>適切な再トレーニング ポリシーの決定</small></td><td>정기 재학습(예: 매주) → Pipelines 스케줄 기능 또는 Cloud Scheduler로 파이프라인 실행(Q36). ETL 뒤에 이어서 재학습 → 기존 Airflow DAG에 태스크 추가(Q37). 분포 변화가 불규칙(계절성·신상품) + 신속 추종 + 비용 최소 → <mark>Model Monitoring 드리프트 감지를 재학습 트리거</mark>(임곗값 초과 → 알림 → Pipelines 실행). 고정 고빈도는 낭비, 불만 후 수동은 뒷북, 갱신 안 함은 열화 방치. 스큐는 재학습으로 안 고쳐짐(Q38). 정기 + 파일 도착 두 계통 → <mark>Cloud Scheduler cron + Eventarc</mark>(GCS 객체 생성 → Cloud Run functions → 파이프라인 실행). 컴포넌트 내 폴링·예약 쿼리·자동 스케일링은 트리거 아님. 학습 데이터 기간: 분포가 시간에 따라 변함 + 주기 → <mark>최근 일정 기간(슬라이딩 윈도우), 길이는 후보별 실험</mark>(짧으면 계절성 손실, 길면 옛 경향 혼입, BigQuery 날짜 파티션으로 후보 전환). 전체 기간 동일 가중치·1주·5년 전만은 오답. 매일 재학습 비용 초과 → <mark>실행 캐시(변화 없는 단계 건너뜀) + 빈도를 비즈니스 요건에 맞게 재검토</mark>(간격↑ 또는 드리프트 기점 이벤트 기반). 전체 GPU·로그 보존 연장·수동 기동은 오답</td><td><button class="qref" data-id="36">Q36</button> <button class="qref" data-id="37">Q37</button> <button class="qref" data-id="39">Q39</button> <button class="qref" data-id="43">Q43</button> <button class="qref" data-id="241">2세트 Q41</button> <button class="qref" data-id="342">3세트 Q42</button></td></tr>
    <tr><td>CI/CD/CT 파이프라인(Cloud Build)으로 모델 배포<br><small>継続的インテグレーション、継続的デリバリー、継続的トレーニング（CI / CD / CT）パイプライン（Cloud Build など）を使用したモデルのデプロイ</small></td><td>코드 푸시 → 자동 테스트·빌드·파이프라인 실행 → <mark>Cloud Build 트리거</mark>(cloudbuild.yaml 단계: 테스트 → 컨테이너 빌드 → Artifact Registry → Pipelines 실행). CI = 코드 변경(Cloud Build), CD = 배포, CT = 데이터·일정 재학습(Pipelines). Scheduler 정시 실행·Pipelines 스케줄·로그 지표는 CI가 아님. <mark>CT 효과 = 새 데이터·열화 감지 기점으로 재학습·검증·배포 자동화</mark>(CI 효과·지연 개선·라벨 데이터 감소와 구분). MLOps 성숙도: 레벨 0 수동 → 1 파이프라인 + CT → 2 파이프라인의 CI/CD. <mark>레벨 0(노트북 수작업·GCS로 모델 인계)의 다음 = 학습·평가·Model Registry 등록을 자동 파이프라인으로</mark>(GPU·프레임워크·인원 증강은 성숙도와 무관). CI의 <mark>ML 고유 테스트</mark> 중 가장 중요 → <mark>특징 생성 로직의 단위 테스트</mark>(대표 입력 → 기대 출력, 학습·서빙 양쪽에 영향 + 조용히 정확도를 깎는 결함 조기 차단). 예측값 완전 일치(확률적이라 불안정)·실행 시간 일치·로그 행 수는 오답. 프로덕션 반영에 <mark>책임자 승인</mark> 필요 + 그 외 자동화 → <mark>검증 통과 모델을 후보로 등록까지 자동 → 승인 게이트 1곳 → 승인 후 반영</mark>(Model Registry 별칭 candidate/production). 전체 수동·사후 승인·반영 후 월별 기록은 오답. 배포 후 비즈니스 효과를 지속 검증하는 구조 → <mark>무작위 그룹 배정 A/B 테스트</mark>(신구 모델 각각 배포, 배정·행동을 BigQuery에 축적해 그룹별 집계). 개발·스테이징·프로덕션의 ML 인프라(IAM·GCS·네트워크)를 동일하게 → <mark>IaC(코드로 정의) + 환경별 값은 파라미터</mark> + 리포지토리 → Cloud Build로 적용(리뷰·이력·승인 일원화). 수작업 재현·담당자 재량·환경 통합은 오답. 자동 배포 후 <mark>검증 통과 모델이 프로덕션에서 문제</mark> → ① <mark>옛 버전을 남긴 단계적 반영 + 지표 악화 시 배분 되돌리기</mark>(엔드포인트 트래픽 분할) ② <mark>결함 재현 테스트를 파이프라인 검증 단계에 추가</mark>(재발 방지). 매일 재학습(같은 검증 경로로 재통과)·수작업 복귀·전 예측 육안 확인은 오답. 파이프라인 <mark>코드 변경</mark>을 단계적으로 검증 → <mark>검증(스테이징) 환경에서 자동 실행 → 통과분만 프로덕션 승격</mark>(Cloud Build 컴파일·테스트 → 템플릿을 Artifact Registry 등록 → 프로덕션이 참조). 프로덕션 직접 반영·리뷰만(실행 검증 없음)·영구 병행 가동(비용 과대)은 오답</td><td><button class="qref" data-id="40">Q40</button> <button class="qref" data-id="44">Q44</button> <button class="qref" data-id="244">2세트 Q44</button> <button class="qref" data-id="340">3세트 Q40</button> <button class="qref" data-id="343">3세트 Q43</button> <button class="qref" data-id="439">4세트 Q39</button>(4.1) <button class="qref" data-id="440">4세트 Q40</button> <button class="qref" data-id="443">4세트 Q43</button> ✕ <button class="qref" data-id="444">4세트 Q44</button></td></tr>
  </tbody></table></div>
</section>
`
},
{
  id: "s6",
  title: "6. AI 솔루션 모니터링 (13%)",
  updated: "2026-12-11",
  related: [45, 46, 47, 48, 49, 50, 228, 245, 246, 247, 248, 249, 250, 345, 346, 347, 348, 349, 350, 445, 446, 447, 448, 449, 450],
  html: `
<section>
  <h2>0. 이 섹션</h2>
  <p><b>AI ソリューションのモニタリング</b>(시험 내용의 약 13%). 문제를 반영할 때마다 아래 표의 “핵심 개념·판단 기준”을 채우고 노트 문제를 링크합니다.</p>
  <div class="tbl"><table><thead><tr><th>세트</th><th>문제 수</th><th>오답</th><th>찍음</th></tr></thead><tbody>
    <tr><td>1세트</td><td>6</td><td>1</td><td>1</td></tr>
    <tr><td>2세트</td><td>6</td><td>2</td><td>0</td></tr>
    <tr><td>3세트</td><td>6</td><td>0</td><td>0</td></tr>
    <tr><td>4세트</td><td>6</td><td>0</td><td>2</td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>6.1 AI ソリューションに対するリスクの特定 (AI 솔루션 위험 식별)</h2>
  <div class="tbl"><table><thead><tr><th>출제 항목</th><th>핵심 개념·판단 기준</th><th>노트 문제</th></tr></thead><tbody>
    <tr><td>보안 도구(정규식, 안전 필터, Model Armor)로 데이터 유출·악성 프롬프트·민감 데이터 공유 방지<br><small>適切なセキュリティ ツール（正規表現、安全フィルタ、Model Armor など）を使用し、データやモデルの意図しない悪用や漏洩（データの引き出し、悪意のあるプロンプト、LLM とのセンシティブ データの共有など）を防ぐ、安全な AI システムの構築</small></td><td>프롬프트 인젝션·탈옥(시스템 프롬프트 무시)·기밀 데이터 유출 → <mark>Model Armor</mark>를 입출력 경로에(프롬프트·응답 실시간 검사: 인젝션·탈옥, Sensitive Data Protection 연동 민감 데이터, 악성 URL, 책임 있는 AI 필터, 모델 독립적). temperature 0·자동 스케일링·로그 저장은 방어 아님. 유해 출력 차단 + 정당한 답변 과잉 차단 회피 → <mark>유해 카테고리별 안전 필터 임곗값 + 실데이터로 오검지·놓침 평가·조정</mark>(전부 최엄격·비활성화 후 사후 대응·문자 수 제한은 오답). 직원이 개인정보를 프롬프트에 붙여넣는 위험 → <mark>모델에 보내기 전 프롬프트 검사 → 차단·비식별화</mark>(Model Armor·Sensitive Data Protection). 약관·주지(비기술), 출력만 마스킹(이미 송신), 로그 월간 감사(사후)는 오답. 사내 문서로 <mark>파인튜닝한 모델</mark>의 프라이버시 위험 = <mark>학습 데이터의 개인정보·기밀이 응답에 나타남(암기·유출)</mark> → 학습 전 Sensitive Data Protection 제거·비식별화 + 출력 Model Armor 차단 + 추출 시도 정기 테스트. 모델 크기·지연·학습 비용은 프라이버시가 아니라 오답</td><td><button class="qref" data-id="47">Q47</button> <button class="qref" data-id="247">2세트 Q47</button> <button class="qref" data-id="248">2세트 Q48</button> <button class="qref" data-id="448">4세트 Q48</button></td></tr>
    <tr><td>책임 있는 AI 준수(편향 모니터링)<br><small>責任ある AI への取り組みへの準拠（バイアスのモニタリングなど）</small></td><td>사람의 기회에 영향(채용·대출 등) → 운영 후에도 <mark>성별·연령 등 속성 그룹 간 예측 결과·오류율 불균형</mark> 감시(합격률·오탐률·미탐률 차이, 슬라이스별 평가). 민감 속성을 빼도 대리 변수로 편향이 남음. 지연·비용·모델 크기는 운영 지표라 오답. 공정성 지표는 <mark>분모</mark>로 판별: 그룹별 “승인된 사람 중 실제 상환 비율” = <mark>정밀도 동등(예측 동등성)</mark>, 승인율 자체 = 인구 통계 동등성, 놓침률 = 기회 균등(재현율). 정의들은 동시 만족 불가 → 용도로 선택. 전체 정답률(음성 포함)·데이터 건수 균형은 다른 것</td><td><button class="qref" data-id="48">Q48</button> △ <button class="qref" data-id="447">4세트 Q47</button> △</td></tr>
    <tr><td>모델 설명 가능성<br><small>Agent Platform におけるモデルの説明可能性（Agent Platform Inference など）</small></td><td>설명은 <mark>상대에 맞춰</mark>: 최종 사용자 → <mark>개별 판정의 이해하기 쉬운 이유</mark>(로컬 특징 기여도를 쉬운 말로, Explainable AI), 감사 부서 → <mark>프로세스 증적</mark>(학습 데이터 출처·평가 결과·공정성 검증 기록, Model Registry·ML Metadata), 개발자 → 기술 상세. 하이퍼파라미터를 사용자에게·CPU 사용률을 감사에게·가중치 그대로 공개는 오답. 기여도 방법은 ML 기초 9장</td><td><button class="qref" data-id="350">3세트 Q50</button></td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>6.2 AI ソリューションのモニタリング、テスト、トラブルシューティング (AI 솔루션 모니터링·테스트·문제 해결)</h2>
  <div class="tbl"><table><thead><tr><th>출제 항목</th><th>핵심 개념·판단 기준</th><th>노트 문제</th></tr></thead><tbody>
    <tr><td>Model Monitoring으로 프로덕션 모델의 지속 평가 지표<br><small>Gemini Enterprise Agent Platform における Model Monitoring の設定と活用による、本番環境モデルの継続評価指標の確立</small></td><td>프로덕션 입력 분포 지속 감시 + 알림 → <mark>Model Monitoring</mark>: 요청·응답 샘플링 → 특징별 분포 계산 → 기준과의 통계적 거리(범주형 L-infinity, 수치형 Jensen-Shannon)가 특징별 임곗값 초과 시 알림(이메일·Cloud Monitoring·Pub/Sub) → 재학습 트리거(Q39). CPU 지표·수동 로그 분석·정기 재학습은 분포 감지 아님. 분석용 입력·예측 축적은 엔드포인트 요청 / 응답 로깅 → BigQuery(<button class="qref" data-id="228">2세트 Q28</button>, 섹션 4로 집계). 정답 라벨이 늦어 정확도 실시간 추적 불가 → <mark>입력 특징량 분포(데이터 드리프트) + 예측 분포(예측 드리프트)</mark>를 라벨 없는 대리 신호로 감시, 임곗값 초과 시 알림·재학습. 지연·오류율·처리량은 서비스 건전성일 뿐. 알림을 확실히 알아차리게 → <mark>알림 채널 여러 개 등록 + 심각도별 정책 분리(긴급만 온콜, 정보성은 채팅·메일)</mark>. 임곗값 극단 하향(오보 → 알림 피로)·메일 1곳·알림 끄고 대시보드는 오답. 특정 조건(야간 촬영 등)에서만 열화, 전체 지표로는 안 보임 → <mark>세그먼트(슬라이스)별 지표 집계·감시</mark>(이미지 모델은 Model Monitoring 표 형식 대상 밖 → 요청/응답 로깅 → BigQuery 세그먼트 집계 → Cloud Monitoring). 전체 지표 빈도↑·버전 비교·지연 감시는 오답. 하루 수억 건 + 감시 비용 과대 → <mark>샘플링 비율 지정</mark>(대표 표본으로 분포 평가, + 중요 특징 한정·실행 빈도 적정화). 감시 끄기·연 1회·건수 적은 특징만은 오답. 수백 특징 전부 알림 → 통지 과다로 중요한 변화가 묻힘 → <mark>예측 기여도 큰 특징으로 감시 한정 + 평상시 변동 폭 실측 기반 특징별 임곗값</mark>. 임곗값 일괄 하향·알림 전부 끄기·전사 메일링 리스트는 오답. 프로덕션 예측에 명백한 이상(긴급) → 초동은 <mark>직전 정상 버전으로 롤백해 영향 멈추기 → 원인 조사 → 항구 대책</mark>(구 버전을 엔드포인트에 남겨 트래픽 배분만 되돌림, 4.1). 가동한 채 조사·재학습(초동엔 느림)·레플리카 증가는 오답. 감시 설계 전체 = <mark>4계층 모두</mark>: 인프라(지연·오류율·사용률, Cloud Monitoring·Logging)·데이터(입력 분포·결측, Model Monitoring)·모델(예측 분포·정확도·공정성)·비즈니스(성과 지표, BigQuery). 층마다 잡는 문제·시점이 달라 인프라만·인프라를 기반 팀에 위임·입력 분포를 상류 책임으로 제외는 오답. 장애 대응 후 <mark>회고</mark> → <mark>개인 책임 추궁 없이(blameless) 검지 지연·검증 누락 같은 구조 과제 도출</mark> → 검증 단계 추가·감시 재검토·절차 개선을 행동 항목으로 기록·추적. 담당자 특정·작업 제한(공유 위축)·기록 없이 종료·임곗값 일률 강화(오보↑)는 오답. 운영 팀용 <mark>Cloud Monitoring 대시보드</mark> → <mark>이용자 영향 핵심 지표(오류율·지연)를 맨 위, 원인 구분 상세는 아래</mark> + <mark>정상 범위·과거 추이 비교 병기</mark>. 전 지표 균등 나열·수치 목록만(추이 안 보임)·월간 리포트 때만 참조는 오답</td><td><button class="qref" data-id="45">Q45</button> <button class="qref" data-id="246">2세트 Q46</button> <button class="qref" data-id="249">2세트 Q49</button> ✕ <button class="qref" data-id="250">2세트 Q50</button> <button class="qref" data-id="345">3세트 Q45</button> <button class="qref" data-id="346">3세트 Q46</button> <button class="qref" data-id="348">3세트 Q48</button> <button class="qref" data-id="445">4세트 Q45</button> △ <button class="qref" data-id="449">4세트 Q49</button> <button class="qref" data-id="450">4세트 Q50</button></td></tr>
    <tr><td>학습-서빙 스큐·데이터 드리프트·콘셉트 드리프트·특징 기여도 드리프트 모니터링<br><small>一般的な問題（トレーニング サービング スキュー、データドリフト、コンセプト ドリフト、特徴アトリビューションのドリフトなど）のモニタリング</small></td><td><mark>스큐 감지</mark> = 기준이 <b>학습 데이터</b> 분포 / <mark>드리프트 감지</mark> = 기준이 <b>이전 기간 프로덕션</b> 분포(학습 데이터 없어도 가능) / 특징 기여도 드리프트 = 특징 기여도 변화. 원인이 전처리 차이면 공통화(Q38), 실제 분포 변화면 재학습(Q39). <mark>콘셉트 드리프트</mark> = 입력 분포는 그대로인데 <b>입력과 정답의 관계 P(y|x)가 변함</b>(예: 경기 후퇴로 같은 속성 고객의 디폴트율 상승) → 입력 분포 감시로는 못 잡고 <b>실측 라벨로 정확도를 계속 평가</b>, 최근 라벨 데이터로 재학습. <mark>특징 기여도 드리프트</mark> = 입력 통계량은 그대로인데 각 특징의 예측 기여 비중(판단 근거)이 바뀜 → 기여도 분포 변화 감시(설명 설정 필요, 표 형식 모델, 라벨 없이 조기 경보). 현상 이름을 물으면 콘셉트 드리프트(Q46), 감시 방법을 물으면 기여도(Q49). <mark>기준선 선택</mark>: 스큐(학습 vs 프로덕션) → <mark>학습 데이터셋</mark>, 드리프트(시간 변화) → 과거 일정 기간 프로덕션. 비교는 입력끼리(테스트 예측 결과 = 출력이라 불가, 합성 데이터 무의미). 예상 밖 범주 값·결측 급증 감지 → 1차 원인은 <mark>상류 데이터 수집·송신 앱의 사양 변경</mark>(배포된 가중치는 운영 중 불변). Dataflow·BigQuery 변경 이력·릴리스 기록을 Cloud Audit Logs와 대조해 기점 특정. 가중치 열화·레플리카·지연은 오답</td><td><button class="qref" data-id="45">Q45</button> <button class="qref" data-id="46">Q46</button> ✕ <button class="qref" data-id="49">Q49</button> <button class="qref" data-id="245">2세트 Q45</button> ✕ <button class="qref" data-id="349">3세트 Q49</button></td></tr>
    <tr><td>생성 AI 모니터링·테스트·평가<br><small>生成 AI ソリューションのモニタリング、テスト、評価</small></td><td>품질 지속 평가·열화 조기 감지 → <mark>오프라인</mark>: 고정 평가 데이터셋(대표 질문 + 평가 관점)으로 정기 자동 평가(Gen AI evaluation service: 계산 지표 + LLM-as-a-judge, Q14) + <mark>온라인</mark>: 사용자 피드백 지표 추적. RAG는 검색 관련성과 근거 충실성을 나눠 봄. 토큰 수·문서 건수·CPU는 내용 지표가 아니라 오답. RAG 응답이 근거에 기반하는지 지속 확인 → <mark>근거 충실성(groundedness)</mark>: 응답 주장과 참조 근거를 대조해 <mark>근거에 없는 주장 비율</mark> 추적(질문·문서·응답을 BigQuery에 축적 → 자동 평가 + 사람 샘플 검토). 글자 수·링크 수·지연·문서 크기는 오답, Model Monitoring은 표 형식용이라 이 용도 불가. Gemini 앱 <mark>비용 예산 초과</mark> 원인 특정·재발 방지 → <mark>기능·이용자·모델 단위 토큰 소비량 집계 + 예산 알림</mark>(usage 토큰 수를 Logging에, Billing 내보내기를 BigQuery에서 대조). 월말 청구액만(늦음)·요청 수만(건수≠토큰)·지연 시간(비용과 비례 안 함)은 오답</td><td><button class="qref" data-id="50">Q50</button> <button class="qref" data-id="347">3세트 Q47</button> <button class="qref" data-id="446">4세트 Q46</button></td></tr>
  </tbody></table></div>
</section>
`
},
{
  id: "ml",
  title: "ML 기초 (지표·과적합·불균형·누수 등)",
  updated: "2026-12-11",
  related: [1, 2, 4, 14, 16, 17, 18, 19, 20, 21, 28, 33, 34, 38, 39, 45, 46, 47, 48, 49, 50, 201, 205, 206, 208, 211, 213, 216, 217, 218, 219, 220, 221, 222, 223, 225, 245, 246, 302, 305, 309, 315, 316, 317, 318, 319, 320, 321, 322, 323, 324, 334, 347, 350, 401, 402, 403, 404, 406, 407, 408, 409, 410, 412, 414, 416, 417, 418, 419, 420, 421, 422, 423, 424, 425, 438, 445, 447],
  html: `
<section>
  <h2>0. 이 가이드</h2>
  <p>PMLE는 GCP 서비스 선택 말고도 <b>ML 자체의 판단</b>(지표 선택, 과적합 대응, 불균형 데이터, 데이터 누수 등)을 묻습니다. 1세트 모의고사에는 이 계열이 적었지만 실제 시험에서는 시나리오 속 “판단 근거”로 자주 쓰이므로, 시험에 나오는 수준만 모았습니다. 일본어는 Google 일본어 문서·ML 용어집에서 흔히 쓰는 표기이며, 확인하지 못한 것은 “(확인 필요)”로 표시했습니다.</p>
  <div class="tbl"><table><thead><tr><th>장</th><th>주제</th><th>시험에서 묻는 방식</th></tr></thead><tbody>
    <tr><td>1</td><td>문제 유형 → 모델</td><td>“이 업무에 맞는 모델 유형은?”</td></tr>
    <tr><td>2</td><td>데이터 분할·누수</td><td>“검증 점수는 높은데 프로덕션에서 나쁨, 원인은?”</td></tr>
    <tr><td>3</td><td>특징 엔지니어링</td><td>“범주 수가 많은 특징을 어떻게 표현?”</td></tr>
    <tr><td>4</td><td>평가 지표</td><td>“사기 탐지에서 가장 적합한 지표는?”</td></tr>
    <tr><td>5</td><td>불균형 데이터</td><td>“양성 0.1%, 모델이 전부 음성으로 예측”</td></tr>
    <tr><td>6</td><td>과적합·과소적합</td><td>“학습 손실↓ 검증 손실↑, 대책은?”</td></tr>
    <tr><td>7</td><td>학습 문제 해결</td><td>“손실이 NaN / 진동 / 안 줄어듦”</td></tr>
    <tr><td>8</td><td>튜닝·분산·경량화</td><td>“시도 횟수 최소화”, “칩 하나에 안 들어감”, “지연 단축”</td></tr>
    <tr><td>9</td><td>설명 가능성</td><td>“어떤 특징이 예측에 기여했나”</td></tr>
    <tr><td>10</td><td>스큐·드리프트</td><td>“입력은 그대로인데 정확도 하락”</td></tr>
    <tr><td>11</td><td>생성 AI 기초</td><td>“프롬프트 vs RAG vs 튜닝”, “평가 방법”</td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>1. 문제 유형 → 모델 선택</h2>
  <div class="tbl"><table><thead><tr><th>업무 예</th><th>문제 유형</th><th>대표 모델 / GCP</th></tr></thead><tbody>
    <tr><td>이탈 여부, 사기 여부, 스팸</td><td><mark>이진 분류</mark></td><td>로지스틱 회귀, 부스팅 트리(XGBoost), DNN / BigQuery ML <code>LOGISTIC_REG</code>·<code>BOOSTED_TREE_CLASSIFIER</code>, AutoML 표 형식</td></tr>
    <tr><td>상품 카테고리, 이미지 라벨</td><td>다중 클래스 분류(하나만) / 다중 라벨(여러 개)</td><td>DNN, CNN / AutoML 이미지·텍스트</td></tr>
    <tr><td>가격, 소요 시간</td><td><mark>회귀</mark></td><td>선형 회귀, 부스팅 트리 / BigQuery ML <code>LINEAR_REG</code></td></tr>
    <tr><td>일별 수요·매출</td><td><mark>시계열 예측</mark></td><td>ARIMA, 시계열 DNN / BigQuery ML <code>ARIMA_PLUS</code>(<button class="qref" data-id="1">Q1</button>), TimesFM</td></tr>
    <tr><td>상품 추천</td><td>추천</td><td>행렬 분해, 2타워 모델 / BigQuery ML <code>MATRIX_FACTORIZATION</code></td></tr>
    <tr><td>고객 세그먼트(라벨 없음)</td><td><mark>클러스터링</mark>(비지도)</td><td>k-means / BigQuery ML <code>KMEANS</code>(k를 바꿔 Davies-Bouldin 지수로 비교, <button class="qref" data-id="205">2세트 Q5</button>)</td></tr>
    <tr><td>이상 거래 탐지(라벨 거의 없음)</td><td>이상 탐지</td><td>오토인코더, Isolation Forest / BigQuery ML <code>ML.DETECT_ANOMALIES</code></td></tr>
  </tbody></table></div>
  <p><b>판단 순서</b>: ① 라벨이 있나(지도/비지도) → ② 예측 대상이 범주인가 수치인가(분류/회귀) → ③ 시간 순서가 중요한가(시계열) → ④ 설명이 필요한가(규제 업무면 트리·선형 + 특징 기여도, <button class="qref" data-id="16">Q16</button>). 표 형식 데이터는 <mark>부스팅 트리가 DNN보다 먼저</mark> 검토 대상인 경우가 많습니다. 선형 모델(로지스틱 회귀)은 해석이 쉽지만 비선형 상호작용을 직접 만들어 넣어야 하고, 부스팅 트리는 분기가 “A이고 B이면” 같은 조합을 자동으로 잡습니다 → “非線形な相互作用 + 精度重視”면 <code>BOOSTED_TREE_CLASSIFIER</code>(<button class="qref" data-id="401">4세트 Q1</button> △). BigQuery ML 비지도: <code>KMEANS</code> = 그룹 나누기, <code>PCA</code> = 차원 축소(분산 최대 유지, 시각화·전처리), <code>MATRIX_FACTORIZATION</code> = 추천(<button class="qref" data-id="407">4세트 Q7</button>). 텍스트 분류도 고정 클래스 + 라벨 충분 + 대량·저비용이면 LLM보다 <b>경량 전용 모델</b>이 먼저입니다(<button class="qref" data-id="222">2세트 Q22</button>).</p>
</section>

<section>
  <h2>2. 데이터 분할·데이터 누수</h2>
  <div class="tbl"><table><thead><tr><th>개념</th><th>내용</th><th>시험 포인트</th></tr></thead><tbody>
    <tr><td>학습 / 검증 / 테스트</td><td>학습 = 가중치 학습, 검증 = 하이퍼파라미터·조기 종료 판단, 테스트 = 최종 1회 평가</td><td>테스트 세트로 튜닝하면 성능을 과대평가</td></tr>
    <tr><td><mark>시계열 분할</mark></td><td>과거로 학습, 미래로 검증(무작위 분할 금지)</td><td>무작위로 섞으면 미래 정보가 학습에 섞임. AutoML 표 형식은 기본이 무작위 → 시계열 분할 지정(<button class="qref" data-id="206">2세트 Q6</button> ✕)</td></tr>
    <tr><td>그룹 분할</td><td>같은 사용자·환자의 데이터는 한쪽에만</td><td>같은 사람이 양쪽에 있으면 암기만으로 높은 점수. <b>중복 행</b>도 같은 원리 → 분할 <b>전에</b> 중복 제거(<button class="qref" data-id="315">3세트 Q15</button> △)</td></tr>
    <tr><td>k-겹 교차 검증</td><td>데이터를 k개로 나눠 돌아가며 검증</td><td>데이터가 적어 평가가 분할 방식에 좌우될 때 평가 안정화(평균 ± 표준편차). 불균형이면 <mark>층화 k-겹</mark>. 1회 홀드아웃·테스트 극소·같은 테스트 반복은 무효(<button class="qref" data-id="320">3세트 Q20</button> △)</td></tr>
    <tr><td>샘플링(대규모 데이터 축소)</td><td>무작위 추출 기본, 불균형이면 <mark>층화 샘플링</mark></td><td>추출 후 모집단 대표성 검증(특징 분포 비교). 앞부분만 자르기·목적 변수로 선별은 체계적 편향. 소수 클래스를 늘렸으면 학습 가중치 보정·평가는 원래 비율(<button class="qref" data-id="424">4세트 Q24</button>)</td></tr>
    <tr><td>고정 평가 데이터셋(골든 세트)</td><td>모델 비교용으로 정해 둔 한 벌의 평가 데이터(버전 관리)</td><td>여러 사람·여러 버전의 모델을 <b>같은 잣대</b>로 비교. 사람마다 다른 평가 데이터의 결과를 평균하면 비교 불가, 갱신하면 과거 모델도 재측정(<button class="qref" data-id="412">4세트 Q12</button> ✕)</td></tr>
    <tr><td><mark>데이터 누수</mark>(leakage)</td><td>예측 시점에 알 수 없는 정보가 특징에 들어감</td><td>“검증 정확도가 비정상적으로 높다 / 프로덕션에서 급락” → 누수 의심. 특징 중요도가 열 하나에 몰리면 그 열부터 점검(<button class="qref" data-id="305">3세트 Q5</button> △)</td></tr>
  </tbody></table></div>
  <p><b>누수 전형</b>: ① 정답에서 파생된 특징(“환불 여부”로 “사기 여부” 예측, “해지 절차 완료일”로 “해지” 예측 = <mark>타깃 누수</mark>, <button class="qref" data-id="305">3세트 Q5</button>) ② 미래 정보(예측일 이후 데이터로 만든 집계) ③ 전체 데이터로 정규화·결측값 통계를 계산한 뒤 분할(통계는 <b>학습 데이터로만</b> 계산해 서빙에서도 그대로 사용, <button class="qref" data-id="38">Q38</button>) ④ 계속 갱신되는 특징의 <b>최신값</b>을 과거 라벨에 결합(라벨 시점 값을 붙이는 포인트 인 타임 조회로 방지, <button class="qref" data-id="208">2세트 Q8</button>. 특징 정의 변경 후 과거분 재계산 = <mark>백필</mark>도 각 시점에 당시 알 수 있던 정보만 사용, <button class="qref" data-id="438">4세트 Q38</button> △) ⑤ 중복 행이 학습·평가 양쪽에 들어감(분할 전 중복 제거, <button class="qref" data-id="315">3세트 Q15</button>).</p>
  <p><b>탐색적 데이터 분석(EDA)</b>: 모델링 <b>전에</b> 결측값·이상치·분포 치우침·클래스 비율·목적 변수와의 관계(너무 강하면 누수)·특징 간 상관을 보고 전처리·모델 종류·평가 설계 방침을 정하는 단계. 건너뛰면 누수·불균형을 늦게 발견해 재작업(<button class="qref" data-id="309">3세트 Q9</button>). 하이퍼파라미터 결정은 튜닝 단계, 배포 인프라·지연 목표는 서빙 단계.</p>
</section>

<section>
  <h2>3. 특징 엔지니어링</h2>
  <div class="tbl"><table><thead><tr><th>상황</th><th>기법</th><th>메모</th></tr></thead><tbody>
    <tr><td>수치 범위가 제각각</td><td>정규화(min-max, 0~1) / <mark>표준화</mark>(평균 0·표준편차 1)</td><td>경사 하강 기반 모델(DNN·선형)에 필요, 트리 모델은 불필요</td></tr>
    <tr><td>분포가 한쪽으로 치우침(소득 등)</td><td>로그 변환, 클리핑(이상치 자르기)</td><td>이상치 영향 감소</td></tr>
    <tr><td>수치와 결과가 비선형(나이 등)</td><td>버킷화(구간화)</td><td>BigQuery ML <code>ML.BUCKETIZE</code>·<code>ML.QUANTILE_BUCKETIZE</code></td></tr>
    <tr><td>범주 수가 적음(요일 등)</td><td><mark>원-핫 인코딩</mark></td><td>범주마다 0/1 열</td></tr>
    <tr><td>범주 수가 매우 많음(상품 ID, 우편번호)</td><td><mark>임베딩</mark> / 해싱</td><td>원-핫은 차원 폭발. 임베딩 = 학습되는 저차원 벡터, 해싱 = 고정 개수 버킷(충돌 허용). ID를 수치로 넣기(순서 오해)·상위 N개만 남기기(롱테일 손실)·열 제외는 오답. ID 임베딩은 속성으로 설명 안 되는 상품 고유 성질·함께 팔리는 패턴을 학습(새 상품은 콜드 스타트 → 속성 열 병용, <button class="qref" data-id="410">4세트 Q10</button> △)</td></tr>
    <tr><td>두 특징의 조합이 의미(위도 × 경도)</td><td>교차 특징(feature cross)</td><td>선형 모델에 비선형성 추가. BigQuery ML <code>ML.FEATURE_CROSS</code></td></tr>
    <tr><td>결측값</td><td>중앙값·최빈값 대체 + “결측 여부” 표시 특징</td><td>대체 통계는 학습 데이터 기준(<button class="qref" data-id="38">Q38</button>). 결측이 <b>무작위가 아니고 의미가 있으면</b>(이력 없는 신규 고객) 플래그가 필수 → 평균만 대체하면 기존 고객과 구별 불가, 행 삭제는 세그먼트 손실(<button class="qref" data-id="409">4세트 Q9</button>)</td></tr>
    <tr><td>텍스트</td><td>토큰화 → 임베딩(Embeddings API)</td><td>전처리는 학습·서빙 공통(<button class="qref" data-id="33">Q33</button>)</td></tr>
    <tr><td>특징이 너무 많음(수천 개, 학습 시간·과적합)</td><td><mark>특징 선택</mark>(중요도·상관·L1) / 차원 축소(PCA)</td><td>해석 가능성 필요 → 특징 선택(원래 열 유지). PCA는 원래 특징의 선형 결합이라 성분 의미 설명이 어려움(<button class="qref" data-id="316">3세트 Q16</button>). 선택 기준은 학습 데이터로만 계산</td></tr>
  </tbody></table></div>
  <p>학습과 서빙에서 같은 변환을 쓰는 방법: BigQuery ML <code>TRANSFORM</code>(<button class="qref" data-id="2">Q2</button>), 모델에 전처리 레이어 포함, 파이프라인 공통 컴포넌트(<button class="qref" data-id="38">Q38</button>), Feature Store(<button class="qref" data-id="28">Q28</button>).</p>
</section>

<section>
  <h2>4. 평가 지표</h2>
  <h3>분류: 혼동 행렬</h3>
  <div class="tbl"><table><thead><tr><th></th><th>실제 양성</th><th>실제 음성</th></tr></thead><tbody>
    <tr><td><b>예측 양성</b></td><td>TP(맞게 잡음)</td><td>FP(잘못 경보 = 오탐)</td></tr>
    <tr><td><b>예측 음성</b></td><td>FN(놓침 = 미탐)</td><td>TN</td></tr>
  </tbody></table></div>
  <div class="tbl"><table><thead><tr><th>지표</th><th>식</th><th>중시할 때(업무 예)</th></tr></thead><tbody>
    <tr><td><mark>정밀도</mark>(precision)</td><td>TP / (TP + FP) = 양성이라 한 것 중 진짜 비율</td><td><b>오탐 비용이 클 때</b>: 스팸 필터(정상 메일을 버리면 곤란), 고가의 후속 조치</td></tr>
    <tr><td><mark>재현율</mark>(recall)</td><td>TP / (TP + FN) = 진짜 양성 중 잡은 비율</td><td><b>놓침 비용이 클 때</b>: 암 진단, 사기 탐지, 불량품 검사</td></tr>
    <tr><td>F1 점수</td><td>정밀도·재현율의 조화 평균</td><td>둘 다 균형 있게, 불균형 데이터</td></tr>
    <tr><td>정확도(accuracy)</td><td>(TP + TN) / 전체</td><td>클래스가 균형일 때만. <b>불균형이면 오해 유발</b>(99% 음성이면 전부 음성 예측만으로 99%, <button class="qref" data-id="211">2세트 Q11</button>)</td></tr>
    <tr><td>ROC-AUC</td><td>임곗값 전체에서 TPR vs FPR</td><td>균형 데이터에서 모델 전체 비교</td></tr>
    <tr><td><mark>PR-AUC</mark></td><td>임곗값 전체에서 정밀도 vs 재현율</td><td><b>양성이 드문 불균형 데이터</b>에서 ROC-AUC보다 적합. ROC의 위양성률 FP / (FP + TN)은 TN이 많으면 거의 안 움직여 낙관적, PR은 TN이 식에 없음(<button class="qref" data-id="403">4세트 Q3</button> △)</td></tr>
    <tr><td>로그 손실</td><td>예측 확률의 정확도</td><td>확률 자체를 써야 할 때(보정)</td></tr>
  </tbody></table></div>
  <p><b>임곗값 조정</b>: 분류 모델은 확률을 내고, 임곗값(기본 0.5)을 낮추면 재현율↑·정밀도↓, 높이면 반대. “모델은 그대로 두고 놓침을 줄이고 싶다” → <mark>임곗값을 낮춤</mark>. BigQuery ML에서 임곗값별 재현율·위양성률은 <code>ML.ROC_CURVE</code>로 확인(<button class="qref" data-id="201">2세트 Q1</button>). 오류 비용이 비대칭이면(예: 놓침이 오탐의 10배) <b>기대 비용 = FN × 10 + FP × 1</b>이 최소인 임곗값을 고름(<button class="qref" data-id="213">2세트 Q13</button>).</p>
  <h3>회귀·기타</h3>
  <div class="tbl"><table><thead><tr><th>지표</th><th>특징</th></tr></thead><tbody>
    <tr><td>MAE(평균 절대 오차)</td><td>이상치에 덜 민감, 해석 쉬움(“평균 몇 개 틀림”). <b>손실 함수</b>로도 같음: MSE 손실이 이상치에 끌려가면 <mark>MAE·Huber 손실</mark>(작은 오차는 제곱, 큰 오차는 절댓값처럼)로 변경. 학습률·에포크는 손실 모양을 못 바꿈(<button class="qref" data-id="417">4세트 Q17</button> △)</td></tr>
    <tr><td>RMSE(제곱근 평균 제곱 오차)</td><td>큰 오차에 큰 벌점 → 큰 오차를 특히 피하고 싶을 때</td></tr>
    <tr><td>MAPE(평균 절대 백분율 오차)</td><td>규모가 다른 시계열 비교, 실제값 0 근처에서 불안정</td></tr>
    <tr><td>R²</td><td>설명된 분산 비율</td></tr>
    <tr><td>NDCG·MAP</td><td>추천·검색의 순위 품질</td></tr>
    <tr><td>BLEU·ROUGE</td><td>번역·요약의 참조 답변 일치도(생성 AI 계산 지표, <button class="qref" data-id="50">Q50</button>)</td></tr>
  </tbody></table></div>
  <p><b>오프라인 지표 ≠ 비즈니스 지표</b>: 오프라인 정확도·NDCG가 높아도 클릭률·매출이 안 오를 수 있음. 원인은 ① 최적화한 지표가 비즈니스 성과와 대응하지 않음(“어차피 살 상품”을 맞히면 정확도만↑) ② 평가 데이터가 실제 트래픽을 대표하지 않음(과거 로그에 <mark>기존 추천이 만든 선택 편향</mark>). 인프라(모델 크기·GPU·레플리카)는 무관. 최종 판단은 <mark>A/B 테스트</mark>로 비즈니스 지표 비교(<button class="qref" data-id="334">3세트 Q34</button>).</p>
</section>

<section>
  <h2>5. 불균형 데이터</h2>
  <p>양성이 극히 적은 데이터(사기 0.1% 등)에서는 모델이 “전부 음성”만 예측해도 정확도가 높아 보입니다.</p>
  <div class="tbl"><table><thead><tr><th>대책</th><th>내용</th><th>주의</th></tr></thead><tbody>
    <tr><td>지표 변경</td><td>정확도 대신 <mark>PR-AUC·재현율·F1</mark></td><td>첫 번째로 할 일(<button class="qref" data-id="211">2세트 Q11</button>). AutoML 표 형식은 최적화 목표를 PR-AUC 최대화로(기본값은 ROC-AUC, <button class="qref" data-id="403">4세트 Q3</button> △)</td></tr>
    <tr><td><mark>클래스 가중치</mark></td><td>소수 클래스 오류에 큰 벌점(BigQuery ML <code>AUTO_CLASS_WEIGHTS=TRUE</code>)</td><td>데이터를 바꾸지 않아 간단</td></tr>
    <tr><td>다운샘플링 + 가중치 보정</td><td>다수 클래스를 줄이고, 줄인 만큼 가중치를 키움</td><td>학습 시간 단축</td></tr>
    <tr><td>업샘플링·SMOTE</td><td>소수 클래스를 복제·합성</td><td>과적합 위험, <b>학습 데이터에만</b> 적용(검증·테스트는 원래 분포)</td></tr>
    <tr><td>임곗값 조정</td><td>4장 참고</td><td>업무 비용에 맞춤</td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>6. 과적합·과소적합</h2>
  <p><b>손실(loss)</b> = 예측이 정답에서 얼마나 틀렸는지를 나타내는 숫자(작을수록 좋음). 학습은 손실을 줄이도록 가중치를 고치는 반복이고, <b>학습 손실</b>은 학습 데이터에서의 손실, <b>검증 손실</b>은 처음 보는 검증 데이터에서의 손실(= 진짜 실력)입니다. 둘의 움직임(학습 곡선)으로 아래처럼 진단합니다. 쉬운 비유와 그림은 <button class="qref" data-id="216">2세트 Q16</button>의 “먼저 알아둘 개념” 참고.</p>
  <div class="tbl"><table><thead><tr><th>증상(학습 곡선)</th><th>진단</th><th>대책</th></tr></thead><tbody>
    <tr><td>학습 손실↓, <b>검증 손실↑</b>(차이가 벌어짐, <button class="qref" data-id="216">2세트 Q16</button>)</td><td><mark>과적합</mark>(분산 큼)</td><td>데이터 추가·데이터 증강, <mark>정규화(L1·L2)</mark>, <mark>드롭아웃</mark>, <mark>조기 종료</mark>, 모델 축소, 특징 줄이기</td></tr>
    <tr><td>학습·검증 손실 <b>둘 다 높음</b></td><td><mark>과소적합</mark>(편향 큼)</td><td>모델 키우기(층·노드), 특징 추가·교차 특징, 정규화 약화, 더 오래 학습</td></tr>
    <tr><td>학습·검증 모두 낮고 비슷</td><td>적정</td><td>—</td></tr>
  </tbody></table></div>
  <div class="tbl"><table><thead><tr><th>정규화</th><th>효과</th></tr></thead><tbody>
    <tr><td>L1(Lasso)</td><td>불필요한 특징의 가중치를 <b>0으로</b> → 특징 선택 효과(희소한 모델)</td></tr>
    <tr><td>L2(Ridge)</td><td>가중치를 전반적으로 작게 → 안정화(0으로 만들지는 않음)</td></tr>
    <tr><td>드롭아웃</td><td>학습 중 무작위로 노드를 꺼서 특정 노드 의존 방지(DNN)</td></tr>
    <tr><td>조기 종료</td><td>검증 손실이 더 안 줄면 학습 중단</td></tr>
  </tbody></table></div>
  <p><b>트리 앙상블과 편향·분산</b>(<button class="qref" data-id="416">4세트 Q16</button> ✕): <mark>배깅</mark>(랜덤 포레스트) = 복원 추출 표본마다 트리를 <b>독립·병렬</b>로 학습해 평균·다수결 → <b>분산↓</b>(과적합 억제). <mark>부스팅</mark>(경사 부스팅·XGBoost·BigQuery ML <code>BOOSTED_TREE_*</code>) = 앞 트리가 틀린 부분을 다음 트리가 <b>순차</b>로 보정해 예측을 더해 감 → <b>편향↓</b>(정확도↑, 트리를 너무 늘리면 과적합 → 학습률·조기 종료). 비유: 배깅 = 여러 의사의 다수결, 부스팅 = 오답 노트 공부. 트리 깊이(랜덤 포레스트는 깊게, 부스팅은 얕게가 관례)는 하이퍼파라미터일 뿐 둘을 나누는 정의가 아님.</p>
</section>

<section>
  <h2>7. 학습 문제 해결</h2>
  <div class="tbl"><table><thead><tr><th>증상</th><th>원인 후보</th><th>대책</th></tr></thead><tbody>
    <tr><td>손실이 <b>진동·발산</b>, NaN</td><td>학습률이 너무 큼, 기울기 폭주, 입력 미정규화</td><td>학습률 낮추기, 기울기 클리핑, 입력 표준화. 기울기가 극단적으로 큼이 확인됨(RNN·깊은 망) → <mark>기울기 클리핑</mark>(노름 상한, <code>clipnorm</code>)이 직접 대책. 층 추가는 증폭 악화, 평가 지표 변경은 학습과 무관(<button class="qref" data-id="418">4세트 Q18</button> △)</td></tr>
    <tr><td>학습 <b>초기에만</b> 발산(이후엔 큰 학습률로 빠르게, 마지막엔 안정시키고 싶음)</td><td>무작위 초기 가중치에서 큰 갱신</td><td><mark>학습률 워밍업 + 감쇠 스케줄</mark>(작게 시작 → 정점 → 코사인·단계 감쇠, <button class="qref" data-id="317">3세트 Q17</button> △). 최대 고정·배치 1·에포크 증가는 무효</td></tr>
    <tr><td>손실이 <b>거의 안 줄어듦</b></td><td>학습률이 너무 작음, 기울기 소실(깊은 망·sigmoid)</td><td>학습률 올리기, ReLU 계열 활성화, 배치 정규화, 잔차 연결</td></tr>
    <tr><td><b>메모리 부족(OOM)</b></td><td>배치가 큼, 데이터를 한 번에 메모리로 읽음</td><td>배치 축소, <code>tf.data</code> 스트리밍(<button class="qref" data-id="17">Q17</button>), <mark>혼합 정밀도</mark>(<button class="qref" data-id="318">3세트 Q18</button> ✕), 더 큰 메모리 가속기, 모델 병렬(<button class="qref" data-id="18">Q18</button>)</td></tr>
    <tr><td>GPU 사용률이 낮음</td><td>입력 파이프라인 병목(I/O)</td><td><code>tf.data</code>의 prefetch·병렬 읽기(샤드 interleave), TFRecord, 데이터를 가까운 리전에. GPU 교체는 무효(<button class="qref" data-id="223">2세트 Q23</button>)</td></tr>
    <tr><td>정확도가 안 오름 + 같은 데이터에 <b>라벨이 사람마다 다름</b></td><td>라벨링 기준이 모호(라벨 노이즈)</td><td><mark>판정 기준을 예시와 함께 명문화 + 작업자 간 일치도 측정</mark>. 라벨 품질이 성능 상한이라 층 추가는 노이즈 과적합, 엇갈린 사례 제외는 경계 사례 손실(<button class="qref" data-id="408">4세트 Q8</button>)</td></tr>
  </tbody></table></div>
  <p>배치 크기: 크면 빠르고 안정적이지만 메모리↑·일반화가 약간 나빠질 수 있음(배치를 키우면 학습률도 함께 키우는 것이 일반적).</p>
</section>

<section>
  <h2>8. 튜닝·분산 학습·경량화</h2>
  <div class="tbl"><table><thead><tr><th>주제</th><th>선택지</th><th>판단</th></tr></thead><tbody>
    <tr><td>하이퍼파라미터 탐색</td><td>그리드 / 랜덤 / <mark>베이즈 최적화</mark></td><td>1회 학습이 비싸고 시도를 줄여야 함 → 베이즈(<button class="qref" data-id="20">Q20</button>). 파라미터가 많으면 그리드는 폭발, 랜덤이 그리드보다 효율적. 같은 시도 수에서 병렬도↑ → 베이즈의 탐색 질↓(<button class="qref" data-id="220">2세트 Q20</button> ✕). 탐색 공간: 학습률·정규화 강도처럼 <b>여러 자릿수</b>에 걸치면 <mark>로그 스케일</mark>(선형이면 후보가 큰 값 쪽에 몰려 0.0001 근처를 거의 안 봄, <button class="qref" data-id="419">4세트 Q19</button> ✕)</td></tr>
    <tr><td>분산 학습</td><td><mark>데이터 병렬</mark> / <mark>모델 병렬</mark></td><td>모델은 칩 하나에 들어감 + 데이터가 많음 → 데이터 병렬. 모델 자체가 안 들어감 → 모델 병렬(<button class="qref" data-id="18">Q18</button>). 데이터 병렬에서 노드 간 기울기 집계 통신이 병목 → Reduction Server(<button class="qref" data-id="217">2세트 Q17</button>). n대 ≠ n배 속도(스케일 효율 실측, 학습률 재조정, <button class="qref" data-id="225">2세트 Q25</button>). 워커 k배 → 실효 배치 k배 → 1에포크 갱신 횟수 1/k → <mark>학습률 약 k배(선형 스케일링) + 워밍업</mark>(<button class="qref" data-id="422">4세트 Q22</button>). 커스텀 트레이닝 구성은 역할별 워커 풀([0] 주 워커 복제본 1, [1] 워커, [2] 파라미터 서버·리듀서, [3] 평가자), 풀마다 머신·복제본 지정(<button class="qref" data-id="324">3세트 Q24</button> ✕)</td></tr>
    <tr><td>가속기</td><td>CPU / GPU / TPU</td><td>행렬 연산 중심·큰 배치·커스텀 연산 없음 → TPU(<button class="qref" data-id="19">Q19</button>)</td></tr>
    <tr><td>학습 메모리·속도</td><td><mark>혼합 정밀도</mark>(float16·bfloat16 + float32)</td><td>GPU 메모리 부족·배치 제한 + 정확도 유지 + 처리량↑ → 혼합 정밀도(메모리 약 ½, Tensor Core·TPU 고속, float16은 손실 스케일링). 배정밀도·층 추가는 메모리↑(<button class="qref" data-id="318">3세트 Q18</button> ✕). <b>학습 메모리 견적</b> = 가중치 + 기울기 + 옵티마이저 상태(Adam은 가중치 2배) + 활성화(배치 비례) = fp32·Adam이면 파라미터당 16바이트 + 활성화(<button class="qref" data-id="423">4세트 Q23</button> △)</td></tr>
    <tr><td>추론 경량화</td><td><mark>양자화</mark> / 지식 증류 / 가지치기</td><td>정확도 손실 최소로 지연 단축 → 양자화(<button class="qref" data-id="34">Q34</button>). 증류 = 큰 모델의 출력(확률 분포)을 교사로 작은 모델 학습 → 고정밀 대형 모델을 정확도 유지하며 작게(<button class="qref" data-id="321">3세트 Q21</button>, 처음부터 작은 모델보다 정확), 가지치기 = 작은 가중치 제거. 실무는 증류 → 양자화 순으로 겹침</td></tr>
    <tr><td>Spot VM 학습</td><td>체크포인트 저장·재개</td><td>중단 가능한 할인 VM이면 가중치 + 옵티마이저 상태를 GCS에 정기 저장(<button class="qref" data-id="218">2세트 Q18</button>). 장시간 분산 학습의 워커 하드웨어 장애도 같은 대책(<button class="qref" data-id="425">4세트 Q25</button>)</td></tr>
    <tr><td>전이 학습</td><td>사전 학습 모델 + 마지막 층만 재학습(미세 조정)</td><td>라벨 데이터가 적을 때 가장 먼저 검토(+ 데이터 증강, <button class="qref" data-id="219">2세트 Q19</button>)</td></tr>
    <tr><td>데이터 증강</td><td>회전·반전·잘라 내기·밝기·대비 변경</td><td>추가 수집 없이 각도·조명 변화에 대한 견고성↑. 약점과 같은 종류의 변환을 학습 데이터에만 적용, 뜻이 바뀌는 변환(6↔9 회전)은 피함. 단순 복제는 새 정보 없음 → 과적합↑(<button class="qref" data-id="319">3세트 Q19</button>)</td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>9. 설명 가능성</h2>
  <div class="tbl"><table><thead><tr><th>구분</th><th>내용</th><th>방법(Agent Platform Explainable AI)</th></tr></thead><tbody>
    <tr><td>특징 기여도(로컬)</td><td>예측 <b>한 건</b>에서 각 특징이 결과를 얼마나 밀었나(거절 사유 설명, <button class="qref" data-id="16">Q16</button>)</td><td><mark>Sampled Shapley</mark>(미분 불가 모델: 트리·앙상블), <mark>Integrated Gradients</mark>(미분 가능 모델: DNN), <mark>XRAI</mark>(이미지 영역). BigQuery ML이면 SQL로 <mark><code>ML.EXPLAIN_PREDICT</code></mark>(행 단위, <button class="qref" data-id="404">4세트 Q4</button> ✕, <code>ML.FEATURE_INFO</code>는 입력 통계라 오답)</td></tr>
    <tr><td>전역 중요도</td><td>모델 <b>전체</b>에서 어떤 특징이 중요한가</td><td>기여도의 평균, 트리 모델의 특징 중요도</td></tr>
    <tr><td>예시 기반 설명</td><td>비슷한 학습 예시를 보여 줌</td><td>Example-based explanations</td></tr>
  </tbody></table></div>
  <p>기여도의 시간 변화를 감시하면 특징 기여도 드리프트(<button class="qref" data-id="49">Q49</button>). 규제 업무에서 “설명 필수”면 해석하기 쉬운 모델 + 기여도가 정답 쪽입니다.</p>
  <p><b>상대별 설명</b>: 최종 사용자 = 개별 판정의 이해하기 쉬운 이유(로컬 기여도), 감사 부서 = 학습 데이터 출처·평가 결과·공정성 검증 기록(프로세스 증적), 개발자 = 기술 상세(하이퍼파라미터·전역 중요도). 가중치 수치·인프라 지표는 설명이 아님(<button class="qref" data-id="350">3세트 Q50</button>).</p>
  <p><b>모델 카드(Model Card)</b>: 모델의 목적·상정 이용 범위·알려진 한계·비권장 사용법 + 학습 데이터 출처·전처리·평가 결과·공정성 검증을 한 문서로. 인수인계·감사·이용자 설명에 공통으로 씀(<button class="qref" data-id="414">4세트 Q14</button>).</p>
  <p><b>공정성 지표</b>(<button class="qref" data-id="447">4세트 Q47</button> △): “~ 중”의 분모로 판별. 그룹별 승인율 = 인구 통계 동등성, 승인된 사람 중 실제 상환 = <mark>정밀도 동등(예측 동등성)</mark>, 실제 상환할 사람 중 승인 = 재현율 동등(기회 균등, 놓침률). 여러 정의는 일반적으로 동시에 만족할 수 없어 용도로 고릅니다(대출 거절 피해가 크면 기회 균등 등).</p>
</section>

<section>
  <h2>10. 스큐·드리프트 한눈에</h2>
  <p>모델은 “입력 x일 때 정답 y” 관계 P(y | x)를 배웁니다. <b>무엇이 바뀌었나</b>로 구분합니다.</p>
  <div class="tbl"><table><thead><tr><th>현상</th><th>바뀐 것</th><th>감지</th><th>대응</th></tr></thead><tbody>
    <tr><td>학습-서빙 스큐</td><td>프로덕션 입력 ≠ 학습 데이터(전처리 차이 등)</td><td>스큐 감지(<button class="qref" data-id="45">Q45</button>), 기준선 = 학습 데이터(<button class="qref" data-id="245">2세트 Q45</button>)</td><td>전처리 공통화(<button class="qref" data-id="38">Q38</button>), 재학습 무효</td></tr>
    <tr><td>데이터 드리프트</td><td>입력 분포 P(x)가 시간에 따라</td><td>드리프트 감지(라벨 불필요), 기준선 = 과거 프로덕션</td><td>재학습(<button class="qref" data-id="39">Q39</button>)</td></tr>
    <tr><td>콘셉트 드리프트</td><td>관계 P(y | x)(같은 입력, 다른 정답)</td><td>실측 라벨로 정확도 평가(<button class="qref" data-id="46">Q46</button>)</td><td>최근 라벨로 재학습</td></tr>
    <tr><td>예측 드리프트</td><td>모델 출력(예측) 분포</td><td>예측 분포 감시(라벨 불필요, 라벨이 늦을 때 입력 분포와 함께 대리 신호, <button class="qref" data-id="246">2세트 Q46</button>)</td><td>원인 조사·재학습</td></tr>
    <tr><td>특징 기여도 드리프트</td><td>각 특징의 예측 기여 비중</td><td>기여도 분포 감시(<button class="qref" data-id="49">Q49</button>)</td><td>원인 조사(조기 경보)</td></tr>
  </tbody></table></div>
  <p><b>감시 4계층</b>(<button class="qref" data-id="445">4세트 Q45</button> △): 인프라(지연·오류율·사용률) → 데이터(입력 분포, 라벨 없이 가장 이른 신호) → 모델(예측 분포·정확도·공정성) → 비즈니스(성과, 가장 늦음). 층마다 잡는 문제와 시점이 달라 모두 감시합니다. 인프라가 정상이어도 모델은 조용히 틀릴 수 있습니다.</p>
</section>

<section>
  <h2>11. 생성 AI 기초</h2>
  <div class="tbl"><table><thead><tr><th>요구</th><th>먼저 검토할 것</th></tr></thead><tbody>
    <tr><td>답변 형식·어조 조정, 예시 몇 개</td><td>프롬프트 설계(시스템 지시, few-shot). 모든 요청에 공통인 방침(정중체·면책 문구) → <mark>시스템 지시</mark>, 방침 변경마다 재학습이 필요한 튜닝은 과대(<button class="qref" data-id="406">4세트 Q6</button>)</td></tr>
    <tr><td>여러 명이 프롬프트를 고쳐 어느 변경이 효과 있었는지 모름</td><td><mark>프롬프트 버전 관리 + 고정 평가 세트로 전후 비교</mark>(모델 비교의 고정 평가 데이터셋과 같은 원리, <button class="qref" data-id="412">4세트 Q12</button>). 감으로 반영·지시 계속 추가·매번 튜닝은 오답(<button class="qref" data-id="420">4세트 Q20</button>)</td></tr>
    <tr><td>실행 시점에 변하는 사내 데이터(재고·주문) 참조·조작</td><td><mark>함수 호출(function calling)</mark>: 함수를 도구로 선언 → 모델이 함수 이름·인수 반환 → <b>앱이</b> 실행 → 결과를 모델에 돌려줌. 정적 사내 문서는 RAG, 공개 최신 정보는 검색 그라운딩, 튜닝·프롬프트 삽입은 변동 못 따라감(<button class="qref" data-id="421">4세트 Q21</button>)</td></tr>
    <tr><td>여러 단계 추론에서 중간을 건너뛰어 오답(튜닝 없이)</td><td><mark>Chain-of-Thought</mark>(단계적 사고 예시·지시). maxOutputTokens↓·temperature↑·프롬프트 축소는 역효과(<button class="qref" data-id="323">3세트 Q23</button>)</td></tr>
    <tr><td>출력을 프로그램이 파싱(정해진 필드의 JSON)하는데 가끔 깨짐</td><td><mark>응답 스키마 지정(구조화 출력)</mark>. “JSON만” 지시·temperature 0은 확률만 올리고, 정규식 추출 + 재시도는 사후 수습(<button class="qref" data-id="402">4세트 Q2</button>)</td></tr>
    <tr><td>최신·사내 지식을 근거로 답변, 출처 표시</td><td><mark>RAG</mark>(검색 증강 생성: 임베딩 → 벡터 검색 → 프롬프트에 삽입). 관련 문서를 못 찾으면 검색 단계(임베딩 모델·청크)를, 찾았는데 답이 나쁘면 생성 단계(프롬프트·모델)를 고침(<button class="qref" data-id="221">2세트 Q21</button> ✕)</td></tr>
    <tr><td>최신 <b>공개</b> 정보(뉴스·제품 발표), 문서 기반 없이 손쉽게</td><td><mark>Google 검색 그라운딩</mark>(검색 결과를 근거로 답 + 출처 링크). 미세 조정·temperature·“사실만” 지시는 모르는 지식을 못 채움(<button class="qref" data-id="302">3세트 Q2</button>)</td></tr>
    <tr><td>고유 서식·전문 용어를 안정적으로, 고품질 입출력 쌍 다수</td><td><mark>지도 미세 조정(SFT)</mark>(<button class="qref" data-id="21">Q21</button>)</td></tr>
    <tr><td>도메인 적응하고 싶지만 전체 파라미터 미세 조정은 비쌈</td><td><mark>PEFT(LoRA)</mark>: 원래 가중치 동결 + 작은 추가 행렬만 학습 → 메모리·시간·저장↓, 어댑터를 도메인별로 교체 가능(<button class="qref" data-id="322">3세트 Q22</button> △)</td></tr>
    <tr><td>같은 긴 문맥을 반복 사용</td><td>컨텍스트 캐시(<button class="qref" data-id="4">Q4</button>)</td></tr>
    <tr><td>품질 평가</td><td>평가 데이터셋 + 계산 지표·LLM-as-a-judge(<button class="qref" data-id="14">Q14</button>), 운영 중 사용자 피드백(<button class="qref" data-id="50">Q50</button>)</td></tr>
    <tr><td>프롬프트 인젝션·유출 방지</td><td>Model Armor(<button class="qref" data-id="47">Q47</button>)</td></tr>
  </tbody></table></div>
  <p>생성 파라미터: <b>temperature</b>(높을수록 다양·창의, 낮을수록 일관·결정적), top-p·top-k(후보 단어 범위), 최대 출력 토큰. 사실 정확성이 중요하면 temperature를 낮추지만, <b>보안 대책은 아님</b>(<button class="qref" data-id="47">Q47</button>). 환각(hallucination) 대책은 그라운딩(공개 정보는 Google 검색, 사내 문서는 RAG) + 근거 충실성(groundedness) 평가. 운영 중에는 응답의 주장을 근거와 대조해 <mark>근거에 없는 주장 비율</mark>을 지속 추적(<button class="qref" data-id="347">3세트 Q47</button>).</p>
</section>

<section>
  <h2>12. 일본어 표기</h2>
  <div class="tbl"><table><thead><tr><th>한국어 / 영어</th><th>일본어</th></tr></thead><tbody>
    <tr><td>정밀도 / 재현율 / F1</td><td><mark>適合率</mark> / <mark>再現率</mark> / F1 スコア</td></tr>
    <tr><td>정확도(accuracy)</td><td>正解率(문제집 표기, <button class="qref" data-id="211">2세트 Q11</button>. 문서에 따라 精度)</td></tr>
    <tr><td>PR-AUC / ROC-AUC</td><td>PR 曲線下の面積 / ROC 曲線下の面積</td></tr>
    <tr><td>혼동 행렬</td><td>混同行列</td></tr>
    <tr><td>로그 스케일 / 선형 스케일 / 탐색 공간 / 자릿수</td><td>対数スケール / 線形スケール / 探索空間 / 桁(<button class="qref" data-id="419">4세트 Q19</button>, 正則化の強さ = 정규화 강도)</td></tr>
    <tr><td>기울기 폭주 / 기울기 클리핑 / 기울기 소실 / 역전파 / 순환 신경망</td><td>勾配爆発 / 勾配クリッピング / 勾配消失 / 逆伝播 / 再帰型ニューラル ネットワーク(<button class="qref" data-id="418">4세트 Q18</button>, ノルム = 노름, 閾値 = 임곗값, 発散 = 발산)</td></tr>
    <tr><td>평균 제곱 오차 / 평균 절대 오차 / 이상치 / 강건 / 손실 함수</td><td>平均二乗誤差 / 平均絶対誤差 / 外れ値 / 頑健 / 損失関数(<button class="qref" data-id="417">4세트 Q17</button>, Huber 損失, 引きずられる = 끌려가다)</td></tr>
    <tr><td>배깅 / 부스팅 / 복원 추출 / 다수결 / 순차</td><td>バギング / ブースティング / 復元抽出 / 多数決 / 逐次(<button class="qref" data-id="416">4세트 Q16</button>, 分散 = 분산, バイアス = 편향, 過学習 = 과적합)</td></tr>
    <tr><td>오프라인 지표 / 비즈니스 지표 / 괴리 / 대표성</td><td>オフライン指標 / ビジネス指標 / <mark>乖離</mark> / 代表性(<button class="qref" data-id="334">3세트 Q34</button>, 偏り = 편향, クリック率 = 클릭률)</td></tr>
    <tr><td>위양성 / 위음성</td><td>偽陽性 / 偽陰性(문제집은 誤検知 / 見逃し, <button class="qref" data-id="48">Q48</button>, 取りこぼし = 놓침)</td></tr>
    <tr><td>참양성률 / 위양성률</td><td>真陽性率(= 再現率) / 偽陽性率(<button class="qref" data-id="201">2세트 Q1</button>)</td></tr>
    <tr><td>임곗값 / 기대 비용 / 동작점</td><td>しきい値 / 閾値, 期待コスト, 動作点(<button class="qref" data-id="213">2세트 Q13</button>)</td></tr>
    <tr><td>손실 / 학습 손실 / 검증 손실</td><td>損失 / トレーニング損失 / 検証損失(<button class="qref" data-id="216">2세트 Q16</button>)</td></tr>
    <tr><td>과적합 / 과소적합</td><td><mark>過学習</mark>(문제집 표기, 過剰適合) / 学習不足(확인 필요)</td></tr>
    <tr><td>정규화(regularization)</td><td><mark>正則化</mark>(입력 정규화 normalization = 正規化와 구분)</td></tr>
    <tr><td>드롭아웃 / 조기 종료</td><td>ドロップアウト / 早期終了(문제집 표기, <button class="qref" data-id="216">2세트 Q16</button>. 문서에 따라 早期停止)</td></tr>
    <tr><td>탐색적 데이터 분석 / 결측 / 이상치 / 상관</td><td><mark>探索的データ分析（EDA）</mark> / 欠損 / 外れ値 / 相関(<button class="qref" data-id="309">3세트 Q9</button>. 素性 = 성질, 手戻り = 재작업) / 重複 = 중복, 汎化性能 = 일반화 성능, 過大評価 = 과대평가(<button class="qref" data-id="315">3세트 Q15</button>)</td></tr>
    <tr><td>k-겹 교차 검증 / 홀드아웃 / 층화</td><td>k 分割交差検証 / ホールドアウト / 層化(<button class="qref" data-id="320">3세트 Q20</button>)</td></tr>
    <tr><td>층화 샘플링 / 모집단 / 단순 무작위 추출 / 체계적 편향</td><td>層化サンプリング / 母集団 / 単純無作為抽出 / 系統的な偏り(<button class="qref" data-id="424">4세트 Q24</button>, 逓減 = 체감)</td></tr>
    <tr><td>데이터 누수</td><td>データ漏洩 / リーク(확인 필요, 문제집은 リーク·混入. 타깃 누수 = ターゲット リーク, 목적 변수 = 目的変数, <button class="qref" data-id="305">3세트 Q5</button>)</td></tr>
    <tr><td>시점 조회 / 시점 정합</td><td>ポイントインタイム ルックアップ / 時点整合(<button class="qref" data-id="208">2세트 Q8</button>)</td></tr>
    <tr><td>공정성 관점</td><td>承認率を揃える(인구 통계 동등성) / 陽性と判定した予測の確からしさ(정밀도 동등) / 見逃し率を揃える(기회 균등) — 문제집 표기(<button class="qref" data-id="447">4세트 Q47</button> △)</td></tr>
    <tr><td>백필 / 롤백 / 카나리</td><td>バックフィル(과거분 재계산) / ロールバック / カナリア リリース(<button class="qref" data-id="438">4세트 Q38</button> △)</td></tr>
    <tr><td>시계열 분할 / 무작위 분할</td><td>時系列分割(Chronological split) / ランダム分割(<button class="qref" data-id="206">2세트 Q6</button>)</td></tr>
    <tr><td>교차 검증</td><td>交差検証</td></tr>
    <tr><td>불균형 데이터 / 클래스 가중치</td><td>不均衡データ / クラス重み(문제집 표기, <button class="qref" data-id="211">2세트 Q11</button>) / リサンプリング</td></tr>
    <tr><td>원-핫 인코딩 / 임베딩</td><td>ワンホット エンコーディング / エンベディング(문제집은 埋め込み)</td></tr>
    <tr><td>교차 특징 / 버킷화</td><td>特徴クロス / バケット化(확인 필요)</td></tr>
    <tr><td>학습률 / 기울기 소실</td><td>学習率 / 勾配消失 / ウォームアップ / 減衰 / 発散 / 収束(<button class="qref" data-id="317">3세트 Q17</button>)</td></tr>
    <tr><td>하이퍼파라미터 조정</td><td>ハイパーパラメータ調整(Agent Platform 문서 표기)</td></tr>
    <tr><td>전이 학습 / 미세 조정</td><td>転移学習 / ファインチューニング(チューニング). 事前学習 = 사전 학습, ゼロから = 처음부터(<button class="qref" data-id="219">2세트 Q19</button>)</td></tr>
    <tr><td>양자화 / 지식 증류</td><td>量子化(<button class="qref" data-id="34">Q34</button>) / 知識蒸留(확인 필요)</td></tr>
    <tr><td>환각</td><td>ハルシネーション</td></tr>
    <tr><td>경량 분류기 / 과도한 모델</td><td>軽量な分類器 / 過大なモデル, 表現のゆれ = 표현의 흔들림, 定型タスク = 정형 작업(<button class="qref" data-id="222">2세트 Q22</button>)</td></tr>
  </tbody></table></div>
</section>
`
},
{
  id: "ja",
  title: "일본어 용어집 (시험 표기)",
  updated: "2026-12-11",
  related: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 301, 302, 303, 304, 305, 306, 307, 308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 323, 324, 325, 326, 327, 328, 329, 330, 331, 332, 333, 334, 335, 336, 337, 338, 339, 340, 341, 342, 343, 344, 345, 346, 347, 348, 349, 350, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413, 414, 415, 416, 420, 421, 422, 423, 425, 426, 427, 428, 429, 430, 431, 432, 433, 434, 435, 436, 437, 438, 439, 440, 441, 442, 443, 444, 445, 446, 447, 448, 449, 450],
  html: `
<section>
  <h2>0. 읽는 법</h2>
  <p>이 표의 일본어 표기는 PMLE 일본어 시험 가이드와 Google Cloud 일본어 공식 문서(<code>docs.cloud.google.com/...?hl=ja</code>)에서 확인한 것만 씁니다. 확인하지 못한 표기는 “(확인 필요)”로 표시합니다. 문제를 반영하면서 새 용어를 추가합니다.</p>
  <p>PDE·PCA 노트의 용어집에 BigQuery ML·Feature Store·Model Registry 등의 일본어 표기가 이미 있습니다.</p>
</section>

<section>
  <h2>1. 시험 가이드에 나온 용어</h2>
  <div class="tbl"><table><thead><tr><th>영어</th><th>일본어 시험 표기</th><th>뜻·주의</th></tr></thead><tbody>
    <tr><td class="strong">low-code AI</td><td>ローコード AI ソリューション</td><td>섹션 1 이름. BigQuery ML·AutoML·AI API·기반 모델</td></tr>
    <tr><td class="strong">foundation model</td><td><mark>基盤モデル</mark></td><td>Gemini, Imagen, Veo 등. Model Garden에서 고름. Imagen = 정지 이미지(静止画), Veo = 동영상(短尺動画 = 숏폼), 背景を差し替え = 배경 교체(<button class="qref" data-id="207">2세트 Q7</button>). <mark>マルチモーダル</mark> = 멀티모달, 동영상 이해·요약(<button class="qref" data-id="306">3세트 Q6</button>): 章立て = 장 구성, 要約 = 요약, 文字起こし = 문자 변환(전사), 発話 = 발화, 箇条書き = 글머리 기호</td></tr>
    <tr><td class="strong">fine-tuning / tuning</td><td><mark>ファインチューニング</mark> / チューニング</td><td>“BigQuery を使用した Gemini モデルのファインチューニング”(1.1), 튜닝 시점(3.2). 문제집: <mark>教師ありファインチューニング</mark> = SFT, 入出力ペア, 書式の一貫性 / <mark>パラメータ効率的なファインチューニング</mark> = PEFT, <mark>低ランク適応（LoRA）</mark>, 凍結 = 동결, 事前学習 = 사전 학습, 語彙 = 어휘(<button class="qref" data-id="322">3세트 Q22</button>) / <mark>検索拡張生成（RAG）</mark>(<button class="qref" data-id="21">Q21</button>)</td></tr>
    <tr><td class="strong">transfer learning / data augmentation</td><td><mark>転移学習</mark> / <mark>データ拡張</mark></td><td>소량 이미지 데이터 대책(<button class="qref" data-id="219">2세트 Q19</button> <button class="qref" data-id="319">3세트 Q19</button>). 頑健性 = 견고성, 回転 = 회전, 反転 = 반전, 明度 = 밝기, 切り抜き = 잘라 내기, 撮影角度 = 촬영 각도, 照明条件 = 조명 조건, 単純に複製 = 단순 복제</td></tr>
    <tr><td class="strong">k-fold cross-validation / holdout / stratification</td><td><mark>k 分割交差検証</mark> / ホールドアウト / 層化</td><td>소량 데이터 평가 안정화(<button class="qref" data-id="320">3세트 Q20</button>). 標本 = 표본, 推定値 = 추정치, 分割の仕方に左右 = 분할 방식에 좌우, 信頼性 = 신뢰성</td></tr>
    <tr><td class="strong">grounding / Grounding with Google Search</td><td><mark>グラウンディング</mark> / <mark>Google 検索によるグラウンディング</mark></td><td>검색 결과·자체 데이터를 근거로 답변 생성(<button class="qref" data-id="302">3세트 Q2</button>). 문제집: 最新性 = 최신성, 市場動向 = 시장 동향, ドキュメント基盤 = 문서 기반, 根拠へのリンク = 출처 링크, 再現性 = 재현성</td></tr>
    <tr><td class="strong">feature engineering / feature selection</td><td><mark>特徴量エンジニアリング</mark> / <mark>特徴量選択</mark></td><td>BigQuery ML로 수행(1.1). Feature Store 쪽은 “特徴量の作成と統合”(2.1), “特徴の管理とサービング”(4.2). 해석 가능성 유지하며 줄이기(<button class="qref" data-id="316">3세트 Q16</button>): <mark>次元削減</mark> = 차원 축소, <mark>主成分分析</mark> = 주성분 분석(PCA), 合成変数 = 합성 변수, 累積寄与率 = 누적 기여율, 線形結合 = 선형 결합, 解釈可能性 = 해석 가능성. BigQuery ML 비지도 기법(<button class="qref" data-id="407">4세트 Q7</button>): <mark>教師なし学習</mark> = 비지도 학습, <mark>行列分解</mark> = 행렬 분해(MATRIX_FACTORIZATION), 推薦システム = 추천 시스템, 休日効果 = 휴일 효과, 分散 = 분산, 連続値 = 연속값</td></tr>
    <tr><td class="strong">classification / regression / forecasting / clustering</td><td><mark>分類</mark> / <mark>回帰</mark> / <mark>予測</mark> / <mark>クラスタリング</mark></td><td>주의: 가이드는 시계열 예측(forecasting)과 예측 생성(prediction) 모두 “予測”로 씀 → 문맥으로 구분</td></tr>
    <tr><td class="strong">gradient boosted trees (BOOSTED_TREE_CLASSIFIER)</td><td><mark>勾配ブースティング決定木</mark>(문제집 표기)</td><td>BigQuery ML 모델 이름은 영어 그대로(<button class="qref" data-id="401">4세트 Q1</button>). 非線形な相互作用 = 비선형 상호작용, 二値分類 = 이진 분류, 教師なし = 비지도, 線形回帰 = 선형 회귀, 精度を重視 = 정확도 중시. 배깅과의 차이(<button class="qref" data-id="416">4세트 Q16</button>): <mark>バギング</mark> = 배깅(ランダム フォレスト), <mark>ブースティング</mark> = 부스팅, 復元抽出 = 복원 추출, 多数決 = 다수결, 逐次 = 순차, 並列 = 병렬, 補正 = 보정</td></tr>
    <tr><td class="strong">structured output (response schema)</td><td>構造化された出力(문제집 표기) / 構造化出力(공식 표기 확인 필요)</td><td>Gemini 응답 형식을 JSON スキーマ로 강제(<button class="qref" data-id="402">4세트 Q2</button>). パース = 파싱, 下流のシステム = 하류 시스템, 対症療法 = 대증 요법, 決定的 = 결정적, 形式の揺れ = 형식 흔들림</td></tr>
    <tr><td class="strong">storage class / Object Lifecycle Management</td><td><mark>ストレージ クラス</mark> / <mark>ライフサイクル ルール</mark>(문제집 표기)</td><td>클래스 이름(Standard·Nearline·Coldline·Archive)은 영어 그대로(<button class="qref" data-id="411">4세트 Q11</button>). 低頻度アクセス = 저빈도 접근, 取り出しの費用 = 검색(꺼내기) 비용, 最小保存期間 = 최소 보존 기간, 早期削除 = 조기 삭제, 監査目的 = 감사 목적, 一括で移行 = 일괄 이전</td></tr>
    <tr><td class="strong">labeling guidelines / inter-annotator agreement</td><td><mark>ラベル付け</mark> / 判定基準の明文化 / 作業者間の一致度(문제집 표기)</td><td>라벨 품질 개선(<button class="qref" data-id="408">4세트 Q8</button>). 食い違う = 엇갈리다, ばらつき = 편차, 偏り = 편향, 境界付近 = 경계 부근, 性能上限 = 성능 상한, 作業者 = 작업자</td></tr>
    <tr><td class="strong">fixed evaluation dataset (golden set)</td><td><mark>固定した評価用データセット</mark>(문제집 표기)</td><td>모델 비교 기준 통일(<button class="qref" data-id="412">4세트 Q12</button>). 比較可能性 = 비교 가능성, 公平に = 공정하게, 測り直す = 다시 측정, 担当者 = 담당자, 汎化性能 = 일반화 성능, 分割の差 = 분할 차이. 프롬프트 비교(<button class="qref" data-id="420">4세트 Q20</button>): 評価セット = 평가 세트, バージョン管理 = 버전 관리, 変更前後 = 변경 전후, 定量的 = 정량적, 評価観点 = 평가 관점, 矛盾する指示 = 모순되는 지시</td></tr>
    <tr><td class="strong">system instructions</td><td><mark>システム指示</mark>(문제집 표기)</td><td>Gemini 동작 방침을 사용자 입력과 별도로 설정(<button class="qref" data-id="406">4세트 Q6</button>). 振る舞い = 동작, 丁寧語 = 정중체, 免責事項 = 면책 사항, 注釈 = 주석, 上書き = 덮어쓰기, 後段の処理 = 후단 처리, 連結 = 연결</td></tr>
    <tr><td class="strong">function calling / tools</td><td>関数呼び出し(공식 표기 확인 필요) / <mark>ツール</mark>(문제집: 関数をツールとして定義)</td><td>실행 시점 외부 데이터 조회(<button class="qref" data-id="421">4세트 Q21</button>). 在庫照会 = 재고 조회, 引数 = 인수, 宣言 = 선언, 常に変動 = 항상 변동, 追随 = 따라감, 社内 API = 사내 API</td></tr>
    <tr><td class="strong">optimization objective (AutoML)</td><td><mark>最適化の目標</mark>(문제집 표기)</td><td>AutoML 표 형식 학습 설정(<button class="qref" data-id="403">4세트 Q3</button>). PR 曲線下の面積 = PR-AUC, ROC 曲線下の面積 = ROC-AUC(既定 = 기본값), 陰性が支配的 = 음성이 지배적, 少数派クラス = 소수 클래스, 見逃し = 놓침, 予算ノード時間 = 예산 노드 시간, 二項分類 = 이항(이진) 분류</td></tr>
    <tr><td class="strong">time series forecasting (ARIMA_PLUS)</td><td><mark>時系列予測</mark> / <mark>祝日効果</mark> / <mark>季節性</mark></td><td>BigQuery ML ARIMA_PLUS·ML.FORECAST·holiday_region은 영어 그대로(<button class="qref" data-id="1">Q1</button>). 外れ値 = 이상값, 自己相関 = 자기 상관</td></tr>
    <tr><td class="strong">TRANSFORM clause / binning / feature cross</td><td><mark>TRANSFORM 句</mark> / <mark>ビン分割</mark>(ビニング) / <mark>特徴量クロス</mark></td><td>BigQuery ML 전처리를 모델에 저장(<button class="qref" data-id="2">Q2</button>). 標準化 = 표준화, ワンホット エンコーディング = 원-핫 인코딩</td></tr>
    <tr><td class="strong">Document AI Form Parser / specialized processor</td><td><mark>フォーム パーサー</mark> / <mark>特化型プロセッサ</mark></td><td>사전 학습(事前学習済み) 프로세서, 키-값(キーと値のペア) 추출(<button class="qref" data-id="3">Q3</button>). 帳票 = 서식 문서, 信頼度スコア = 신뢰도 점수</td></tr>
    <tr><td class="strong">BigQuery object table</td><td><mark>オブジェクト テーブル</mark></td><td>Cloud Storage의 비정형 파일(PDF·이미지)을 BigQuery에서 참조(<button class="qref" data-id="3">Q3</button> <button class="qref" data-id="308">3세트 Q8</button>). 非構造化 = 비정형, 取り込まずに = 가져오지 않고, 関連付け = 연관 짓기, 追随 = 추종(따라감), 手作業の同期 = 수작업 동기화</td></tr>
    <tr><td class="strong">exploratory data analysis (EDA)</td><td><mark>探索的データ分析（EDA）</mark></td><td>2.1 “ML 用データの探索と前処理”. 모델링 전 데이터 파악(<button class="qref" data-id="309">3세트 Q9</button>): 素性 = 성질·내력, 欠損 = 결측, 外れ値 = 이상치, 分布の偏り = 분포 치우침, 相関 = 상관, 兆候 = 징후, 手戻り = 재작업. 중복 행(<button class="qref" data-id="315">3세트 Q15</button>): 重複 = 중복, <mark>汎化性能</mark> = 일반화 성능, 過大評価 = 과대평가, スキーマ検証 = 스키마 검증, 妥当性 = 타당성, 偏る = 치우치다. 의미 있는 결측(<button class="qref" data-id="409">4세트 Q9</button>): 欠損かどうかを示すフラグ列 = 결측 플래그 열, 補完値 = 대체값, ランダムに発生 = 무작위 발생, 延滞回数 = 연체 횟수, 新規顧客 = 신규 고객, 丸ごと失われ = 통째로 사라짐</td></tr>
    <tr><td class="strong">context caching</td><td><mark>コンテキスト キャッシュ</mark> / キャッシュ済みトークン</td><td>반복 입력 비용 절감(<button class="qref" data-id="4">Q4</button>). 入力トークン / 出力トークン, 保持時間 = TTL, ストレージ料金. 예측 결과 캐시(<button class="qref" data-id="327">3세트 Q27</button>): 決定的 = 결정적, キャッシュ ヒット = 캐시 히트, 無効化 = 무효화, 重複 = 중복. 비용 감시(<button class="qref" data-id="446">4세트 Q46</button>): <mark>トークン消費量</mark> = 토큰 소비량, 予算のアラート = 예산 알림, 請求額 = 청구액, 月次コスト = 월간 비용, 押し上げる = 끌어올리다, 突き合わせ = 대조, 課金データのエクスポート = 과금 데이터 내보내기</td></tr>
    <tr><td class="strong">open weights / self-deploy</td><td><mark>オープンウェイト</mark> / <mark>セルフデプロイ</mark> / ライセンス条項</td><td>가중치를 받아 자체 호스팅(<button class="qref" data-id="5">Q5</button>). 반대는 マネージド API（Model as a Service）</td></tr>
    <tr><td class="strong">image classification / label detection / AutoML Edge</td><td><mark>画像分類</mark> / <mark>ラベル検出</mark> / AutoML Edge</td><td>ラベル検出 = Vision API 범용 라벨(<button class="qref" data-id="6">Q6</button>). <mark>セーフサーチ検出</mark> = SafeSearch detection, 부적절 콘텐츠(成人向け·暴力的表現) 판정(<button class="qref" data-id="303">3세트 Q3</button>). 開発工数 = 개발 공수, 事前学習済み = 사전 학습된. エッジデバイス, エクスポート, 外観不良 = 외관 불량</td></tr>
    <tr><td class="strong">remote model / supervised · unsupervised learning</td><td><mark>リモートモデル</mark> / <mark>教師あり学習</mark> / 教師なし学習</td><td>BigQuery에서 Gemini 호출(AI.GENERATE_TEXT)(<button class="qref" data-id="7">Q7</button>), 기존 推論エンドポイント를 SQL에서 ML.PREDICT로 호출(<button class="qref" data-id="301">3세트 Q1</button>). 正解ラベル = 정답 라벨, 中立 = 중립. クラスタリング·クラスタ数 = 클러스터 수(k), 連続値 = 연속값, ブースト決定木 = 부스트 결정 트리(<button class="qref" data-id="205">2세트 Q5</button>)</td></tr>
    <tr><td class="strong">unified programming model / window aggregation</td><td><mark>統一プログラミング モデル</mark> / <mark>ウィンドウ集計</mark></td><td>Apache Beam(Dataflow)(<button class="qref" data-id="8">Q8</button> <button class="qref" data-id="214">2세트 Q14</button>). 自動スケーリング, 外部テーブル, パース, 並列 = 병렬, 水平にスケール = 수평 확장, 逐次処理 = 순차 처리, TFRecord = 영어 그대로</td></tr>
    <tr><td class="strong">online serving / centralized management</td><td><mark>オンライン サービング</mark> / <mark>一元管理</mark> / オンライン推論</td><td>Feature Store(<button class="qref" data-id="9">Q9</button> <button class="qref" data-id="28">Q28</button>). マテリアライズド ビュー = 구체화된 뷰, 低レイテンシ = 저지연, オフライン取得 = 학습용 오프라인 조회, 応答予算 = 응답 시간 예산, 鮮度 = 신선도. 스트리밍 특징(<button class="qref" data-id="329">3세트 Q29</button>): <mark>オンライン ストア</mark> = 온라인 스토어, 時間窓 = 시간 윈도, 継続的に更新 = 지속 갱신, 取り込み = 수집, 不正検知 = 부정 탐지. 특징 정의 변경(<button class="qref" data-id="430">4세트 Q30</button>): 特徴量の定義 = 특징량 정의, 生成側 = 생성 측, 整合の取れた組み合わせ = 정합성이 맞는 조합, 同時に切り替える = 동시에 전환, 並行して提供 = 병행 제공, 破綻 = 무너짐</td></tr>
    <tr><td class="strong">deterministic tokenization / pseudonymization / masking</td><td><mark>暗号ベースのトークン化</mark> / <mark>決定的な仮名化</mark> / <mark>マスキング</mark></td><td>문제집 표기(<button class="qref" data-id="10">Q10</button>). 識別子 = 식별자, 参照整合性 = 참조 무결성, 不可逆 = 비가역</td></tr>
    <tr><td class="strong">Private Google Access / VPC Service Controls</td><td><mark>プライベート Google アクセス</mark>(옛 限定公開の Google アクセス, 문제집은 영어) / <mark>サービス境界</mark> / データの持ち出し</td><td>인터넷 금지 노트북(<button class="qref" data-id="11">Q11</button>). 外部 IP, 下り（外向き）通信 = egress, 多層防御 = 다층 방어. 파이프라인 반출 방지(<button class="qref" data-id="441">4세트 Q41</button>): 承認された境界 = 승인된 경계, 持ち出し = 반출, 事後の検出 = 사후 탐지, 認証情報が漏洩 = 인증 정보 유출, 統制 = 통제, 規制の厳しい環境 = 규제가 엄격한 환경</td></tr>
    <tr><td class="strong">mini-batch size / input pipeline / out of memory</td><td><mark>ミニバッチ サイズ</mark> / <mark>入力パイプライン</mark> / 逐次ストリーミング</td><td>학습 OOM 대책(<button class="qref" data-id="17">Q17</button>). 学習率 = 학습률, エポック数 = 에포크 수, ワーカー = 워커. シャード = 샤드, プリフェッチ = 프리페치, 読み込み待ち = 읽기 대기, 使用率 = 사용률(<button class="qref" data-id="223">2세트 Q23</button>). 학습률 스케줄(<button class="qref" data-id="317">3세트 Q17</button>): <mark>ウォームアップ</mark> = 워밍업, <mark>減衰</mark> = 감쇠, 発散 = 발산, 収束 = 수렴, 局所解 = 국소해, 勾配の分散 = 기울기 분산. GPU 메모리 부족(<button class="qref" data-id="318">3세트 Q18</button>): <mark>混合精度トレーニング</mark> = 혼합 정밀도 학습, 浮動小数点 = 부동소수점, 倍精度 = 배정밀도(64비트), 低精度 = 저정밀도(16비트), 活性化 = 활성화, ワーカー プール = 워커 풀, 表現力 = 표현력</td></tr>
    <tr><td class="strong">accelerator / matrix operations / worker pool</td><td><mark>アクセラレータ</mark> / <mark>行列演算</mark> / ワーカー プール</td><td>가속기 선택(<button class="qref" data-id="19">Q19</button>). 高精度な数値計算 = 고정밀 계산, カスタム演算 = 커스텀 연산, 頻繁な分岐 = 잦은 분기</td></tr>
    <tr><td class="strong">batch inference / online endpoint / scheduled query</td><td><mark>バッチ推論</mark>(문서 표기 バッチ予測) / オンライン推論エンドポイント / <mark>スケジュール クエリ</mark></td><td>배포 전략(<button class="qref" data-id="24">Q24</button>). 常時稼働 = 상시 가동, 本番化 = 프로덕션화, アイドル時のコスト = 유휴 비용. Gemini 배치 추론 50% 할인(<button class="qref" data-id="204">2세트 Q4</button>): 割引レート = 할인 요율, 割り当て = 할당량(quota), 一括生成 = 일괄 생성. 입출력 BigQuery 지정(<button class="qref" data-id="226">2세트 Q26</button>): 入力元 = 입력원, 出力先 = 출력 대상, 中間ファイル = 중간 파일, 形式変換 = 형식 변환. BigQuery ML 모델 내보내기 → 엔드포인트(<button class="qref" data-id="304">3세트 Q4</button>): エクスポート = 내보내기, モデル レジストリに登録 = Model Registry 등록, 都度クエリ = 매번 쿼리, マテリアライズド ビュー = 구체화된 뷰(결과 캐시), 対応状況 = 지원 상황. 배치 추론 병렬화(<button class="qref" data-id="330">3세트 Q30</button>): <mark>コンピューティング ノード</mark> = 컴퓨팅 노드, 並列化 = 병렬화, 水平にスケール = 수평 확장, 逐次 = 순차, 分割可能 = 분할 가능, 締め切り = 마감. 부분 실패(<button class="qref" data-id="432">4세트 Q32</button>): 上流 = 상류, 下流 = 하류, 品質検証 = 품질 검증, 再発 = 재발, 抽出 = 추출, 過剰 = 과잉, 根拠のない値 = 근거 없는 값</td></tr>
    <tr><td class="strong">least privilege / custom role / predefined role</td><td><mark>最小権限の原則</mark> / <mark>カスタム ロール</mark> / 事前定義ロール</td><td>엔드포인트 호출 권한(<button class="qref" data-id="227">2세트 Q27</button>): 編集者ロール = Editor, 管理者ロール = Admin, サービス アカウント キー = 서비스 계정 키, 監査ログ = 감사 로그, 認証 / 認可 = 인증 / 인가. 이름이 바뀌어도 IAM 역할 ID는 <code>roles/aiplatform.*</code> 그대로. 파이프라인 SA(<button class="qref" data-id="242">2세트 Q42</button>): 既定の Compute Engine サービス アカウント = 기본 SA, オーナー ロール = 소유자 역할, 責任分界 = 책임 분계, 影響範囲 = 영향 범위, スコープを絞る = 범위를 좁히다. 환경 분리(<button class="qref" data-id="310">3세트 Q10</button>): 開発環境 / 本番環境 = 개발 / 프로덕션, IAM、課金、割り当ての境界 = 프로젝트 경계, 接頭辞 = 접두사, 命名規則 = 명명 규칙, 申請制 = 신청제, 技術的な統制 = 기술적 통제, 漏洩 = 유출</td></tr>
    <tr><td class="strong">data residency / organization policy / resource location restriction</td><td><mark>データ所在地</mark> / <mark>組織のポリシー</mark> / リソース ロケーションの制限</td><td>지역 밖 반출 금지(<button class="qref" data-id="311">3세트 Q11</button>): ロケーション = 위치, 許可された地域 = 허용 지역, 設定漏れ = 설정 누락, 匿名化 = 익명화, マルチリージョン = 멀티 리전, コンプライアンス部門 = 컴플라이언스 부서</td></tr>
    <tr><td class="strong">request-response logging / sampling rate / Cloud Audit Logs</td><td><mark>リクエスト / レスポンス ロギング</mark> / サンプリング レート / Cloud Audit Logs(監査ログ)</td><td>페이로드 축적(<button class="qref" data-id="228">2세트 Q28</button>): ペイロード = 입력·예측 값 자체, 指標 = 지표(집계값), 改修 = 수정, 蓄積 = 축적. 감사 로그는 누가 언제 호출했는지만. 관리 작업 추적(<button class="qref" data-id="332">3세트 Q32</button>): <mark>管理アクティビティ ログ</mark> = 관리 활동 로그(기본 ON), データアクセス ログ = 데이터 액세스 로그(문제집 データアクセス監査ログ, BigQuery는 기본 기록 = 既定で記録, <button class="qref" data-id="415">4세트 Q15</button>: 自己申告 = 자기 신고, 網羅性 = 망라성, 他部門 = 다른 부서, 見直し = 재검토), 監査証跡 = 감사 추적, 実行者 = 실행자, 抜け漏れ = 누락. Model Monitoring 비용(<button class="qref" data-id="345">3세트 Q45</button>): <mark>サンプリング レート</mark> = 샘플링 비율, 標本 = 표본, 代表性 = 대표성, 統計的に十分 = 통계적으로 충분. 알림 과다(<button class="qref" data-id="346">3세트 Q46</button>): <mark>しきい値</mark> = 임곗값, 寄与 = 기여, 埋もれる = 묻히다, 平常時の変動幅 = 평상시 변동 폭, 実測 = 실측, 宛先 = 수신처. 입력 이상 원인(<button class="qref" data-id="349">3세트 Q49</button>): <mark>上流</mark> = 상류, 送信元 = 송신원, 仕様変更 = 사양 변경, 改名 = 이름 변경, 起点 = 기점</td></tr>
    <tr><td class="strong">deployment resource pool / co-hosting</td><td><mark>デプロイ リソース プール</mark> / コホスト(문제집 표기, 공식 문서 표기 확인 필요)</td><td>여러 모델이 같은 VM 공유(<button class="qref" data-id="229">2세트 Q29</button>): アイドル時のコスト = 유휴 비용, レプリカ = 레플리카, 段階的な入れ替え = 단계적 교체</td></tr>
    <tr><td class="strong">p99 latency / round-trip time / region</td><td><mark>99 パーセンタイル</mark> / <mark>ネットワーク往復時間</mark> / リージョン</td><td>멀티 리전 서빙(<button class="qref" data-id="230">2세트 Q30</button>): 遠隔地 = 원격지, 振り分ける = 분배, ロード バランシング = 부하 분산, リアルタイム入札 = 실시간 입찰, 事前計算 = 사전 계산</td></tr>
    <tr><td class="strong">self-host / inference server / service mesh</td><td><mark>セルフホスト</mark> / <mark>推論サーバー</mark> / サービス メッシュ</td><td>GKE 서빙(<button class="qref" data-id="232">2세트 Q32</button>): モデル成果物 = 모델 아티팩트, コンテナ化 = 컨테이너화, ワークロード = 워크로드, マネージド サービング = 관리형 서빙, 責任範囲 = 책임 범위</td></tr>
    <tr><td class="strong">pipeline parameter / template</td><td><mark>パイプライン パラメータ</mark> / パラメータ化 / テンプレート</td><td>파이프라인 재사용(<button class="qref" data-id="237">2세트 Q37</button>): コンパイル = 컴파일, 引数 = 인수, 使い回す = 재사용, 外出し = 밖으로 빼기, 反映漏れ = 반영 누락, 保守性 = 유지보수성. 태스크 재시도(<button class="qref" data-id="239">2세트 Q39</button>): <mark>リトライ</mark> = 재시도, <mark>バックオフ</mark> = 재시도 간격 증가, 一過性 = 일과성(transient), 恒久的な不具合 = 항구적 결함</td></tr>
    <tr><td class="strong">traffic split / canary / rollback</td><td><mark>トラフィック分割</mark> / <mark>カナリア デプロイ</mark> / <mark>切り戻し</mark></td><td>롤아웃 전략(4.1)(<button class="qref" data-id="27">Q27</button>). アンデプロイ = 배포 해제, 本番トラフィック = 프로덕션 트래픽. 긴급 롤백(<button class="qref" data-id="235">2세트 Q35</button>): <mark>トラフィック配分</mark> = 트래픽 배분, ダウンタイム = 다운타임, 不具合 = 결함, デプロイ済み = 배포 완료. 장애 초동(<button class="qref" data-id="348">3세트 Q48</button>): インシデント = 인시던트, <mark>初動</mark> = 초동, 被害が拡大 = 피해 확대, 訓練 = 훈련. 섀도 배포(<button class="qref" data-id="326">3세트 Q26</button>): <mark>シャドー デプロイ</mark> = 섀도 배포, ミラーリング = 미러링, 複製 = 복제, 振り分け = 배분</td></tr>
    <tr><td class="strong">CMEK / Cloud KMS</td><td><mark>顧客管理の暗号鍵（CMEK）</mark> / Cloud KMS</td><td>자사 관리 키로 모델 아티팩트·추론 결과 암호화(4.2)(<button class="qref" data-id="328">3세트 Q28</button>). Google 管理の暗号鍵 = 기본 키, 保存時の暗号化 = 저장 데이터 암호화, ローテーション = 로테이션, 無効化 = 비활성화, 成果物 = 아티팩트</td></tr>
    <tr><td class="strong">ensemble</td><td><mark>アンサンブル</mark></td><td>여러 모델 예측 조합 서빙(4.1)(<button class="qref" data-id="331">3세트 Q31</button>). 統合 = 통합, 差し替え = 교체, 改修 = 수정, 重み付け = 가중치 부여, 一箇所で管理 = 한 곳에서 관리. 서빙 측 입력 검증(<button class="qref" data-id="333">3세트 Q33</button>): <mark>入力の検証</mark> = 입력 검증, 値域 = 값 범위, 逸脱 = 이탈, 呼び出し元 = 호출자, ばらつき = 편차, 明示的なエラー = 명시적 오류</td></tr>
    <tr><td class="strong">industry-specific APIs</td><td><mark>業界固有の API</mark></td><td>Document AI API, Vision API, Translate API. Cloud Translation API(<button class="qref" data-id="203">2세트 Q3</button>): 定型的 = 정형적, 文体調整 = 문체 조정, 対訳データ = 대역 데이터, 系列変換モデル = 시퀀스 변환 모델, 汎用 = 범용. 통화 녹음(<button class="qref" data-id="307">3세트 Q7</button>): Speech-to-Text = 음성 → 글(テキスト化·文字起こし), Text-to-Speech = 音声を合成(반대 방향), <mark>言語検出</mark> = 언어 감지, 話者分離 = 화자 분리(문제집 표기), 句読点の自動付与 = 자동 구두점, 応対 = 응대</td></tr>
    <tr><td class="strong">Model as a Service (MaaS)</td><td>Model Garden の<mark>サービスとしてのモデル</mark></td><td>Model Garden에서 서버 관리 없이 API로 쓰는 모델. 문제집 표기는 マネージド API（Model as a Service）(<button class="qref" data-id="5">Q5</button> <button class="qref" data-id="405">4세트 Q5</button>). 利用量に応じた課金 = 사용량 과금, 試作 = 시제품, 専有リソース = 전용 리소스, 重み = 가중치, 推論サーバー = 추론 서버</td></tr>
    <tr><td class="strong">personally identifiable information (PII)</td><td><mark>個人を特定できる情報 [PII]</mark> / 機密情報</td><td>데이터 프라이버시(2.1). 비식별화는 Sensitive Data Protection. PII 위치 찾기(<button class="qref" data-id="312">3세트 Q12</button>): <mark>検査</mark> = 검사(inspection), 検出器 = 검출기(infoType), 走査 = 스캔, 所在 = 소재(위치), 秘匿化 = 비식별화(문제집 표기), 目視 = 육안, 網羅性 = 망라성, 見落とし = 누락</td></tr>
    <tr><td class="strong">in-memory Python framework</td><td>インメモリ Python フレームワーク</td><td>pandas 등. 작은 데이터 전처리(2.1)</td></tr>
    <tr><td class="strong">notebook / prototyping</td><td><mark>ノートブック</mark> / <mark>プロトタイピング</mark></td><td>Agent Platform Workbench, Colab Enterprise(2.2). Colab Enterprise 문제집 표기: <mark>ランタイム テンプレート</mark>, 組織のポリシー(<button class="qref" data-id="15">Q15</button>). 공동 개발(<button class="qref" data-id="314">3세트 Q14</button>): Git リポジトリ, <mark>プル リクエスト</mark> = 풀 리퀘스트, バージョン管理システム = 버전 관리 시스템, 変更履歴 = 변경 이력, 差分 = 차이(diff), 統合 = 통합(병합), 上書き = 덮어쓰기, 試行錯誤 = 시행착오, 出力を除去 = 출력 제거, 切り出す = 잘라 내다</td></tr>
    <tr><td class="strong">ML experiments (tracking)</td><td><mark>ML テスト</mark>のトラッキングと実行</td><td>가이드 2.3 표기. 여기서 “テスト”는 소프트웨어 테스트가 아니라 <b>실험(experiment)</b>. 문제집은 実験 / 実行(run) / 横並びで比較(<button class="qref" data-id="12">Q12</button>)</td></tr>
    <tr><td class="strong">LLM-as-a-Judge</td><td>LLM-as-a-Judge(영어 그대로)</td><td>LLM이 다른 모델 출력을 채점하는 생성 AI 평가(2.3). 문제집: 評価用のモデル, 採点, 参照回答 = 참조 답변, <mark>根拠への忠実性</mark> = 근거 충실성(groundedness)(<button class="qref" data-id="14">Q14</button>). 6.2 지속 평가: 生成 AI 評価サービス, 評価用データセット, 評価観点, 両輪 = 두 바퀴, 的外れ = 엉뚱함, 妥当性 = 타당성(<button class="qref" data-id="50">Q50</button>). RAG 충실성 감시(<button class="qref" data-id="347">3세트 Q47</button>): <mark>忠実性</mark> = 충실성, 主張 = 주장, 参照元 = 출처, 事実に基づかない生成 = 환각, 引用 = 인용</td></tr>
    <tr><td class="strong">artifact / version / lineage</td><td>アーティファクト / バージョン / <mark>リネージ</mark></td><td>Experiments, ML Metadata로 추적(2.3). 문제집은 データ系譜 = 데이터 계보, 依存関係 = 의존 관계(<button class="qref" data-id="13">Q13</button>). 감사 제출(<button class="qref" data-id="442">4세트 Q42</button>): 系譜を照会 = 계보 조회, 証跡 = 증적, 網羅性 = 망라성, 遡って = 거슬러 올라가, 生成元 = 생성원, 課金明細 = 과금 명세</td></tr>
    <tr><td class="strong">interpretability / explainability</td><td><mark>解釈可能性</mark>(3.1) / <mark>説明可能性</mark>(6.1)</td><td>해석 가능성 = 사람이 이해하기 쉬운 모델을 고르는 문제, 설명 가능성 = 예측 근거(특징 기여도)를 보여 주는 기능. 予測の根拠 = 예측 근거, 各特徴量の寄与 = 특징별 기여, 行単位 = 행 단위, 申込者 = 신청자, 統計量 = 통계량(<button class="qref" data-id="404">4세트 Q4</button>). 문제집: <mark>特徴量アトリビューション</mark>, 勾配ブースティング決定木 = GBDT, 与信スコアリング = 여신 스코어링(<button class="qref" data-id="16">Q16</button>). 상대별 설명(<button class="qref" data-id="350">3세트 Q50</button>): エンドユーザー = 최종 사용자, <mark>監査部門</mark> = 감사 부서, 証跡 = 증적, 出自 = 출처, 公平性の検証 = 공정성 검증. 인수인계(<button class="qref" data-id="414">4세트 Q14</button>): <mark>モデル カード</mark> = 모델 카드, 引き継ぎ = 인계, 既知の限界 = 알려진 한계, 非推奨の使い方 = 비권장 사용법, 利用範囲 = 이용 범위, 認証情報 = 인증 정보, 異動 = 인사이동</td></tr>
    <tr><td class="strong">hyperparameter tuning</td><td><mark>ハイパーパラメータ チューニング</mark></td><td>3.2. 문제집: <mark>ベイズ最適化</mark> / グリッド探索 / ランダム探索, 試行 = trial, 代理モデル = 대리 모델(<button class="qref" data-id="20">Q20</button>). 並列試行数 = 병렬 시도 수, 並列度 = 병렬도, 探索空間 = 탐색 공간, 探索効率 = 탐색 효율(<button class="qref" data-id="220">2세트 Q20</button>)</td></tr>
    <tr><td class="strong">tabular workflows</td><td><mark>表形式ワークフロー</mark></td><td>AutoML 표 형식 학습 파이프라인(3.2)</td></tr>
    <tr><td class="strong">feature importance / target leakage</td><td><mark>特徴量の重要度</mark> / ターゲット リーク(문제집 표기)</td><td>중요도가 突出 = 두드러짐 → 누수 점검(<button class="qref" data-id="305">3세트 Q5</button>). 目的変数 = 목적 변수, 混入 = 혼입, 解約予測 = 해지 예측, 評価が過大 = 과대평가, 精度が崩壊 = 정확도 붕괴. 과거분 재계산(<button class="qref" data-id="438">4세트 Q38</button>): <mark>バックフィル</mark> = 백필, 遡って = 거슬러 올라가, 当時利用可能だった情報 = 당시 알 수 있던 정보(포인트 인 타임), 未来の情報 = 미래 정보, ロールバック = 롤백, カナリア リリース = 카나리 릴리스</td></tr>
    <tr><td class="strong">custom training</td><td>Agent Platform <mark>カスタム トレーニング</mark></td><td>3.2. 분산 학습 조정(<button class="qref" data-id="422">4세트 Q22</button>): <mark>実効バッチ サイズ</mark> = 실효 배치 크기, レプリカ数 = 복제본 수, ワーカー プール = 워커 풀, ウォームアップ = 워밍업, 収束 = 수렴, 据え置く = 그대로 두다, 更新回数 = 갱신 횟수. 학습 메모리 견적(<button class="qref" data-id="423">4세트 Q23</button>): <mark>最適化器の状態</mark> = 옵티마이저 상태, 中間の活性化 = 중간 활성화, 勾配 = 기울기, モーメント = 모멘트, 見積もり = 견적, 浮動小数点 = 부동소수점</td></tr>
    <tr><td class="strong">data parallelism / model parallelism</td><td><mark>データ並列処理</mark> / <mark>モデル並列処理</mark></td><td>분산 학습 전략(3.3). 모델이 안 들어가면 モデル並列(<button class="qref" data-id="18">Q18</button>). 문제집: 層分割 = 층 분할, テンソル分割 = 텐서 분할, ゼロから = 처음부터. Reduction Server(영어 그대로): 勾配の集約 = 기울기 집계, リデューサー ノード = 리듀서 노드, ノード間通信 = 노드 간 통신, 帯域効率 = 대역폭 효율(<button class="qref" data-id="217">2세트 Q17</button>). スケール効率 = 확장 효율, 実効バッチ サイズ = 실효 배치 크기, 実測 = 실측(<button class="qref" data-id="225">2세트 Q25</button>). 워커 풀 구성(<button class="qref" data-id="324">3세트 Q24</button>): <mark>ワーカー プール</mark> = 워커 풀, レプリカ数 = 복제본 수, 主ワーカー = 주 워커(chief), パラメータ サーバー = 파라미터 서버, マシンタイプ = 머신 유형, TPU VM</td></tr>
    <tr><td class="strong">accelerator (GPU, TPU)</td><td><mark>アクセラレータ</mark></td><td>3.3, 4.2</td></tr>
    <tr><td class="strong">Spot VM / checkpoint</td><td>Spot VM / <mark>チェックポイント</mark> / 永続ストレージ</td><td>중단 가능한 할인 VM에서 학습 재개(<button class="qref" data-id="218">2세트 Q18</button>). 中断 = 중단, 再開 = 재개, 復元 = 복원, 最適化器の状態 = 옵티마이저 상태. 분산 학습 장애(<button class="qref" data-id="425">4세트 Q25</button>): 耐障害性 = 내결함성, プリエンプション = 선점, 途中経過 = 중간 경과, 冗長性 = 중복성, 喪失 = 상실</td></tr>
    <tr><td class="strong">quantization / utilization / queuing</td><td><mark>量子化</mark> / <mark>使用率</mark> / キューイング・待ち行列</td><td>추론 지연 대책(<button class="qref" data-id="34">Q34</button>). 計算精度 = 계산 정밀도, 軽量化 = 경량화, メモリ帯域 = 메모리 대역폭, 解像度 = 해상도, 表現力 = 표현력. 경량화(<button class="qref" data-id="321">3세트 Q21</button>): <mark>知識蒸留</mark> = 지식 증류, 教師モデル / 生徒モデル = 교사 / 학생 모델, 教師信号 = 교사 신호, <mark>枝刈り</mark> = 가지치기, 確率分布 = 확률 분포, 間引く = 솎아 내다</td></tr>
    <tr><td class="strong">batch inference / online inference</td><td><mark>バッチ推論</mark> / <mark>オンライン推論</mark></td><td>4.1</td></tr>
    <tr><td class="strong">prebuilt container / custom container</td><td><mark>ビルド済みコンテナ</mark> / <mark>カスタム コンテナ</mark></td><td>4.1. 문제집은 事前ビルド コンテナ. 後処理 = 후처리, ヘルスチェック = 헬스 체크(<button class="qref" data-id="26">Q26</button> <button class="qref" data-id="35">Q35</button>). 依存関係 = 의존 관계, 保守 = 유지보수, 自前で構築 = 직접 구축. 학습에도 사전 빌드 컨테이너(<button class="qref" data-id="224">2세트 Q24</button>): カスタム トレーニング, リクエスト駆動 = 요청 기반. 待ち受ける = 수신 대기, モデル成果物 = 모델 아티팩트, 環境変数 = 환경 변수(AIP_*), ハードコード = 하드코딩, 使い回す = 재사용, レプリカ = 레플리카, サービング基盤 = 서빙 기반(<button class="qref" data-id="426">4세트 Q26</button>)</td></tr>
    <tr><td class="strong">A/B testing / canary deployment</td><td>A/B テスト / <mark>カナリア デプロイ</mark></td><td>모델 롤아웃 전략(4.1). 오프라인 지표와 비즈니스 지표 괴리(<button class="qref" data-id="334">3세트 Q34</button>): オフライン指標 = 오프라인 지표, ビジネス指標 = 비즈니스 지표, 乖離 = 괴리, 代表性 = 대표성, 偏り = 편향, レコメンド = 추천. A/B 설계(<button class="qref" data-id="439">4세트 Q39</button>): <mark>無作為に群へ割り当て</mark> = 무작위 그룹 배정, 群 = 그룹, 同時期 = 같은 시기, 標本数 = 표본 수, 観測期間 = 관측 기간, 季節性 = 계절성, 切り分け = 구분. 검증 누락 대비(<button class="qref" data-id="443">4세트 Q43</button>): 段階的に反映 = 단계적 반영, 配分を戻す = 배분 되돌리기, <mark>切り戻し</mark> = 롤백, すり抜ける = 빠져나가다, 不具合 = 결함, 再現する検証 = 재현 검증, 両輪 = 두 바퀴, 目視 = 육안</td></tr>
    <tr><td class="strong">IaC (Infrastructure as Code)</td><td>Infrastructure as Code / 構成をコードとして定義(문제집 표기)</td><td>5.2. 여러 환경 동일 구성(<button class="qref" data-id="440">4세트 Q40</button>): 開発・ステージング・本番 = 개발·스테이징·프로덕션, 差分 = 차이, パラメータ = 파라미터, 外出し = 밖으로 빼냄, 裁量 = 재량, 温床 = 온상, 一元化 = 일원화. 단계적 검증(<button class="qref" data-id="444">4세트 Q44</button>): 検証用の環境 = 검증용 환경, <mark>昇格</mark> = 승격, 読み合わせ = 함께 읽기(리뷰), 非互換 = 비호환, 恒久的 = 항구적, 並行稼働 = 병행 가동, 常態化 = 일상화</td></tr>
    <tr><td class="strong">pre-processing / post-processing</td><td>推論の<mark>前処理</mark>と<mark>後処理</mark></td><td>4.1. Custom Prediction Routine = 문제집 カスタム推論ルーティン(공식 표기 확인 필요). トークン化 = 토큰화, ロジット = 로짓, 閾値処理 = 임곗값 처리, 集約 = 집약(<button class="qref" data-id="33">Q33</button>)</td></tr>
    <tr><td class="strong">public endpoint / private endpoint</td><td><mark>パブリック エンドポイント</mark> / <mark>プライベート エンドポイント</mark></td><td>4.2. Private Service Connect(영어 그대로)로 VPC 내부 IP에서만 접근(<button class="qref" data-id="29">Q29</button>). 到達可能 = 도달 가능, 認可 = 인가. 페이로드 상한(<button class="qref" data-id="428">4세트 Q28</button>): <mark>専用エンドポイント</mark> = 전용 엔드포인트, 共有のパブリック エンドポイント = 공유 공개 엔드포인트, ペイロードの上限 = 페이로드 상한, 参照 = 참조(gs:// URI), オブジェクト ストレージ = 객체 스토리지, 高解像度 = 고해상도. 리전 장애 대비(<button class="qref" data-id="431">4세트 Q31</button>): 単一リージョンの障害 = 단일 리전 장애, 複数のリージョン = 여러 리전, ゾーン = 영역, 冗長化 = 이중화, 切り替え = 전환, 訓練 = 훈련(전환 연습), リトライ = 재시도</td></tr>
    <tr><td class="strong">min / max replica count / autoscaling</td><td><mark>最小レプリカ数</mark> / <mark>最大レプリカ数</mark> / <mark>自動スケーリング</mark></td><td>엔드포인트 확장(<button class="qref" data-id="30">Q30</button>). 閑散時 = 한산할 때, 縮退 = 축소, アイドル時 = 유휴 시, 可用性 = 가용성. 급증 대비(<button class="qref" data-id="231">2세트 Q31</button>): スケールアウト = 수평 확장. 첫 요청 지연(<button class="qref" data-id="427">4세트 Q27</button>): <mark>ウォームアップ</mark> = 워밍업, 計算グラフ = 계산 그래프, 遅延ロード = 지연 로드, 立ち上がり = 기동, 上乗せ = 더해짐, 一度きり = 일회성. 과금 구조(<button class="qref" data-id="429">4세트 Q29</button>): ノード = 노드, 稼働時間 = 가동 시간, 課金 = 과금, 内訳 = 내역, マシンタイプの適正化 = 머신 유형 적정화, トークン数 = 토큰 수. 건전성 감시(<button class="qref" data-id="433">4세트 Q33</button>): 健全性 = 건전성, エラー率 = 오류율, <mark>パーセンタイル値</mark> = 백분위수 값, スループット = 처리량, 使用率 = 사용률, 逼迫 = 부족(압박), 切り分け = 원인 구분. 상한 오류(<button class="qref" data-id="435">4세트 Q35</button>): <mark>割り当て</mark> = 할당량(quota), 上限に達した = 상한 도달, 引き上げを申請 = 상향 신청, <mark>指数バックオフ</mark> = 지수 백오프, 間隔を空けずに再送 = 간격 없이 재전송, リクエスト レート = 요청 레이트, 立ち上がり遅延 = 기동 지연, 急増 = 급증, 平常時 = 평상시. 스케일링 지표(<button class="qref" data-id="233">2세트 Q33</button>): <mark>デューティ サイクル</mark> = duty cycle(가속기 가동 시간 비율), アクセラレータの使用率 = 가속기 사용률, 待ち行列 = 대기열, ボトルネック = 병목. 처리량(<button class="qref" data-id="234">2세트 Q34</button>): <mark>スループット</mark> = throughput(처리량), 並列性 = 병렬성, 束ねる = 묶다(배칭), 水平にスケール = 수평 확장, 単位時間あたり = 단위 시간당</td></tr>
    <tr><td class="strong">edge</td><td><mark>エッジ</mark> / <mark>エッジ デバイス</mark> / エッジ デプロイ</td><td>하드웨어 선택(4.2). 네트워크 불안정·초저지연 현장 추론(<button class="qref" data-id="31">Q31</button>). 往復 = 왕복, ネットワーク断 = 네트워크 단절, イベント駆動 = 이벤트 기반, ローカルで推論 = 로컬 추론</td></tr>
    <tr><td class="strong">data and model validation</td><td><mark>データとモデルの検証</mark></td><td>5.1. データ検証 = 데이터 검증, 参照スキーマ = 참조 스키마, 統計量 = 통계량, 逸脱 = 이탈, 未知の値 = 미지의 값, 目視 = 육안, 下流 = 하류(<button class="qref" data-id="42">Q42</button>)</td></tr>
    <tr><td class="strong">consistent preprocessing between training and serving</td><td>トレーニングとサービングの間で<mark>一貫したデータ前処理</mark></td><td>5.1. 어긋나면 학습-서빙 스큐</td></tr>
    <tr><td class="strong">retraining policy</td><td><mark>再トレーニング ポリシー</mark></td><td>5.2. 드리프트 감지 기반(<button class="qref" data-id="39">Q39</button>). ドリフト = 드리프트, 検知 = 감지, 追随 = 추종, 閾値 = 임곗값, 後手 = 뒷북, 季節性 = 계절성, イベント駆動 = 이벤트 기반. トリガー 2 系統(<button class="qref" data-id="43">Q43</button>): cron ジョブ, オブジェクト作成イベント(Eventarc), ハンドラ, 宛先 = 대상, ポーリング = 폴링. 데이터 기간(<button class="qref" data-id="241">2세트 Q41</button>): <mark>データ ウィンドウ</mark> = 학습 데이터 기간, <mark>スライディング ウィンドウ</mark> = sliding window, 直近 = 최근, 周期 = 주기, 乖離 = 괴리, 需要予測 = 수요 예측</td></tr>
    <tr><td class="strong">CI / CD / CT</td><td>継続的インテグレーション、継続的デリバリー、<mark>継続的トレーニング（CT）</mark></td><td>5.2. CI/CD 핵심 = Cloud Build(<button class="qref" data-id="40">Q40</button>), CT 효과 = 자동 재학습·배포(<button class="qref" data-id="44">Q44</button>). 成熟度 = 성숙도, 劣化の検知 = 열화 감지, 人手を介さず = 사람 손 없이. トリガー = 트리거, 構成ファイル = 구성 파일, ログベース指標 = 로그 기반 지표, 定時実行 = 정시 실행. 모델 검증 게이트(<button class="qref" data-id="236">2세트 Q36</button>): <mark>条件分岐</mark> = 조건 분기, モデル検証 = 모델 검증, 現行モデル = 현행 모델, 品質のゲート = 품질 게이트, 目視 = 육안. TFX 데이터 검증(<button class="qref" data-id="240">2세트 Q40</button>): 統計量 = 통계량, 逸脱 = 이탈, 異常 = 이상, 突き合わせ = 대조, 欠損 = 결측, 未知のカテゴリ値 = 미지의 범주 값(컴포넌트 이름은 영어 그대로). 성숙도 레벨 0(<button class="qref" data-id="244">2세트 Q44</button>): 手作業 = 수작업, 受け渡し = 인계, 属人性 = 속인성(특정 사람 의존), 再実行可能 = 재실행 가능. 배포 전 검증(<button class="qref" data-id="335">3세트 Q35</button>): <mark>品質のゲート</mark> = 품질 게이트, 動作検証 = 동작 검증, 依存関係 = 의존 관계, 成果物の形式 = 아티팩트 형식, デプロイ可否 = 배포 가부. 조건 분기(<button class="qref" data-id="336">3세트 Q36</button>): 閾値 = 임곗값, 前段 / 後続 = 앞 단계 / 후속, 実行グラフ = 실행 그래프, 二重管理 = 이중 관리, 保守性 = 유지보수성. 태스크별 리소스(<button class="qref" data-id="337">3세트 Q37</button>): <mark>アクセラレータ</mark> = 액셀러레이터, マシンタイプ = 머신 유형, タスク単位 = 태스크 단위, 課金 = 과금, 過剰な分割 = 과잉 분할. 팀 간 재사용(<button class="qref" data-id="338">3세트 Q38</button>): <mark>テンプレート</mark> = 템플릿, 再利用 = 재사용, 標準化 = 표준화, 検証済み = 검증된, 基盤チーム = 기반 팀, 滞留 = 적체, 試行錯誤 = 시행착오. 파이프라인 분리(<button class="qref" data-id="339">3세트 Q39</button>): 特徴量パイプライン = 특징 파이프라인, 責務の明確化 = 책임 명확화, 日次 / 週次 = 일별 / 주별. ML 테스트(<button class="qref" data-id="340">3세트 Q40</button>): <mark>単体テスト</mark> = 단위 테스트, 確率的 = 확률적, 蝕む = 갉아먹다, 捕捉 = 포착. 검증 구분(<button class="qref" data-id="341">3세트 Q41</button>): <mark>データ検証</mark> / <mark>モデル検証</mark> = 데이터 검증 / 모델 검증, 妥当性 = 타당성, 前段 / 後段 = 앞 / 뒤 단계, 劣化 = 열화, 工程 = 공정. 비용 절감(<button class="qref" data-id="342">3세트 Q42</button>): <mark>実行キャッシュ</mark> = 실행 캐시, 頻度の適正化 = 빈도 적정화, イベント駆動 = 이벤트 기반, 実行漏れ = 실행 누락, 属人化 = 속인화. 승인 게이트(<button class="qref" data-id="343">3세트 Q43</button>): <mark>承認</mark> = 승인, 責任者 = 책임자, ガバナンス方針 = 거버넌스 방침, 事後承認 = 사후 승인, 候補 = 후보, 定石 = 정석. 의존성 고정(<button class="qref" data-id="344">3세트 Q44</button>): <mark>恒久対策</mark> = 항구 대책, 範囲指定 = 범위 지정, 厳密に固定 = 엄격히 고정, 非互換 = 비호환, ダイジェスト = 다이제스트, 再現可能 = 재현 가능</td></tr>
    <tr><td class="strong">safety filter / regular expression</td><td><mark>安全フィルタ</mark> / <mark>正規表現</mark></td><td>6.1. Model Armor와 함께. 카테고리별 임곗값 조정(<button class="qref" data-id="247">2세트 Q47</button>): 有害カテゴリ = 유해 카테고리, しきい値 = 임곗값, 過剰ブロック = 과잉 차단, 見逃し = 놓침, 誤検知 = 오검지, 一律 = 일률. 입력 검사(<button class="qref" data-id="248">2세트 Q48</button>): 技術的な統制 = 기술적 통제, <mark>秘匿化</mark> = 비식별화·마스킹, 伏せ字 = 가림 문자, 前段 = 앞단, 補完策 = 보완책, データの引き出し = 데이터 반출</td></tr>
    <tr><td class="strong">prompt injection / jailbreak / data leakage</td><td><mark>プロンプト インジェクション</mark> / <mark>ジェイルブレイク</mark> / 情報漏洩</td><td>Model Armor로 입출력 검사(<button class="qref" data-id="47">Q47</button>). ガードレール = 가드레일, スクリーニング = 걸러냄, データの引き出し = 데이터 빼내기(가이드 6.1), 決定的 = 결정적</td></tr>
    <tr><td class="strong">data exfiltration / malicious prompt</td><td><mark>データの引き出し</mark> / <mark>悪意のあるプロンプト</mark> / センシティブ データの共有</td><td>6.1</td></tr>
    <tr><td class="strong">responsible AI / bias</td><td><mark>責任ある AI</mark> / <mark>バイアス</mark>のモニタリング</td><td>6.1. 公平性 = 공정성, 属性グループ = 속성 그룹, 誤り率 = 오류율, 不均衡 = 불균형, 誤検知率 = 오탐률, 見逃し率 = 미탐률, センシティブな属性 = 민감 속성(<button class="qref" data-id="48">Q48</button>). 공정성 지표(<button class="qref" data-id="447">4세트 Q47</button>): 公平性 = 공정성, 属性グループ = 속성 그룹, 承認率 = 승인율, 陽性と判定 = 양성 판정, 確からしさ = 확실성(정밀도), 見逃し率 = 놓침률(미탐률), 却下 = 거절, 返済 = 상환, 融資審査 = 대출 심사</td></tr>
    <tr><td class="strong">training-serving skew</td><td><mark>トレーニング サービング スキュー</mark></td><td>6.2(PDE 문서 표기는 トレーニング・サービングスキュー, 문제집은 トレーニング / サービング スキュー <button class="qref" data-id="2">Q2</button> <button class="qref" data-id="28">Q28</button> <button class="qref" data-id="38">Q38</button> <button class="qref" data-id="45">Q45</button>). 欠損値 = 결측값, 中央値 = 중앙값, 補完 = 보완(imputation), 一貫性 = 일관성, 単体テスト = 단위 테스트, 根本原因 = 근본 원인. 기준선(<button class="qref" data-id="245">2세트 Q45</button>): <mark>ベースライン</mark> = baseline, 予測ドリフト = 예측 드리프트, 食い違い = 어긋남, 合成データ = 합성 데이터. 라벨 지연(<button class="qref" data-id="246">2세트 Q46</button>): 正解ラベル = 정답 라벨, 予測の分布 = 예측 분포, 予兆 = 징후, 健全性 = 건전성</td></tr>
    <tr><td class="strong">notification channel / alerting policy / severity</td><td><mark>通知チャネル</mark> / <mark>アラート ポリシー</mark> / 重大度</td><td>알림 라우팅(<button class="qref" data-id="249">2세트 Q49</button>): オンコール = 온콜, 発報 = 알림 발생, 誤報 = 오보, 形骸化 = 형식화(알림 피로), 見過ごす = 놓치다. 세그먼트 감시(<button class="qref" data-id="250">2세트 Q50</button>): <mark>セグメント別</mark> = 세그먼트별(slice), 切り口 = 기준·관점, 平均に埋もれる = 평균에 묻히다</td></tr>
    <tr><td class="strong">data drift / concept drift / feature attribution drift</td><td><mark>データドリフト</mark> / <mark>コンセプト ドリフト</mark> / <mark>特徴アトリビューションのドリフト</mark></td><td>6.2. 문제집은 コンセプトドリフト, 特徴量アトリビューション ドリフト(<button class="qref" data-id="46">Q46</button>). 目的変数 = 목적 변수, 与信 = 여신, デフォルト率 = 디폴트율, 実測ラベル = 실측 라벨, 寄与度 = 기여도, 切り分け = 원인 가려내기. 判断根拠 = 판단 근거, 予兆 = 징조, 変質 = 변질(<button class="qref" data-id="49">Q49</button>)</td></tr>
    <tr><td class="strong">prompt engineering / context engineering</td><td>プロンプト エンジニアリング / コンテキスト エンジニアリング</td><td>가이드 머리말</td></tr>
    <tr><td class="strong">generative AI (GenAI)</td><td><mark>生成 AI</mark>（GenAI） / 予測 AI</td><td>“予測 AI ソリューションと生成 AI ソリューションの評価”(2.3)</td></tr>
  </tbody></table></div>
</section>

<section>
  <h2>2. 이름이 바뀐 서비스</h2>
  <div class="tbl"><table><thead><tr><th>현재 이름</th><th>옛 이름</th><th>시험에서 보이는 형태·주의</th></tr></thead><tbody>
    <tr><td class="strong">Gemini Enterprise Agent Platform (Agent Platform)</td><td>Vertex AI</td><td>시험 가이드가 새 이름으로 표기. 모의고사·옛 문서의 “Vertex AI ○○” → “Agent Platform ○○”</td></tr>
    <tr><td class="strong">Agent Platform AutoML</td><td>Vertex AI AutoML</td><td>1.1, 3.1, 3.2</td></tr>
    <tr><td class="strong">Agent Platform Workbench</td><td>Vertex AI Workbench</td><td>2.2. Colab Enterprise는 이름 그대로. アイドル シャットダウン = 유휴 종료, 停止忘れ = 정지를 잊음, 無操作 = 무조작, 予算アラート = 예산 알림(<button class="qref" data-id="209">2세트 Q9</button>). 작업 환경과 학습 실행 환경 분리(<button class="qref" data-id="413">4세트 Q13</button>): トレーニング ジョブ = 트레이닝 작업, 投入 = 제출, アクセラレータ = 가속기, 常時稼働 = 상시 가동, アイドル時間 = 유휴 시간, 実行中だけ課金 = 실행 중에만 과금</td></tr>
    <tr><td class="strong">Agent Platform Pipelines</td><td>Vertex AI Pipelines</td><td>2.3, 3.1, 5.1. Kubeflow Pipelines(KFP)·TFX 파이프라인을 서버리스로 실행(<button class="qref" data-id="36">Q36</button>). KFP SDK = 영어 그대로, オーケストレーター = 오케스트레이터, 可観測性 = 관측 가능성, 再実行性 = 재실행성. 実行キャッシュ = 실행 캐시(<button class="qref" data-id="41">Q41</button>), 試行錯誤 = 시행착오, 引数 = 인수, 環境変数 = 환경 변수</td></tr>
    <tr><td class="strong">Experiments / ML Metadata</td><td>Vertex AI Experiments / Vertex ML Metadata</td><td>2.3. 문제집 표기는 “Experiments on Agent Platform（旧 Vertex AI Experiments）”(<button class="qref" data-id="12">Q12</button>). 再現性 = 재현성, 乱数シード = 난수 시드, ダイジェスト = 다이제스트(sha256), 非決定性 = 비결정성, ばらつき = 편차(<button class="qref" data-id="210">2세트 Q10</button>). 可変のタグ = 가변 태그(latest), 固定のバージョン タグ = 고정 버전 태그, 一意に定まる = 유일하게 정해지다, 依存関係 = 의존 관계(<button class="qref" data-id="238">2세트 Q38</button>). テーブル スナップショット = 테이블 스냅샷, オブジェクトのバージョニング = 객체 버전 관리, 系譜 = 계보, 比較可能性 = 비교 가능성(<button class="qref" data-id="215">2세트 Q15</button>). 재학습 입력 고정(<button class="qref" data-id="436">4세트 Q36</button>): 実行時点 = 실행 시점, 参照を記録 = 참조 기록, 機械的にたどれる = 기계적으로 추적 가능, 再現性の担保 = 재현성 보장, 定石 = 정석. 컴포넌트 세분성(<button class="qref" data-id="437">4세트 Q37</button>): <mark>コンポーネント</mark> = 컴포넌트, 粒度 = 세분성, ステップ単位 = 단계 단위, 一体化 = 일체화, 起動のオーバーヘッド = 기동 오버헤드, 保守性 = 유지보수성, 運用性 = 운영성. <mark>アーティファクト</mark> = artifact, メタデータ ストア = 메타데이터 저장소, 系譜グラフ = 계보 그래프, 遡る = 거슬러 올라가다, 標準出力 = 표준 출력(<button class="qref" data-id="243">2세트 Q43</button>)</td></tr>
    <tr><td class="strong">Agent Studio</td><td>Vertex AI Studio</td><td>문제집 해설 표기(공식 새 이름 확인 필요). 프롬프트 저장·비교(<button class="qref" data-id="323">3세트 Q23</button>): 段階的に考える = 단계적으로 생각하다(Chain-of-Thought), 思考の手順 = 사고 절차, 途中の推論 = 중간 추론, 手がかり = 단서</td></tr>
    <tr><td class="strong">Agent Platform Feature Store</td><td>Vertex AI Feature Store</td><td>2.1, 4.2. 새 구조는 BigQuery가 오프라인 스토어(PDE 노트 참고). 팀 간 공유(<button class="qref" data-id="313">3세트 Q13</button>): <mark>特徴量レジストリ</mark>(문제집 표기, 공식 표기 확인 필요) = feature registry, 計算元 = 계산 원천, 更新頻度 = 갱신 빈도, 再利用 = 재사용, 共有ドライブ = 공유 드라이브, 担保 = 담보(보장)</td></tr>
    <tr><td class="strong">Model Registry</td><td>Vertex AI Model Registry</td><td>4.1. 별칭 = エイリアス, バージョン管理(<button class="qref" data-id="32">Q32</button>). 프로젝트 간 공유(<button class="qref" data-id="434">4세트 Q34</button>): 二重管理 = 이중 관리, 一箇所で管理 = 한 곳에서 관리, 権限を付与 = 권한 부여, 公開バケット = 공개 버킷, 環境の分離 = 환경 분리, 統制 = 통제, 実体 = 실체</td></tr>
    <tr><td class="strong">Model Monitoring</td><td>Vertex AI Model Monitoring</td><td>6.2. 문제집 “Model Monitoring on Agent Platform（旧 Vertex AI Model Monitoring）”(<button class="qref" data-id="45">Q45</button>). 乖離 = 괴리, スキュー検知 = 스큐 감지, 統計的な距離 = 통계적 거리, アラート ポリシー = 알림 정책. 감시 계층(<button class="qref" data-id="445">4세트 Q45</button>): 層 = 계층, 体系的 = 체계적, 成果指標 = 성과 지표, 兆候 = 징후, 予兆 = 예조, 基盤チーム = 기반 팀, 上流の責務 = 상류 책무, 公平性 = 공정성, 見落とし = 놓침. 장애 회고(<button class="qref" data-id="449">4세트 Q49</button>): <mark>振り返り</mark> = 회고(포스트모템), 責任追及 = 책임 추궁, 仕組みの課題 = 구조 과제, 洗い出す = 찾아내다, 萎縮 = 위축, 根本原因 = 근본 원인, 誤報 = 오보, 一律に = 일률적으로. 대시보드 설계(<button class="qref" data-id="450">4세트 Q50</button>): <mark>ダッシュボード</mark> = 대시보드, 最上部 = 맨 위, 下層 = 아래층, 掘り下げる = 파고들다(드릴다운), 併記 = 병기, 推移 = 추이, 時系列のグラフ = 시계열 그래프</td></tr>
    <tr><td class="strong">Gemini Enterprise Agent Platform Inference</td><td>Vertex AI Prediction(예측). 문제집 표기 “Agent Platform Inference（旧 Vertex AI Prediction）”(<button class="qref" data-id="26">Q26</button>), 공식 문서 확인 필요</td><td>4.2, 6.1</td></tr>
    <tr><td class="strong">Ray on Gemini Enterprise Agent Platform</td><td>Ray on Vertex AI</td><td>5.1. 문제집 표기는 “Ray on Agent Platform（旧 Ray on Vertex AI）”. 強化学習 = 강화 학습, 分散協調 = 분산 협조(<button class="qref" data-id="25">Q25</button>)</td></tr>
    <tr><td class="strong">Managed Service for Apache Airflow</td><td>Cloud Composer</td><td>5.1. 일본어 문서 “Cloud Composer は Managed Service for Apache Airflow に進化します”. 문제집 “Managed Service for Apache Airflow（旧 Cloud Composer）”(<button class="qref" data-id="37">Q37</button>). オペレーター = 오퍼레이터, 運用ノウハウ = 운영 노하우, 移行コスト = 이전 비용</td></tr>
    <tr><td class="strong">Managed Service for Apache Spark</td><td>Dataproc</td><td>가이드 2.1은 “Apache Spark”로만 표기. 문제집은 “Managed Service for Apache Spark（旧 Dataproc）”(<button class="qref" data-id="8">Q8</button>)</td></tr>
    <tr><td class="strong">Embeddings API / Vector Search / RAG Engine</td><td>Vertex AI Embeddings / Vertex AI Vector Search / Vertex AI RAG Engine</td><td>가이드에 직접 이름은 없음. 생성 AI 앱 문제에 나올 수 있음. Vector Search = 문제집 표기 ベクトル検索, ScaNN 기반, 추천 후보 생성(<button class="qref" data-id="325">3세트 Q25</button>): <mark>近似最近傍探索</mark> = ANN, 内積 = 내적, 候補生成 = 후보 생성, 厳密解 = 엄밀해, 探索空間 = 탐색 공간, 推薦システム = 추천 시스템</td></tr>
    <tr><td class="strong">Agent Search</td><td>Vertex AI Search</td><td>관리형 수집~검색(RAG 검색 단계). 일본어 가이드(PAA) 표기 エージェント検索(<button class="qref" data-id="221">2세트 Q21</button>). チャンク設計 = 청크 설계, 文書の分割 = 문서 분할, 重なり = 겹침, 検索段階 / 生成段階 = 검색 / 생성 단계</td></tr>
    <tr><td class="strong">AI.GENERATE_EMBEDDING</td><td>ML.GENERATE_EMBEDDING</td><td>BigQuery ML 임베딩 함수(새 쿼리는 AI.GENERATE_EMBEDDING 권장, 문제집은 옛 이름). VECTOR_SEARCH, ベクトル インデックス, 近似最近傍, 総当たり(공식 ブルート フォース), 埋め込み(공식 エンベディング), セマンティック検索(<button class="qref" data-id="202">2세트 Q2</button>). 고카디널리티 범주의 임베딩(<button class="qref" data-id="410">4세트 Q10</button>): 高カーディナリティ = 고카디널리티, 次元が爆発 = 차원 폭발, 疎 = 희소, 密 = 밀집, ロングテール = 롱테일, 大小関係 = 대소 관계, 近傍検索 = 근방 검색</td></tr>
    <tr><td class="strong">authorized view / policy tag</td><td><mark>承認済みビュー</mark> / ポリシータグ</td><td>BigQuery 열·범위 제한(<button class="qref" data-id="212">2세트 Q12</button>). 機密列 = 기밀 열, 複製 = 복제, 閲覧者ロール = 뷰어 역할, 周知 = 공지, 二重管理 = 이중 관리</td></tr>
    <tr><td class="strong">Sensitive Data Protection</td><td>Cloud DLP</td><td>PII 처리(2.1). 파인튜닝 유출 위험(<button class="qref" data-id="448">4세트 Q48</button>): <mark>ファインチューニング</mark> = 파인튜닝, 機密情報 = 기밀 정보, 記憶 = 기억(암기), 漏洩 = 유출, 秘匿化 = 비식별화, 遮断 = 차단, 引き出す = 끌어내다, 多層 = 다층</td></tr>
    <tr><td class="strong">Gemini</td><td>PaLM 2 / PaLM API</td><td>보기에 PaLM이 보이면 옛 문제</td></tr>
    <tr><td class="strong">Looker Studio</td><td>Data Studio / Google データポータル</td><td>대시보드</td></tr>
  </tbody></table></div>
</section>
`
}
];
