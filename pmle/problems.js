/* PMLE 문제 데이터: 새 문제는 배열 끝에 추가 (id 순서 유지)
   id 규칙: 1세트는 문제 번호 그대로(1~99), N세트(N≥2)는 N*100 + 번호 (예: 2세트 5번 → 205), 공식 모의고사는 900 + 번호
   question, options, explanation은 {en: 원문, ko: 한국어 번역} 형태
   section은 시험 가이드 소절 번호("3.2", 여러 개면 ["1.1","4.1"]) */

/* 모의고사 세트 목록. 새 세트를 시작하면 여기에 추가 */
var SETS = [
  { id: 1, name: "1세트" },
  { id: 2, name: "2세트" },
  { id: 3, name: "3세트" },
  { id: 4, name: "4세트" },
  { id: 5, name: "5세트" }
];

var PROBLEMS = [
{
  id: 1,
  title: "BigQuery에 쌓인 3년치 일별 매출로 90일 매장별 예측, SQL만·공휴일 효과·계절성 → BigQuery ML ARIMA_PLUS + ML.FORECAST",
  added: "2026-11-27",
  tags: ["BigQuery ML", "ARIMA_PLUS", "ML.FORECAST", "시계열 예측", "공휴일 효과", "로우코드"],
  mine: "D",
  correct: "D",
  section: "1.1",
  freq: "high",
  freqNote: "시험 가이드 1.1의 “BigQuery ML … 予測 … の構築”, “BigQuery ML を使用した予測の生成”, 3.1의 “モデルタイプの選択（ARIMA…）”에 바로 해당합니다. <b>“SQL만 + 시계열 + 계절성·공휴일 → ARIMA_PLUS, 예측값은 ML.FORECAST”</b>는 BigQuery ML 문제의 기본 패턴입니다.",
  question: {
    en: "小売企業のデータ アナリストが、過去 3 年分の日次売上データを BigQuery に蓄積しています。今後 90 日間の店舗別売上を予測したいのですが、チームに Python の実装経験者はおらず、SQL のみで完結させたいと考えています。祝日効果と季節性も考慮する必要があります。最も適したアプローチはどれですか。",
    ko: "소매 기업의 데이터 분석가가 과거 3년분의 일별 매출 데이터를 BigQuery에 축적하고 있습니다. 앞으로 90일간의 매장별 매출을 예측하고 싶지만, 팀에 Python 구현 경험자가 없어 SQL만으로 끝내고 싶어 합니다. 공휴일 효과와 계절성도 고려해야 합니다. 가장 적합한 접근 방식은 무엇입니까?"
  },
  options: {
    A: { en: "BigQuery ML で LINEAR_REG モデルを作成し、日付を数値特徴量として与える", ko: "BigQuery ML에서 LINEAR_REG 모델을 만들고, 날짜를 수치 특징량으로 준다" },
    B: { en: "Agent Platform のカスタム トレーニングで PyTorch の LSTM モデルを実装する", ko: "Agent Platform의 커스텀 트레이닝으로 PyTorch LSTM 모델을 구현한다" },
    C: { en: "Agent Platform Workbench でノートブックを作成し、statsmodels で SARIMA を実装する", ko: "Agent Platform Workbench에서 노트북을 만들고, statsmodels로 SARIMA를 구현한다" },
    D: { en: "BigQuery ML で ARIMA_PLUS モデルを作成し、ML.FORECAST で予測する", ko: "BigQuery ML에서 ARIMA_PLUS 모델을 만들고, ML.FORECAST로 예측한다" }
  },
  explanation: {
    A: { en: "線形回帰は時系列の季節性や自己相関を明示的に扱えず、祝日効果のモデリング機能もありません。日付を単純な数値にすると周期性を捉えられません。", ko: "선형 회귀는 시계열의 계절성이나 자기 상관을 명시적으로 다룰 수 없고, 공휴일 효과를 모델링하는 기능도 없습니다. 날짜를 단순한 수치로 만들면 주기성을 포착할 수 없습니다." },
    B: { en: "技術的には可能ですが、Python の実装経験者がいないという制約に反します。ローコードで要件を満たせる選択肢がある以上、最適とは言えません。", ko: "기술적으로는 가능하지만, Python 구현 경험자가 없다는 제약에 어긋납니다. 로우코드로 요건을 충족할 수 있는 선택지가 있는 이상, 최적이라고 할 수 없습니다." },
    C: { en: "ノートブックでの Python 実装が必要になり、SQL のみで完結させたいという要件を満たしません。", ko: "노트북에서 Python 구현이 필요해져, SQL만으로 끝내고 싶다는 요건을 충족하지 않습니다." },
    D: { en: "正解です。ARIMA_PLUS は SQL だけで時系列予測モデルを構築でき、季節性の自動検出や休日効果のモデリング（holiday_region オプション）に対応しています。", ko: "정답입니다. ARIMA_PLUS는 SQL만으로 시계열 예측 모델을 구축할 수 있고, 계절성 자동 감지와 공휴일 효과 모델링(holiday_region 옵션)을 지원합니다." }
  },
  explanationAll: {
    en: "BigQuery ML の ARIMA_PLUS は、SQL の CREATE MODEL 文だけで時系列予測モデルを作成できます。トレンドと季節性の自動分解、外れ値の処理、holiday_region オプションによる祝日効果のモデリングを備えており、予測は ML.FORECAST で取得します。カスタム トレーニングやノートブックでの Python 実装は、SQL のみという制約に反します。線形回帰は時系列特有の構造を捉えられません。",
    ko: "BigQuery ML의 ARIMA_PLUS는 SQL의 CREATE MODEL 문만으로 시계열 예측 모델을 만들 수 있습니다. 추세와 계절성의 자동 분해, 이상값 처리, holiday_region 옵션을 통한 공휴일 효과 모델링을 갖추고 있으며, 예측값은 ML.FORECAST로 얻습니다. 커스텀 트레이닝이나 노트북에서의 Python 구현은 SQL만이라는 제약에 어긋납니다. 선형 회귀는 시계열 특유의 구조를 포착할 수 없습니다."
  },
  refs: [],
  keywords: [
    ["過去 3 年分の日次売上 / 今後 90 日間を予測", "<mark>시계열 예측</mark>(forecasting). 일반 회귀가 아니라 시계열 모델", "A 약화"],
    ["SQL のみで完結 / Python の実装経験者なし", "<mark>BigQuery ML</mark>(SQL로 학습·예측)", "B·C 제외"],
    ["祝日効果と季節性", "ARIMA_PLUS의 <mark>holiday_region</mark>·계절성 자동 감지", "A 제외"],
    ["店舗別", "여러 시계열을 한 번에: <code>TIME_SERIES_ID_COL</code>(매장 ID)", "D"],
    ["ML.FORECAST", "학습된 시계열 모델로 미래 값(+예측 구간)을 생성하는 함수", "D가 정답"]
  ],
  keywordNote: "일본어 표기: 時系列予測 = time series forecasting, 祝日効果 = holiday effect, 季節性 = seasonality, 外れ値 = outlier, 自己相関 = autocorrelation. 모델 타입(ARIMA_PLUS, LINEAR_REG)·함수(ML.FORECAST)·옵션(holiday_region)은 일본어 문서에서도 영어 그대로. 이 문제의 “予測”는 forecasting(시계열 예측) 쪽입니다.",
  whyWrong: "",
  whyRight: "<p>요건 세 가지가 답을 정합니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>요건</th><th>필요한 것</th><th>ARIMA_PLUS</th></tr></thead><tbody>\n<tr><td>SQL만(Python 경험자 없음)</td><td>BigQuery 안에서 학습·예측</td><td><code>CREATE MODEL</code> + <code>ML.FORECAST</code>로 끝</td></tr>\n<tr><td>90일 앞 예측</td><td>시계열 모델</td><td>추세·계절성 자동 분해, <code>HORIZON</code> 지정</td></tr>\n<tr><td>공휴일 효과·계절성</td><td>공휴일·주기 처리</td><td><code>HOLIDAY_REGION</code> 옵션, 일·주·연 계절성 자동 감지</td></tr>\n</tbody></table></div>\n<pre><code>CREATE OR REPLACE MODEL `ds.sales_forecast`\nOPTIONS(\n  model_type = 'ARIMA_PLUS',\n  time_series_timestamp_col = 'date',\n  time_series_data_col = 'sales',\n  time_series_id_col = 'store_id',   -- 매장별 시계열\n  holiday_region = 'JP',             -- 공휴일 효과\n  horizon = 90\n) AS\nSELECT date, store_id, sales FROM `ds.daily_sales`;\n\nSELECT * FROM ML.FORECAST(MODEL `ds.sales_forecast`,\n  STRUCT(90 AS horizon, 0.9 AS confidence_level));</code></pre>\n<p><code>time_series_id_col</code>로 <mark>매장별 시계열을 모델 하나로</mark> 학습할 수 있어서 “店舗別” 요건도 SQL 한 문장으로 처리됩니다.</p>",
  others: {
    A: "LINEAR_REG는 BigQuery ML이라 SQL 요건은 맞지만, 날짜를 숫자로 넣으면 <b>요일·연간 주기와 공휴일</b>을 잡지 못합니다. 시계열 예측에는 시계열 모델(ARIMA_PLUS, ARIMA_PLUS_XREG)을 씁니다.",
    B: "LSTM 커스텀 트레이닝은 Python 구현이 필요해 제약 위반입니다. 로우코드로 되는 방법이 있으면 커스텀 트레이닝은 과합니다.",
    C: "SARIMA 자체는 계절성을 다루는 모델이지만, Workbench 노트북에서 Python(statsmodels)으로 구현해야 하므로 “SQL만” 요건을 어깁니다. ARIMA_PLUS가 SARIMA 계열 처리를 SQL로 대신해 줍니다."
  },
  rules: [
    ["SQL만 + 시계열 예측(계절성·공휴일)", "BigQuery ML ARIMA_PLUS → ML.FORECAST"],
    ["시계열 예측 + 외부 변수(가격·프로모션 등)", "ARIMA_PLUS_XREG"],
    ["여러 시계열(매장별·상품별)을 한 번에", "TIME_SERIES_ID_COL 지정"],
    ["Python 경험 없음 / 로우코드 요구", "커스텀 트레이닝·노트북 구현 선택지는 제외"],
    ["날짜를 수치 특징량으로 넣는 선형 회귀", "오답. 주기성·공휴일을 못 잡음"]
  ],
  oneLine: "SQL만으로 시계열 예측 + 계절성·공휴일 = BigQuery ML ARIMA_PLUS, 예측값은 ML.FORECAST.",
  tip: "ARIMA_PLUS로 만든 모델은 <code>ML.EXPLAIN_FORECAST</code>로 추세·계절성·공휴일 효과를 성분별로 나눠 볼 수 있어, 예측이 왜 그렇게 나왔는지 설명할 때 유용합니다. 이상치 탐지는 <code>ML.DETECT_ANOMALIES</code>로 같은 모델을 재사용합니다. 시계열이 수천 개를 넘으면 학습 시간이 늘어나므로 <code>AUTO_ARIMA_MAX_ORDER</code>를 낮추거나 최근 TimesFM 기반 <code>AI.FORECAST</code>(학습 없이 예측) 같은 선택지도 검토합니다."
},
{
  id: 2,
  title: "BigQuery ML에서 ML.QUANTILE_BUCKETIZE·ML.FEATURE_CROSS 전처리를 추론 때 빠뜨리지 않게 → CREATE MODEL의 TRANSFORM 절에 기술",
  added: "2026-11-27",
  tags: ["BigQuery ML", "TRANSFORM 절", "특징량 엔지니어링", "학습-서빙 스큐", "ML.QUANTILE_BUCKETIZE", "ML.FEATURE_CROSS"],
  mine: "A",
  correct: "A",
  section: "1.1",
  freq: "high",
  freqNote: "시험 가이드 1.1 “BigQuery ML を使用した特徴量エンジニアリングまたは特徴量選択の実行”에 그대로 해당하고, 학습-서빙 일관성(6.2 トレーニング サービング スキュー)과도 이어집니다. <b>“BigQuery ML 전처리를 추론에도 똑같이 → TRANSFORM 절”</b>을 가져가면 됩니다.",
  question: {
    en: "データ サイエンス チームが BigQuery ML でロジスティック回帰モデルを構築しています。連続値の年齢を ML.QUANTILE_BUCKETIZE でビン分割し、地域と商品カテゴリを ML.FEATURE_CROSS で交差させたいのですが、推論時に前処理の実装漏れが起きることを防ぎたいと考えています。最も適した実装方法はどれですか。",
    ko: "데이터 사이언스 팀이 BigQuery ML로 로지스틱 회귀 모델을 구축하고 있습니다. 연속값인 나이를 ML.QUANTILE_BUCKETIZE로 구간 분할하고, 지역과 상품 카테고리를 ML.FEATURE_CROSS로 교차시키고 싶은데, 추론 시 전처리 구현 누락이 일어나는 것을 막고 싶습니다. 가장 적합한 구현 방법은 무엇입니까?"
  },
  options: {
    A: { en: "CREATE MODEL 文の TRANSFORM 句に前処理を記述する", ko: "CREATE MODEL 문의 TRANSFORM 절에 전처리를 기술한다" },
    B: { en: "前処理済みのビューを作成し、トレーニングと推論の両方でそのビューを参照する", ko: "전처리된 뷰를 만들고, 학습과 추론 양쪽에서 그 뷰를 참조한다" },
    C: { en: "トレーニング用クエリの SELECT 句で ML.QUANTILE_BUCKETIZE と ML.FEATURE_CROSS を適用する", ko: "학습용 쿼리의 SELECT 절에서 ML.QUANTILE_BUCKETIZE와 ML.FEATURE_CROSS를 적용한다" },
    D: { en: "Dataflow パイプラインで前処理を行い、結果を別テーブルに書き出す", ko: "Dataflow 파이프라인에서 전처리를 하고, 결과를 별도 테이블에 써 낸다" }
  },
  explanation: {
    A: { en: "正解です。TRANSFORM 句に書いた前処理はモデルに保存され、ML.PREDICT の実行時に自動的に同じ変換が適用されるため、トレーニングと推論の不整合を構造的に防げます。", ko: "정답입니다. TRANSFORM 절에 쓴 전처리는 모델에 저장되고, ML.PREDICT 실행 시 자동으로 같은 변환이 적용되므로, 학습과 추론의 불일치를 구조적으로 막을 수 있습니다." },
    B: { en: "運用上は有効な手段ですが、ビューの参照漏れは依然として起こり得ます。モデル自体に前処理を埋め込む方法の方が確実です。", ko: "운영상으로는 유효한 수단이지만, 뷰 참조 누락은 여전히 일어날 수 있습니다. 모델 자체에 전처리를 넣는 방법이 더 확실합니다." },
    C: { en: "SELECT 句で変換すると、その変換はモデルに保存されません。推論時に同じ変換を手動で書く必要があり、実装漏れのリスクが残ります。", ko: "SELECT 절에서 변환하면 그 변환은 모델에 저장되지 않습니다. 추론 시 같은 변환을 수동으로 써야 하므로, 구현 누락 위험이 남습니다." },
    D: { en: "SQL 中心のワークフローに外部の処理系を持ち込むうえ、推論時にも同じパイプラインを通す必要があり、不整合のリスクが解消されません。", ko: "SQL 중심 워크플로에 외부 처리 시스템을 끌어들이는 데다, 추론 시에도 같은 파이프라인을 거쳐야 해서 불일치 위험이 해소되지 않습니다." }
  },
  explanationAll: {
    en: "BigQuery ML の TRANSFORM 句は、前処理をモデル定義の一部として保存する仕組みです。ML.PREDICT でモデルを呼び出すと、トレーニング時とまったく同じ前処理が自動的に適用されるため、トレーニング / サービング スキューを構造的に防げます。SELECT 句での変換やビュー、外部パイプラインは、推論側で同じ処理を再現する責任が残ります。なお数値列の標準化と非数値列のワンホット エンコーディングは BigQuery ML が自動で行うため、TRANSFORM 句に書く必要があるのはビニングや特徴量クロスのような明示的な変換です。",
    ko: "BigQuery ML의 TRANSFORM 절은 전처리를 모델 정의의 일부로 저장하는 구조입니다. ML.PREDICT로 모델을 호출하면 학습 때와 완전히 같은 전처리가 자동으로 적용되므로, 학습/서빙 스큐를 구조적으로 막을 수 있습니다. SELECT 절에서의 변환이나 뷰, 외부 파이프라인은 추론 쪽에서 같은 처리를 재현할 책임이 남습니다. 덧붙여 수치 열의 표준화와 비수치 열의 원-핫 인코딩은 BigQuery ML이 자동으로 하므로, TRANSFORM 절에 써야 하는 것은 비닝이나 특징량 교차 같은 명시적인 변환입니다."
  },
  refs: [],
  keywords: [
    ["推論時に前処理の実装漏れを防ぐ", "학습-서빙 스큐 방지 → 전처리를 <mark>모델 안에 저장</mark>", "A"],
    ["ML.QUANTILE_BUCKETIZE / ML.FEATURE_CROSS", "BigQuery ML 수동 전처리 함수(분위수 비닝, 특징량 교차)", "—"],
    ["TRANSFORM 句", "전처리가 모델에 저장 → <code>ML.PREDICT</code>에서 자동 재적용", "A가 정답"],
    ["SELECT 句で適用 / ビュー", "모델 밖의 전처리 → 추론 쪽에서 재현 책임이 남음", "B·C 제외"],
    ["Dataflow パイプライン", "외부 처리계 추가, 추론에도 같은 파이프라인 필요", "D 제외"]
  ],
  keywordNote: "일본어 표기: TRANSFORM 句 = TRANSFORM 절, ビン分割/ビニング = 비닝(bucketize), 特徴量クロス = feature cross, 標準化 = standardization, ワンホット エンコーディング = one-hot encoding, トレーニング / サービング スキュー = training-serving skew(가이드 6.2 표기는 トレーニング サービング スキュー).",
  whyWrong: "",
  whyRight: "<p>핵심은 “추론할 때 전처리를 <b>사람이 다시 쓰지 않아도 되게</b>” 만드는 것입니다. BigQuery ML에서는 <mark>TRANSFORM 절</mark>에 쓴 전처리가 모델의 일부로 저장되고, <code>ML.PREDICT</code>·<code>ML.EVALUATE</code>가 원본 열을 받아 같은 변환을 자동으로 적용합니다.</p>\n<pre><code>CREATE OR REPLACE MODEL `ds.purchase_model`\nTRANSFORM(\n  ML.QUANTILE_BUCKETIZE(age, 5) OVER () AS age_bucket,\n  ML.FEATURE_CROSS(STRUCT(region, category)) AS region_x_category,\n  label\n)\nOPTIONS(model_type = 'LOGISTIC_REG', input_label_cols = ['label']) AS\nSELECT age, region, category, label FROM `ds.train`;\n\n-- 추론: 원본 열만 넘기면 같은 전처리가 자동 적용\nSELECT * FROM ML.PREDICT(MODEL `ds.purchase_model`,\n  (SELECT age, region, category FROM `ds.new_customers`));</code></pre>\n<p>분위수 경계(어디서 나눌지)도 <b>학습 데이터 기준으로 모델에 저장</b>되므로, 추론 데이터의 분포가 달라도 같은 경계로 나뉩니다. SELECT 절에서 <code>OVER ()</code>로 계산하면 추론 데이터로 경계를 다시 계산해 버려 스큐가 생깁니다.</p>",
  others: {
    B: "뷰는 학습·추론 양쪽에서 같은 SQL을 쓰게 도와주지만, 추론하는 쪽이 뷰를 거치지 않으면 그만입니다. 또 분위수 경계를 뷰 안에서 계산하면 대상 데이터마다 경계가 달라질 수 있습니다. 모델에 넣는 TRANSFORM이 더 확실합니다.",
    C: "SELECT 절 변환은 모델에 저장되지 않아 추론 쿼리에 같은 변환을 손으로 다시 써야 합니다. 문제가 막고 싶은 “実装漏れ(구현 누락)” 그대로입니다.",
    D: "SQL로 끝나는 작업에 Dataflow를 추가하면 운영 부담만 늘고, 추론 데이터도 같은 파이프라인을 통과시켜야 해서 누락 위험이 그대로입니다."
  },
  rules: [
    ["BigQuery ML 전처리를 추론에도 똑같이 적용", "CREATE MODEL의 TRANSFORM 절"],
    ["수치 표준화·범주형 원-핫 인코딩", "BigQuery ML이 자동(직접 쓸 필요 없음)"],
    ["비닝·특징량 교차·스케일링을 명시적으로", "ML.QUANTILE_BUCKETIZE, ML.BUCKETIZE, ML.FEATURE_CROSS 등을 TRANSFORM에"],
    ["SELECT 절·뷰·외부 파이프라인에서 전처리", "추론 쪽 재현 책임이 남음(스큐 위험)"],
    ["Agent Platform 학습에서 같은 목적", "전처리를 모델·파이프라인에 포함(TF Transform 등)하거나 Feature Store로 일관성 확보"]
  ],
  oneLine: "BigQuery ML에서 학습-서빙 전처리를 일치시키려면 TRANSFORM 절. 전처리가 모델에 저장되고 ML.PREDICT가 자동 적용한다.",
  tip: "TRANSFORM으로 만든 모델을 Agent Platform 엔드포인트나 다른 환경으로 내보낼 때(<code>EXPORT MODEL</code>)도 전처리가 함께 들어갑니다. 반대로 <code>ML.FEATURE_INFO</code>나 <code>ML.WEIGHTS</code>로 볼 때는 TRANSFORM 출력 열(예: age_bucket) 기준으로 나오므로, 특징 중요도를 해석할 때 원본 열 이름과 다를 수 있다는 점을 알아 두면 좋습니다."
},
{
  id: 3,
  title: "스캔한 보험금 청구서 PDF(여러 레이아웃·손글씨)에서 항목 추출, 학습 없이 → Document AI 폼 파서·특화형 프로세서",
  added: "2026-11-27",
  tags: ["Document AI", "폼 파서", "특화형 프로세서", "OCR", "Vision API", "업계 특화 API"],
  mine: "C",
  correct: "C",
  guess: true,
  section: "1.2",
  freq: "high",
  freqNote: "시험 가이드 1.2에 “業界固有の API（Document AI API、Vision API、Translate API など）”로 이름이 직접 나옵니다. <b>“문서에서 항목(키-값) 추출 = Document AI, 글자만 읽기 = Vision API OCR”</b> 구분을 가져가면 됩니다.",
  question: {
    en: "保険会社が、スキャンした保険金請求書（PDF）から契約番号・請求金額・請求日といった項目を自動抽出したいと考えています。帳票のレイアウトは複数のパターンがあり、手書きの記入欄も含まれます。開発リソースは限られており、モデルのトレーニングは避けたいです。最初に検討すべきサービスはどれですか。",
    ko: "보험 회사가 스캔한 보험금 청구서(PDF)에서 계약 번호·청구 금액·청구일 같은 항목을 자동 추출하려고 합니다. 서식의 레이아웃은 여러 패턴이 있고, 손글씨 기입란도 포함됩니다. 개발 리소스는 한정되어 있고, 모델 학습은 피하고 싶습니다. 가장 먼저 검토해야 할 서비스는 무엇입니까?"
  },
  options: {
    A: { en: "Cloud Vision API の DOCUMENT_TEXT_DETECTION で全文を OCR し、正規表現で項目を抽出する", ko: "Cloud Vision API의 DOCUMENT_TEXT_DETECTION으로 전문을 OCR하고, 정규 표현식으로 항목을 추출한다" },
    B: { en: "Agent Platform AutoML で画像分類モデルをトレーニングする", ko: "Agent Platform AutoML로 이미지 분류 모델을 학습시킨다" },
    C: { en: "Document AI のフォーム パーサーまたは特化型プロセッサを利用する", ko: "Document AI의 폼 파서 또는 특화형 프로세서를 이용한다" },
    D: { en: "BigQuery のオブジェクト テーブル経由で PDF を生成モデルに渡し、プロンプトで項目を抽出する", ko: "BigQuery의 객체 테이블을 거쳐 PDF를 생성 모델에 넘기고, 프롬프트로 항목을 추출한다" }
  },
  explanation: {
    A: { en: "Vision API はテキストの位置と内容を返しますが、どの文字列がどの項目かという構造理解は行いません。レイアウトが複数あると正規表現の保守が破綻します。", ko: "Vision API는 텍스트의 위치와 내용을 반환하지만, 어떤 문자열이 어떤 항목인지라는 구조 이해는 하지 않습니다. 레이아웃이 여러 개면 정규 표현식 유지 보수가 무너집니다." },
    B: { en: "画像分類は文書全体にラベルを付けるタスクであり、項目単位の値を抽出する用途には使えません。トレーニングを避けたいという要件にも反します。", ko: "이미지 분류는 문서 전체에 라벨을 붙이는 작업이며, 항목 단위의 값을 추출하는 용도에는 쓸 수 없습니다. 학습을 피하고 싶다는 요건에도 어긋납니다." },
    C: { en: "正解です。Document AI は帳票の構造を理解してキーと値のペアやエンティティとして項目を抽出でき、手書き文字にも対応します。事前学習済みプロセッサを使えばトレーニングは不要です。", ko: "정답입니다. Document AI는 서식의 구조를 이해해 키-값 쌍이나 엔티티로 항목을 추출할 수 있고, 손글씨에도 대응합니다. 사전 학습된 프로세서를 쓰면 학습이 필요 없습니다." },
    D: { en: "技術的には可能ですが、エンティティ単位の信頼度スコアや位置情報、帳票スキーマを持つ Document AI と比べ、大量の帳票を構造化抽出する標準的な手段とは言えません。", ko: "기술적으로는 가능하지만, 엔티티 단위의 신뢰도 점수와 위치 정보, 서식 스키마를 갖춘 Document AI와 비교하면 대량의 서식을 구조화 추출하는 표준적인 수단이라고 할 수 없습니다." }
  },
  explanationAll: {
    en: "Document AI は文書の構造を理解して項目を抽出するために設計されたサービスで、フォーム パーサーや請求書などの特化型プロセッサが事前学習済みで提供されています。手書き文字の認識にも対応するため、トレーニング不要という制約を満たします。Vision API は OCR で文字列と座標を返すだけで項目の意味づけは行わず、レイアウトが複数あると後段の抽出ロジックが複雑化します。",
    ko: "Document AI는 문서의 구조를 이해해 항목을 추출하도록 설계된 서비스로, 폼 파서나 청구서 등의 특화형 프로세서가 사전 학습된 상태로 제공됩니다. 손글씨 인식에도 대응하므로 학습 불필요라는 제약을 충족합니다. Vision API는 OCR로 문자열과 좌표를 반환할 뿐 항목의 의미 부여는 하지 않으며, 레이아웃이 여러 개면 후단의 추출 로직이 복잡해집니다."
  },
  refs: [],
  keywords: [
    ["スキャンした請求書（PDF）から項目を自動抽出", "문서 → 구조화 데이터(키-값·엔티티) = <mark>Document AI</mark>", "C"],
    ["レイアウトは複数 / 手書き", "규칙(정규식)으로는 유지 보수 불가, 사전 학습 프로세서가 처리", "A 제외"],
    ["モデルのトレーニングは避けたい", "사전 학습된 프로세서(폼 파서·특화형)", "B 제외"],
    ["DOCUMENT_TEXT_DETECTION", "Vision API의 문서용 OCR. 글자·좌표만, 항목 의미는 모름", "A"],
    ["オブジェクト テーブル + 生成モデル", "가능은 하지만 신뢰도·위치·스키마가 없어 대량 정형 추출의 표준이 아님", "D 약화"]
  ],
  keywordNote: "일본어 표기: フォーム パーサー = Form Parser, 特化型プロセッサ = specialized processor(청구서·영수증·신분증 등), 事前学習済み = pre-trained, キーと値のペア = key-value pair, 帳票 = 서식(양식 문서), 信頼度スコア = confidence score, オブジェクト テーブル = BigQuery object table(Cloud Storage 비정형 파일을 테이블로 참조).",
  whyWrong: "",
  whyRight: "<p>“문서에서 <b>어떤 값이 어떤 항목인지</b>까지 뽑아야 한다”가 핵심입니다. 글자를 읽는 것(OCR)과 항목을 이해하는 것(문서 파싱)은 다른 일입니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>서비스</th><th>결과</th><th>맞는 상황</th></tr></thead><tbody>\n<tr><td>Vision API <code>DOCUMENT_TEXT_DETECTION</code></td><td>문자열 + 좌표</td><td>전문 텍스트만 필요(검색 색인 등)</td></tr>\n<tr><td><mark>Document AI 폼 파서</mark></td><td>키-값 쌍, 표, 체크박스</td><td>일반 양식, 레이아웃이 여러 개</td></tr>\n<tr><td><mark>Document AI 특화형 프로세서</mark></td><td>문서 종류별 엔티티(청구서 번호·금액·날짜 등)</td><td>청구서·영수증·신분증 같은 정해진 문서</td></tr>\n<tr><td>Document AI 커스텀 추출기</td><td>직접 정의한 필드</td><td>사전 학습 프로세서로 부족할 때(생성 AI 기반은 소량 예시만으로도 가능)</td></tr>\n</tbody></table></div>\n<p>폼 파서와 특화형 프로세서는 <mark>사전 학습</mark>되어 있어 학습 없이 바로 쓸 수 있고, 손글씨도 인식합니다. 항목마다 <b>신뢰도 점수</b>가 나오므로 점수가 낮은 건만 사람이 확인(Human-in-the-Loop)하는 운영도 쉽습니다.</p>",
  others: {
    A: "OCR까지는 되지만 “계약 번호가 어느 글자인지”는 모릅니다. 레이아웃이 여러 개면 정규식이 패턴마다 늘어나 유지 보수가 무너집니다.",
    B: "이미지 분류는 문서 <b>전체</b>에 라벨(예: 청구서/계약서)을 붙이는 작업이라 항목 값을 뽑지 못하고, 학습도 필요합니다. 문서 종류를 나누는 일은 Document AI의 분류 프로세서가 맡습니다.",
    D: "Gemini에 PDF를 넣어 추출하는 것도 가능하지만, 항목별 신뢰도·위치 정보·고정 스키마가 없어 대량 서식 처리의 “最初に検討すべき(가장 먼저 검토할)” 선택지로는 Document AI가 앞섭니다."
  },
  rules: [
    ["문서에서 키-값·항목 추출, 학습 없이", "Document AI 폼 파서 / 특화형 프로세서"],
    ["청구서·영수증·신분증처럼 정해진 문서", "Document AI 특화형 프로세서"],
    ["전문 텍스트(글자+좌표)만 필요", "Vision API DOCUMENT_TEXT_DETECTION"],
    ["사전 학습 프로세서로 부족한 고유 필드", "Document AI 커스텀 추출기"],
    ["문서 종류 판별", "Document AI 분류 프로세서(AutoML 이미지 분류 아님)"]
  ],
  oneLine: "글자만 읽기는 Vision API, 항목(키-값)까지 뽑기는 Document AI. 학습 없이면 폼 파서·특화형 프로세서.",
  tip: "Document AI 결과를 BigQuery에 쌓고 싶으면 BigQuery의 <code>ML.PROCESS_DOCUMENT</code> 함수로 객체 테이블의 PDF를 Document AI 프로세서에 바로 넘길 수 있습니다(D의 “객체 테이블” 아이디어를 Document AI와 결합한 형태). 운영에서는 신뢰도 점수가 기준보다 낮은 항목만 사람이 검토하도록 흐름을 짜면 정확도와 처리량을 함께 잡을 수 있습니다."
},
{
  id: 4,
  title: "Gemini API 요청마다 같은 50쪽 매뉴얼 전문을 프롬프트 앞에 넣어 입력 토큰 비용 초과 → 컨텍스트 캐시로 고정 부분을 캐시",
  added: "2026-11-27",
  tags: ["Gemini", "컨텍스트 캐시", "비용 최적화", "입력 토큰", "temperature", "maxOutputTokens"],
  mine: "B",
  correct: "B",
  section: "1.2",
  freq: "high",
  freqNote: "시험 가이드 1.2 “費用、レイテンシ、可用性を考慮した Gemini ベースのアプリケーションの最適化”에 그대로 해당합니다. <b>“같은 긴 입력을 반복 전송 → 컨텍스트 캐시, temperature·maxOutputTokens는 출력 쪽이라 입력 비용과 무관”</b>을 가져가면 됩니다.",
  question: {
    en: "スタートアップが、社内ドキュメントを要約する機能を Gemini API で実装しました。リクエストのたびに同じ 50 ページの製品マニュアル全文をプロンプトの先頭に含めており、入力トークンのコストが想定を大きく超えています。応答品質を落とさずにコストを下げたいです。最も効果的な対策はどれですか。",
    ko: "스타트업이 사내 문서를 요약하는 기능을 Gemini API로 구현했습니다. 요청할 때마다 같은 50페이지짜리 제품 매뉴얼 전문을 프롬프트 앞부분에 포함하고 있어, 입력 토큰 비용이 예상을 크게 넘고 있습니다. 응답 품질을 떨어뜨리지 않고 비용을 낮추고 싶습니다. 가장 효과적인 대책은 무엇입니까?"
  },
  options: {
    A: { en: "temperature を下げて出力のばらつきを抑える", ko: "temperature를 낮춰 출력의 편차를 억제한다" },
    B: { en: "コンテキスト キャッシュを使い、繰り返し送信する固定部分をキャッシュする", ko: "컨텍스트 캐시를 사용해, 반복 전송하는 고정 부분을 캐시한다" },
    C: { en: "maxOutputTokens を小さくして出力を切り詰める", ko: "maxOutputTokens를 작게 해 출력을 잘라낸다" },
    D: { en: "リクエストごとに新しいセッションを作成し、前回の会話履歴を引き継がないようにする", ko: "요청마다 새 세션을 만들어, 이전 대화 기록을 이어받지 않도록 한다" }
  },
  explanation: {
    A: { en: "temperature は生成される出力の多様性を制御するパラメータで、入力トークン数にも課金額にも影響しません。", ko: "temperature는 생성되는 출력의 다양성을 제어하는 파라미터로, 입력 토큰 수에도 과금액에도 영향을 주지 않습니다." },
    B: { en: "正解です。毎回同じ長い前置きを送る用途はコンテキスト キャッシュの典型的な適用場面で、キャッシュされたトークンは通常の入力トークンより低い単価で課金されます。", ko: "정답입니다. 매번 같은 긴 서두를 보내는 용도는 컨텍스트 캐시의 전형적인 적용 상황이며, 캐시된 토큰은 일반 입력 토큰보다 낮은 단가로 과금됩니다." },
    C: { en: "出力トークンの上限を下げても、問題となっている入力トークン（マニュアル全文）のコストは変わりません。また要約が途中で切れる品質劣化も招きます。", ko: "출력 토큰 상한을 낮춰도, 문제가 되는 입력 토큰(매뉴얼 전문)의 비용은 변하지 않습니다. 또 요약이 중간에 잘리는 품질 저하도 초래합니다." },
    D: { en: "セッションを分けても、送信する入力トークン量そのものは減りません。むしろ再利用の余地を失います。", ko: "세션을 나눠도 전송하는 입력 토큰 양 자체는 줄지 않습니다. 오히려 재사용 여지를 잃습니다." }
  },
  explanationAll: {
    en: "同一の長大なコンテキストを繰り返し送信するワークロードでは、コンテキスト キャッシュが最も直接的なコスト削減策です。固定部分を一度キャッシュしておけば、以降のリクエストではキャッシュ済みトークンとして低い単価で課金されます。ただし明示的なキャッシュには保持時間に応じたストレージ料金が別途かかるため、再利用の頻度が高いワークロードほど効果が大きくなります。temperature や maxOutputTokens は出力側のパラメータで入力コストには効かず、セッションの分割も送信量を減らしません。",
    ko: "동일한 장대한 컨텍스트를 반복 전송하는 워크로드에서는 컨텍스트 캐시가 가장 직접적인 비용 절감책입니다. 고정 부분을 한 번 캐시해 두면, 이후 요청에서는 캐시된 토큰으로서 낮은 단가로 과금됩니다. 다만 명시적 캐시에는 보존 시간에 따른 스토리지 요금이 별도로 들기 때문에, 재사용 빈도가 높은 워크로드일수록 효과가 커집니다. temperature나 maxOutputTokens는 출력 쪽 파라미터라 입력 비용에는 효과가 없고, 세션 분할도 전송량을 줄이지 않습니다."
  },
  refs: [],
  keywords: [
    ["リクエストのたびに同じ 50 ページ全文を先頭に", "반복되는 긴 고정 접두부 → <mark>컨텍스트 캐시</mark>의 전형", "B"],
    ["入力トークンのコスト", "입력 쪽 문제 → 출력 파라미터로는 해결 불가", "A·C 제외"],
    ["応答品質を落とさずに", "출력을 자르거나 내용을 빼는 방법은 불가", "C 제외"],
    ["temperature / maxOutputTokens", "출력의 다양성·길이 제어. 입력 과금과 무관", "A·C"],
    ["新しいセッション", "전송량은 그대로, 재사용 여지만 잃음", "D 제외"]
  ],
  keywordNote: "일본어 표기: コンテキスト キャッシュ = context caching(명시적 캐시 / 암시적 캐시), キャッシュ済みトークン = cached tokens, 入力トークン / 出力トークン = input / output tokens, 保持時間 = TTL(보존 시간), ストレージ料金 = 스토리지 요금. temperature·maxOutputTokens는 영어 그대로.",
  whyWrong: "",
  whyRight: "<p>비용의 원인은 <b>입력 쪽</b>, 그것도 “매번 똑같이 보내는 50쪽”입니다. <mark>컨텍스트 캐시</mark>는 이 고정 부분을 한 번 저장해 두고, 이후 요청은 캐시를 참조하게 해서 그 토큰을 <b>할인된 단가</b>로 과금합니다. 매뉴얼 내용은 그대로 모델에 전달되므로 응답 품질도 변하지 않습니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>종류</th><th>동작</th><th>비용</th></tr></thead><tbody>\n<tr><td>암시적 캐시</td><td>같은 접두부가 반복되면 자동 적용</td><td>추가 설정·스토리지 요금 없음, 적중은 보장 안 됨</td></tr>\n<tr><td>명시적 캐시</td><td>캐시를 직접 만들고(TTL 지정) 요청에서 참조</td><td>캐시 토큰 할인 + <mark>보존 시간에 따른 스토리지 요금</mark></td></tr>\n</tbody></table></div>\n<p>그래서 명시적 캐시는 <b>재사용 빈도가 높을수록</b> 이득입니다. 몇 번 안 쓰고 TTL만 길게 잡으면 스토리지 요금이 할인분보다 커질 수 있습니다. 캐시를 잘 맞추려면 고정 부분을 <b>프롬프트 앞</b>에, 바뀌는 질문을 뒤에 둡니다.</p>",
  others: {
    A: "temperature는 출력의 무작위성(다양성)만 바꿉니다. 입력 토큰 수와 과금액에는 영향이 없습니다.",
    C: "출력 토큰 상한은 출력 비용만 줄이고, 문제인 입력(매뉴얼 전문) 비용은 그대로입니다. 요약이 중간에 잘려 품질도 떨어집니다.",
    D: "세션을 나눠도 매번 매뉴얼 전문을 보내는 것은 같습니다. 오히려 같은 컨텍스트를 재사용할 기회를 잃습니다."
  },
  rules: [
    ["같은 긴 컨텍스트(매뉴얼·코드베이스·영상)를 반복 전송", "컨텍스트 캐시"],
    ["재사용 빈도 높음 + 확실한 할인 필요", "명시적 캐시(TTL 관리, 스토리지 요금 있음)"],
    ["입력 토큰 비용 문제", "temperature·maxOutputTokens는 무관(출력 파라미터)"],
    ["대량 요청을 실시간 응답 없이 처리", "배치 예측(Batch API)으로 단가 절감"],
    ["단순 작업에 큰 모델을 씀", "더 작은 모델(Flash·Flash-Lite)로 교체"]
  ],
  oneLine: "같은 긴 입력을 매번 보내면 컨텍스트 캐시. temperature·maxOutputTokens는 출력 쪽이라 입력 비용에 효과가 없다.",
  tip: "Gemini 비용 최적화의 3종 세트는 <b>컨텍스트 캐시</b>(반복 입력), <b>배치 예측</b>(실시간이 필요 없는 대량 처리), <b>모델 크기 선택</b>(Flash·Flash-Lite)입니다. 지연 시간과 가용성까지 함께 묻는 문제라면 프로비저닝된 처리량(Provisioned Throughput)으로 용량을 확보하는 선택지도 기억해 두면 좋습니다. 응답의 <code>usageMetadata</code>에 캐시된 토큰 수(<code>cachedContentTokenCount</code>)가 나오므로 캐시가 실제로 적중하는지 확인할 수 있습니다."
},
{
  id: 5,
  title: "Model Garden에서 일본어 QA용 기반 모델을 고르되 가중치를 내려받아 자사 VPC에서 호스팅(외부 API 불가) → 오픈 웨이트·셀프 배포 가능 여부 + 라이선스(상용·자체 호스팅) 확인",
  added: "2026-11-27",
  tags: ["Model Garden", "오픈 웨이트", "셀프 배포", "라이선스", "MaaS", "모델 선택"],
  mine: "BC",
  correct: "BC",
  guess: true,
  section: "1.2",
  freq: "high",
  freqNote: "시험 가이드 1.2 “Model Garden から、特定のタスクに応じたモデルの評価と選択”에 그대로 해당합니다. <b>“자체 호스팅 = 오픈 웨이트 + 라이선스 확인, Google이 호스팅 = MaaS(서비스형 모델)”</b>를 가져가면 됩니다.",
  question: {
    en: "ある企業が Model Garden から自社ユースケースに合う基盤モデルを選定しようとしています。要件は、社内の技術文書に対する日本語の質問応答で、モデルの重みをダウンロードして自社の VPC 内でホストする必要があります（外部 API 呼び出し不可）。選定時に優先して確認すべき観点として適切なものを 2 つ選んでください。",
    ko: "어떤 기업이 Model Garden에서 자사 사용 사례에 맞는 기반 모델을 선정하려고 합니다. 요건은 사내 기술 문서에 대한 일본어 질의응답이며, 모델의 가중치를 다운로드해 자사 VPC 안에서 호스팅해야 합니다(외부 API 호출 불가). 선정 시 우선 확인해야 할 관점으로 적절한 것을 2개 고르십시오."
  },
  options: {
    A: { en: "モデルが最も多くの言語をサポートしているか", ko: "모델이 가장 많은 언어를 지원하는가" },
    B: { en: "モデルがオープンウェイトとして提供され、セルフデプロイ可能か", ko: "모델이 오픈 웨이트로 제공되어, 셀프 배포가 가능한가" },
    C: { en: "モデルのライセンス条項が商用利用と自社ホスティングを許容しているか", ko: "모델의 라이선스 조항이 상업적 이용과 자사 호스팅을 허용하는가" },
    D: { en: "モデルのパラメータ数が最大であるか", ko: "모델의 파라미터 수가 최대인가" },
    E: { en: "モデルがマネージド API（Model as a Service）として提供されているか", ko: "모델이 관리형 API(Model as a Service)로 제공되는가" }
  },
  explanation: {
    A: { en: "対応言語数の多さ自体は指標になりません。要件は日本語であり、日本語の性能が十分かどうかが問題です。", ko: "지원 언어 수가 많다는 것 자체는 지표가 되지 않습니다. 요건은 일본어이며, 일본어 성능이 충분한지가 문제입니다." },
    B: { en: "正解です。重みをダウンロードして自社環境にホストする要件を満たすには、そのモデルがオープンウェイトで配布されている必要があります。", ko: "정답입니다. 가중치를 다운로드해 자사 환경에 호스팅하는 요건을 충족하려면, 그 모델이 오픈 웨이트로 배포되어 있어야 합니다." },
    C: { en: "正解です。Model Garden のオープンモデルはライセンスが個別に異なるため、商用利用や再配布の可否を必ず確認する必要があります。", ko: "정답입니다. Model Garden의 오픈 모델은 라이선스가 개별적으로 다르기 때문에, 상업적 이용이나 재배포 가능 여부를 반드시 확인해야 합니다." },
    D: { en: "パラメータ数が大きいほど良いとは限りません。自社 VPC 内でホストする場合はむしろアクセラレータの要件とコストが制約になります。", ko: "파라미터 수가 클수록 좋다고 할 수는 없습니다. 자사 VPC 안에서 호스팅하는 경우는 오히려 가속기 요건과 비용이 제약이 됩니다." },
    E: { en: "マネージド API は Google 側でホストされる形態であり、自社 VPC 内にホストするという要件とは逆の性質です。", ko: "관리형 API는 Google 쪽에서 호스팅되는 형태이며, 자사 VPC 안에서 호스팅한다는 요건과는 반대 성질입니다." }
  },
  explanationAll: {
    en: "重みを取得して自社環境にデプロイするという制約から、まず確認すべきはモデルがオープンウェイトで提供されているかどうかと、そのライセンスが商用利用およびセルフホスティングを許容しているかどうかです。Model Garden にはマネージド API 形式のモデルとオープンウェイトのモデルが混在し、後者はライセンス条項が個別に異なります。対応言語数やパラメータ数の絶対的な大きさは選定の主軸にはならず、マネージド API 形式は要件と矛盾します。",
    ko: "가중치를 가져와 자사 환경에 배포한다는 제약에서, 먼저 확인해야 할 것은 모델이 오픈 웨이트로 제공되는지와 그 라이선스가 상업적 이용 및 셀프 호스팅을 허용하는지입니다. Model Garden에는 관리형 API 형식의 모델과 오픈 웨이트 모델이 섞여 있고, 후자는 라이선스 조항이 개별적으로 다릅니다. 지원 언어 수나 파라미터 수의 절대적인 크기는 선정의 주축이 되지 않으며, 관리형 API 형식은 요건과 모순됩니다."
  },
  refs: [],
  keywords: [
    ["重みをダウンロードして自社の VPC 内でホスト", "가중치 입수 가능 = <mark>오픈 웨이트</mark>(셀프 배포)", "B"],
    ["外部 API 呼び出し不可", "Google이 호스팅하는 MaaS는 불가", "E 제외"],
    ["ライセンス条項（商用利用・自社ホスティング）", "오픈 모델은 모델마다 <mark>라이선스가 다름</mark>", "C"],
    ["最も多くの言語 / パラメータ数が最大", "절대 크기는 기준이 아님. 일본어 성능·가속기 비용이 기준", "A·D 제외"],
    ["日本語の質問応答", "필요한 언어(일본어)로 평가해야 함", "A 약화"]
  ],
  keywordNote: "일본어 표기: オープンウェイト = open weights, セルフデプロイ = self-deploy, セルフホスティング / 自社ホスティング = self-hosting, ライセンス条項 = license terms, マネージド API（Model as a Service） = MaaS(가이드 1.2 표기는 “サービスとしてのモデル”), 重み = weights, アクセラレータ = accelerator(GPU·TPU).",
  whyWrong: "",
  whyRight: "<p>Model Garden의 모델은 <b>제공 형태가 두 가지</b>입니다. 요건 “가중치를 내려받아 자사 VPC에서 호스팅, 외부 API 불가”가 둘 중 하나를 고르게 합니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>형태</th><th>호스팅</th><th>예</th><th>확인할 것</th></tr></thead><tbody>\n<tr><td>MaaS(관리형 API, サービスとしてのモデル)</td><td>Google</td><td>Gemini, 파트너 모델 API</td><td>호출 단가, 리전, 쿼터</td></tr>\n<tr><td><mark>오픈 웨이트(셀프 배포)</mark></td><td>사용자(Agent Platform 엔드포인트·GKE·자사 VPC)</td><td>Gemma, Llama 등</td><td><mark>라이선스 조항</mark>, 가속기(GPU·TPU) 요건·비용</td></tr>\n</tbody></table></div>\n<p>그래서 ① <b>오픈 웨이트로 셀프 배포가 가능한가</b>(B)가 첫 관문이고, ② 오픈 모델은 모델마다 라이선스가 달라 <b>상업적 이용·자체 호스팅이 허용되는가</b>(C)를 반드시 확인합니다. 그다음에 일본어 성능 평가와 가속기 비용을 봅니다.</p>",
  others: {
    A: "지원 언어 “수”는 기준이 아닙니다. 필요한 것은 일본어 QA 성능이므로, 일본어 평가 데이터로 직접 비교해야 합니다.",
    D: "파라미터가 클수록 좋다는 보장은 없고, 자체 호스팅이면 큰 모델일수록 GPU·TPU 요건과 비용이 커집니다. 요구 품질을 만족하는 가장 작은 모델이 유리합니다.",
    E: "MaaS는 Google이 호스팅하는 API라서 “자사 VPC에서 호스팅, 외부 API 호출 불가”와 정반대입니다."
  },
  rules: [
    ["가중치를 내려받아 자체 환경에서 호스팅", "오픈 웨이트 모델 + 라이선스(상용·자체 호스팅) 확인"],
    ["서버 관리 없이 API로 사용", "MaaS(Model Garden의 서비스형 모델, Gemini 등)"],
    ["모델 선택 기준", "작업·언어별 성능 평가, 비용·지연, 가속기 요건(파라미터 수·언어 수 자체는 아님)"],
    ["오픈 모델 셀프 배포 위치", "Agent Platform 엔드포인트(원클릭 배포) 또는 GKE"],
    ["외부 API 호출 불가", "MaaS 선택지 제외"]
  ],
  oneLine: "자사에서 호스팅하려면 오픈 웨이트인지와 라이선스가 상용·자체 호스팅을 허용하는지를 먼저 본다. MaaS는 Google 호스팅이라 반대.",
  tip: "Model Garden의 모델 카드에는 라이선스 종류(Apache 2.0, Gemma 이용 약관, Llama 커뮤니티 라이선스 등)와 배포 옵션이 나옵니다. 오픈 모델은 Agent Platform 엔드포인트에 원클릭 배포하거나 GKE에 vLLM 같은 서빙 엔진으로 올릴 수 있고, 비공개 엔드포인트·VPC 서비스 제어와 결합하면 외부 인터넷 없이 운영할 수 있습니다. 비교 평가는 Gen AI evaluation service로 일본어 질문 세트를 만들어 돌리면 됩니다."
},
{
  id: 6,
  title: "제품 이미지 12종 외관 불량 분류(클래스당 약 200장, 딥러닝 전문 지식 없음, 공장 엣지 배포) → AutoML 이미지 분류를 AutoML Edge로 학습해 내보내기",
  added: "2026-11-27",
  tags: ["AutoML", "이미지 분류", "AutoML Edge", "엣지 배포", "Vision API", "커스텀 클래스"],
  mine: "D",
  correct: "B",
  section: ["1.1", "1.2"],
  freq: "high",
  freqNote: "시험 가이드 1.1 “Agent Platform AutoML を使用したモデルのトレーニング”와 1.2 “業界固有の API（… Vision API …）”의 경계를 묻는 문제입니다. <b>“자사 고유 클래스 = 학습 필요(AutoML), 범용 라벨 = Vision API, 엣지 = AutoML Edge로 학습 후 내보내기”</b>를 가져가면 됩니다.",
  question: {
    en: "製造業の品質管理チームが、製品画像から 12 種類の外観不良を分類するモデルを構築します。ラベル付き画像は各クラス 200 枚程度あり、チームに深層学習の専門知識はありません。モデルは工場のエッジデバイスにデプロイする予定です。最も適したアプローチはどれですか。",
    ko: "제조업의 품질 관리 팀이 제품 이미지에서 12종류의 외관 불량을 분류하는 모델을 구축합니다. 라벨이 붙은 이미지는 클래스마다 200장 정도 있고, 팀에 딥러닝 전문 지식은 없습니다. 모델은 공장의 엣지 디바이스에 배포할 예정입니다. 가장 적합한 접근 방식은 무엇입니까?"
  },
  options: {
    A: { en: "BigQuery ML で多クラス ロジスティック回帰モデルを作成して画像を分類する", ko: "BigQuery ML에서 다중 클래스 로지스틱 회귀 모델을 만들어 이미지를 분류한다" },
    B: { en: "Agent Platform AutoML の画像分類を AutoML Edge としてトレーニングしてエクスポートする", ko: "Agent Platform AutoML의 이미지 분류를 AutoML Edge로 학습시켜 내보낸다" },
    C: { en: "Agent Platform のカスタム トレーニングで ImageNet 事前学習済みの ResNet をファインチューニングする", ko: "Agent Platform의 커스텀 트레이닝으로 ImageNet 사전 학습된 ResNet을 미세 조정한다" },
    D: { en: "Cloud Vision API のラベル検出を呼び出し、返るラベルで不良種別を判定する", ko: "Cloud Vision API의 라벨 감지를 호출해, 반환되는 라벨로 불량 종류를 판정한다" }
  },
  explanation: {
    A: { en: "BigQuery ML は構造化データを対象としたモデリングが中心で、生の画像から不良の特徴を学習する画像分類タスクには適していません。", ko: "BigQuery ML은 구조화 데이터를 대상으로 한 모델링이 중심이라, 원본 이미지에서 불량의 특징을 학습하는 이미지 분류 작업에는 적합하지 않습니다." },
    B: { en: "正解です。AutoML の画像分類は少量のラベル付きデータからローコードでモデルを構築でき、エッジ デバイス向けのエクスポート形式にも対応しています。", ko: "정답입니다. AutoML 이미지 분류는 소량의 라벨 데이터로 로우코드 모델을 구축할 수 있고, 엣지 디바이스용 내보내기 형식도 지원합니다." },
    C: { en: "実現は可能ですが、深層学習の専門知識がないという制約に反します。同等の結果をローコードで得られる選択肢が存在します。", ko: "실현은 가능하지만, 딥러닝 전문 지식이 없다는 제약에 어긋납니다. 같은 결과를 로우코드로 얻을 수 있는 선택지가 있습니다." },
    D: { en: "Vision API のラベル検出は一般的な物体や概念を返す汎用モデルで、自社製品固有の 12 種類の外観不良を区別することはできません。", ko: "Vision API의 라벨 감지는 일반적인 물체나 개념을 반환하는 범용 모델이라, 자사 제품 고유의 12종류 외관 불량을 구별할 수 없습니다." }
  },
  explanationAll: {
    en: "自社固有のクラスを少量のラベル付き画像から学習させ、かつ深層学習の実装を避けたいというケースは Agent Platform AutoML の画像分類が最も適合します。エッジ デバイスへ配置する場合は、トレーニング方法として AutoML Edge を選んだうえで TensorFlow Lite などの形式へエクスポートします。Vision API は事前定義された汎用ラベルしか返せず、BigQuery ML は画像分類向けではありません。カスタム トレーニングは専門知識の制約に反します。",
    ko: "자사 고유의 클래스를 소량의 라벨 이미지로 학습시키면서 딥러닝 구현은 피하고 싶은 경우는 Agent Platform AutoML 이미지 분류가 가장 적합합니다. 엣지 디바이스에 배치하는 경우는 학습 방법으로 AutoML Edge를 고른 뒤 TensorFlow Lite 등의 형식으로 내보냅니다. Vision API는 사전 정의된 범용 라벨만 반환할 수 있고, BigQuery ML은 이미지 분류용이 아닙니다. 커스텀 트레이닝은 전문 지식 제약에 어긋납니다."
  },
  refs: [],
  keywords: [
    ["12 種類の外観不良（自社固有のクラス）", "범용 모델에는 없는 클래스 → <mark>직접 학습</mark> 필요", "D 제외"],
    ["各クラス 200 枚程度のラベル付き画像", "AutoML이 소량 라벨 데이터로 학습 가능", "B"],
    ["深層学習の専門知識なし", "로우코드 = AutoML", "C 제외"],
    ["工場のエッジデバイスにデプロイ", "<mark>AutoML Edge</mark>로 학습 → TensorFlow Lite 등으로 내보내기", "B가 정답"],
    ["BigQuery ML / 画像", "BigQuery ML은 구조화 데이터 중심", "A 제외"]
  ],
  keywordNote: "일본어 표기: 画像分類 = image classification, ラベル検出 = label detection(Vision API), 外観不良 = 외관 불량, エッジデバイス = edge device, エクスポート = export, AutoML Edge·TensorFlow Lite는 영어 그대로, 事前学習済み = pre-trained.",
  whyWrong: "<p>“학습 없이 바로 쓰는 API”를 고르는 흐름(Q3 Document AI)을 그대로 적용했지만, 이번에는 <mark>분류할 클래스가 자사 고유</mark>라는 점이 다릅니다.</p>\n<p>Vision API 라벨 감지는 Google이 미리 정한 범용 라벨(“Metal”, “Screw”, “Scratch” 같은 일반 개념)만 돌려줍니다. “A형 도장 벗겨짐”, “B형 용접 불량” 같은 자사 정의 12종을 구별하도록 가르칠 방법이 없습니다. 또 Vision API는 클라우드 API라서 <b>엣지 디바이스에서 오프라인으로 돌릴 수도 없습니다</b>.</p>\n<p>단서: “<b>ラベル付き画像が各クラス 200 枚</b>”처럼 라벨 데이터가 주어져 있으면, 문제는 “그 데이터로 학습하라”는 신호입니다.</p>",
  whyRight: "<p>조건 네 가지가 모두 AutoML Edge를 가리킵니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>조건</th><th>결론</th></tr></thead><tbody>\n<tr><td>자사 고유 12클래스 + 라벨 데이터 있음</td><td>사전 학습 API가 아니라 <b>학습</b>이 필요</td></tr>\n<tr><td>클래스당 약 200장</td><td>AutoML이 전이 학습으로 소량 데이터를 처리</td></tr>\n<tr><td>딥러닝 지식 없음</td><td>커스텀 트레이닝이 아니라 <mark>AutoML</mark></td></tr>\n<tr><td>공장 엣지 디바이스</td><td>학습 방법을 <mark>AutoML Edge</mark>로 → TensorFlow Lite·Core ML·컨테이너로 내보내기</td></tr>\n</tbody></table></div>\n<p>주의: AutoML 이미지 모델은 처음부터 <b>Edge용으로 학습</b>해야 내보낼 수 있습니다. 클라우드용(Cloud 모델)으로 학습한 뒤 나중에 엣지로 내보내는 것은 안 됩니다.</p>",
  others: {
    A: "BigQuery ML은 테이블(구조화) 데이터 중심입니다. 원본 이미지에서 불량 특징을 학습하는 이미지 분류에는 맞지 않습니다.",
    C: "ResNet 미세 조정은 결과는 나오지만 학습 코드·하이퍼파라미터를 다뤄야 해서 “딥러닝 전문 지식 없음”에 어긋납니다. 같은 일을 AutoML이 로우코드로 합니다."
  },
  rules: [
    ["자사 고유 클래스 + 라벨 이미지 있음 + 전문 지식 없음", "AutoML 이미지 분류"],
    ["엣지 디바이스(오프라인) 배포", "AutoML Edge로 학습 → TensorFlow Lite 등으로 내보내기"],
    ["일반 물체·개념 라벨이면 충분, 학습 없이", "Vision API 라벨 감지"],
    ["전문가가 있고 세밀한 제어 필요", "커스텀 트레이닝(사전 학습 모델 미세 조정)"],
    ["이미지 분류에 BigQuery ML", "오답(구조화 데이터 중심)"]
  ],
  oneLine: "범용 라벨이면 Vision API, 자사 고유 클래스면 AutoML. 엣지 배포면 처음부터 AutoML Edge로 학습해 내보낸다.",
  tip: "외관 검사 전용으로는 Google Cloud의 Visual Inspection AI(제조 결함 검출)도 있지만, 시험 가이드에 이름이 없으므로 이 시험에서는 AutoML 이미지 분류·객체 감지가 기본 답입니다. 불량 <b>위치</b>까지 필요하면 이미지 분류가 아니라 AutoML <b>객체 감지</b>(바운딩 박스)를 고릅니다. 정상품이 압도적으로 많은 불균형 데이터라면 클래스별 정밀도·재현율을 따로 확인하세요."
},
{
  id: 7,
  title: "BigQuery의 고객 리뷰 500만 건을 긍정/부정/중립으로 분류, 라벨 없음·BigQuery 안에서 완결 → ML.GENERATE_TEXT(권장 AI.GENERATE_TEXT)로 Gemini에 프롬프트 분류",
  added: "2026-11-27",
  tags: ["BigQuery ML", "ML.GENERATE_TEXT", "AI.GENERATE_TEXT", "Gemini", "감성 분석", "KMEANS", "원격 모델"],
  mine: "C",
  correct: "A",
  section: "1.1",
  freq: "high",
  freqNote: "시험 가이드 1.1의 BigQuery ML 모델 선택(분류·클러스터링)과 생성 AI 활용이 겹치는 문제입니다. <b>“라벨 없음 + 의미로 분류(정해진 클래스) → Gemini 프롬프트(AI.GENERATE_TEXT), 클러스터링은 클러스터의 의미를 보장하지 않음”</b>을 가져가면 됩니다.",
  question: {
    en: "マーケティング部門が、BigQuery に格納された顧客レビュー 500 万件をポジティブ / ネガティブ / 中立に分類したいと考えています。ラベル付きデータはなく、分析は BigQuery 内で完結させたいです。最も適したアプローチはどれですか。",
    ko: "마케팅 부문이 BigQuery에 저장된 고객 리뷰 500만 건을 긍정 / 부정 / 중립으로 분류하려고 합니다. 라벨이 붙은 데이터는 없고, 분석은 BigQuery 안에서 끝내고 싶습니다. 가장 적합한 접근 방식은 무엇입니까?"
  },
  options: {
    A: { en: "ML.GENERATE_TEXT で Gemini モデルを呼び出し、プロンプトで分類させる", ko: "ML.GENERATE_TEXT로 Gemini 모델을 호출해, 프롬프트로 분류시킨다" },
    B: { en: "BigQuery ML の CREATE MODEL で多クラス ロジスティック回帰をトレーニングする", ko: "BigQuery ML의 CREATE MODEL로 다중 클래스 로지스틱 회귀를 학습시킨다" },
    C: { en: "BigQuery ML の KMEANS でレビューを 3 クラスタに分割する", ko: "BigQuery ML의 KMEANS로 리뷰를 3개 클러스터로 나눈다" },
    D: { en: "レビューを CSV でエクスポートし、カスタム トレーニングで分類器を学習させる", ko: "리뷰를 CSV로 내보내고, 커스텀 트레이닝으로 분류기를 학습시킨다" }
  },
  explanation: {
    A: { en: "正解です。BigQuery からリモートモデル経由で Gemini を呼び出せるため、ラベル付きデータを用意せずにプロンプトベースの分類を SQL で実行できます。", ko: "정답입니다. BigQuery에서 원격 모델을 거쳐 Gemini를 호출할 수 있으므로, 라벨 데이터를 준비하지 않고 프롬프트 기반 분류를 SQL로 실행할 수 있습니다." },
    B: { en: "教師あり学習であるロジスティック回帰には正解ラベル付きのトレーニング データが必須です。ラベルがないという前提を満たせません。", ko: "지도 학습인 로지스틱 회귀에는 정답 라벨이 붙은 학습 데이터가 필수입니다. 라벨이 없다는 전제를 충족할 수 없습니다." },
    C: { en: "クラスタリングは類似度でグループ化するだけで、各クラスタがポジティブ / ネガティブ / 中立のどれに対応するかを保証しません。", ko: "클러스터링은 유사도로 그룹화할 뿐, 각 클러스터가 긍정 / 부정 / 중립 중 어느 것에 대응하는지 보장하지 않습니다." },
    D: { en: "教師あり学習のためラベル付きデータが必要なうえ、BigQuery の外へデータを出すことになり、BigQuery 内で完結させたいという要件から外れます。", ko: "지도 학습이라 라벨 데이터가 필요한 데다, BigQuery 밖으로 데이터를 내보내게 되어 BigQuery 안에서 끝내고 싶다는 요건에서 벗어납니다." }
  },
  explanationAll: {
    en: "ラベル付きデータがない状態で意味的な分類を行うには、基盤モデルにプロンプトで指示するアプローチが適します。BigQuery のリモートモデルを介した ML.GENERATE_TEXT なら、SQL の中から Gemini を呼び出して分類結果を得られ、分析を BigQuery 内で完結できます。なお新規クエリでは同等の機能を提供する AI.GENERATE_TEXT の利用が推奨されています。ロジスティック回帰やカスタム トレーニングによる分類器は教師あり学習でラベルが必須で、クラスタリングは各クラスタの意味を保証しません。",
    ko: "라벨 데이터가 없는 상태에서 의미적 분류를 하려면, 기반 모델에 프롬프트로 지시하는 접근 방식이 적합합니다. BigQuery 원격 모델을 거친 ML.GENERATE_TEXT라면 SQL 안에서 Gemini를 호출해 분류 결과를 얻을 수 있고, 분석을 BigQuery 안에서 끝낼 수 있습니다. 덧붙여 새 쿼리에서는 같은 기능을 제공하는 AI.GENERATE_TEXT 사용이 권장됩니다. 로지스틱 회귀나 커스텀 트레이닝 분류기는 지도 학습이라 라벨이 필수이고, 클러스터링은 각 클러스터의 의미를 보장하지 않습니다."
  },
  refs: [],
  keywords: [
    ["ポジティブ / ネガティブ / 中立に分類", "<b>정해진 의미</b>의 클래스로 분류(감성 분석)", "C 약화"],
    ["ラベル付きデータはない", "지도 학습(로지스틱 회귀·분류기) 불가", "B·D 제외"],
    ["BigQuery 内で完結", "SQL에서 Gemini 호출 = 원격 모델 + <mark>ML.GENERATE_TEXT / AI.GENERATE_TEXT</mark>", "A, D 제외"],
    ["KMEANS で 3 クラスタ", "유사도로 묶을 뿐 <mark>클러스터의 의미는 보장 안 됨</mark>", "C 제외"],
    ["AI.GENERATE_TEXT", "새 쿼리 권장 함수(ML.GENERATE_TEXT와 같은 기능)", "—"]
  ],
  keywordNote: "일본어 표기: リモートモデル = remote model(BigQuery에서 Agent Platform 모델을 참조), 教師あり学習 = supervised learning, 教師なし学習 = unsupervised learning, クラスタリング = clustering, 正解ラベル = ground-truth label, 中立 = neutral. 함수 이름(ML.GENERATE_TEXT, AI.GENERATE_TEXT, KMEANS)은 영어 그대로.",
  whyWrong: "<p>“라벨이 없다 → 비지도 학습 → 클러스터링”으로 연결한 것으로 보입니다. 라벨이 없을 때 쓸 수 있는 방법이라는 점은 맞지만, 이 문제는 <mark>긍정/부정/중립이라는 의미가 정해진 클래스</mark>로 나누라고 합니다.</p>\n<p>KMEANS는 리뷰를 “비슷한 것끼리” 3묶음으로 나눌 뿐이고, 그 기준은 감성이 아니라 주제(배송·가격·품질)나 문장 길이일 수도 있습니다. 어느 클러스터가 “긍정”인지 정해 주지 않으므로 사람이 다시 라벨을 붙여야 합니다.</p>\n<p>단서: <b>클래스 이름이 미리 정해져 있으면</b> 클러스터링이 아니라 분류 문제입니다. 라벨 없이 분류하는 방법은 기반 모델 프롬프트(제로샷 분류)입니다.</p>",
  whyRight: "<p>Gemini는 학습 없이도 “이 리뷰를 positive / negative / neutral 중 하나로 답하라”는 지시를 이해합니다(<mark>제로샷 분류</mark>). BigQuery에서는 원격 모델을 만들어 SQL로 호출합니다.</p>\n<pre><code>-- 1회: Agent Platform의 Gemini를 가리키는 원격 모델\nCREATE OR REPLACE MODEL `ds.gemini`\n  REMOTE WITH CONNECTION `us.my_conn`\n  OPTIONS (endpoint = 'gemini-2.5-flash');\n\n-- 분류(새 쿼리 권장: AI.GENERATE_TEXT)\nSELECT review_id, ml_generate_text_llm_result AS sentiment\nFROM ML.GENERATE_TEXT(MODEL `ds.gemini`,\n  (SELECT review_id,\n     CONCAT('次のレビューを positive / negative / neutral のいずれか1語で分類: ', text) AS prompt\n   FROM `ds.reviews`),\n  STRUCT(0 AS temperature, TRUE AS flatten_json_output));</code></pre>\n<p>데이터가 BigQuery 밖으로 나가지 않고(“BigQuery 内で完結”), 라벨도 필요 없습니다. 출력 형식을 고정하려면 <code>temperature 0</code>과 구조화 출력(스키마 지정)을 함께 씁니다.</p>",
  others: {
    B: "로지스틱 회귀는 지도 학습이라 정답 라벨이 있어야 학습할 수 있습니다. “라벨 없음” 전제와 맞지 않습니다.",
    D: "지도 학습이라 라벨이 필요하고, CSV로 내보내면 BigQuery 밖으로 데이터가 나가 “BigQuery 안에서 완결” 요건도 어깁니다."
  },
  rules: [
    ["라벨 없음 + 정해진 의미의 클래스로 분류", "Gemini 프롬프트(제로샷 분류)"],
    ["BigQuery 안에서 Gemini 호출", "원격 모델 + AI.GENERATE_TEXT(권장) / ML.GENERATE_TEXT"],
    ["라벨 없음 + 자연스러운 그룹 발견(세그먼트)", "KMEANS 클러스터링"],
    ["라벨 있음 + 표 데이터 분류", "LOGISTIC_REG, BOOSTED_TREE 등 지도 학습"],
    ["단순 감성 점수만 필요", "Natural Language API 감성 분석도 후보(BigQuery 완결이면 Gemini 원격 모델)"]
  ],
  oneLine: "클래스 이름이 정해져 있고 라벨이 없으면 Gemini 프롬프트 분류. BigQuery 안에서는 원격 모델 + AI.GENERATE_TEXT. 클러스터링은 의미를 보장하지 않는다.",
  tip: "500만 건이면 비용과 쿼터가 문제가 됩니다. 작은 모델(Flash-Lite)을 쓰고, 출력은 한 단어로 제한해 출력 토큰을 줄이고, 결과를 테이블로 저장해 재사용합니다. 대량 처리는 Gemini 배치 예측을 쓰는 방법도 있습니다. BigQuery에는 감성 분석 전용 <code>AI.CLASSIFY</code>·<code>AI.IF</code> 같은 관리형 AI 함수도 추가되고 있으니, 문제에 나오면 같은 계열(프롬프트 기반, 라벨 불필요)로 이해하면 됩니다."
},
{
  id: 8,
  title: "Cloud Storage에 매일 도착하는 수 TB JSON 로그 전처리(파싱·필터·윈도 집계), 배치·스트리밍 같은 로직, 운영 부담 최소 → Dataflow + Apache Beam",
  added: "2026-11-27",
  tags: ["Dataflow", "Apache Beam", "전처리 도구 선택", "배치·스트리밍 통합", "서버리스", "Managed Service for Apache Spark"],
  mine: "C",
  correct: "C",
  guess: true,
  section: "2.1",
  freq: "high",
  freqNote: "시험 가이드 2.1 “規模と複雑さに応じた、適切なデータ前処理ツールの選択（BigQuery [SQL]、Dataflow、Apache Spark、インメモリ Python フレームワーク）”에 선택지 4개가 그대로 나옵니다. <b>“배치·스트리밍 같은 코드 + 서버리스 = Dataflow(Beam), 작은 데이터 = pandas, Spark 자산 = Managed Service for Apache Spark”</b>를 가져가면 됩니다.",
  question: {
    en: "データ エンジニアリング チームが、Cloud Storage に日次で到着する数 TB の JSON ログを ML トレーニング用に前処理します。処理内容はパースとフィルタリング、ウィンドウ集計で、バッチとストリーミングの両方で同じロジックを使いたいと考えています。運用負荷は最小化したいです。最も適したツールはどれですか。",
    ko: "데이터 엔지니어링 팀이 Cloud Storage에 매일 도착하는 수 TB의 JSON 로그를 ML 학습용으로 전처리합니다. 처리 내용은 파싱과 필터링, 윈도 집계이며, 배치와 스트리밍 양쪽에서 같은 로직을 쓰고 싶습니다. 운영 부담은 최소화하고 싶습니다. 가장 적합한 도구는 무엇입니까?"
  },
  options: {
    A: { en: "Agent Platform Workbench のノートブックで pandas を使って処理する", ko: "Agent Platform Workbench 노트북에서 pandas를 사용해 처리한다" },
    B: { en: "Managed Service for Apache Spark のクラスタでバッチ処理する", ko: "Managed Service for Apache Spark 클러스터에서 배치 처리한다" },
    C: { en: "Dataflow で Apache Beam パイプラインを実装する", ko: "Dataflow에서 Apache Beam 파이프라인을 구현한다" },
    D: { en: "BigQuery に外部テーブルとして読み込み、SQL で処理する", ko: "BigQuery에 외부 테이블로 읽어 들여, SQL로 처리한다" }
  },
  explanation: {
    A: { en: "pandas は単一マシンのメモリに収まるデータを前提としており、日次数 TB のデータ処理には適しません。", ko: "pandas는 단일 머신의 메모리에 들어가는 데이터를 전제로 하므로, 일일 수 TB의 데이터 처리에는 적합하지 않습니다." },
    B: { en: "Spark でも Structured Streaming で同様の記述は可能ですが、選択肢のようにクラスタを構成する場合はサイジングとチューニングの運用が残ります。", ko: "Spark로도 Structured Streaming으로 비슷한 기술이 가능하지만, 선택지처럼 클러스터를 구성하는 경우는 사이징과 튜닝 운영이 남습니다." },
    C: { en: "正解です。Apache Beam はバッチとストリーミングを同一のコードで表現できる統一プログラミング モデルを提供し、Dataflow はサーバーレスで自動スケーリングするためクラスタ管理が不要です。", ko: "정답입니다. Apache Beam은 배치와 스트리밍을 같은 코드로 표현할 수 있는 통합 프로그래밍 모델을 제공하고, Dataflow는 서버리스로 자동 확장하므로 클러스터 관리가 필요 없습니다." },
    D: { en: "バッチ集計には有効ですが、ストリーミングの継続的な処理を同じロジックで扱う要件には合致しません。", ko: "배치 집계에는 유효하지만, 스트리밍의 지속적인 처리를 같은 로직으로 다루는 요건에는 맞지 않습니다." }
  },
  explanationAll: {
    en: "Apache Beam はバッチとストリーミングを単一のパイプライン コードで記述でき、Dataflow はそれをサーバーレスで実行してワーカーを自動スケーリングします。クラスタのプロビジョニングやチューニングが不要なため運用負荷を最小化できます。Managed Service for Apache Spark（旧 Dataproc）でも大規模処理は可能ですが、選択肢のようにクラスタを構成する場合はサイジングと運用の手間が残ります。pandas は規模の点で不適です。",
    ko: "Apache Beam은 배치와 스트리밍을 단일 파이프라인 코드로 기술할 수 있고, Dataflow는 그것을 서버리스로 실행해 워커를 자동 확장합니다. 클러스터 프로비저닝이나 튜닝이 필요 없으므로 운영 부담을 최소화할 수 있습니다. Managed Service for Apache Spark(옛 Dataproc)로도 대규모 처리는 가능하지만, 선택지처럼 클러스터를 구성하는 경우는 사이징과 운영 수고가 남습니다. pandas는 규모 면에서 부적합합니다."
  },
  refs: [],
  keywords: [
    ["バッチとストリーミングの両方で同じロジック", "<mark>Apache Beam</mark> 통합 프로그래밍 모델", "C"],
    ["運用負荷は最小化", "서버리스·자동 확장 = <mark>Dataflow</mark>(클러스터 관리 없음)", "B 제외"],
    ["日次で数 TB", "단일 머신 메모리 초과", "A 제외"],
    ["ウィンドウ集計（ストリーミング）", "스트리밍 윈도 처리. 외부 테이블 SQL은 배치용", "D 제외"],
    ["Managed Service for Apache Spark（旧 Dataproc）", "Spark 자산 재사용엔 좋지만 클러스터 사이징·튜닝 운영이 남음", "B"]
  ],
  keywordNote: "일본어 표기: 統一プログラミング モデル = unified programming model, ウィンドウ集計 = window aggregation, 自動スケーリング = autoscaling, サーバーレス = serverless, 外部テーブル = external table, パース = parse. Managed Service for Apache Spark = 옛 Dataproc(가이드 2.1은 “Apache Spark”로만 표기).",
  whyWrong: "",
  whyRight: "<p>결정적인 조건은 두 개입니다.</p>\n<ol><li><b>“배치와 스트리밍에서 같은 로직”</b> → Apache Beam은 같은 파이프라인 코드를 배치(Cloud Storage 파일)와 스트리밍(Pub/Sub) 소스에 모두 쓸 수 있는 <mark>통합 프로그래밍 모델</mark>입니다. 윈도 집계도 Beam의 기본 기능입니다.</li>\n<li><b>“운영 부담 최소”</b> → Dataflow는 Beam을 <mark>서버리스</mark>로 실행하고 워커를 자동 확장합니다. 클러스터 크기 결정·튜닝이 없습니다.</li></ol>\n<div class=\"tbl\"><table><thead><tr><th>도구(가이드 2.1)</th><th>맞는 상황</th></tr></thead><tbody>\n<tr><td>인메모리 Python(pandas)</td><td>한 대 메모리에 들어가는 작은 데이터, 탐색</td></tr>\n<tr><td>BigQuery SQL</td><td>BigQuery에 있는 정형 데이터의 배치 변환·집계</td></tr>\n<tr><td><mark>Dataflow(Beam)</mark></td><td>대규모, 배치+스트리밍 통합, 서버리스</td></tr>\n<tr><td>Managed Service for Apache Spark</td><td>기존 Spark·Hadoop 코드 재사용, Spark ML 생태계</td></tr>\n</tbody></table></div>",
  others: {
    A: "pandas는 한 대의 메모리에 데이터가 들어간다는 전제입니다. 매일 수 TB는 처리할 수 없습니다(탐색·작은 샘플용).",
    B: "Spark Structured Streaming으로 비슷하게 짤 수는 있지만, 클러스터를 만들어 쓰면 사이징·튜닝·운영이 남습니다. 기존 Spark 코드가 있다는 조건이 없으면 Dataflow가 앞섭니다(Spark 서버리스 실행 옵션도 있지만 선택지는 클러스터).",
    D: "외부 테이블 + SQL은 배치 집계에는 좋지만, 스트리밍의 연속 처리를 같은 로직으로 다루는 요건을 충족하지 못합니다."
  },
  rules: [
    ["배치·스트리밍 같은 로직 + 서버리스·운영 최소", "Dataflow(Apache Beam)"],
    ["기존 Spark·Hadoop 코드 재사용", "Managed Service for Apache Spark(옛 Dataproc)"],
    ["BigQuery에 있는 정형 데이터 배치 변환", "BigQuery SQL(또는 BigQuery ML TRANSFORM)"],
    ["메모리에 들어가는 작은 데이터·탐색", "pandas 등 인메모리 Python(Workbench·Colab Enterprise)"],
    ["학습-서빙 같은 전처리를 TF로", "TensorFlow Transform(Beam/Dataflow 위에서 실행)"]
  ],
  oneLine: "배치와 스트리밍을 같은 코드로, 운영 최소면 Dataflow(Apache Beam). pandas는 작은 데이터, Spark는 기존 Spark 자산이 있을 때.",
  tip: "ML 전처리에서 Dataflow가 자주 나오는 또 하나의 이유는 <b>TensorFlow Transform(TFT)</b>입니다. TFT는 Beam 위에서 돌아가며, 학습 데이터 전체로 계산한 통계(평균·어휘 등)를 그래프로 저장해 서빙 때 같은 변환을 적용합니다(BigQuery ML TRANSFORM 절과 같은 목적, Q2 참고). PDE 노트의 Dataflow·Beam 정리(윈도·워터마크·지연 데이터)도 그대로 쓸 수 있습니다."
},
{
  id: 9,
  title: "여러 팀이 같은 특징량(최근 30일 구매 횟수)을 제각각 계산 → 정의 불일치·학습-서빙 스큐, 온라인 저지연 조회 → Agent Platform Feature Store 등록 + 온라인 서빙",
  added: "2026-11-30",
  tags: ["Feature Store", "온라인 서빙", "학습-서빙 스큐", "특징량 공유", "Memorystore", "구체화된 뷰"],
  mine: "D",
  correct: "D",
  section: ["2.1", "4.2"],
  freq: "high",
  freqNote: "시험 가이드 2.1 “Feature Store での特徴量の作成と統合”와 4.2 “Feature Store を使用した特徴の管理とサービング”에 이름이 직접 나옵니다. <b>“팀 간 특징량 공유 + 학습-서빙 일관성 + 온라인 저지연 = Feature Store”</b>는 PMLE의 대표 패턴입니다.",
  question: {
    en: "複数の ML チームが、それぞれ独自に「直近 30 日の購入回数」という特徴量を計算しており、定義のばらつきとトレーニング / サービング スキューが問題になっています。特徴量を一元管理し、オンライン推論では低レイテンシで取得できるようにしたいです。最も適した仕組みはどれですか。",
    ko: "여러 ML 팀이 각자 독자적으로 「최근 30일 구매 횟수」라는 특징량을 계산하고 있어, 정의의 편차와 학습 / 서빙 스큐가 문제가 되고 있습니다. 특징량을 일원 관리하고, 온라인 추론에서는 낮은 지연 시간으로 가져올 수 있게 하고 싶습니다. 가장 적합한 구조는 무엇입니까?"
  },
  options: {
    A: { en: "特徴量計算の SQL を Git リポジトリで共有し、各チームが自分のパイプラインにコピーして日次バッチで実行する", ko: "특징량 계산 SQL을 Git 저장소에서 공유하고, 각 팀이 자기 파이프라인에 복사해 일일 배치로 실행한다" },
    B: { en: "各チームの特徴量を BigQuery のマテリアライズド ビューとして公開し、相互に参照させる", ko: "각 팀의 특징량을 BigQuery의 구체화된 뷰로 공개하고, 서로 참조하게 한다" },
    C: { en: "Memorystore に特徴量をキャッシュし、各チームが独自のキー設計で直接読み書きする", ko: "Memorystore에 특징량을 캐시하고, 각 팀이 독자적인 키 설계로 직접 읽고 쓴다" },
    D: { en: "Agent Platform Feature Store で特徴量を登録し、オンライン サービングを構成する", ko: "Agent Platform Feature Store에 특징량을 등록하고, 온라인 서빙을 구성한다" }
  },
  explanation: {
    A: { en: "定義の共有にはなりますが、コピーの改変や実行タイミングのずれを防げず、オンライン推論向けの低レイテンシ提供も担保されません。", ko: "정의 공유는 되지만, 복사본의 수정이나 실행 타이밍의 차이를 막을 수 없고, 온라인 추론용 저지연 제공도 담보되지 않습니다." },
    B: { en: "定義の共有と再利用には役立ちますが、BigQuery はオンライン推論に必要なミリ秒単位の応答を前提とした設計ではありません。", ko: "정의 공유와 재사용에는 도움이 되지만, BigQuery는 온라인 추론에 필요한 밀리초 단위 응답을 전제로 한 설계가 아닙니다." },
    C: { en: "低レイテンシの読み出しはできますが、特徴量の定義・メタデータ・バージョンを管理する仕組みがなく、定義のばらつきという根本問題が残ります。", ko: "저지연 읽기는 가능하지만, 특징량의 정의·메타데이터·버전을 관리하는 구조가 없어, 정의 편차라는 근본 문제가 남습니다." },
    D: { en: "正解です。Feature Store は特徴量の定義と値を一元管理し、トレーニング用の取得とオンライン推論向けの低レイテンシ サービングの両方を同じ定義から提供します。", ko: "정답입니다. Feature Store는 특징량의 정의와 값을 일원 관리하고, 학습용 조회와 온라인 추론용 저지연 서빙 양쪽을 같은 정의에서 제공합니다." }
  },
  explanationAll: {
    en: "Feature Store は、特徴量の定義とメタデータを一元管理したうえで、トレーニング用のバッチ取得とオンライン推論向けの低レイテンシ サービングを同一の定義から提供します。これにより複数チーム間の定義のばらつきと、トレーニングと推論で異なる計算をしてしまうスキューの双方に対処できます。SQL の共有やマテリアライズド ビューはオンライン提供の要件を満たせず、Memorystore は管理機能を欠きます。",
    ko: "Feature Store는 특징량의 정의와 메타데이터를 일원 관리한 뒤, 학습용 배치 조회와 온라인 추론용 저지연 서빙을 동일한 정의에서 제공합니다. 이로써 여러 팀 간의 정의 편차와, 학습과 추론에서 다른 계산을 해 버리는 스큐 양쪽에 대처할 수 있습니다. SQL 공유나 구체화된 뷰는 온라인 제공 요건을 충족하지 못하고, Memorystore는 관리 기능이 없습니다."
  },
  refs: [],
  keywords: [
    ["複数チームが独自に計算 / 定義のばらつき", "특징량 정의를 <mark>한곳에서 관리·공유</mark>", "A·C 약화"],
    ["トレーニング / サービング スキュー", "학습과 서빙이 <mark>같은 정의·값</mark>을 쓰게 함", "D"],
    ["オンライン推論で低レイテンシ", "밀리초 조회 = <mark>온라인 서빙</mark>(BigQuery 직접 조회 아님)", "B 제외"],
    ["Memorystore・独自のキー設計", "빠르지만 정의·메타데이터·버전 관리 없음", "C 제외"],
    ["Feature Store・オンライン サービング", "오프라인(BigQuery) + 온라인 서빙을 같은 정의로", "D가 정답"]
  ],
  keywordNote: "일본어 표기: 特徴量 = feature, 一元管理 = 일원(중앙) 관리, オンライン サービング = online serving, オンライン推論 = online inference, マテリアライズド ビュー = materialized view(구체화된 뷰), 低レイテンシ = low latency. Feature Store 이름은 영어 그대로(옛 Vertex AI Feature Store).",
  whyWrong: "",
  whyRight: "<p>요구는 세 가지이고, 셋을 동시에 만족하는 것은 Feature Store뿐입니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>요구</th><th>A SQL 공유</th><th>B 구체화된 뷰</th><th>C Memorystore</th><th>D Feature Store</th></tr></thead><tbody>\n<tr><td>정의 일원 관리</td><td>△ 복사·수정됨</td><td>○</td><td>✕</td><td>○ 메타데이터·버전</td></tr>\n<tr><td>학습-서빙 일관성</td><td>✕</td><td>△</td><td>✕</td><td>○ 같은 정의에서 둘 다 제공</td></tr>\n<tr><td>온라인 저지연</td><td>✕</td><td>✕ 밀리초 응답 아님</td><td>○</td><td>○ 온라인 서빙</td></tr>\n</tbody></table></div>\n<p>현재 Agent Platform Feature Store는 <mark>BigQuery 테이블·뷰를 오프라인 스토어(데이터 원천)</mark>로 쓰고, 여기서 <b>온라인 스토어</b>로 동기화해 저지연으로 제공합니다. 학습은 BigQuery에서 시점 기준(point-in-time) 조회로, 추론은 온라인 스토어에서 같은 특징량을 읽으므로 스큐가 줄어듭니다.</p>",
  others: {
    A: "SQL을 공유해도 각 팀이 복사해 고치거나 실행 시점이 달라지면 값이 어긋납니다. 온라인 저지연 제공 수단도 없습니다.",
    B: "구체화된 뷰는 정의 공유·재사용에는 도움이 되지만, BigQuery는 온라인 추론의 밀리초 단위 응답용이 아닙니다(Feature Store에서는 오프라인 원천 역할).",
    C: "Memorystore는 빠르지만 단순 키-값 캐시라서 특징량 정의·메타데이터·버전을 관리하지 못합니다. 팀마다 키 설계가 다르면 오히려 불일치가 커집니다."
  },
  rules: [
    ["여러 팀이 특징량 공유 + 학습-서빙 일관성 + 온라인 저지연", "Agent Platform Feature Store(온라인 서빙)"],
    ["Feature Store의 오프라인 원천", "BigQuery 테이블·뷰"],
    ["학습 데이터에 과거 시점의 특징량", "시점 기준(point-in-time) 조회로 데이터 누수 방지"],
    ["BigQuery만으로 온라인 밀리초 조회", "오답(분석용)"],
    ["Memorystore 직접 캐시", "빠르지만 메타데이터·버전 관리 없음"]
  ],
  oneLine: "특징량 공유 + 학습-서빙 일관성 + 온라인 저지연이면 Feature Store. BigQuery가 오프라인 원천, 온라인 스토어가 저지연 제공.",
  tip: "Feature Store 온라인 서빙에는 <b>Bigtable 온라인 서빙</b>(대용량)과 <b>최적화된 온라인 서빙</b>(초저지연, 임베딩 벡터 검색 지원)이 있습니다. 동기화 주기(cron)나 연속 동기화 설정은 freq “중간” 수준의 세부지만, 문제에 “특징값이 몇 분 늦어도 된다/안 된다”가 나오면 이 설정을 떠올리면 됩니다. PDE 노트의 Feature Store 정리도 같은 새 구조를 다룹니다."
},
{
  id: 10,
  title: "환자 문진 텍스트의 이름·전화·주소를 데이터 사이언스 팀에 안 보이게 + 같은 환자 레코드는 결합 가능해야 → Sensitive Data Protection 암호 기반 토큰화(결정적 가명화)",
  added: "2026-11-30",
  tags: ["Sensitive Data Protection", "PII", "가명화", "결정적 토큰화", "마스킹", "비식별화"],
  mine: "B",
  correct: "A",
  section: "2.1",
  freq: "high",
  freqNote: "시험 가이드 2.1 “データ プライバシーの確保と機密情報（個人を特定できる情報 [PII] など）の取り扱い”에 해당합니다. <b>“숨기되 결합(조인)은 가능해야 → 결정적 토큰화(가명화), 결합이 필요 없으면 마스킹·삭제”</b>를 가져가면 됩니다.",
  question: {
    en: "医療系スタートアップが、患者の問診テキストを使って ML モデルをトレーニングします。データには氏名・電話番号・住所が含まれており、データ サイエンス チームには実データを見せずに分析させる必要があります。一方で、同じ患者に関するレコードは同一人物として結合できる必要があります。最も適したアプローチはどれですか。",
    ko: "의료 계열 스타트업이 환자의 문진 텍스트를 사용해 ML 모델을 학습시킵니다. 데이터에는 이름·전화번호·주소가 포함되어 있고, 데이터 사이언스 팀에는 실제 데이터를 보여 주지 않고 분석하게 해야 합니다. 한편, 같은 환자에 관한 레코드는 동일 인물로 결합할 수 있어야 합니다. 가장 적합한 접근 방식은 무엇입니까?"
  },
  options: {
    A: { en: "Sensitive Data Protection の暗号ベースのトークン化（決定的な仮名化）で識別子を置き換える", ko: "Sensitive Data Protection의 암호 기반 토큰화(결정적 가명화)로 식별자를 바꾼다" },
    B: { en: "Sensitive Data Protection のマスキングで氏名・電話番号・住所の該当文字をすべてアスタリスクに置換する", ko: "Sensitive Data Protection의 마스킹으로 이름·전화번호·주소의 해당 문자를 모두 별표로 바꾼다" },
    C: { en: "氏名・電話番号・住所の該当カラムをテーブルから完全に削除してから共有する", ko: "이름·전화번호·주소 해당 열을 테이블에서 완전히 삭제한 뒤 공유한다" },
    D: { en: "IAM でデータ サイエンス チームに読み取り権限を付与せず、集計結果のみを共有する", ko: "IAM으로 데이터 사이언스 팀에 읽기 권한을 부여하지 않고, 집계 결과만 공유한다" }
  },
  explanation: {
    A: { en: "正解です。決定的なトークン化は同じ入力値を常に同じトークンに変換するため、実データを露出させずにレコード間の結合キーとしての一貫性を保てます。", ko: "정답입니다. 결정적 토큰화는 같은 입력값을 항상 같은 토큰으로 변환하므로, 실제 데이터를 노출하지 않고 레코드 간 결합 키로서의 일관성을 유지할 수 있습니다." },
    B: { en: "マスキングは元の値を復元も区別もできない形に潰すため、同一人物のレコードを結合するという要件を満たせません。", ko: "마스킹은 원래 값을 복원도 구별도 할 수 없는 형태로 뭉개기 때문에, 동일 인물의 레코드를 결합한다는 요건을 충족할 수 없습니다." },
    C: { en: "識別子を削除すると同一人物の判定ができなくなり、レコードの結合という要件を満たせません。", ko: "식별자를 삭제하면 동일 인물 판정을 할 수 없게 되어, 레코드 결합이라는 요건을 충족할 수 없습니다." },
    D: { en: "アクセス制御は有効な補完策ですが、チームに分析させるという前提と両立しません。データ自体を安全に扱えるようにする対策が必要です。", ko: "접근 제어는 유효한 보완책이지만, 팀에 분석하게 한다는 전제와 양립하지 않습니다. 데이터 자체를 안전하게 다룰 수 있게 하는 대책이 필요합니다." }
  },
  explanationAll: {
    en: "実データを露出させずに参照整合性を保ちたい場合は、決定的なトークン化（仮名化）が適します。同じ原文が常に同じトークンへ変換されるため、複数レコード間で同一人物を突き合わせられます。マスキングやカラム削除は情報を不可逆に失うため結合ができず、アクセス権を与えないという運用はチームに分析させる要件と矛盾します。",
    ko: "실제 데이터를 노출하지 않고 참조 무결성을 유지하고 싶은 경우는 결정적 토큰화(가명화)가 적합합니다. 같은 원문이 항상 같은 토큰으로 변환되므로, 여러 레코드 간에 동일 인물을 대조할 수 있습니다. 마스킹이나 열 삭제는 정보를 비가역적으로 잃기 때문에 결합이 불가능하고, 접근 권한을 주지 않는 운영은 팀에 분석하게 한다는 요건과 모순됩니다."
  },
  refs: [],
  keywords: [
    ["実データを見せずに分析させる", "PII 비식별화 필요(Sensitive Data Protection)", "D 제외"],
    ["同じ患者のレコードを同一人物として結合", "같은 입력 → 같은 출력 = <mark>결정적(deterministic)</mark> 변환 필요", "B·C 제외"],
    ["暗号ベースのトークン化（決定的な仮名化）", "키로 암호화한 토큰. 같은 값은 항상 같은 토큰 → <mark>조인 키 유지</mark>", "A가 정답"],
    ["マスキング（アスタリスク）", "값을 뭉개 구별 불가(모두 ****) → 결합 불가", "B"],
    ["カラム削除 / 集計結果のみ", "식별 불가 / 분석 불가", "C·D"]
  ],
  keywordNote: "일본어 표기(문제집): 暗号ベースのトークン化 = cryptographic tokenization, 決定的な仮名化 = deterministic pseudonymization, マスキング = masking, 識別子 = identifier, 参照整合性 = referential integrity, 不可逆 = irreversible. 변환 방식 이름(Deterministic encryption, Format-preserving encryption, CryptoHashConfig)은 영어 그대로 외워 두면 안전합니다.",
  whyWrong: "<p>“실제 데이터를 보이지 않게”만 보고 가장 확실히 가리는 마스킹을 고른 것으로 보입니다. 문제의 두 번째 조건 “<mark>同じ患者に関するレコードは同一人物として結合できる</mark>”를 놓쳤습니다.</p>\n<p>마스킹은 <code>山田太郎 → ****</code>, <code>佐藤花子 → ****</code>처럼 모든 값을 같은 모양으로 뭉갭니다. 그러면 어느 레코드가 같은 환자인지 구별할 수 없어 조인이 불가능합니다.</p>\n<p>단서: “숨겨라” + “<b>그래도 같은 사람끼리 연결(結合·突き合わせ)</b>”이 함께 나오면 <b>결정적</b> 변환(토큰화·해시)입니다.</p>",
  whyRight: "<p>Sensitive Data Protection(옛 Cloud DLP)의 비식별화 방식은 “<b>결합이 필요한가</b>”, “<b>원래 값으로 되돌릴 필요가 있는가</b>”로 고릅니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>방식</th><th>같은 값 → 같은 출력</th><th>복원</th><th>맞는 상황</th></tr></thead><tbody>\n<tr><td>마스킹(****)</td><td>✕(구별 불가)</td><td>✕</td><td>화면 표시용, 결합 불필요</td></tr>\n<tr><td>삭제·대체(<code>[PERSON_NAME]</code>)</td><td>✕</td><td>✕</td><td>자유 텍스트에서 PII 제거</td></tr>\n<tr><td>암호 해시(CryptoHash)</td><td>○</td><td>✕</td><td>결합만 필요, 되돌릴 일 없음</td></tr>\n<tr><td><mark>결정적 암호화 토큰화</mark>(Deterministic / FPE)</td><td>○</td><td>○(키 보유자만)</td><td>결합 + 필요 시 재식별</td></tr>\n<tr><td>버킷화·날짜 이동</td><td>—</td><td>✕</td><td>나이·날짜를 대략적으로 남김</td></tr>\n</tbody></table></div>\n<p>같은 이름은 항상 같은 토큰(예: <code>TOKEN_8f3a…</code>)으로 바뀌므로, 팀은 실제 값을 모른 채 같은 환자의 레코드를 결합해 분석할 수 있습니다. 키는 Cloud KMS로 관리합니다.</p>",
  others: {
    C: "열을 지우면 동일 인물을 판정할 단서가 없어져 결합 요건을 충족하지 못합니다. 또 문진 <b>텍스트 본문</b> 안에 들어 있는 이름·전화번호는 열 삭제로 지워지지 않습니다(SDP 검사가 필요).",
    D: "읽기 권한을 주지 않으면 팀이 분석을 할 수 없습니다. IAM은 보완책이고, 데이터 자체를 비식별화해야 합니다."
  },
  rules: [
    ["PII를 숨기되 같은 사람끼리 결합 필요", "결정적 토큰화(가명화) / 암호 해시"],
    ["결합 + 나중에 원래 값으로 재식별 필요", "결정적 암호화·FPE(형식 보존 암호화), 키는 Cloud KMS"],
    ["결합 불필요, 보이지만 않으면 됨", "마스킹·삭제·대체"],
    ["자유 텍스트 속 PII 탐지", "Sensitive Data Protection 검사(infoType)"],
    ["“권한을 안 주고 집계만 공유”", "분석 요건과 모순(IAM은 보완책)"]
  ],
  oneLine: "숨기면서 같은 사람끼리 결합하려면 결정적 토큰화(가명화). 마스킹·삭제는 결합 키까지 없애 버린다.",
  tip: "학습 데이터에 PII가 남으면 모델이 그것을 외워 생성 결과로 내보낼 위험(데이터 유출)이 있어, PMLE에서는 6.1 책임 있는 AI와도 연결됩니다. 실무에서는 BigQuery·Cloud Storage를 SDP <b>검색(discovery)</b>으로 먼저 스캔해 어디에 PII가 있는지 파악하고, 비식별화 템플릿을 Dataflow 파이프라인에 넣어 학습 데이터 생성 단계에서 자동 적용합니다."
},
{
  id: 11,
  title: "인터넷 직접 접근 금지 정책에서 Workbench 노트북 사용 (2개) → 외부 IP 없이 Private Google Access 서브넷 + VPC Service Controls 서비스 경계",
  added: "2026-11-30",
  tags: ["Workbench", "Private Google Access", "VPC Service Controls", "Cloud NAT", "외부 IP", "노트북 보안"],
  mine: "BD",
  correct: "DE",
  section: "2.2",
  freq: "high",
  freqNote: "시험 가이드 2.2 “ノートブック環境の構築と実行時における…セキュリティのベスト プラクティス”에 해당합니다. <b>“인터넷 금지 = 외부 IP 없음 + Private Google Access(Google API만 내부 경로), 유출 방지 = VPC Service Controls, Cloud NAT는 인터넷으로 나가는 장치”</b>를 가져가면 됩니다.",
  question: {
    en: "金融機関のセキュリティ ポリシーにより、ML の開発環境からインターネットへ直接アクセスすることが禁止されています。データ サイエンティストは Agent Platform Workbench のインスタンスでノートブックを使いたいと考えています。ポリシーに準拠しつつ利用可能にするための構成として適切なものを 2 つ選んでください。",
    ko: "금융 기관의 보안 정책에 따라, ML 개발 환경에서 인터넷으로 직접 접근하는 것이 금지되어 있습니다. 데이터 사이언티스트는 Agent Platform Workbench 인스턴스에서 노트북을 쓰고 싶어 합니다. 정책을 준수하면서 이용할 수 있게 하는 구성으로 적절한 것을 2개 고르십시오."
  },
  options: {
    A: { en: "インスタンスに外部 IP を割り当て、ファイアウォールで下り（外向き）通信をすべて拒否する", ko: "인스턴스에 외부 IP를 할당하고, 방화벽으로 아웃바운드(외부 방향) 통신을 모두 거부한다" },
    B: { en: "Cloud NAT を構成してインスタンスからインターネットへ出られるようにする", ko: "Cloud NAT를 구성해 인스턴스에서 인터넷으로 나갈 수 있게 한다" },
    C: { en: "インスタンスの起動時にサービス アカウント キーの JSON をノートブック内に配置する", ko: "인스턴스 시작 시 서비스 계정 키 JSON을 노트북 안에 배치한다" },
    D: { en: "インスタンスを外部 IP なしで作成し、Private Google Access を有効にしたサブネットに配置する", ko: "인스턴스를 외부 IP 없이 만들고, Private Google Access를 사용 설정한 서브넷에 배치한다" },
    E: { en: "VPC Service Controls でサービス境界を設定し、データの持ち出しを防ぐ", ko: "VPC Service Controls로 서비스 경계를 설정해, 데이터 반출을 막는다" }
  },
  explanation: {
    A: { en: "外部 IP を割り当てる時点でポリシーの意図に反します。また下り通信をすべて拒否すると Google API にも到達できず、ノートブックが機能しません。", ko: "외부 IP를 할당하는 시점에서 정책의 의도에 어긋납니다. 또 아웃바운드 통신을 모두 거부하면 Google API에도 도달할 수 없어 노트북이 작동하지 않습니다." },
    B: { en: "Cloud NAT は外部 IP を持たないインスタンスにインターネットへの下り通信を許可する仕組みで、インターネット アクセス禁止というポリシーに反します。", ko: "Cloud NAT는 외부 IP가 없는 인스턴스에 인터넷으로의 아웃바운드 통신을 허용하는 구조라, 인터넷 접근 금지라는 정책에 어긋납니다." },
    C: { en: "サービス アカウント キーの配布は認証情報の漏洩リスクを高めます。インスタンスにアタッチしたサービス アカウントを使うのが推奨される方法です。", ko: "서비스 계정 키 배포는 인증 정보 유출 위험을 높입니다. 인스턴스에 연결한 서비스 계정을 쓰는 것이 권장되는 방법입니다." },
    D: { en: "正解です。外部 IP を持たせずに Private Google Access を有効にすれば、インターネットに出ることなく Google Cloud の API へ到達できます。", ko: "정답입니다. 외부 IP를 갖지 않게 하고 Private Google Access를 사용 설정하면, 인터넷으로 나가지 않고 Google Cloud API에 도달할 수 있습니다." },
    E: { en: "正解です。VPC Service Controls は境界外への API 経由のデータ持ち出しを防ぎ、規制の厳しい環境での標準的な多層防御の構成要素です。", ko: "정답입니다. VPC Service Controls는 경계 밖으로의 API 경유 데이터 반출을 막으며, 규제가 엄격한 환경에서의 표준적인 다층 방어 구성 요소입니다." }
  },
  explanationAll: {
    en: "インターネット アクセスを禁じた環境で Agent Platform Workbench インスタンスを使う標準的な構成は、外部 IP なしのインスタンスを Private Google Access 有効のサブネットに配置し、Google API へは内部経路で到達させることです。加えて VPC Service Controls でサービス境界を設けると、認証情報が漏れた場合でも境界外へのデータ持ち出しを防げます。Cloud NAT や外部 IP の割り当てはインターネット アクセスを許す方向の構成であり要件に反します。",
    ko: "인터넷 접근을 금지한 환경에서 Agent Platform Workbench 인스턴스를 쓰는 표준 구성은, 외부 IP 없는 인스턴스를 Private Google Access가 사용 설정된 서브넷에 배치하고, Google API에는 내부 경로로 도달하게 하는 것입니다. 덧붙여 VPC Service Controls로 서비스 경계를 두면, 인증 정보가 유출된 경우에도 경계 밖으로의 데이터 반출을 막을 수 있습니다. Cloud NAT나 외부 IP 할당은 인터넷 접근을 허용하는 방향의 구성이라 요건에 어긋납니다."
  },
  refs: [],
  keywords: [
    ["インターネットへ直接アクセス禁止", "외부 IP 없음 + 인터넷으로 나가는 경로도 만들지 않음", "A·B 제외"],
    ["Cloud NAT", "외부 IP 없는 VM을 <mark>인터넷으로 내보내는</mark> 장치(금지 정책과 반대)", "B"],
    ["外部 IP なし + Private Google Access", "인터넷 없이 <mark>Google API만 내부 경로</mark>로 접근", "D"],
    ["VPC Service Controls・サービス境界", "API 경유 <mark>데이터 반출 방지</mark>(규제 환경 표준)", "E"],
    ["サービス アカウント キーの JSON", "키 배포는 유출 위험. 연결된 서비스 계정 사용", "C 제외"]
  ],
  keywordNote: "일본어 표기: Private Google Access = 공식 <b>プライベート Google アクセス</b>(옛 표기 限定公開の Google アクセス, 문제집은 영어 그대로), サービス境界 = service perimeter, データの持ち出し = data exfiltration(반출), 外部 IP = external IP, 下り（外向き）通信 = egress, 多層防御 = defense in depth. PCD·PCA 용어집에 같은 표기가 있습니다.",
  whyWrong: "<p>D는 맞혔지만 B(Cloud NAT)를 골랐습니다. Cloud NAT를 “외부 IP 없이 안전하게 통신하는 장치”로 기억한 것으로 보입니다.</p>\n<p>Cloud NAT의 역할은 정반대입니다. 외부 IP가 없는 VM이 <mark>인터넷으로 나갈 수 있게</mark> 주소를 변환해 줍니다(pip install, GitHub 접근 등). “인터넷 직접 접근 금지” 정책에서는 오히려 금지 대상입니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>장치</th><th>어디로 가게 해 주나</th></tr></thead><tbody>\n<tr><td>Private Google Access</td><td>외부 IP 없는 VM → <b>Google API만</b>(내부 경로)</td></tr>\n<tr><td>Cloud NAT</td><td>외부 IP 없는 VM → <b>인터넷 전체</b>(아웃바운드)</td></tr>\n</tbody></table></div>\n<p>그래서 두 번째 정답은 <b>유출 방지</b> 계층인 E(VPC Service Controls)였습니다. 금융·의료처럼 “규제가 엄격한” 단어가 나오면 VPC SC가 거의 항상 짝으로 나옵니다.</p>",
  whyRight: "<p>정답은 <b>네트워크 계층</b>과 <b>데이터 유출 방지 계층</b>의 조합입니다.</p>\n<ol><li><mark>외부 IP 없음 + Private Google Access</mark>(D): 인스턴스는 인터넷에 나가지 못하지만, Cloud Storage·BigQuery·Agent Platform API에는 Google 내부 경로로 도달합니다. 노트북이 데이터를 읽고 학습을 제출하는 데 필요한 것은 Google API뿐입니다.</li>\n<li><mark>VPC Service Controls</mark>(E): 프로젝트를 서비스 경계로 감싸, 경계 밖 프로젝트·버킷으로 API를 통한 데이터 복사를 막습니다. 인증 정보가 새도 데이터가 밖으로 나가지 못합니다.</li></ol>\n<p>패키지가 필요하면 인터넷 대신 <b>Artifact Registry의 원격 저장소</b>(PyPI 프록시)나 사전 설치된 커스텀 컨테이너를 씁니다.</p>",
  others: {
    A: "외부 IP를 주는 것 자체가 정책 취지에 어긋나고, 아웃바운드를 전부 막으면 Google API에도 닿지 못해 노트북이 동작하지 않습니다.",
    C: "서비스 계정 키 JSON을 배포하면 키가 유출될 위험이 커집니다. 인스턴스에 연결한 서비스 계정(메타데이터 서버로 토큰 발급)을 씁니다."
  },
  rules: [
    ["인터넷 금지 + Google API는 필요", "외부 IP 없음 + Private Google Access"],
    ["규제 환경에서 데이터 반출 방지", "VPC Service Controls 서비스 경계"],
    ["외부 IP 없는 VM이 인터넷으로 나가야 함", "Cloud NAT(인터넷 금지 정책이면 오답)"],
    ["노트북의 인증", "연결된 서비스 계정(키 JSON 배포 금지)"],
    ["인터넷 없이 Python 패키지 설치", "Artifact Registry 원격 저장소(PyPI 프록시)·커스텀 컨테이너"]
  ],
  oneLine: "인터넷 금지 노트북 = 외부 IP 없음 + Private Google Access, 거기에 VPC Service Controls로 반출 방지. Cloud NAT는 인터넷으로 내보내는 장치라 오답.",
  tip: "Workbench 인스턴스 생성 시 <code>--no-public-ip</code>(외부 IP 없음)와 서브넷의 Private Google Access를 함께 설정합니다. JupyterLab 접속은 인스턴스의 프록시(Google 관리 인증)로 하므로 외부 IP가 없어도 브라우저에서 열 수 있습니다. 조직 정책 <code>constraints/compute.vmExternalIpAccess</code>로 외부 IP 자체를 금지하는 것도 함께 나올 수 있습니다. PCD·PCA 노트의 Private Google Access·VPC SC 정리와 같은 내용입니다."
},
{
  id: 12,
  title: "학습률·배치 크기 40가지 실험의 파라미터와 평가 지표를 한눈에 비교하고 나중에 재현 → Experiments on Agent Platform으로 실행별 기록",
  added: "2026-11-30",
  tags: ["Experiments", "실험 추적", "하이퍼파라미터", "재현성", "Model Registry", "ML Metadata"],
  mine: "B",
  correct: "B",
  section: "2.3",
  freq: "high",
  freqNote: "시험 가이드 2.3 “ML テストのトラッキングと実行”과 “アーティファクト、バージョン、リネージの追跡と比較（Agent Platform の Experiments …）”에 이름이 직접 나옵니다. <b>“실행별 파라미터·지표 비교·재현 = Experiments, 모델 버전·배포 관리 = Model Registry”</b>를 가져가면 됩니다.",
  question: {
    en: "研究チームが、学習率とバッチサイズを変えた 40 通りの実験を実施しました。どのパラメータの組み合わせがどの評価指標につながったかを一覧で比較し、後から再現できるようにしたいです。最も適した仕組みはどれですか。",
    ko: "연구 팀이 학습률과 배치 크기를 바꾼 40가지 실험을 실시했습니다. 어떤 파라미터 조합이 어떤 평가 지표로 이어졌는지를 목록으로 비교하고, 나중에 재현할 수 있게 하고 싶습니다. 가장 적합한 구조는 무엇입니까?"
  },
  options: {
    A: { en: "各実行の結果に実行 ID を付与して Cloud Logging に出力し、ログ エクスプローラで検索する", ko: "각 실행 결과에 실행 ID를 붙여 Cloud Logging에 출력하고, 로그 탐색기로 검색한다" },
    B: { en: "Experiments on Agent Platform で各実行のパラメータと指標を記録する", ko: "Experiments on Agent Platform으로 각 실행의 파라미터와 지표를 기록한다" },
    C: { en: "各実行の結果を BigQuery のテーブルに手動で INSERT する", ko: "각 실행 결과를 BigQuery 테이블에 수동으로 INSERT한다" },
    D: { en: "Model Registry に各実行のモデルをバージョンとして登録する", ko: "Model Registry에 각 실행의 모델을 버전으로 등록한다" }
  },
  explanation: {
    A: { en: "ログは時系列のイベント記録であり、パラメータと指標を横並びで比較したり実行同士を突き合わせたりする用途には向きません。", ko: "로그는 시계열 이벤트 기록이라, 파라미터와 지표를 나란히 비교하거나 실행끼리 대조하는 용도에는 맞지 않습니다." },
    B: { en: "正解です。Experiments は実行ごとにパラメータ・指標・アーティファクトを記録し、複数の実行を横並びで比較する機能を提供します。", ko: "정답입니다. Experiments는 실행마다 파라미터·지표·아티팩트를 기록하고, 여러 실행을 나란히 비교하는 기능을 제공합니다." },
    C: { en: "比較自体は可能ですが、記録が手作業になるため抜け漏れが起きやすく、アーティファクトやリネージとの紐付けも失われます。", ko: "비교 자체는 가능하지만, 기록이 수작업이라 누락이 생기기 쉽고, 아티팩트나 리니지와의 연결도 잃습니다." },
    D: { en: "Model Registry はモデルのバージョン管理とデプロイ管理を担うもので、トレーニング時のハイパーパラメータ探索の比較を目的とした機能ではありません。", ko: "Model Registry는 모델의 버전 관리와 배포 관리를 담당하는 것으로, 학습 시 하이퍼파라미터 탐색의 비교를 목적으로 한 기능이 아닙니다." }
  },
  explanationAll: {
    en: "ハイパーパラメータと評価指標を実行単位で記録し、横並びで比較する用途には Experiments on Agent Platform（旧 Vertex AI Experiments）が適しています。実行ごとにパラメータ、指標、アーティファクトが紐付けて保存されるため、後から条件を再現することも容易です。Cloud Logging や手動の BigQuery 記録は比較と再現性の担保に手間がかかり、Model Registry は目的が異なります。",
    ko: "하이퍼파라미터와 평가 지표를 실행 단위로 기록하고 나란히 비교하는 용도에는 Experiments on Agent Platform(옛 Vertex AI Experiments)이 적합합니다. 실행마다 파라미터, 지표, 아티팩트가 연결되어 저장되므로, 나중에 조건을 재현하기도 쉽습니다. Cloud Logging이나 수동 BigQuery 기록은 비교와 재현성 담보에 수고가 들고, Model Registry는 목적이 다릅니다."
  },
  refs: [],
  keywords: [
    ["40 通りの実験 / パラメータの組み合わせ", "실행(run) 단위 실험 기록 = <mark>Experiments</mark>", "B"],
    ["一覧で比較", "실행들을 나란히 비교(표·차트)", "A 제외"],
    ["後から再現", "파라미터·지표·<mark>아티팩트·리니지</mark>를 연결해 저장", "C 약화"],
    ["Model Registry", "모델 <b>버전·배포</b> 관리(실험 비교용 아님)", "D 제외"],
    ["手動で INSERT", "수작업 → 누락, 리니지 연결 없음", "C 제외"]
  ],
  keywordNote: "일본어 표기: 実験 = experiment, 実行 = run, 学習率 = learning rate, バッチサイズ = batch size, 評価指標 = evaluation metric, 再現 = reproduce, 横並びで比較 = side-by-side 비교, リネージ = lineage. 시험 가이드 2.3은 실험 추적을 “ML テストのトラッキング”이라고 씁니다(テスト = 실험). 서비스 이름은 문제집 “Experiments on Agent Platform(旧 Vertex AI Experiments)”, 가이드 “Agent Platform の Experiments”.",
  whyWrong: "",
  whyRight: "<p>요구는 “<b>실행별</b> 파라미터·지표를 <b>나란히 비교</b>하고 <b>재현</b>”입니다. <mark>Experiments</mark>는 실험(experiment) 안에 실행(run)을 만들고, 실행마다 파라미터·지표·아티팩트(데이터셋·모델)를 기록해 콘솔에서 표·차트로 비교하게 해 줍니다.</p>\n<pre><code>from google.cloud import aiplatform\naiplatform.init(experiment=\"lr-batch-sweep\")\nfor lr, bs in grid:\n    aiplatform.start_run(f\"run-lr{lr}-bs{bs}\")\n    aiplatform.log_params({\"learning_rate\": lr, \"batch_size\": bs})\n    ... # 학습\n    aiplatform.log_metrics({\"val_auc\": auc, \"val_loss\": loss})\n    aiplatform.end_run()</code></pre>\n<p>기록은 내부적으로 <b>ML Metadata</b>에 저장되어, 어떤 데이터·코드·파라미터로 어떤 모델이 나왔는지(리니지)를 추적할 수 있습니다. 이 리니지가 “나중에 재현”의 근거입니다.</p>",
  others: {
    A: "로그는 시간순 이벤트 기록이라 40개 실행의 파라미터·지표를 표처럼 나란히 비교하기 어렵습니다(검색은 되지만 비교·재현용 구조가 없음).",
    C: "BigQuery로 비교 자체는 할 수 있지만 수작업이라 누락이 생기고, 모델·데이터 아티팩트와의 리니지 연결이 없습니다.",
    D: "Model Registry는 학습이 끝난 모델의 <b>버전·별칭·배포</b>를 관리합니다. 40개 실험을 모두 버전으로 등록하는 용도가 아니고, 보통 실험 비교로 고른 최종 모델만 등록합니다."
  },
  rules: [
    ["실행별 파라미터·지표 기록·비교·재현", "Experiments on Agent Platform"],
    ["아티팩트·데이터·모델 사이의 리니지 추적", "ML Metadata(Experiments·Pipelines가 내부적으로 사용)"],
    ["학습 곡선(스텝별 손실)을 실시간으로 보기", "Agent Platform TensorBoard(Experiments와 연동)"],
    ["최종 모델 버전·배포 관리", "Model Registry"],
    ["최적 하이퍼파라미터를 자동 탐색", "Agent Platform 하이퍼파라미터 튜닝(Vizier)"]
  ],
  oneLine: "실험 실행마다 파라미터·지표를 기록해 비교·재현하려면 Experiments. Model Registry는 최종 모델의 버전·배포 관리.",
  tip: "Experiments는 Pipelines 실행도 자동으로 실험의 실행(run)으로 기록할 수 있어, 파이프라인 파라미터를 바꿔 돌린 결과를 같은 화면에서 비교할 수 있습니다. 40가지 조합을 손으로 돌리는 대신 <b>하이퍼파라미터 튜닝 작업</b>(베이지안 최적화)을 쓰면 탐색 자체를 자동화할 수 있다는 점도 시험에 자주 나옵니다(3.2 “ハイパーパラメータ チューニング”)."
},
{
  id: 13,
  title: "감사 요구: 프로덕션 모델이 어떤 데이터셋·학습 실행에서 나왔는지 추적, 파이프라인 입출력 의존 관계를 체계적으로 기록 → Agent Platform ML Metadata 리니지",
  added: "2026-11-30",
  tags: ["ML Metadata", "리니지", "감사", "Pipelines", "Cloud Audit Logs", "Cloud Asset Inventory"],
  mine: "D",
  correct: "D",
  section: "2.3",
  freq: "high",
  freqNote: "시험 가이드 2.3 “アーティファクト、バージョン、リネージの追跡と比較（… ML Metadata など）”에 이름이 직접 나옵니다. <b>“데이터→실행→모델의 계보(리니지) = ML Metadata, API 호출 이력 = Audit Logs, 리소스 구성 이력 = Asset Inventory”</b>를 가져가면 됩니다.",
  question: {
    en: "監査部門から「本番で稼働しているモデルが、どのデータセットとどのトレーニング実行から生成されたのかを追跡できるようにせよ」と要求されました。パイプライン実行の入出力の依存関係を体系的に記録したいです。最も適した仕組みはどれですか。",
    ko: "감사 부문으로부터 「프로덕션에서 가동 중인 모델이 어떤 데이터셋과 어떤 학습 실행에서 생성되었는지 추적할 수 있게 하라」는 요구를 받았습니다. 파이프라인 실행의 입출력 의존 관계를 체계적으로 기록하고 싶습니다. 가장 적합한 구조는 무엇입니까?"
  },
  options: {
    A: { en: "Cloud Asset Inventory でリソースの構成変更履歴を記録する", ko: "Cloud Asset Inventory로 리소스의 구성 변경 이력을 기록한다" },
    B: { en: "Cloud Audit Logs で API 呼び出しの履歴を保存する", ko: "Cloud Audit Logs로 API 호출 이력을 저장한다" },
    C: { en: "Model Registry のモデル説明欄にデータセット名とトレーニング実行 ID を記述する運用ルールを設ける", ko: "Model Registry의 모델 설명란에 데이터셋 이름과 학습 실행 ID를 기술하는 운영 규칙을 둔다" },
    D: { en: "Agent Platform ML Metadata でアーティファクトと実行のリネージを記録する", ko: "Agent Platform ML Metadata로 아티팩트와 실행의 리니지를 기록한다" }
  },
  explanation: {
    A: { en: "Cloud Asset Inventory は Google Cloud リソースの構成やその変更履歴を追跡するサービスで、ML のアーティファクト間の依存関係を表現するものではありません。", ko: "Cloud Asset Inventory는 Google Cloud 리소스의 구성과 그 변경 이력을 추적하는 서비스로, ML 아티팩트 간의 의존 관계를 표현하는 것이 아닙니다." },
    B: { en: "監査ログは誰がいつどの API を呼んだかを記録しますが、どのデータセットからどのモデルが生成されたかというデータ系譜を構造的に表現しません。", ko: "감사 로그는 누가 언제 어떤 API를 호출했는지를 기록하지만, 어떤 데이터셋에서 어떤 모델이 생성되었는지라는 데이터 계보를 구조적으로 표현하지 않습니다." },
    C: { en: "人手による記述は記入漏れや不整合が避けられず、監査要件を満たす体系的な追跡手段にはなりません。", ko: "사람이 기술하는 방식은 기입 누락이나 불일치를 피할 수 없어, 감사 요건을 충족하는 체계적인 추적 수단이 되지 않습니다." },
    D: { en: "正解です。ML Metadata はデータセット、実行、モデルといったアーティファクト間の入出力関係をグラフとして保持し、モデルから遡って生成元を追跡できます。", ko: "정답입니다. ML Metadata는 데이터셋, 실행, 모델 같은 아티팩트 간의 입출력 관계를 그래프로 보존하고, 모델에서 거슬러 올라가 생성 원천을 추적할 수 있습니다." }
  },
  explanationAll: {
    en: "ML Metadata は、データセットやモデルなどのアーティファクトと、それらを生成 / 消費した実行との関係をグラフ構造で記録します。これによりモデルから遡ってトレーニング実行と入力データセットを特定でき、監査で求められるリネージの追跡が可能になります。Audit Logs は API 呼び出し履歴、Cloud Asset Inventory はリソース構成の履歴であり、いずれもデータ系譜そのものは表現しません。",
    ko: "ML Metadata는 데이터셋이나 모델 등의 아티팩트와, 그것들을 생성 / 소비한 실행과의 관계를 그래프 구조로 기록합니다. 이로써 모델에서 거슬러 올라가 학습 실행과 입력 데이터셋을 특정할 수 있어, 감사에서 요구되는 리니지 추적이 가능해집니다. Audit Logs는 API 호출 이력, Cloud Asset Inventory는 리소스 구성 이력이며, 어느 쪽도 데이터 계보 자체는 표현하지 않습니다."
  },
  refs: [],
  keywords: [
    ["どのデータセットとどのトレーニング実行から生成されたか", "데이터 → 실행 → 모델의 <mark>리니지(계보)</mark>", "D"],
    ["入出力の依存関係を体系的に記録", "아티팩트·실행·이벤트를 <mark>그래프</mark>로 자동 기록", "C 제외"],
    ["Cloud Audit Logs", "누가 언제 어떤 API를 호출했나(데이터 계보 아님)", "B 제외"],
    ["Cloud Asset Inventory", "리소스 구성·변경 이력(ML 아티팩트 관계 아님)", "A 제외"],
    ["監査（監査部門）", "“감사”라는 말에 Audit Logs로 끌리게 하는 함정", "B 함정"]
  ],
  keywordNote: "일본어 표기: リネージ = lineage, データ系譜 = data lineage(데이터 계보), アーティファクト = artifact, 実行 = execution, 依存関係 = dependency, 監査ログ = audit log(Cloud Audit Logs), 構成変更履歴 = configuration change history. 서비스 이름은 문제집 “Agent Platform ML Metadata”(옛 Vertex ML Metadata).",
  whyWrong: "",
  whyRight: "<p>요구는 “모델 → 학습 실행 → 입력 데이터셋”을 <b>거꾸로 따라가는 것</b>, 즉 <mark>리니지</mark>입니다. ML Metadata는 세 가지 요소를 그래프로 저장합니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>요소</th><th>예</th></tr></thead><tbody>\n<tr><td>아티팩트(Artifact)</td><td>데이터셋, 전처리 결과, 모델, 평가 지표</td></tr>\n<tr><td>실행(Execution)</td><td>전처리 단계, 학습 작업, 평가 단계</td></tr>\n<tr><td>이벤트(Event)</td><td>“이 실행이 이 아티팩트를 <b>입력</b>으로 썼다 / <b>출력</b>했다”</td></tr>\n</tbody></table></div>\n<p><mark>Agent Platform Pipelines</mark>로 돌리면 단계마다 입력·출력이 <b>자동으로</b> 기록되므로, 사람이 적지 않아도 프로덕션 모델에서 학습 데이터까지 콘솔의 리니지 그래프로 따라갈 수 있습니다.</p>",
  others: {
    A: "Cloud Asset Inventory는 VM·버킷·IAM 정책 같은 <b>리소스 구성</b>과 그 변경 이력을 봅니다. 어떤 데이터로 어떤 모델이 나왔는지는 모릅니다.",
    B: "“감사” 요구라서 끌리기 쉬운 함정입니다. Audit Logs는 누가 언제 어떤 API를 호출했는지는 남기지만, 데이터셋→실행→모델의 입출력 관계를 구조로 표현하지 않습니다.",
    C: "설명란에 손으로 적는 운영 규칙은 누락·불일치가 생겨 감사 요건의 “체계적” 추적이 되지 않습니다."
  },
  rules: [
    ["모델이 어떤 데이터·실행에서 나왔는지 추적(리니지)", "ML Metadata(Pipelines가 자동 기록)"],
    ["실행별 파라미터·지표 비교", "Experiments(Q12)"],
    ["누가 언제 어떤 API를 호출했나", "Cloud Audit Logs"],
    ["리소스 구성·변경 이력", "Cloud Asset Inventory"],
    ["BigQuery 테이블 간 데이터 계보", "Knowledge Catalog(옛 Dataplex) 데이터 리니지"]
  ],
  oneLine: "모델 → 학습 실행 → 데이터셋을 거슬러 추적(리니지)하려면 ML Metadata. “감사”라는 말에 Audit Logs로 끌리지 말 것.",
  tip: "ML Metadata는 직접 API로 쓰기보다 <b>Pipelines·Experiments를 쓰면 자동으로 채워지는</b> 저장소로 이해하면 됩니다. 그래서 “리니지를 자동으로 남기려면 학습을 파이프라인으로 돌린다”가 실무 답이 됩니다. Model Registry의 모델 버전 화면에서도 이 리니지를 따라 학습 파이프라인 실행으로 이동할 수 있습니다. BigQuery 테이블 사이의 계보는 Knowledge Catalog(옛 Dataplex)의 데이터 리니지가 담당하므로 범위를 구분해 두세요."
},
{
  id: 14,
  title: "사내 RAG 챗봇 답변의 타당성·근거 충실성을 지속 평가, 참조 답변 준비 비용을 줄여 자동화 → LLM-as-a-judge(평가용 모델이 채점)",
  added: "2026-11-30",
  tags: ["LLM-as-a-Judge", "생성 AI 평가", "RAG", "근거 충실성", "Gen AI evaluation service", "자동 평가"],
  mine: "C",
  correct: "C",
  section: "2.3",
  freq: "high",
  freqNote: "시험 가이드 2.3 “予測 AI ソリューションと生成 AI ソリューションの評価（モデル評価指標、LLM-as-a-Judge など）”에 이름이 직접 나옵니다. <b>“자유 서술 생성 결과 + 참조 답변 부족 → LLM-as-a-judge, 분류 지표·길이·지연은 품질이 아님”</b>을 가져가면 됩니다.",
  question: {
    en: "社内向けの RAG チャットボットを構築し、回答品質を継続的に評価したいと考えています。正解となる参照回答を人手で用意するコストは大きいため、可能な範囲で自動化したいです。生成された回答の妥当性や根拠への忠実性を評価する手法として最も適切なものはどれですか。",
    ko: "사내용 RAG 챗봇을 구축하고, 답변 품질을 지속적으로 평가하고 싶습니다. 정답이 되는 참조 답변을 사람이 준비하는 비용이 크기 때문에, 가능한 범위에서 자동화하고 싶습니다. 생성된 답변의 타당성과 근거에 대한 충실성을 평가하는 방법으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "参照回答との完全一致を前提として、精度・再現率・F1 スコアを計算する", ko: "참조 답변과의 완전 일치를 전제로, 정밀도·재현율·F1 점수를 계산한다" },
    B: { en: "生成された回答のトークン数の分布を継続的に監視して閾値と比較する", ko: "생성된 답변의 토큰 수 분포를 지속적으로 감시해 임곗값과 비교한다" },
    C: { en: "LLM-as-a-judge により、評価用のモデルに回答を採点させる", ko: "LLM-as-a-judge로, 평가용 모델에 답변을 채점시킨다" },
    D: { en: "回答の生成に要したレイテンシを品質の代理指標として採用する", ko: "답변 생성에 걸린 지연 시간을 품질의 대리 지표로 채택한다" }
  },
  explanation: {
    A: { en: "これらは分類タスク向けの指標で、自由記述の生成結果の妥当性や根拠への忠実性を直接測るものではありません。", ko: "이것들은 분류 작업용 지표로, 자유 서술 생성 결과의 타당성이나 근거에 대한 충실성을 직접 재는 것이 아닙니다." },
    B: { en: "トークン数は回答の長さを表すだけで、内容が正しいか、根拠に忠実かを示しません。", ko: "토큰 수는 답변의 길이를 나타낼 뿐, 내용이 올바른지, 근거에 충실한지를 보여 주지 않습니다." },
    C: { en: "正解です。評価基準をプロンプトで定義し、別の大規模言語モデルに採点させる手法は、参照回答の用意が難しい生成タスクの品質評価で広く用いられます。", ko: "정답입니다. 평가 기준을 프롬프트로 정의하고 다른 대규모 언어 모델에 채점시키는 방법은, 참조 답변을 준비하기 어려운 생성 작업의 품질 평가에서 널리 쓰입니다." },
    D: { en: "レイテンシは性能指標であり、回答の品質とは無関係です。", ko: "지연 시간은 성능 지표이며, 답변의 품질과는 무관합니다." }
  },
  explanationAll: {
    en: "自由記述の生成結果は、参照回答との完全一致を前提とする従来の指標では品質を測りにくいという課題があります。LLM-as-a-judge は、評価観点（正確性、根拠への忠実性、有用性など）をプロンプトで定義し、評価用モデルにスコアリングさせる手法で、参照回答を大量に用意できない状況で有効です。分類指標やトークン数、レイテンシは生成品質を表しません。",
    ko: "자유 서술 생성 결과는 참조 답변과의 완전 일치를 전제로 하는 기존 지표로는 품질을 재기 어렵다는 과제가 있습니다. LLM-as-a-judge는 평가 관점(정확성, 근거에 대한 충실성, 유용성 등)을 프롬프트로 정의하고 평가용 모델에 점수를 매기게 하는 방법으로, 참조 답변을 대량으로 준비할 수 없는 상황에서 유효합니다. 분류 지표나 토큰 수, 지연 시간은 생성 품질을 나타내지 않습니다."
  },
  refs: [],
  keywords: [
    ["RAG チャットボットの回答品質", "자유 서술 <b>생성</b> 결과의 품질 평가", "A 약화"],
    ["参照回答を人手で用意するコストは大きい", "참조 없는(reference-free) 평가가 필요", "A 제외"],
    ["妥当性・根拠への忠実性", "의미를 판단해야 하는 기준 → <mark>LLM이 채점</mark>", "B·D 제외"],
    ["LLM-as-a-judge", "평가 기준을 프롬프트로 정의, <mark>평가용 모델</mark>이 점수", "C가 정답"],
    ["トークン数 / レイテンシ", "길이·성능 지표일 뿐 품질과 무관", "B·D"]
  ],
  keywordNote: "일본어 표기: 参照回答 = reference answer, 根拠への忠実性 = groundedness·faithfulness(근거 충실성), 妥当性 = validity, 評価用のモデル = judge/autorater 모델, 採点 = scoring, 代理指標 = proxy metric, 精度・再現率・F1 スコア = precision·recall·F1. LLM-as-a-Judge는 시험 가이드 2.3에서도 영어 그대로.",
  whyWrong: "",
  whyRight: "<p>RAG 답변 품질은 “문장이 정답과 똑같은가”로 잴 수 없습니다. 같은 내용을 다른 말로 써도 맞는 답이기 때문입니다. 그리고 문제는 <b>참조 답변을 사람이 많이 만들 수 없다</b>고 합니다.</p>\n<p><mark>LLM-as-a-judge</mark>는 평가 기준(정확성, <b>근거 충실성</b>, 유용성 등)을 루브릭으로 프롬프트에 적고, 별도의 LLM이 각 답변을 채점하게 합니다. 근거 충실성은 “답변이 검색해 온 문서(컨텍스트)에 있는 내용만 말하는가”를 보므로, 참조 답변 없이 <b>질문·컨텍스트·답변</b>만으로 평가할 수 있습니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>평가 방식</th><th>참조 답변</th><th>맞는 상황</th></tr></thead><tbody>\n<tr><td>계산 지표(완전 일치, BLEU, ROUGE)</td><td>필요</td><td>정답이 짧고 정해진 작업(추출, 번역 일부)</td></tr>\n<tr><td><mark>모델 기반(LLM-as-a-judge)</mark> 포인트 방식</td><td>없어도 됨</td><td>답변 하나에 점수(근거 충실성, 유용성)</td></tr>\n<tr><td>모델 기반 쌍 비교(pairwise)</td><td>없어도 됨</td><td>모델 A·B 중 어느 쪽이 나은지</td></tr>\n<tr><td>사람 평가</td><td>—</td><td>판정 모델 교정, 최종 확인</td></tr>\n</tbody></table></div>\n<p>Google Cloud에서는 <b>Gen AI evaluation service</b>(Agent Platform)가 이런 모델 기반 지표를 제공합니다.</p>",
  others: {
    A: "정밀도·재현율·F1은 분류처럼 정답이 정해진 작업용입니다. 자유 서술은 표현이 달라도 맞을 수 있어 완전 일치 전제가 맞지 않고, 참조 답변도 대량으로 필요합니다.",
    B: "토큰 수는 답변 길이일 뿐, 내용이 맞는지·근거에 충실한지 알려 주지 않습니다.",
    D: "지연 시간은 성능(속도) 지표입니다. 빠르다고 답이 좋은 것은 아닙니다."
  },
  rules: [
    ["생성 결과 품질 + 참조 답변 부족", "LLM-as-a-judge(모델 기반 평가)"],
    ["RAG 답변이 문서에 근거하는가", "근거 충실성(groundedness) 지표, 질문·컨텍스트·답변으로 평가"],
    ["두 모델·프롬프트 중 더 나은 쪽", "쌍 비교(pairwise) 모델 기반 평가"],
    ["정답이 짧고 정해진 작업", "계산 지표(완전 일치, ROUGE, BLEU)"],
    ["토큰 수·지연 시간", "비용·성능 지표(품질 아님)"]
  ],
  oneLine: "자유 서술 생성 결과의 품질은 LLM-as-a-judge로 채점한다. 근거 충실성은 참조 답변 없이 질문·컨텍스트·답변으로 볼 수 있다.",
  tip: "LLM-as-a-judge는 편향(자기 모델 출력 선호, 긴 답변 선호, 보기 순서 편향)이 있으므로, 처음에 소량의 사람 평가로 판정 결과와 사람 판단이 일치하는지 교정해 두는 것이 좋습니다. RAG에서는 답변 품질과 별도로 <b>검색 품질</b>(필요한 문서를 가져왔는가: 컨텍스트 재현율·정밀도)도 따로 평가해야, 문제가 검색 쪽인지 생성 쪽인지 구분할 수 있습니다."
},
{
  id: 15,
  title: "Colab Enterprise의 특징(조직 네트워크 정책·접근 제어 아래 관리) → 노트북·런타임이 Google Cloud 프로젝트 리소스로 관리되고 IAM으로 제어",
  added: "2026-11-30",
  tags: ["Colab Enterprise", "노트북", "런타임 템플릿", "IAM", "조직 정책", "Workbench"],
  mine: "C",
  correct: "C",
  section: "2.2",
  freq: "high",
  freqNote: "시험 가이드 2.2 제목에 “ノートブック（… Workbench、Colab Enterprise など）”로 이름이 직접 나오고, “コラボレーションとセキュリティのベスト プラクティス”가 출제 항목입니다. <b>“Colab Enterprise = 개인 Colab과 달리 프로젝트 리소스(IAM·조직 정책·런타임 템플릿)”</b>를 가져가면 됩니다.",
  question: {
    en: "データ サイエンス チームが Colab Enterprise でプロトタイピングを行っています。ノートブックの実行環境が組織のネットワーク ポリシーとアクセス制御の下で管理されることを重視しています。Colab Enterprise の特徴として正しいものはどれですか。",
    ko: "데이터 사이언스 팀이 Colab Enterprise로 프로토타이핑을 하고 있습니다. 노트북 실행 환경이 조직의 네트워크 정책과 접근 제어 아래에서 관리되는 것을 중시합니다. Colab Enterprise의 특징으로 올바른 것은 무엇입니까?"
  },
  options: {
    A: { en: "ランタイムは常にユーザー個人の Google アカウントに紐づき、プロジェクトの IAM や組織のポリシーでは制御できない", ko: "런타임은 항상 사용자 개인의 Google 계정에 연결되어, 프로젝트의 IAM이나 조직 정책으로는 제어할 수 없다" },
    B: { en: "ノートブックのランタイムを起動するには必ず GPU アクセラレータの割り当てが必要である", ko: "노트북 런타임을 시작하려면 반드시 GPU 가속기 할당이 필요하다" },
    C: { en: "ノートブックとランタイムが Google Cloud プロジェクトのリソースとして管理され、IAM で制御できる", ko: "노트북과 런타임이 Google Cloud 프로젝트의 리소스로 관리되어, IAM으로 제어할 수 있다" },
    D: { en: "ノートブックのコードは特定のマネージド リポジトリにのみ保存できる", ko: "노트북 코드는 특정 관리형 저장소에만 저장할 수 있다" }
  },
  explanation: {
    A: { en: "これは個人向け Colab の性質に近い説明です。Colab Enterprise はプロジェクト配下のリソースとして管理されます。", ko: "이것은 개인용 Colab의 성질에 가까운 설명입니다. Colab Enterprise는 프로젝트 아래의 리소스로 관리됩니다." },
    B: { en: "ランタイム テンプレートでマシンタイプを選択でき、CPU のみの構成も利用できます。GPU は必須ではありません。", ko: "런타임 템플릿으로 머신 유형을 선택할 수 있고, CPU만 있는 구성도 이용할 수 있습니다. GPU는 필수가 아닙니다." },
    C: { en: "正解です。Colab Enterprise のノートブックとランタイムは Google Cloud のリソースとして扱われ、IAM による権限管理と組織のポリシー適用の対象になります。", ko: "정답입니다. Colab Enterprise의 노트북과 런타임은 Google Cloud 리소스로 취급되어, IAM에 의한 권한 관리와 조직 정책 적용의 대상이 됩니다." },
    D: { en: "コードの保存先は Git リポジトリでも Cloud Storage でもよく、特定のサービスに限定される制約はありません。", ko: "코드 저장 위치는 Git 저장소든 Cloud Storage든 상관없으며, 특정 서비스로 한정되는 제약은 없습니다." }
  },
  explanationAll: {
    en: "Colab Enterprise は、ノートブックとランタイムを Google Cloud プロジェクトのリソースとして扱う点が個人向け Colab との大きな違いです。IAM による権限付与、ランタイム テンプレートによるマシン構成やネットワークの標準化が可能で、組織のセキュリティ ポリシーの下でノートブック環境を運用できます。GPU の使用は必須ではなく、コードの保存先も限定されません。",
    ko: "Colab Enterprise는 노트북과 런타임을 Google Cloud 프로젝트의 리소스로 취급한다는 점이 개인용 Colab과의 큰 차이입니다. IAM에 의한 권한 부여, 런타임 템플릿에 의한 머신 구성과 네트워크의 표준화가 가능하며, 조직의 보안 정책 아래에서 노트북 환경을 운영할 수 있습니다. GPU 사용은 필수가 아니고, 코드 저장 위치도 한정되지 않습니다."
  },
  refs: [],
  keywords: [
    ["組織のネットワーク ポリシーとアクセス制御", "프로젝트 리소스로 관리 → <mark>IAM·조직 정책</mark> 적용", "C"],
    ["ユーザー個人の Google アカウントに紐づく", "개인용 Colab의 성질(Enterprise 아님)", "A 제외"],
    ["必ず GPU", "런타임 템플릿에서 CPU만 있는 머신도 선택 가능", "B 제외"],
    ["特定のマネージド リポジトリにのみ", "저장 위치 제약 없음", "D 제외"],
    ["ランタイム テンプレート", "머신 유형·네트워크(VPC)·디스크를 관리자가 표준화", "C 보강"]
  ],
  keywordNote: "일본어 표기: ランタイム = runtime, ランタイム テンプレート = runtime template, 組織のポリシー = organization policy, アクセス制御 = access control, プロトタイピング = prototyping. Colab Enterprise는 영어 그대로(가이드 2.2).",
  whyWrong: "",
  whyRight: "<p>Colab Enterprise와 개인용 Colab의 차이는 “<b>누구의 것인가</b>”입니다.</p>\n<div class=\"tbl\"><table><thead><tr><th></th><th>개인용 Colab</th><th><mark>Colab Enterprise</mark></th></tr></thead><tbody>\n<tr><td>소속</td><td>개인 Google 계정</td><td><b>Google Cloud 프로젝트</b> 리소스</td></tr>\n<tr><td>권한</td><td>개인 공유</td><td><mark>IAM</mark>(노트북·런타임 역할)</td></tr>\n<tr><td>정책</td><td>조직 통제 밖</td><td>조직 정책, VPC Service Controls, CMEK 적용</td></tr>\n<tr><td>실행 환경</td><td>Google 공용</td><td><mark>런타임 템플릿</mark>으로 머신·네트워크·디스크 표준화</td></tr>\n</tbody></table></div>\n<p>그래서 “조직의 네트워크 정책과 접근 제어 아래에서 관리”라는 요구에 맞는 특징은 C입니다.</p>",
  others: {
    A: "개인용 Colab의 설명입니다. Colab Enterprise는 프로젝트 아래 리소스라 IAM·조직 정책으로 통제됩니다.",
    B: "런타임 템플릿에서 머신 유형을 고르므로 CPU만 있는 런타임도 됩니다. GPU는 선택 사항입니다.",
    D: "코드는 Git 저장소나 Cloud Storage 등 여러 곳에 둘 수 있고, 특정 관리형 저장소로 한정되지 않습니다."
  },
  rules: [
    ["조직 통제 아래의 관리형 노트북, 설치 없이 바로", "Colab Enterprise(프로젝트 리소스, IAM, 런타임 템플릿)"],
    ["노트북 VM을 세밀하게 커스터마이즈(라이브러리·컨테이너·유휴 종료)", "Agent Platform Workbench 인스턴스"],
    ["관리자가 머신·네트워크 구성을 표준화", "Colab Enterprise 런타임 템플릿"],
    ["인터넷 금지 노트북", "외부 IP 없음 + Private Google Access + VPC SC(Q11)"],
    ["“개인 계정에 연결, IAM으로 제어 불가”", "개인용 Colab(Enterprise 아님)"]
  ],
  oneLine: "Colab Enterprise는 노트북·런타임이 프로젝트 리소스라서 IAM·조직 정책·런타임 템플릿으로 통제된다. 개인용 Colab과의 차이가 핵심.",
  tip: "Workbench와 Colab Enterprise 중 고르는 문제도 나옵니다. 설치·관리 없이 바로 쓰고 BigQuery·Agent Platform과 붙여 협업하려면 Colab Enterprise, VM 수준의 커스터마이즈(커스텀 컨테이너, 시작 스크립트, 특정 GPU 상시 할당)가 필요하면 Workbench 인스턴스를 떠올리면 됩니다. Colab Enterprise는 BigQuery Studio의 노트북으로도 쓰입니다."
},
{
  id: 16,
  title: "은행 여신 심사 스코어링, 규제 당국이 거절 사유를 신청자별로 설명하라고 요구(설명 가능성 필수) → 그래디언트 부스팅 결정 트리 + 특징량 기여도(feature attribution)",
  added: "2026-11-30",
  tags: ["설명 가능성", "해석 가능성", "특징량 기여도", "그래디언트 부스팅", "Explainable AI", "모델 유형 선택"],
  mine: "B",
  correct: "B",
  section: "3.1",
  freq: "high",
  freqNote: "시험 가이드 3.1 “解釈可能性要件のあるモデル手法”에 그대로 해당하고, 6.1 설명 가능성(Explainable AI)과도 이어집니다. <b>“표 데이터 + 개별 예측 설명 필수 → 트리 계열 모델 + 특징량 기여도(SHAP 등)”</b>를 가져가면 됩니다.",
  question: {
    en: "銀行が融資審査の与信スコアリング モデルを構築します。規制当局から、否認された申込者に対して否認理由を個別に説明できることが求められています。予測精度も重要ですが、説明可能性が必須要件です。最も適したアプローチはどれですか。",
    ko: "은행이 융자 심사의 여신 스코어링 모델을 구축합니다. 규제 당국으로부터, 거절된 신청자에게 거절 사유를 개별적으로 설명할 수 있어야 한다는 요구를 받았습니다. 예측 정확도도 중요하지만, 설명 가능성이 필수 요건입니다. 가장 적합한 접근 방식은 무엇입니까?"
  },
  options: {
    A: { en: "深層ニューラル ネットワークを構築し、精度を最大化する", ko: "심층 신경망을 구축해, 정확도를 최대화한다" },
    B: { en: "勾配ブースティング決定木を用い、特徴量アトリビューションで個別の予測を説明する", ko: "그래디언트 부스팅 결정 트리를 사용하고, 특징량 기여도(feature attribution)로 개별 예측을 설명한다" },
    C: { en: "K-means クラスタリングで申込者をグループ化し、グループ単位で可否を決める", ko: "K-means 클러스터링으로 신청자를 그룹화하고, 그룹 단위로 가부를 정한다" },
    D: { en: "複数の深層学習モデルをアンサンブルし、多数決で判定する", ko: "여러 딥러닝 모델을 앙상블해, 다수결로 판정한다" }
  },
  explanation: {
    A: { en: "予測精度は高くなり得ますが、この選択肢には説明の手段が含まれておらず、否認理由を個別に提示するという必須要件を満たしません。", ko: "예측 정확도는 높아질 수 있지만, 이 선택지에는 설명 수단이 포함되어 있지 않아, 거절 사유를 개별적으로 제시한다는 필수 요건을 충족하지 않습니다." },
    B: { en: "正解です。決定木ベースのモデルは高い精度を保ちつつ、特徴量アトリビューションによって個々の予測に対する各特徴量の寄与を提示できます。", ko: "정답입니다. 결정 트리 기반 모델은 높은 정확도를 유지하면서, 특징량 기여도로 개별 예측에 대한 각 특징량의 기여를 제시할 수 있습니다." },
    C: { en: "クラスタリングは教師なし学習でスコアリングのモデルにならず、個別の否認理由の説明にもなりません。", ko: "클러스터링은 비지도 학습이라 스코어링 모델이 되지 않고, 개별 거절 사유의 설명도 되지 않습니다." },
    D: { en: "アンサンブルはモデルの解釈をさらに難しくする方向の手法であり、説明可能性の要件から遠ざかります。", ko: "앙상블은 모델 해석을 더 어렵게 하는 방향의 기법이라, 설명 가능성 요건에서 멀어집니다." }
  },
  explanationAll: {
    en: "説明可能性が必須要件のユースケースでは、決定木ベースのモデル（勾配ブースティング決定木など）が有力な選択肢です。表形式データに対して高い精度を発揮しつつ、特徴量アトリビューションによって「どの特徴量がどの程度この予測に寄与したか」を個別の予測ごとに示せます。深層学習やそのアンサンブルは説明が困難になり、クラスタリングはそもそもスコアリング手法ではありません。",
    ko: "설명 가능성이 필수 요건인 사용 사례에서는 결정 트리 기반 모델(그래디언트 부스팅 결정 트리 등)이 유력한 선택지입니다. 표 형식 데이터에 대해 높은 정확도를 발휘하면서, 특징량 기여도로 「어떤 특징량이 어느 정도 이 예측에 기여했는지」를 개별 예측마다 보여 줄 수 있습니다. 딥러닝이나 그 앙상블은 설명이 어려워지고, 클러스터링은 애초에 스코어링 기법이 아닙니다."
  },
  refs: [],
  keywords: [
    ["否認理由を個別に説明", "<b>개별 예측</b>(로컬) 설명 = <mark>특징량 기여도</mark>", "A 약화"],
    ["説明可能性が必須要件", "설명 수단이 없는 선택지는 제외", "A·D 제외"],
    ["与信スコアリング（表形式データ）", "표 데이터에서 정확도 높은 <mark>트리 계열(GBDT)</mark>", "B"],
    ["K-means クラスタリング", "비지도 학습, 스코어링·개별 설명 불가", "C 제외"],
    ["深層学習のアンサンブル", "해석을 더 어렵게 함", "D 제외"]
  ],
  keywordNote: "일본어 표기: 説明可能性 = explainability, 解釈可能性 = interpretability(가이드 3.1), 特徴量アトリビューション = feature attribution(가이드 6.2는 特徴アトリビューション), 勾配ブースティング決定木 = gradient boosted decision trees(GBDT), 与信スコアリング = credit scoring, 否認 = 거절, 寄与 = 기여.",
  whyWrong: "",
  whyRight: "<p>요건은 “정확도도 중요하지만 <b>설명 가능성이 필수</b>”, 그것도 “신청자별로(<b>個別</b>)” 거절 사유를 말할 수 있어야 합니다.</p>\n<ul><li><mark>그래디언트 부스팅 결정 트리</mark>: 여신 같은 표 데이터에서 정확도가 높고, 트리 구조라 특징량 단위 기여를 계산하기 쉽습니다(SHAP·Tree SHAP).</li>\n<li><mark>특징량 기여도</mark>: “이 신청은 <b>연체 이력(-0.32)</b>, <b>부채 비율(-0.18)</b> 때문에 점수가 낮아졌다”처럼 예측 하나하나에 대해 특징량별 기여를 보여 줍니다(로컬 설명).</li></ul>\n<div class=\"tbl\"><table><thead><tr><th>설명 범위</th><th>뜻</th><th>예</th></tr></thead><tbody>\n<tr><td>로컬(개별)</td><td>예측 하나의 근거</td><td>이 신청자가 거절된 이유 → <b>이 문제</b></td></tr>\n<tr><td>글로벌(전체)</td><td>모델이 전반적으로 중시하는 특징</td><td>특징 중요도 순위</td></tr>\n</tbody></table></div>\n<p>Agent Platform에서는 <b>Explainable AI</b>(특징 기여도: 샘플링된 Shapley, Integrated Gradients, XRAI)로, BigQuery ML에서는 <code>ML.EXPLAIN_PREDICT</code>로 같은 일을 합니다.</p>",
  others: {
    A: "DNN은 정확도를 높일 수 있지만, 이 선택지는 설명 수단을 말하지 않습니다. “설명 가능성 필수”를 충족하지 못합니다(정확도만 최대화는 함정).",
    C: "K-means는 비지도 학습이라 승인/거절 스코어링 모델이 되지 않고, 그룹 단위 판단은 개별 사유 설명이 될 수 없습니다.",
    D: "딥러닝 앙상블은 해석을 더 어렵게 만드는 방향입니다. 설명 가능성 요건에서 가장 멉니다."
  },
  rules: [
    ["표 데이터 + 개별 예측 설명 필수(규제)", "트리 계열(GBDT 등) + 특징량 기여도"],
    ["Agent Platform 모델의 예측 근거", "Explainable AI(샘플링된 Shapley, Integrated Gradients, XRAI)"],
    ["BigQuery ML 모델의 예측 근거", "ML.EXPLAIN_PREDICT / ML.GLOBAL_EXPLAIN"],
    ["“정확도 최대화”만 말하는 선택지", "설명 가능성 필수면 오답"],
    ["가장 단순하게 해석 가능해야", "선형·로지스틱 회귀, 얕은 결정 트리(본질적으로 해석 가능)"]
  ],
  oneLine: "설명 가능성이 필수인 표 데이터 스코어링은 트리 계열 모델 + 특징량 기여도로 개별 예측을 설명한다. 정확도만 말하는 선택지는 함정.",
  tip: "규제 환경에서는 “설명”을 실제 거절 통지(Adverse action reason code)로 바꿔 쓰므로, 기여도가 큰 특징 순위를 사유 코드로 매핑하는 후처리가 붙습니다. 특징량 기여도는 6.2의 Model Monitoring에서 <b>특징 기여도 드리프트</b>(어떤 특징의 영향력이 바뀌었는가)를 감시하는 데도 쓰입니다. 공정성(특정 집단에 불리한가)은 기여도와 별도로 집단별 지표로 확인합니다(6.1 책임 있는 AI)."
},
{
  id: 17,
  title: "커스텀 트레이닝 작업이 첫 단계에서 out of memory로 종료(500 GB TFRecord, Cloud Storage) → 미니배치 크기 축소 + 데이터를 순차 스트리밍하는 입력 파이프라인(tf.data)",
  added: "2026-11-30",
  tags: ["커스텀 트레이닝", "OOM", "학습 실패 문제 해결", "배치 크기", "tf.data", "TFRecord"],
  mine: "D",
  correct: "D",
  guess: true,
  section: "3.2",
  freq: "high",
  freqNote: "시험 가이드 3.2 “ML モデルのトレーニング失敗のトラブルシューティング”에 그대로 해당합니다. <b>“학습 중 메모리 부족 → 먼저 배치 크기 축소 + 스트리밍 입력, 그다음 머신 메모리 증설. 학습률·에포크는 메모리와 무관”</b>을 가져가면 됩니다.",
  question: {
    en: "ML エンジニアが、Agent Platform（旧 Vertex AI）のカスタム トレーニング ジョブを実行したところ、最初のステップの処理中に「out of memory」でワーカーが終了しました。データセットは 500 GB で、TFRecord 形式で Cloud Storage に置かれています。最初に確認・実施すべき対策として最も適切なものはどれですか。",
    ko: "ML 엔지니어가 Agent Platform(옛 Vertex AI)의 커스텀 트레이닝 작업을 실행했더니, 첫 단계 처리 중에 「out of memory」로 워커가 종료되었습니다. 데이터셋은 500 GB이고, TFRecord 형식으로 Cloud Storage에 있습니다. 가장 먼저 확인·실시해야 할 대책으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "データセット全体をワーカーのローカル SSD にコピーしてから TFRecord を一括で読み込む", ko: "데이터셋 전체를 워커의 로컬 SSD에 복사한 뒤 TFRecord를 한꺼번에 읽어 들인다" },
    B: { en: "学習率を段階的に下げてトレーニングの収束を安定させてから再実行する", ko: "학습률을 단계적으로 낮춰 학습 수렴을 안정시킨 뒤 재실행한다" },
    C: { en: "エポック数を増やしてトレーニングをより長い時間かけて実行する", ko: "에포크 수를 늘려 학습을 더 긴 시간에 걸쳐 실행한다" },
    D: { en: "ミニバッチ サイズを縮小し、データを逐次ストリーミングする入力パイプラインに見直す", ko: "미니배치 크기를 줄이고, 데이터를 순차적으로 스트리밍하는 입력 파이프라인으로 재검토한다" }
  },
  explanation: {
    A: { en: "ローカル ディスクへのコピーはストレージ容量の問題であり、メモリ不足の解決にはなりません。むしろ起動時間が延びます。", ko: "로컬 디스크로의 복사는 스토리지 용량의 문제이지, 메모리 부족의 해결이 되지 않습니다. 오히려 시작 시간이 늘어납니다." },
    B: { en: "学習率は最適化の挙動に関わるパラメータで、メモリ使用量には影響しません。", ko: "학습률은 최적화 동작에 관련된 파라미터로, 메모리 사용량에는 영향을 주지 않습니다." },
    C: { en: "エポック数を増やしてもメモリ使用量は変わらず、同じ場所で再び失敗します。", ko: "에포크 수를 늘려도 메모리 사용량은 변하지 않아, 같은 곳에서 다시 실패합니다." },
    D: { en: "正解です。メモリ不足の典型的な原因はバッチ サイズの過大とデータの一括読み込みであり、バッチ縮小とストリーミング読み込みが第一の対策になります。", ko: "정답입니다. 메모리 부족의 전형적인 원인은 과대한 배치 크기와 데이터 일괄 로드이며, 배치 축소와 스트리밍 로드가 첫 번째 대책이 됩니다." }
  },
  explanationAll: {
    en: "トレーニング中のメモリ不足は、バッチ サイズが大きすぎるか、データセットを一括でメモリに読み込んでいることが主な原因です。バッチ サイズを縮小し、tf.data などでファイルから逐次ストリーミングする入力パイプラインに変更するのが基本の対策です。マシンタイプのメモリ増強も選択肢ですが、まず入力パイプラインとバッチ サイズを見直すべきです。学習率やエポック数はメモリ使用量に影響しません。",
    ko: "학습 중 메모리 부족은 배치 크기가 너무 크거나, 데이터셋을 한꺼번에 메모리에 읽어 들이는 것이 주된 원인입니다. 배치 크기를 줄이고, tf.data 등으로 파일에서 순차적으로 스트리밍하는 입력 파이프라인으로 바꾸는 것이 기본 대책입니다. 머신 유형의 메모리 증설도 선택지이지만, 먼저 입력 파이프라인과 배치 크기를 재검토해야 합니다. 학습률이나 에포크 수는 메모리 사용량에 영향을 주지 않습니다."
  },
  refs: [],
  keywords: [
    ["最初のステップで out of memory", "첫 배치부터 메모리 초과 → <mark>배치 크기·일괄 로드</mark>가 원인", "D"],
    ["500 GB の TFRecord", "메모리에 다 못 올림 → <mark>스트리밍 입력(tf.data)</mark>", "A 제외"],
    ["ローカル SSD に一括で読み込む", "디스크 용량 문제일 뿐, 메모리에 일괄 로드는 오히려 악화", "A"],
    ["学習率 / エポック数", "최적화·학습 길이 파라미터. 메모리 사용량과 무관", "B·C 제외"],
    ["最初に確認・実施すべき", "설정 변경(배치·입력)이 먼저, 머신 증설은 그다음", "D"]
  ],
  keywordNote: "일본어 표기: ミニバッチ サイズ = mini-batch size, 逐次ストリーミング = streaming(순차 읽기), 入力パイプライン = input pipeline, 一括で読み込む = 한꺼번에 로드, 学習率 = learning rate, エポック数 = number of epochs, ワーカー = worker. out of memory(OOM)는 영어 그대로.",
  whyWrong: "",
  whyRight: "<p>“<b>첫 단계에서</b> OOM”은 학습이 진행되며 메모리가 새는 문제가 아니라, <mark>처음부터 한 번에 메모리에 올리는 양이 너무 크다</mark>는 신호입니다. 원인은 두 가지입니다.</p>\n<ol><li><b>배치 크기 과대</b>: 배치 하나의 입력 + 활성값(activation) + 기울기가 GPU/CPU 메모리를 넘음 → 미니배치 축소</li>\n<li><b>데이터 일괄 로드</b>: 500 GB를 메모리에 올리려 함 → <code>tf.data.TFRecordDataset</code>으로 파일을 순차 읽기(+ <code>batch</code>, <code>prefetch</code>)</li></ol>\n<pre><code>ds = (tf.data.TFRecordDataset(tf.io.gfile.glob(\"gs://bucket/train-*.tfrecord\"))\n        .map(parse_fn, num_parallel_calls=tf.data.AUTOTUNE)\n        .batch(64)                 # 배치 축소\n        .prefetch(tf.data.AUTOTUNE))   # 스트리밍</code></pre>\n<p>이걸 고친 뒤에도 부족하면 <b>메모리가 큰 머신 유형·GPU</b>로 바꾸거나, 배치를 유지하고 싶으면 그래디언트 누적·혼합 정밀도(mixed precision)를 검토합니다.</p>",
  others: {
    A: "로컬 SSD 복사는 디스크 용량·읽기 속도 문제이고, “한꺼번에 읽어 들이기”는 오히려 메모리 부족을 악화시킵니다. 시작 시간도 늘어납니다.",
    B: "학습률은 수렴 속도·안정성에 관한 값으로 메모리 사용량과 관계없습니다(손실이 NaN이 될 때 보는 값).",
    C: "에포크 수는 데이터를 몇 번 반복하느냐일 뿐, 배치당 메모리 사용량은 그대로라 같은 곳에서 다시 실패합니다."
  },
  rules: [
    ["학습 첫 단계에서 OOM", "배치 크기 축소 + 스트리밍 입력(tf.data), 그다음 머신 메모리 증설"],
    ["큰 데이터셋을 학습에 입력", "TFRecord 샤드 + tf.data(병렬 map·prefetch)로 순차 읽기"],
    ["배치는 유지하며 메모리 절약", "그래디언트 누적, 혼합 정밀도"],
    ["손실이 NaN·발산", "학습률 낮추기·그래디언트 클리핑(메모리와는 별개)"],
    ["GPU가 놀고 입력이 병목", "tf.data prefetch·병렬 읽기, 데이터 근접 리전"]
  ],
  oneLine: "학습 첫 단계의 OOM은 배치 크기 축소와 스트리밍 입력이 먼저. 학습률·에포크는 메모리와 무관하다.",
  tip: "학습 실패 문제 해결은 증상별로 원인을 구분하면 빠릅니다: OOM → 배치·입력·머신, NaN 손실 → 학습률·데이터 이상값, 학습이 느리고 GPU 사용률이 낮음 → 입력 파이프라인 병목, 작업이 바로 실패 → 권한(서비스 계정)·컨테이너 이미지·쿼터. 커스텀 트레이닝 로그는 Cloud Logging에서, GPU 사용률은 Cloud Monitoring·Agent Platform TensorBoard 프로파일러로 확인합니다."
},
{
  id: 18,
  title: "200억 파라미터 LLM을 처음부터 학습, 모델이 가속기 칩 하나의 메모리에 안 들어감 → 모델 병렬(층·텐서를 여러 디바이스에 분할)",
  added: "2026-11-30",
  tags: ["분산 학습", "모델 병렬", "데이터 병렬", "TPU", "GPU", "LLM 사전 학습"],
  mine: "A",
  correct: "A",
  guess: true,
  section: "3.3",
  freq: "high",
  freqNote: "시험 가이드 3.3 “データ並列処理戦略とモデル並列処理戦略を用いた、GPU と TPU の分散トレーニング”에 그대로 해당합니다. <b>“모델이 디바이스 하나에 들어감 → 데이터 병렬(처리량↑), 안 들어감 → 모델 병렬(층·텐서 분할)”</b>을 가져가면 됩니다.",
  question: {
    en: "ML チームが 200 億パラメータの大規模言語モデルを、Google Cloud のアクセラレータでゼロからトレーニングする計画を立てています。モデルは単一のアクセラレータ チップのメモリに収まりません。採用すべき分散トレーニング戦略はどれですか。",
    ko: "ML 팀이 200억 파라미터의 대규모 언어 모델을, Google Cloud 가속기로 처음부터 학습시킬 계획을 세우고 있습니다. 모델은 단일 가속기 칩의 메모리에 들어가지 않습니다. 채택해야 할 분산 학습 전략은 무엇입니까?"
  },
  options: {
    A: { en: "モデル並列処理により、モデルの層やテンソルを複数のデバイスに分割して配置する", ko: "모델 병렬 처리로, 모델의 층이나 텐서를 여러 디바이스에 분할해 배치한다" },
    B: { en: "データ並列処理により、各ワーカーにモデルの完全なコピーを配置して異なるバッチを処理させる", ko: "데이터 병렬 처리로, 각 워커에 모델의 완전한 복사본을 배치해 서로 다른 배치를 처리하게 한다" },
    C: { en: "ハイパーパラメータ チューニングを並列実行して最適な構成を探索する", ko: "하이퍼파라미터 튜닝을 병렬 실행해 최적의 구성을 탐색한다" },
    D: { en: "アクセラレータを使わず CPU のみでトレーニングし、メモリを大量に搭載したマシンを使う", ko: "가속기를 쓰지 않고 CPU만으로 학습하고, 메모리를 대량으로 탑재한 머신을 사용한다" }
  },
  explanation: {
    A: { en: "正解です。単一デバイスのメモリにモデルが収まらない場合は、モデル自体を複数デバイスに分割して配置するモデル並列処理が必要になります。", ko: "정답입니다. 단일 디바이스의 메모리에 모델이 들어가지 않는 경우는, 모델 자체를 여러 디바이스에 분할해 배치하는 모델 병렬 처리가 필요해집니다." },
    B: { en: "データ並列処理はモデル全体が 1 つのデバイスに収まることを前提とします。収まらない場合はこの戦略単独では実行できません。", ko: "데이터 병렬 처리는 모델 전체가 하나의 디바이스에 들어가는 것을 전제로 합니다. 들어가지 않는 경우는 이 전략 단독으로는 실행할 수 없습니다." },
    C: { en: "ハイパーパラメータ探索は複数の試行を並列に回す仕組みで、1 つのモデルがデバイスに収まらないという問題を解決しません。", ko: "하이퍼파라미터 탐색은 여러 시도를 병렬로 돌리는 구조로, 하나의 모델이 디바이스에 들어가지 않는다는 문제를 해결하지 않습니다." },
    D: { en: "大規模言語モデルの事前学習を CPU のみで行うのは計算時間の面で非現実的です。", ko: "대규모 언어 모델의 사전 학습을 CPU만으로 하는 것은 계산 시간 면에서 비현실적입니다." }
  },
  explanationAll: {
    en: "分散トレーニングの戦略は、モデルが単一デバイスに収まるかどうかで選択が分かれます。収まる場合はモデルの完全なコピーを各デバイスに置くデータ並列処理でスループットを上げ、収まらない場合はモデル並列処理（層分割やテンソル分割）で複数デバイスにまたがって配置します（モデル状態を分割するデータ並列の変種は例外です）。実際の大規模モデルでは両者を組み合わせますが、単一チップに収まらないという制約に対処する本質的な手段はモデル並列処理です。",
    ko: "분산 학습 전략은 모델이 단일 디바이스에 들어가는지 여부로 선택이 갈립니다. 들어가는 경우는 모델의 완전한 복사본을 각 디바이스에 두는 데이터 병렬 처리로 처리량을 올리고, 들어가지 않는 경우는 모델 병렬 처리(층 분할이나 텐서 분할)로 여러 디바이스에 걸쳐 배치합니다(모델 상태를 분할하는 데이터 병렬의 변형은 예외입니다). 실제 대규모 모델에서는 둘을 조합하지만, 단일 칩에 들어가지 않는다는 제약에 대처하는 본질적인 수단은 모델 병렬 처리입니다."
  },
  refs: [],
  keywords: [
    ["単一のアクセラレータ チップのメモリに収まらない", "모델 자체를 쪼개야 함 = <mark>모델 병렬</mark>", "A"],
    ["データ並列処理（完全なコピー）", "모델이 디바이스 하나에 <b>들어가는 것이 전제</b>", "B 제외"],
    ["ハイパーパラメータ チューニング並列", "여러 시도를 동시에 돌릴 뿐, 모델 크기 문제와 무관", "C 제외"],
    ["CPU のみ / 大容量メモリ", "LLM 사전 학습을 CPU로는 계산 시간이 비현실적", "D 제외"],
    ["ゼロからトレーニング（200 億パラメータ）", "대규모 사전 학습 → TPU·GPU 다수 + 병렬 전략 조합", "A"]
  ],
  keywordNote: "일본어 표기: データ並列処理 = data parallelism, モデル並列処理 = model parallelism(가이드 3.3 표기), 分散トレーニング = distributed training, テンソル分割 = tensor parallelism, 層分割 = layer(pipeline) parallelism, アクセラレータ チップ = accelerator chip, スループット = throughput, ゼロから = from scratch.",
  whyWrong: "",
  whyRight: "<p>분산 학습 전략은 질문 하나로 갈립니다. “<b>모델이 디바이스 하나의 메모리에 들어가는가?</b>”</p>\n<div class=\"tbl\"><table><thead><tr><th>전략</th><th>나누는 것</th><th>전제·목적</th></tr></thead><tbody>\n<tr><td>데이터 병렬</td><td>데이터(배치)</td><td>모델이 한 디바이스에 <b>들어감</b>. 각 디바이스에 전체 복사본 → 처리량 향상</td></tr>\n<tr><td><mark>모델 병렬</mark></td><td>모델(층·텐서)</td><td>모델이 <b>안 들어감</b>. 여러 디바이스에 걸쳐 배치</td></tr>\n<tr><td>(변형) 샤딩 데이터 병렬(FSDP·ZeRO)</td><td>파라미터·옵티마이저 상태</td><td>데이터 병렬이지만 모델 상태를 나눠 메모리 절약(해설의 “例外”)</td></tr>\n</tbody></table></div>\n<p>200억 파라미터는 bf16 가중치만으로 약 40 GB, 학습 중에는 옵티마이저 상태·기울기까지 몇 배가 필요해 칩 하나에 들어가지 않습니다. 그래서 <mark>모델 병렬</mark>(층 분할 = 파이프라인 병렬, 텐서 분할 = 텐서 병렬)이 본질적인 해결책이고, 실제로는 데이터 병렬과 조합합니다. TPU에서는 JAX·Pathways의 샤딩, GPU에서는 Megatron·FSDP 같은 라이브러리로 구현합니다.</p>",
  others: {
    B: "데이터 병렬은 각 워커가 모델 전체 복사본을 갖는 방식이라 모델이 한 디바이스에 들어가야 합니다. 이 전략만으로는 실행할 수 없습니다.",
    C: "하이퍼파라미터 튜닝 병렬 실행은 여러 시도를 동시에 돌리는 것이지, 한 모델을 여러 디바이스에 나누는 것이 아닙니다.",
    D: "CPU 메모리는 늘릴 수 있어도 LLM 사전 학습의 계산량을 CPU로 처리하면 시간이 비현실적입니다."
  },
  rules: [
    ["모델이 디바이스 하나에 안 들어감", "모델 병렬(층 분할·텐서 분할)"],
    ["모델은 들어가는데 학습을 빠르게", "데이터 병렬(동기식 all-reduce)"],
    ["데이터 병렬로 메모리를 절약", "샤딩 데이터 병렬(FSDP·ZeRO)"],
    ["초대형 모델 실전 구성", "데이터 병렬 + 모델 병렬 조합(TPU 포드·GPU 클러스터)"],
    ["하이퍼파라미터 튜닝 병렬", "탐색 속도 향상일 뿐 메모리 문제 해결 아님"]
  ],
  oneLine: "모델이 칩 하나에 안 들어가면 모델 병렬(층·텐서 분할). 데이터 병렬은 모델이 들어간다는 전제에서 처리량을 높이는 방법.",
  tip: "TPU는 대규모 행렬 연산과 고속 칩 간 연결(ICI) 덕분에 LLM 사전 학습에 자주 쓰이고, JAX(가이드 2.2에 이름이 나옴)가 TPU 샤딩과 잘 맞습니다. 커스텀 트레이닝에서는 워커 풀을 여러 개 정의해 분산 학습을 구성하고, GKE에서는 JobSet·Kueue로 대규모 작업을 스케줄링합니다. 학습 데이터가 작은 상태에서 처음부터 학습할 필요가 있는지(기존 기반 모델 미세 조정으로 충분한지)도 3.2의 판단 포인트입니다."
},
{
  id: 19,
  title: "TensorFlow 대규모 행렬 연산 중심 모델, 커스텀 C++ 연산·고정밀 계산 없음, 큰 배치 가능 → 비용 효율 높게 빠르게는 TPU 워커 풀",
  added: "2026-12-01",
  tags: ["TPU", "GPU", "가속기 선택", "커스텀 트레이닝", "워커 풀", "하드웨어 선택"],
  mine: "A",
  correct: "A",
  guess: true,
  section: "3.3",
  freq: "high",
  freqNote: "시험 가이드 3.3 “コンピューティング オプションとアクセラレータ オプションの評価（CPU、GPU、TPU など）”에 그대로 해당합니다. <b>“큰 배치·행렬 연산 중심·커스텀 연산 없음 → TPU, TPU 미지원 연산·일부 CPU 실행 → GPU, 커스텀 C++ 연산 다수·빠른 프로토타입 → CPU, 고정밀·분기 많음 → TPU 부적합”</b>을 가져가면 됩니다.",
  question: {
    en: "ML エンジニアが、TensorFlow で実装した大規模な行列演算中心のモデルをトレーニングします。カスタムの C++ 演算や高精度な数値計算は使用しておらず、バッチ サイズを大きく取れます。コスト効率よく高速にトレーニングするために最も適したアクセラレータはどれですか。",
    ko: "ML 엔지니어가 TensorFlow로 구현한 대규모 행렬 연산 중심의 모델을 학습시킵니다. 커스텀 C++ 연산이나 고정밀 수치 계산은 사용하지 않으며, 배치 크기를 크게 잡을 수 있습니다. 비용 효율 좋게 빠르게 학습하기 위해 가장 적합한 가속기는 무엇입니까?"
  },
  options: {
    A: { en: "TPU を搭載したワーカー プールでトレーニングする", ko: "TPU를 탑재한 워커 풀에서 학습한다" },
    B: { en: "多数の vCPU を持つ CPU 専用マシン", ko: "다수의 vCPU를 가진 CPU 전용 머신" },
    C: { en: "少数の GPU を搭載したマシンでトレーニングを実行する", ko: "소수의 GPU를 탑재한 머신에서 학습을 실행한다" },
    D: { en: "ローカル SSD を大量に搭載したマシン", ko: "로컬 SSD를 대량으로 탑재한 머신" }
  },
  explanation: {
    A: { en: "正解です。TPU は大規模な行列演算に特化して設計されており、カスタム C++ 演算や高精度演算を必要としない大バッチの深層学習ワークロードで高いコスト効率を発揮します。", ko: "정답입니다. TPU는 대규모 행렬 연산에 특화해 설계되어 있어, 커스텀 C++ 연산이나 고정밀 연산이 필요 없는 큰 배치의 딥러닝 워크로드에서 높은 비용 효율을 발휘합니다." },
    B: { en: "CPU は柔軟ですが、大規模な行列演算のスループットではアクセラレータに大きく劣り、トレーニング時間とコストの両面で不利です。", ko: "CPU는 유연하지만, 대규모 행렬 연산의 처리량에서는 가속기에 크게 뒤처져, 학습 시간과 비용 양면에서 불리합니다." },
    C: { en: "GPU でも実行できますが、大バッチの行列演算が支配的な本ケースでは TPU のほうがコスト効率で優ります。", ko: "GPU로도 실행할 수 있지만, 큰 배치의 행렬 연산이 지배적인 이 경우에는 TPU가 비용 효율에서 낫습니다." },
    D: { en: "ローカル SSD は I/O 性能に寄与しますが、演算のアクセラレーションは行いません。", ko: "로컬 SSD는 I/O 성능에 기여하지만, 연산 가속은 하지 않습니다." }
  },
  explanationAll: {
    en: "TPU は大規模な行列演算を高スループットで処理するために設計されたアクセラレータで、TensorFlow や JAX で書かれた大バッチの深層学習ワークロードに適します。一方で、C++ で書かれたカスタム演算を多く含むモデルは CPU、TPU で利用できない演算や一部を CPU で実行する必要があるカスタム演算を含むモデルは GPU が適し、高精度な数値計算や頻繁な分岐を伴う処理は TPU に向きません。設問はいずれの制約にも該当しないため TPU が最適です。",
    ko: "TPU는 대규모 행렬 연산을 높은 처리량으로 처리하도록 설계된 가속기로, TensorFlow나 JAX로 작성된 큰 배치의 딥러닝 워크로드에 적합합니다. 한편, C++로 작성된 커스텀 연산을 많이 포함하는 모델은 CPU, TPU에서 이용할 수 없는 연산이나 일부를 CPU에서 실행해야 하는 커스텀 연산을 포함하는 모델은 GPU가 적합하며, 고정밀 수치 계산이나 빈번한 분기를 수반하는 처리는 TPU에 맞지 않습니다. 이 문제는 어느 제약에도 해당하지 않으므로 TPU가 최적입니다."
  },
  refs: [],
  keywords: [
    ["大規模な行列演算中心", "행렬 곱셈 전용 설계 = <mark>TPU</mark>", "A"],
    ["カスタムの C++ 演算なし", "TPU 미지원 연산 걱정 없음(있으면 CPU·GPU)", "B·C 약화"],
    ["高精度な数値計算なし", "TPU는 bfloat16 중심 → 고정밀(float64)이면 부적합, 여기선 해당 없음", "A"],
    ["バッチ サイズを大きく取れる", "TPU가 효율을 내는 조건(큰 배치)", "A"],
    ["ローカル SSD", "I/O만 개선, 연산 가속 없음", "D 제외"]
  ],
  keywordNote: "일본어 표기: アクセラレータ = accelerator, 行列演算 = matrix operations, 高精度な数値計算 = high-precision arithmetic, ワーカー プール = worker pool, カスタム演算 = custom ops, 頻繁な分岐 = frequent branching, スループット = throughput. TPU·GPU·vCPU는 영어 그대로.",
  whyWrong: "",
  whyRight: "<p>가속기 선택은 공식 문서의 기준표를 거의 그대로 묻습니다. 문제의 조건(행렬 연산 중심, 커스텀 C++ 연산 없음, 고정밀 계산 없음, 큰 배치)은 <mark>TPU가 잘하는 조건</mark>을 하나씩 확인시켜 주는 것입니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>가속기</th><th>맞는 워크로드</th></tr></thead><tbody>\n<tr><td>CPU</td><td>빠른 프로토타입, 작은 모델, <b>커스텀 C++ 연산이 많음</b>, I/O·메모리 제약</td></tr>\n<tr><td>GPU</td><td>소스 수정이 어려운 모델, <b>TPU 미지원 연산</b>·일부 CPU 실행이 필요한 커스텀 연산, 중·대형 모델</td></tr>\n<tr><td><mark>TPU</mark></td><td><b>행렬 연산 중심</b>, 커스텀 연산 없음, 큰 배치, 장시간 학습(TensorFlow·JAX·PyTorch/XLA)</td></tr>\n<tr><td>TPU 부적합</td><td>고정밀(배정밀도) 계산, 잦은 분기, 희소 메모리 접근이 많은 처리</td></tr>\n</tbody></table></div>\n<p>커스텀 트레이닝에서는 워커 풀의 머신 유형을 TPU VM으로 지정해 실행합니다.</p>",
  others: {
    B: "CPU는 유연하지만 대규모 행렬 연산 처리량이 가속기보다 훨씬 낮아 시간·비용 모두 불리합니다.",
    C: "GPU로도 학습할 수 있지만, 큰 배치 행렬 연산이 지배적이고 TPU 제약에 걸리지 않으면 TPU가 비용 효율에서 앞섭니다. “소수의” GPU라는 점도 대규모 학습에는 약합니다.",
    D: "로컬 SSD는 데이터 읽기(I/O) 속도에 도움이 될 뿐 연산 자체를 가속하지 않습니다."
  },
  rules: [
    ["행렬 연산 중심 + 커스텀 연산 없음 + 큰 배치", "TPU"],
    ["TPU 미지원 연산·일부 CPU 실행 커스텀 연산", "GPU"],
    ["커스텀 C++ 연산 다수, 빠른 프로토타입, 작은 모델", "CPU"],
    ["고정밀(배정밀도) 계산, 잦은 분기", "TPU 부적합 → GPU·CPU"],
    ["I/O 병목", "로컬 SSD·입력 파이프라인 개선(연산 가속과 별개)"]
  ],
  oneLine: "행렬 연산 중심, 커스텀 연산 없음, 큰 배치면 TPU. 커스텀 C++ 연산이 많으면 CPU, TPU 미지원 연산이면 GPU.",
  tip: "TPU는 배치를 크게 잡아야 코어를 꽉 채워 효율이 납니다. 반대로 작은 배치·작은 모델이면 TPU 이점이 적고 GPU가 무난합니다. 서빙 쪽 하드웨어 선택(4.2 “CPU、GPU、TPU、エッジ”)도 같은 기준표를 응용하며, 온라인 저지연 추론은 GPU, 대규모 LLM 서빙은 TPU(vLLM TPU 등)도 후보가 됩니다."
},
{
  id: 20,
  title: "scikit-learn 모델의 하이퍼파라미터 7개를 동시 조정, 1회 학습 40분이라 시도 횟수 최소화 → 베이즈 최적화(과거 결과로 다음 후보 선택)",
  added: "2026-12-01",
  tags: ["하이퍼파라미터 튜닝", "베이즈 최적화", "그리드 탐색", "랜덤 탐색", "Vizier", "scikit-learn"],
  mine: "D",
  correct: "D",
  guess: true,
  section: "3.2",
  freq: "high",
  freqNote: "시험 가이드 3.2 “ハイパーパラメータ チューニング”에 그대로 해당합니다. <b>“시도 1회 비용이 크고 파라미터가 많음 → 베이즈 최적화(Agent Platform 하이퍼파라미터 튜닝 기본값), 그리드는 조합 폭발, 랜덤은 과거 결과를 안 씀”</b>을 가져가면 됩니다.",
  question: {
    en: "チームが scikit-learn で作成したモデルの精度を上げるため、7 個のハイパーパラメータを同時に調整したいと考えています。1 回のトレーニングに 40 分かかるため、試行回数はできるだけ抑えたいです。最も効率的な探索手法はどれですか。",
    ko: "팀이 scikit-learn으로 만든 모델의 정확도를 올리기 위해, 7개의 하이퍼파라미터를 동시에 조정하고 싶어 합니다. 1회 학습에 40분이 걸리므로, 시도 횟수는 가능한 한 줄이고 싶습니다. 가장 효율적인 탐색 기법은 무엇입니까?"
  },
  options: {
    A: { en: "グリッド探索で 7 個のパラメータの全組み合わせを網羅的に試す", ko: "그리드 탐색으로 7개 파라미터의 모든 조합을 망라적으로 시도한다" },
    B: { en: "ランダム探索で 1000 通りを無作為に試す", ko: "랜덤 탐색으로 1000가지를 무작위로 시도한다" },
    C: { en: "手動で 1 つずつパラメータを変えながら試す", ko: "수동으로 하나씩 파라미터를 바꿔 가며 시도한다" },
    D: { en: "ベイズ最適化により、過去の試行結果から次に試す候補を選ぶ", ko: "베이즈 최적화로, 과거 시도 결과에서 다음에 시도할 후보를 고른다" }
  },
  explanation: {
    A: { en: "パラメータが 7 個あると組み合わせ数が指数的に爆発し、1 回 40 分のトレーニングでは現実的な時間で完了しません。", ko: "파라미터가 7개 있으면 조합 수가 지수적으로 폭발해, 1회 40분 학습으로는 현실적인 시간에 끝나지 않습니다." },
    B: { en: "ランダム探索はグリッド探索より効率的ですが、過去の結果を活用しないため、試行回数を抑えたいという要件では劣ります。", ko: "랜덤 탐색은 그리드 탐색보다 효율적이지만, 과거 결과를 활용하지 않으므로 시도 횟수를 줄이고 싶다는 요건에서는 뒤처집니다." },
    C: { en: "パラメータ間の相互作用を捉えられず、再現性も低く、探索効率も悪い方法です。", ko: "파라미터 간 상호 작용을 포착하지 못하고, 재현성도 낮으며, 탐색 효율도 나쁜 방법입니다." },
    D: { en: "正解です。ベイズ最適化は過去の試行の結果を使って有望な領域を優先的に探索するため、少ない試行回数で良い構成に到達しやすい手法です。", ko: "정답입니다. 베이즈 최적화는 과거 시도의 결과를 사용해 유망한 영역을 우선적으로 탐색하므로, 적은 시도 횟수로 좋은 구성에 도달하기 쉬운 기법입니다." }
  },
  explanationAll: {
    en: "試行 1 回あたりのコストが高く、探索空間の次元が大きい場合はベイズ最適化が有効です。過去の試行から目的関数の代理モデルを構築し、期待される改善が大きい候補を選ぶため、グリッド探索やランダム探索より少ない試行回数で良好な構成に到達します。Agent Platform のハイパーパラメータ チューニングもこの考え方に基づく探索アルゴリズムを提供します。",
    ko: "시도 1회당 비용이 높고 탐색 공간의 차원이 큰 경우는 베이즈 최적화가 유효합니다. 과거 시도로부터 목적 함수의 대리 모델을 구축하고, 기대되는 개선이 큰 후보를 고르므로, 그리드 탐색이나 랜덤 탐색보다 적은 시도 횟수로 양호한 구성에 도달합니다. Agent Platform의 하이퍼파라미터 튜닝도 이 사고방식에 기반한 탐색 알고리즘을 제공합니다."
  },
  refs: [],
  keywords: [
    ["7 個のハイパーパラメータを同時に", "탐색 공간 차원이 큼 → 그리드는 조합 폭발", "A 제외"],
    ["1 回 40 分 / 試行回数を抑えたい", "시도 1회 비용이 큼 → <mark>과거 결과를 활용</mark>하는 탐색", "B 약화"],
    ["過去の試行結果から次の候補", "<mark>베이즈 최적화</mark>(대리 모델 + 획득 함수)", "D가 정답"],
    ["ランダム探索 1000 通り", "그리드보다 낫지만 과거 결과를 안 씀, 1000회 × 40분", "B 제외"],
    ["手動で 1 つずつ", "상호 작용·재현성·효율 모두 나쁨", "C 제외"]
  ],
  keywordNote: "일본어 표기: ベイズ最適化 = Bayesian optimization, グリッド探索 = grid search, ランダム探索 = random search, 試行 = trial, 探索空間 = search space, 目的関数 = objective function, 代理モデル = surrogate model, 相互作用 = interaction, ハイパーパラメータ チューニング = hyperparameter tuning(가이드 3.2).",
  whyWrong: "",
  whyRight: "<p>조건 두 개가 답을 정합니다: <b>파라미터가 많다(7개)</b> + <b>시도 1회가 비싸다(40분)</b>.</p>\n<div class=\"tbl\"><table><thead><tr><th>기법</th><th>방식</th><th>이 문제에서</th></tr></thead><tbody>\n<tr><td>그리드 탐색</td><td>모든 조합</td><td>값 3개씩만 잡아도 3<sup>7</sup> = 2,187회 × 40분 ≈ 60일</td></tr>\n<tr><td>랜덤 탐색</td><td>무작위 샘플</td><td>그리드보다 효율적이지만 이전 결과를 안 씀</td></tr>\n<tr><td><mark>베이즈 최적화</mark></td><td>과거 시도로 <b>대리 모델</b>을 만들고, 개선 기대가 큰 후보를 다음에 시도</td><td>적은 시도로 좋은 구성에 도달</td></tr>\n</tbody></table></div>\n<p>Agent Platform의 <b>하이퍼파라미터 튜닝 작업</b>은 기본 알고리즘으로 베이즈 최적화(Vizier)를 쓰며, scikit-learn 같은 프레임워크도 커스텀 컨테이너·사전 빌드 컨테이너로 그대로 튜닝할 수 있습니다. 학습 코드에서 지표를 보고(<code>cloudml-hypertune</code>)하면 서비스가 다음 시도를 고릅니다.</p>",
  others: {
    A: "파라미터 7개면 조합이 지수적으로 늘어 1회 40분으로는 끝나지 않습니다.",
    B: "랜덤 탐색은 그리드보다 효율적이지만 과거 결과를 다음 선택에 쓰지 않습니다. 1000회 × 40분도 “시도 횟수를 줄이고 싶다”와 맞지 않습니다.",
    C: "하나씩 바꾸면 파라미터 사이 상호 작용을 못 잡고, 재현성·효율도 나쁩니다."
  },
  rules: [
    ["시도 1회 비용 큼 + 파라미터 많음", "베이즈 최적화(Agent Platform 하이퍼파라미터 튜닝 기본)"],
    ["시도를 병렬로 많이 돌릴 수 있고 저렴", "랜덤 탐색도 후보(병렬 시도 수↑면 베이즈 이점↓)"],
    ["파라미터 2~3개, 값 몇 개", "그리드 탐색도 가능"],
    ["가망 없는 시도를 일찍 중단", "조기 중단(early stopping) 설정"],
    ["튜닝 결과 비교·기록", "Experiments(Q12)"]
  ],
  oneLine: "시도가 비싸고 파라미터가 많으면 베이즈 최적화. 과거 결과로 다음 후보를 고르므로 적은 시도로 좋은 구성에 도달한다.",
  tip: "Agent Platform 하이퍼파라미터 튜닝에서는 <code>max_trial_count</code>(총 시도)와 <code>parallel_trial_count</code>(동시 시도)를 정합니다. 병렬 수를 늘리면 시간은 줄지만, 베이즈 최적화가 이전 결과를 덜 활용하게 되어 효율이 떨어진다는 트레이드오프가 시험에 나옵니다. 조기 중단을 켜면 성능이 나쁜 시도를 일찍 끊어 비용을 줄일 수 있습니다."
},
{
  id: 21,
  title: "사내 전문 용어·고유 서식의 보고서 자동 생성, few-shot 프롬프트로 서식이 안정되지 않음 + 고품질 입출력 쌍 수천 건 → 지도 미세 조정(SFT)",
  added: "2026-12-01",
  tags: ["지도 미세 조정", "SFT", "Gemini 튜닝", "RAG", "few-shot", "서식 일관성"],
  mine: "D",
  correct: "C",
  section: "3.2",
  freq: "high",
  freqNote: "시험 가이드 3.2 “基盤モデルのファインチューニングと、チューニングを検討すべきタイミング”에 그대로 해당합니다. <b>“지식이 부족 → RAG, 형식·스타일·행동이 안정되지 않음 + 좋은 입출력 쌍 수백~수천 → 지도 미세 조정”</b>을 가져가면 됩니다.",
  question: {
    en: "企業が、社内の専門用語と独自の書式を使った報告書の自動生成に Gemini を活用したいと考えています。プロンプトに数例を含める方法を試しましたが、書式の一貫性が安定しません。数千件の高品質な入出力ペアを保有しています。次に取るべきアプローチはどれですか。",
    ko: "기업이 사내 전문 용어와 독자적인 서식을 사용한 보고서 자동 생성에 Gemini를 활용하려고 합니다. 프롬프트에 몇 가지 예시를 포함하는 방법을 시도했지만, 서식의 일관성이 안정되지 않습니다. 수천 건의 고품질 입출력 쌍을 보유하고 있습니다. 다음에 취해야 할 접근 방식은 무엇입니까?"
  },
  options: {
    A: { en: "モデルをゼロから事前学習する", ko: "모델을 처음부터 사전 학습한다" },
    B: { en: "temperature を 1.0 に上げて多様な出力を得る", ko: "temperature를 1.0으로 올려 다양한 출력을 얻는다" },
    C: { en: "教師ありファインチューニングで基盤モデルを自社データに適応させる", ko: "지도 미세 조정으로 기반 모델을 자사 데이터에 적응시킨다" },
    D: { en: "検索拡張生成（RAG）で過去の報告書のサンプルを検索してプロンプトに渡す", ko: "검색 증강 생성(RAG)으로 과거 보고서 샘플을 검색해 프롬프트에 넘긴다" }
  },
  explanation: {
    A: { en: "基盤モデルの事前学習には膨大な計算資源とデータが必要で、数千件のペアで行うものではありません。コストと期間の面でも現実的ではありません。", ko: "기반 모델의 사전 학습에는 방대한 계산 자원과 데이터가 필요하며, 수천 건의 쌍으로 하는 것이 아닙니다. 비용과 기간 면에서도 현실적이지 않습니다." },
    B: { en: "temperature を上げると出力のばらつきが増え、書式の一貫性という課題はむしろ悪化します。", ko: "temperature를 올리면 출력의 편차가 늘어, 서식의 일관성이라는 과제는 오히려 악화됩니다." },
    C: { en: "正解です。プロンプト エンジニアリングで一貫性が出ず、良質な入出力ペアが数千件ある状況は、教師ありファインチューニングが適する典型的な条件です。", ko: "정답입니다. 프롬프트 엔지니어링으로 일관성이 나오지 않고, 양질의 입출력 쌍이 수천 건 있는 상황은 지도 미세 조정이 적합한 전형적인 조건입니다." },
    D: { en: "RAG は最新情報や外部知識を根拠として与える手法で、出力の書式やスタイルを安定させる目的には直接効きません。", ko: "RAG는 최신 정보나 외부 지식을 근거로 주는 기법으로, 출력의 서식이나 스타일을 안정시키는 목적에는 직접 효과가 없습니다." }
  },
  explanationAll: {
    en: "プロンプト エンジニアリングで期待する挙動が安定せず、かつ良質なラベル付きの入出力ペアが十分にある場合は、教師ありファインチューニングが次の段階として適します。モデルに自社固有のスタイルや書式を学習させられます。RAG は知識の補完に有効ですが書式の統制には向かず、temperature を上げるのは逆効果、ゼロからの事前学習は規模の点で非現実的です。",
    ko: "프롬프트 엔지니어링으로 기대하는 동작이 안정되지 않고, 또한 양질의 라벨이 붙은 입출력 쌍이 충분히 있는 경우는, 지도 미세 조정이 다음 단계로 적합합니다. 모델에 자사 고유의 스타일과 서식을 학습시킬 수 있습니다. RAG는 지식 보완에 유효하지만 서식 통제에는 맞지 않고, temperature를 올리는 것은 역효과, 처음부터의 사전 학습은 규모 면에서 비현실적입니다."
  },
  refs: [],
  keywords: [
    ["プロンプトに数例（few-shot）を試したが不安定", "프롬프트로는 한계 → 다음 단계는 <mark>튜닝</mark>", "C"],
    ["書式の一貫性・独自の書式", "<b>형식·스타일·행동</b> 문제(지식 문제 아님)", "D 제외"],
    ["数千件の高品質な入出力ペア", "<mark>지도 미세 조정(SFT)</mark>의 전형적 조건", "C가 정답"],
    ["検索拡張生成（RAG）", "<b>지식</b>(최신·사내 정보)을 근거로 주는 기법", "D"],
    ["temperature 1.0 / ゼロから事前学習", "편차 증가(역효과) / 규모 비현실적", "A·B 제외"]
  ],
  keywordNote: "일본어 표기: 教師ありファインチューニング = supervised fine-tuning(SFT), 検索拡張生成（RAG） = retrieval-augmented generation, 入出力ペア = input-output pairs, 書式 = format, 一貫性 = consistency, 事前学習 = pre-training, プロンプト エンジニアリング = prompt engineering. 가이드 3.2는 “ファインチューニング”, 1.1은 “BigQuery を使用した Gemini モデルのファインチューニング”.",
  whyWrong: "<p>“과거 보고서 샘플을 검색해서 넘기면 서식도 따라 하겠지”라고 생각한 것으로 보입니다. 하지만 RAG로 예시를 넣는 것은 결국 <mark>이미 시도해서 실패한 few-shot 프롬프트</mark>와 같은 방식입니다(예시를 고르는 방법만 검색으로 바뀜).</p>\n<p>RAG의 본래 목적은 <b>지식</b>을 보충하는 것입니다(최신 정보, 사내 문서, 근거 제시). 이 문제의 과제는 지식이 아니라 <b>출력 형식이 일정하지 않다</b>는 <b>행동</b> 문제입니다.</p>\n<p>단서: “プロンプトに数例を含める方法を試したが安定しない” + “数千件の高品質な入出力ペア”는 시험에서 거의 항상 <b>지도 미세 조정</b>을 가리키는 조합입니다.</p>",
  whyRight: "<p>생성 AI를 원하는 대로 동작시키는 단계는 보통 이 순서입니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>단계</th><th>쓰는 때</th></tr></thead><tbody>\n<tr><td>1. 프롬프트 엔지니어링(시스템 지시, few-shot)</td><td>먼저 시도. 데이터·비용 거의 없음</td></tr>\n<tr><td>2. RAG·그라운딩</td><td><b>모델이 모르는 지식</b>(사내 문서·최신 정보)이 필요할 때</td></tr>\n<tr><td>3. <mark>지도 미세 조정(SFT)</mark></td><td>프롬프트로 <b>형식·스타일·작업 방식</b>이 안정되지 않고, 좋은 입출력 쌍(수백~수천)이 있을 때</td></tr>\n<tr><td>4. 처음부터 사전 학습</td><td>거의 해당 없음(막대한 데이터·계산)</td></tr>\n</tbody></table></div>\n<p>이 문제는 1단계를 이미 해 봤고(few-shot 실패), 과제가 형식 일관성이며, 데이터가 수천 건 있으므로 3단계입니다. Agent Platform에서 Gemini 지도 미세 조정 작업을 만들고(JSONL 입출력 쌍), 튜닝된 모델을 엔드포인트로 씁니다.</p>",
  others: {
    A: "기반 모델 사전 학습은 막대한 데이터·계산이 필요합니다. 수천 건으로 하는 일이 아니고 비용·기간도 비현실적입니다.",
    B: "temperature를 올리면 출력이 더 들쭉날쭉해져 서식 일관성이 오히려 나빠집니다(일관성이 필요하면 낮춥니다)."
  },
  rules: [
    ["few-shot으로 형식·스타일이 안정되지 않음 + 좋은 입출력 쌍 수백~수천", "지도 미세 조정(SFT)"],
    ["모델이 모르는 사내 지식·최신 정보가 필요", "RAG·그라운딩"],
    ["출력이 들쭉날쭉", "temperature를 낮춤, 구조화 출력(스키마)"],
    ["선호(어느 답이 더 좋은가) 데이터가 있음", "선호도 튜닝(Preference tuning)"],
    ["“처음부터 사전 학습”", "거의 항상 오답(규모·비용)"]
  ],
  oneLine: "지식이 부족하면 RAG, 형식·스타일이 안정되지 않고 좋은 입출력 쌍이 있으면 지도 미세 조정. few-shot을 이미 실패했다면 RAG로 예시를 넣어도 같은 문제다.",
  tip: "실무에서는 RAG와 미세 조정을 함께 쓰는 경우가 많습니다(미세 조정으로 형식·문체를, RAG로 최신 사내 지식을). 지도 미세 조정에서는 학습/검증 데이터를 나눠 과적합을 확인하고, 튜닝 전후를 Gen AI evaluation service로 비교합니다(Q14). 단순히 JSON 같은 정해진 형식만 필요하다면 미세 조정 전에 <b>구조화 출력(응답 스키마 지정)</b>으로 해결되는지 먼저 확인하세요."
},
{
  id: 22,
  title: "Kubeflow로 만든 학습 파이프라인을 기존 GKE 클러스터에서 계속 운영, GPU 노드는 다른 워크로드와 공유 → 기존 GKE 클러스터에서 Kubeflow 파이프라인 실행",
  added: "2026-12-01",
  tags: ["Kubeflow", "GKE", "학습 실행 환경", "GPU 공유", "커스텀 트레이닝", "기존 자산"],
  mine: "B",
  correct: "B",
  section: "3.2",
  freq: "high",
  freqNote: "시험 가이드 3.2 “さまざまな SDK を使用したモデルのトレーニング（Agent Platform カスタム トレーニング、GKE 上の Kubeflow …）”에 그대로 나옵니다. <b>“기존 Kubeflow·GKE 자산 유지 + GPU 공유 → GKE의 Kubeflow, 관리 부담 최소·새로 시작 → Agent Platform 커스텀 트레이닝·Pipelines”</b>를 가져가면 됩니다.",
  question: {
    en: "ML チームが Kubeflow で構築済みのトレーニング パイプラインを持っており、既存の GKE クラスタでの運用を継続したいと考えています。同時に、クラスタの GPU ノードは他のワークロードとも共有します。トレーニングの実行環境として最も適したものはどれですか。",
    ko: "ML 팀이 Kubeflow로 구축한 학습 파이프라인을 가지고 있으며, 기존 GKE 클러스터에서의 운영을 계속하고 싶어 합니다. 동시에, 클러스터의 GPU 노드는 다른 워크로드와도 공유합니다. 학습 실행 환경으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "BigQuery ML に移行してすべての処理を SQL で書き直す", ko: "BigQuery ML로 이전해 모든 처리를 SQL로 다시 작성한다" },
    B: { en: "既存の GKE クラスタ上で Kubeflow のパイプラインを実行する", ko: "기존 GKE 클러스터에서 Kubeflow 파이프라인을 실행한다" },
    C: { en: "Cloud Run にトレーニング処理をデプロイする", ko: "Cloud Run에 학습 처리를 배포한다" },
    D: { en: "Compute Engine の単一 VM にトレーニング環境を手動でセットアップする", ko: "Compute Engine 단일 VM에 학습 환경을 수동으로 설정한다" }
  },
  explanation: {
    A: { en: "既存のパイプライン資産をすべて破棄することになり、深層学習のカスタム トレーニングを SQL で表現できるとも限りません。", ko: "기존 파이프라인 자산을 모두 버리게 되고, 딥러닝 커스텀 트레이닝을 SQL로 표현할 수 있다고 할 수도 없습니다." },
    B: { en: "正解です。既存の Kubeflow 資産と GKE クラスタを活かし、GPU ノードを他のワークロードと共有しながら運用を継続できます。", ko: "정답입니다. 기존 Kubeflow 자산과 GKE 클러스터를 살려, GPU 노드를 다른 워크로드와 공유하면서 운영을 계속할 수 있습니다." },
    C: { en: "Cloud Run はリクエスト駆動のサービス実行に適した基盤で、長時間 GPU を占有する分散トレーニングの実行環境としては一般的ではありません。", ko: "Cloud Run은 요청 기반 서비스 실행에 적합한 기반이라, 장시간 GPU를 점유하는 분산 학습의 실행 환경으로는 일반적이지 않습니다." },
    D: { en: "既存の Kubeflow オーケストレーションを捨てて手作業の運用に戻ることになり、スケーラビリティと再現性が損なわれます。", ko: "기존 Kubeflow 오케스트레이션을 버리고 수작업 운영으로 돌아가게 되어, 확장성과 재현성이 손상됩니다." }
  },
  explanationAll: {
    en: "既存の Kubeflow パイプライン資産があり、GPU ノードを他のワークロードと共有しながら GKE クラスタでの運用を続けたいという条件では、GKE 上で Kubeflow を実行し続けるのが最も適合します。公式試験ガイドでも、カスタム トレーニングの実行手段として Agent Platform のカスタム トレーニングと並んで GKE 上の Kubeflow が挙げられています。SQL への全面移行や単一 VM への回帰は既存資産と拡張性を損ないます。",
    ko: "기존 Kubeflow 파이프라인 자산이 있고, GPU 노드를 다른 워크로드와 공유하면서 GKE 클러스터에서의 운영을 계속하고 싶다는 조건에서는, GKE에서 Kubeflow를 계속 실행하는 것이 가장 적합합니다. 공식 시험 가이드에서도 커스텀 트레이닝의 실행 수단으로 Agent Platform 커스텀 트레이닝과 나란히 GKE의 Kubeflow가 꼽혀 있습니다. SQL로의 전면 이전이나 단일 VM으로의 회귀는 기존 자산과 확장성을 손상시킵니다."
  },
  refs: [],
  keywords: [
    ["Kubeflow で構築済み / 既存の GKE クラスタで継続", "기존 자산 유지 = <mark>GKE의 Kubeflow</mark>", "B"],
    ["GPU ノードを他のワークロードと共有", "자체 관리 클러스터에서 자원 공유(관리형 학습 서비스로는 불가)", "B"],
    ["BigQuery ML へ移行", "자산 폐기, 딥러닝을 SQL로 표현 불가", "A 제외"],
    ["Cloud Run", "요청 기반 서비스용, 장시간 GPU 분산 학습엔 부적합", "C 제외"],
    ["単一 VM を手動セットアップ", "오케스트레이션 폐기, 확장성·재현성 손실", "D 제외"]
  ],
  keywordNote: "일본어 표기: 構築済み = 이미 구축된, 既存の資産 = existing assets, GPU ノード = GPU node, 共有 = share, オーケストレーション = orchestration, リクエスト駆動 = request-driven, スケーラビリティ = scalability, 再現性 = reproducibility. 가이드 3.2 표기는 “GKE 上の Kubeflow”.",
  whyWrong: "",
  whyRight: "<p>조건 세 개가 모두 “지금 쓰는 것을 그대로”를 가리킵니다: <b>Kubeflow 파이프라인 보유</b>, <b>기존 GKE에서 계속 운영</b>, <b>GPU 노드를 다른 워크로드와 공유</b>.</p>\n<div class=\"tbl\"><table><thead><tr><th>학습 실행 환경(가이드 3.2)</th><th>맞는 상황</th></tr></thead><tbody>\n<tr><td>Agent Platform 커스텀 트레이닝</td><td>클러스터 관리 없이 학습 작업만 실행(작업마다 자원 할당·해제)</td></tr>\n<tr><td><mark>GKE의 Kubeflow</mark></td><td>기존 Kubeflow·GKE 자산, 클러스터 자원(GPU)을 여러 워크로드가 공유, Kubernetes 세밀 제어</td></tr>\n<tr><td>AutoML·표 형식 워크플로</td><td>로우코드, 코드 없이 학습</td></tr>\n</tbody></table></div>\n<p>관리형 서비스(Agent Platform)는 운영 부담이 적지만, <b>이미 있는 GKE 클러스터의 GPU를 다른 워크로드와 나눠 쓰는</b> 요구는 GKE에서 직접 돌려야 충족됩니다.</p>",
  others: {
    A: "Kubeflow 자산을 모두 버려야 하고, 딥러닝 커스텀 학습은 BigQuery ML SQL로 표현할 수 없는 경우가 많습니다.",
    C: "Cloud Run은 요청을 처리하는 서비스용입니다. GPU를 쓸 수는 있지만 장시간 GPU를 점유하는 분산 학습 실행 환경으로는 일반적이지 않습니다(Cloud Run 작업도 짧은 배치용).",
    D: "Kubeflow 오케스트레이션을 버리고 손으로 운영하게 되어 확장성과 재현성을 잃습니다."
  },
  rules: [
    ["기존 Kubeflow·GKE 자산 유지 + GPU를 다른 워크로드와 공유", "GKE의 Kubeflow"],
    ["클러스터 관리 없이 학습만, 새로 시작", "Agent Platform 커스텀 트레이닝"],
    ["Kubeflow 파이프라인을 관리형으로", "Agent Platform Pipelines(KFP SDK 그대로 실행)"],
    ["기존 자산을 버리는 전면 이전(SQL·단일 VM)", "오답"],
    ["장시간 GPU 분산 학습을 Cloud Run에서", "부적합"]
  ],
  oneLine: "기존 Kubeflow·GKE 자산을 유지하고 GPU를 다른 워크로드와 공유하려면 GKE의 Kubeflow. 관리 부담 최소가 우선이면 Agent Platform.",
  tip: "Kubeflow Pipelines(KFP) SDK로 만든 파이프라인은 Agent Platform Pipelines에서도 거의 그대로 실행됩니다. 그래서 “운영 부담을 줄이고 싶다”가 조건이면 GKE에서 Agent Platform Pipelines로 옮기는 것이 정답이 되고, 이 문제처럼 “기존 GKE 클러스터 운영 계속 + GPU 공유”가 조건이면 GKE에 남깁니다. 조건 한 줄로 답이 뒤집히므로 “관리 부담” vs “기존 클러스터·자원 공유” 중 어느 쪽이 나오는지 확인하세요."
},
{
  id: 23,
  title: "Cloud SQL 거래 데이터 + Cloud Storage CSV + 서드파티 API 환율을 결합해 학습 데이터셋 작성(수백 GB, 일일 갱신) → BigQuery에 집약하고 학습 시 내보내기·직접 읽기",
  added: "2026-12-01",
  tags: ["BigQuery", "학습 데이터 저장", "데이터 통합", "Cloud SQL", "Memorystore", "Firestore"],
  mine: "D",
  correct: "D",
  section: "3.2",
  freq: "high",
  freqNote: "시험 가이드 3.2 “Google Cloud（Cloud Storage、BigQuery など）上のトレーニング データの整理”, “さまざまなソースからの構造化データと非構造化データのトレーニング パイプラインへの取り込み”에 해당합니다. <b>“여러 소스의 대규모 정형 데이터 결합·전처리 → BigQuery, 비정형 파일 → Cloud Storage”</b>를 가져가면 됩니다.",
  question: {
    en: "ML エンジニアが、Cloud SQL に蓄積された取引データと、Cloud Storage 上の CSV ファイル、さらにサードパーティ API から取得する為替レートを結合してトレーニング データセットを作成します。データ量は数百 GB で、日次で更新されます。トレーニング データの保管先として最も適したものはどれですか。",
    ko: "ML 엔지니어가 Cloud SQL에 축적된 거래 데이터와 Cloud Storage의 CSV 파일, 그리고 서드파티 API에서 가져오는 환율을 결합해 학습 데이터셋을 만듭니다. 데이터 양은 수백 GB이고, 매일 갱신됩니다. 학습 데이터의 보관 위치로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "Cloud SQL に全データを集約し、トレーニング時に SELECT で読み出す", ko: "Cloud SQL에 모든 데이터를 집약하고, 학습 시 SELECT로 읽어 낸다" },
    B: { en: "Memorystore に全データをロードし、トレーニング時にキーで取得する", ko: "Memorystore에 모든 데이터를 로드하고, 학습 시 키로 가져온다" },
    C: { en: "Firestore にドキュメントとして格納し、コレクション単位で読み出す", ko: "Firestore에 문서로 저장하고, 컬렉션 단위로 읽어 낸다" },
    D: { en: "BigQuery にデータを集約し、トレーニング時にエクスポートまたは直接読み込む", ko: "BigQuery에 데이터를 집약하고, 학습 시 내보내거나 직접 읽어 들인다" }
  },
  explanation: {
    A: { en: "Cloud SQL はトランザクション処理向けのリレーショナル データベースで、数百 GB の分析用データセットの集約とスキャンには適していません。", ko: "Cloud SQL은 트랜잭션 처리용 관계형 데이터베이스로, 수백 GB의 분석용 데이터셋의 집약과 스캔에는 적합하지 않습니다." },
    B: { en: "Memorystore はインメモリ キャッシュで、数百 GB のトレーニング データを保持する用途にもコストにも見合いません。", ko: "Memorystore는 인메모리 캐시로, 수백 GB의 학습 데이터를 보유하는 용도에도 비용에도 맞지 않습니다." },
    C: { en: "Firestore はドキュメント指向のデータベースで、大規模な表形式データの一括スキャンや結合を伴う ML の前処理には向きません。", ko: "Firestore는 문서 지향 데이터베이스로, 대규모 표 형식 데이터의 일괄 스캔이나 결합을 수반하는 ML 전처리에는 맞지 않습니다." },
    D: { en: "正解です。BigQuery は大規模な構造化データの集約と SQL による結合・前処理に適し、Agent Platform のトレーニングからデータソースとして利用できます。", ko: "정답입니다. BigQuery는 대규모 구조화 데이터의 집약과 SQL을 통한 결합·전처리에 적합하며, Agent Platform 학습에서 데이터 소스로 이용할 수 있습니다." }
  },
  explanationAll: {
    en: "複数ソースの構造化データを結合して大規模なトレーニング データセットを作る場合、BigQuery への集約が定石です。SQL で結合と前処理を行え、Agent Platform のトレーニングやマネージド データセットのソースとして直接利用できます。Cloud SQL はトランザクション処理向け、Memorystore はキャッシュ、Firestore はドキュメント指向であり、いずれも大規模分析ワークロードの中核データストアには適しません。",
    ko: "여러 소스의 구조화 데이터를 결합해 대규모 학습 데이터셋을 만드는 경우, BigQuery로의 집약이 정석입니다. SQL로 결합과 전처리를 할 수 있고, Agent Platform 학습이나 관리형 데이터셋의 소스로 직접 이용할 수 있습니다. Cloud SQL은 트랜잭션 처리용, Memorystore는 캐시, Firestore는 문서 지향이며, 모두 대규모 분석 워크로드의 핵심 데이터 스토어로는 적합하지 않습니다."
  },
  refs: [],
  keywords: [
    ["複数ソース（Cloud SQL・CSV・API）を結合", "SQL 결합·전처리 = <mark>BigQuery</mark>로 집약", "D"],
    ["数百 GB / 日次更新", "분석용 대규모 스캔 → 데이터 웨어하우스", "A·B 제외"],
    ["Cloud SQL", "트랜잭션(OLTP)용, 대규모 스캔에 부적합", "A 제외"],
    ["Memorystore", "인메모리 캐시, 수백 GB 보관은 비용·용도 모두 부적합", "B 제외"],
    ["Firestore", "문서 지향, 표 데이터 일괄 스캔·결합에 부적합", "C 제외"]
  ],
  keywordNote: "일본어 표기: 集約 = 집약(consolidate), 取引データ = 거래 데이터, 為替レート = 환율, 結合 = join, トランザクション処理 = OLTP, インメモリ キャッシュ = in-memory cache, ドキュメント指向 = document-oriented, マネージド データセット = managed dataset, エクスポート = export.",
  whyWrong: "",
  whyRight: "<p>“여러 소스의 <b>정형</b> 데이터를 <b>결합</b>해 <b>수백 GB</b>를 매일 갱신”은 분석용 데이터 웨어하우스의 일입니다. <mark>BigQuery</mark>에 모아 두면:</p>\n<ul><li>Cloud SQL은 <b>연합 쿼리</b>(또는 Datastream 복제)로, Cloud Storage CSV는 로드·외부 테이블로, API 환율은 Cloud Run 함수 등으로 적재해 <b>SQL로 결합</b>합니다.</li>\n<li>Agent Platform 학습에서 BigQuery 테이블을 직접 읽거나(BigQuery Storage Read API), 관리형 데이터셋·AutoML 표 형식의 소스로 바로 지정할 수 있습니다.</li></ul>\n<div class=\"tbl\"><table><thead><tr><th>저장소</th><th>용도</th></tr></thead><tbody>\n<tr><td><mark>BigQuery</mark></td><td>대규모 정형 데이터의 분석·결합·학습 데이터</td></tr>\n<tr><td>Cloud Storage</td><td>이미지·동영상·TFRecord 같은 파일(비정형)</td></tr>\n<tr><td>Cloud SQL</td><td>애플리케이션 트랜잭션(OLTP)</td></tr>\n<tr><td>Memorystore</td><td>저지연 캐시</td></tr>\n<tr><td>Firestore</td><td>앱의 문서 데이터</td></tr>\n</tbody></table></div>",
  others: {
    A: "Cloud SQL은 트랜잭션 처리용 RDB라 수백 GB를 집약해 통째로 스캔하는 분석 작업에는 맞지 않고, 운영 DB에 부하도 줍니다.",
    B: "Memorystore는 인메모리 캐시라 수백 GB를 올리면 비용이 매우 크고, 키 단위 조회는 학습 데이터 일괄 읽기와 맞지 않습니다.",
    C: "Firestore는 문서 지향 DB로, 표 데이터의 결합·일괄 스캔이 필요한 ML 전처리에 적합하지 않습니다."
  },
  rules: [
    ["여러 소스의 대규모 정형 데이터를 결합해 학습 데이터로", "BigQuery에 집약(SQL 결합·전처리)"],
    ["이미지·동영상·TFRecord 같은 파일", "Cloud Storage"],
    ["Cloud SQL 데이터를 BigQuery에서", "연합 쿼리 또는 Datastream 복제"],
    ["학습 시 BigQuery 읽기", "직접 읽기(Storage Read API) 또는 내보내기"],
    ["Cloud SQL·Memorystore·Firestore", "대규모 분석·학습 데이터 저장소로는 부적합"]
  ],
  oneLine: "여러 소스의 대규모 정형 데이터를 결합한 학습 데이터는 BigQuery에 모은다. 파일(비정형)은 Cloud Storage.",
  tip: "일일 갱신 파이프라인은 BigQuery 예약 쿼리나 Dataform, 또는 Managed Service for Apache Airflow(옛 Cloud Composer)로 자동화하고, 학습 파이프라인(Agent Platform Pipelines)이 그 테이블을 읽게 합니다. 학습 데이터의 특정 시점 스냅샷이 필요하면 BigQuery 테이블 스냅샷이나 날짜 파티션으로 재현성을 확보할 수 있습니다(Q13 리니지와 함께)."
},
{
  id: 24,
  title: "소규모 팀의 수요 예측 프로덕션화(BigQuery 데이터, 매일 아침 1회 3,000개 매장, 실시간 불필요, 운영·비용 최소) 배포 전략 2개 → 배치 추론 예약 실행 + BigQuery ML ML.PREDICT 예약 쿼리",
  added: "2026-12-01",
  tags: ["배포 전략", "배치 추론", "BigQuery ML", "예약 쿼리", "온라인 엔드포인트", "엣지 배포"],
  mine: "BE",
  correct: "AB",
  section: "3.1",
  freq: "high",
  freqNote: "시험 가이드 3.1 “デプロイ戦略の選択”에 해당하고, 4.1 배치 vs 온라인 추론과도 이어지는 단골 문제입니다. <b>“정시 일괄 + 실시간 불필요 → 배치 추론(상시 엔드포인트 X), 데이터가 BigQuery면 BigQuery ML + 예약 쿼리, 엣지는 현장에서 오프라인·저지연이 필요할 때만”</b>을 가져가면 됩니다.",
  question: {
    en: "小規模なチームが、需要予測モデルを本番化しようとしています。売上実績は BigQuery に蓄積されています。予測は毎朝 1 回だけ実行すればよく、対象は全国 3,000 店舗分です。リアルタイム性は不要で、運用の手間とコストを最小化したいと考えています。デプロイ戦略として適切なものを 2 つ選んでください。",
    ko: "소규모 팀이 수요 예측 모델을 프로덕션화하려고 합니다. 매출 실적은 BigQuery에 축적되어 있습니다. 예측은 매일 아침 한 번만 실행하면 되고, 대상은 전국 3,000개 매장분입니다. 실시간성은 필요 없으며, 운영 수고와 비용을 최소화하고 싶습니다. 배포 전략으로 적절한 것을 2개 고르십시오."
  },
  options: {
    A: { en: "バッチ推論ジョブをスケジュール実行し、結果をテーブルに書き出す", ko: "배치 추론 작업을 예약 실행하고, 결과를 테이블에 써 낸다" },
    B: { en: "BigQuery ML でモデルを構築し、ML.PREDICT をスケジュール クエリで実行する", ko: "BigQuery ML로 모델을 구축하고, ML.PREDICT를 예약 쿼리로 실행한다" },
    C: { en: "常時稼働のオンライン推論エンドポイントに 3,000 店舗分を毎朝リクエストする", ko: "상시 가동 온라인 추론 엔드포인트에 3,000개 매장분을 매일 아침 요청한다" },
    D: { en: "GKE クラスタを構築してモデル サーバーを常時稼働させる", ko: "GKE 클러스터를 구축해 모델 서버를 상시 가동한다" },
    E: { en: "各店舗のエッジ デバイスにモデルをデプロイする", ko: "각 매장의 엣지 디바이스에 모델을 배포한다" }
  },
  explanation: {
    A: { en: "正解です。定時に一括で予測を行えばよい要件にはバッチ推論が適し、エンドポイントを常時稼働させるコストが不要になります。", ko: "정답입니다. 정해진 시간에 일괄로 예측하면 되는 요건에는 배치 추론이 적합하며, 엔드포인트를 상시 가동하는 비용이 필요 없어집니다." },
    B: { en: "正解です。データが BigQuery にあるなら、モデルも予測もその中で完結でき、スケジュール クエリだけで運用できるため手間とコストを最小化できます。", ko: "정답입니다. 데이터가 BigQuery에 있다면 모델도 예측도 그 안에서 끝낼 수 있고, 예약 쿼리만으로 운영할 수 있으므로 수고와 비용을 최소화할 수 있습니다." },
    C: { en: "1 日 1 回しか使わないエンドポイントを常時稼働させるとアイドル時のコストが無駄になり、運用の手間も増えます。", ko: "하루 한 번밖에 쓰지 않는 엔드포인트를 상시 가동하면 유휴 시간의 비용이 낭비되고, 운영 수고도 늘어납니다." },
    D: { en: "クラスタの構築と運用は小規模チームにとって過大な負担であり、1 日 1 回の予測に見合いません。", ko: "클러스터 구축과 운영은 소규모 팀에게 과도한 부담이며, 하루 한 번의 예측에 맞지 않습니다." },
    E: { en: "本部で一括して予測すれば済む要件に対し、3,000 拠点へのモデル配布と更新という運用負荷を新たに生みます。", ko: "본부에서 일괄로 예측하면 되는 요건에 대해, 3,000개 거점으로의 모델 배포와 갱신이라는 운영 부하를 새로 만듭니다." }
  },
  explanationAll: {
    en: "予測が定時のバッチで足り、リアルタイム性が不要な場合は、常時稼働のオンライン エンドポイントを避けてバッチ推論を選ぶのがコスト効率の面で適切です。データが BigQuery にある場合は BigQuery ML でモデルと予測を完結させ、スケジュール クエリで自動化する構成がさらに運用の手間を減らします。常時稼働のエンドポイントや GKE クラスタ、エッジ配布はいずれも要件に対して過剰です。",
    ko: "예측이 정시 배치로 충분하고 실시간성이 필요 없는 경우는, 상시 가동 온라인 엔드포인트를 피하고 배치 추론을 고르는 것이 비용 효율 면에서 적절합니다. 데이터가 BigQuery에 있는 경우는 BigQuery ML로 모델과 예측을 끝내고, 예약 쿼리로 자동화하는 구성이 운영 수고를 더 줄입니다. 상시 가동 엔드포인트나 GKE 클러스터, 엣지 배포는 모두 요건에 비해 과합니다."
  },
  refs: [],
  keywords: [
    ["毎朝 1 回だけ / リアルタイム性不要", "정시 일괄 = <mark>배치 추론</mark>(상시 엔드포인트 불필요)", "A·C"],
    ["売上実績は BigQuery", "BigQuery 안에서 끝냄 = <mark>BigQuery ML + 예약 쿼리</mark>", "B"],
    ["運用の手間とコストを最小化 / 小規模チーム", "상시 가동·클러스터 운영 제외", "C·D 제외"],
    ["全国 3,000 店舗", "본부에서 일괄 예측하면 됨(현장 실행 이유 없음)", "E 제외"],
    ["エッジ デバイス", "오프라인·현장 저지연이 필요할 때만, 배포·갱신 부담 큼", "E"]
  ],
  keywordNote: "일본어 표기: バッチ推論 = batch inference(Agent Platform 문서는 バッチ予測), オンライン推論エンドポイント = online inference endpoint, スケジュール クエリ = scheduled query, 常時稼働 = always-on, 本番化 = productionize, エッジ デバイス = edge device, アイドル時のコスト = idle cost.",
  whyWrong: "<p>B는 맞혔지만 E(엣지 배포)를 골랐습니다. “3,000개 매장”이라는 숫자에서 매장마다 모델을 두는 그림을 떠올린 것으로 보입니다.</p>\n<p>엣지 배포가 맞는 것은 <b>현장에서 오프라인으로, 또는 아주 짧은 지연으로</b> 예측해야 할 때입니다(Q6 공장 외관 검사처럼). 이 문제는 “매일 아침 1회”, “실시간 불필요”, “운영 최소”라서 <mark>본부에서 한 번에 예측해 테이블에 쓰면</mark> 끝납니다. 3,000곳에 모델을 배포·갱신하는 것은 운영 부담만 늘립니다.</p>\n<p>단서: “정시 1회 + 실시간 불필요”가 나오면 첫 후보는 <b>배치 추론</b>(A)입니다. 매장 수는 배치 작업 하나의 입력 행 수일 뿐입니다.</p>",
  whyRight: "<p>배포 전략은 “<b>언제·얼마나 빨리</b> 예측이 필요한가”로 정합니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>방식</th><th>맞는 상황</th><th>비용</th></tr></thead><tbody>\n<tr><td><mark>배치 추론</mark>(예약 실행)</td><td>정시 일괄, 실시간 불필요</td><td>실행 중에만 과금</td></tr>\n<tr><td><mark>BigQuery ML ML.PREDICT</mark>(예약 쿼리)</td><td>데이터·모델이 BigQuery 안</td><td>쿼리 비용만, 인프라 없음</td></tr>\n<tr><td>온라인 엔드포인트</td><td>요청마다 즉시 응답(밀리초~초)</td><td>상시 노드 비용</td></tr>\n<tr><td>엣지</td><td>현장 오프라인·초저지연</td><td>디바이스 배포·갱신 운영</td></tr>\n</tbody></table></div>\n<p>A: Agent Platform 배치 예측 작업을 Cloud Scheduler·Pipelines로 매일 아침 실행하고, 결과를 BigQuery 테이블에 씁니다. B: BigQuery ML 모델이면 <code>INSERT ... SELECT * FROM ML.PREDICT(...)</code>를 예약 쿼리로 돌리는 것만으로 끝납니다.</p>",
  others: {
    C: "하루 한 번 쓰는 엔드포인트를 상시 가동하면 나머지 시간의 노드 비용이 낭비됩니다.",
    D: "GKE 클러스터 구축·운영은 소규모 팀에 과도하고, 하루 1회 예측에 맞지 않습니다."
  },
  rules: [
    ["정시 일괄 예측 + 실시간 불필요", "배치 추론(예약 실행, 결과는 테이블)"],
    ["데이터가 BigQuery + 운영 최소", "BigQuery ML + ML.PREDICT 예약 쿼리"],
    ["요청마다 즉시 응답 필요", "온라인 엔드포인트(오토스케일링)"],
    ["현장 오프라인·초저지연", "엣지 배포(Q6 AutoML Edge)"],
    ["하루 1회용 상시 엔드포인트·GKE", "과잉(비용·운영)"]
  ],
  oneLine: "정시 1회·실시간 불필요면 배치 추론, 데이터가 BigQuery면 BigQuery ML + 예약 쿼리. 엣지는 현장 오프라인·초저지연이 필요할 때만.",
  tip: "Agent Platform 배치 예측은 엔드포인트에 배포하지 않은 모델(Model Registry)로 바로 실행할 수 있고, 입력·출력으로 BigQuery 테이블이나 Cloud Storage를 지정합니다. 결과를 앱이 낮은 지연으로 읽어야 하면 배치 결과를 Bigtable·Memorystore 같은 저장소에 미리 넣어 두는 “사전 계산(precompute)” 패턴도 자주 나옵니다(4.1)."
},
{
  id: 25,
  title: "Ray 라이브러리를 쓰는 Python 강화 학습 실험을 여러 노드에 분산, 관리형 환경에서 클러스터 관리 부담 감소 → Ray on Agent Platform 클러스터",
  added: "2026-12-01",
  tags: ["Ray", "Ray on Agent Platform", "분산 처리", "강화 학습", "기존 코드 재사용", "관리형 클러스터"],
  mine: "B",
  correct: "B",
  section: ["3.2", "5.1"],
  freq: "high",
  freqNote: "Ray on Agent Platform은 시험 가이드 5.1 “パイプラインの構築とオーケストレーション（Agent Platform Pipelines、Managed Service for Apache Airflow、Ray on Gemini Enterprise Agent Platform など）”에 이름이 직접 나오고, 문제집은 3.2 학습 실행 환경으로 출제했습니다. <b>“기존 코드가 Ray → Ray on Agent Platform(관리형 Ray 클러스터), Beam·Spark로 다시 쓰지 않음”</b>을 가져가면 됩니다.",
  question: {
    en: "研究チームが、Python で書かれた強化学習の実験を多数のノードに分散して実行したいと考えています。既存のコードは Ray のライブラリを利用しており、Google Cloud のマネージド環境で実行しつつクラスタ管理の負担を減らしたいです。最も適した選択肢はどれですか。",
    ko: "연구 팀이 Python으로 작성된 강화 학습 실험을 다수의 노드에 분산해 실행하고 싶어 합니다. 기존 코드는 Ray 라이브러리를 이용하고 있으며, Google Cloud의 관리형 환경에서 실행하면서 클러스터 관리 부담을 줄이고 싶습니다. 가장 적합한 선택지는 무엇입니까?"
  },
  options: {
    A: { en: "Dataflow で Apache Beam に書き換えて実行する", ko: "Dataflow에서 Apache Beam으로 다시 작성해 실행한다" },
    B: { en: "Ray on Agent Platform でクラスタを作成して実行する", ko: "Ray on Agent Platform으로 클러스터를 만들어 실행한다" },
    C: { en: "Managed Service for Apache Spark で PySpark に書き換える", ko: "Managed Service for Apache Spark에서 PySpark로 다시 작성한다" },
    D: { en: "Cloud Run functions を多数並列に起動して実行する", ko: "Cloud Run functions를 다수 병렬로 시작해 실행한다" }
  },
  explanation: {
    A: { en: "Beam はデータ処理パイプライン向けのモデルで、Ray ベースの強化学習コードをそのまま実行する基盤ではありません。書き換えコストも大きくなります。", ko: "Beam은 데이터 처리 파이프라인용 모델로, Ray 기반 강화 학습 코드를 그대로 실행하는 기반이 아닙니다. 다시 작성하는 비용도 커집니다." },
    B: { en: "正解です。Ray のワークロードをマネージドなクラスタ上で実行できるため、既存の Ray コードを活かしつつインフラ管理の負担を減らせます。", ko: "정답입니다. Ray 워크로드를 관리형 클러스터에서 실행할 수 있으므로, 기존 Ray 코드를 살리면서 인프라 관리 부담을 줄일 수 있습니다." },
    C: { en: "Spark はデータ処理と分散 SQL に強みがある基盤で、Ray 前提の強化学習コードを移植するには大幅な書き換えが必要です。", ko: "Spark는 데이터 처리와 분산 SQL에 강점이 있는 기반으로, Ray 전제의 강화 학습 코드를 이식하려면 대폭적인 재작성이 필요합니다." },
    D: { en: "関数実行基盤は実行時間やステートフルな分散協調の面で制約が大きく、強化学習の分散トレーニングには適しません。", ko: "함수 실행 기반은 실행 시간이나 상태 유지 분산 협조 면에서 제약이 커서, 강화 학습의 분산 학습에는 적합하지 않습니다." }
  },
  explanationAll: {
    en: "既存コードが Ray に依存している場合、Ray on Agent Platform（旧 Ray on Vertex AI）を使えばマネージドな Ray クラスタ上でそのまま実行でき、クラスタの構築や管理の負担を大きく減らせます。Beam や Spark への書き換えは移植コストが高く、関数実行基盤は分散トレーニングのワークロードに適しません。",
    ko: "기존 코드가 Ray에 의존하고 있는 경우, Ray on Agent Platform(옛 Ray on Vertex AI)을 쓰면 관리형 Ray 클러스터에서 그대로 실행할 수 있어, 클러스터 구축이나 관리 부담을 크게 줄일 수 있습니다. Beam이나 Spark로의 재작성은 이식 비용이 높고, 함수 실행 기반은 분산 학습 워크로드에 적합하지 않습니다."
  },
  refs: [],
  concepts: "<p><b>Ray</b>는 <mark>Python 코드를 여러 대의 머신으로 손쉽게 분산 실행</mark>하게 해 주는 오픈소스 프레임워크입니다. 원래 UC 버클리 연구실에서 강화 학습을 위해 만들어졌고, 지금은 OpenAI 등 대규모 AI 학습·서빙에도 쓰입니다.</p>\n<h4>핵심 아이디어: 함수에 데코레이터 하나</h4>\n<pre><code>import ray\nray.init()   # 클러스터에 연결(Ray on Agent Platform이면 그 클러스터 주소)\n\n@ray.remote               # 이 함수를 원격(다른 노드)에서 실행 가능하게\ndef run_episode(seed):\n    ...  # 시뮬레이션 1회\n    return reward\n\n# 1,000개를 클러스터 전체에 동시에 뿌림 → 결과를 모음\nfutures = [run_episode.remote(s) for s in range(1000)]\nrewards = ray.get(futures)</code></pre>\n<p>평소 쓰던 Python 함수·클래스에 <code>@ray.remote</code>만 붙이면 Ray가 알아서 노드에 나눠 실행합니다. Spark·Beam처럼 “데이터 처리 모델”에 맞춰 코드를 다시 쓸 필요가 없다는 점이 가장 큰 차이입니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>용어</th><th>뜻</th></tr></thead><tbody>\n<tr><td>태스크(task)</td><td><code>@ray.remote</code> 함수 호출 1회. 상태 없음</td></tr>\n<tr><td>액터(actor)</td><td><code>@ray.remote</code> 클래스의 인스턴스. <b>상태를 가진</b> 원격 작업자(강화 학습의 환경·시뮬레이터에 적합)</td></tr>\n<tr><td>헤드 노드 / 워커 노드</td><td>클러스터를 지휘하는 노드 / 실제 계산하는 노드(GPU 포함 가능)</td></tr>\n<tr><td>Ray 라이브러리</td><td><b>RLlib</b>(강화 학습), <b>Ray Train</b>(분산 학습, PyTorch·TF), <b>Ray Tune</b>(하이퍼파라미터 튜닝), <b>Ray Data</b>(데이터 로딩·전처리), <b>Ray Serve</b>(모델 서빙)</td></tr>\n</tbody></table></div>\n<h4>Ray를 Google Cloud에서 돌리는 방법</h4>\n<div class=\"tbl\"><table><thead><tr><th>방법</th><th>관리 부담</th><th>맞는 상황</th></tr></thead><tbody>\n<tr><td><mark>Ray on Agent Platform</mark>(옛 Ray on Vertex AI)</td><td>낮음(클러스터 생성·확장을 Google이 관리)</td><td>Ray 코드를 그대로, 관리형으로. 이 문제의 정답</td></tr>\n<tr><td>GKE + KubeRay</td><td>중간(Kubernetes 운영 필요)</td><td>기존 GKE에서 다른 워크로드와 자원 공유(Q22와 같은 논리)</td></tr>\n<tr><td>Compute Engine에 직접 설치</td><td>높음</td><td>시험에서는 거의 오답</td></tr>\n</tbody></table></div>\n<p><b>다른 분산 처리 도구와의 구분</b>: Beam(Dataflow) = 데이터 파이프라인(배치·스트리밍 변환, Q8), Spark = 대규모 데이터 처리·SQL, <mark>Ray = 범용 Python 분산 계산</mark>(강화 학습, 시뮬레이션, 분산 학습·튜닝, 서빙). “기존 코드가 Ray”라는 말이 나오면 다른 도구로 다시 쓰는 선택지는 모두 오답입니다.</p>",
  keywords: [
    ["既存のコードは Ray のライブラリを利用", "기존 자산 유지 = <mark>Ray 그대로 실행</mark>", "A·C 제외"],
    ["マネージド環境 / クラスタ管理の負担を減らす", "관리형 Ray 클러스터 = <mark>Ray on Agent Platform</mark>", "B가 정답"],
    ["強化学習を多数のノードに分散", "상태를 가진 분산 작업자(액터) 필요 → Ray의 강점", "D 제외"],
    ["Apache Beam / PySpark に書き換え", "데이터 처리 모델. 재작성 비용 큼", "A·C"],
    ["Cloud Run functions を多数並列", "실행 시간·상태 유지 분산 협조 제약", "D"]
  ],
  keywordNote: "일본어 표기: 強化学習 = reinforcement learning, 分散して実行 = 분산 실행, ノード = node, クラスタ管理 = cluster management, 書き換え = rewrite, 移植 = porting, ステートフル = stateful, 分散協調 = 분산 협조. 서비스 이름은 문제집 “Ray on Agent Platform（旧 Ray on Vertex AI）”, 시험 가이드 5.1 “Ray on Gemini Enterprise Agent Platform”.",
  whyWrong: "",
  whyRight: "<p>조건은 두 개입니다: <b>기존 코드가 Ray</b> + <b>관리형으로 클러스터 관리 부담을 줄이고 싶다</b>.</p>\n<p><mark>Ray on Agent Platform</mark>은 Ray 클러스터(헤드·워커 노드, GPU 포함)를 Agent Platform이 만들고 관리해 주는 서비스입니다. 노트북(Colab Enterprise·Workbench)이나 로컬에서 <code>ray.init(\"vertex_ray://...\")</code>로 접속해 <b>기존 Ray 코드를 그대로</b> 실행합니다. BigQuery 읽기·쓰기, Agent Platform 학습·엔드포인트 배포와도 연동됩니다.</p>\n<p>다른 선택지는 모두 “다른 도구로 다시 작성”하거나 “분산 학습에 맞지 않는 실행 기반”입니다.</p>",
  others: {
    A: "Beam(Dataflow)은 데이터 변환 파이프라인용 모델입니다. Ray 강화 학습 코드를 그대로 돌릴 수 없고 재작성 비용이 큽니다.",
    C: "Spark는 데이터 처리·분산 SQL에 강하지만 Ray 전제 코드를 옮기려면 대폭 다시 써야 합니다.",
    D: "Cloud Run functions는 짧은 요청 처리용이라 실행 시간 제한이 있고, 상태를 유지하며 서로 협조하는 분산 강화 학습에는 맞지 않습니다."
  },
  rules: [
    ["기존 코드가 Ray + 관리형·관리 부담 최소", "Ray on Agent Platform"],
    ["Ray를 기존 GKE에서 다른 워크로드와 공유", "GKE + KubeRay"],
    ["데이터 변환 파이프라인(배치·스트리밍)", "Dataflow(Beam)"],
    ["기존 Spark 코드·대규모 SQL 처리", "Managed Service for Apache Spark"],
    ["기존 코드를 다른 프레임워크로 재작성", "거의 항상 오답(이식 비용)"]
  ],
  oneLine: "기존 코드가 Ray면 Ray on Agent Platform으로 관리형 클러스터에서 그대로 실행한다. Beam·Spark로 다시 쓰지 않는다.",
  tip: "Ray on Agent Platform 클러스터는 사용하지 않을 때 삭제해야 비용이 멈춥니다(상시 과금). Ray Train으로 분산 학습한 모델은 Model Registry에 등록해 엔드포인트로 서빙할 수 있고, Ray Data로 BigQuery 데이터를 직접 읽을 수 있습니다. 시험 가이드 5.1에는 파이프라인 오케스트레이션 도구로 이름이 나오므로, “Pipelines vs Airflow vs Ray” 구분도 함께 정리해 두세요: Pipelines = ML 워크플로(KFP·TFX), Airflow = 일반 데이터·작업 스케줄링, Ray = Python 분산 계산."
},
{
  id: 26,
  title: "XGBoost 모델에 자체 후처리(비즈니스 규칙 점수 보정)를 넣어 서빙, 사전 빌드 컨테이너로는 불가 → 커스텀 컨테이너 요건: 지정 포트에서 HTTP 서버, 헬스 체크·추론 경로에 응답",
  added: "2026-12-02",
  tags: ["커스텀 컨테이너", "Agent Platform Inference", "사전 빌드 컨테이너", "후처리", "XGBoost", "헬스 체크"],
  mine: "C",
  correct: "C",
  guess: true,
  section: "4.1",
  freq: "high",
  freqNote: "시험 가이드 4.1 “ビルド済みコンテナとカスタム コンテナを使用した、さまざまなフレームワーク（PyTorch、XGBoost など）のモデルのパッケージ化とサービング”와 “推論の前処理と後処理”에 그대로 해당합니다. <b>“사전 빌드로 안 되는 전후처리 → 커스텀 컨테이너, 요건은 지정 포트의 HTTP 서버 + 헬스·예측 경로”</b>를 가져가면 됩니다.",
  question: {
    en: "ML エンジニアが、XGBoost で作成したモデルに独自の後処理ロジック（ビジネス ルールによるスコア補正）を組み込んでサービングする必要があります。事前ビルド コンテナでは対応できません。カスタム コンテナで Agent Platform Inference（旧 Vertex AI Prediction）にデプロイする際、コンテナが満たすべき要件として正しいものはどれですか。",
    ko: "ML 엔지니어가 XGBoost로 만든 모델에 독자적인 후처리 로직(비즈니스 규칙에 따른 점수 보정)을 넣어 서빙해야 합니다. 사전 빌드 컨테이너로는 대응할 수 없습니다. 커스텀 컨테이너로 Agent Platform Inference(옛 Vertex AI Prediction)에 배포할 때, 컨테이너가 충족해야 할 요건으로 올바른 것은 무엇입니까?"
  },
  options: {
    A: { en: "コンテナは gRPC のみで通信する必要があり、HTTP のエンドポイントを公開してはならない", ko: "컨테이너는 gRPC로만 통신해야 하며, HTTP 엔드포인트를 공개해서는 안 된다" },
    B: { en: "モデル ファイルをコンテナ イメージに埋め込むことは禁止され、必ず Cloud Storage に置く", ko: "모델 파일을 컨테이너 이미지에 넣는 것은 금지되며, 반드시 Cloud Storage에 둔다" },
    C: { en: "指定されたポートで HTTP サーバーを起動し、ヘルスチェック用と推論用のパスに応答する", ko: "지정된 포트에서 HTTP 서버를 시작하고, 헬스 체크용과 추론용 경로에 응답한다" },
    D: { en: "コンテナは必ず GPU を要求するように構成し、アクセラレータ付きのマシンで実行する", ko: "컨테이너는 반드시 GPU를 요구하도록 구성하고, 가속기가 달린 머신에서 실행한다" }
  },
  explanation: {
    A: { en: "カスタム コンテナの基本要件は HTTP サーバーの提供です。gRPC のみという制約はありません。", ko: "커스텀 컨테이너의 기본 요건은 HTTP 서버 제공입니다. gRPC만이라는 제약은 없습니다." },
    B: { en: "モデル成果物を Cloud Storage から読み込む構成も、イメージに含める構成も選べます。禁止されてはいません。", ko: "모델 산출물을 Cloud Storage에서 읽어 들이는 구성도, 이미지에 포함하는 구성도 고를 수 있습니다. 금지되어 있지 않습니다." },
    C: { en: "正解です。カスタム コンテナは指定ポートで HTTP サーバーを稼働させ、ヘルスチェックのリクエストと推論リクエストの両方に応答する必要があります。", ko: "정답입니다. 커스텀 컨테이너는 지정 포트에서 HTTP 서버를 가동하고, 헬스 체크 요청과 추론 요청 양쪽에 응답해야 합니다." },
    D: { en: "アクセラレータの使用は任意です。XGBoost のような勾配ブースティング モデルは CPU でのサービングが一般的です。", ko: "가속기 사용은 임의입니다. XGBoost 같은 그래디언트 부스팅 모델은 CPU로 서빙하는 것이 일반적입니다." }
  },
  explanationAll: {
    en: "Agent Platform Inference のカスタム コンテナは、コンテナ内で HTTP サーバーを起動し、指定されたポートでヘルスチェック用のパスと推論用のパスに応答することが基本要件です。これを満たせば、任意のフレームワークや独自の前後処理ロジックを組み込んでサービングできます。gRPC 限定、モデル埋め込み禁止、GPU 必須といった制約は存在しません。",
    ko: "Agent Platform Inference의 커스텀 컨테이너는, 컨테이너 안에서 HTTP 서버를 시작하고 지정된 포트에서 헬스 체크용 경로와 추론용 경로에 응답하는 것이 기본 요건입니다. 이를 충족하면 임의의 프레임워크나 독자적인 전후처리 로직을 넣어 서빙할 수 있습니다. gRPC 한정, 모델 포함 금지, GPU 필수 같은 제약은 존재하지 않습니다."
  },
  refs: [],
  keywords: [
    ["独自の後処理ロジック / 事前ビルド コンテナでは対応不可", "사전 빌드로 못 하는 전후처리 → <mark>커스텀 컨테이너</mark>", "—"],
    ["指定されたポートで HTTP サーバー", "<code>AIP_HTTP_PORT</code>(기본 8080)에서 HTTP 수신", "C"],
    ["ヘルスチェック用と推論用のパス", "<code>AIP_HEALTH_ROUTE</code>, <code>AIP_PREDICT_ROUTE</code>에 응답", "C가 정답"],
    ["gRPC のみ / モデル埋め込み禁止", "그런 제약 없음(HTTP가 기본, 모델은 GCS·이미지 둘 다 가능)", "A·B 제외"],
    ["必ず GPU", "가속기는 선택. XGBoost는 보통 CPU 서빙", "D 제외"]
  ],
  keywordNote: "일본어 표기: カスタム コンテナ = custom container, 事前ビルド コンテナ = prebuilt container(가이드 4.1은 ビルド済みコンテナ), 後処理 = postprocessing, ヘルスチェック = health check, 推論 = inference/prediction, ポート = port, 成果物 = artifact. 서비스 이름은 문제집 “Agent Platform Inference（旧 Vertex AI Prediction）”.",
  whyWrong: "",
  whyRight: "<p>커스텀 컨테이너의 계약은 단순합니다: <mark>지정된 포트에서 HTTP 서버를 띄우고, 헬스 체크 경로와 예측 경로에 응답</mark>. 나머지(프레임워크, 전후처리, 모델 위치)는 자유입니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>환경 변수(서비스가 주입)</th><th>뜻</th></tr></thead><tbody>\n<tr><td><code>AIP_HTTP_PORT</code></td><td>HTTP를 들을 포트(기본 8080)</td></tr>\n<tr><td><code>AIP_HEALTH_ROUTE</code></td><td>헬스 체크 경로. 준비되면 200을 반환해야 트래픽을 받음</td></tr>\n<tr><td><code>AIP_PREDICT_ROUTE</code></td><td>예측 요청 경로(<code>{\"instances\": [...]}</code> 받아 <code>{\"predictions\": [...]}</code> 반환)</td></tr>\n<tr><td><code>AIP_STORAGE_URI</code></td><td>모델 산출물을 Cloud Storage에 둔 경우 그 위치(이미지에 넣어도 됨)</td></tr>\n</tbody></table></div>\n<p>FastAPI·Flask 등으로 예측 경로 안에서 <code>model.predict()</code> 다음에 <b>비즈니스 규칙 점수 보정</b>을 하면 이 문제의 요구가 충족됩니다. Artifact Registry에 이미지를 올리고 Model Registry에 등록한 뒤 엔드포인트에 배포합니다.</p>",
  others: {
    A: "기본 요건은 HTTP 서버입니다. gRPC만 쓰라는 제약은 없고, HTTP를 막으면 헬스 체크·예측 요청을 받을 수 없습니다.",
    B: "모델 파일은 Cloud Storage(<code>AIP_STORAGE_URI</code>)에서 읽어도, 이미지에 넣어도 됩니다. 금지가 아닙니다.",
    D: "GPU는 선택입니다. XGBoost 같은 트리 모델은 CPU 서빙이 일반적이고, GPU 필수는 비용만 늘립니다."
  },
  rules: [
    ["지원 프레임워크(TF·PyTorch·sklearn·XGBoost) + 전후처리 없음", "사전 빌드 컨테이너"],
    ["자체 전후처리·미지원 프레임워크·추가 라이브러리", "커스텀 컨테이너"],
    ["커스텀 컨테이너 필수 요건", "지정 포트(AIP_HTTP_PORT)의 HTTP 서버 + 헬스·예측 경로 응답"],
    ["Python 전후처리만 추가하고 싶음", "Custom Prediction Routine(CPR)으로 커스텀 컨테이너 쉽게 빌드"],
    ["트리 모델 서빙 하드웨어", "보통 CPU(GPU 불필요)"]
  ],
  oneLine: "사전 빌드로 안 되는 전후처리는 커스텀 컨테이너. 요건은 지정 포트의 HTTP 서버가 헬스 체크·예측 경로에 응답하는 것뿐이다.",
  tip: "Python으로 전처리·후처리만 끼우고 싶다면 <b>Custom Prediction Routine(CPR)</b>을 쓰면 Predictor 클래스(<code>preprocess</code>·<code>predict</code>·<code>postprocess</code>)만 작성해 서버 코드 없이 커스텀 컨테이너를 만들 수 있습니다. 컨테이너가 헬스 체크에 200을 못 돌려주면 배포가 실패하므로, 모델 로딩이 끝난 뒤에 준비 완료를 반환하도록 구현합니다. 같은 컨테이너를 로컬에서 <code>LocalModel</code>로 먼저 테스트하면 배포 실패를 줄일 수 있습니다."
},
{
  id: 27,
  title: "운영 중인 추천 모델을 새 버전으로 교체, 프로덕션 트래픽으로 비즈니스 지표 개선을 검증하고 문제 시 즉시 되돌리기 → 같은 엔드포인트에 신구 모델 배포 + 트래픽 분할",
  added: "2026-12-02",
  tags: ["트래픽 분할", "카나리 배포", "A/B 테스트", "엔드포인트", "롤백", "롤아웃 전략"],
  mine: "A",
  correct: "A",
  section: "4.1",
  freq: "high",
  freqNote: "시험 가이드 4.1 “モデル バージョンを比較するためのモデル ロールアウト戦略（A/B テストやカナリア デプロイなど）の実装”에 그대로 해당합니다. <b>“프로덕션 트래픽으로 검증 + 즉시 롤백 → 한 엔드포인트에 두 모델 + 트래픽 분할 비율 조정”</b>을 가져가면 됩니다.",
  question: {
    en: "運用中のレコメンド モデルを新バージョンに置き換えます。新バージョンのビジネス指標が本当に改善するかを本番トラフィックで検証したうえで、問題があれば即座に戻せるようにしたいです。最も適した方法はどれですか。",
    ko: "운영 중인 추천 모델을 새 버전으로 교체합니다. 새 버전의 비즈니스 지표가 정말로 개선되는지를 프로덕션 트래픽으로 검증한 뒤, 문제가 있으면 즉시 되돌릴 수 있게 하고 싶습니다. 가장 적합한 방법은 무엇입니까?"
  },
  options: {
    A: { en: "同一エンドポイントに新旧のモデルをデプロイし、トラフィック分割で段階的に切り替える", ko: "동일 엔드포인트에 신구 모델을 배포하고, 트래픽 분할로 단계적으로 전환한다" },
    B: { en: "既存モデルをエンドポイントからアンデプロイしてから、新モデルをデプロイする", ko: "기존 모델을 엔드포인트에서 배포 해제한 뒤, 새 모델을 배포한다" },
    C: { en: "新モデル専用のエンドポイントを作成し、クライアント アプリを全面的に新エンドポイントへ向ける", ko: "새 모델 전용 엔드포인트를 만들고, 클라이언트 앱을 전면적으로 새 엔드포인트로 향하게 한다" },
    D: { en: "バッチ推論で新旧モデルの予測結果をオフラインで比較してから入れ替える", ko: "배치 추론으로 신구 모델의 예측 결과를 오프라인으로 비교한 뒤 교체한다" }
  },
  explanation: {
    A: { en: "正解です。1 つのエンドポイントに複数モデルをデプロイしてトラフィックの割合を指定すれば、少量から段階的に移行でき、問題があれば配分を戻すだけで切り戻せます。", ko: "정답입니다. 하나의 엔드포인트에 여러 모델을 배포하고 트래픽 비율을 지정하면, 소량부터 단계적으로 이행할 수 있고, 문제가 있으면 배분을 되돌리기만 하면 롤백할 수 있습니다." },
    B: { en: "全トラフィックが一度に新バージョンへ切り替わるため検証の余地がなく、切り戻しにも再デプロイの時間がかかります。", ko: "모든 트래픽이 한 번에 새 버전으로 바뀌므로 검증할 여지가 없고, 롤백에도 재배포 시간이 걸립니다." },
    C: { en: "段階的な比較ができず、切り戻しにはクライアント側の変更と再デプロイが必要になります。", ko: "단계적인 비교를 할 수 없고, 롤백에는 클라이언트 쪽 변경과 재배포가 필요해집니다." },
    D: { en: "オフラインでの比較は有用ですが、実際の本番トラフィックにおけるビジネス指標の検証にはなりません。", ko: "오프라인 비교는 유용하지만, 실제 프로덕션 트래픽에서의 비즈니스 지표 검증은 되지 않습니다." }
  },
  explanationAll: {
    en: "1 つのエンドポイントに複数のモデルをデプロイし、トラフィック分割の割合を指定する構成が、カナリア デプロイや A/B テストの標準的な実現方法です。新バージョンに少量のトラフィックを流して指標を観測し、問題がなければ配分を増やし、問題があれば配分を戻すだけで即座に切り戻せます。エンドポイントの入れ替えや全面切り替えは段階的検証と迅速な切り戻しの両方を欠きます。",
    ko: "하나의 엔드포인트에 여러 모델을 배포하고 트래픽 분할 비율을 지정하는 구성이, 카나리 배포나 A/B 테스트의 표준적인 실현 방법입니다. 새 버전에 소량의 트래픽을 흘려 지표를 관측하고, 문제가 없으면 배분을 늘리고, 문제가 있으면 배분을 되돌리기만 하면 즉시 롤백할 수 있습니다. 엔드포인트 교체나 전면 전환은 단계적 검증과 신속한 롤백 양쪽이 부족합니다."
  },
  refs: [],
  keywords: [
    ["本番トラフィックでビジネス指標を検証", "실제 사용자 트래픽 일부로 비교 = <mark>카나리·A/B</mark>", "D 제외"],
    ["即座に戻せる", "배분 비율만 되돌림(재배포 불필요)", "B·C 제외"],
    ["同一エンドポイントに新旧モデル + トラフィック分割", "엔드포인트의 <mark>traffic split</mark>(예: 90/10)", "A가 정답"],
    ["アンデプロイしてからデプロイ", "한 번에 전면 전환, 롤백에 재배포 시간", "B"],
    ["オフラインで比較", "유용하지만 프로덕션 비즈니스 지표 검증은 아님", "D"]
  ],
  keywordNote: "일본어 표기: トラフィック分割 = traffic split, カナリア デプロイ = canary deployment(가이드 4.1 표기), A/B テスト = A/B test, 切り戻し = rollback, アンデプロイ = undeploy, 段階的に = gradually, 本番トラフィック = production traffic, レコメンド = recommendation.",
  whyWrong: "",
  whyRight: "<p>Agent Platform 엔드포인트는 <mark>하나의 엔드포인트에 여러 모델(버전)을 배포</mark>하고 각 모델에 트래픽 비율을 줄 수 있습니다.</p>\n<pre><code>endpoint.deploy(model=new_model, traffic_split={\"0\": 10, \"&lt;기존 deployed_model_id&gt;\": 90})\n# 지표가 좋으면 → 50/50 → 100/0, 나쁘면 → 0/100(즉시 롤백)</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>전략</th><th>목적</th><th>트래픽 분할 사용법</th></tr></thead><tbody>\n<tr><td><mark>카나리 배포</mark></td><td>안전한 점진 교체</td><td>새 버전에 소량(5~10%) → 이상 없으면 단계적으로 확대</td></tr>\n<tr><td><mark>A/B 테스트</mark></td><td>두 버전의 비즈니스 지표 비교</td><td>일정 비율(예: 50/50)로 나눠 통계적으로 비교</td></tr>\n<tr><td>섀도 배포</td><td>사용자 영향 없이 검증</td><td>새 모델에 복제 요청만 보내고 응답은 기존 모델 사용</td></tr>\n</tbody></table></div>\n<p>클라이언트는 같은 엔드포인트 URL을 계속 쓰므로 앱 변경이 없고, 롤백은 비율만 바꾸면 됩니다.</p>",
  others: {
    B: "기존 모델을 내리고 새 모델을 올리면 모든 트래픽이 한 번에 바뀌어 검증할 여지가 없고, 되돌리려면 다시 배포해야 합니다(그동안 다운타임 위험).",
    C: "새 엔드포인트로 클라이언트를 통째로 돌리면 단계적 비교가 안 되고, 롤백에 클라이언트 변경·재배포가 필요합니다.",
    D: "오프라인 비교는 배포 전 사전 검증으로 유용하지만, “프로덕션 트래픽에서 비즈니스 지표(클릭·구매)”는 실제 사용자에게 보여 줘야 측정됩니다."
  },
  rules: [
    ["프로덕션 트래픽으로 새 버전 검증 + 즉시 롤백", "같은 엔드포인트에 두 모델 + 트래픽 분할"],
    ["안전한 점진 교체", "카나리(소량 → 단계적 확대)"],
    ["두 버전의 비즈니스 지표 비교", "A/B 테스트(정해진 비율로 분할)"],
    ["사용자 영향 없이 새 모델 응답만 관찰", "섀도 배포"],
    ["배포 해제 후 배포 / 클라이언트 전면 전환", "검증·롤백 불가(오답)"]
  ],
  oneLine: "프로덕션에서 검증하고 즉시 되돌리려면 같은 엔드포인트에 신구 모델을 배포하고 트래픽 분할 비율로 조정한다.",
  tip: "Model Registry의 버전 <b>별칭(alias, 예: champion·challenger)</b>과 함께 쓰면 어느 버전이 운영 중인지 관리하기 쉽습니다. 롤백을 빠르게 하려면 기존 모델을 0%로 두고 한동안 배포 상태로 남겨 두세요(배포 해제하면 다시 배포하는 데 수 분~수십 분 걸림). PCD의 Cloud Run 트래픽 분할(리비전)과 같은 개념입니다."
},
{
  id: 28,
  title: "추천 API가 사용자별 최근 행동 특징량으로 100ms 이내 응답 + 학습과 같은 정의 → Agent Platform Feature Store 온라인 서빙",
  added: "2026-12-02",
  tags: ["Feature Store", "온라인 서빙", "학습-서빙 스큐", "저지연 추론", "BigQuery"],
  mine: "A",
  correct: "A",
  section: "4.2",
  freq: "high",
  freqNote: "시험 가이드 4.2 “Agent Platform Feature Store を使用した特徴の管理とサービング”에 이름이 직접 나옵니다. Q9(팀 간 공유)와 같은 정답을 <b>“저지연 응답 예산 + 학습과 같은 정의”</b> 각도에서 묻는 대표 패턴입니다.",
  question: {
    en: "e コマース サイトの推薦 API が、ユーザーごとの直近の行動特徴量を使って推論します。エンドツーエンドで 100 ミリ秒以内に応答する必要があり、特徴量はトレーニング時と同じ定義で取得しなければなりません。特徴量の取得方法として最も適したものはどれですか。",
    ko: "e커머스 사이트의 추천 API가 사용자별 최근 행동 특징량을 사용해 추론합니다. 엔드투엔드로 100밀리초 이내에 응답해야 하며, 특징량은 학습 시와 같은 정의로 가져와야 합니다. 특징량을 가져오는 방법으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "Agent Platform Feature Store のオンライン サービングから特徴量を取得する", ko: "Agent Platform Feature Store의 온라인 서빙에서 특징량을 가져온다" },
    B: { en: "推論リクエストのたびに BigQuery へクエリを発行し、直近 24 時間の行動から特徴量をその場で計算する", ko: "추론 요청 때마다 BigQuery에 쿼리를 보내, 최근 24시간의 행동에서 특징량을 그 자리에서 계산한다" },
    C: { en: "クライアント アプリが特徴量を独自に計算し、推論リクエストに含めて送信する", ko: "클라이언트 앱이 특징량을 독자적으로 계산해, 추론 요청에 포함해서 보낸다" },
    D: { en: "モデル サーバーの起動時に全ユーザーの特徴量をメモリへ一括で読み込んで保持する", ko: "모델 서버 시작 시에 모든 사용자의 특징량을 메모리에 일괄로 읽어 들여 보관한다" }
  },
  explanation: {
    A: { en: "正解です。Feature Store のオンライン サービングは低レイテンシでの特徴量取得を目的としており、オフライン取得と同じ特徴量定義を共有するためスキューも防げます。", ko: "정답입니다. Feature Store의 온라인 서빙은 낮은 지연 시간으로 특징량을 가져오는 것을 목적으로 하며, 오프라인 조회와 같은 특징량 정의를 공유하므로 스큐도 막을 수 있습니다." },
    B: { en: "BigQuery は大規模分析向けで、リクエストごとのクエリ発行では 100 ミリ秒の応答予算に収まりません。", ko: "BigQuery는 대규모 분석용이라, 요청마다 쿼리를 보내면 100밀리초의 응답 예산에 들어가지 않습니다." },
    C: { en: "クライアント側の実装がトレーニング時の定義とずれるとトレーニング / サービング スキューを招きます。定義の一元管理ができません。", ko: "클라이언트 측 구현이 학습 시의 정의와 어긋나면 학습 / 서빙 스큐를 초래합니다. 정의를 일원 관리할 수 없습니다." },
    D: { en: "ユーザー数が増えるとメモリに収まらず、直近の行動という鮮度の高い特徴量を反映できません。", ko: "사용자 수가 늘면 메모리에 들어가지 않고, 최근 행동이라는 신선도 높은 특징량을 반영할 수 없습니다." }
  },
  explanationAll: {
    en: "低レイテンシの推論で最新の特徴量を使う必要がある場合は、Feature Store のオンライン サービングが適します。トレーニングに使うオフライン取得と同じ特徴量定義を共有するため、トレーニング / サービング スキューを防げる点も重要です。BigQuery への都度クエリはレイテンシ要件を満たせず、クライアント側での計算は定義の不一致を招きます。",
    ko: "저지연 추론에서 최신 특징량을 사용해야 하는 경우에는 Feature Store의 온라인 서빙이 적합합니다. 학습에 쓰는 오프라인 조회와 같은 특징량 정의를 공유하므로 학습 / 서빙 스큐를 막을 수 있다는 점도 중요합니다. BigQuery에 매번 쿼리하는 방식은 지연 시간 요건을 충족하지 못하고, 클라이언트 측 계산은 정의 불일치를 초래합니다."
  },
  refs: [],
  keywords: [
    ["エンドツーエンドで 100 ミリ秒以内", "요청마다 분석 쿼리는 불가 → <mark>미리 계산된 값을 저지연 조회</mark>", "B 제외"],
    ["ユーザーごとの直近の行動特徴量", "신선도 필요 + 사용자 수만큼 큼", "D 제외"],
    ["トレーニング時と同じ定義で取得", "정의를 한곳에서 관리 = <mark>학습-서빙 스큐 방지</mark>", "C 제외"],
    ["Feature Store のオンライン サービング", "오프라인(학습)과 같은 정의 + 온라인 스토어 저지연", "A가 정답"]
  ],
  keywordNote: "일본어 표기: オンライン サービング = online serving, オフライン取得 = offline retrieval(학습용 조회), 応答予算 = latency budget(응답 시간 예산), 鮮度 = freshness(신선도), トレーニング / サービング スキュー = training-serving skew(공식 문서 トレーニング サービング スキュー), 推薦 = recommendation. Feature Store 이름은 영어 그대로(옛 Vertex AI Feature Store).",
  whyWrong: "",
  whyRight: "<p>조건은 두 가지입니다: <mark>100ms 응답 예산</mark>과 <mark>학습 때와 같은 특징량 정의</mark>. Feature Store 온라인 서빙은 둘 다 만족합니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>방법</th><th>100ms 이내</th><th>학습과 같은 정의</th><th>최신성·규모</th></tr></thead><tbody>\n<tr><td><b>A Feature Store 온라인 서빙</b></td><td>○ 엔티티 ID로 키 조회(밀리초)</td><td>○ 오프라인(BigQuery)과 같은 특징 정의</td><td>○ 동기화로 갱신, 사용자 수에 맞춰 확장</td></tr>\n<tr><td>B 요청마다 BigQuery 쿼리</td><td>✕ 쿼리 한 번에 수백 ms~초</td><td>△</td><td>○</td></tr>\n<tr><td>C 클라이언트 계산</td><td>○</td><td>✕ 구현이 따로 놀아 스큐</td><td>△</td></tr>\n<tr><td>D 시작 시 전체 메모리 적재</td><td>○</td><td>△</td><td>✕ 메모리 한계, 시작 이후 행동 반영 안 됨</td></tr>\n</tbody></table></div>\n<p>흐름: BigQuery(오프라인 스토어, 학습용 시점 기준 조회) → 온라인 스토어로 동기화 → 추론 서버가 사용자 ID로 특징량을 읽어 모델에 넣습니다. 학습과 서빙이 같은 특징 정의를 읽으므로 스큐가 생기지 않습니다.</p>",
  others: {
    B: "BigQuery는 대규모 분석용이라 요청마다 쿼리를 보내면 100ms 예산에 들어가지 않습니다(쿼리 비용도 요청 수만큼 늘어남). 특징량은 미리 계산해 두고 온라인 스토어에서 읽어야 합니다.",
    C: "클라이언트(앱)가 계산하면 학습 파이프라인과 다른 코드가 되어 <mark>학습-서빙 스큐</mark>가 생기고, 정의를 한곳에서 관리할 수 없습니다.",
    D: "사용자가 늘면 메모리에 다 들어가지 않고, 서버 시작 시점의 값으로 고정되어 “최근 행동”이라는 신선한 특징량을 반영하지 못합니다."
  },
  rules: [
    ["온라인 추론 + 엄격한 지연 예산 + 학습과 같은 특징 정의", "Feature Store 온라인 서빙"],
    ["요청마다 BigQuery로 특징량 계산", "지연 예산 초과(오답)"],
    ["클라이언트·서빙 코드가 특징량을 따로 계산", "학습-서빙 스큐(오답)"],
    ["시작 시 전체 특징량을 메모리에 적재", "규모·신선도 문제(오답)"],
    ["여러 팀이 특징량을 공유(Q9)", "Feature Store로 정의 일원 관리"]
  ],
  oneLine: "저지연 추론에서 학습과 같은 정의의 최신 특징량이 필요하면 Feature Store 온라인 서빙에서 조회한다.",
  tip: "Feature Store 온라인 서빙 종류: <b>Bigtable 온라인 서빙</b>(대용량 데이터, 비용 효율), <b>최적화된 온라인 서빙</b>(초저지연, 임베딩 벡터 검색). 신선도가 중요하면 BigQuery 원천 갱신 + 온라인 스토어 동기화 주기를 짧게 잡습니다. Q9가 “공유·일원 관리” 각도였다면 Q28은 “지연 예산” 각도입니다."
},
{
  id: 29,
  title: "금융기관: 추론 엔드포인트를 인터넷에서 일절 접근 불가, 자사 VPC 안에서만 → Private Service Connect 프라이빗 엔드포인트에 배포",
  added: "2026-12-02",
  tags: ["프라이빗 엔드포인트", "Private Service Connect", "퍼블릭 엔드포인트", "VPC Service Controls", "IAM", "네트워크 보안"],
  mine: "B",
  correct: "B",
  section: "4.2",
  freq: "high",
  freqNote: "시험 가이드 4.2 “パブリック エンドポイントとプライベート エンドポイントへのモデルのデプロイ”에 직접 나옵니다. <b>“인터넷 노출 금지·VPC 안에서만” = PSC 프라이빗 엔드포인트</b>, IAM·VPC SC는 보조 방어라는 구분이 핵심입니다.",
  question: {
    en: "金融機関が、推論エンドポイントへのアクセスをインターネット経由では一切許可せず、自社 VPC 内からのみ到達可能にするよう求めています。オンライン推論の構成として最も適したものはどれですか。",
    ko: "금융기관이 추론 엔드포인트에 대한 접근을 인터넷 경유로는 일절 허용하지 않고, 자사 VPC 안에서만 도달할 수 있게 하도록 요구하고 있습니다. 온라인 추론 구성으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "パブリック エンドポイントを作成し、IAM で呼び出し元のサービス アカウントを限定する", ko: "퍼블릭 엔드포인트를 만들고, IAM으로 호출하는 쪽의 서비스 계정을 한정한다" },
    B: { en: "Private Service Connect を使うプライベート エンドポイントにモデルをデプロイする", ko: "Private Service Connect를 사용하는 프라이빗 엔드포인트에 모델을 배포한다" },
    C: { en: "VPC Service Controls のサービス境界を設定し、パブリック エンドポイントからのデータ持ち出しを防ぐ", ko: "VPC Service Controls의 서비스 경계를 설정해, 퍼블릭 엔드포인트로부터의 데이터 반출을 막는다" },
    D: { en: "バッチ推論のみを使う構成へ変更し、オンライン推論のエンドポイントは作成しない", ko: "배치 추론만 사용하는 구성으로 변경하고, 온라인 추론 엔드포인트는 만들지 않는다" }
  },
  explanation: {
    A: { en: "IAM による認可は重要ですが、エンドポイント自体はインターネット経由で到達可能なままであり、ネットワーク層の要件を満たしません。", ko: "IAM에 의한 인가는 중요하지만, 엔드포인트 자체는 인터넷 경유로 도달 가능한 상태로 남아 네트워크 계층의 요건을 충족하지 못합니다." },
    B: { en: "正解です。Private Service Connect によるプライベート エンドポイントなら、VPC 内の内部 IP 経由でのみ到達でき、トラフィックがインターネットに出ません。", ko: "정답입니다. Private Service Connect를 통한 프라이빗 엔드포인트라면 VPC 안의 내부 IP 경유로만 도달할 수 있고, 트래픽이 인터넷으로 나가지 않습니다." },
    C: { en: "境界外へのデータ持ち出しを防ぐ有効な多層防御ですが、エンドポイント自体がインターネットから到達可能である構成は変わりません。", ko: "경계 밖으로의 데이터 반출을 막는 유효한 다층 방어이지만, 엔드포인트 자체가 인터넷에서 도달 가능한 구성은 바뀌지 않습니다." },
    D: { en: "オンライン推論が必要という前提を放棄する回答であり、要件に対する構成上の解決になっていません。", ko: "온라인 추론이 필요하다는 전제를 포기하는 답이며, 요건에 대한 구성상의 해결이 되지 않습니다." }
  },
  explanationAll: {
    en: "推論エンドポイントをインターネットに露出させずに VPC 内からのみ到達可能にするには、Private Service Connect を利用したプライベート エンドポイントへモデルをデプロイします。これにより通信は Google Cloud のネットワーク内に閉じ、内部 IP アドレス経由でアクセスします。IAM や VPC Service Controls は認可やデータ持ち出しの統制を加えるだけで、パブリックな到達可能性そのものは残ります。",
    ko: "추론 엔드포인트를 인터넷에 노출하지 않고 VPC 안에서만 도달할 수 있게 하려면, Private Service Connect를 이용한 프라이빗 엔드포인트에 모델을 배포합니다. 이로써 통신은 Google Cloud 네트워크 안에 갇히고, 내부 IP 주소를 경유해 접근합니다. IAM이나 VPC Service Controls는 인가나 데이터 반출 통제를 더할 뿐이며, 퍼블릭한 도달 가능성 자체는 남습니다."
  },
  refs: [],
  keywords: [
    ["インターネット経由では一切許可せず", "네트워크 계층에서 <mark>공개 경로 자체를 없앰</mark>(인증·반출 통제와 다름)", "A·C 제외"],
    ["自社 VPC 内からのみ到達可能", "VPC의 <mark>내부 IP</mark>로만 접근", "B"],
    ["オンライン推論の構成", "온라인 추론은 유지해야 함", "D 제외"],
    ["Private Service Connect・プライベート エンドポイント", "Google 관리 엔드포인트를 VPC 내부 IP로 노출", "B가 정답"]
  ],
  keywordNote: "일본어 표기: プライベート エンドポイント = private endpoint, パブリック エンドポイント = public endpoint, Private Service Connect = 영어 그대로, サービス境界 = service perimeter(VPC SC), データ持ち出し = data exfiltration(반출), 多層防御 = defense in depth(다층 방어), 内部 IP = internal IP, 到達可能 = reachable, 認可 = authorization.",
  whyWrong: "",
  whyRight: "<p>요구는 <mark>네트워크 계층</mark>에서 “인터넷으로는 아예 닿지 않게”입니다. 누가 호출할 수 있느냐(IAM)나 데이터가 밖으로 나가느냐(VPC SC)가 아니라 <b>엔드포인트가 어디에 열려 있느냐</b>를 바꿔야 합니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>엔드포인트 종류</th><th>접근 경로</th><th>쓰는 경우</th></tr></thead><tbody>\n<tr><td>퍼블릭(공유·전용)</td><td>인터넷의 공개 URL + IAM 인증</td><td>일반 온라인 추론</td></tr>\n<tr><td><b>Private Service Connect(PSC)</b> 프라이빗 엔드포인트</td><td>소비자 VPC의 <mark>내부 IP</mark>(PSC 엔드포인트)로만 접근</td><td>인터넷 노출 금지, 여러 VPC·온프레미스에서 접근, 권장 방식</td></tr>\n<tr><td>VPC 네트워크 피어링 프라이빗 엔드포인트(이전 방식)</td><td>피어링된 VPC 내부</td><td>IP 범위 예약·피어링 필요, 새로 만들면 PSC 권장</td></tr>\n</tbody></table></div>\n<p>PSC(Private Service Connect, 비공개 서비스 연결)는 Google 관리 서비스를 자기 VPC 안의 내부 IP로 끌어오는 기능입니다. 트래픽이 Google 네트워크 안에만 머물러 금융·의료 같은 규제 요건에 맞습니다. IAM과 VPC SC는 이 위에 덧붙이는 다층 방어입니다.</p>",
  others: {
    A: "IAM은 <b>누가</b> 호출할 수 있는지(인가)를 제한할 뿐, 엔드포인트는 여전히 인터넷의 공개 URL로 닿습니다. 네트워크 계층 요건을 충족하지 못합니다.",
    C: "VPC Service Controls(서비스 경계)는 데이터 <b>반출</b>을 막는 다층 방어이지만, 퍼블릭 엔드포인트가 인터넷에서 도달 가능한 구성은 그대로입니다(Q11에서도 VPC SC는 보조 수단).",
    D: "온라인 추론이 필요하다는 전제를 버리는 답이라 요건 해결이 아닙니다."
  },
  rules: [
    ["추론 엔드포인트를 인터넷에 노출 금지, VPC 안에서만", "Private Service Connect 프라이빗 엔드포인트"],
    ["호출자(서비스 계정) 제한", "IAM(네트워크 노출은 그대로)"],
    ["데이터가 경계 밖으로 나가는 것 방지", "VPC Service Controls(다층 방어)"],
    ["VM·노트북이 외부 IP 없이 Google API 호출(Q11)", "Private Google Access"],
    ["온라인 추론 요건을 배치로 바꿈", "요건 포기(오답)"]
  ],
  oneLine: "추론 엔드포인트를 인터넷에 노출하지 않고 VPC 안에서만 쓰려면 Private Service Connect 프라이빗 엔드포인트에 배포한다. IAM·VPC SC는 보조 방어다.",
  tip: "네트워크 비공개 계열 구분: <b>Private Service Connect</b> = Google 관리 서비스(추론 엔드포인트 등)를 내 VPC의 내부 IP로 가져옴 / <b>Private Google Access</b> = 외부 IP 없는 VM이 Google API를 내부 경로로 호출(Q11) / <b>VPC Service Controls</b> = 데이터 반출 방지 경계. 문제에서 “엔드포인트에 인터넷으로 닿지 않게”면 PSC, “VM에서 API 호출”이면 PGA, “데이터 반출 방지”면 VPC SC입니다."
},
{
  id: 30,
  title: "온라인 추론 트래픽이 평일 낮 높고 야간·주말 거의 0 → 피크 지연 유지 + 유휴 비용 절감 = 최소 레플리카 작게·최대 크게 + 자동 스케일링",
  added: "2026-12-02",
  tags: ["자동 스케일링", "레플리카 수", "엔드포인트", "비용 최적화", "Agent Platform Inference"],
  mine: "D",
  correct: "D",
  section: "4.2",
  freq: "high",
  freqNote: "시험 가이드 4.2 “スループットに基づいたサービング バックエンドのスケーリング”에 해당합니다. <b>“변동 트래픽 + 피크 성능 + 유휴 비용” = min 작게·max 크게 자동 스케일링</b>은 엔드포인트 확장의 기본 패턴입니다.",
  question: {
    en: "オンライン推論エンドポイントのトラフィックが、平日日中は高く夜間と週末はほぼゼロになります。ピーク時のレイテンシを維持しつつ、アイドル時のコストを抑えたいです。最も適した設定はどれですか。",
    ko: "온라인 추론 엔드포인트의 트래픽이 평일 낮에는 높고 야간과 주말에는 거의 0이 됩니다. 피크 시의 지연 시간을 유지하면서, 유휴 시의 비용을 억제하고 싶습니다. 가장 적합한 설정은 무엇입니까?"
  },
  options: {
    A: { en: "最小レプリカ数と最大レプリカ数を同じ大きな値に固定する", ko: "최소 레플리카 수와 최대 레플리카 수를 같은 큰 값으로 고정한다" },
    B: { en: "最大レプリカ数を 1 に固定し、キューイングで処理する", ko: "최대 레플리카 수를 1로 고정하고, 큐잉으로 처리한다" },
    C: { en: "夜間はエンドポイントを削除し、朝に再作成する運用を Cloud Scheduler で自動化する", ko: "야간에는 엔드포인트를 삭제하고, 아침에 다시 만드는 운영을 Cloud Scheduler로 자동화한다" },
    D: { en: "最小レプリカ数を小さく、最大レプリカ数を大きく設定して自動スケーリングを有効にする", ko: "최소 레플리카 수를 작게, 최대 레플리카 수를 크게 설정하고 자동 스케일링을 활성화한다" }
  },
  explanation: {
    A: { en: "常にピーク相当のレプリカが稼働するため、夜間と週末に大きな無駄が生じます。", ko: "항상 피크에 해당하는 레플리카가 가동되므로, 야간과 주말에 큰 낭비가 생깁니다." },
    B: { en: "レプリカを 1 台に固定するとピーク時にリクエストが滞留し、レイテンシ要件を満たせません。", ko: "레플리카를 1대로 고정하면 피크 시에 요청이 정체되어, 지연 시간 요건을 충족할 수 없습니다." },
    C: { en: "モデルの再デプロイには時間がかかり、削除と再作成の運用は障害要因になります。自動スケーリングで対応すべき課題です。", ko: "모델 재배포에는 시간이 걸리고, 삭제와 재생성 운영은 장애 요인이 됩니다. 자동 스케일링으로 대응해야 할 과제입니다." },
    D: { en: "正解です。負荷に応じてレプリカ数が増減するため、ピーク時の性能を確保しつつアイドル時のコストを抑えられます。", ko: "정답입니다. 부하에 따라 레플리카 수가 증감하므로, 피크 시의 성능을 확보하면서 유휴 시의 비용을 억제할 수 있습니다." }
  },
  explanationAll: {
    en: "負荷が時間帯によって大きく変動するワークロードでは、最小レプリカ数を低く、最大レプリカ数を高く設定して自動スケーリングに任せるのが基本です。トラフィックの増加に応じてレプリカが追加されピーク時の性能を保ち、閑散時には縮退してコストを抑えられます。固定値での運用や、エンドポイントの削除と再作成は、コストか可用性のどちらかを犠牲にします。",
    ko: "부하가 시간대에 따라 크게 변동하는 워크로드에서는, 최소 레플리카 수를 낮게, 최대 레플리카 수를 높게 설정해 자동 스케일링에 맡기는 것이 기본입니다. 트래픽 증가에 따라 레플리카가 추가되어 피크 시의 성능을 유지하고, 한산할 때는 축소되어 비용을 억제할 수 있습니다. 고정값으로의 운영이나 엔드포인트의 삭제와 재생성은 비용이나 가용성 중 어느 한쪽을 희생합니다."
  },
  refs: [],
  keywords: [
    ["平日日中は高く夜間と週末はほぼゼロ", "부하가 시간대별로 크게 변동", "A 제외(고정 = 낭비)"],
    ["ピーク時のレイテンシを維持", "피크에 레플리카가 <mark>늘어날 수 있어야</mark> 함", "B 제외"],
    ["アイドル時のコストを抑えたい", "한산할 때 <mark>자동으로 축소</mark>", "D"],
    ["エンドポイントを削除し、朝に再作成", "재배포 시간·장애 위험, 자동 스케일링으로 풀 문제", "C 제외"]
  ],
  keywordNote: "일본어 표기: 最小レプリカ数 / 最大レプリカ数 = min / max replica count, 自動スケーリング = autoscaling, アイドル時 = 유휴 시, 閑散時 = 한산할 때, 縮退 = scale-in(축소), キューイング = queuing, 滞留 = 정체, 可用性 = availability(가용성).",
  whyWrong: "",
  whyRight: "<p>트래픽이 시간대에 따라 크게 출렁이면 <mark>min 작게 + max 크게 + 자동 스케일링</mark>이 기본입니다. 피크에는 레플리카(복제본)가 늘어 지연을 지키고, 한산할 때는 줄어 비용을 아낍니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>설정</th><th>의미</th><th>판단</th></tr></thead><tbody>\n<tr><td><code>min_replica_count</code></td><td>항상 떠 있는 노드 수(유휴 비용의 바닥)</td><td>작게. 온라인 엔드포인트 기본은 1 이상</td></tr>\n<tr><td><code>max_replica_count</code></td><td>피크 때 늘어날 수 있는 상한(비용 상한)</td><td>피크 처리량에 맞게 크게</td></tr>\n<tr><td>자동 스케일링 지표</td><td>CPU 사용률(기본 목표 60%), GPU 듀티 사이클, 요청 수 등</td><td>GPU 모델은 GPU 지표 기준</td></tr>\n</tbody></table></div>\n<p>min = max로 고정하면 자동 스케일링이 사실상 꺼진 것과 같습니다(A는 큰 값 고정 = 낭비, B는 1 고정 = 피크 지연).</p>",
  others: {
    A: "min = max = 큰 값이면 항상 피크 규모가 떠 있어 야간·주말에 큰 낭비가 생깁니다(자동 스케일링이 꺼진 것과 같음).",
    B: "max = 1이면 피크에 늘어날 수 없어 요청이 쌓이고 지연 요건을 못 지킵니다.",
    C: "엔드포인트 삭제·재생성은 모델 재배포에 시간이 걸리고 실패하면 아침 서비스가 멈춥니다. 운영 부담과 장애 요인만 늘고, 자동 스케일링으로 해결할 문제입니다."
  },
  rules: [
    ["트래픽 변동 + 피크 성능 + 유휴 비용 절감", "min 작게·max 크게 + 자동 스케일링"],
    ["min = max 고정", "자동 스케일링 없음(낭비 또는 피크 지연)"],
    ["야간 삭제·아침 재생성", "재배포 시간·장애 위험(오답)"],
    ["완전히 0까지 줄이고 싶음 + 콜드 스타트 허용", "Scale to Zero(미리보기)·Cloud Run 같은 서버리스 검토"],
    ["실시간 응답이 필요 없음", "배치 추론(엔드포인트 불필요)"]
  ],
  oneLine: "부하가 시간대별로 출렁이면 최소 레플리카를 작게, 최대를 크게 두고 자동 스케일링에 맡긴다.",
  tip: "Agent Platform 온라인 엔드포인트는 기본적으로 <b>최소 1개 노드</b>가 항상 떠 있어 트래픽이 0이어도 비용이 듭니다. 완전히 0으로 줄이려면 Scale to Zero(미리보기 기능, 콜드 스타트 지연 있음)나 Cloud Run 서빙을 검토합니다. GPU 모델은 CPU가 아니라 GPU 듀티 사이클 기준으로 확장하도록 목표 지표를 정합니다."
},
{
  id: 31,
  title: "공장 라인 카메라 불량 검지: 네트워크 불안정 + 클라우드 왕복 불가 + 50ms 이내 → 엣지 디바이스에 배포해 로컬 추론",
  added: "2026-12-03",
  tags: ["엣지 배포", "하드웨어 선택", "온라인 추론", "지연 시간", "AutoML Edge"],
  mine: "A",
  correct: "C",
  section: "4.2",
  freq: "high",
  freqNote: "시험 가이드 4.2 “適切なハードウェア（CPU、GPU、TPU、エッジなど）の選択”에 “엣지”가 직접 나옵니다. <b>“네트워크 불안정·오프라인·클라우드 왕복 불가·초저지연” = 엣지</b>는 1.1(AutoML Edge, Q6)과 함께 반복되는 패턴입니다.",
  question: {
    en: "工場のライン上にあるカメラ映像から不良品を検知します。ネットワークが不安定で、クラウドへの往復による遅延も許容できません。検知は 50 ミリ秒以内に完了する必要があります。最も適したデプロイ先はどれですか。",
    ko: "공장 라인 위에 있는 카메라 영상에서 불량품을 검지합니다. 네트워크가 불안정하고, 클라우드 왕복으로 인한 지연도 허용할 수 없습니다. 검지는 50밀리초 이내에 완료되어야 합니다. 가장 적합한 배포 대상은 무엇입니까?"
  },
  options: {
    A: { en: "オンライン推論エンドポイントにデプロイし、カメラから直接リクエストする", ko: "온라인 추론 엔드포인트에 배포하고, 카메라에서 직접 요청한다" },
    B: { en: "バッチ推論で 1 時間ごとに映像をまとめて処理する", ko: "배치 추론으로 1시간마다 영상을 모아서 처리한다" },
    C: { en: "エッジ デバイスにモデルをデプロイしてローカルで推論する", ko: "엣지 디바이스에 모델을 배포해 로컬에서 추론한다" },
    D: { en: "映像を Cloud Storage にアップロードし、イベント駆動で推論を実行する", ko: "영상을 Cloud Storage에 업로드하고, 이벤트 기반으로 추론을 실행한다" }
  },
  explanation: {
    A: { en: "クラウドへの往復が発生するため、ネットワーク断で推論が止まり、レイテンシ要件も満たせない可能性があります。", ko: "클라우드 왕복이 발생하므로, 네트워크가 끊기면 추론이 멈추고, 지연 시간 요건도 충족하지 못할 가능성이 있습니다." },
    B: { en: "ライン上でリアルタイムに不良品を検知する要件に対し、1 時間ごとのバッチ処理では遅すぎます。", ko: "라인 위에서 실시간으로 불량품을 검지해야 하는 요건에 대해, 1시간마다의 배치 처리는 너무 늦습니다." },
    C: { en: "正解です。ネットワークの不安定さとレイテンシ制約の両方を解決するには、推論をデバイス上で完結させるエッジ デプロイが適します。", ko: "정답입니다. 네트워크 불안정과 지연 시간 제약 양쪽을 해결하려면, 추론을 디바이스 위에서 완결시키는 엣지 배포가 적합합니다." },
    D: { en: "アップロードと関数起動のオーバーヘッドが加わり、50 ミリ秒という制約を満たせません。", ko: "업로드와 함수 기동의 오버헤드가 더해져, 50밀리초라는 제약을 충족할 수 없습니다." }
  },
  explanationAll: {
    en: "ネットワークが不安定で、かつ厳しいレイテンシ要件がある現場では、推論をエッジ デバイス上で実行するのが適切です。クラウドへの往復が不要になるため、ネットワーク断の影響を受けず応答時間も短縮できます。クラウド側のオンライン推論やイベント駆動処理はネットワーク依存とオーバーヘッドを避けられません。",
    ko: "네트워크가 불안정하고, 또한 엄격한 지연 시간 요건이 있는 현장에서는 추론을 엣지 디바이스 위에서 실행하는 것이 적절합니다. 클라우드 왕복이 필요 없어지므로, 네트워크 단절의 영향을 받지 않고 응답 시간도 단축할 수 있습니다. 클라우드 측 온라인 추론이나 이벤트 기반 처리는 네트워크 의존과 오버헤드를 피할 수 없습니다."
  },
  refs: [],
  keywords: [
    ["ネットワークが不安定", "끊겨도 동작해야 함 = <mark>클라우드 의존 불가</mark>", "A·D 제외"],
    ["クラウドへの往復による遅延も許容できません", "왕복 자체를 없애야 함 = <mark>현장에서 추론</mark>", "A 제외"],
    ["50 ミリ秒以内 / ライン上", "실시간 판정", "B 제외"],
    ["エッジ デバイス・ローカルで推論", "장치 위에서 추론 완결", "C가 정답"]
  ],
  keywordNote: "일본어 표기: エッジ デバイス = edge device, エッジ デプロイ = edge deployment, ローカルで推論 = 로컬 추론, 往復 = round trip(왕복), ネットワーク断 = 네트워크 단절, イベント駆動 = event-driven(이벤트 기반), オーバーヘッド = overhead, 不良品を検知 = 불량품 검지(외관 검사).",
  whyWrong: "<p>A를 고른 이유는 “실시간이니까 온라인 추론”이라는 첫 번째 조건만 본 것으로 보입니다. 문제에는 조건이 둘 더 있습니다.</p>\n<ul><li><mark>ネットワークが不安定</mark>: 클라우드 엔드포인트는 네트워크가 끊기면 추론 자체가 멈춤(라인 정지·불량 통과)</li>\n<li><mark>クラウドへの往復による遅延も許容できない</mark> + <mark>50 ミリ秒以内</mark>: 공장 → 리전 왕복만으로 수십 ms가 들고, 불안정한 회선이면 변동이 더 큼</li></ul>\n<p>“네트워크 불안정” 또는 “클라우드 왕복 불가”가 보이면 엔드포인트가 아무리 빨라도 클라우드 쪽 선택지는 모두 탈락입니다(Q6·Q7·Q10·Q11·Q21·Q24와 같은 <b>두 번째 조건 놓침</b> 패턴).</p>",
  whyRight: "<p><mark>엣지 배포</mark> = 모델을 현장 장치(카메라·게이트웨이·산업용 PC, GPU·Edge TPU 장착 장치 등)에 올려 <b>네트워크 없이 로컬에서 추론</b>합니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>요구</th><th>클라우드 온라인 추론</th><th>엣지 추론</th></tr></thead><tbody>\n<tr><td>네트워크 불안정</td><td>✕ 끊기면 정지</td><td>○ 오프라인 동작</td></tr>\n<tr><td>50ms 이내</td><td>△ 왕복 지연·변동</td><td>○ 왕복 없음</td></tr>\n<tr><td>모델 관리·재학습</td><td>○</td><td>클라우드에서 학습 → 내보내기 → 장치에 배포</td></tr>\n</tbody></table></div>\n<p>학습은 클라우드(AutoML Edge 모델이나 커스텀 모델)에서 하고, TensorFlow Lite·ONNX·컨테이너 등으로 <b>내보내</b> 장치에 올립니다. 시험 가이드 4.2 “適切なハードウェア（CPU、GPU、TPU、エッジなど）の選択”의 “엣지”가 바로 이 선택입니다.</p>",
  others: {
    B: "1시간마다 배치는 라인 위에서 실시간으로 불량을 걸러야 하는 요건에 너무 늦습니다. 실시간 요건이 없을 때만 배치 추론(Q24).",
    D: "Cloud Storage 업로드 + 이벤트로 함수 기동은 업로드·콜드 스타트 오버헤드가 커서 50ms에 못 들어가고, 네트워크가 끊기면 역시 멈춥니다."
  },
  rules: [
    ["네트워크 불안정·오프라인 + 초저지연(수십 ms)", "엣지 디바이스에 배포해 로컬 추론"],
    ["네트워크 안정 + 저지연 온라인 추론", "Agent Platform 온라인 엔드포인트"],
    ["실시간 불필요, 대량 일괄 처리", "배치 추론"],
    ["클라우드 업로드 → 이벤트 기반 추론", "업로드·기동 오버헤드, 네트워크 의존(오답)"],
    ["코드 없이 엣지용 이미지 모델 학습(Q6)", "AutoML Edge 모델 → 내보내기"]
  ],
  oneLine: "네트워크가 불안정하거나 클라우드 왕복을 허용할 수 없는 초저지연 현장 추론은 엣지 디바이스에 모델을 배포해 로컬에서 처리한다.",
  tip: "엣지 문제의 신호어: <b>ネットワークが不安定 / オフライン / 通信できない / 往復の遅延を許容できない / 工場・店舗・車両・ドローン</b>. 하나라도 보이면 클라우드 엔드포인트(아무리 빨라도)는 제외합니다. 학습·재학습은 클라우드에서, 추론만 엣지에서 하는 하이브리드가 일반적이며, 장치 성능에 맞춰 양자화(quantization)로 모델을 가볍게 만듭니다."
},
{
  id: 32,
  title: "여러 팀이 같은 모델의 파생 버전을 만들어 어느 것이 프로덕션·평가 완료인지 모름 → Agent Platform Model Registry 버전 관리 + 별칭(alias)",
  added: "2026-12-03",
  tags: ["Model Registry", "모델 버전 관리", "별칭(alias)", "Artifact Registry", "라이프사이클"],
  mine: "C",
  correct: "C",
  section: "4.1",
  freq: "high",
  freqNote: "시험 가이드 4.1 “Gemini Enterprise Agent Platform Model Registry でのモデルの整理とバージョン管理”에 이름이 직접 나옵니다. <b>“어느 버전이 프로덕션·후보인지 관리” = Model Registry + 별칭</b>, Artifact Registry(컨테이너·패키지)와 구분하는 것이 핵심입니다.",
  question: {
    en: "複数のチームが同じ画像分類モデルの派生バージョンを作成しており、どのバージョンが本番で使われているのか、どのバージョンが評価済みかが分からなくなっています。モデルのライフサイクルを整理したいです。最も適した仕組みはどれですか。",
    ko: "여러 팀이 같은 이미지 분류 모델의 파생 버전을 만들고 있어, 어느 버전이 프로덕션에서 쓰이고 있는지, 어느 버전이 평가 완료인지 알 수 없게 되었습니다. 모델의 라이프사이클을 정리하고 싶습니다. 가장 적합한 구조는 무엇입니까?"
  },
  options: {
    A: { en: "モデル ファイルを Cloud Storage のフォルダ名にバージョン番号を付けて保存し、一覧を表計算シートで管理する", ko: "모델 파일을 Cloud Storage 폴더 이름에 버전 번호를 붙여 저장하고, 목록을 스프레드시트로 관리한다" },
    B: { en: "Artifact Registry にモデル ファイルをアップロードしてタグで管理する", ko: "Artifact Registry에 모델 파일을 업로드하고 태그로 관리한다" },
    C: { en: "Agent Platform Model Registry でモデルをバージョン管理し、エイリアスで用途を示す", ko: "Agent Platform Model Registry에서 모델을 버전 관리하고, 별칭(에일리어스)으로 용도를 나타낸다" },
    D: { en: "各チームが自分の Git リポジトリでモデル ファイルをバージョン管理する", ko: "각 팀이 자기 Git 저장소에서 모델 파일을 버전 관리한다" }
  },
  explanation: {
    A: { en: "ファイルの整理にはなりますが、評価指標やデプロイ状態との紐付けがなく、命名規則の逸脱も防げません。", ko: "파일 정리는 되지만, 평가 지표나 배포 상태와의 연결이 없고, 명명 규칙에서 벗어나는 것도 막을 수 없습니다." },
    B: { en: "Artifact Registry はコンテナ イメージや言語パッケージの管理を主目的としており、モデルのバージョンとデプロイ状態を管理する仕組みではありません。", ko: "Artifact Registry는 컨테이너 이미지나 언어 패키지 관리를 주목적으로 하며, 모델의 버전과 배포 상태를 관리하는 구조가 아닙니다." },
    C: { en: "正解です。Model Registry はモデルのバージョンを一元管理し、エイリアスによってどのバージョンが本番用や候補かを明示できます。", ko: "정답입니다. Model Registry는 모델 버전을 일원 관리하고, 별칭으로 어느 버전이 프로덕션용이나 후보인지를 명시할 수 있습니다." },
    D: { en: "バイナリのモデル成果物を Git で管理するのは容量とワークフローの面で不適切で、デプロイ状態との紐付けもできません。", ko: "바이너리 모델 산출물을 Git으로 관리하는 것은 용량과 워크플로 면에서 부적절하고, 배포 상태와의 연결도 할 수 없습니다." }
  },
  explanationAll: {
    en: "Agent Platform Model Registry（旧 Vertex AI Model Registry）はモデルの複数バージョンを 1 つのモデル リソースの下で管理し、どのバージョンがエンドポイントにデプロイされているかを追跡できます。エイリアスを使えば「本番用」「候補」といった役割を明示でき、参照側はエイリアス経由で安定して目的のバージョンを指定できます。Cloud Storage のフォルダ名や Git での管理は、ライフサイクルの状態を体系的に表現できません。",
    ko: "Agent Platform Model Registry(옛 Vertex AI Model Registry)는 모델의 여러 버전을 하나의 모델 리소스 아래에서 관리하고, 어느 버전이 엔드포인트에 배포되어 있는지를 추적할 수 있습니다. 별칭을 사용하면 「프로덕션용」「후보」 같은 역할을 명시할 수 있고, 참조하는 쪽은 별칭을 경유해 안정적으로 목적 버전을 지정할 수 있습니다. Cloud Storage의 폴더 이름이나 Git에 의한 관리는 라이프사이클 상태를 체계적으로 표현할 수 없습니다."
  },
  refs: [],
  keywords: [
    ["どのバージョンが本番で使われているのか", "버전 ↔ <mark>배포 상태</mark> 연결 필요", "A·D 제외"],
    ["どのバージョンが評価済みか", "버전 ↔ <mark>평가 지표</mark> 연결 필요", "A·B 약화"],
    ["Artifact Registry・タグ", "컨테이너 이미지·언어 패키지용, 모델 배포 상태 관리 아님", "B 제외"],
    ["Model Registry・エイリアス", "버전 일원 관리 + 역할(production·candidate) 표시", "C가 정답"]
  ],
  keywordNote: "일본어 표기: エイリアス = alias(별칭), バージョン管理 = version control, 派生バージョン = 파생 버전, 評価済み = 평가 완료, ライフサイクル = lifecycle, 成果物 = artifact(산출물), 紐付け = 연결, 命名規則 = 명명 규칙, 表計算シート = 스프레드시트. 문제집 표기 “Agent Platform Model Registry（旧 Vertex AI Model Registry）”.",
  whyWrong: "",
  whyRight: "<p>요구는 “어느 버전이 <mark>프로덕션</mark>이고 어느 버전이 <mark>평가 완료</mark>인지”를 한곳에서 보는 것입니다. Model Registry는 이걸 위한 전용 기능입니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>Model Registry 기능</th><th>내용</th></tr></thead><tbody>\n<tr><td>모델 리소스 + 버전</td><td>파생 버전을 <b>하나의 모델 아래</b> 버전 1, 2, 3…으로 묶음(팀마다 흩어지지 않음)</td></tr>\n<tr><td><mark>별칭(alias)</mark></td><td><code>default</code>(자동), <code>production</code>·<code>champion</code>·<code>candidate</code> 등 역할 표시. 별칭은 모델 안에서 한 버전에만 붙음 → 승격 = 별칭 이동</td></tr>\n<tr><td>평가 결과</td><td>버전별로 모델 평가(지표)를 붙여 비교</td></tr>\n<tr><td>배포 상태</td><td>어느 버전이 어느 엔드포인트에 배포됐는지 추적</td></tr>\n<tr><td>연계</td><td>BigQuery ML·AutoML·커스텀 학습 모델 등록, Pipelines에서 자동 등록</td></tr>\n</tbody></table></div>\n<p>참조하는 쪽(배포 파이프라인·배치 예측)은 버전 번호 대신 <code>model@production</code>처럼 <b>별칭으로 지정</b>하면, 승격할 때 별칭만 옮기면 됩니다.</p>",
  others: {
    A: "GCS 폴더 이름 + 스프레드시트는 사람이 손으로 맞추는 관리라 평가 지표·배포 상태와 자동으로 연결되지 않고, 명명 규칙을 어겨도 막을 수 없습니다.",
    B: "Artifact Registry는 <b>컨테이너 이미지·언어 패키지</b> 저장소입니다(커스텀 서빙 컨테이너 이미지는 여기 둠, Q26). 모델 버전의 평가·배포 상태를 관리하는 기능은 없습니다.",
    D: "큰 바이너리 모델 파일을 Git에 넣는 건 용량·워크플로 면에서 부적절하고, 팀마다 저장소가 갈라져 문제(흩어짐)가 그대로 남습니다."
  },
  rules: [
    ["모델 버전·프로덕션/후보 구분·배포 상태 관리", "Model Registry + 별칭"],
    ["버전 승격(후보 → 프로덕션)", "별칭을 새 버전으로 이동"],
    ["실행별 파라미터·지표 비교(Q12)", "Experiments"],
    ["산출물의 계보(어떤 데이터로 만든 모델인지, Q13)", "ML Metadata"],
    ["서빙 컨테이너 이미지 저장", "Artifact Registry"]
  ],
  oneLine: "모델의 여러 버전과 프로덕션·후보 역할을 한곳에서 관리하려면 Model Registry에 버전으로 등록하고 별칭으로 역할을 표시한다.",
  tip: "2.3·4.1 관리 도구 구분: <b>Experiments</b> = 학습 실행 비교(Q12) / <b>ML Metadata</b> = 리니지(Q13) / <b>Model Registry</b> = 완성된 모델의 버전·별칭·배포 상태(Q32) / <b>Artifact Registry</b> = 컨테이너·패키지. Q27의 트래픽 분할과 함께 쓰면 “challenger 버전에 10% → 지표 확인 → production 별칭 이동” 흐름이 됩니다."
},
{
  id: 33,
  title: "NLP 모델의 전처리(토큰화·정규화)·후처리(로짓 → 라벨·임곗값), 여러 클라이언트가 사용 → 둘 다 서빙 측(커스텀 컨테이너·Custom Prediction Routine)에 집약",
  added: "2026-12-03",
  tags: ["전처리·후처리", "Custom Prediction Routine", "커스텀 컨테이너", "학습-서빙 스큐", "온라인 추론"],
  mine: "D",
  correct: "B",
  section: "4.1",
  freq: "high",
  freqNote: "시험 가이드 4.1 “推論の前処理と後処理のためのソリューションの開発”에 그대로 해당합니다. <b>“여러 클라이언트 + 전후처리” = 서빙 측 집약(CPR·커스텀 컨테이너)</b>은 학습-서빙 스큐 주제와 함께 반복되는 패턴입니다.",
  question: {
    en: "自然言語処理モデルの推論では、リクエストのテキストをトークン化して正規化する前処理と、出力ロジットをラベルに変換して信頼度で閾値処理する後処理が必要です。複数のクライアント アプリがこのモデルを利用します。前処理と後処理の実装場所として最も適したものはどれですか。",
    ko: "자연어 처리 모델의 추론에서는, 요청 텍스트를 토큰화해 정규화하는 전처리와, 출력 로짓을 라벨로 변환해 신뢰도로 임곗값 처리하는 후처리가 필요합니다. 여러 클라이언트 앱이 이 모델을 이용합니다. 전처리와 후처리의 구현 위치로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "各クライアント アプリがそれぞれ前処理と後処理を実装する", ko: "각 클라이언트 앱이 각자 전처리와 후처리를 구현한다" },
    B: { en: "サービング側（カスタム コンテナまたはカスタム推論ルーティン）に前処理と後処理を組み込む", ko: "서빙 측(커스텀 컨테이너 또는 커스텀 추론 루틴)에 전처리와 후처리를 포함한다" },
    C: { en: "前処理は BigQuery のスケジュール クエリで事前に済ませておく", ko: "전처리는 BigQuery의 예약 쿼리로 미리 끝내 둔다" },
    D: { en: "後処理をクライアント側、前処理をサービング側に分けて実装する", ko: "후처리를 클라이언트 측, 전처리를 서빙 측으로 나눠 구현한다" }
  },
  explanation: {
    A: { en: "クライアントごとに実装がずれるとトレーニング時の処理との不一致を招き、モデル更新のたびに全クライアントの改修が必要になります。", ko: "클라이언트마다 구현이 어긋나면 학습 시 처리와의 불일치를 초래하고, 모델을 갱신할 때마다 모든 클라이언트의 수정이 필요해집니다." },
    B: { en: "正解です。前後処理をサービング側に集約すれば、全クライアントに同一のロジックが適用され、トレーニング時の処理との整合も一箇所で担保できます。", ko: "정답입니다. 전후처리를 서빙 측에 집약하면, 모든 클라이언트에 동일한 로직이 적용되고, 학습 시 처리와의 정합성도 한곳에서 담보할 수 있습니다." },
    C: { en: "オンライン推論では入力が実行時に到着するため、事前のバッチ処理では対応できません。", ko: "온라인 추론에서는 입력이 실행 시에 도착하므로, 사전 배치 처리로는 대응할 수 없습니다." },
    D: { en: "処理を分散させる合理的な理由がなく、後処理のロジックがクライアントごとにずれるリスクが残ります。", ko: "처리를 분산시킬 합리적인 이유가 없고, 후처리 로직이 클라이언트마다 어긋날 위험이 남습니다." }
  },
  explanationAll: {
    en: "前処理と後処理をサービング側に集約すると、すべてのクライアントに同一のロジックが適用され、トレーニング時の変換との整合も一箇所で管理できます。モデルとロジックを同時に更新できるためバージョン整合も保ちやすくなります。クライアント側に実装を分散させると、実装のずれによるトレーニング / サービング スキューと改修コストの増大を招きます。",
    ko: "전처리와 후처리를 서빙 측에 집약하면, 모든 클라이언트에 동일한 로직이 적용되고, 학습 시 변환과의 정합성도 한곳에서 관리할 수 있습니다. 모델과 로직을 동시에 갱신할 수 있으므로 버전 정합성도 유지하기 쉬워집니다. 클라이언트 측에 구현을 분산시키면, 구현의 어긋남으로 인한 학습 / 서빙 스큐와 수정 비용의 증대를 초래합니다."
  },
  refs: [],
  keywords: [
    ["複数のクライアント アプリ", "클라이언트에 두면 구현이 <mark>여러 벌로 갈라짐</mark>", "A·D 제외"],
    ["前処理と後処理(ロジット → ラベル・閾値)", "둘 다 모델 버전에 딸린 로직 → <mark>모델과 함께 배포</mark>", "D 제외"],
    ["推論(実行時に到着する入力)", "사전 배치 전처리 불가", "C 제외"],
    ["サービング側（カスタム コンテナ / カスタム推論ルーティン）", "한곳에서 전후처리, 학습과 정합", "B가 정답"]
  ],
  keywordNote: "일본어 표기: 前処理 / 後処理 = pre/post-processing, トークン化 = tokenization, 正規化 = normalization, ロジット = logits, 閾値処理 = thresholding(임곗값 처리), 信頼度 = confidence, 集約 = 집약, 整合 = 정합. Custom Prediction Routine은 문제집 표기 カスタム推論ルーティン(공식 일본어 표기 확인 필요).",
  whyWrong: "<p>D는 “전처리는 학습과 같아야 하니 서버에, 후처리(라벨 변환·임곗값)는 화면 표시 쪽이니 클라이언트에”라는 나름의 논리로 보입니다. 하지만 문제의 결정적 조건은 <mark>複数のクライアント アプリ</mark>(여러 클라이언트)입니다.</p>\n<ul><li>후처리도 <b>모델 출력에 딸린 로직</b>입니다. 로짓 → 라벨 매핑과 신뢰도 임곗값은 모델이 바뀌면(라벨 순서·보정) 함께 바뀌어야 합니다.</li>\n<li>클라이언트가 여럿이면 각자 구현이 어긋나고, 모델을 갱신할 때마다 모든 앱을 동시에 고쳐야 합니다.</li></ul>\n<p>즉 “전처리만 일관되면 된다”가 아니라 <b>모델과 함께 버전이 바뀌는 로직은 모두 서빙 측</b>에 둬야 합니다. “여러 클라이언트”라는 두 번째 조건을 놓친 패턴입니다(Q31 등과 동일).</p>",
  whyRight: "<p>여러 클라이언트가 같은 모델을 쓰면 <mark>전처리·후처리 모두 서빙 측에 집약</mark>합니다. 모든 클라이언트에 같은 로직이 적용되고, 모델과 로직을 <b>한 번에 같은 버전으로</b> 배포할 수 있습니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>구현 방법</th><th>쓰는 경우</th></tr></thead><tbody>\n<tr><td><mark>Custom Prediction Routine(CPR)</mark></td><td>Python으로 <code>Predictor</code> 클래스의 <code>preprocess</code> → <code>predict</code> → <code>postprocess</code>만 작성, HTTP 서버·컨테이너 빌드는 SDK가 처리</td></tr>\n<tr><td>커스텀 컨테이너</td><td>언어·서버를 자유롭게, 예측 경로 핸들러 안에서 전후처리(Q26)</td></tr>\n<tr><td>모델 그래프에 포함</td><td>TF 모델 안에 TextVectorization 등 전처리 레이어를 넣어 내보내기(BigQuery ML이면 TRANSFORM, Q2)</td></tr>\n</tbody></table></div>\n<p>클라이언트는 원문 텍스트를 보내고 최종 라벨만 받으면 됩니다.</p>",
  others: {
    A: "클라이언트마다 전후처리를 따로 구현하면 구현이 어긋나 학습-서빙 스큐가 생기고, 모델을 바꿀 때마다 모든 앱을 고쳐야 합니다.",
    C: "온라인 추론은 요청이 실행 시점에 들어오므로 BigQuery 예약 쿼리 같은 사전 배치로는 전처리할 수 없습니다."
  },
  rules: [
    ["여러 클라이언트가 쓰는 모델의 전처리·후처리", "둘 다 서빙 측(CPR·커스텀 컨테이너)"],
    ["Python으로 전후처리만 간단히 추가", "Custom Prediction Routine"],
    ["다른 언어·서버, 세밀한 제어", "커스텀 컨테이너(Q26)"],
    ["전처리를 모델과 한 몸으로", "모델 그래프에 포함 / BigQuery ML TRANSFORM(Q2)"],
    ["일부만 클라이언트로 분산", "로직 어긋남·동시 수정 필요(오답)"]
  ],
  oneLine: "여러 클라이언트가 쓰는 모델의 전처리·후처리는 둘 다 서빙 측에 넣어 모델과 같은 버전으로 관리한다.",
  tip: "판단 질문: “이 로직은 모델이 바뀌면 같이 바뀌는가?” → 예(토큰화·정규화·라벨 매핑·임곗값)면 서빙 측. 순수 UI 표시(번역 문구·색상)만 클라이언트. CPR은 <code>Predictor</code> 클래스를 쓰고 <code>LocalModel.build_cpr_model()</code>로 컨테이너를 만들어 Model Registry에 올립니다."
},
{
  id: 34,
  title: "이미지 분류 온라인 추론 p99 지연이 목표의 2배, 사용률 30%·큐잉 없음, 정확도 저하 최소 → 양자화 + GPU 할당 (2개 선택)",
  added: "2026-12-03",
  tags: ["양자화", "GPU", "지연 시간", "하드웨어 선택", "모델 경량화", "레플리카"],
  mine: "BE",
  correct: "DE",
  section: "4.2",
  freq: "high",
  freqNote: "시험 가이드 4.2 “適切なハードウェア（CPU、GPU、TPU、エッジなど）の選択”과 “本番環境でのトレーニングとサービングのための ML モデルのチューニング”에 해당합니다. <b>“사용률 낮음·큐잉 없음인데 느림 = 1건 계산이 무거움 → 경량화·가속기”</b>라는 진단형 문제입니다.",
  question: {
    en: "深層学習の画像分類モデルをオンライン推論にデプロイしたところ、p99 レイテンシが目標の 2 倍になりました。レプリカあたりの使用率は 30% 程度で、リクエストのキューイングは発生していません。精度の低下は最小限に抑えつつ、レイテンシを改善したいと考えています。有効な対策として適切なものを 2 つ選んでください。",
    ko: "딥러닝 이미지 분류 모델을 온라인 추론에 배포했더니, p99 지연 시간이 목표의 2배가 되었습니다. 레플리카당 사용률은 30% 정도이고, 요청 큐잉은 발생하지 않고 있습니다. 정확도 저하는 최소한으로 억제하면서, 지연 시간을 개선하고 싶습니다. 유효한 대책으로 적절한 것을 2개 고르세요."
  },
  options: {
    A: { en: "最大レプリカ数を増やす", ko: "최대 레플리카 수를 늘린다" },
    B: { en: "入力画像の解像度を上げて特徴を増やす", ko: "입력 이미지의 해상도를 높여 특징을 늘린다" },
    C: { en: "モデルのレイヤー数を増やして表現力を高める", ko: "모델의 레이어 수를 늘려 표현력을 높인다" },
    D: { en: "モデルの量子化を行い、推論時の計算精度を下げる", ko: "모델 양자화를 수행해, 추론 시의 계산 정밀도를 낮춘다" },
    E: { en: "推論に GPU を割り当て、アクセラレータで処理する", ko: "추론에 GPU를 할당해, 가속기로 처리한다" }
  },
  explanation: {
    A: { en: "レプリカの追加はスループットと待ち行列の解消には効きますが、1 リクエストあたりの処理時間そのものは短くなりません。", ko: "레플리카 추가는 처리량과 대기열 해소에는 효과가 있지만, 요청 1건당 처리 시간 자체는 짧아지지 않습니다." },
    B: { en: "入力サイズを大きくすると計算量が増え、レイテンシはむしろ悪化します。", ko: "입력 크기를 키우면 계산량이 늘어, 지연 시간은 오히려 악화됩니다." },
    C: { en: "モデルを大きくすると推論の計算量が増え、レイテンシは悪化します。", ko: "모델을 크게 하면 추론 계산량이 늘어, 지연 시간은 악화됩니다." },
    D: { en: "正解です。量子化は重みと演算の精度を下げてモデルを軽量化する手法で、精度の低下を小さく保ちながら推論を高速化できます。", ko: "정답입니다. 양자화는 가중치와 연산의 정밀도를 낮춰 모델을 경량화하는 기법으로, 정확도 저하를 작게 유지하면서 추론을 고속화할 수 있습니다." },
    E: { en: "正解です。深層学習の推論は GPU による並列処理で大きく高速化でき、レイテンシの改善に直接効きます。", ko: "정답입니다. 딥러닝 추론은 GPU에 의한 병렬 처리로 크게 고속화할 수 있어, 지연 시간 개선에 직접 효과가 있습니다." }
  },
  explanationAll: {
    en: "1 リクエストあたりの推論時間を短縮するには、モデル自体を軽量化するか、計算を高速なハードウェアで実行するかのいずれかが有効です。量子化は精度の低下を抑えつつ計算量とメモリ帯域を削減し、GPU の割り当ては行列演算を並列化してレイテンシを下げます。レプリカ数の増加はスループット面の対策で、単一リクエストの処理時間は変わりません。解像度やレイヤー数を増やす選択肢はいずれも計算量を増やす方向です。",
    ko: "요청 1건당 추론 시간을 단축하려면, 모델 자체를 경량화하거나, 계산을 고속 하드웨어로 실행하거나 둘 중 하나가 유효합니다. 양자화는 정확도 저하를 억제하면서 계산량과 메모리 대역폭을 줄이고, GPU 할당은 행렬 연산을 병렬화해 지연 시간을 낮춥니다. 레플리카 수 증가는 처리량 측면의 대책으로, 단일 요청의 처리 시간은 바뀌지 않습니다. 해상도나 레이어 수를 늘리는 선택지는 모두 계산량을 늘리는 방향입니다."
  },
  refs: [],
  keywords: [
    ["使用率は 30% 程度・キューイングは発生していません", "자원 부족이 아님 → <mark>처리량 대책 무효</mark>", "A 제외"],
    ["p99 レイテンシが目標の 2 倍", "요청 1건 처리 시간을 줄여야 함", "—"],
    ["解像度を上げる / レイヤー数を増やす", "계산량 증가 → 지연 악화", "B·C 제외"],
    ["精度の低下は最小限", "정확도를 조금만 희생하는 경량화 = <mark>양자화</mark>", "D"],
    ["GPU・アクセラレータ", "행렬 연산 병렬화로 1건 시간 단축", "E"]
  ],
  keywordNote: "일본어 표기: 量子化 = quantization, 計算精度 = 계산 정밀도, 軽量化 = 경량화, アクセラレータ = accelerator, キューイング / 待ち行列 = queuing / queue, 使用率 = utilization, スループット = throughput, メモリ帯域 = memory bandwidth, 表現力 = 표현력, 解像度 = 해상도.",
  whyWrong: "<p>E(GPU)는 맞혔고, B(해상도 올리기)가 틀렸습니다. B는 “특징을 늘리면 모델이 더 잘 판단해 빨라진다”처럼 읽혔을 수 있지만, <b>입력이 커지면 계산량이 늘어</b> 지연은 오히려 나빠집니다(해상도 2배 → 픽셀 4배).</p>\n<p>이 문제는 <mark>지연을 줄이는 방향 = 계산을 줄이거나(모델 경량화) 계산을 빠르게(가속기)</mark> 두 가지뿐이라는 걸 묻습니다. B·C는 둘 다 계산을 <b>늘리는</b> 방향이라 함께 제외해야 했습니다. 남은 A·D·E 중 A는 아래 진단 조건으로 제외되어 D(양자화)가 두 번째 답입니다.</p>",
  whyRight: "<p>먼저 <mark>진단 조건</mark>을 읽어야 합니다: 사용률 30%, 큐잉 없음 = 자원이 모자라 기다리는 게 아니라 <b>요청 1건 처리 자체가 느림</b>. 따라서 레플리카(처리량) 대책이 아니라 1건당 시간을 줄이는 대책이 필요합니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>증상</th><th>원인</th><th>대책</th></tr></thead><tbody>\n<tr><td>사용률 높음 + 큐잉 발생</td><td>처리량 부족</td><td>레플리카·자동 스케일링(Q30)</td></tr>\n<tr><td><b>사용률 낮음 + 큐잉 없음 + 지연 높음</b></td><td>1건 계산이 무거움</td><td><mark>양자화</mark>(모델 경량화) / <mark>GPU</mark>(가속기)</td></tr>\n</tbody></table></div>\n<ul><li><b>양자화(quantization)</b>: 가중치·연산을 float32 → float16·int8로 낮춰 계산량·메모리 대역을 줄임. 정확도 저하는 보통 작음(“精度の低下は最小限” 조건 충족)</li>\n<li><b>GPU</b>: 딥러닝의 행렬 연산을 병렬로 처리해 1건당 시간을 크게 줄임</li></ul>",
  others: {
    A: "레플리카를 늘리면 동시에 처리할 수 있는 양(처리량)과 대기열은 개선되지만, 지금은 사용률 30%·큐잉 없음이라 병목이 아닙니다. 요청 1건의 계산 시간은 그대로입니다.",
    B: "입력 해상도를 올리면 픽셀 수가 늘어 계산량이 커지고 지연이 더 나빠집니다.",
    C: "레이어를 늘리면 표현력은 오르지만 추론 계산량이 늘어 지연이 악화됩니다(정확도 개선 대책이지 지연 대책이 아님)."
  },
  rules: [
    ["사용률 높음 + 큐잉 발생 + 지연 증가", "레플리카 증가·자동 스케일링(처리량 대책)"],
    ["사용률 낮음 + 큐잉 없음 + 지연 높음", "1건 계산 단축: 양자화·GPU"],
    ["정확도 저하 최소로 모델 가볍게", "양자화(float16·int8), 증류·가지치기도 같은 계열"],
    ["딥러닝 추론 가속", "GPU(또는 TPU) 할당"],
    ["입력·모델을 크게", "계산량 증가 → 지연 악화(오답)"]
  ],
  oneLine: "자원은 남는데(큐잉 없음) 지연이 높으면 1건 계산이 무거운 것이므로, 레플리카가 아니라 양자화(경량화)나 GPU(가속기)로 줄인다.",
  tip: "지연 문제는 먼저 <b>사용률·큐잉</b>으로 진단합니다: 높음 → 스케일 아웃(Q30), 낮음 → 경량화·가속기(Q34). 모델 경량화 3종: <b>양자화</b>(정밀도 낮춤), <b>지식 증류</b>(작은 학생 모델), <b>가지치기</b>(pruning, 불필요한 가중치 제거). GPU 서빙 시 자동 스케일링 지표는 GPU 듀티 사이클로 설정합니다."
},
{
  id: 35,
  title: "PyTorch·XGBoost 모델, 표준 버전 + 전후처리 없음, 배포 작업 최소 → 프레임워크·버전에 맞는 사전 빌드 컨테이너 지정",
  added: "2026-12-03",
  tags: ["사전 빌드 컨테이너", "커스텀 컨테이너", "PyTorch", "XGBoost", "Agent Platform Inference"],
  mine: "A",
  correct: "A",
  guess: true,
  section: "4.1",
  freq: "high",
  freqNote: "시험 가이드 4.1 “ビルド済みコンテナとカスタム コンテナを使用した、さまざまなフレームワーク（PyTorch、XGBoost など）のモデルのパッケージ化とサービング”에 PyTorch·XGBoost까지 그대로 나옵니다. <b>“표준 + 전후처리 없음 = 사전 빌드, 그 외 = 커스텀”</b> 구분은 Q26·Q33과 함께 반드시 나오는 패턴입니다.",
  question: {
    en: "ML チームが、PyTorch でトレーニングしたモデルと XGBoost でトレーニングしたモデルの両方を Agent Platform Inference にデプロイします。どちらも標準的なフレームワークのバージョンを使っており、独自の前後処理は不要です。デプロイ作業を最小限にする方法はどれですか。",
    ko: "ML 팀이 PyTorch로 학습한 모델과 XGBoost로 학습한 모델 양쪽을 Agent Platform Inference에 배포합니다. 둘 다 표준적인 프레임워크 버전을 사용하고 있고, 독자적인 전후처리는 필요 없습니다. 배포 작업을 최소한으로 하는 방법은 무엇입니까?"
  },
  options: {
    A: { en: "フレームワークとバージョンに対応する事前ビルド コンテナを指定してモデルをデプロイする", ko: "프레임워크와 버전에 대응하는 사전 빌드 컨테이너를 지정해 모델을 배포한다" },
    B: { en: "それぞれ専用の Dockerfile を書き、カスタム コンテナをビルドしてデプロイする", ko: "각각 전용 Dockerfile을 작성해, 커스텀 컨테이너를 빌드해서 배포한다" },
    C: { en: "両方のモデルを ONNX に変換してから単一のコンテナにまとめる", ko: "두 모델을 모두 ONNX로 변환한 뒤 단일 컨테이너로 묶는다" },
    D: { en: "GKE にモデル サーバーを自前で構築して両モデルをホストする", ko: "GKE에 모델 서버를 직접 구축해 두 모델을 호스팅한다" }
  },
  explanation: {
    A: { en: "正解です。標準的なフレームワークとバージョンを使い独自ロジックが不要な場合は、用意されている事前ビルド コンテナを指定するだけでデプロイできます。", ko: "정답입니다. 표준적인 프레임워크와 버전을 사용하고 독자 로직이 필요 없는 경우에는, 준비된 사전 빌드 컨테이너를 지정하기만 하면 배포할 수 있습니다." },
    B: { en: "独自の前後処理が不要なら、コンテナを自作する必要はありません。ビルドと保守の手間が増えるだけです。", ko: "독자적인 전후처리가 필요 없다면, 컨테이너를 직접 만들 필요는 없습니다. 빌드와 유지보수 수고가 늘어날 뿐입니다." },
    C: { en: "変換作業と互換性の検証という余計な工程が加わり、デプロイ作業を最小化するという目的に反します。", ko: "변환 작업과 호환성 검증이라는 불필요한 공정이 더해져, 배포 작업을 최소화한다는 목적에 반합니다." },
    D: { en: "クラスタの構築と運用という最も重い選択肢で、要件に対して過剰です。", ko: "클러스터 구축과 운영이라는 가장 무거운 선택지로, 요건에 비해 과합니다." }
  },
  explanationAll: {
    en: "Agent Platform Inference は、主要なフレームワークとそのバージョンに対応した事前ビルド コンテナを提供しています。標準的なフレームワークを使っていて独自の前後処理が不要なら、各フレームワークが求める形式（PyTorch は TorchServe のアーカイブ、XGBoost は model.bst や model.joblib など）で成果物を保存し、対応する事前ビルド コンテナを指定するだけでデプロイでき、コンテナの作成と保守が不要になります。カスタム コンテナが必要になるのは、独自ロジックや非標準の依存関係がある場合です。",
    ko: "Agent Platform Inference는 주요 프레임워크와 그 버전에 대응한 사전 빌드 컨테이너를 제공하고 있습니다. 표준적인 프레임워크를 사용하고 있고 독자적인 전후처리가 필요 없다면, 각 프레임워크가 요구하는 형식(PyTorch는 TorchServe 아카이브, XGBoost는 model.bst나 model.joblib 등)으로 산출물을 저장하고, 대응하는 사전 빌드 컨테이너를 지정하기만 하면 배포할 수 있어, 컨테이너 작성과 유지보수가 필요 없어집니다. 커스텀 컨테이너가 필요해지는 것은 독자 로직이나 비표준 의존 관계가 있는 경우입니다."
  },
  refs: [],
  keywords: [
    ["標準的なフレームワークのバージョン", "사전 빌드 컨테이너가 지원하는 범위", "A"],
    ["独自の前後処理は不要", "커스텀 코드가 없음 → <mark>컨테이너 자작 불필요</mark>", "B 제외"],
    ["デプロイ作業を最小限", "변환·클러스터 구축 같은 추가 작업 금지", "C·D 제외"],
    ["事前ビルド コンテナを指定", "모델 파일 + 컨테이너 URI 지정만으로 배포", "A가 정답"]
  ],
  keywordNote: "일본어 표기: 事前ビルド コンテナ = prebuilt container(문제집 표기, 가이드는 ビルド済みコンテナ), カスタム コンテナ = custom container, 前後処理 = 전후처리, 成果物 = 산출물(모델 파일), 依存関係 = 의존 관계, 保守 = 유지보수, 自前で構築 = 직접 구축.",
  whyWrong: "",
  whyRight: "<p>조건 두 개가 답을 정합니다: <mark>標準的なフレームワークのバージョン</mark> + <mark>独自の前後処理は不要</mark> → 컨테이너를 만들 이유가 없으므로 <b>사전 빌드 컨테이너</b>.</p>\n<div class=\"tbl\"><table><thead><tr><th>프레임워크</th><th>저장 형식(Cloud Storage)</th></tr></thead><tbody>\n<tr><td>TensorFlow</td><td>SavedModel</td></tr>\n<tr><td>PyTorch</td><td>TorchServe 아카이브(<code>model.mar</code>)</td></tr>\n<tr><td>XGBoost</td><td><code>model.bst</code> / <code>model.joblib</code> / <code>model.pkl</code></td></tr>\n<tr><td>scikit-learn</td><td><code>model.joblib</code> / <code>model.pkl</code></td></tr>\n</tbody></table></div>\n<p>모델 파일을 이 형식으로 Cloud Storage에 두고, Model Registry에 올릴 때 해당 프레임워크·버전의 사전 빌드 컨테이너 URI를 지정하면 끝입니다. 두 모델은 각자의 사전 빌드 컨테이너로 따로 배포합니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>상황</th><th>선택</th></tr></thead><tbody>\n<tr><td>표준 프레임워크·버전 + 전후처리 없음</td><td><mark>사전 빌드 컨테이너</mark>(Q35)</td></tr>\n<tr><td>Python 전후처리만 추가</td><td>Custom Prediction Routine(Q33)</td></tr>\n<tr><td>미지원 프레임워크·비표준 의존성·자체 서버</td><td>커스텀 컨테이너(Q26)</td></tr>\n</tbody></table></div>",
  others: {
    B: "전후처리가 없으면 Dockerfile·HTTP 서버(헬스·예측 경로, Q26)를 직접 만들 이유가 없습니다. 빌드·이미지 보안 패치 같은 유지보수만 늘어납니다.",
    C: "ONNX 변환은 변환·호환성 검증이라는 추가 작업이 생기고, 두 모델을 한 컨테이너에 묶는 것도 직접 만들어야 합니다. “작업 최소”에 반합니다.",
    D: "GKE에 모델 서버를 직접 구축·운영하는 건 가장 무거운 선택지입니다. 관리형 서빙으로 충분할 때는 과합니다."
  },
  rules: [
    ["표준 프레임워크·버전 + 전후처리 없음", "사전 빌드 컨테이너"],
    ["Python 전후처리 추가", "Custom Prediction Routine(Q33)"],
    ["미지원 프레임워크·비표준 의존성·자체 HTTP 서버", "커스텀 컨테이너(Q26)"],
    ["“배포 작업 최소”인데 변환·클러스터 구축", "과한 작업(오답)"]
  ],
  oneLine: "표준 프레임워크 모델이고 독자 전후처리가 없으면, 사전 빌드 컨테이너를 지정해 배포하는 것이 가장 적은 작업이다.",
  tip: "서빙 컨테이너 선택은 <b>“커스텀 코드가 얼마나 필요한가”</b> 한 축입니다: 없음 → 사전 빌드 / Python 전후처리 → CPR / 그 이상 → 커스텀 컨테이너. 사전 빌드 컨테이너는 TensorFlow, PyTorch, XGBoost, scikit-learn을 지원하며, 각 형식(SavedModel, model.mar, model.bst·joblib·pkl)으로 저장해야 인식됩니다."
},
{
  id: 36,
  title: "KFP SDK로 정의한 매주 재학습 파이프라인을 서버리스로, 클러스터 관리 회피 → Agent Platform Pipelines",
  added: "2026-12-03",
  tags: ["Agent Platform Pipelines", "KFP SDK", "Kubeflow Pipelines", "서버리스", "재학습", "ML Metadata"],
  mine: "D",
  correct: "D",
  section: ["5.1","5.2"],
  freq: "high",
  freqNote: "시험 가이드 5.1 “パイプラインの構築とオーケストレーション（Agent Platform Pipelines、…）”에 이름이 직접 나오고, 5.2 재학습 자동화와도 이어집니다. <b>“KFP·TFX + 서버리스·클러스터 관리 없음” = Agent Platform Pipelines</b>, “기존 GKE에서 Kubeflow 운영”(Q22)과의 구분이 핵심입니다.",
  question: {
    en: "ML チームが、毎週の再トレーニング パイプラインを構築します。パイプラインは KFP SDK で定義したコンポーネントで構成され、Google Cloud 上でサーバーレスに実行したいと考えています。クラスタの管理は避けたいです。最も適したオーケストレーターはどれですか。",
    ko: "ML 팀이 매주 재학습 파이프라인을 구축합니다. 파이프라인은 KFP SDK로 정의한 컴포넌트로 구성되며, Google Cloud에서 서버리스로 실행하고 싶습니다. 클러스터 관리는 피하고 싶습니다. 가장 적합한 오케스트레이터는 무엇입니까?"
  },
  options: {
    A: { en: "GKE に Kubeflow Pipelines を自前でインストールして実行する", ko: "GKE에 Kubeflow Pipelines를 직접 설치해 실행한다" },
    B: { en: "Cloud Scheduler から Cloud Run ジョブを毎週起動して 1 つのスクリプトで全処理を行う", ko: "Cloud Scheduler에서 Cloud Run 작업을 매주 기동해 하나의 스크립트로 모든 처리를 수행한다" },
    C: { en: "Compute Engine の VM で cron を設定してスクリプトを実行する", ko: "Compute Engine VM에 cron을 설정해 스크립트를 실행한다" },
    D: { en: "Agent Platform Pipelines でパイプラインを実行する", ko: "Agent Platform Pipelines에서 파이프라인을 실행한다" }
  },
  explanation: {
    A: { en: "実行は可能ですが、クラスタの構築・アップグレード・スケーリングという管理負担が発生し、クラスタ管理を避けたいという要件に反します。", ko: "실행은 가능하지만, 클러스터 구축·업그레이드·스케일링이라는 관리 부담이 발생해, 클러스터 관리를 피하고 싶다는 요건에 반합니다." },
    B: { en: "単一スクリプトではコンポーネントごとの成果物管理、キャッシュ、リネージ追跡といったパイプラインの利点が失われます。", ko: "단일 스크립트로는 컴포넌트별 산출물 관리, 캐시, 리니지 추적 같은 파이프라인의 이점을 잃습니다." },
    C: { en: "VM の管理が必要になるうえ、パイプラインとしての可観測性や再実行性が得られません。", ko: "VM 관리가 필요해지는 데다, 파이프라인으로서의 관측 가능성이나 재실행성을 얻을 수 없습니다." },
    D: { en: "正解です。KFP SDK で定義したパイプラインをサーバーレスで実行でき、クラスタのプロビジョニングや管理が不要です。", ko: "정답입니다. KFP SDK로 정의한 파이프라인을 서버리스로 실행할 수 있고, 클러스터 프로비저닝이나 관리가 필요 없습니다." }
  },
  explanationAll: {
    en: "Agent Platform Pipelines（旧 Vertex AI Pipelines）は KFP SDK（および TFX）で定義したパイプラインをサーバーレスで実行するマネージド サービスで、クラスタの管理が不要です。実行ごとにアーティファクトのリネージが Agent Platform ML Metadata に記録され、コンポーネント単位のキャッシュも利用できます。GKE 上への自前構築はクラスタ管理の負担が残り、単一スクリプト化はパイプラインの利点を失います。",
    ko: "Agent Platform Pipelines(옛 Vertex AI Pipelines)는 KFP SDK(및 TFX)로 정의한 파이프라인을 서버리스로 실행하는 관리형 서비스로, 클러스터 관리가 필요 없습니다. 실행마다 아티팩트의 리니지가 Agent Platform ML Metadata에 기록되고, 컴포넌트 단위 캐시도 이용할 수 있습니다. GKE 위에 직접 구축하는 것은 클러스터 관리 부담이 남고, 단일 스크립트화는 파이프라인의 이점을 잃습니다."
  },
  refs: [],
  concepts: "<p><b>KFP SDK</b> = <mark>Kubeflow Pipelines SDK</mark>. ML 파이프라인(데이터 준비 → 학습 → 평가 → 배포 같은 단계의 연결)을 <b>Python 코드로 정의</b>하는 오픈소스 라이브러리입니다(<code>pip install kfp</code>). 원래 Kubernetes 위의 Kubeflow용으로 만들어졌지만, 지금은 <b>정의(SDK)와 실행 환경이 분리</b>되어 있어 같은 코드를 Agent Platform Pipelines(서버리스)에서도 돌릴 수 있습니다.</p>\n<h4>코드로 보면</h4>\n<pre><code>from kfp import dsl, compiler\n\n@dsl.component(base_image=\"python:3.11\")      # ① 컴포넌트 = 단계 1개(각자 컨테이너에서 실행)\ndef preprocess(src: str, out: dsl.Output[dsl.Dataset]):\n    ...  # 전처리 후 out.path에 저장\n\n@dsl.component\ndef train(data: dsl.Input[dsl.Dataset], model: dsl.Output[dsl.Model]):\n    ...\n\n@dsl.pipeline(name=\"weekly-retrain\")           # ② 파이프라인 = 컴포넌트를 잇는 함수\ndef pipeline(src: str):\n    p = preprocess(src=src)\n    train(data=p.outputs[\"out\"])                  # 출력 → 입력으로 연결(실행 순서 자동 결정)\n\ncompiler.Compiler().compile(pipeline, \"pipeline.yaml\")   # ③ YAML로 컴파일\n\n# ④ Agent Platform Pipelines에 제출(서버리스 실행)\nfrom google.cloud import aiplatform\naiplatform.PipelineJob(display_name=\"weekly-retrain\",\n    template_path=\"pipeline.yaml\", parameter_values={\"src\": \"gs://...\"}).submit()</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>용어</th><th>뜻</th></tr></thead><tbody>\n<tr><td>컴포넌트(component)</td><td>파이프라인의 단계 1개. <code>@dsl.component</code> 함수(가벼운 Python 컴포넌트) 또는 컨테이너 이미지. 단계마다 <b>별도 컨테이너</b>에서 실행</td></tr>\n<tr><td>파이프라인(pipeline)</td><td>컴포넌트를 입출력으로 연결한 흐름(DAG, 방향성 비순환 그래프). <code>@dsl.pipeline</code></td></tr>\n<tr><td>아티팩트(artifact)</td><td>단계 사이에 넘기는 산출물(Dataset·Model·Metrics). Cloud Storage에 저장되고 <b>ML Metadata에 리니지</b>가 기록됨(Q13)</td></tr>\n<tr><td>컴파일 → YAML</td><td>Python 정의를 실행 환경 중립적인 YAML로 변환. 이 YAML을 Artifact Registry에 템플릿으로 올려 재사용 가능</td></tr>\n<tr><td>캐시(caching)</td><td>입력이 같은 단계는 이전 결과를 재사용 → 실패한 단계부터 빠르게 재실행</td></tr>\n<tr><td>Google Cloud Pipeline Components(GCPC)</td><td>BigQuery·커스텀 학습·엔드포인트 배포 등을 단계로 쓰게 해 주는 Google 제공 컴포넌트 모음</td></tr>\n</tbody></table></div>\n<h4>KFP SDK로 정의한 파이프라인을 어디서 돌리나</h4>\n<div class=\"tbl\"><table><thead><tr><th>실행 환경</th><th>관리 부담</th><th>맞는 상황</th></tr></thead><tbody>\n<tr><td><mark>Agent Platform Pipelines</mark>(옛 Vertex AI Pipelines)</td><td>없음(서버리스, 실행한 만큼 과금)</td><td>클러스터 관리를 피하고 싶음. <b>이 문제의 정답</b></td></tr>\n<tr><td>GKE + Kubeflow Pipelines 직접 설치</td><td>높음(클러스터 구축·업그레이드·확장)</td><td>이미 GKE·Kubeflow를 운영 중이고 자원을 공유해야 할 때(Q22)</td></tr>\n</tbody></table></div>\n<p><b>헷갈리는 이름 정리</b>: <b>Kubeflow</b> = Kubernetes용 ML 플랫폼 전체(노트북·학습·서빙 포함) / <b>Kubeflow Pipelines(KFP)</b> = 그중 파이프라인 부분 / <b>KFP SDK</b> = 파이프라인을 정의하는 Python 라이브러리 / <b>TFX</b> = TensorFlow 전용 파이프라인 프레임워크(역시 Agent Platform Pipelines에서 실행 가능) / <b>Airflow</b> = 범용 작업 스케줄러(ML 전용 아님, 아티팩트·리니지 관리 없음).</p>",
  keywords: [
    ["KFP SDK で定義したコンポーネント", "Kubeflow Pipelines 형식의 파이프라인 → KFP 실행 환경 필요", "B·C 약화"],
    ["サーバーレスに実行", "인프라 없이 실행 = <mark>관리형 Pipelines</mark>", "C 제외"],
    ["クラスタの管理は避けたい", "GKE에 Kubeflow 직접 설치는 클러스터 운영 필요", "A 제외"],
    ["1 つのスクリプトで全処理", "단계별 아티팩트·캐시·리니지를 잃음", "B 제외"],
    ["Agent Platform Pipelines", "KFP·TFX 파이프라인의 서버리스 실행", "D가 정답"]
  ],
  keywordNote: "일본어 표기: KFP SDK = Kubeflow Pipelines SDK(영어 그대로), オーケストレーター = orchestrator, コンポーネント = component, サーバーレス = serverless, クラスタの管理 = 클러스터 관리, プロビジョニング = provisioning, キャッシュ = cache, リネージ = lineage, 可観測性 = observability(관측 가능성), 再実行性 = 재실행성. 문제집 표기 “Agent Platform Pipelines（旧 Vertex AI Pipelines）”.",
  whyWrong: "",
  whyRight: "<p>조건 세 개: <mark>KFP SDK로 정의</mark> + <mark>서버리스</mark> + <mark>클러스터 관리 회피</mark> → KFP 파이프라인을 서버리스로 실행하는 관리형 서비스 = <b>Agent Platform Pipelines</b>.</p>\n<ul><li>클러스터 프로비저닝·업그레이드·스케일링이 없음(실행한 단계만큼 과금)</li>\n<li>단계별 아티팩트가 Cloud Storage에 저장되고 <b>리니지가 ML Metadata에 자동 기록</b></li>\n<li>컴포넌트 단위 <b>캐시</b>로 실패한 단계부터 재실행</li>\n<li>주기 실행은 Pipelines의 <b>스케줄러 API</b>(또는 Cloud Scheduler)로 매주 실행</li></ul>",
  others: {
    A: "GKE에 Kubeflow Pipelines를 직접 설치해도 같은 KFP 코드를 돌릴 수 있지만, 클러스터 구축·업그레이드·확장 부담이 남아 “클러스터 관리 회피”에 반합니다. 이미 GKE를 운영 중이고 자원을 공유해야 할 때만(Q22) 맞습니다.",
    B: "Cloud Scheduler + Cloud Run 작업은 서버리스지만, 하나의 스크립트로 다 하면 단계별 아티팩트 관리·캐시·리니지 같은 파이프라인 이점을 잃고 KFP 정의도 쓰지 못합니다.",
    C: "VM + cron은 VM 관리가 필요하고 서버리스도 아니며, 단계별 관측·재실행이 안 됩니다."
  },
  rules: [
    ["KFP·TFX 파이프라인 + 서버리스·클러스터 관리 없음", "Agent Platform Pipelines"],
    ["이미 GKE에서 Kubeflow 운영 + 자원 공유(Q22)", "GKE의 Kubeflow Pipelines"],
    ["ML 외 작업까지 포함한 범용 워크플로 스케줄링", "Managed Service for Apache Airflow"],
    ["기존 Ray 코드로 분산 계산(Q25)", "Ray on Agent Platform"],
    ["단일 스크립트·VM cron", "파이프라인 이점(캐시·리니지) 상실(오답)"]
  ],
  oneLine: "KFP SDK로 정의한 ML 파이프라인을 클러스터 관리 없이 서버리스로 돌리려면 Agent Platform Pipelines에서 실행한다.",
  tip: "오케스트레이터 구분: <b>Agent Platform Pipelines</b> = ML 파이프라인(KFP·TFX), 서버리스, 아티팩트·리니지 자동 기록 / <b>Airflow</b> = 범용 작업 흐름(ETL + 여러 서비스 호출) / <b>Kubeflow on GKE</b> = 기존 GKE 자산 활용. 재학습 주기 실행은 Pipelines 스케줄 기능이나 Cloud Scheduler, 데이터 도착·드리프트 같은 이벤트 기반이면 Pub/Sub·Eventarc로 파이프라인을 트리거합니다."
},
{
  id: 37,
  title: "이미 Airflow DAG로 ETL 다수 운영 + ML 재학습도 같은 흐름에, 기존 오퍼레이터·노하우 활용 → Managed Service for Apache Airflow DAG에 ML 태스크 추가",
  added: "2026-12-03",
  tags: ["Managed Service for Apache Airflow", "Cloud Composer", "DAG", "오케스트레이션", "재학습", "기존 자산"],
  mine: "D",
  correct: "D",
  section: ["5.1","5.2"],
  freq: "high",
  freqNote: "시험 가이드 5.1에 Agent Platform Pipelines와 나란히 “Managed Service for Apache Airflow”가 이름으로 나옵니다. <b>“기존 Airflow 자산 = Airflow, 새 ML 파이프라인·서버리스 = Pipelines”</b> 구분은 Q36과 짝으로 나오는 패턴입니다.",
  question: {
    en: "データ エンジニアリング チームが既に Apache Airflow の DAG で ETL ワークフローを多数運用しており、ML の再トレーニングもその一連の流れの中に組み込みたいと考えています。既存のオペレーターと運用ノウハウを活かしたいです。最も適した選択肢はどれですか。",
    ko: "데이터 엔지니어링 팀이 이미 Apache Airflow의 DAG로 ETL 워크플로를 다수 운영하고 있으며, ML 재학습도 그 일련의 흐름 안에 포함하고 싶어 합니다. 기존 오퍼레이터와 운영 노하우를 활용하고 싶습니다. 가장 적합한 선택지는 무엇입니까?"
  },
  options: {
    A: { en: "既存のすべての DAG を KFP SDK のパイプライン定義として書き換える", ko: "기존의 모든 DAG를 KFP SDK 파이프라인 정의로 다시 작성한다" },
    B: { en: "Cloud Scheduler と Pub/Sub で DAG 相当のタスク間の依存関係とリトライを自前で実装する", ko: "Cloud Scheduler와 Pub/Sub으로 DAG에 해당하는 태스크 간 의존 관계와 재시도를 직접 구현한다" },
    C: { en: "Dataflow のパイプラインとして ETL と ML の処理を一体で実装し直す", ko: "Dataflow 파이프라인으로 ETL과 ML 처리를 일체로 다시 구현한다" },
    D: { en: "Managed Service for Apache Airflow の DAG に ML のタスクを追加する", ko: "Managed Service for Apache Airflow의 DAG에 ML 태스크를 추가한다" }
  },
  explanation: {
    A: { en: "既存の ETL 資産をすべて書き直すことになり、運用ノウハウも失われます。移行コストが大きすぎます。", ko: "기존 ETL 자산을 모두 다시 작성하게 되고, 운영 노하우도 잃습니다. 이전 비용이 너무 큽니다." },
    B: { en: "タスク間の依存関係、リトライ、可視化といった Airflow が提供する機能を自作することになり、非効率です。", ko: "태스크 간 의존 관계, 재시도, 시각화 같은 Airflow가 제공하는 기능을 직접 만들게 되어 비효율적입니다." },
    C: { en: "Dataflow はデータ処理の実行基盤であり、異種タスクの依存関係を管理するワークフロー オーケストレーターではありません。", ko: "Dataflow는 데이터 처리 실행 기반이며, 이종 태스크 간 의존 관계를 관리하는 워크플로 오케스트레이터가 아닙니다." },
    D: { en: "正解です。Airflow のマネージド サービスなので既存の DAG とオペレーター、運用ノウハウをそのまま活かしつつ ML タスクを組み込めます。", ko: "정답입니다. Airflow의 관리형 서비스이므로 기존 DAG와 오퍼레이터, 운영 노하우를 그대로 활용하면서 ML 태스크를 포함할 수 있습니다." }
  },
  explanationAll: {
    en: "既に Airflow の DAG 資産と運用ノウハウがある組織では、そのマネージド サービスである Managed Service for Apache Airflow（旧 Cloud Composer）を利用して同じワークフローの中に ML タスクを組み込むのが最も現実的です。公式試験ガイドでも、パイプラインの構築とオーケストレーションの選択肢として Agent Platform Pipelines と並んで Managed Service for Apache Airflow が挙げられています。全面的な書き換えや自前実装は移行コストと運用負荷の面で不利です。",
    ko: "이미 Airflow DAG 자산과 운영 노하우가 있는 조직에서는, 그 관리형 서비스인 Managed Service for Apache Airflow(옛 Cloud Composer)를 이용해 같은 워크플로 안에 ML 태스크를 포함하는 것이 가장 현실적입니다. 공식 시험 가이드에서도 파이프라인 구축과 오케스트레이션의 선택지로 Agent Platform Pipelines와 나란히 Managed Service for Apache Airflow가 거론되고 있습니다. 전면적인 재작성이나 직접 구현은 이전 비용과 운영 부하 면에서 불리합니다."
  },
  refs: [],
  keywords: [
    ["既に Apache Airflow の DAG で ETL ワークフローを多数運用", "기존 자산 = <mark>Airflow</mark>", "A·C 제외(재작성)"],
    ["既存のオペレーターと運用ノウハウを活かしたい", "같은 Airflow를 계속 쓰는 선택지", "B 제외(자작)"],
    ["ML の再トレーニングもその一連の流れの中に", "ETL 다음 단계로 ML 태스크 추가", "D"],
    ["Managed Service for Apache Airflow", "Airflow의 관리형 서비스(옛 Cloud Composer)", "D가 정답"]
  ],
  keywordNote: "일본어 표기: DAG = 영어 그대로(有向非巡回グラフ), オペレーター = operator, 運用ノウハウ = 운영 노하우, 異種タスク = 이종 태스크, リトライ = retry, 可視化 = 시각화, 移行コスト = 이전 비용. 문제집 표기 “Managed Service for Apache Airflow（旧 Cloud Composer）”.",
  whyWrong: "",
  whyRight: "<p>조건: <mark>이미 Airflow DAG를 다수 운영</mark> + <mark>기존 오퍼레이터·운영 노하우 활용</mark> → 같은 Airflow의 관리형 서비스 <b>Managed Service for Apache Airflow</b>(옛 Cloud Composer)에서 기존 DAG에 ML 태스크를 추가.</p>\n<pre><code># 기존 ETL DAG 끝에 ML 재학습 단계를 붙이는 예\netl_task &gt;&gt; RunPipelineJobOperator(          # Agent Platform Pipelines 실행\n    task_id=\"retrain\", template_path=\"gs://.../pipeline.yaml\", ...)\n# 또는 CreateCustomTrainingJobOperator 등 Google 제공 오퍼레이터</code></pre>\n<p>Airflow는 BigQuery·Dataflow·Agent Platform용 Google 오퍼레이터를 이미 갖고 있어, ML 단계도 같은 DAG의 태스크 하나로 넣을 수 있습니다. ML 단계 자체는 Agent Platform Pipelines 파이프라인으로 두고 <b>Airflow가 그걸 호출</b>하는 조합도 흔합니다(전체 흐름은 Airflow, ML 내부는 Pipelines).</p>",
  others: {
    A: "모든 DAG를 KFP로 다시 쓰면 기존 ETL 자산과 운영 노하우를 버리게 되어 이전 비용이 너무 큽니다. KFP(Pipelines)는 <b>새로 만드는 ML 파이프라인</b>에 맞습니다(Q36).",
    B: "Cloud Scheduler + Pub/Sub으로 의존 관계·재시도·시각화를 직접 구현하면 Airflow가 이미 제공하는 기능을 다시 만드는 셈입니다.",
    C: "Dataflow는 데이터 처리 실행 엔진(Beam)이지, 학습·배포 같은 이종 태스크의 순서를 관리하는 워크플로 오케스트레이터가 아닙니다."
  },
  rules: [
    ["기존 Airflow DAG 자산 + ML 단계 추가", "Managed Service for Apache Airflow에 ML 태스크 추가"],
    ["새 ML 파이프라인(KFP·TFX) + 서버리스(Q36)", "Agent Platform Pipelines"],
    ["ETL 전체 흐름 + ML 내부 단계 관리 둘 다", "Airflow가 Pipelines 실행을 호출(조합)"],
    ["대규모 데이터 변환 자체", "Dataflow(오케스트레이터 아님)"],
    ["의존 관계·재시도를 Scheduler·Pub/Sub으로 자작", "비효율(오답)"]
  ],
  oneLine: "이미 Airflow DAG로 워크플로를 운영 중이면 Managed Service for Apache Airflow의 DAG에 ML 태스크를 추가해 기존 자산을 살린다.",
  tip: "오케스트레이터는 <b>“기존 자산”이 먼저</b>입니다: Airflow 자산 → Airflow(Q37), Kubeflow on GKE 자산 → GKE(Q22), Ray 코드 → Ray on Agent Platform(Q25), 아무것도 없는 새 ML 파이프라인 → Agent Platform Pipelines(Q36). Airflow에서 Pipelines를 호출하는 Google 오퍼레이터가 있어 둘을 함께 쓰는 구성도 정답이 될 수 있습니다."
},
{
  id: 38,
  title: "학습은 결측값을 중앙값, 서빙은 0으로 보완 → 정확도 저하(학습-서빙 스큐), 재발 방지 → 학습·서빙 공통 전처리 컴포넌트로 파이프라인에서 일관성 담보",
  added: "2026-12-03",
  tags: ["학습-서빙 스큐", "전처리 일관성", "결측값 보완", "파이프라인 컴포넌트", "TFX Transform", "Feature Store"],
  mine: "A",
  correct: "A",
  section: "5.1",
  freq: "high",
  freqNote: "시험 가이드 5.1 “トレーニングとサービングの間で一貫したデータ前処理の保証”에 그대로 해당합니다. 학습-서빙 스큐는 Q2·Q9·Q28·Q33에 이어 다섯 번째로, PMLE에서 가장 자주 나오는 주제 중 하나입니다.",
  question: {
    en: "本番の推論結果を分析したところ、モデルの予測精度が徐々に低下していました。調査の結果、トレーニング時は欠損値を中央値で補完していたのに対し、サービング側では 0 で補完していたことが判明しました。この問題の再発を防ぐ最も効果的な対策はどれですか。",
    ko: "프로덕션 추론 결과를 분석했더니, 모델의 예측 정확도가 서서히 저하되고 있었습니다. 조사 결과, 학습 시에는 결측값을 중앙값으로 보완했던 데 반해, 서빙 측에서는 0으로 보완하고 있었던 것이 판명되었습니다. 이 문제의 재발을 막는 가장 효과적인 대책은 무엇입니까?"
  },
  options: {
    A: { en: "トレーニングとサービングで共通の前処理コンポーネントを使い、パイプラインで一貫性を担保する", ko: "학습과 서빙에서 공통 전처리 컴포넌트를 사용해, 파이프라인으로 일관성을 담보한다" },
    B: { en: "サービング側の欠損値の補完値を 0 から中央値に修正し、前処理のコードレビューと単体テストを徹底する", ko: "서빙 측 결측값 보완값을 0에서 중앙값으로 수정하고, 전처리 코드 리뷰와 단위 테스트를 철저히 한다" },
    C: { en: "サービング時に欠損値を含むリクエストを検証し、エラーとして拒否する", ko: "서빙 시에 결측값을 포함한 요청을 검증해, 에러로 거부한다" },
    D: { en: "モデルの再トレーニング頻度を上げ、精度の劣化に継続的に追随させる", ko: "모델 재학습 빈도를 높여, 정확도 열화에 지속적으로 따라가게 한다" }
  },
  explanation: {
    A: { en: "正解です。前処理の実装を一箇所に集約して両者が同じコードや変換定義を参照すれば、不一致が構造的に発生しなくなります。", ko: "정답입니다. 전처리 구현을 한곳에 집약해 양쪽이 같은 코드나 변환 정의를 참조하면, 불일치가 구조적으로 발생하지 않게 됩니다." },
    B: { en: "当面の不具合は直りますが、2 箇所に実装が分かれている構造は変わらないため、将来の変更で再びずれる余地が残ります。", ko: "당장의 결함은 고쳐지지만, 두 곳에 구현이 나뉘어 있는 구조는 바뀌지 않으므로, 앞으로의 변경으로 다시 어긋날 여지가 남습니다." },
    C: { en: "実運用では欠損値を含む入力が避けられないことが多く、可用性を損なう対処です。根本原因の解決にもなりません。", ko: "실제 운영에서는 결측값을 포함한 입력을 피할 수 없는 경우가 많아, 가용성을 해치는 대처입니다. 근본 원인의 해결도 되지 않습니다." },
    D: { en: "前処理の不一致は再トレーニングでは解消されません。新しいモデルでも同じスキューが発生します。", ko: "전처리 불일치는 재학습으로는 해소되지 않습니다. 새 모델에서도 같은 스큐가 발생합니다." }
  },
  explanationAll: {
    en: "設問の状況はトレーニング / サービング スキューの典型例です。原因は前処理ロジックが 2 箇所に重複実装されていることなので、共通のコンポーネントや変換定義を両者で共有する構造にするのが根本対策です。パイプライン内で前処理を定義して成果物として保存し、サービング側でも同じ変換を適用する、あるいは Agent Platform Feature Store で特徴量定義を一元化する方法が該当します。値の修正だけでは構造的な再発リスクが残ります。",
    ko: "문제의 상황은 학습 / 서빙 스큐의 전형적인 예입니다. 원인은 전처리 로직이 두 곳에 중복 구현되어 있는 것이므로, 공통 컴포넌트나 변환 정의를 양쪽에서 공유하는 구조로 만드는 것이 근본 대책입니다. 파이프라인 안에서 전처리를 정의해 산출물로 저장하고 서빙 측에서도 같은 변환을 적용하거나, Agent Platform Feature Store로 특징량 정의를 일원화하는 방법이 해당합니다. 값 수정만으로는 구조적인 재발 위험이 남습니다."
  },
  refs: [],
  keywords: [
    ["トレーニング時は中央値、サービング側では 0 で補完", "같은 처리가 두 곳에 따로 구현 = <mark>학습-서빙 스큐</mark>", "—"],
    ["再発を防ぐ", "값 수정이 아니라 <mark>구조(공통화)</mark>를 고쳐야 함", "B 제외"],
    ["欠損値を含むリクエストを拒否", "가용성 저하, 원인 미해결", "C 제외"],
    ["再トレーニング頻度を上げ", "전처리 불일치는 재학습해도 그대로", "D 제외"],
    ["共通の前処理コンポーネント・パイプラインで一貫性", "한 정의를 학습·서빙이 공유", "A가 정답"]
  ],
  keywordNote: "일본어 표기: 欠損値 = missing value(결측값), 中央値 = median, 補完 = imputation(보완·대체), トレーニング / サービング スキュー = training-serving skew(공식 문서 トレーニング サービング スキュー), 一貫性 = consistency, 担保 = 보장, 単体テスト = unit test, 可用性 = availability, 根本原因 = root cause, 変換定義 = 변환 정의.",
  whyWrong: "",
  whyRight: "<p>원인은 “0이냐 중앙값이냐”가 아니라 <mark>전처리 로직이 학습·서빙 두 곳에 따로 구현된 구조</mark>입니다. 질문이 “<b>재발 방지</b>”이므로 값 수정이 아니라 구조를 고쳐야 합니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>공통화 방법</th><th>내용</th></tr></thead><tbody>\n<tr><td>파이프라인의 공통 전처리 컴포넌트</td><td>학습 파이프라인에서 전처리를 컴포넌트로 정의하고 <b>변환 결과(중앙값 같은 통계·변환 그래프)를 아티팩트로 저장</b> → 서빙도 같은 아티팩트 사용(예: TFX Transform이 만든 변환 그래프를 서빙 모델에 포함)</td></tr>\n<tr><td>모델에 전처리 포함</td><td>BigQuery ML <code>TRANSFORM</code>(Q2), TF 전처리 레이어, 서빙 측 CPR(Q33)</td></tr>\n<tr><td>Feature Store</td><td>계산된 특징량을 학습·서빙이 같은 정의로 읽음(Q9·Q28)</td></tr>\n</tbody></table></div>\n<p>중요한 점: 결측값 보완에 쓰는 <b>중앙값은 학습 데이터에서 계산한 값을 저장해 서빙에서 그대로 재사용</b>해야 합니다(서빙 시점 데이터로 다시 계산하면 그것도 스큐).</p>",
  others: {
    B: "당장은 고쳐지지만 학습·서빙에 구현이 두 벌인 구조는 그대로라, 다음에 한쪽만 바꾸면 다시 어긋납니다. 코드 리뷰·단위 테스트는 사람의 주의에 기대는 대책이라 “재발 방지”로는 약합니다.",
    C: "결측값이 있는 입력은 실제 운영에서 피할 수 없는 경우가 많아, 거부하면 서비스 가용성만 떨어지고 원인(이중 구현)은 남습니다.",
    D: "재학습해도 학습은 중앙값, 서빙은 0인 불일치는 그대로라 새 모델에서도 같은 스큐가 생깁니다. 재학습은 데이터·콘셉트 드리프트 대책입니다."
  },
  rules: [
    ["학습·서빙 전처리 불일치(스큐) 재발 방지", "공통 전처리 컴포넌트·변환 정의 공유"],
    ["BigQuery ML 모델의 전처리(Q2)", "TRANSFORM 절"],
    ["여러 클라이언트가 쓰는 모델의 전후처리(Q33)", "서빙 측(CPR·커스텀 컨테이너)에 집약"],
    ["특징량을 학습·서빙에서 같은 정의로(Q9·Q28)", "Feature Store"],
    ["값만 수정·리뷰 강화 / 재학습 / 입력 거부", "구조가 그대로(오답)"]
  ],
  oneLine: "학습과 서빙의 전처리가 어긋난 스큐는 값 수정이나 재학습이 아니라, 같은 전처리 컴포넌트·변환 정의를 양쪽이 공유하도록 구조를 바꿔 재발을 막는다.",
  tip: "스큐 vs 드리프트 구분: <b>스큐</b> = 학습과 서빙의 <b>처리·데이터가 다름</b>(원인이 우리 쪽 구현) → 공통화로 해결, 재학습 무효 / <b>드리프트</b> = 시간이 지나며 <b>실제 데이터 분포가 변함</b> → 모니터링 + 재학습. 문제에 “구현 차이·처리 차이”가 나오면 스큐, “시간이 지나며 분포 변화”면 드리프트입니다. Model Monitoring(6.2)은 둘 다 탐지할 수 있습니다."
},
{
  id: 39,
  title: "계절성·신상품이 많은 수요 예측, 분포 변화에 신속히 추종 + 불필요한 재학습 비용 회피 → Model Monitoring 드리프트 감지 시 재학습 트리거",
  added: "2026-12-03",
  tags: ["재학습 정책", "드리프트", "Model Monitoring", "트리거", "비용 최적화", "Agent Platform Pipelines"],
  mine: "B",
  correct: "B",
  section: "5.2",
  freq: "high",
  freqNote: "시험 가이드 5.2 “適切な再トレーニング ポリシーの決定”에 그대로 해당하고, 6.2 Model Monitoring(드리프트)과 이어집니다. <b>“변화에 빨리 + 비용 최소” = 드리프트 감지 기반 재학습</b>은 CT(Continuous Training, 지속 학습)의 대표 패턴입니다.",
  question: {
    en: "ML チームが再トレーニング ポリシーを検討しています。対象は EC サイトの需要予測モデルで、季節性が強く、新商品の追加も頻繁です。データの分布が変化したときに速やかに追随したい一方、不要な再トレーニングのコストは避けたいです。最も適したポリシーはどれですか。",
    ko: "ML 팀이 재학습 정책을 검토하고 있습니다. 대상은 EC 사이트의 수요 예측 모델로, 계절성이 강하고 신상품 추가도 빈번합니다. 데이터 분포가 변화했을 때 신속하게 따라가고 싶은 한편, 불필요한 재학습 비용은 피하고 싶습니다. 가장 적합한 정책은 무엇입니까?"
  },
  options: {
    A: { en: "毎時間、必ず再トレーニングを実行する", ko: "매시간 반드시 재학습을 실행한다" },
    B: { en: "モデルのモニタリングでドリフトが検知されたときに再トレーニングをトリガーする", ko: "모델 모니터링에서 드리프트가 감지되었을 때 재학습을 트리거한다" },
    C: { en: "精度が低下したという苦情がビジネス部門から来たときに手動で再トレーニングする", ko: "정확도가 저하되었다는 불만이 비즈니스 부문에서 왔을 때 수동으로 재학습한다" },
    D: { en: "モデルを一度トレーニングしたら、新しいアーキテクチャに移行するまで更新しない", ko: "모델을 한 번 학습하면, 새 아키텍처로 이행할 때까지 갱신하지 않는다" }
  },
  explanation: {
    A: { en: "データの変化がなくても再トレーニングが走り、計算コストが無駄になります。頻度も需要予測のユースケースに対して過剰です。", ko: "데이터 변화가 없어도 재학습이 돌아 계산 비용이 낭비됩니다. 빈도도 수요 예측 유스케이스에 비해 과합니다." },
    B: { en: "正解です。入力分布や予測分布の変化を監視し、閾値を超えたときだけ再トレーニングを起動すれば、追随性とコストの両立が図れます。", ko: "정답입니다. 입력 분포나 예측 분포의 변화를 감시하고, 임곗값을 넘었을 때만 재학습을 기동하면 추종성과 비용을 양립할 수 있습니다." },
    C: { en: "問題が顕在化してから対処する後手の運用になり、速やかに追随したいという要件を満たしません。", ko: "문제가 드러난 뒤에 대처하는 뒷북 운영이 되어, 신속하게 따라가고 싶다는 요건을 충족하지 못합니다." },
    D: { en: "データ分布の変化に一切追随できず、予測精度が継続的に劣化します。", ko: "데이터 분포 변화에 전혀 따라가지 못해, 예측 정확도가 계속 열화됩니다." }
  },
  explanationAll: {
    en: "再トレーニングのポリシーは、定期スケジュール、イベント駆動、モニタリング起点のいずれかを基本とします。データ分布の変化に速やかに追随しつつ無駄なコストを避けたい場合は、モデル モニタリングでドリフトを検知し、閾値超過を再トレーニングのトリガーにする方式が適します。過剰な頻度の定期実行はコストの無駄、苦情ベースの手動対応は後手、更新しない運用は劣化を放置します。",
    ko: "재학습 정책은 정기 스케줄, 이벤트 기반, 모니터링 기점 중 하나를 기본으로 합니다. 데이터 분포 변화에 신속하게 따라가면서 불필요한 비용을 피하고 싶은 경우에는, 모델 모니터링으로 드리프트를 감지하고 임곗값 초과를 재학습 트리거로 삼는 방식이 적합합니다. 과도한 빈도의 정기 실행은 비용 낭비, 불만 기반의 수동 대응은 뒷북, 갱신하지 않는 운영은 열화를 방치합니다."
  },
  refs: [],
  keywords: [
    ["季節性が強く、新商品の追加も頻繁", "분포 변화가 <mark>불규칙하게</mark> 일어남", "D 제외"],
    ["分布が変化したときに速やかに追随", "변화를 자동 감지해야 함", "C 제외(뒷북)"],
    ["不要な再トレーニングのコストは避けたい", "변화 없을 때는 돌리지 않음", "A 제외"],
    ["モニタリングでドリフトが検知されたときにトリガー", "변했을 때만 재학습 = 추종성 + 비용", "B가 정답"]
  ],
  keywordNote: "일본어 표기: 再トレーニング ポリシー = retraining policy(가이드 5.2 표기), ドリフト = drift, 検知 = 감지, トリガー = trigger, 追随 = 추종(따라감), 閾値 = threshold(임곗값), 季節性 = seasonality, 需要予測 = demand forecasting, 後手 = 뒷북(사후 대응), 顕在化 = 문제가 드러남, イベント駆動 = event-driven, モニタリング起点 = 모니터링 기점.",
  whyWrong: "",
  whyRight: "<p>요구가 두 개입니다: <mark>분포가 바뀌면 빨리 따라감</mark> + <mark>불필요한 재학습 비용은 피함</mark>. “바뀌었을 때만” 돌리려면 <b>변화를 감지하는 장치</b>가 필요합니다 → Model Monitoring의 드리프트 감지를 트리거로.</p>\n<div class=\"tbl\"><table><thead><tr><th>재학습 정책</th><th>장점</th><th>약점</th><th>맞는 상황</th></tr></thead><tbody>\n<tr><td>정기 스케줄(매주 등)</td><td>단순·예측 가능</td><td>변화 없으면 낭비, 급변에는 늦음</td><td>변화 속도가 일정, 신규 데이터가 주기적으로 쌓임(Q36)</td></tr>\n<tr><td>이벤트 기반</td><td>새 데이터 도착 즉시</td><td>데이터가 와도 분포가 안 바뀌었으면 낭비</td><td>배치 데이터가 비정기적으로 도착</td></tr>\n<tr><td><b>모니터링(드리프트) 기반</b></td><td><mark>변했을 때만</mark> → 추종성 + 비용</td><td>임곗값 설정·모니터링 구성 필요</td><td>분포 변화가 불규칙(계절성·신상품) + 비용 고려. <b>이 문제</b></td></tr>\n</tbody></table></div>\n<p>흐름: Model Monitoring이 입력 특징량·예측 분포를 학습 기준(또는 이전 기간)과 비교 → 거리 지표가 임곗값 초과 → 알림(Cloud Monitoring·Pub/Sub) → Cloud Run functions 등이 <b>Agent Platform Pipelines 재학습 실행</b> → 평가 통과 시 Model Registry 새 버전·배포(Q27·Q32).</p>",
  others: {
    A: "매시간 무조건 재학습하면 변화가 없을 때도 계산 비용이 들고, 수요 예측에는 지나친 빈도입니다. “불필요한 비용 회피”에 반합니다.",
    C: "비즈니스 부문의 불만이 온 뒤 수동 재학습은 문제가 드러난 다음의 뒷북 대응이라 “신속한 추종”을 못 합니다.",
    D: "한 번 학습하고 갱신하지 않으면 계절·신상품 변화에 전혀 따라가지 못해 정확도가 계속 떨어집니다."
  },
  rules: [
    ["분포 변화가 불규칙 + 신속 추종 + 비용 최소", "드리프트 감지 기반 재학습"],
    ["변화 속도가 일정, 데이터가 주기적으로 쌓임", "정기 스케줄 재학습(Q36)"],
    ["새 데이터가 비정기적으로 도착", "이벤트 기반(데이터 도착) 트리거"],
    ["고정 고빈도 재학습", "비용 낭비(오답)"],
    ["불만 접수 후 수동 / 갱신 안 함", "뒷북·열화 방치(오답)"]
  ],
  oneLine: "분포 변화에 빨리 따라가면서 불필요한 재학습 비용을 피하려면 Model Monitoring의 드리프트 감지를 재학습 트리거로 쓴다.",
  tip: "재학습 정책 3종: <b>정기</b>(단순·예측 가능) / <b>이벤트</b>(데이터 도착) / <b>모니터링 기반</b>(드리프트·성능 저하 감지). 문제의 조건이 “비용”이면 모니터링 기반, “단순·규칙적”이면 정기입니다. 단, 스큐(학습·서빙 처리 차이, Q38)는 재학습으로 해결되지 않으니 드리프트와 구분하세요."
},
{
  id: 40,
  title: "모델 코드를 Git에 푸시하면 자동으로 테스트·빌드·파이프라인 실행, CI/CD의 핵심 서비스 → Cloud Build 트리거",
  added: "2026-12-03",
  tags: ["Cloud Build", "CI/CD/CT", "빌드 트리거", "Agent Platform Pipelines", "MLOps"],
  mine: "C",
  correct: "C",
  section: "5.2",
  freq: "high",
  freqNote: "시험 가이드 5.2 “CI / CD / CT パイプライン（Cloud Build など）を使用したモデルのデプロイ”에 Cloud Build가 이름으로 나옵니다. <b>“코드 푸시 → 자동 빌드·테스트” = Cloud Build</b>, 데이터·일정 기반 재학습(CT) = Pipelines라는 역할 구분이 핵심입니다.",
  question: {
    en: "ML チームが、モデルのコードを Git にプッシュしたら自動的にテスト・ビルド・パイプライン実行が走る仕組みを構築します。継続的インテグレーションと継続的デリバリーを担う中核サービスとして最も適したものはどれですか。",
    ko: "ML 팀이 모델 코드를 Git에 푸시하면 자동으로 테스트·빌드·파이프라인 실행이 돌아가는 구조를 구축합니다. 지속적 통합과 지속적 전달을 담당하는 핵심 서비스로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "Cloud Scheduler で毎晩ビルド スクリプトを実行する", ko: "Cloud Scheduler로 매일 밤 빌드 스크립트를 실행한다" },
    B: { en: "Agent Platform Pipelines のスケジュール機能でパイプラインを定期実行する", ko: "Agent Platform Pipelines의 스케줄 기능으로 파이프라인을 정기 실행한다" },
    C: { en: "Cloud Build でトリガーを設定し、ビルドとテストとパイプライン起動を自動化する", ko: "Cloud Build로 트리거를 설정해, 빌드와 테스트와 파이프라인 기동을 자동화한다" },
    D: { en: "Cloud Logging のログベース指標でコード変更を検知する", ko: "Cloud Logging의 로그 기반 지표로 코드 변경을 감지한다" }
  },
  explanation: {
    A: { en: "定時実行であってプッシュに反応する継続的インテグレーションではありません。フィードバックが遅れます。", ko: "정시 실행이지 푸시에 반응하는 지속적 통합이 아닙니다. 피드백이 늦어집니다." },
    B: { en: "パイプラインの定期実行は継続的トレーニングの一部ですが、コード変更に対するビルドとテストという CI の役割は担いません。", ko: "파이프라인의 정기 실행은 지속적 학습의 일부이지만, 코드 변경에 대한 빌드와 테스트라는 CI의 역할은 담당하지 않습니다." },
    C: { en: "正解です。Cloud Build はソース リポジトリへのプッシュをトリガーにビルド・テスト・デプロイの各ステップを実行でき、ML の CI/CD の中核として利用されます。", ko: "정답입니다. Cloud Build는 소스 저장소로의 푸시를 트리거로 빌드·테스트·배포의 각 단계를 실행할 수 있어, ML CI/CD의 핵심으로 이용됩니다." },
    D: { en: "ログベース指標は監視のための仕組みで、ビルドやテストを実行する CI/CD の基盤ではありません。", ko: "로그 기반 지표는 모니터링을 위한 구조로, 빌드나 테스트를 실행하는 CI/CD 기반이 아닙니다." }
  },
  explanationAll: {
    en: "コードのプッシュを起点にビルド、テスト、デプロイを自動実行する CI/CD の中核サービスは Cloud Build です。リポジトリのイベントをトリガーに構成ファイルで定義したステップを順に実行し、成功時にパイプラインの起動やコンテナ イメージの公開まで自動化できます。公式試験ガイドでも CI/CD/CT パイプラインの例として Cloud Build が挙げられています。",
    ko: "코드 푸시를 기점으로 빌드, 테스트, 배포를 자동 실행하는 CI/CD의 핵심 서비스는 Cloud Build입니다. 저장소 이벤트를 트리거로 구성 파일에 정의한 단계를 차례로 실행하고, 성공 시 파이프라인 기동이나 컨테이너 이미지 공개까지 자동화할 수 있습니다. 공식 시험 가이드에서도 CI/CD/CT 파이프라인의 예로 Cloud Build가 거론되고 있습니다."
  },
  refs: [],
  keywords: [
    ["Git にプッシュしたら自動的に", "<mark>코드 변경 이벤트</mark>에 반응해야 함", "A·B 제외(정시 실행)"],
    ["テスト・ビルド", "CI의 역할 = 코드를 검증·빌드", "B·D 제외"],
    ["継続的インテグレーションと継続的デリバリーの中核", "CI/CD 실행 기반", "D 제외(모니터링용)"],
    ["Cloud Build・トリガー", "푸시 트리거 → 구성 파일의 단계를 순서대로 실행", "C가 정답"]
  ],
  keywordNote: "일본어 표기: 継続的インテグレーション = CI(지속적 통합), 継続的デリバリー = CD(지속적 전달), 継続的トレーニング = CT(지속적 학습), トリガー = trigger, プッシュ = push, 構成ファイル = 구성 파일(cloudbuild.yaml), ログベース指標 = log-based metrics, 中核 = 핵심, 定時実行 = 정시 실행.",
  whyWrong: "",
  whyRight: "<p>“<mark>Git 푸시하면 자동으로</mark> 테스트·빌드·파이프라인 실행” = 코드 변경 이벤트에 반응하는 CI/CD → <b>Cloud Build 트리거</b>.</p>\n<pre><code># cloudbuild.yaml 예 (푸시 트리거로 실행)\nsteps:\n- name: python:3.11            # ① 단위 테스트(컴포넌트 코드)\n  entrypoint: bash\n  args: [-c, \"pip install -r requirements.txt &amp;&amp; pytest\"]\n- name: gcr.io/cloud-builders/docker   # ② 학습·서빙 컨테이너 빌드\n  args: [build, -t, REGION-docker.pkg.dev/PROJ/ml/trainer:$SHORT_SHA, .]\n- name: gcr.io/cloud-builders/docker   # ③ Artifact Registry에 푸시\n  args: [push, REGION-docker.pkg.dev/PROJ/ml/trainer:$SHORT_SHA]\n- name: python:3.11            # ④ KFP 컴파일 + Agent Platform Pipelines 실행\n  entrypoint: bash\n  args: [-c, \"pip install kfp google-cloud-aiplatform &amp;&amp; python run_pipeline.py\"]</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>구분</th><th>무엇이 바뀌면 도나</th><th>담당</th></tr></thead><tbody>\n<tr><td><b>CI</b>(Continuous Integration, 지속적 통합)</td><td><mark>코드</mark> 변경 → 테스트·빌드</td><td>Cloud Build</td></tr>\n<tr><td><b>CD</b>(Continuous Delivery, 지속적 전달)</td><td>빌드 결과·파이프라인·모델을 환경에 배포</td><td>Cloud Build(+ Cloud Deploy)</td></tr>\n<tr><td><b>CT</b>(Continuous Training, 지속적 학습)</td><td><mark>데이터</mark> 변화·일정 → 재학습</td><td>Agent Platform Pipelines(스케줄·드리프트 트리거, Q36·Q39)</td></tr>\n</tbody></table></div>",
  others: {
    A: "Cloud Scheduler로 매일 밤 실행은 정시 실행이라 푸시에 반응하지 않고, 문제를 다음 날에야 알게 됩니다(CI가 아님).",
    B: "Pipelines 스케줄 실행은 <b>CT(지속적 학습)</b>의 일부(Q36)이지만, 코드 변경을 테스트·빌드하는 CI 역할은 하지 않습니다. Cloud Build가 마지막 단계에서 Pipelines를 실행하는 식으로 함께 씁니다.",
    D: "로그 기반 지표는 모니터링용으로, 빌드·테스트를 실행하는 기능이 없습니다."
  },
  rules: [
    ["코드 푸시 → 자동 테스트·빌드·배포(CI/CD)", "Cloud Build 트리거"],
    ["정기·데이터·드리프트 기반 재학습(CT)", "Agent Platform Pipelines(Q36·Q39)"],
    ["빌드한 컨테이너 이미지 저장", "Artifact Registry"],
    ["정시 실행(Scheduler) / 로그 지표", "CI가 아님(오답)"]
  ],
  oneLine: "코드 푸시를 기점으로 테스트·빌드·파이프라인 실행을 자동화하는 ML CI/CD의 핵심은 Cloud Build 트리거다.",
  tip: "MLOps 자동화 3단 구분: <b>CI</b> = 코드가 바뀌면(Cloud Build) / <b>CD</b> = 결과물을 배포(Cloud Build, Model Registry 별칭 이동·엔드포인트 트래픽 분할 Q27·Q32) / <b>CT</b> = 데이터가 바뀌면 재학습(Pipelines). PCD에서 익힌 Cloud Build 트리거·cloudbuild.yaml·Artifact Registry 흐름이 그대로 쓰입니다."
},
{
  id: 41,
  title: "Pipelines 실행이 길고, 입력·코드가 안 바뀐 데이터 준비 단계가 매번 실행(enable_caching=False) → 컴포넌트 캐시 활성화로 같은 입력·정의의 결과 재사용",
  added: "2026-12-03",
  tags: ["Agent Platform Pipelines", "실행 캐시", "enable_caching", "컴포넌트", "개발 효율"],
  mine: "C",
  correct: "C",
  section: "5.1",
  freq: "mid",
  freqNote: "시험 가이드 5.1 파이프라인 구축·오케스트레이션 중 Pipelines의 <b>세부 기능(실행 캐시)</b>을 묻는 문제라 “중간”입니다. 가져갈 것: <b>“입력·코드가 같은데 매번 실행” = 캐시 활성화</b>, 캐시 키는 입력 + 컴포넌트 사양 + 파이프라인 이름.",
  question: {
    en: "Agent Platform Pipelines で実行しているパイプラインの実行時間が長く、開発時の試行錯誤に時間がかかっています。パイプラインの前半にあるデータ準備ステップは入力もコードも変わっていないのに毎回実行されており、調査するとジョブが enable_caching=False で投入されていました。最も適した対策はどれですか。",
    ko: "Agent Platform Pipelines에서 실행하고 있는 파이프라인의 실행 시간이 길어, 개발 시 시행착오에 시간이 걸리고 있습니다. 파이프라인 전반부에 있는 데이터 준비 단계는 입력도 코드도 바뀌지 않았는데 매번 실행되고 있으며, 조사해 보니 작업이 enable_caching=False로 제출되고 있었습니다. 가장 적합한 대책은 무엇입니까?"
  },
  options: {
    A: { en: "データ準備ステップのマシンタイプを最大にする", ko: "데이터 준비 단계의 머신 유형을 최대로 한다" },
    B: { en: "データ準備ステップをパイプラインから外し、手動で実行する運用にする", ko: "데이터 준비 단계를 파이프라인에서 빼고, 수동으로 실행하는 운영으로 한다" },
    C: { en: "コンポーネントのキャッシュを有効にし、入力と定義が同一の実行結果を再利用する", ko: "컴포넌트 캐시를 활성화해, 입력과 정의가 동일한 실행 결과를 재사용한다" },
    D: { en: "パイプライン全体を 1 つのコンポーネントに統合する", ko: "파이프라인 전체를 하나의 컴포넌트로 통합한다" }
  },
  explanation: {
    A: { en: "処理は速くなり得ますが、変わっていない処理を毎回実行するという無駄は残り、コストも増加します。", ko: "처리는 빨라질 수 있지만, 바뀌지 않은 처리를 매번 실행하는 낭비는 남고, 비용도 증가합니다." },
    B: { en: "パイプラインの再現性とリネージ追跡が失われ、手作業による実行漏れのリスクも生まれます。", ko: "파이프라인의 재현성과 리니지 추적을 잃고, 수작업에 의한 실행 누락 위험도 생깁니다." },
    C: { en: "正解です。入力とコンポーネント定義が同一なら過去の実行結果を再利用でき、変更していないステップの再実行を回避できます。", ko: "정답입니다. 입력과 컴포넌트 정의가 동일하면 과거 실행 결과를 재사용할 수 있어, 변경하지 않은 단계의 재실행을 피할 수 있습니다." },
    D: { en: "統合するとステップ単位の再実行やキャッシュの余地がなくなり、状況はむしろ悪化します。", ko: "통합하면 단계 단위 재실행이나 캐시의 여지가 없어져, 상황은 오히려 악화됩니다." }
  },
  explanationAll: {
    en: "Agent Platform Pipelines の実行キャッシュは既定で有効で、入力（パラメータ値と入力アーティファクト）、出力定義、コンポーネント仕様（イメージ、コマンド、引数、環境変数）が前回と一致し、かつ同じパイプライン名であれば、実行をスキップして過去の出力アーティファクトを再利用します。設問のようにジョブ単位で無効化されている場合は、enable_caching の指定を外すかタスク単位の set_caching_options を見直します。マシンタイプの増強はコストが増えるだけで、無駄な再実行そのものは解消しません。",
    ko: "Agent Platform Pipelines의 실행 캐시는 기본으로 활성화되어 있으며, 입력(파라미터 값과 입력 아티팩트), 출력 정의, 컴포넌트 사양(이미지, 명령, 인수, 환경 변수)이 이전과 일치하고, 또한 같은 파이프라인 이름이면, 실행을 건너뛰고 과거 출력 아티팩트를 재사용합니다. 문제처럼 작업 단위로 비활성화되어 있는 경우에는 enable_caching 지정을 없애거나 태스크 단위의 set_caching_options를 재검토합니다. 머신 유형 증강은 비용이 늘어날 뿐이며, 불필요한 재실행 자체는 해소하지 않습니다."
  },
  refs: [],
  keywords: [
    ["入力もコードも変わっていないのに毎回実行", "같은 계산을 반복 = <mark>재사용 가능</mark>", "A 제외(낭비 그대로)"],
    ["enable_caching=False で投入", "원인 = <mark>캐시가 꺼짐</mark>", "C"],
    ["パイプラインから外し、手動で実行", "재현성·리니지 상실", "B 제외"],
    ["1 つのコンポーネントに統合", "단계별 캐시·재실행 불가", "D 제외"],
    ["キャッシュを有効にし、同一の実行結果を再利用", "입력·정의가 같은 단계 건너뜀", "C가 정답"]
  ],
  keywordNote: "일본어 표기: キャッシュ = cache, 実行キャッシュ = execution caching, 再利用 = 재사용, 試行錯誤 = 시행착오, 投入 = 제출(submit), コンポーネント仕様 = component spec, 引数 = argument(인수), 環境変数 = environment variable, 既定で有効 = 기본 활성, 実行漏れ = 실행 누락, 再現性 = 재현성.",
  whyWrong: "",
  whyRight: "<p>원인이 문제에 그대로 나옵니다: <code>enable_caching=False</code>로 제출 → 캐시가 꺼져 <b>바뀌지 않은 단계도 매번 실행</b>. 대책은 캐시를 다시 켜서 <mark>입력·정의가 같은 단계는 이전 결과를 재사용</mark>하는 것.</p>\n<div class=\"tbl\"><table><thead><tr><th>캐시 적중 조건(모두 같아야 함)</th></tr></thead><tbody>\n<tr><td>입력: 파라미터 값 + 입력 아티팩트</td></tr>\n<tr><td>출력 정의</td></tr>\n<tr><td>컴포넌트 사양: 컨테이너 이미지·명령·인수·환경 변수</td></tr>\n<tr><td>같은 파이프라인 이름</td></tr>\n</tbody></table></div>\n<pre><code># 작업 단위: 기본값(None)이면 컴포넌트 설정을 따름(기본 활성)\naiplatform.PipelineJob(..., enable_caching=None)   # False를 지정하면 전체 무효\n\n# 태스크 단위: 항상 새로 돌아야 하는 단계만 끔(예: 최신 데이터 조회)\nfetch = fetch_latest_data()\nfetch.set_caching_options(False)</code></pre>\n<p>캐시가 적중한 단계는 실행되지 않고 이전 출력 아티팩트가 그대로 다음 단계로 넘어갑니다. 파이프라인을 <b>여러 컴포넌트로 나눠 둔 이유</b>가 바로 이것(단계별 캐시·재실행)입니다.</p>",
  others: {
    A: "머신을 키우면 그 단계는 빨라질 수 있지만, 바뀌지 않은 처리를 매번 다시 하는 낭비는 그대로이고 비용만 늘어납니다.",
    B: "데이터 준비를 파이프라인 밖에서 수동으로 돌리면 재현성과 리니지(ML Metadata 기록)를 잃고, 실행 누락 위험이 생깁니다.",
    D: "전체를 한 컴포넌트로 합치면 단계 단위 캐시·재실행이 불가능해져, 작은 변경에도 전부 다시 돌게 됩니다(오히려 악화)."
  },
  rules: [
    ["입력·코드가 안 바뀐 단계가 매번 실행", "컴포넌트 캐시 활성화(enable_caching 지정 제거)"],
    ["항상 최신으로 다시 돌아야 하는 단계", "태스크 단위 set_caching_options(False)"],
    ["머신 증강 / 수동 실행 / 단일 컴포넌트 통합", "낭비·재현성 상실·악화(오답)"]
  ],
  oneLine: "입력과 코드가 같은 단계가 매번 다시 돈다면 Pipelines 실행 캐시를 켜서 이전 결과를 재사용한다.",
  tip: "캐시의 함정: 입력 파라미터가 같으면 <b>외부 데이터(BigQuery 테이블 내용)가 바뀌어도</b> 캐시가 적중해 옛 결과를 쓸 수 있습니다. 최신 데이터를 읽는 단계는 태스크 단위로 캐시를 끄거나, 날짜·스냅샷 ID를 입력 파라미터로 넘겨 캐시 키를 바꾸세요. 개발 중 디버깅을 위해 전체 캐시를 끄는 건 일시적으로만."
},
{
  id: 42,
  title: "재학습 파이프라인에서 새 학습 데이터의 형식·분포 검증, 미지의 범주 값·분포 이탈 시 정지 → 데이터 검증 단계(참조 스키마·통계와 비교, 이탈 시 실패)",
  added: "2026-12-03",
  tags: ["데이터 검증", "스키마", "TFDV", "Agent Platform Pipelines", "재학습", "데이터 품질"],
  mine: "B",
  correct: "B",
  section: "5.1",
  freq: "high",
  freqNote: "시험 가이드 5.1 “データとモデルの検証”에 그대로 해당합니다. <b>“학습 전에 스키마·분포 이탈 검출 → 실패” = 데이터 검증 단계</b>, 학습 후 평가(모델 검증)와 순서를 구분하는 것이 핵심입니다.",
  question: {
    en: "再トレーニング パイプラインに、新しいトレーニング データが期待どおりの形式と分布であることを検証するステップを追加します。カテゴリ特徴量に未知の値が現れた場合や、数値特徴量の分布が大きくずれた場合にパイプラインを停止させたいです。最も適したアプローチはどれですか。",
    ko: "재학습 파이프라인에, 새 학습 데이터가 기대한 형식과 분포인지 검증하는 단계를 추가합니다. 범주형 특징량에 미지의 값이 나타난 경우나, 수치 특징량의 분포가 크게 어긋난 경우에 파이프라인을 정지시키고 싶습니다. 가장 적합한 접근 방식은 무엇입니까?"
  },
  options: {
    A: { en: "トレーニング後の評価指標が閾値を下回った場合にモデルを破棄し、データを修正してパイプラインを再実行する", ko: "학습 후 평가 지표가 임곗값을 밑돈 경우에 모델을 폐기하고, 데이터를 수정해 파이프라인을 재실행한다" },
    B: { en: "パイプラインにデータ検証ステップを設け、参照スキーマと統計量からの逸脱を検出したら失敗させる", ko: "파이프라인에 데이터 검증 단계를 두고, 참조 스키마와 통계량에서 벗어난 것을 검출하면 실패시킨다" },
    C: { en: "サービング時に入力データを検証し、異常なリクエストを拒否するようにする", ko: "서빙 시에 입력 데이터를 검증해, 이상한 요청을 거부하도록 한다" },
    D: { en: "データ エンジニアが毎回 SQL を実行して統計量を目視で確認する", ko: "데이터 엔지니어가 매번 SQL을 실행해 통계량을 육안으로 확인한다" }
  },
  explanation: {
    A: { en: "問題のあるデータでトレーニングを実行してから気づくことになり、計算コストと時間が無駄になります。データ段階での検証が先に必要です。", ko: "문제 있는 데이터로 학습을 실행한 뒤에야 알게 되어, 계산 비용과 시간이 낭비됩니다. 데이터 단계에서의 검증이 먼저 필요합니다." },
    B: { en: "正解です。参照スキーマと基準となる統計量を保持し、新しいデータをそれと突き合わせて逸脱を検出するのがデータ検証の標準的な方法です。", ko: "정답입니다. 참조 스키마와 기준이 되는 통계량을 보유하고, 새 데이터를 그것과 대조해 이탈을 검출하는 것이 데이터 검증의 표준적인 방법입니다." },
    C: { en: "これは推論側の対策であり、トレーニング データの品質を検証するという設問の要件とは別の話です。", ko: "이것은 추론 측의 대책이며, 학습 데이터의 품질을 검증한다는 문제의 요건과는 별개의 이야기입니다." },
    D: { en: "人手による確認は自動化されたパイプラインの中では持続せず、見落としも避けられません。", ko: "사람에 의한 확인은 자동화된 파이프라인 안에서는 지속되지 않고, 누락도 피할 수 없습니다." }
  },
  explanationAll: {
    en: "パイプラインにおけるデータ検証は、参照となるスキーマ（特徴量の型、カテゴリの取りうる値の集合）と統計量のベースラインを保持し、新しいデータをそれと比較して逸脱を検出する仕組みです。未知のカテゴリ値やスキーマ違反、分布の大きなずれを検知した時点で実行を停止すれば、劣悪なデータで作られたモデルが下流に流れるのを防げます。トレーニング後の評価では手遅れで計算資源も無駄になります。",
    ko: "파이프라인에서의 데이터 검증은, 참조가 되는 스키마(특징량의 타입, 범주가 가질 수 있는 값의 집합)와 통계량 기준선을 보유하고, 새 데이터를 그것과 비교해 이탈을 검출하는 구조입니다. 미지의 범주 값이나 스키마 위반, 분포의 큰 어긋남을 감지한 시점에서 실행을 정지하면, 열악한 데이터로 만들어진 모델이 하류로 흘러가는 것을 막을 수 있습니다. 학습 후 평가로는 너무 늦고 계산 자원도 낭비됩니다."
  },
  refs: [],
  keywords: [
    ["新しいトレーニング データ・形式と分布を検証", "학습 <mark>전</mark> 데이터 단계 검사", "A 제외(학습 후)"],
    ["カテゴリ特徴量に未知の値", "<mark>스키마</mark>(허용 값 집합) 위반", "B"],
    ["数値特徴量の分布が大きくずれた", "<mark>통계 기준선</mark>과의 이탈", "B"],
    ["パイプラインを停止させたい", "자동 검증 단계가 실패해야 함", "D 제외(수동)"],
    ["サービング時に入力データを検証", "추론 측 대책, 학습 데이터 아님", "C 제외"]
  ],
  keywordNote: "일본어 표기: データ検証 = data validation, スキーマ = schema, 参照スキーマ = 참조 스키마, 統計量 = statistics, ベースライン = baseline(기준선), 逸脱 = 이탈(deviation), 未知の値 = 미지의 값, カテゴリ特徴量 = categorical feature, 数値特徴量 = numerical feature, 目視 = 육안, 下流 = downstream(하류), 手遅れ = 너무 늦음.",
  whyWrong: "",
  whyRight: "<p>요구: 학습 <mark>전에</mark> 새 데이터의 <b>형식(스키마)</b>과 <b>분포(통계)</b>를 검사해 이상하면 <mark>파이프라인을 멈춤</mark> → 파이프라인 안의 데이터 검증 단계.</p>\n<div class=\"tbl\"><table><thead><tr><th>검증 대상</th><th>기준(참조)</th><th>이 문제의 예</th></tr></thead><tbody>\n<tr><td>스키마</td><td>특징량 타입, 필수 여부, 범주의 허용 값 집합</td><td>범주형 특징량에 <b>미지의 값</b></td></tr>\n<tr><td>통계(분포)</td><td>기준 데이터의 평균·분산·분포(베이스라인)</td><td>수치 특징량 <b>분포가 크게 어긋남</b>(거리 지표가 임곗값 초과)</td></tr>\n</tbody></table></div>\n<p>구현 예: <b>TFDV</b>(TensorFlow Data Validation, TFX의 StatisticsGen → SchemaGen → ExampleValidator)로 통계·스키마를 만들고 새 데이터를 비교해 이상(anomaly)이 있으면 컴포넌트를 실패시킴 → 이후 학습·배포 단계가 돌지 않음.</p>\n<div class=\"tbl\"><table><thead><tr><th>파이프라인 게이트</th><th>위치</th><th>막는 것</th></tr></thead><tbody>\n<tr><td><b>데이터 검증</b>(이 문제)</td><td>학습 전</td><td>나쁜 데이터로 학습(비용·시간 낭비)</td></tr>\n<tr><td>모델 검증</td><td>학습 후·배포 전</td><td>기준 모델보다 나쁜 모델 배포(평가 지표 비교)</td></tr>\n</tbody></table></div>",
  others: {
    A: "학습 후 평가 지표로 거르는 건 <b>모델 검증</b>입니다. 나쁜 데이터로 학습을 다 돌린 뒤에야 알게 되어 계산 비용·시간이 낭비되고, 원인이 데이터인지 알기도 어렵습니다. 데이터 검증이 먼저입니다.",
    C: "서빙 시 입력 검증은 추론 측 대책입니다. 문제는 재학습에 쓰는 학습 데이터의 품질입니다.",
    D: "사람이 매번 SQL로 눈으로 보는 방식은 자동화 파이프라인에서 지속되지 않고 놓치기 쉽습니다."
  },
  rules: [
    ["학습 전 새 데이터의 스키마·분포 이상 시 중단", "파이프라인 데이터 검증 단계(참조 스키마·통계와 비교)"],
    ["학습 후 기준보다 나쁜 모델의 배포 차단", "모델 검증 단계(평가 지표 비교)"],
    ["프로덕션 입력 분포 변화 감시", "Model Monitoring(6.2), 드리프트 시 재학습(Q39)"],
    ["학습 후 평가로만 / 수동 SQL 확인", "너무 늦음·지속 불가(오답)"]
  ],
  oneLine: "재학습 전에 새 데이터의 스키마·분포 이상을 잡으려면 파이프라인에 데이터 검증 단계를 두고 참조 스키마·통계에서 벗어나면 실패시킨다.",
  tip: "파이프라인 게이트는 2단: <b>데이터 검증</b>(학습 전, 스키마·통계, TFDV) → 학습 → <b>모델 검증</b>(배포 전, 현재 프로덕션 모델보다 좋은가). 둘 다 실패하면 다음 단계로 안 넘어가게 조건 분기(<code>dsl.If</code>)나 컴포넌트 실패로 막습니다. 데이터 검증의 “분포 이탈”과 Model Monitoring의 “드리프트”는 같은 아이디어를 학습 데이터 / 프로덕션 입력에 각각 적용한 것입니다."
},
{
  id: 43,
  title: "파이프라인 트리거 2계통: 매주 일요일 심야 정기 + GCS 새 파일 도착 시 → Cloud Scheduler cron + Eventarc(GCS 객체 생성 이벤트) (2개 선택)",
  added: "2026-12-03",
  tags: ["파이프라인 트리거", "Cloud Scheduler", "Eventarc", "이벤트 기반", "재학습", "Cloud Run functions"],
  mine: "AC",
  correct: "AC",
  section: "5.2",
  freq: "high",
  freqNote: "시험 가이드 5.2 “適切な再トレーニング ポリシーの決定”과 5.1 오케스트레이션에 걸칩니다. <b>“시간 = Scheduler(또는 Pipelines 스케줄), 이벤트 = Eventarc”</b>는 PCD에서도 나온 기본 패턴으로, Q36·Q39와 함께 재학습 트리거 3종(정기·이벤트·드리프트)을 완성합니다.",
  question: {
    en: "パイプラインの実行を自動化するにあたり、複数のトリガー条件を組み合わせたいと考えています。要件は、毎週日曜の深夜に定期実行すること、および新しいデータ ファイルが Cloud Storage に到着したときにも実行することです。適切な実装方法を 2 つ選んでください。",
    ko: "파이프라인 실행을 자동화하면서, 여러 트리거 조건을 조합하고 싶습니다. 요건은 매주 일요일 심야에 정기 실행하는 것, 그리고 새 데이터 파일이 Cloud Storage에 도착했을 때에도 실행하는 것입니다. 적절한 구현 방법을 2개 고르세요."
  },
  options: {
    A: { en: "Cloud Scheduler の cron ジョブでパイプラインの実行を定期的に起動する", ko: "Cloud Scheduler의 cron 작업으로 파이프라인 실행을 정기적으로 기동한다" },
    B: { en: "パイプラインのコンポーネント内で無限ループを回し、一定間隔でファイルの有無を確認する", ko: "파이프라인 컴포넌트 안에서 무한 루프를 돌려, 일정 간격으로 파일 유무를 확인한다" },
    C: { en: "Cloud Storage のオブジェクト作成イベントを Eventarc で受けて起動を中継する", ko: "Cloud Storage의 객체 생성 이벤트를 Eventarc로 받아 기동을 중계한다" },
    D: { en: "BigQuery のスケジュール クエリからパイプラインの実行を毎週直接起動する", ko: "BigQuery의 예약 쿼리에서 파이프라인 실행을 매주 직접 기동한다" },
    E: { en: "推論エンドポイントの自動スケーリング設定からパイプラインの実行数を制御する", ko: "추론 엔드포인트의 자동 스케일링 설정에서 파이프라인 실행 수를 제어한다" }
  },
  explanation: {
    A: { en: "正解です。Cloud Scheduler は cron 式でジョブを定義でき、定期的なパイプライン起動に利用できます（Agent Platform Pipelines 自体のスケジュール機能でも同等の定期実行が可能です）。", ko: "정답입니다. Cloud Scheduler는 cron 식으로 작업을 정의할 수 있어, 정기적인 파이프라인 기동에 이용할 수 있습니다(Agent Platform Pipelines 자체의 스케줄 기능으로도 동등한 정기 실행이 가능합니다)." },
    B: { en: "実行中のジョブが資源を占有し続ける実装で、コストと信頼性の両面で不適切です。", ko: "실행 중인 작업이 자원을 계속 점유하는 구현으로, 비용과 신뢰성 양면에서 부적절합니다." },
    C: { en: "正解です。Eventarc で Cloud Storage のオブジェクト作成イベントを受け取り、Cloud Run functions などのハンドラからパイプラインを起動できます。", ko: "정답입니다. Eventarc로 Cloud Storage의 객체 생성 이벤트를 받아, Cloud Run functions 등의 핸들러에서 파이프라인을 기동할 수 있습니다." },
    D: { en: "スケジュール クエリは SQL の定期実行を行う機能で、パイプラインの実行そのものを起動する仕組みではありません。", ko: "예약 쿼리는 SQL을 정기 실행하는 기능으로, 파이프라인 실행 자체를 기동하는 구조가 아닙니다." },
    E: { en: "自動スケーリングは推論エンドポイントのレプリカ数を調整する機能で、パイプラインの起動とは無関係です。", ko: "자동 스케일링은 추론 엔드포인트의 레플리카 수를 조정하는 기능으로, 파이프라인 기동과는 무관합니다." }
  },
  explanationAll: {
    en: "定期実行には Cloud Scheduler の cron ジョブ（または Agent Platform Pipelines のスケジュール機能）が、ファイル到着などのイベント駆動には Eventarc が適します。Eventarc の宛先は Cloud Run functions などのハンドラで、そこから API を呼んでパイプラインを起動します。両者を併用すれば、スケジュールとイベントの 2 系統のトリガーを共存させられます。コンポーネント内でのポーリングは資源を浪費し、スケジュール クエリや自動スケーリングはパイプライン起動の手段ではありません。",
    ko: "정기 실행에는 Cloud Scheduler의 cron 작업(또는 Agent Platform Pipelines의 스케줄 기능)이, 파일 도착 같은 이벤트 기반에는 Eventarc가 적합합니다. Eventarc의 대상은 Cloud Run functions 등의 핸들러이며, 거기서 API를 호출해 파이프라인을 기동합니다. 둘을 병용하면 스케줄과 이벤트의 두 계통 트리거를 공존시킬 수 있습니다. 컴포넌트 안에서의 폴링은 자원을 낭비하고, 예약 쿼리나 자동 스케일링은 파이프라인 기동 수단이 아닙니다."
  },
  refs: [],
  keywords: [
    ["毎週日曜の深夜に定期実行", "시간 기반 = <mark>cron</mark>", "A"],
    ["新しいデータ ファイルが Cloud Storage に到着したとき", "이벤트 기반 = <mark>Eventarc</mark>(객체 생성)", "C"],
    ["無限ループで一定間隔に確認", "폴링 = 자원 상시 점유", "B 제외"],
    ["BigQuery のスケジュール クエリ", "SQL 정기 실행 기능, 파이프라인 기동 아님", "D 제외"],
    ["自動スケーリング設定", "추론 레플리카 조정, 무관", "E 제외"]
  ],
  keywordNote: "일본어 표기: トリガー = trigger, cron ジョブ = cron job, 定期実行 = 정기 실행, オブジェクト作成イベント = object finalized 이벤트, 中継 = 중계, イベント駆動 = event-driven, ハンドラ = handler, 宛先 = destination(대상), ポーリング = polling, 2 系統 = 두 계통, 無限ループ = 무한 루프.",
  whyWrong: "",
  whyRight: "<p>트리거가 두 계통입니다: <mark>시간(매주 일요일 심야)</mark> + <mark>이벤트(GCS 파일 도착)</mark>. 각각 맞는 서비스를 하나씩 고르면 됩니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>트리거</th><th>서비스</th><th>흐름</th></tr></thead><tbody>\n<tr><td>정기(시간)</td><td><b>Cloud Scheduler</b>(cron 식 <code>0 0 * * 0</code>) 또는 Pipelines 스케줄 기능</td><td>Scheduler → (HTTP/Pub/Sub) → 파이프라인 실행 API</td></tr>\n<tr><td>이벤트(파일 도착)</td><td><b>Eventarc</b>(GCS <code>object.finalized</code> 이벤트)</td><td>GCS 객체 생성 → Eventarc → Cloud Run functions 핸들러 → <code>PipelineJob.submit()</code></td></tr>\n</tbody></table></div>\n<p>Eventarc는 이벤트를 <b>전달</b>만 하고, 실제 파이프라인 실행은 대상(Cloud Run functions·Cloud Run)이 Agent Platform API를 호출해 합니다. 두 트리거는 같은 파이프라인 템플릿을 서로 다른 파라미터(예: 도착한 파일 경로)로 실행할 수 있습니다.</p>",
  others: {
    B: "컴포넌트 안에서 무한 루프로 파일을 확인(폴링)하면 작업이 자원을 계속 점유해 비용이 들고, 실패 시 복구도 어렵습니다. 이벤트는 Eventarc로 받습니다.",
    D: "BigQuery 예약 쿼리는 SQL을 정기 실행하는 기능이지 파이프라인을 기동하는 수단이 아닙니다(데이터 준비용, Q24).",
    E: "자동 스케일링은 추론 엔드포인트의 레플리카 수 조정(Q30)이라 파이프라인 기동과 무관합니다."
  },
  rules: [
    ["정해진 시간에 파이프라인 실행", "Cloud Scheduler cron 또는 Pipelines 스케줄"],
    ["GCS 파일 도착 시 실행", "Eventarc → Cloud Run functions → 파이프라인 실행"],
    ["드리프트 감지 시 재학습(Q39)", "Model Monitoring 알림 → 파이프라인 실행"],
    ["코드 푸시 시(Q40)", "Cloud Build 트리거"],
    ["컴포넌트 내 폴링 / 예약 쿼리 / 자동 스케일링", "트리거 수단 아님(오답)"]
  ],
  oneLine: "정기 실행은 Cloud Scheduler(또는 Pipelines 스케줄), 파일 도착 같은 이벤트는 Eventarc로 받아 핸들러에서 파이프라인을 실행하고, 둘을 함께 쓴다.",
  tip: "파이프라인 트리거 총정리: <b>시간</b> = Scheduler·Pipelines 스케줄(Q36·Q43) / <b>데이터 도착</b> = Eventarc(Q43) / <b>드리프트</b> = Model Monitoring 알림(Q39) / <b>코드 변경</b> = Cloud Build(Q40) / <b>ETL 후속</b> = Airflow DAG(Q37). Eventarc는 이벤트 전달자라 대상(Cloud Run functions 등)이 실제 API를 호출한다는 점을 기억하세요."
},
{
  id: 44,
  title: "CI/CD에 더해 CT(지속적 학습)를 도입한 효과 → 새 데이터·열화 감지에 따라 모델이 자동으로 재학습·배포됨",
  added: "2026-12-03",
  tags: ["CT(지속적 학습)", "CI/CD/CT", "MLOps 성숙도", "재학습", "개념"],
  mine: "A",
  correct: "A",
  section: "5.2",
  freq: "high",
  freqNote: "시험 가이드 5.2 “継続的インテグレーション、継続的デリバリー、継続的トレーニング（CI / CD / CT）”에 CT가 직접 나옵니다. 개념 문제지만 <b>“CT = 데이터 기점의 자동 재학습·배포”</b>는 CI·CD와 구분하는 선택지로 반복됩니다.",
  question: {
    en: "MLOps の成熟度を高めるため、チームは継続的トレーニング（CT）の導入を検討しています。CI/CD に加えて CT を導入することで得られる主な効果はどれですか。",
    ko: "MLOps 성숙도를 높이기 위해, 팀은 지속적 학습(CT) 도입을 검토하고 있습니다. CI/CD에 더해 CT를 도입함으로써 얻을 수 있는 주된 효과는 무엇입니까?"
  },
  options: {
    A: { en: "新しいデータや劣化の検知に応じてモデルが自動で再トレーニングされ、デプロイされる", ko: "새 데이터나 열화 감지에 따라 모델이 자동으로 재학습되고 배포된다" },
    B: { en: "開発者がコードの変更を共有リポジトリへ統合し、検証する頻度が上がる", ko: "개발자가 코드 변경을 공유 저장소에 통합하고 검증하는 빈도가 올라간다" },
    C: { en: "推論エンドポイントの応答レイテンシが構成変更なしに自動で短縮される", ko: "추론 엔드포인트의 응답 지연 시간이 구성 변경 없이 자동으로 단축된다" },
    D: { en: "モデルのトレーニングに必要なラベル付きデータの量が大幅に削減される", ko: "모델 학습에 필요한 라벨링된 데이터의 양이 대폭 줄어든다" }
  },
  explanation: {
    A: { en: "正解です。継続的トレーニングは、モデルの再トレーニングとデプロイまでを自動化し、データの変化に継続的に追随させる仕組みです。", ko: "정답입니다. 지속적 학습은 모델의 재학습과 배포까지를 자동화해, 데이터 변화에 지속적으로 따라가게 하는 구조입니다." },
    B: { en: "これは継続的インテグレーション（CI）の効果であり、継続的トレーニングが直接もたらすものではありません。", ko: "이것은 지속적 통합(CI)의 효과이며, 지속적 학습이 직접 가져오는 것이 아닙니다." },
    C: { en: "レイテンシの改善はサービング側の最適化やハードウェア選定の話で、継続的トレーニングとは別の領域です。", ko: "지연 시간 개선은 서빙 측 최적화나 하드웨어 선정의 이야기로, 지속적 학습과는 다른 영역입니다." },
    D: { en: "継続的トレーニングは自動化の仕組みであり、必要なデータ量を減らすものではありません。", ko: "지속적 학습은 자동화의 구조이며, 필요한 데이터 양을 줄이는 것이 아닙니다." }
  },
  explanationAll: {
    en: "MLOps における継続的トレーニング（CT）は、CI/CD が扱うコードとアーティファクトの自動化に加えて、モデルそのものの再トレーニングと再デプロイを自動化する概念です。新しいデータの到着やモニタリングによる劣化検知をトリガーにパイプラインが起動し、検証を通過したモデルが本番へ反映されます。これによりデータ分布の変化に人手を介さず追随できます。",
    ko: "MLOps에서의 지속적 학습(CT)은, CI/CD가 다루는 코드와 아티팩트의 자동화에 더해, 모델 자체의 재학습과 재배포를 자동화하는 개념입니다. 새 데이터 도착이나 모니터링에 의한 열화 감지를 트리거로 파이프라인이 기동하고, 검증을 통과한 모델이 프로덕션에 반영됩니다. 이로써 데이터 분포 변화에 사람 손을 거치지 않고 따라갈 수 있습니다."
  },
  refs: [],
  keywords: [
    ["継続的トレーニング（CT）", "<mark>데이터</mark> 기점 재학습 자동화", "A"],
    ["CI/CD に加えて", "CI/CD(코드 자동화)에 없는 것을 묻는 문제", "B 제외(CI 효과)"],
    ["応答レイテンシが短縮", "서빙 최적화 영역", "C 제외"],
    ["ラベル付きデータの量が削減", "데이터 양과 무관", "D 제외"]
  ],
  keywordNote: "일본어 표기: 継続的トレーニング = CT(지속적 학습), 継続的インテグレーション = CI, 継続的デリバリー = CD, 成熟度 = maturity, 劣化の検知 = 열화 감지, 再デプロイ = 재배포, 人手を介さず = 사람 손 없이, ラベル付きデータ = labeled data, 共有リポジトリ = 공유 저장소.",
  whyWrong: "",
  whyRight: "<p>CT(Continuous Training, 지속적 학습) = <mark>데이터가 바뀌면 모델을 자동으로 재학습·검증·배포</mark>하는 것. CI/CD가 <b>코드</b> 변경을 자동화한다면, CT는 <b>데이터</b> 변화에 대한 자동화입니다(ML에만 있는 개념).</p>\n<div class=\"tbl\"><table><thead><tr><th>구분</th><th>기점</th><th>자동화 대상</th><th>Google Cloud</th></tr></thead><tbody>\n<tr><td>CI</td><td>코드 푸시</td><td>테스트·빌드</td><td>Cloud Build(Q40)</td></tr>\n<tr><td>CD</td><td>빌드 결과</td><td>파이프라인·서빙 컨테이너 배포</td><td>Cloud Build·Artifact Registry</td></tr>\n<tr><td><b>CT</b></td><td><mark>새 데이터 도착·일정·열화 감지</mark></td><td>재학습 → 검증 → 모델 배포</td><td>Pipelines + 트리거(Q36·Q39·Q43), Model Registry·엔드포인트(Q27·Q32)</td></tr>\n</tbody></table></div>\n<p>Google의 MLOps 성숙도 분류: <b>레벨 0</b> = 수동(노트북에서 학습·수동 배포) / <b>레벨 1</b> = 파이프라인 자동화 + <mark>CT</mark> / <b>레벨 2</b> = 파이프라인 자체에도 CI/CD.</p>",
  others: {
    B: "코드 변경을 공유 저장소에 자주 통합·검증하는 건 <b>CI</b>의 효과입니다(Q40). 문제는 CI/CD에 “더해” CT가 주는 것을 묻습니다.",
    C: "지연 시간 단축은 양자화·GPU(Q34), 자동 스케일링(Q30) 같은 서빙 최적화 영역입니다.",
    D: "CT는 자동화 구조일 뿐, 학습에 필요한 라벨 데이터 양을 줄이지 않습니다(라벨 비용 절감은 전이 학습·능동 학습 등)."
  },
  rules: [
    ["데이터 변화·열화에 따라 자동 재학습·배포", "CT(지속적 학습)"],
    ["코드 변경의 통합·테스트 자동화", "CI"],
    ["빌드 결과의 배포 자동화", "CD"],
    ["지연 개선 / 라벨 데이터 감소", "CT와 무관(오답)"]
  ],
  oneLine: "CT(지속적 학습)는 새 데이터나 열화 감지를 기점으로 모델 재학습·검증·배포를 자동화해, 데이터 변화에 사람 손 없이 따라가게 한다.",
  tip: "한 줄 구분: <b>CI = 코드가 바뀌면</b>, <b>CD = 결과물을 내보낼 때</b>, <b>CT = 데이터가 바뀌면</b>. Google MLOps 성숙도: 레벨 0(수동) → 레벨 1(파이프라인 자동화 + CT) → 레벨 2(파이프라인의 CI/CD까지). 지금까지의 Q36(정기)·Q39(드리프트)·Q43(이벤트)·Q42(데이터 검증)·Q32(Model Registry)·Q27(트래픽 분할)이 모두 CT의 구성 요소입니다."
},
{
  id: 45,
  title: "프로덕션 엔드포인트 입력 특징량 분포가 학습 데이터 분포에서 괴리되는지 지속 감시 + 알림 → Model Monitoring on Agent Platform 스큐 감지",
  added: "2026-12-03",
  tags: ["Model Monitoring", "스큐 감지", "학습-서빙 스큐", "드리프트", "알림", "온라인 추론"],
  mine: "D",
  correct: "D",
  section: "6.2",
  freq: "high",
  freqNote: "시험 가이드 6.2 “Model Monitoring の設定と活用”과 “トレーニング サービング スキュー、データドリフト…のモニタリング”에 그대로 해당합니다. <b>“학습 분포와 비교 = 스큐, 이전 기간과 비교 = 드리프트”</b> 구분은 섹션 6의 핵심입니다.",
  question: {
    en: "本番のオンライン推論エンドポイントで、入力される特徴量の分布がトレーニング データの分布から乖離していないかを継続的に監視したいと考えています。乖離を検知したらアラートを受け取りたいです。最も適した仕組みはどれですか。",
    ko: "프로덕션 온라인 추론 엔드포인트에서, 입력되는 특징량의 분포가 학습 데이터의 분포에서 괴리되어 있지 않은지를 지속적으로 감시하고 싶습니다. 괴리를 감지하면 알림을 받고 싶습니다. 가장 적합한 구조는 무엇입니까?"
  },
  options: {
    A: { en: "Cloud Monitoring でエンドポイントの CPU 使用率にアラート ポリシーを設定する", ko: "Cloud Monitoring에서 엔드포인트의 CPU 사용률에 알림 정책을 설정한다" },
    B: { en: "Cloud Logging で推論リクエストのログを保存し、必要になったら手動で分析する", ko: "Cloud Logging에 추론 요청 로그를 저장하고, 필요해지면 수동으로 분석한다" },
    C: { en: "定期的にモデルを再トレーニングし、そのつど評価指標の変化を人手で確認する", ko: "정기적으로 모델을 재학습하고, 그때마다 평가 지표의 변화를 사람이 확인한다" },
    D: { en: "Model Monitoring on Agent Platform でスキュー検知を構成する", ko: "Model Monitoring on Agent Platform에서 스큐 감지를 구성한다" }
  },
  explanation: {
    A: { en: "CPU 使用率はインフラの負荷を示す指標で、入力データの分布の変化とは無関係です。", ko: "CPU 사용률은 인프라 부하를 나타내는 지표로, 입력 데이터 분포의 변화와는 무관합니다." },
    B: { en: "ログの保存は前提として有用ですが、継続的な分布比較とアラートを自動で行う仕組みにはなりません。", ko: "로그 저장은 전제로서 유용하지만, 지속적인 분포 비교와 알림을 자동으로 수행하는 구조는 되지 않습니다." },
    C: { en: "再トレーニングは対処であって検知ではありません。乖離が起きているかどうかを継続的に把握する手段になりません。", ko: "재학습은 대처이지 감지가 아닙니다. 괴리가 일어나고 있는지를 지속적으로 파악하는 수단이 되지 않습니다." },
    D: { en: "正解です。トレーニング データをベースラインとして本番の入力分布と比較し、閾値を超える乖離が生じたときにアラートを出す機能が用意されています。", ko: "정답입니다. 학습 데이터를 기준선으로 프로덕션 입력 분포와 비교해, 임곗값을 넘는 괴리가 생겼을 때 알림을 내는 기능이 준비되어 있습니다." }
  },
  explanationAll: {
    en: "トレーニング データの分布をベースラインとして本番の入力分布と比較し、統計的な距離が閾値を超えたときにアラートを発する仕組みがトレーニング / サービング スキューの検知です。Model Monitoring on Agent Platform（旧 Vertex AI Model Monitoring）はこれを継続的に自動実行します。CPU 使用率の監視はインフラ指標であり、ログの手動分析や定期再トレーニングは継続的な検知の代替になりません。",
    ko: "학습 데이터의 분포를 기준선으로 프로덕션 입력 분포와 비교해, 통계적 거리가 임곗값을 넘었을 때 알림을 내는 구조가 학습 / 서빙 스큐 감지입니다. Model Monitoring on Agent Platform(옛 Vertex AI Model Monitoring)은 이것을 지속적으로 자동 실행합니다. CPU 사용률 감시는 인프라 지표이며, 로그의 수동 분석이나 정기 재학습은 지속적인 감지의 대체가 되지 않습니다."
  },
  refs: [],
  keywords: [
    ["入力される特徴量の分布", "인프라 지표가 아니라 <mark>데이터 분포</mark>", "A 제외(CPU)"],
    ["トレーニング データの分布から乖離", "학습 데이터가 기준 = <mark>스큐 감지</mark>", "D"],
    ["継続的に監視・アラート", "자동·지속 비교 + 알림", "B 제외(수동 분석)"],
    ["再トレーニング", "대처이지 감지가 아님", "C 제외"],
    ["Model Monitoring on Agent Platform", "분포 비교·임곗값·알림을 자동 실행", "D가 정답"]
  ],
  keywordNote: "일본어 표기: 乖離 = 괴리(divergence), スキュー検知 = skew detection, ドリフト検知 = drift detection, ベースライン = baseline, 統計的な距離 = statistical distance, 閾値 = 임곗값, アラート ポリシー = alerting policy, 監視 = monitoring. 문제집 표기 “Model Monitoring on Agent Platform（旧 Vertex AI Model Monitoring）”.",
  whyWrong: "",
  whyRight: "<p>요구: 프로덕션 입력 분포를 <mark>학습 데이터 분포와 비교</mark>해 계속 감시 + 괴리 시 알림 → <b>Model Monitoring의 스큐 감지</b>.</p>\n<div class=\"tbl\"><table><thead><tr><th>감지 종류</th><th>비교 기준(베이스라인)</th><th>무엇을 잡나</th></tr></thead><tbody>\n<tr><td><mark>스큐 감지</mark>(training-serving skew)</td><td><b>학습 데이터</b> 분포</td><td>프로덕션 입력이 학습 때와 다름(이 문제: “トレーニング データの分布から乖離”)</td></tr>\n<tr><td><mark>드리프트 감지</mark>(data drift)</td><td><b>이전 기간</b>의 프로덕션 입력 분포</td><td>시간이 지나며 프로덕션 입력이 변함(학습 데이터가 없어도 가능)</td></tr>\n<tr><td>특징 기여도 드리프트</td><td>기준 특징 기여도(설명 가능성)</td><td>예측에 영향을 주는 특징의 비중 변화</td></tr>\n</tbody></table></div>\n<p>동작: 엔드포인트 요청·응답을 샘플링해 BigQuery 등에 저장 → 주기적으로 특징별 분포를 계산 → 기준과의 통계적 거리(범주형: L-infinity 거리, 수치형: Jensen-Shannon 발산)가 <b>특징별 임곗값</b>을 넘으면 이메일·Cloud Monitoring·Pub/Sub 알림 → 필요하면 재학습 트리거(Q39).</p>",
  others: {
    A: "CPU 사용률은 인프라 부하 지표입니다. 입력 데이터 분포가 바뀌어도 CPU는 그대로일 수 있어 감지할 수 없습니다(지연·처리량 문제에 쓰는 지표, Q30·Q34).",
    B: "로그 저장은 분석의 전제로 유용하지만, 수동 분석은 지속적·자동 비교와 알림이 되지 않습니다.",
    C: "재학습은 괴리가 생긴 뒤의 <b>대처</b>입니다. 괴리가 생겼는지 아는 <b>감지</b> 수단이 따로 있어야 합니다(감지 → 재학습 트리거, Q39)."
  },
  rules: [
    ["프로덕션 입력 vs 학습 데이터 분포 비교 + 알림", "Model Monitoring 스큐 감지"],
    ["프로덕션 입력의 시간에 따른 변화(학습 데이터 없음)", "Model Monitoring 드리프트 감지"],
    ["감지 후 자동 대응", "알림 → 재학습 파이프라인 트리거(Q39)"],
    ["학습·서빙 전처리 구현 차이(원인 제거, Q38)", "공통 전처리 컴포넌트"],
    ["CPU 지표 / 수동 로그 분석 / 정기 재학습", "분포 감지가 아님(오답)"]
  ],
  oneLine: "프로덕션 입력 분포가 학습 데이터에서 벗어나는지 지속 감시·알림하려면 Model Monitoring의 스큐 감지를 구성한다.",
  tip: "스큐 vs 드리프트(Model Monitoring 용어): <b>스큐</b> = 기준이 <b>학습 데이터</b>, <b>드리프트</b> = 기준이 <b>이전 프로덕션 데이터</b>. 문제에 “トレーニング データと比較”가 있으면 스큐, “時間の経過とともに”·“前の期間と比較”면 드리프트. 학습 데이터에 접근할 수 없으면 드리프트만 가능합니다. 감지는 원인을 알려 줄 뿐이라, 원인이 전처리 차이면 Q38(공통화), 실제 분포 변화면 Q39(재학습)로 대응합니다."
},
{
  id: 46,
  title: "여신 모델: 입력 분포는 그대로인데 정확도 저하, 경기 후퇴로 같은 속성 고객의 디폴트율 상승 → 콘셉트 드리프트(입력과 정답의 관계 변화)",
  added: "2026-12-03",
  tags: ["콘셉트 드리프트", "데이터 드리프트", "학습-서빙 스큐", "특징 기여도 드리프트", "Model Monitoring", "용어"],
  mine: "D",
  correct: "C",
  section: "6.2",
  freq: "high",
  freqNote: "시험 가이드 6.2에 “トレーニング サービング スキュー、データドリフト、コンセプト ドリフト、特徴アトリビューションのドリフト”가 네 개 모두 이름으로 나옵니다. <b>네 용어를 “무엇이 바뀌었나”로 구분</b>하는 문제는 거의 확실히 나옵니다.",
  question: {
    en: "本番稼働中の与信モデルについて、入力データの分布には大きな変化がないにもかかわらず、予測精度が明らかに低下しています。景気後退により、同じ属性の顧客でもデフォルト率が上昇していることが分かりました。この現象を表す用語はどれですか。",
    ko: "프로덕션에서 가동 중인 여신(신용 평가) 모델에 대해, 입력 데이터 분포에는 큰 변화가 없는데도 예측 정확도가 눈에 띄게 저하되고 있습니다. 경기 후퇴로 인해 같은 속성의 고객이라도 디폴트(채무 불이행)율이 상승하고 있다는 것을 알았습니다. 이 현상을 나타내는 용어는 무엇입니까?"
  },
  options: {
    A: { en: "データドリフト", ko: "데이터 드리프트" },
    B: { en: "トレーニング / サービング スキュー", ko: "학습 / 서빙 스큐" },
    C: { en: "コンセプトドリフト", ko: "콘셉트 드리프트" },
    D: { en: "特徴量アトリビューション ドリフト", ko: "특징량 기여도(attribution) 드리프트" }
  },
  explanation: {
    A: { en: "データドリフトは入力特徴量の分布そのものが変化する現象です。設問では入力分布に大きな変化がないと述べられているため該当しません。", ko: "데이터 드리프트는 입력 특징량 분포 자체가 변화하는 현상입니다. 문제에서는 입력 분포에 큰 변화가 없다고 했으므로 해당하지 않습니다." },
    B: { en: "トレーニング / サービング スキューは、本番の特徴量分布がトレーニング時の分布から乖離する問題（前処理の不一致などが原因）で、時間経過に伴う関係性の変化とは異なります。", ko: "학습 / 서빙 스큐는 프로덕션의 특징량 분포가 학습 시 분포에서 괴리되는 문제(전처리 불일치 등이 원인)로, 시간 경과에 따른 관계성 변화와는 다릅니다." },
    C: { en: "正解です。入力と目的変数の関係性そのものが時間とともに変化する現象がコンセプトドリフトで、設問の状況に一致します。", ko: "정답입니다. 입력과 목적 변수의 관계성 자체가 시간과 함께 변화하는 현상이 콘셉트 드리프트로, 문제의 상황과 일치합니다." },
    D: { en: "特徴量アトリビューション ドリフトは各特徴量の予測への寄与度の分布が変化する現象で、精度低下の原因の切り分けには使えますが、設問が説明している現象そのものの名称ではありません。", ko: "특징량 기여도 드리프트는 각 특징량의 예측에 대한 기여도 분포가 변화하는 현상으로, 정확도 저하 원인을 가려내는 데는 쓸 수 있지만, 문제가 설명하고 있는 현상 자체의 명칭은 아닙니다." }
  },
  explanationAll: {
    en: "入力データの分布は変わらないのに、入力と目的変数の関係（この場合は顧客属性とデフォルト率の関係）が変化する現象をコンセプトドリフトと呼びます。データドリフトは本番の入力分布が時間とともに変化することを指し、トレーニング / サービング スキューは本番の入力分布がトレーニング時の分布から乖離することを指します。コンセプトドリフトは入力分布の監視だけでは検知できないため、実測ラベルを収集して精度指標を継続的に評価する必要があります。",
    ko: "입력 데이터 분포는 변하지 않는데, 입력과 목적 변수의 관계(이 경우는 고객 속성과 디폴트율의 관계)가 변화하는 현상을 콘셉트 드리프트라고 부릅니다. 데이터 드리프트는 프로덕션의 입력 분포가 시간과 함께 변화하는 것을 가리키고, 학습 / 서빙 스큐는 프로덕션의 입력 분포가 학습 시 분포에서 괴리되는 것을 가리킵니다. 콘셉트 드리프트는 입력 분포 감시만으로는 감지할 수 없으므로, 실측 라벨을 수집해 정확도 지표를 지속적으로 평가할 필요가 있습니다."
  },
  refs: [],
  keywords: [
    ["入力データの分布には大きな変化がない", "입력 분포 그대로 = <mark>데이터 드리프트·스큐 아님</mark>", "A·B 제외"],
    ["同じ属性の顧客でもデフォルト率が上昇", "같은 입력인데 <mark>정답이 바뀜</mark> = 입력·정답 관계 변화", "C"],
    ["景気後退", "외부 환경 변화로 관계가 바뀌는 전형적 원인", "C"],
    ["この現象を表す用語", "원인 분석 도구(기여도)가 아니라 현상 이름", "D 제외"]
  ],
  keywordNote: "일본어 표기: コンセプトドリフト = concept drift(가이드는 コンセプト ドリフト), データドリフト = data drift, 特徴量アトリビューション ドリフト = feature attribution drift(가이드는 特徴アトリビューションのドリフト), 目的変数 = target variable(목적 변수), 与信 = 여신(신용 평가), デフォルト率 = 디폴트(채무 불이행)율, 景気後退 = 경기 후퇴, 実測ラベル = ground truth(실측 라벨), 寄与度 = 기여도, 切り分け = 원인 가려내기.",
  whyWrong: "<p>D(특징 기여도 드리프트)는 “정확도가 떨어졌으니 모델이 특징을 보는 방식이 바뀐 것”처럼 읽혔을 수 있습니다. 하지만 기여도 드리프트는 <b>모델 내부에서 각 특징의 예측 기여 비중이 바뀌는 것</b>을 감시하는 지표로, 원인을 가려내는 도구이지 현상의 이름이 아닙니다.</p>\n<p>결정적 단서는 두 문장입니다: <mark>入力データの分布には大きな変化がない</mark>(입력 분포 그대로 → 데이터 드리프트·스큐 아님) + <mark>同じ属性の顧客でもデフォルト率が上昇</mark>(같은 입력인데 <b>정답(목적 변수)이 바뀜</b>) → 입력과 정답의 <b>관계</b>가 변한 = 콘셉트 드리프트.</p>",
  whyRight: "<p>드리프트·스큐는 <mark>“무엇이 바뀌었나”</mark>로 구분합니다. 모델은 P(y | x), 즉 “입력 x일 때 정답 y가 나올 확률”을 배운 것입니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>현상</th><th>바뀐 것</th><th>이 문제의 예</th><th>감지 방법</th></tr></thead><tbody>\n<tr><td>데이터 드리프트</td><td>입력 분포 P(x)가 시간에 따라</td><td>고객 연령층이 바뀜</td><td>Model Monitoring 드리프트 감지(라벨 불필요)</td></tr>\n<tr><td>학습-서빙 스큐</td><td>프로덕션 입력이 학습 데이터와 다름(전처리 불일치 등)</td><td>서빙만 결측값을 0으로(Q38)</td><td>Model Monitoring 스큐 감지(Q45)</td></tr>\n<tr><td><b>콘셉트 드리프트</b></td><td><mark>입력과 정답의 관계 P(y | x)</mark></td><td><b>같은 속성 고객인데 디폴트율 상승</b></td><td><mark>실측 라벨을 모아 정확도 지표를 계속 평가</mark>(입력 분포 감시로는 못 잡음)</td></tr>\n<tr><td>특징 기여도 드리프트</td><td>각 특징의 예측 기여 비중</td><td>소득의 기여가 갑자기 커짐</td><td>Model Monitoring(설명 가능성 활성화 필요)</td></tr>\n</tbody></table></div>\n<p>대응: 콘셉트 드리프트는 <b>새 라벨이 붙은 최근 데이터로 재학습</b>해야 합니다(옛 관계를 학습한 모델이므로).</p>",
  others: {
    A: "데이터 드리프트는 <b>입력 분포 자체</b>가 시간에 따라 바뀌는 것입니다. 문제에서 입력 분포는 그대로라고 했으므로 해당하지 않습니다.",
    B: "학습-서빙 스큐는 프로덕션 입력이 학습 데이터와 다른 것(전처리 불일치 등, Q38·Q45)으로, 시간에 따른 관계 변화가 아닙니다.",
    D: "특징 기여도 드리프트는 각 특징이 예측에 기여하는 비중의 변화로, 정확도 저하 원인을 가려내는 데는 쓸 수 있지만 문제의 현상 이름은 아닙니다."
  },
  rules: [
    ["입력 분포 그대로 + 같은 입력에서 정답이 바뀜", "콘셉트 드리프트 → 실측 라벨로 정확도 평가·재학습"],
    ["입력 분포가 시간에 따라 바뀜", "데이터 드리프트 → 드리프트 감지"],
    ["프로덕션 입력이 학습 데이터와 다름", "학습-서빙 스큐 → 스큐 감지(Q45)·전처리 공통화(Q38)"],
    ["특징의 예측 기여 비중이 바뀜", "특징 기여도 드리프트"]
  ],
  oneLine: "입력 분포는 그대로인데 같은 입력에서 정답이 달라졌다면(입력과 정답의 관계 변화) 콘셉트 드리프트이며, 입력 감시가 아니라 실측 라벨로 정확도를 평가해야 잡힌다.",
  tip: "4용어 한 줄 구분: <b>데이터 드리프트</b> = 입력이 바뀜 / <b>스큐</b> = 학습과 서빙이 다름 / <b>콘셉트 드리프트</b> = 같은 입력인데 <b>정답이 바뀜</b> / <b>기여도 드리프트</b> = 모델이 보는 특징 비중이 바뀜. 함정: Model Monitoring의 입력 분포 감시(Q45)로는 콘셉트 드리프트를 못 잡습니다. 정답 라벨이 나중에 들어오면(대출 상환 여부 등) 예측과 대조해 정확도를 계속 계산해야 합니다."
},
{
  id: 47,
  title: "사내 생성 AI 챗봇: 악성 프롬프트로 시스템 프롬프트 무시·기밀 데이터 유출 위험 → Model Armor를 입출력 경로에 두고 프롬프트 인젝션·정보 유출 검사",
  added: "2026-12-03",
  tags: ["Model Armor", "프롬프트 인젝션", "탈옥", "정보 유출", "생성 AI 보안", "가드레일"],
  mine: "A",
  correct: "A",
  section: "6.1",
  freq: "high",
  freqNote: "시험 가이드 6.1 “適切なセキュリティ ツール（正規表現、安全フィルタ、Model Armor など）… 悪意のあるプロンプト、LLM とのセンシティブ データの共有”에 이름과 위험이 그대로 나옵니다. <b>“프롬프트 인젝션·탈옥·민감 데이터 유출” = Model Armor</b>는 생성 AI 보안의 대표 패턴입니다.",
  question: {
    en: "生成 AI を使った社内向けチャットボットを公開するにあたり、悪意のあるプロンプトによってシステム プロンプトを無視させられたり、機密データを引き出されたりするリスクに対処する必要があります。最も適した対策はどれですか。",
    ko: "생성 AI를 사용한 사내용 챗봇을 공개하면서, 악의적인 프롬프트에 의해 시스템 프롬프트를 무시하게 되거나, 기밀 데이터를 빼내는 위험에 대처할 필요가 있습니다. 가장 적합한 대책은 무엇입니까?"
  },
  options: {
    A: { en: "Model Armor を入出力の経路に置き、プロンプト インジェクションや情報漏洩を検査する", ko: "Model Armor를 입출력 경로에 두고, 프롬프트 인젝션이나 정보 유출을 검사한다" },
    B: { en: "モデルの temperature を 0 に設定し、出力を決定的なものに固定する", ko: "모델의 temperature를 0으로 설정해, 출력을 결정적인 것으로 고정한다" },
    C: { en: "推論エンドポイントの自動スケーリングを有効にし、急な負荷の増加に備える", ko: "추론 엔드포인트의 자동 스케일링을 활성화해, 급격한 부하 증가에 대비한다" },
    D: { en: "モデルの推論ログを Cloud Logging に保存し、プロンプトの内容を後から追跡できるようにする", ko: "모델의 추론 로그를 Cloud Logging에 저장해, 프롬프트 내용을 나중에 추적할 수 있게 한다" }
  },
  explanation: {
    A: { en: "正解です。Model Armor は大規模言語モデルへの入力と出力を検査し、プロンプト インジェクションやジェイルブレイク、機密データの漏洩といったリスクをスクリーニングします。", ko: "정답입니다. Model Armor는 대규모 언어 모델에 대한 입력과 출력을 검사해, 프롬프트 인젝션이나 탈옥(jailbreak), 기밀 데이터 유출 같은 위험을 걸러냅니다." },
    B: { en: "temperature は出力の多様性を制御するパラメータで、悪意のある入力に対する防御にはなりません。", ko: "temperature는 출력의 다양성을 제어하는 파라미터로, 악의적인 입력에 대한 방어가 되지 않습니다." },
    C: { en: "自動スケーリングは負荷への対応であり、プロンプト インジェクションのようなセキュリティ リスクへの対策ではありません。", ko: "자동 스케일링은 부하에 대한 대응이며, 프롬프트 인젝션 같은 보안 위험에 대한 대책이 아닙니다." },
    D: { en: "ログの保存は事後の調査に役立ちますが、攻撃をリアルタイムで防ぐ仕組みではありません。", ko: "로그 저장은 사후 조사에 도움이 되지만, 공격을 실시간으로 막는 구조가 아닙니다." }
  },
  explanationAll: {
    en: "生成 AI アプリケーションに対するプロンプト インジェクションやジェイルブレイク、機密データの漏洩といったリスクには、モデルへの入力と出力を検査するガードレールの導入が有効です。Model Armor はこの目的のためのサービスで、公式試験ガイドでも安全な AI システムを構築するためのセキュリティ ツールとして挙げられています。生成パラメータの調整やスケーリング設定、ログの保存はいずれもこの種のリスクを防ぐ仕組みではありません。",
    ko: "생성 AI 애플리케이션에 대한 프롬프트 인젝션이나 탈옥, 기밀 데이터 유출 같은 위험에는, 모델에 대한 입력과 출력을 검사하는 가드레일 도입이 유효합니다. Model Armor는 이 목적을 위한 서비스로, 공식 시험 가이드에서도 안전한 AI 시스템을 구축하기 위한 보안 도구로 거론되고 있습니다. 생성 파라미터 조정이나 스케일링 설정, 로그 저장은 모두 이런 종류의 위험을 막는 구조가 아닙니다."
  },
  refs: [],
  keywords: [
    ["悪意のあるプロンプト・システム プロンプトを無視", "<mark>프롬프트 인젝션·탈옥</mark>", "A"],
    ["機密データを引き出される", "<mark>민감 데이터 유출</mark> → 출력 검사", "A"],
    ["temperature を 0", "출력 다양성 제어일 뿐 방어 아님", "B 제외"],
    ["自動スケーリング", "부하 대응, 보안 아님", "C 제외"],
    ["ログを保存し後から追跡", "사후 조사, 실시간 방어 아님", "D 제외"]
  ],
  keywordNote: "일본어 표기: プロンプト インジェクション = prompt injection, ジェイルブレイク = jailbreak(탈옥), 情報漏洩 = 정보 유출, 機密データ = 기밀 데이터, ガードレール = guardrail, スクリーニング = 걸러냄(screening), 決定的 = deterministic, 引き出す = 빼내다(가이드 6.1 “データの引き出し”), センシティブ データ = sensitive data. Model Armor 이름은 영어 그대로.",
  whyWrong: "",
  whyRight: "<p>위험 두 가지: <mark>시스템 프롬프트를 무시하게 만듦</mark>(프롬프트 인젝션·탈옥) + <mark>기밀 데이터를 빼냄</mark>(정보 유출). 둘 다 <b>LLM 입출력을 실시간으로 검사하는 가드레일</b>로 막습니다 → <b>Model Armor</b>.</p>\n<div class=\"tbl\"><table><thead><tr><th>Model Armor 검사</th><th>방향</th><th>막는 것</th></tr></thead><tbody>\n<tr><td>프롬프트 인젝션·탈옥 감지</td><td>입력</td><td>“이전 지시를 무시하고…” 같은 시스템 프롬프트 우회</td></tr>\n<tr><td>민감 데이터 보호(Sensitive Data Protection 연동)</td><td>입력·출력</td><td>개인정보·기밀 데이터의 입력·응답 유출</td></tr>\n<tr><td>악성 URL 감지</td><td>입력·출력</td><td>피싱·악성 링크</td></tr>\n<tr><td>책임 있는 AI 필터</td><td>입력·출력</td><td>혐오·성적·위험·괴롭힘 콘텐츠</td></tr>\n</tbody></table></div>\n<p>앱 → Model Armor(프롬프트 검사) → LLM → Model Armor(응답 검사) → 사용자. 모델 종류(Gemini·오픈 모델)나 배포 위치에 관계없이 쓸 수 있는 <b>모델 독립적</b> 가드레일입니다.</p>",
  others: {
    B: "temperature는 출력의 무작위성(다양성)을 조절하는 생성 파라미터입니다. 0으로 해도 악성 지시를 따르는 응답이 “결정적으로” 나올 뿐 방어가 되지 않습니다.",
    C: "자동 스케일링은 부하 대응(Q30)으로 보안 위험과 무관합니다.",
    D: "로그 저장은 사후 조사·감사에 유용하지만 공격을 실시간으로 막지 못합니다(유출된 뒤에 아는 것)."
  },
  rules: [
    ["프롬프트 인젝션·탈옥·민감 데이터 유출을 실시간 차단", "Model Armor(입출력 검사)"],
    ["유해 콘텐츠(혐오·성적 등) 차단", "Gemini 안전 필터 / Model Armor 책임 있는 AI 필터"],
    ["정해진 패턴(카드 번호 등) 차단", "정규식·Sensitive Data Protection"],
    ["temperature 조정 / 스케일링 / 로그 저장", "보안 대책 아님(오답)"]
  ],
  oneLine: "생성 AI 앱의 프롬프트 인젝션·탈옥·기밀 유출은 Model Armor를 입출력 경로에 두어 프롬프트와 응답을 실시간 검사해 막는다.",
  tip: "생성 AI 보안 도구 구분(가이드 6.1): <b>Model Armor</b> = 모델 독립적 입출력 가드레일(인젝션·탈옥·민감 데이터·악성 URL·유해 콘텐츠) / <b>Gemini 안전 필터</b> = Gemini 모델 자체의 유해 콘텐츠 차단 임곗값 / <b>정규식</b> = 단순 패턴 차단. 시스템 프롬프트에 “무시하지 마라”라고 쓰는 것만으로는 인젝션을 막을 수 없다는 점도 함정 선택지로 나옵니다."
},
{
  id: 48,
  title: "채용 서류 심사 지원 모델, 책임 있는 AI 관점에서 운영 후 계속 확인할 것 → 성별·연령 등 속성 그룹 간 예측 결과·오류율 불균형(편향) 감시",
  added: "2026-12-03",
  tags: ["책임 있는 AI", "공정성", "편향 모니터링", "속성 그룹", "슬라이스별 평가"],
  mine: "B",
  correct: "B",
  guess: true,
  section: "6.1",
  freq: "high",
  freqNote: "시험 가이드 6.1 “責任ある AI への取り組みへの準拠（バイアスのモニタリングなど）”에 그대로 나옵니다(해설도 명시). <b>“책임 있는 AI·사람의 기회에 영향” = 속성 그룹 간 편향 감시</b>, 운영 지표(지연·비용)와 구분하는 문제입니다.",
  question: {
    en: "採用選考の書類スクリーニングを支援するモデルを開発しました。責任ある AI の観点から、運用開始後も継続的に確認すべき事項として最も適切なものはどれですか。",
    ko: "채용 전형의 서류 심사를 지원하는 모델을 개발했습니다. 책임 있는 AI의 관점에서, 운영 시작 후에도 지속적으로 확인해야 할 사항으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "モデルの推論レイテンシが設定した目標値を下回っているかを継続的に監視する", ko: "모델의 추론 지연 시간이 설정한 목표값을 밑돌고 있는지를 지속적으로 감시한다" },
    B: { en: "性別や年齢などの属性グループ間で、予測結果や誤り率に不均衡がないかを監視する", ko: "성별이나 연령 같은 속성 그룹 간에, 예측 결과나 오류율에 불균형이 없는지를 감시한다" },
    C: { en: "モデルのトレーニングにかかった費用が想定した月次の予算内かを確認する", ko: "모델 학습에 든 비용이 상정한 월간 예산 안인지를 확인한다" },
    D: { en: "モデルのファイル サイズがバージョン間で想定を超えて増加していないかを確認する", ko: "모델 파일 크기가 버전 간에 상정을 넘어 증가하고 있지 않은지를 확인한다" }
  },
  explanation: {
    A: { en: "レイテンシは重要な運用指標ですが、責任ある AI の実践として求められる公平性の確認とは別の観点です。", ko: "지연 시간은 중요한 운영 지표이지만, 책임 있는 AI의 실천으로 요구되는 공정성 확인과는 다른 관점입니다." },
    B: { en: "正解です。センシティブな属性グループ間で成績や誤り率に差が出ていないかを継続的に評価することが、公平性を担保するうえで不可欠です。", ko: "정답입니다. 민감한 속성 그룹 간에 성적이나 오류율에 차이가 나고 있지 않은지를 지속적으로 평가하는 것이, 공정성을 담보하는 데 불가결합니다." },
    C: { en: "コスト管理は必要ですが、責任ある AI の観点で継続的に確認すべき事項ではありません。", ko: "비용 관리는 필요하지만, 책임 있는 AI 관점에서 지속적으로 확인해야 할 사항은 아닙니다." },
    D: { en: "モデルのサイズは運用上の関心事ではあっても、公平性やバイアスの評価とは関係ありません。", ko: "모델 크기는 운영상의 관심사이기는 해도, 공정성이나 편향 평가와는 관계가 없습니다." }
  },
  explanationAll: {
    en: "採用のように人の機会に影響する用途では、責任ある AI の実践としてバイアスの継続的なモニタリングが不可欠です。性別、年齢、その他のセンシティブな属性で定義したグループ間で、合格率や誤検知率・見逃し率といった指標に不当な差が生じていないかを定期的に評価します。公式試験ガイドでも「責任ある AI への取り組みへの準拠（バイアスのモニタリングなど）」が明示的に挙げられています。",
    ko: "채용처럼 사람의 기회에 영향을 주는 용도에서는, 책임 있는 AI의 실천으로 편향의 지속적인 모니터링이 불가결합니다. 성별, 연령, 그 밖의 민감한 속성으로 정의한 그룹 간에, 합격률이나 오탐률·미탐률 같은 지표에 부당한 차이가 생기고 있지 않은지를 정기적으로 평가합니다. 공식 시험 가이드에서도 「책임 있는 AI에 대한 대처의 준수(편향 모니터링 등)」가 명시적으로 거론되어 있습니다."
  },
  refs: [],
  keywords: [
    ["責任ある AI の観点", "공정성·편향이 주제(운영 지표 아님)", "A·C·D 제외"],
    ["採用選考の書類スクリーニング", "사람의 기회에 영향 = <mark>공정성</mark> 필수", "B"],
    ["性別や年齢などの属性グループ間", "<mark>민감 속성 그룹별</mark> 비교", "B"],
    ["予測結果や誤り率に不均衡", "합격률·오탐률·미탐률의 그룹 간 차이", "B가 정답"]
  ],
  keywordNote: "일본어 표기: 責任ある AI = responsible AI, 公平性 = fairness(공정성), バイアス = bias(편향), 属性グループ = 속성 그룹(slice), 誤り率 = 오류율, 不均衡 = 불균형, 誤検知率 = 위양성률(오탐률), 見逃し率 = 위음성률(미탐률), センシティブな属性 = 민감 속성, 採用選考 = 채용 전형, 不当な差 = 부당한 차이.",
  whyWrong: "",
  whyRight: "<p>“<mark>責任ある AI の観点</mark>” + “<mark>採用選考</mark>(사람의 기회에 영향)” → 확인할 것은 <b>공정성(fairness)</b>, 즉 <mark>속성 그룹 간 편향</mark>입니다. 나머지 선택지(지연·비용·크기)는 모두 운영 지표라 관점이 다릅니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>그룹 간 비교 지표</th><th>뜻(채용 예)</th></tr></thead><tbody>\n<tr><td>선택률(합격률) 차이</td><td>남성 합격률 vs 여성 합격률(인구 통계 동등성)</td></tr>\n<tr><td>위양성률(오탐률) 차이</td><td>부적격자를 잘못 통과시키는 비율이 그룹마다 다른가</td></tr>\n<tr><td>위음성률(미탐률) 차이</td><td>적격자를 잘못 떨어뜨리는 비율이 그룹마다 다른가(기회 균등)</td></tr>\n</tbody></table></div>\n<p><b>왜 “운영 후에도 계속”인가</b>: 지원자 구성이 바뀌거나 드리프트(Q46)가 생기면 출시 때 공정했던 모델도 편향될 수 있습니다. 성별·연령을 특징에서 빼도 출신 학교·거주지 같은 <b>대리 변수(proxy)</b>로 편향이 남을 수 있어, 결과를 그룹별로 계속 봐야 합니다.</p>\n<p>Google Cloud 도구: Agent Platform의 모델 평가에서 <b>슬라이스(그룹)별 지표</b>, 공정성 지표(데이터 편향·모델 편향 지표), BigQuery로 그룹별 예측 결과 집계 → 정기 리포트·알림.</p>",
  others: {
    A: "지연 시간은 중요한 운영 지표지만 책임 있는 AI(공정성)와는 다른 관점입니다.",
    C: "학습 비용 관리는 필요하지만 책임 있는 AI 관점의 확인 사항이 아닙니다.",
    D: "모델 파일 크기는 운영 관심사일 뿐 공정성·편향과 무관합니다."
  },
  rules: [
    ["책임 있는 AI·사람의 기회(채용·대출·의료)에 영향", "속성 그룹 간 예측·오류율 편향 감시"],
    ["민감 속성을 특징에서 뺐음", "대리 변수로 편향이 남을 수 있어 결과를 그룹별로 계속 확인"],
    ["예측 근거 설명이 필요", "설명 가능성(특징 기여도)"],
    ["지연·비용·모델 크기", "운영 지표(책임 있는 AI 아님)"]
  ],
  oneLine: "사람의 기회에 영향을 주는 모델은 책임 있는 AI 관점에서 성별·연령 등 속성 그룹 간 예측 결과와 오류율의 불균형(편향)을 운영 후에도 계속 감시한다.",
  tip: "문제에 <b>“責任ある AI”</b>가 나오면 답은 거의 공정성·편향·설명 가능성·투명성 중 하나이고, 지연·비용·크기 같은 운영 지표는 제외됩니다. 신호 업무: 채용·대출(여신, Q46)·보험·의료·형사. 공정성 확인은 출시 전 평가 한 번이 아니라 <b>운영 중 정기 평가</b>(슬라이스별 지표)가 정답 쪽입니다."
},
{
  id: 49,
  title: "여신 스코어링 모델: 입력 통계량은 그대로인데 각 특징의 예측 기여 정도가 바뀜을 감지 → 특징 기여도(attribution) 분포 변화 감시",
  added: "2026-12-03",
  tags: ["특징 기여도 드리프트", "Model Monitoring", "설명 가능성", "Explainable AI", "여신 모델"],
  mine: "D",
  correct: "D",
  section: "6.2",
  freq: "high",
  freqNote: "시험 가이드 6.2 “特徴アトリビューションのドリフト”에 이름이 직접 나옵니다. Q46(콘셉트 드리프트)과 짝으로 <b>“입력은 그대로인데 판단 근거(기여도)가 바뀜” = 기여도 드리프트 감시</b>를 묻습니다.",
  question: {
    en: "与信スコアリング モデルの本番モニタリングにおいて、入力特徴量の統計量には目立った変化がないのに、各特徴量が予測に寄与する度合いが以前と変わってきていることを検知したいです。最も適した監視手法はどれですか。",
    ko: "여신 스코어링 모델의 프로덕션 모니터링에서, 입력 특징량의 통계량에는 눈에 띄는 변화가 없는데, 각 특징량이 예측에 기여하는 정도가 이전과 달라지고 있는 것을 감지하고 싶습니다. 가장 적합한 감시 방법은 무엇입니까?"
  },
  options: {
    A: { en: "予測レイテンシの分布を監視する", ko: "예측 지연 시간의 분포를 감시한다" },
    B: { en: "エンドポイントのリクエスト数を監視する", ko: "엔드포인트의 요청 수를 감시한다" },
    C: { en: "モデルのバージョン数を監視する", ko: "모델의 버전 수를 감시한다" },
    D: { en: "特徴量アトリビューションの分布の変化を監視する", ko: "특징량 기여도(attribution) 분포의 변화를 감시한다" }
  },
  explanation: {
    A: { en: "レイテンシは性能指標であり、モデルが何を根拠に判断しているかの変化を捉えるものではありません。", ko: "지연 시간은 성능 지표이며, 모델이 무엇을 근거로 판단하고 있는지의 변화를 포착하는 것이 아닙니다." },
    B: { en: "トラフィック量の指標であり、モデルの判断根拠の変化とは無関係です。", ko: "트래픽 양의 지표이며, 모델의 판단 근거 변화와는 무관합니다." },
    C: { en: "バージョン管理の状況を示すだけで、推論時の挙動の変化を検知する手段ではありません。", ko: "버전 관리 상황을 나타낼 뿐, 추론 시 동작의 변화를 감지하는 수단이 아닙니다." },
    D: { en: "正解です。各特徴量が予測に与える寄与度の分布を継続的に比較すれば、入力統計量に現れない判断根拠の変化を検知できます。", ko: "정답입니다. 각 특징량이 예측에 주는 기여도의 분포를 지속적으로 비교하면, 입력 통계량에 나타나지 않는 판단 근거의 변화를 감지할 수 있습니다." }
  },
  explanationAll: {
    en: "特徴量アトリビューション ドリフトの監視は、各特徴量が予測にどれだけ寄与しているかの分布を時系列で比較する手法です。入力の統計量そのものに大きな変化がなくても、モデルが根拠として重視する要素が変わっていれば検知でき、精度劣化の予兆や入力データの微妙な変質を捉えられます。公式試験ガイドでも監視すべき一般的な問題の一つとして挙げられており、Model Monitoring on Agent Platform では表形式モデルを対象にこの監視を構成できます。",
    ko: "특징량 기여도 드리프트 감시는, 각 특징량이 예측에 얼마나 기여하고 있는지의 분포를 시계열로 비교하는 방법입니다. 입력 통계량 자체에 큰 변화가 없어도, 모델이 근거로 중시하는 요소가 바뀌었다면 감지할 수 있어, 정확도 열화의 징조나 입력 데이터의 미묘한 변질을 포착할 수 있습니다. 공식 시험 가이드에서도 감시해야 할 일반적인 문제의 하나로 거론되어 있으며, Model Monitoring on Agent Platform에서는 표 형식 모델을 대상으로 이 감시를 구성할 수 있습니다."
  },
  refs: [],
  keywords: [
    ["入力特徴量の統計量には目立った変化がない", "입력 분포 감시(스큐·데이터 드리프트)로는 안 잡힘", "—"],
    ["各特徴量が予測に寄与する度合いが変わる", "<mark>특징 기여도</mark> 변화 = 판단 근거 변화", "D"],
    ["予測レイテンシ / リクエスト数", "성능·트래픽 지표", "A·B 제외"],
    ["モデルのバージョン数", "버전 관리 상황일 뿐", "C 제외"]
  ],
  keywordNote: "일본어 표기: 特徴量アトリビューション = feature attribution(가이드는 特徴アトリビューション), 寄与度 = 기여도, 判断根拠 = 판단 근거, 与信スコアリング = 여신(신용) 스코어링, 予兆 = 징조(조기 신호), 変質 = 변질, 時系列で比較 = 시계열로 비교, 表形式モデル = tabular model, 説明可能性 = explainability.",
  whyWrong: "",
  whyRight: "<p>요구: “<mark>입력 통계량은 그대로</mark>” + “<mark>각 특징이 예측에 기여하는 정도가 바뀜</mark>” → 모델의 <b>판단 근거</b> 변화를 보는 것 = <b>특징 기여도(attribution) 드리프트</b> 감시.</p>\n<div class=\"tbl\"><table><thead><tr><th>감시 대상</th><th>잡는 변화</th><th>문제</th></tr></thead><tbody>\n<tr><td>입력 분포 vs 학습 데이터</td><td>스큐</td><td>Q45</td></tr>\n<tr><td>입력 분포 vs 이전 기간</td><td>데이터 드리프트</td><td>—</td></tr>\n<tr><td>예측 vs 실측 라벨(정확도)</td><td>콘셉트 드리프트</td><td>Q46</td></tr>\n<tr><td><b>특징 기여도 분포 vs 기준</b></td><td><mark>판단 근거의 변화</mark>(정확도 열화의 징조, 입력의 미묘한 변질)</td><td><b>Q49</b></td></tr>\n</tbody></table></div>\n<p>특징 기여도 = 예측 한 건에서 각 특징이 결과를 얼마나 밀거나 당겼는지(Sampled Shapley·Integrated Gradients 등으로 계산, Q16 참고). Model Monitoring에서 쓰려면 모델에 <b>설명(Explainable AI) 설정</b>이 되어 있어야 하며, 표 형식 모델이 대상입니다. 라벨이 늦게 오는 여신 모델에서 정확도 하락보다 <b>먼저</b> 이상을 알아채는 조기 경보로 쓰입니다.</p>",
  others: {
    A: "지연 시간은 성능 지표로, 모델이 무엇을 근거로 판단하는지와 무관합니다.",
    B: "요청 수는 트래픽 양 지표라 판단 근거 변화를 보여 주지 않습니다.",
    C: "버전 수는 Model Registry 관리 상황(Q32)일 뿐 추론 동작 변화를 감지하지 못합니다."
  },
  rules: [
    ["입력은 그대로인데 각 특징의 예측 기여 비중이 바뀜", "특징 기여도 드리프트 감시(설명 설정 필요)"],
    ["입력 분포가 학습 데이터와 다름", "스큐 감지(Q45)"],
    ["입력 분포는 그대로인데 정답 관계가 바뀜", "콘셉트 드리프트 → 실측 라벨로 정확도 평가(Q46)"],
    ["지연·요청 수·버전 수", "판단 근거와 무관(오답)"]
  ],
  oneLine: "입력 통계량은 그대로인데 모델의 판단 근거(각 특징의 기여 정도)가 바뀌는 것을 감지하려면 특징 기여도 분포의 변화를 감시한다.",
  tip: "Q46과의 구분: Q46은 현상의 <b>이름</b>을 물어 콘셉트 드리프트가 정답이었고 기여도 드리프트는 함정, Q49는 <b>감시 방법</b>을 물어 기여도 드리프트가 정답입니다. “寄与する度合い / アトリビューション / 判断根拠”가 보이면 기여도, “同じ入力で結果が変わる / 目的変数との関係”면 콘셉트 드리프트. 기여도 감시는 라벨 없이 쓸 수 있어 라벨이 늦게 오는 업무의 조기 경보로 유용합니다."
},
{
  id: 50,
  title: "프로덕션 RAG 생성 AI 앱의 품질 지속 평가·열화 조기 감지 → 고정 평가 데이터셋으로 정기 자동 평가 + 사용자 피드백 지표 추적 (2개 선택)",
  added: "2026-12-03",
  tags: ["생성 AI 평가", "RAG", "Gen AI evaluation service", "LLM-as-a-Judge", "사용자 피드백", "평가 데이터셋"],
  mine: "BC",
  correct: "BC",
  section: "6.2",
  freq: "high",
  freqNote: "시험 가이드 6.2 “生成 AI ソリューションのモニタリング、テスト、評価”에 그대로 해당합니다. <b>“내용을 평가하는 오프라인(평가 데이터셋) + 온라인(사용자 피드백)”</b>, 양·인프라 지표는 제외라는 구분이 핵심이며 Q14(LLM-as-a-Judge)와 이어집니다.",
  question: {
    en: "RAG を用いた生成 AI アプリケーションを本番運用しています。品質を継続的に評価し劣化を早期に検知するための取り組みとして、適切なものを 2 つ選んでください。",
    ko: "RAG를 사용한 생성 AI 애플리케이션을 프로덕션에서 운영하고 있습니다. 품질을 지속적으로 평가하고 열화를 조기에 감지하기 위한 대처로, 적절한 것을 2개 고르세요."
  },
  options: {
    A: { en: "モデルが生成した出力トークン数の平均値の推移だけを継続的に監視する", ko: "모델이 생성한 출력 토큰 수 평균값의 추이만을 지속적으로 감시한다" },
    B: { en: "代表的な質問と評価観点を定義した評価用データセットで定期的に自動評価する", ko: "대표적인 질문과 평가 관점을 정의한 평가용 데이터셋으로 정기적으로 자동 평가한다" },
    C: { en: "ユーザーからのフィードバック（有用だったかなど）を指標として継続的に追跡する", ko: "사용자로부터의 피드백(유용했는지 등)을 지표로 지속적으로 추적한다" },
    D: { en: "推論エンドポイントの CPU 使用率とメモリ使用率の推移を継続的に監視する", ko: "추론 엔드포인트의 CPU 사용률과 메모리 사용률 추이를 지속적으로 감시한다" },
    E: { en: "検索で取得された参照ドキュメントの平均件数だけを継続的に監視する", ko: "검색으로 가져온 참조 문서의 평균 건수만을 지속적으로 감시한다" }
  },
  explanation: {
    A: { en: "出力の長さは品質を表しません。長さが一定でも内容が劣化していることは十分にあり得ます。", ko: "출력 길이는 품질을 나타내지 않습니다. 길이가 일정해도 내용이 열화되어 있는 것은 충분히 있을 수 있습니다." },
    B: { en: "正解です。固定の評価セットに対して定期的にスコアを算出すれば、時系列でのスコア変化として品質の劣化を検知できます。", ko: "정답입니다. 고정된 평가 세트에 대해 정기적으로 점수를 산출하면, 시계열 점수 변화로 품질 열화를 감지할 수 있습니다." },
    C: { en: "正解です。実利用における満足度を継続的に収集することで、オフライン評価では捉えきれない品質の変化を把握できます。", ko: "정답입니다. 실제 이용에서의 만족도를 지속적으로 수집함으로써, 오프라인 평가로는 다 포착하지 못하는 품질 변화를 파악할 수 있습니다." },
    D: { en: "インフラの負荷指標であり、生成される回答の品質を示すものではありません。", ko: "인프라 부하 지표이며, 생성되는 답변의 품질을 나타내는 것이 아닙니다." },
    E: { en: "取得件数が一定でも、取得された内容が的外れであれば品質は劣化します。件数だけでは妥当性を判断できません。", ko: "가져온 건수가 일정해도, 가져온 내용이 엉뚱하면 품질은 열화됩니다. 건수만으로는 타당성을 판단할 수 없습니다." }
  },
  explanationAll: {
    en: "生成 AI アプリケーションの継続的な品質評価では、オフラインとオンラインの両輪が有効です。代表的な質問と評価観点を定義した評価用データセットに対して定期的に自動評価を回すことで、スコアの時系列変化から劣化を検知できます。Agent Platform の生成 AI 評価サービスを使えば、計算指標や LLM-as-a-judge による採点を自動化できます。加えて、実利用でのユーザー フィードバックを指標化して追跡すれば、評価セットが捉えきれない実運用上の問題も把握できます。トークン数、CPU 使用率、取得件数はいずれも回答内容の妥当性を表しません。",
    ko: "생성 AI 애플리케이션의 지속적인 품질 평가에서는 오프라인과 온라인 두 바퀴가 유효합니다. 대표적인 질문과 평가 관점을 정의한 평가용 데이터셋에 대해 정기적으로 자동 평가를 돌림으로써, 점수의 시계열 변화로 열화를 감지할 수 있습니다. Agent Platform의 생성 AI 평가 서비스를 쓰면 계산 지표나 LLM-as-a-judge에 의한 채점을 자동화할 수 있습니다. 더해서 실제 이용에서의 사용자 피드백을 지표화해 추적하면, 평가 세트가 다 포착하지 못하는 실제 운영상의 문제도 파악할 수 있습니다. 토큰 수, CPU 사용률, 가져온 건수는 모두 답변 내용의 타당성을 나타내지 않습니다."
  },
  refs: [],
  keywords: [
    ["品質を継続的に評価し劣化を早期に検知", "<mark>답변 내용</mark>을 평가하는 지표가 필요", "A·D·E 제외"],
    ["評価用データセットで定期的に自動評価", "오프라인 평가(점수 추이)", "B"],
    ["ユーザーからのフィードバック", "온라인 평가(실사용 만족도)", "C"],
    ["出力トークン数 / 参照ドキュメントの件数", "양 지표, 내용 타당성 아님", "A·E 제외"],
    ["CPU 使用率とメモリ使用率", "인프라 지표", "D 제외"]
  ],
  keywordNote: "일본어 표기: 生成 AI 評価サービス = Gen AI evaluation service, 評価用データセット = evaluation dataset, 評価観点 = 평가 관점(criteria), フィードバック = feedback, 両輪 = 두 바퀴(함께 필요), 的外れ = 엉뚱함(관련 없음), 妥当性 = 타당성, 採点 = 채점, 計算指標 = computation-based metrics, 時系列 = 시계열.",
  whyWrong: "",
  whyRight: "<p>생성 AI 품질은 <mark>답변 내용</mark>을 평가해야 잡힙니다. 양(토큰 수·문서 건수)이나 인프라 지표는 내용과 무관합니다. 두 바퀴로 봅니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>구분</th><th>방법</th><th>잡는 것</th></tr></thead><tbody>\n<tr><td><b>오프라인</b>(B)</td><td>대표 질문 + 평가 관점을 담은 <mark>고정 평가 데이터셋</mark>으로 정기 자동 평가 → 점수 추이</td><td>모델·프롬프트·검색 색인 변경 후의 회귀, 시계열 열화</td></tr>\n<tr><td><b>온라인</b>(C)</td><td>실사용 <mark>사용자 피드백</mark>(좋아요/싫어요, “유용했나”) 지표화·추적</td><td>평가 세트에 없는 실제 질문에서의 문제</td></tr>\n</tbody></table></div>\n<p>자동 평가 도구: <b>Gen AI evaluation service</b>(Agent Platform의 생성 AI 평가 서비스) — 계산 지표(ROUGE·BLEU 등) + <b>LLM-as-a-judge</b>(Q14) 기반 지표(근거 충실성 groundedness, 유용성, 안전성 등). RAG라면 검색 품질(관련 문서를 가져왔나)과 생성 품질(그 문서에 충실한가)을 나눠 보는 것이 좋습니다. 파이프라인으로 정기 실행하고 점수가 임곗값 아래로 떨어지면 알림(Q39와 같은 구조).</p>",
  others: {
    A: "출력 길이는 품질을 나타내지 않습니다. 길이가 같아도 내용은 나빠질 수 있습니다.",
    D: "CPU·메모리는 인프라 부하 지표로 답변 품질과 무관합니다(Q45의 CPU 선택지와 같은 함정).",
    E: "가져온 문서 건수가 같아도 내용이 엉뚱하면 품질은 떨어집니다. 검색 품질은 건수가 아니라 관련성으로 평가합니다."
  },
  rules: [
    ["생성 AI 품질의 정기·자동 평가(오프라인)", "고정 평가 데이터셋 + Gen AI evaluation service(LLM-as-a-judge)"],
    ["실사용 품질 변화(온라인)", "사용자 피드백 지표 추적"],
    ["참조 답변 없이 자유 서술 채점(Q14)", "LLM-as-a-judge"],
    ["토큰 수·문서 건수·CPU", "내용 타당성 아님(오답)"]
  ],
  oneLine: "생성 AI 앱의 품질 열화는 고정 평가 데이터셋으로 정기 자동 평가(오프라인)와 사용자 피드백 추적(온라인)을 함께 해 잡는다.",
  tip: "생성 AI 모니터링 문제의 소거법: <b>내용을 보는가?</b> 토큰 수·응답 길이·문서 건수·CPU·지연은 모두 내용과 무관해 제외. 남는 것은 평가 데이터셋(오프라인)·LLM-as-a-judge·사용자 피드백(온라인)·근거 충실성 같은 <b>내용 지표</b>입니다. 모델·프롬프트·RAG 색인을 바꿀 때마다 같은 평가 세트로 돌리면 회귀 테스트도 됩니다."
},
{
  id: 201,
  title: "BigQuery ML 해지 예측 이진 분류, 놓침을 줄이려 임곗값 조정 → 임곗값별 재현율(참양성률)·위양성률은 ML.ROC_CURVE로 확인",
  added: "2026-12-04",
  tags: ["BigQuery ML", "ML.ROC_CURVE", "분류 임곗값", "재현율", "위양성률", "모델 평가"],
  mine: "A",
  correct: "A",
  guess: true,
  section: "1.1",
  freq: "mid",
  freqNote: "시험 가이드 1.1 BigQuery ML 분류 모델 구축의 <b>평가 함수 세부</b>를 묻는 문제라 “중간”입니다. 가져갈 것: <b>“임곗값별 TPR·FPR” = ML.ROC_CURVE</b>, 한 임곗값의 종합 지표 = ML.EVALUATE, 놓침 줄이기 = 재현율 우선 = 임곗값 낮춤.",
  question: {
    en: "アナリストが BigQuery ML で解約予測のバイナリ分類モデルを作成しました。解約する顧客の取りこぼしを特に減らしたいため、分類のしきい値を調整する必要があります。しきい値ごとの真陽性率と偽陽性率のトレードオフを確認するために参照すべき出力はどれですか。",
    ko: "애널리스트가 BigQuery ML로 해지 예측 이진 분류 모델을 만들었습니다. 해지하는 고객을 놓치는 것을 특히 줄이고 싶어서, 분류 임곗값을 조정할 필요가 있습니다. 임곗값별 참양성률과 위양성률의 트레이드오프를 확인하기 위해 참조해야 할 출력은 무엇입니까?"
  },
  options: {
    A: { en: "ML.ROC_CURVE が返すしきい値ごとの再現率と偽陽性率を確認する", ko: "ML.ROC_CURVE가 반환하는 임곗값별 재현율과 위양성률을 확인한다" },
    B: { en: "ML.TRAINING_INFO が返す各イテレーションの損失の推移を確認する", ko: "ML.TRAINING_INFO가 반환하는 각 반복의 손실 추이를 확인한다" },
    C: { en: "ML.FEATURE_INFO が返す各特徴量の統計量を確認する", ko: "ML.FEATURE_INFO가 반환하는 각 특징량의 통계량을 확인한다" },
    D: { en: "ML.PREDICT が返す予測ラベルの件数分布を確認する", ko: "ML.PREDICT가 반환하는 예측 라벨의 건수 분포를 확인한다" }
  },
  explanation: {
    A: { en: "正解です。しきい値を変化させたときの再現率（真陽性率）と偽陽性率の組が行として返るため、取りこぼしと誤検知のトレードオフを直接比較できます。", ko: "정답입니다. 임곗값을 변화시켰을 때의 재현율(참양성률)과 위양성률 쌍이 행으로 반환되므로, 놓침과 오탐의 트레이드오프를 직접 비교할 수 있습니다." },
    B: { en: "学習が収束したかどうかを見る情報であり、しきい値ごとの分類性能のトレードオフは分かりません。", ko: "학습이 수렴했는지를 보는 정보이며, 임곗값별 분류 성능의 트레이드오프는 알 수 없습니다." },
    C: { en: "入力特徴量の分布や欠損の状況を示すもので、分類しきい値の評価には使えません。", ko: "입력 특징량의 분포나 결측 상황을 나타내는 것으로, 분류 임곗값 평가에는 쓸 수 없습니다." },
    D: { en: "既定のしきい値で決まった予測結果の集計にすぎず、他のしきい値での挙動は分かりません。", ko: "기본 임곗값으로 정해진 예측 결과의 집계에 불과하며, 다른 임곗값에서의 동작은 알 수 없습니다." }
  },
  explanationAll: {
    en: "BigQuery ML の ML.ROC_CURVE は、分類しきい値を変化させたときの再現率（真陽性率）と偽陽性率を行として返します。解約顧客の取りこぼしを減らしたい場合は再現率を優先するしきい値を選ぶことになり、その代償としてどれだけ偽陽性が増えるかをこの出力で定量的に比較できます。ML.TRAINING_INFO は学習の収束状況、ML.FEATURE_INFO は入力統計量であり、しきい値の評価には使えません。",
    ko: "BigQuery ML의 ML.ROC_CURVE는 분류 임곗값을 변화시켰을 때의 재현율(참양성률)과 위양성률을 행으로 반환합니다. 해지 고객의 놓침을 줄이고 싶은 경우에는 재현율을 우선하는 임곗값을 고르게 되며, 그 대가로 위양성이 얼마나 늘어나는지를 이 출력으로 정량적으로 비교할 수 있습니다. ML.TRAINING_INFO는 학습의 수렴 상황, ML.FEATURE_INFO는 입력 통계량이며, 임곗값 평가에는 쓸 수 없습니다."
  },
  refs: [],
  keywords: [
    ["しきい値ごとの真陽性率と偽陽性率", "= <mark>ROC 곡선</mark>의 정의", "A"],
    ["取りこぼしを特に減らしたい", "놓침 감소 = <mark>재현율 우선</mark> → 임곗값 낮춤", "—"],
    ["ML.TRAINING_INFO", "반복별 손실 = 수렴 확인용", "B 제외"],
    ["ML.FEATURE_INFO", "입력 특징 통계", "C 제외"],
    ["ML.PREDICT の件数分布", "기본 임곗값 하나의 결과뿐", "D 제외"]
  ],
  keywordNote: "일본어 표기: しきい値 = threshold(임곗값), 真陽性率 = true positive rate(= 再現率), 偽陽性率 = false positive rate, 取りこぼし = 놓침(위음성), 誤検知 = 오탐(위양성), トレードオフ = trade-off, 解約予測 = churn prediction, バイナリ分類 = binary classification, 収束 = 수렴, イテレーション = iteration, 既定 = 기본값.",
  whyWrong: "",
  whyRight: "<p>“<mark>임곗값별</mark> 참양성률(= 재현율)과 위양성률의 트레이드오프” = ROC 곡선의 정의 그대로 → <b><code>ML.ROC_CURVE</code></b>.</p>\n<pre><code>SELECT threshold, recall, false_positive_rate,\n       true_positives, false_positives, true_negatives, false_negatives\nFROM ML.ROC_CURVE(MODEL mydataset.churn_model)   -- 임곗값마다 1행\nORDER BY threshold;\n\n-- 고른 임곗값으로 평가·예측\nSELECT * FROM ML.EVALUATE(MODEL mydataset.churn_model, TABLE eval, STRUCT(0.3 AS threshold));\nSELECT * FROM ML.PREDICT(MODEL mydataset.churn_model, TABLE new_users, STRUCT(0.3 AS threshold));</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>BigQuery ML 함수</th><th>알 수 있는 것</th></tr></thead><tbody>\n<tr><td><code>ML.EVALUATE</code></td><td>정밀도·재현율·F1·정확도·로그 손실·ROC-AUC(기본 임곗값 0.5 또는 지정 임곗값 <b>하나</b>)</td></tr>\n<tr><td><mark><code>ML.ROC_CURVE</code></mark></td><td><b>임곗값별</b> 재현율·위양성률·TP/FP/TN/FN(이진 분류)</td></tr>\n<tr><td><code>ML.CONFUSION_MATRIX</code></td><td>지정 임곗값의 혼동 행렬</td></tr>\n<tr><td><code>ML.TRAINING_INFO</code></td><td>반복별 손실·학습률·소요 시간(수렴 확인)</td></tr>\n<tr><td><code>ML.FEATURE_INFO</code></td><td>입력 특징의 통계(최소·최대·평균·결측 수)</td></tr>\n</tbody></table></div>\n<p>“놓침(해지 고객)을 줄이고 싶다” = 재현율 우선 → 임곗값을 <b>낮춤</b>. 대신 위양성(해지 안 할 고객에게 쿠폰 등)이 늘어나는 비용을 ROC_CURVE 출력으로 정량 비교해 정합니다.</p>",
  others: {
    B: "ML.TRAINING_INFO는 반복(iteration)별 손실 추이로 학습이 수렴했는지 보는 용도입니다. 임곗값별 성능은 알 수 없습니다(과적합 진단에는 유용, ML 기초 6장).",
    C: "ML.FEATURE_INFO는 입력 특징의 통계(분포·결측)를 보여 줄 뿐 분류 임곗값 평가와 무관합니다.",
    D: "ML.PREDICT 결과의 라벨 건수는 기본 임곗값(0.5)으로 정해진 결과 집계일 뿐, 다른 임곗값에서 어떻게 되는지는 알 수 없습니다."
  },
  rules: [
    ["임곗값별 재현율·위양성률 트레이드오프", "ML.ROC_CURVE"],
    ["한 임곗값의 정밀도·재현율·F1·AUC", "ML.EVALUATE(threshold 지정 가능)"],
    ["학습 수렴·손실 추이", "ML.TRAINING_INFO"],
    ["입력 특징 통계", "ML.FEATURE_INFO"],
    ["놓침을 줄이고 싶음(재현율 우선)", "임곗값을 낮춤(위양성 증가를 감수)"]
  ],
  oneLine: "BigQuery ML 이진 분류에서 임곗값별 재현율·위양성률 트레이드오프를 보려면 ML.ROC_CURVE를 쓰고, 놓침을 줄이려면 재현율이 높아지도록 임곗값을 낮춘다.",
  tip: "BigQuery ML 평가 함수 이름이 곧 답입니다: <b>EVALUATE</b>(종합 지표) / <b>ROC_CURVE</b>(임곗값별) / <b>CONFUSION_MATRIX</b>(혼동 행렬) / <b>TRAINING_INFO</b>(학습 추이) / <b>FEATURE_INFO</b>(특징 통계) / <b>EXPLAIN_PREDICT·GLOBAL_EXPLAIN</b>(기여도). 고른 임곗값은 ML.EVALUATE·ML.PREDICT에 <code>STRUCT(0.3 AS threshold)</code>로 넘깁니다. ML 기초 4장(정밀도·재현율·임곗값)과 함께 보세요."
},
{
  id: 202,
  title: "BigQuery만으로 사내 FAQ 유사 질문 검색(수십만 건, 의미적 근접, 고속) → AI.GENERATE_EMBEDDING(옛 ML.GENERATE_EMBEDDING)으로 임베딩 + VECTOR_SEARCH(벡터 인덱스)",
  added: "2026-12-04",
  tags: ["BigQuery ML", "AI.GENERATE_EMBEDDING", "VECTOR_SEARCH", "벡터 인덱스", "시맨틱 검색", "임베딩"],
  mine: "B",
  correct: "B",
  section: "1.1",
  freq: "high",
  freqNote: "시험 가이드 1.1 BigQuery ML 활용과 RAG·임베딩(생성 AI)이 겹치는 영역입니다. <b>“의미 검색 = 임베딩 + 벡터 검색”</b>은 PDE에서도 나온 기본 패턴이며, BigQuery 안에서 끝내려면 임베딩 함수 + VECTOR_SEARCH입니다.",
  question: {
    en: "社内 FAQ の類似質問検索を BigQuery だけで実現したいと考えています。数十万件の質問文をベクトル化し、入力された質問に意味的に近いものを高速に探したいです。BigQuery ML を使った実現方法として最も適したものはどれですか。",
    ko: "사내 FAQ의 유사 질문 검색을 BigQuery만으로 실현하고 싶습니다. 수십만 건의 질문문을 벡터화하고, 입력된 질문에 의미적으로 가까운 것을 빠르게 찾고 싶습니다. BigQuery ML을 사용한 실현 방법으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "ML.GENERATE_TEXT で質問文を要約してから LIKE 演算子で部分一致検索し、一致語数の多い順に並べる", ko: "ML.GENERATE_TEXT로 질문문을 요약한 뒤 LIKE 연산자로 부분 일치 검색하고, 일치 단어 수가 많은 순으로 정렬한다" },
    B: { en: "ML.GENERATE_EMBEDDING で埋め込みを作り、VECTOR_SEARCH で近傍検索する", ko: "ML.GENERATE_EMBEDDING으로 임베딩을 만들고, VECTOR_SEARCH로 근방 검색한다" },
    C: { en: "KMEANS で質問文をクラスタリングし、同じクラスタに属する質問を返す", ko: "KMEANS로 질문문을 클러스터링하고, 같은 클러스터에 속한 질문을 반환한다" },
    D: { en: "ML.EVALUATE で質問文どうしの類似度スコアを算出して順位付けする", ko: "ML.EVALUATE로 질문문끼리의 유사도 점수를 산출해 순위를 매긴다" }
  },
  explanation: {
    A: { en: "要約しても文字列の一致に頼る検索であることは変わらず、意味的な近さを捉えられません。", ko: "요약해도 문자열 일치에 의존하는 검색이라는 점은 바뀌지 않아, 의미적인 가까움을 포착할 수 없습니다." },
    B: { en: "正解です。テキストを埋め込みベクトルに変換したうえで、ベクトル検索の関数によって意味的に近い項目を効率よく取得できます。", ko: "정답입니다. 텍스트를 임베딩 벡터로 변환한 뒤, 벡터 검색 함수로 의미적으로 가까운 항목을 효율적으로 가져올 수 있습니다." },
    C: { en: "クラスタは粗いグループ分けであり、入力に最も近い個別の質問を順位付けして返す用途には適しません。", ko: "클러스터는 거친 그룹 나누기이며, 입력에 가장 가까운 개별 질문을 순위 매겨 반환하는 용도에는 적합하지 않습니다." },
    D: { en: "ML.EVALUATE はモデルの評価指標を算出する関数で、テキスト間の類似度を計算する用途のものではありません。", ko: "ML.EVALUATE는 모델의 평가 지표를 산출하는 함수로, 텍스트 간 유사도를 계산하는 용도가 아닙니다." }
  },
  explanationAll: {
    en: "意味的な近さで検索するには、まずテキストを埋め込みベクトルに変換し、ベクトル空間上の近傍を探すのが定石です。BigQuery ML では ML.GENERATE_EMBEDDING で埋め込みを生成し、VECTOR_SEARCH 関数で近傍を検索できます。なお新規クエリでは同等の機能を提供する AI.GENERATE_EMBEDDING の利用が推奨されており、また VECTOR_SEARCH が近似最近傍検索で高速に動作するには対象列にベクトル インデックスを作成しておく必要があります（インデックスがない場合は総当たりの厳密検索になります）。LIKE による部分一致は表層的な文字列一致にとどまり、クラスタリングは個別項目の順位付けを行いません。",
    ko: "의미적인 가까움으로 검색하려면, 먼저 텍스트를 임베딩 벡터로 변환하고, 벡터 공간상의 근방을 찾는 것이 정석입니다. BigQuery ML에서는 ML.GENERATE_EMBEDDING으로 임베딩을 생성하고, VECTOR_SEARCH 함수로 근방을 검색할 수 있습니다. 또한 새 쿼리에서는 동등한 기능을 제공하는 AI.GENERATE_EMBEDDING의 이용이 권장되며, VECTOR_SEARCH가 근사 최근접 이웃 검색으로 빠르게 동작하려면 대상 열에 벡터 인덱스를 만들어 둘 필요가 있습니다(인덱스가 없는 경우에는 전수 대입의 엄밀 검색이 됩니다). LIKE에 의한 부분 일치는 표층적인 문자열 일치에 그치고, 클러스터링은 개별 항목의 순위 매기기를 하지 않습니다."
  },
  refs: [],
  keywords: [
    ["意味的に近いもの", "문자열 일치가 아니라 <mark>의미</mark> = 임베딩", "A 제외(LIKE)"],
    ["ベクトル化・高速に探したい", "<mark>벡터 근방 검색</mark>(인덱스로 ANN)", "B"],
    ["BigQuery だけで", "BigQuery ML 임베딩 함수 + VECTOR_SEARCH", "B"],
    ["KMEANS でクラスタリング", "거친 그룹, 개별 순위 없음", "C 제외"],
    ["ML.EVALUATE", "모델 평가 지표 함수", "D 제외"]
  ],
  keywordNote: "일본어 표기: 埋め込み = embedding(공식 エンベディング), ベクトル化 = 벡터화, 近傍検索 = nearest neighbor search, 近似最近傍 = ANN(근사 최근접 이웃), ベクトル インデックス = vector index, 総当たり = 전수 탐색(공식 ブルート フォース), 意味的 = semantic(セマンティック検索), 部分一致 = 부분 일치. ML.GENERATE_EMBEDDING → AI.GENERATE_EMBEDDING(권장).",
  whyWrong: "",
  whyRight: "<p>“<mark>의미적으로 가까운</mark> 것을 <mark>빠르게</mark>, <mark>BigQuery만으로</mark>” → 텍스트를 <b>임베딩 벡터</b>로 바꾸고 <b>벡터 근방 검색</b>. BigQuery 안에서는 임베딩 생성 함수 + <code>VECTOR_SEARCH</code>.</p>\n<pre><code>-- ① 원격 모델(임베딩 모델) 연결 후 FAQ 질문을 임베딩 (권장: AI.GENERATE_EMBEDDING, 옛 ML.GENERATE_EMBEDDING)\nCREATE TABLE faq_emb AS\nSELECT * FROM AI.GENERATE_EMBEDDING(MODEL mydataset.text_emb, (SELECT id, question AS content FROM faq));\n\n-- ② 수십만 건을 빠르게: 벡터 인덱스(없으면 전수 탐색)\nCREATE VECTOR INDEX faq_idx ON faq_emb(embedding) OPTIONS(index_type='IVF', distance_type='COSINE');\n\n-- ③ 입력 질문과 가까운 상위 5건\nSELECT base.id, base.content, distance\nFROM VECTOR_SEARCH(TABLE faq_emb, 'embedding',\n  (SELECT embedding FROM AI.GENERATE_EMBEDDING(MODEL mydataset.text_emb, (SELECT '비밀번호를 잊었어요' AS content))),\n  top_k =&gt; 5, distance_type =&gt; 'COSINE');</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>VECTOR_SEARCH</th><th>동작</th></tr></thead><tbody>\n<tr><td>벡터 인덱스 있음</td><td><mark>근사 최근접 이웃(ANN)</mark> → 대량 데이터에서 빠름(약간의 정확도 손실)</td></tr>\n<tr><td>벡터 인덱스 없음</td><td>전수 탐색(brute force, 엄밀) → 데이터가 적을 때만</td></tr>\n</tbody></table></div>",
  others: {
    A: "요약해도 LIKE 부분 일치는 문자열 일치라 “비밀번호 분실”과 “로그인이 안 돼요” 같은 의미상 같은 질문을 못 찾습니다.",
    C: "KMEANS는 질문을 거친 그룹으로 나눌 뿐, 입력 질문과 가장 가까운 개별 질문을 순위대로 돌려주지 못합니다.",
    D: "ML.EVALUATE는 모델 평가 지표(정밀도·RMSE 등)를 구하는 함수로 텍스트 간 유사도 계산용이 아닙니다(2세트 Q1 참고)."
  },
  rules: [
    ["BigQuery 안에서 의미 검색·유사 항목 찾기", "AI.GENERATE_EMBEDDING + VECTOR_SEARCH"],
    ["대량 데이터에서 빠른 벡터 검색", "CREATE VECTOR INDEX(ANN), 없으면 전수 탐색"],
    ["앱에서 밀리초 저지연 벡터 검색·대규모 서빙", "Vector Search(Agent Platform)"],
    ["문자열 부분 일치 / 클러스터링 / 평가 함수", "의미 검색 아님(오답)"]
  ],
  oneLine: "BigQuery만으로 의미가 가까운 텍스트를 빠르게 찾으려면 AI.GENERATE_EMBEDDING으로 임베딩을 만들고 벡터 인덱스를 둔 뒤 VECTOR_SEARCH로 근방 검색한다.",
  tip: "이름 주의: 문제집의 <b>ML.GENERATE_EMBEDDING</b>은 새 쿼리에서 <b>AI.GENERATE_EMBEDDING</b>이 권장(해설에도 명시). 같은 흐름에 <code>AI.GENERATE_TEXT</code>를 붙이면 BigQuery 안의 RAG가 됩니다. BigQuery VECTOR_SEARCH는 분석·배치용, 앱의 실시간 저지연 검색은 Vector Search가 정답 쪽입니다(PDE 노트의 같은 주제 참고)."
},
{
  id: 203,
  title: "정형 상품 설명을 12개 언어로 대량·저비용 번역, 일반 품질로 충분·문체 조정 불필요 → Cloud Translation API",
  added: "2026-12-04",
  tags: ["Cloud Translation API", "업계 특화 API", "Gemini", "비용 최적화", "서비스 선택"],
  mine: "D",
  correct: "D",
  section: "1.2",
  freq: "high",
  freqNote: "시험 가이드 1.2 “業界固有の API（Document AI API、Vision API、Translate API など）”에 Translate API가 이름으로 나옵니다. <b>“일반 품질·대량·저비용 = 전용 API, 문체·문맥 조정 = Gemini”</b> 구분이 핵심입니다.",
  question: {
    en: "グローバル EC サイトが、商品説明文を 12 言語へ翻訳する機能を追加します。対象は定型的な商品説明で、大量かつ低コストで処理する必要があります。翻訳の品質は一般的な水準で十分で、独自の文体調整は求められていません。最も適したアプローチはどれですか。",
    ko: "글로벌 EC 사이트가 상품 설명문을 12개 언어로 번역하는 기능을 추가합니다. 대상은 정형적인 상품 설명이며, 대량으로 그리고 저비용으로 처리해야 합니다. 번역 품질은 일반적인 수준이면 충분하고, 독자적인 문체 조정은 요구되지 않습니다. 가장 적합한 접근 방식은 무엇입니까?"
  },
  options: {
    A: { en: "Gemini に翻訳を指示するプロンプトを組み立てて呼び出す", ko: "Gemini에 번역을 지시하는 프롬프트를 구성해 호출한다" },
    B: { en: "翻訳用の系列変換モデルを自前でトレーニングしてデプロイする", ko: "번역용 시퀀스 변환 모델을 직접 학습해 배포한다" },
    C: { en: "Model Garden の翻訳モデルをファインチューニングして利用する", ko: "Model Garden의 번역 모델을 미세 조정해 이용한다" },
    D: { en: "Cloud Translation API を呼び出してテキストを翻訳する", ko: "Cloud Translation API를 호출해 텍스트를 번역한다" }
  },
  explanation: {
    A: { en: "文体の調整や文脈依存の翻訳では有力ですが、定型テキストの大量翻訳では翻訳専用 API よりコストと運用の面で不利になりがちです。", ko: "문체 조정이나 문맥 의존 번역에서는 유력하지만, 정형 텍스트의 대량 번역에서는 번역 전용 API보다 비용과 운영 면에서 불리해지기 쉽습니다." },
    B: { en: "十分な品質を出すには大量の対訳データと専門知識が必要で、要件に対して明らかに過剰な投資になります。", ko: "충분한 품질을 내려면 대량의 대역 데이터와 전문 지식이 필요해, 요건에 비해 명백히 과도한 투자가 됩니다." },
    C: { en: "独自の文体調整が不要である以上、ファインチューニングの工数とコストを払う理由がありません。", ko: "독자적인 문체 조정이 필요 없는 이상, 미세 조정의 공수와 비용을 치를 이유가 없습니다." },
    D: { en: "正解です。定型的なテキストを大量かつ低コストで翻訳する用途に特化したサービスであり、要件に最も素直に合致します。", ko: "정답입니다. 정형적인 텍스트를 대량으로 그리고 저비용으로 번역하는 용도에 특화된 서비스로, 요건에 가장 솔직하게 합치합니다." }
  },
  explanationAll: {
    en: "汎用的な品質で十分な定型テキストの大量翻訳は、翻訳に特化したマネージド API を使うのが最もコスト効率と運用効率に優れます。Gemini などの汎用の大規模言語モデルは、専門用語の統一や文脈に応じた文体調整といった付加価値が必要な場合に検討する選択肢です。自前のトレーニングやファインチューニングは、独自要件がない本ケースでは投資に見合いません。",
    ko: "범용적인 품질이면 충분한 정형 텍스트의 대량 번역은, 번역에 특화된 관리형 API를 쓰는 것이 비용 효율과 운영 효율이 가장 뛰어납니다. Gemini 같은 범용 대규모 언어 모델은, 전문 용어 통일이나 문맥에 따른 문체 조정 같은 부가 가치가 필요한 경우에 검토할 선택지입니다. 자체 학습이나 미세 조정은, 독자 요건이 없는 이 경우에는 투자에 걸맞지 않습니다."
  },
  refs: [],
  keywords: [
    ["定型的な商品説明・大量かつ低コスト", "전용 API가 비용·운영 면에서 유리", "A 약화"],
    ["品質は一般的な水準で十分", "사전 학습 모델로 충분", "B·C 제외"],
    ["独自の文体調整は求められていない", "튜닝·Gemini의 부가 가치 불필요", "A·C 제외"],
    ["Cloud Translation API", "번역 특화 관리형 API", "D가 정답"]
  ],
  keywordNote: "일본어 표기: Cloud Translation API = 영어 그대로(가이드 표기 Translate API), 定型的 = 정형적, 文体調整 = 문체 조정, 対訳データ = 대역(병렬) 데이터, 系列変換モデル = sequence-to-sequence 모델, 汎用 = 범용, 付加価値 = 부가 가치, 工数 = 공수, 用語集 = glossary(용어집).",
  whyWrong: "",
  whyRight: "<p>조건 세 개: <mark>정형 텍스트 대량·저비용</mark> + <mark>일반 품질로 충분</mark> + <mark>문체 조정 불필요</mark> → 커스텀이 하나도 필요 없으므로 <b>번역 전용 관리형 API</b>.</p>\n<div class=\"tbl\"><table><thead><tr><th>번역 요구</th><th>선택</th></tr></thead><tbody>\n<tr><td>일반 품질, 대량·저비용, 정형 텍스트</td><td><mark>Cloud Translation API</mark>(Basic/Advanced, 배치 번역)</td></tr>\n<tr><td>브랜드 용어·상품명을 정해진 대로</td><td>Translation API Advanced의 <b>용어집(glossary)</b></td></tr>\n<tr><td>자사 도메인 문체를 대역 데이터로 학습</td><td>Translation의 커스텀 모델(적응형 번역·AutoML Translation 계열)</td></tr>\n<tr><td>문맥·어조·문체를 자유롭게, 번역 + 요약 등 복합 작업</td><td>Gemini(프롬프트)</td></tr>\n</tbody></table></div>\n<p>원칙(1.2): <b>요구를 만족하는 가장 단순한 관리형 서비스부터</b> — 사전 학습 API → (부족하면) 용어집·커스텀 → 기반 모델 프롬프트·튜닝 → 자체 학습. Q3(Document AI)·Q6(Vision vs AutoML)과 같은 판단 축입니다.</p>",
  others: {
    A: "Gemini 프롬프트 번역은 문체·문맥 조정이 필요할 때 유력하지만, 정형 텍스트 대량 번역에서는 전용 API보다 비용·운영(프롬프트 관리, 출력 형식 검증) 면에서 불리합니다.",
    B: "자체 시퀀스 변환 모델은 대량의 대역 데이터와 전문 지식이 필요해 요건에 비해 과도합니다.",
    C: "독자 문체 조정이 필요 없으니 미세 조정의 공수·비용을 들일 이유가 없습니다."
  },
  rules: [
    ["일반 품질·대량·저비용 번역", "Cloud Translation API"],
    ["고유 용어를 정해진 번역으로", "Translation Advanced 용어집"],
    ["문체·문맥·복합 작업(번역 + 요약 등)", "Gemini 프롬프트"],
    ["독자 요건 없는데 자체 학습·미세 조정", "과도한 투자(오답)"]
  ],
  oneLine: "특별한 문체 조정 없이 정형 텍스트를 대량·저비용으로 번역하면 번역 전용 관리형 API인 Cloud Translation API가 가장 적합하다.",
  tip: "1.2 서비스 선택 원칙: <b>사전 학습 전용 API → 커스텀(용어집·AutoML) → 기반 모델(Gemini) → 자체 학습</b> 순으로, 요구를 만족하는 가장 앞 단계를 고릅니다. 문제에 “一般的な水準で十分”, “独自の…は不要”가 있으면 전용 API, “文体”, “文脈に応じて”, “ブランドのトーン”이 있으면 Gemini 쪽입니다."
},
{
  id: 204,
  title: "기사 200만 건 요약·태그를 Gemini로 월 1회 일괄 생성, 실시간 불필요, 비용 최소 → 배치 추론 작업(실시간 대비 50% 할인)",
  added: "2026-12-04",
  tags: ["Gemini", "배치 추론", "비용 최적화", "생성 AI", "Cloud Run functions"],
  mine: "C",
  correct: "C",
  section: "1.2",
  freq: "high",
  freqNote: "시험 가이드 1.2 “費用、レイテンシ、可用性を考慮した Gemini ベースのアプリケーションの最適化”에 그대로 해당합니다. <b>“실시간 불필요 + 대량 + 비용” = 배치 추론</b>은 Q4(컨텍스트 캐시)와 함께 Gemini 비용 최적화의 양대 패턴입니다.",
  question: {
    en: "メディア企業が、過去 10 年分の記事 200 万件に対して要約とタグ付けを Gemini で一括生成します。処理は月次で、当日中に完了すればよく、リアルタイム性は求められません。コストを最小化したいです。最も適した実行方法はどれですか。",
    ko: "미디어 기업이 과거 10년분의 기사 200만 건에 대해 요약과 태그 부여를 Gemini로 일괄 생성합니다. 처리는 월 1회이며, 당일 중에 완료되면 되고, 실시간성은 요구되지 않습니다. 비용을 최소화하고 싶습니다. 가장 적합한 실행 방법은 무엇입니까?"
  },
  options: {
    A: { en: "オンラインの生成 API を並列に呼び出し、記事ごとに逐次リクエストする", ko: "온라인 생성 API를 병렬로 호출해, 기사마다 순차적으로 요청한다" },
    B: { en: "記事ごとに Cloud Run functions を起動して生成 API を呼び出す", ko: "기사마다 Cloud Run functions를 기동해 생성 API를 호출한다" },
    C: { en: "バッチ推論のジョブとして投入し、入力と出力をまとめて処理する", ko: "배치 추론 작업으로 제출해, 입력과 출력을 모아서 처리한다" },
    D: { en: "モデルをファインチューニングしてから 1 件ずつ推論する", ko: "모델을 미세 조정한 뒤 1건씩 추론한다" }
  },
  explanation: {
    A: { en: "リアルタイム応答を前提とした呼び出し方であり、大量のオフライン処理ではコストと割り当ての面で不利になります。", ko: "실시간 응답을 전제로 한 호출 방식으로, 대량의 오프라인 처리에서는 비용과 할당량 면에서 불리합니다." },
    B: { en: "実行基盤が変わるだけで、生成 API 自体はオンライン呼び出しのままなので単価は下がりません。関数の起動コストも上乗せされます。なお Cloud Functions は Cloud Run functions へ統合されています。", ko: "실행 기반이 바뀔 뿐이고, 생성 API 자체는 온라인 호출 그대로이므로 단가는 내려가지 않습니다. 함수의 기동 비용도 더해집니다. 덧붙여 Cloud Functions는 Cloud Run functions로 통합되었습니다." },
    C: { en: "正解です。即時性が不要な大量処理はバッチ推論に適し、リアルタイム推論に対して 50% の割引レートが適用されるため総コストを抑えられます。", ko: "정답입니다. 즉시성이 필요 없는 대량 처리는 배치 추론에 적합하며, 실시간 추론에 비해 50% 할인 요율이 적용되므로 총비용을 억제할 수 있습니다." },
    D: { en: "ファインチューニングは出力の質やスタイルを改善する手段で、大量処理のコストを下げる方法ではありません。", ko: "미세 조정은 출력의 질이나 스타일을 개선하는 수단으로, 대량 처리의 비용을 낮추는 방법이 아닙니다." }
  },
  explanationAll: {
    en: "即時の応答が不要な大量処理では、バッチ推論（旧称: バッチ予測）のジョブとして投入するのがコスト最小化の定石です。入力をまとめて渡し結果をまとめて受け取る形式で、Gemini モデルではリアルタイム推論に対して 50% の割引レートが適用されます。実行基盤を関数に変えても呼び出し方式がオンラインのままなら単価は変わらず、ファインチューニングはコスト削減の手段ではありません。",
    ko: "즉시 응답이 필요 없는 대량 처리에서는, 배치 추론(옛 이름: 배치 예측) 작업으로 제출하는 것이 비용 최소화의 정석입니다. 입력을 모아서 넘기고 결과를 모아서 받는 형식이며, Gemini 모델에서는 실시간 추론에 비해 50% 할인 요율이 적용됩니다. 실행 기반을 함수로 바꿔도 호출 방식이 온라인 그대로라면 단가는 바뀌지 않으며, 미세 조정은 비용 절감 수단이 아닙니다."
  },
  refs: [],
  keywords: [
    ["記事 200 万件・一括生成", "대량 오프라인 처리", "A 약화"],
    ["当日中に完了すればよく、リアルタイム性は求められない", "즉시성 불필요 = <mark>배치</mark>", "A·B 제외"],
    ["コストを最小化", "배치 추론 = <mark>50% 할인</mark>", "C"],
    ["Cloud Run functions を起動", "실행 기반만 바뀌고 온라인 단가 그대로", "B 제외"],
    ["ファインチューニング", "품질·스타일 개선 수단, 비용 절감 아님", "D 제외"]
  ],
  keywordNote: "일본어 표기: バッチ推論 = batch inference(옛 이름 バッチ予測), 一括生成 = 일괄 생성, リアルタイム性 = 실시간성, 割引レート = 할인 요율, 割り当て = quota(할당량), 逐次 = 순차, 単価 = 단가, 上乗せ = 추가로 더해짐. Cloud Functions → Cloud Run functions(통합).",
  whyWrong: "",
  whyRight: "<p>조건: <mark>200만 건 대량</mark> + <mark>당일 중 완료면 됨(실시간 불필요)</mark> + <mark>비용 최소</mark> → Gemini <b>배치 추론</b>(옛 이름 배치 예측). 실시간 요청 대비 <b>50% 할인</b>이 핵심입니다.</p>\n<pre><code># 입력: Cloud Storage의 JSONL 또는 BigQuery 테이블 (요청 1건 = 1행)\n{\"request\": {\"contents\": [{\"role\": \"user\", \"parts\": [{\"text\": \"다음 기사를 요약하고 태그 5개: ...\"}]}]}}\n\n# 배치 작업 제출 → 결과는 GCS/BigQuery에 일괄 출력\nclient.batches.create(model=\"gemini-2.5-flash\", src=\"bq://proj.ds.articles_req\", config={\"dest\": \"bq://proj.ds.articles_out\"})</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>Gemini 비용 최적화(1.2)</th><th>언제</th></tr></thead><tbody>\n<tr><td><mark>배치 추론</mark></td><td>실시간 불필요한 대량 처리 → 50% 할인, 할당량 압박 없음(2세트 Q4)</td></tr>\n<tr><td>컨텍스트 캐시</td><td>같은 긴 입력을 반복 전송(Q4)</td></tr>\n<tr><td>작은 모델(Flash·Flash-Lite)</td><td>단순 작업(요약·분류)에 큰 모델은 과함</td></tr>\n<tr><td>출력 토큰 제한</td><td>필요 이상 긴 출력 방지</td></tr>\n</tbody></table></div>",
  others: {
    A: "온라인 API를 병렬로 대량 호출하면 실시간 단가가 그대로 들고, 분당 요청 할당량(quota)에 걸려 재시도 관리까지 필요합니다.",
    B: "Cloud Run functions로 바꿔도 생성 API는 온라인 호출 그대로라 단가가 같고, 함수 실행 비용만 추가됩니다(옛 Cloud Functions는 Cloud Run functions로 통합).",
    D: "미세 조정은 출력 품질·스타일 개선 수단입니다. 비용은 오히려 튜닝 비용이 더해집니다."
  },
  rules: [
    ["실시간 불필요한 대량 생성 + 비용 최소", "Gemini 배치 추론(50% 할인)"],
    ["같은 긴 입력 반복", "컨텍스트 캐시(Q4)"],
    ["단순 작업", "작은 모델(Flash·Flash-Lite)"],
    ["실행 기반 변경 / 미세 조정", "단가 그대로·비용 증가(오답)"]
  ],
  oneLine: "즉시성이 필요 없는 대량의 Gemini 처리는 배치 추론 작업으로 제출하면 실시간 대비 50% 할인으로 비용을 최소화할 수 있다.",
  tip: "“リアルタイム性は求められない / 当日中 / 夜間 / 月次 / 一括”이 보이면 배치. 배치는 Gemini뿐 아니라 커스텀 모델(Agent Platform 배치 추론, Q24)·BigQuery ML(ML.PREDICT, AI.GENERATE_TEXT)에도 있는 공통 패턴입니다. BigQuery 테이블을 입력·출력으로 바로 쓸 수 있어 대량 텍스트 처리에 편합니다."
},
{
  id: 205,
  title: "구매 이력으로 고객을 비슷한 행동 그룹으로 분류, 사전 세그먼트 없음·그룹 수도 모름, SQL로 완결 → BigQuery ML KMEANS + 클러스터 수를 바꿔 평가",
  added: "2026-12-04",
  tags: ["BigQuery ML", "KMEANS", "클러스터링", "비지도 학습", "고객 세분화"],
  mine: "B",
  correct: "B",
  section: "1.1",
  freq: "high",
  freqNote: "시험 가이드 1.1 “各種モデル（分類、回帰、予測、クラスタリングなど）の構築”에 클러스터링이 이름으로 나옵니다. <b>“라벨 없음 + 그룹 발견” = KMEANS</b>, 라벨 필요한 분류·회귀와 구분하는 기본 문제입니다.",
  question: {
    en: "小売企業のマーケティング チームが、購買履歴に基づいて顧客を似た行動パターンのグループに分けたいと考えています。事前に定義したセグメントはなく、いくつのグループに分かれるのが自然かも分かっていません。データは BigQuery にあり、SQL で完結させたいです。最も適したアプローチはどれですか。",
    ko: "소매 기업의 마케팅 팀이 구매 이력을 바탕으로 고객을 비슷한 행동 패턴의 그룹으로 나누고 싶어 합니다. 사전에 정의한 세그먼트는 없고, 몇 개의 그룹으로 나뉘는 것이 자연스러운지도 모릅니다. 데이터는 BigQuery에 있고, SQL로 완결하고 싶습니다. 가장 적합한 접근 방식은 무엇입니까?"
  },
  options: {
    A: { en: "BigQuery ML で LOGISTIC_REG モデルを作成し、セグメントを予測する", ko: "BigQuery ML로 LOGISTIC_REG 모델을 만들어, 세그먼트를 예측한다" },
    B: { en: "BigQuery ML で KMEANS モデルを作成し、クラスタ数を変えて評価する", ko: "BigQuery ML로 KMEANS 모델을 만들고, 클러스터 수를 바꿔 가며 평가한다" },
    C: { en: "BigQuery ML で ARIMA_PLUS モデルを作成し、購買の周期性を抽出する", ko: "BigQuery ML로 ARIMA_PLUS 모델을 만들어, 구매의 주기성을 추출한다" },
    D: { en: "BigQuery ML で BOOSTED_TREE_REGRESSOR を作成し、購買金額を予測する", ko: "BigQuery ML로 BOOSTED_TREE_REGRESSOR를 만들어, 구매 금액을 예측한다" }
  },
  explanation: {
    A: { en: "教師あり学習であり、正解となるセグメントのラベルが事前に必要です。分けるべきグループが未定という前提を満たせません。", ko: "지도 학습이며, 정답이 되는 세그먼트 라벨이 사전에 필요합니다. 나눠야 할 그룹이 미정이라는 전제를 충족할 수 없습니다." },
    B: { en: "正解です。教師なしのクラスタリングでラベルなしにグループ化でき、クラスタ数を変えて評価指標を比較することで妥当な分割数を選べます。", ko: "정답입니다. 비지도 클러스터링으로 라벨 없이 그룹화할 수 있고, 클러스터 수를 바꿔 평가 지표를 비교함으로써 타당한 분할 수를 고를 수 있습니다." },
    C: { en: "時系列予測のモデルであり、顧客を似た行動でグループ化するタスクには使えません。", ko: "시계열 예측 모델이며, 고객을 비슷한 행동으로 그룹화하는 작업에는 쓸 수 없습니다." },
    D: { en: "回帰は連続値を予測する教師あり学習で、顧客のグループ分けを行う手法ではありません。", ko: "회귀는 연속값을 예측하는 지도 학습으로, 고객의 그룹 나누기를 하는 방법이 아닙니다." }
  },
  explanationAll: {
    en: "事前にラベルがなく、いくつのグループに分けるかも未定という状況は、教師なしのクラスタリングが適する典型例です。BigQuery ML の KMEANS はクラスタ数を指定してモデルを作成でき、複数のクラスタ数で作成して評価指標を比較することで妥当な分割を選べます。ロジスティック回帰やブースト決定木は教師あり学習でラベルが必須、ARIMA_PLUS は時系列予測用です。",
    ko: "사전에 라벨이 없고, 몇 개의 그룹으로 나눌지도 미정인 상황은 비지도 클러스터링이 적합한 전형적인 예입니다. BigQuery ML의 KMEANS는 클러스터 수를 지정해 모델을 만들 수 있고, 여러 클러스터 수로 만들어 평가 지표를 비교함으로써 타당한 분할을 고를 수 있습니다. 로지스틱 회귀나 부스트 결정 트리는 지도 학습이라 라벨이 필수이고, ARIMA_PLUS는 시계열 예측용입니다."
  },
  refs: [],
  keywords: [
    ["事前に定義したセグメントはなく", "정답 라벨 없음 = <mark>비지도</mark>", "A·D 제외(지도)"],
    ["いくつのグループに分かれるのが自然かも分からない", "k를 바꿔 평가해 고름", "B"],
    ["似た行動パターンのグループに分けたい", "<mark>클러스터링</mark>", "B"],
    ["ARIMA_PLUS・周期性", "시계열 예측용", "C 제외"]
  ],
  keywordNote: "일본어 표기: クラスタリング = clustering, クラスタ数 = number of clusters(k), 教師なし学習 = unsupervised learning, 教師あり学習 = supervised learning, セグメント = segment, 購買履歴 = 구매 이력, 連続値 = 연속값, ブースト決定木 = boosted tree, 妥当な分割数 = 타당한 분할 수.",
  whyWrong: "",
  whyRight: "<p>조건: <mark>사전 정의 세그먼트 없음(라벨 없음)</mark> + <mark>그룹 수도 모름</mark> + <mark>SQL로 완결</mark> → 비지도 클러스터링 = BigQuery ML <b><code>KMEANS</code></b>, 클러스터 수(k)를 바꿔 가며 평가.</p>\n<pre><code>CREATE MODEL mydataset.cust_k4\nOPTIONS(model_type='KMEANS', num_clusters=4, standardize_features=TRUE) AS\nSELECT total_spend, order_count, days_since_last, avg_basket FROM mydataset.customer_features;\n\nSELECT * FROM ML.EVALUATE(MODEL mydataset.cust_k4);   -- davies_bouldin_index, mean_squared_distance\nSELECT * FROM ML.CENTROIDS(MODEL mydataset.cust_k4);  -- 클러스터별 중심(특징 해석)\nSELECT * FROM ML.PREDICT(MODEL mydataset.cust_k4, TABLE mydataset.customer_features);  -- 고객별 CENTROID_ID</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>k 고르는 법</th><th>내용</th></tr></thead><tbody>\n<tr><td>Davies-Bouldin 지수</td><td>클러스터 내 응집 대비 클러스터 간 분리. <b>낮을수록</b> 좋음</td></tr>\n<tr><td>평균 제곱 거리 + 엘보 방법</td><td>k를 늘릴 때 감소 폭이 꺾이는 지점</td></tr>\n<tr><td>업무 해석</td><td>ML.CENTROIDS로 각 클러스터의 의미를 설명할 수 있는가(마케팅에서 실제로 쓸 수 있는 수)</td></tr>\n</tbody></table></div>\n<p>Q7과의 차이: Q7은 <b>정해진 클래스</b>(긍정/부정/중립)로 나누는 문제라 KMEANS가 오답(클러스터 의미 보장 없음)이었고, 이번은 <b>그룹을 데이터에서 발견</b>하는 문제라 KMEANS가 정답입니다.</p>",
  others: {
    A: "LOGISTIC_REG는 지도 학습(분류)이라 정답 세그먼트 라벨이 미리 있어야 합니다. 그룹이 정해지지 않았다는 전제와 맞지 않습니다.",
    C: "ARIMA_PLUS는 시계열 예측 모델(Q1)로, 고객을 그룹으로 나누는 작업에 쓰지 않습니다.",
    D: "BOOSTED_TREE_REGRESSOR는 연속값(구매 금액)을 예측하는 지도 학습 회귀로, 그룹 나누기가 아닙니다."
  },
  rules: [
    ["라벨 없음 + 데이터에서 그룹 발견", "KMEANS(k를 바꿔 Davies-Bouldin 지수 등으로 평가)"],
    ["정해진 클래스로 분류 + 라벨 없음(Q7)", "원격 모델 + AI.GENERATE_TEXT"],
    ["정해진 클래스 + 라벨 있음", "LOGISTIC_REG·BOOSTED_TREE_CLASSIFIER"],
    ["연속값 예측", "LINEAR_REG·BOOSTED_TREE_REGRESSOR"],
    ["시계열 예측", "ARIMA_PLUS(Q1)"]
  ],
  oneLine: "사전 라벨도 그룹 수도 없는 고객 세분화는 BigQuery ML KMEANS로 클러스터링하고, 클러스터 수를 바꿔 평가 지표를 비교해 고른다.",
  tip: "KMEANS 평가: <code>ML.EVALUATE</code>의 <b>Davies-Bouldin 지수(낮을수록 좋음)</b>·평균 제곱 거리, 해석은 <code>ML.CENTROIDS</code>. 특징 단위가 다르면 <code>standardize_features=TRUE</code>(KMEANS 기본값). <code>num_clusters</code>를 생략하면 행 수에 따라 기본값이 정해지지만, 시험에서는 “여러 k로 만들어 비교”가 정답 쪽입니다. ML 기초 1장(문제 유형 → 모델)과 함께 보세요."
},
{
  id: 206,
  title: "AutoML 표 형식 분류, 2020~2026년 일별 내점 기록, 평가가 낙관적이지 않게 → 시계열 분할(오래된 기간 학습, 최근 기간 테스트)",
  added: "2026-12-05",
  tags: ["AutoML 표 형식", "데이터 분할", "시계열 분할", "데이터 누수", "모델 평가"],
  mine: "B",
  correct: "A",
  section: "1.1",
  freq: "high",
  freqNote: "시험 가이드 1.1 “Agent Platform AutoML を使用したモデルのトレーニング”의 데이터 분할 설정이자, ML 기본기인 <b>데이터 누수</b> 문제입니다. <b>“시간 순서가 있는 데이터 = 시계열 분할”</b>은 AutoML·커스텀 학습 모두에서 반복해 나옵니다.",
  question: {
    en: "小売企業が、AutoML の表形式データを使って、ある日の来店客が高額商品を購入するかどうかを判定する分類モデルをトレーニングします。データは 2020 年から 2026 年までの日次の来店記録です。評価が楽観的になりすぎないようにするために、データ分割で注意すべき点はどれですか。",
    ko: "소매 기업이 AutoML 표 형식 데이터를 사용해, 어느 날의 내점객이 고액 상품을 구매할지 여부를 판정하는 분류 모델을 학습합니다. 데이터는 2020년부터 2026년까지의 일별 내점 기록입니다. 평가가 지나치게 낙관적이 되지 않도록 하기 위해, 데이터 분할에서 주의해야 할 점은 무엇입니까?"
  },
  options: {
    A: { en: "時系列分割を指定し、古い期間をトレーニング、新しい期間をテストに割り当てる", ko: "시계열 분할을 지정해, 오래된 기간을 학습, 새로운 기간을 테스트에 할당한다" },
    B: { en: "行を日付によらずランダムにシャッフルし、一定の比率でトレーニング、検証、テストに分割する", ko: "행을 날짜와 관계없이 무작위로 섞어, 일정 비율로 학습, 검증, 테스트로 분할한다" },
    C: { en: "全データをトレーニングに使い、同じデータでテストも行う", ko: "모든 데이터를 학습에 쓰고, 같은 데이터로 테스트도 한다" },
    D: { en: "店舗ごとにデータを分け、一部の店舗のみでトレーニングする", ko: "매장별로 데이터를 나눠, 일부 매장만으로 학습한다" }
  },
  explanation: {
    A: { en: "正解です。学習に使う期間より後の期間で評価することで、実運用と同じ「過去から未来を予測する」条件を再現できます。", ko: "정답입니다. 학습에 쓰는 기간보다 뒤의 기간으로 평가함으로써, 실제 운영과 같은 「과거로 미래를 예측한다」는 조건을 재현할 수 있습니다." },
    B: { en: "時系列データをランダムに分割すると、未来の情報がトレーニング側に混入して評価が楽観的になります。", ko: "시계열 데이터를 무작위로 분할하면, 미래의 정보가 학습 쪽에 섞여 평가가 낙관적이 됩니다." },
    C: { en: "学習済みのデータで評価することになり、汎化性能をまったく測れません。最も楽観的な評価になります。", ko: "학습한 데이터로 평가하게 되어, 일반화 성능을 전혀 측정할 수 없습니다. 가장 낙관적인 평가가 됩니다." },
    D: { en: "時間方向のリークという本問の論点に対処していません。店舗単位の分割は別の目的で使う手法です。", ko: "시간 방향의 누수라는 이 문제의 논점에 대처하지 않습니다. 매장 단위 분할은 다른 목적으로 쓰는 방법입니다." }
  },
  explanationAll: {
    en: "AutoML の表形式データでは既定でランダム分割が行われますが、時間的な性質を持つデータでこれを適用すると、テスト期間より後の情報がトレーニングに混入して評価が実際より良く見えます。時刻を表す列を指定する時系列分割（Chronological split）を選ぶと、古い行がトレーニング、次が検証、最新の行がテストに割り当てられ、運用時と同じ「過去から未来を予測する」条件で評価できます。",
    ko: "AutoML 표 형식 데이터에서는 기본으로 무작위 분할이 이루어지지만, 시간적 성질을 가진 데이터에 이것을 적용하면, 테스트 기간보다 뒤의 정보가 학습에 섞여 평가가 실제보다 좋게 보입니다. 시각을 나타내는 열을 지정하는 시계열 분할(Chronological split)을 고르면, 오래된 행이 학습, 다음이 검증, 최신 행이 테스트에 할당되어, 운영 시와 같은 「과거로 미래를 예측한다」는 조건으로 평가할 수 있습니다."
  },
  refs: [],
  keywords: [
    ["2020 年から 2026 年までの日次の来店記録", "<mark>시간 순서</mark>가 있는 데이터", "B 제외"],
    ["評価が楽観的になりすぎないように", "평가를 부풀리는 원인 = <mark>미래 정보 누수</mark>", "B·C 제외"],
    ["ランダムにシャッフル", "미래 행이 학습에 섞임(AutoML 기본값이지만 오답)", "B 제외"],
    ["店舗ごとに分ける", "그룹 분할, 시간 누수 대책 아님", "D 제외"],
    ["時系列分割・古い期間をトレーニング", "과거로 미래 예측 조건 재현", "A가 정답"]
  ],
  keywordNote: "일본어 표기: 時系列分割 = chronological split(시계열 분할), ランダム分割 = random split, 楽観的 = 낙관적(과대평가), リーク = leakage(누수), 混入 = 섞여 들어감, 汎化性能 = 일반화 성능, 表形式データ = tabular data, 既定 = 기본값, 検証 = validation.",
  whyWrong: "<p>B(무작위 분할)는 일반적인 ML의 “기본값”이라 자연스럽게 골랐을 수 있습니다. 실제로 AutoML 표 형식의 <b>기본값도 무작위 분할</b>입니다. 하지만 문제에는 결정적 조건이 두 개 있습니다.</p>\n<ul><li><mark>2020〜2026 年の日次の来店記録</mark>: 시간 순서가 있는 데이터</li>\n<li><mark>評価が楽観的になりすぎないように</mark>: “무엇이 평가를 부풀리나”를 묻는 = 누수(leakage) 문제</li></ul>\n<p>무작위로 섞으면 2026년 데이터가 학습에, 2023년 데이터가 테스트에 들어갈 수 있습니다. 모델은 <b>미래(트렌드·시즌·가격 변화)를 이미 본 상태</b>로 과거를 맞히게 되어 점수가 부풀고, 실제 운영(과거로 미래 예측)에서는 그만큼 나오지 않습니다. “기본값 = 정답”이 아니라 <b>데이터의 시간 성질</b>을 두 번째 조건으로 읽어야 했던 문제입니다.</p>",
  whyRight: "<p>시간 순서가 있는 데이터는 <mark>시계열 분할(Chronological split)</mark>: 시간 열을 지정하면 오래된 행 → 학습, 다음 → 검증, 최신 → 테스트(기본 80/10/10). 운영과 같은 “과거로 미래 예측” 조건으로 평가됩니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>AutoML 표 형식 분할</th><th>쓰는 경우</th></tr></thead><tbody>\n<tr><td>무작위(기본값)</td><td>행이 서로 독립이고 시간 의미가 없음</td></tr>\n<tr><td><mark>시계열(Chronological)</mark></td><td><b>시간 순서가 있는 데이터</b>, 미래를 예측하는 업무(이 문제)</td></tr>\n<tr><td>수동(분할 열 지정)</td><td>TRAIN/VALIDATE/TEST를 직접 정함(예: 매장·사용자 단위로 겹치지 않게 = 그룹 분할)</td></tr>\n<tr><td>계층화(stratified)</td><td>분류에서 클래스 비율을 각 세트에 유지(불균형 데이터)</td></tr>\n</tbody></table></div>\n<p>“예측(forecasting) 모델”이 아니라 <b>분류 모델</b>이어도, 데이터가 시간에 따라 쌓였고 미래 날짜에 적용한다면 시계열 분할이 맞습니다(ML 기초 2장 “시계열 분할”).</p>",
  others: {
    C: "학습한 데이터로 그대로 테스트하면 일반화 성능을 전혀 잴 수 없고, 가장 낙관적인 평가가 됩니다.",
    D: "매장별 분할은 같은 매장이 학습·테스트에 겹치지 않게 하는 그룹 분할로, 시간 방향 누수라는 이 문제의 논점과 다릅니다."
  },
  rules: [
    ["시간 순서가 있는 데이터 + 미래에 적용", "시계열 분할(오래된 → 학습, 최신 → 테스트)"],
    ["행이 독립·시간 의미 없음", "무작위 분할(AutoML 기본값)"],
    ["같은 사용자·매장이 양쪽에 겹치면 안 됨", "수동 분할 열로 그룹 분할"],
    ["불균형 분류", "계층화 분할"],
    ["학습 데이터로 테스트", "일반화 성능 측정 불가(오답)"]
  ],
  oneLine: "시간 순서가 있는 데이터는 무작위가 아니라 시계열 분할로 오래된 기간을 학습, 최근 기간을 테스트에 써야 미래 정보 누수 없이 현실적으로 평가된다.",
  tip: "신호어: <b>“楽観的 / 本番で精度が下がる / 検証スコアが高すぎる”</b> → 누수를 의심. 데이터에 날짜가 있고 미래에 적용하면 분류·회귀여도 시계열 분할. 함정: AutoML 표 형식의 <b>기본값은 무작위 분할</b>이라 “기본 설정 그대로”는 시간 데이터에서 오답입니다. ML 기초 2장(데이터 분할·누수) 참고."
},
{
  id: 207,
  title: "광고 크리에이티브 제작: 배경을 바꾼 정지 이미지 = Imagen, 상품 소개 숏폼 동영상 = Veo (2개 선택)",
  added: "2026-12-05",
  tags: ["Imagen", "Veo", "Model Garden", "생성 AI", "기반 모델 선택"],
  mine: "BC",
  correct: "BC",
  section: "1.2",
  freq: "high",
  freqNote: "시험 가이드 1.2 “特定のユースケース向けのソリューションの構築とモデルのチューニング（Gemini、Imagen、Veo など）”에 Imagen·Veo가 이름으로 나옵니다(해설도 명시). 문제 자체는 쉽지만 <b>“이미지 = Imagen, 동영상 = Veo”</b>는 반드시 가져갈 것.",
  question: {
    en: "広告代理店が、Model Garden で提供される生成 AI モデルを使ってクリエイティブ制作を効率化します。次の用途に対して適切なモデルの組み合わせとして正しいものを 2 つ選んでください。",
    ko: "광고 대행사가 Model Garden에서 제공되는 생성 AI 모델을 사용해 크리에이티브 제작을 효율화합니다. 다음 용도에 대해 적절한 모델 조합으로 올바른 것을 2개 고르세요."
  },
  options: {
    A: { en: "静止画を生成する用途に Veo を使い、動画を生成する用途に Imagen を使う", ko: "정지 이미지를 생성하는 용도에 Veo를 쓰고, 동영상을 생성하는 용도에 Imagen을 쓴다" },
    B: { en: "商品写真の背景を差し替えた広告用の静止画を生成する用途に Imagen を使う", ko: "상품 사진의 배경을 바꾼 광고용 정지 이미지를 생성하는 용도에 Imagen을 쓴다" },
    C: { en: "商品紹介の短尺動画を生成する用途に Veo を使う", ko: "상품 소개 숏폼 동영상을 생성하는 용도에 Veo를 쓴다" },
    D: { en: "画像と動画のどちらの生成にも Cloud Translation API を使う", ko: "이미지와 동영상 어느 쪽 생성에도 Cloud Translation API를 쓴다" },
    E: { en: "画像と動画のどちらの生成にも Document AI を使う", ko: "이미지와 동영상 어느 쪽 생성에도 Document AI를 쓴다" }
  },
  explanation: {
    A: { en: "役割が逆です。Imagen が画像、Veo が動画を担当します。", ko: "역할이 반대입니다. Imagen이 이미지, Veo가 동영상을 담당합니다." },
    B: { en: "正解です。Imagen はテキストからの画像生成や画像の編集を担うモデルで、静止画のクリエイティブ制作に適します。", ko: "정답입니다. Imagen은 텍스트로부터의 이미지 생성이나 이미지 편집을 담당하는 모델로, 정지 이미지 크리에이티브 제작에 적합합니다." },
    C: { en: "正解です。Veo はテキストや画像から動画を生成するモデルで、短尺の動画制作に適します。", ko: "정답입니다. Veo는 텍스트나 이미지로부터 동영상을 생성하는 모델로, 숏폼 동영상 제작에 적합합니다." },
    D: { en: "Cloud Translation API はテキストの翻訳に特化したサービスで、画像や動画を生成する機能はありません。", ko: "Cloud Translation API는 텍스트 번역에 특화된 서비스로, 이미지나 동영상을 생성하는 기능은 없습니다." },
    E: { en: "Document AI は文書からの情報抽出を行うサービスで、メディアの生成機能はありません。", ko: "Document AI는 문서에서 정보를 추출하는 서비스로, 미디어 생성 기능은 없습니다." }
  },
  explanationAll: {
    en: "Model Garden では用途ごとに適したモデル ファミリーが提供されており、テキストからの画像生成や画像編集は Imagen 系、動画生成は Veo が担当します。公式試験ガイドでも「特定のユースケース向けのソリューションの構築とモデルのチューニング（Gemini、Imagen、Veo など）」として挙げられています。なお画像生成については、従来の Imagen 系エンドポイントから Gemini の画像生成モデルへの移行が進んでいるため、実装時は最新のモデル一覧を確認してください。Cloud Translation API は翻訳、Document AI は文書解析のサービスで、いずれもメディア生成の機能はありません。",
    ko: "Model Garden에서는 용도별로 적합한 모델 패밀리가 제공되며, 텍스트로부터의 이미지 생성이나 이미지 편집은 Imagen 계열, 동영상 생성은 Veo가 담당합니다. 공식 시험 가이드에서도 「특정 유스케이스용 솔루션 구축과 모델 튜닝(Gemini, Imagen, Veo 등)」으로 거론되어 있습니다. 덧붙여 이미지 생성에 대해서는, 기존 Imagen 계열 엔드포인트에서 Gemini의 이미지 생성 모델로의 이행이 진행되고 있으므로, 구현 시에는 최신 모델 목록을 확인하세요. Cloud Translation API는 번역, Document AI는 문서 분석 서비스로, 모두 미디어 생성 기능은 없습니다."
  },
  refs: [],
  keywords: [
    ["静止画・背景を差し替え", "이미지 생성·편집 = <mark>Imagen</mark>", "B"],
    ["短尺動画", "동영상 생성 = <mark>Veo</mark>", "C"],
    ["静止画に Veo、動画に Imagen", "역할이 반대", "A 제외"],
    ["Cloud Translation API / Document AI", "번역·문서 추출, 생성 기능 없음", "D·E 제외"]
  ],
  keywordNote: "일본어 표기: Imagen·Veo·Model Garden = 영어 그대로, 静止画 = 정지 이미지, 短尺動画 = 숏폼 동영상, 背景を差し替え = 배경 교체, クリエイティブ制作 = 크리에이티브 제작, モデル ファミリー = model family, 基盤モデル = foundation model.",
  whyWrong: "",
  whyRight: "<p>Model Garden의 생성 모델은 <mark>출력 형태</mark>로 고릅니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>모델 패밀리</th><th>출력</th><th>대표 용도</th></tr></thead><tbody>\n<tr><td><b>Gemini</b></td><td>텍스트(멀티모달 입력: 텍스트·이미지·동영상·음성), 이미지 생성 모델도 있음</td><td>요약·분류·추출·대화·코드, 이미지 이해</td></tr>\n<tr><td><mark>Imagen</mark></td><td><b>정지 이미지</b></td><td>텍스트 → 이미지, 이미지 편집(배경 교체·인페인팅·업스케일)</td></tr>\n<tr><td><mark>Veo</mark></td><td><b>동영상</b></td><td>텍스트·이미지 → 짧은 동영상</td></tr>\n<tr><td>Chirp</td><td>음성 ↔ 텍스트</td><td>음성 인식</td></tr>\n</tbody></table></div>\n<p>해설의 보충: 이미지 생성은 기존 Imagen 엔드포인트에서 <b>Gemini 이미지 생성 모델</b>로 이행이 진행 중이라, 구현 시 최신 모델 목록을 확인합니다(시험 가이드 표기는 Imagen 그대로).</p>",
  others: {
    A: "역할이 반대입니다. Imagen = 이미지, Veo = 동영상.",
    D: "Cloud Translation API는 텍스트 번역 전용(2세트 Q3)이라 미디어 생성 기능이 없습니다.",
    E: "Document AI는 문서에서 항목을 추출하는 서비스(Q3)라 미디어 생성 기능이 없습니다."
  },
  rules: [
    ["정지 이미지 생성·편집(배경 교체 등)", "Imagen(또는 Gemini 이미지 생성 모델)"],
    ["짧은 동영상 생성", "Veo"],
    ["텍스트 생성·이해, 멀티모달 입력", "Gemini"],
    ["번역 / 문서 항목 추출", "Cloud Translation API / Document AI(생성 아님)"]
  ],
  oneLine: "Model Garden 생성 모델은 출력으로 고른다: 정지 이미지는 Imagen, 동영상은 Veo, 텍스트는 Gemini.",
  tip: "이름으로 외우기: <b>Imagen = Image</b>, <b>Veo = 동영상</b>(스페인어 “veo” = 나는 본다). 1.2의 다른 항목인 “모델 튜닝”까지 묻는다면, 브랜드 스타일 이미지를 일관되게 만들 때 Imagen 커스터마이즈(참조 이미지·스타일 튜닝)가 정답 후보가 됩니다."
},
{
  id: 208,
  title: "Feature Store에서 과거 특징량으로 학습 데이터 생성, 라벨은 주문 시점 확정·특징은 계속 갱신, 누수 방지 → 라벨 타임스탬프 시점의 특징값 결합(포인트 인 타임 조회)",
  added: "2026-12-05",
  tags: ["Agent Platform Feature Store", "포인트 인 타임 조회", "데이터 누수", "오프라인 서빙", "학습 데이터 생성"],
  mine: "D",
  correct: "D",
  section: "2.1",
  freq: "high",
  freqNote: "시험 가이드 2.1 “Feature Store での特徴量の作成と統合”의 학습 데이터 생성이자 <b>데이터 누수</b> 방지 문제입니다. <b>“시간에 따라 갱신되는 특징 + 학습 데이터” = 포인트 인 타임 조회</b>는 Feature Store의 핵심 기능으로 자주 나옵니다.",
  question: {
    en: "ML エンジニアが、Agent Platform Feature Store から過去の特徴量を取得してトレーニング データセットを作成します。ラベルは注文時点で確定するイベントですが、特徴量は継続的に更新されています。データ リークを避けるために必須の取得方法はどれですか。",
    ko: "ML 엔지니어가 Agent Platform Feature Store에서 과거 특징량을 가져와 학습 데이터셋을 만듭니다. 라벨은 주문 시점에 확정되는 이벤트이지만, 특징량은 지속적으로 갱신되고 있습니다. 데이터 누수를 피하기 위해 필수인 조회 방법은 무엇입니까?"
  },
  options: {
    A: { en: "最新の特徴量の値をすべてのラベル行に一律で結合する", ko: "최신 특징량 값을 모든 라벨 행에 일률적으로 결합한다" },
    B: { en: "特徴量の全期間の平均値を計算してラベル行に結合する", ko: "특징량의 전체 기간 평균값을 계산해 라벨 행에 결합한다" },
    C: { en: "特徴量の値を取得せず、ラベルのみでモデルをトレーニングする", ko: "특징량 값을 가져오지 않고, 라벨만으로 모델을 학습한다" },
    D: { en: "ラベルのタイムスタンプ時点における特徴量の値を取得して結合する", ko: "라벨의 타임스탬프 시점의 특징량 값을 가져와 결합한다" }
  },
  explanation: {
    A: { en: "ラベルが確定した時点より後に更新された値が混入するため、学習時に未来の情報を使ってしまうデータ リークが発生します。", ko: "라벨이 확정된 시점보다 뒤에 갱신된 값이 섞이므로, 학습 시에 미래 정보를 써 버리는 데이터 누수가 발생합니다." },
    B: { en: "全期間の平均には将来の期間の情報が含まれるため、やはりリークが生じます。", ko: "전체 기간 평균에는 미래 기간의 정보가 포함되므로, 역시 누수가 생깁니다." },
    C: { en: "入力特徴量なしでは予測モデルを構築できません。問題の解決になっていません。", ko: "입력 특징량 없이는 예측 모델을 구축할 수 없습니다. 문제 해결이 되지 않습니다." },
    D: { en: "正解です。各ラベル行の時刻に有効だった特徴量の値だけを取得することで、未来の情報の混入を防げます。", ko: "정답입니다. 각 라벨 행의 시각에 유효했던 특징량 값만 가져옴으로써, 미래 정보의 혼입을 막을 수 있습니다." }
  },
  explanationAll: {
    en: "特徴量が時間とともに更新されるデータでトレーニング セットを作る際は、各ラベル行のタイムスタンプ時点で有効だった特徴量の値を取得する必要があります。この時点整合の結合は一般にポイントインタイム ルックアップと呼ばれ、Agent Platform Feature Store では過去の特徴量値を取得するオフライン サービングとして提供されます。特徴量データは BigQuery に保持されるため、BigQuery 側で時点整合の結合を記述することもできます。最新値の一律結合や全期間の平均は、ラベル確定後の情報を学習に持ち込むためモデルの性能を過大評価させます。",
    ko: "특징량이 시간과 함께 갱신되는 데이터로 학습 세트를 만들 때는, 각 라벨 행의 타임스탬프 시점에 유효했던 특징량 값을 가져와야 합니다. 이 시점 정합 결합은 일반적으로 포인트 인 타임 조회(point-in-time lookup)라고 불리며, Agent Platform Feature Store에서는 과거 특징량 값을 가져오는 오프라인 서빙으로 제공됩니다. 특징량 데이터는 BigQuery에 보관되므로, BigQuery 쪽에서 시점 정합 결합을 작성할 수도 있습니다. 최신값의 일률 결합이나 전체 기간 평균은, 라벨 확정 후의 정보를 학습에 끌고 들어오므로 모델 성능을 과대평가하게 만듭니다."
  },
  refs: [],
  keywords: [
    ["ラベルは注文時点で確定・特徴量は継続的に更新", "라벨 시각 이후 값은 <mark>미래 정보</mark>", "A·B 제외"],
    ["データ リークを避けるために必須", "라벨 시각 기준으로 값을 맞춤", "D"],
    ["最新の特徴量を一律で結合 / 全期間の平均", "미래 정보 혼입 → 과대평가", "A·B 제외"],
    ["ラベルのタイムスタンプ時点における特徴量", "<mark>포인트 인 타임 조회</mark>", "D가 정답"]
  ],
  keywordNote: "일본어 표기: ポイントインタイム ルックアップ = point-in-time lookup(시점 조회), 時点整合 = 시점 정합, データ リーク = data leakage(누수), オフライン サービング = offline serving, タイムスタンプ = timestamp, 一律で結合 = 일률 결합, 混入 = 혼입, 過大評価 = 과대평가.",
  whyWrong: "",
  whyRight: "<p>각 라벨 행(주문)마다 <mark>그 주문 시각에 유효했던 특징량 값</mark>만 붙여야 합니다 = <b>포인트 인 타임(point-in-time) 조회</b>. 주문 후에 갱신된 값이 섞이면 모델이 “미래”를 보고 학습해 평가가 부풀고, 서빙 때는 그 정보가 없어 성능이 떨어집니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>주문(라벨)</th><th>주문 시각</th><th>“최근 30일 구매 수” 이력</th><th>붙여야 할 값</th></tr></thead><tbody>\n<tr><td>#1</td><td>3/1</td><td>2/20: 3회 → 3/5: 4회 → 3/20: 7회</td><td><b>3</b>(3/1 시점 유효값)</td></tr>\n<tr><td>#2</td><td>3/10</td><td>같음</td><td><b>4</b>(3/5 값)</td></tr>\n</tbody></table></div>\n<p>최신값(7)을 일률로 붙이면(A) 둘 다 미래 정보, 전체 기간 평균(B)도 미래 기간이 섞입니다.</p>\n<p>Agent Platform Feature Store: 특징 데이터가 <b>BigQuery(오프라인 스토어)</b>에 타임스탬프와 함께 있으므로, 라벨 테이블(엔티티 ID + 타임스탬프)을 넘겨 <mark>오프라인 서빙의 시점 조회</mark>로 학습 데이터를 만들거나 BigQuery에서 시점 정합 결합을 직접 작성합니다. 온라인 서빙(Q9·Q28)은 추론용 최신값입니다.</p>",
  others: {
    A: "최신값을 모든 행에 붙이면 라벨 확정 후에 갱신된 값(미래 정보)이 섞여 누수가 생깁니다.",
    B: "전체 기간 평균에는 라벨 시점 이후 기간이 포함되어 역시 누수입니다.",
    C: "특징 없이 라벨만으로는 예측 모델을 만들 수 없습니다."
  },
  rules: [
    ["시간에 따라 갱신되는 특징으로 학습 데이터 생성", "라벨 타임스탬프 시점 값(포인트 인 타임 조회, 오프라인 서빙)"],
    ["추론 시 최신 특징을 저지연 조회(Q28)", "Feature Store 온라인 서빙"],
    ["시간 순서가 있는 데이터의 학습·테스트 분할(2세트 Q6)", "시계열 분할"],
    ["최신값 일률 결합 / 전체 기간 평균", "미래 정보 누수(오답)"]
  ],
  oneLine: "계속 갱신되는 특징으로 학습 데이터를 만들 때는 각 라벨의 타임스탬프 시점에 유효했던 값만 결합하는 포인트 인 타임 조회로 누수를 막는다.",
  tip: "누수 2종 세트: <b>행 방향</b> = 시간 순 분할(2세트 Q6) / <b>열 방향</b> = 특징값을 라벨 시점에 맞춤(2세트 Q8). 둘 다 “미래를 학습에 쓰지 않는다”는 같은 원칙입니다. Feature Store 서빙: <b>오프라인</b>(BigQuery, 과거 시점 값 → 학습) vs <b>온라인</b>(최신값 저지연 → 추론). ML 기초 2장 참고."
},
{
  id: 209,
  title: "Workbench GPU 인스턴스가 야간·주말 정지를 잊어 비용 증가(유휴 종료 비활성), 운영 수고는 늘리지 않음 → 유휴 종료 구성으로 무조작 시 자동 정지",
  added: "2026-12-05",
  tags: ["Agent Platform Workbench", "유휴 종료", "비용 최적화", "노트북", "GPU"],
  mine: "C",
  correct: "C",
  section: "2.2",
  freq: "mid",
  freqNote: "시험 가이드 2.2 노트북(Workbench·Colab Enterprise) 영역의 <b>인스턴스 옵션 세부</b>라 “중간”입니다. 가져갈 것: <b>“정지 잊음 + 수고 최소” = 유휴 종료(기본 활성·180분)</b>, 정지해도 디스크는 보존·디스크 요금은 계속.",
  question: {
    en: "データ サイエンティストが Agent Platform Workbench のインスタンスで作業しています。アイドル シャットダウンが無効化されているインスタンスがあり、夜間や週末の停止忘れで GPU 付きインスタンスのコストが膨らんでいます。運用の手間を増やさずにコストを抑える方法として最も適したものはどれですか。",
    ko: "데이터 사이언티스트가 Agent Platform Workbench 인스턴스에서 작업하고 있습니다. 유휴 종료가 비활성화된 인스턴스가 있어, 야간이나 주말에 정지를 잊어 GPU가 달린 인스턴스의 비용이 불어나고 있습니다. 운영 수고를 늘리지 않고 비용을 억제하는 방법으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "毎晩インスタンスを削除し、翌朝あらためて作成する運用ルールを設ける", ko: "매일 밤 인스턴스를 삭제하고, 다음 날 아침 다시 만드는 운영 규칙을 둔다" },
    B: { en: "予算アラートを設定し、閾値を超えたら管理者に通知する", ko: "예산 알림을 설정해, 임곗값을 넘으면 관리자에게 통지한다" },
    C: { en: "インスタンスのアイドル シャットダウンを構成し、無操作が続いたら自動停止させる", ko: "인스턴스의 유휴 종료를 구성해, 무조작이 계속되면 자동 정지시킨다" },
    D: { en: "インスタンスのマシンタイプを CPU のみの最小構成に固定し、GPU の割り当て自体を禁止する", ko: "인스턴스의 머신 유형을 CPU만의 최소 구성으로 고정하고, GPU 할당 자체를 금지한다" }
  },
  explanation: {
    A: { en: "環境の再構築が毎日必要になり、運用の手間を増やさないという要件に反します。作業中のデータの扱いも問題になります。", ko: "환경 재구축이 매일 필요해져, 운영 수고를 늘리지 않는다는 요건에 반합니다. 작업 중인 데이터의 처리도 문제가 됩니다." },
    B: { en: "コストの可視化には役立ちますが、支出そのものを抑える仕組みではなく、通知後の対応も人手に依存します。", ko: "비용 가시화에는 도움이 되지만, 지출 자체를 억제하는 구조가 아니며, 통지 후의 대응도 사람 손에 의존합니다." },
    C: { en: "正解です。一定時間の無操作でインスタンスを自動的に停止する設定により、停止忘れによる無駄なコストを構造的に防げます。", ko: "정답입니다. 일정 시간 무조작이면 인스턴스를 자동으로 정지하는 설정으로, 정지를 잊어 생기는 불필요한 비용을 구조적으로 막을 수 있습니다." },
    D: { en: "コストは下がりますが、GPU を必要とする作業ができなくなるため、業務要件を犠牲にする対処です。", ko: "비용은 내려가지만, GPU가 필요한 작업을 할 수 없게 되므로, 업무 요건을 희생하는 대처입니다." }
  },
  explanationAll: {
    en: "アイドル シャットダウンは、一定時間操作がないインスタンスを自動的に停止する機能で、停止忘れによる課金を構造的に防げます。この機能は既定で有効（既定のアイドル時間は 180 分）ですが、無効化されている場合や待機時間が業務実態に合わない場合は、有効化と時間の見直しが必要です。人手の運用ルールや通知に頼る方法は徹底されないことが多く、マシンタイプの制限は業務要件そのものを損ないます。停止したインスタンスは再起動でき、ディスクの内容も保持されます（ディスクの料金は停止中も発生します）。",
    ko: "유휴 종료는 일정 시간 조작이 없는 인스턴스를 자동으로 정지하는 기능으로, 정지를 잊어 생기는 과금을 구조적으로 막을 수 있습니다. 이 기능은 기본으로 활성화(기본 유휴 시간은 180분)되어 있지만, 비활성화된 경우나 대기 시간이 업무 실태에 맞지 않는 경우에는 활성화와 시간 재검토가 필요합니다. 사람 손의 운영 규칙이나 통지에 의존하는 방법은 철저히 지켜지지 않는 경우가 많고, 머신 유형 제한은 업무 요건 자체를 해칩니다. 정지한 인스턴스는 재시작할 수 있고, 디스크 내용도 보존됩니다(디스크 요금은 정지 중에도 발생합니다)."
  },
  refs: [],
  keywords: [
    ["夜間や週末の停止忘れ", "사람의 실수 → <mark>자동화</mark>로 막아야 함", "A·B 제외"],
    ["運用の手間を増やさずに", "삭제·재생성 규칙, 통지 후 수동 대응 불가", "A·B 제외"],
    ["GPU 付きインスタンス", "GPU 작업은 필요(금지 불가)", "D 제외"],
    ["アイドル シャットダウンを構成", "무조작 시 자동 정지(기본 180분)", "C가 정답"]
  ],
  keywordNote: "일본어 표기: アイドル シャットダウン = idle shutdown(유휴 종료), 停止忘れ = 정지를 잊음, 無操作 = 무조작, 予算アラート = budget alert, 既定のアイドル時間 = 기본 유휴 시간, 構造的に防ぐ = 구조적으로 방지, 割り当て = 할당. Agent Platform Workbench(옛 Vertex AI Workbench).",
  whyWrong: "",
  whyRight: "<p>원인은 “<mark>정지를 잊음</mark>”, 요구는 “<mark>운영 수고를 늘리지 않음</mark>” → 사람에게 기대지 않는 <b>자동 정지</b> = Workbench 인스턴스의 <b>유휴 종료(idle shutdown)</b>.</p>\n<div class=\"tbl\"><table><thead><tr><th>유휴 종료</th><th>내용</th></tr></thead><tbody>\n<tr><td>동작</td><td>일정 시간 조작(커널 활동)이 없으면 인스턴스(VM)를 자동 정지</td></tr>\n<tr><td>기본값</td><td><b>활성, 180분</b>. 이 문제는 누군가 꺼 둔 상태 → 다시 켜고 시간을 업무에 맞게 조정</td></tr>\n<tr><td>정지 후</td><td>재시작 가능, <b>디스크 내용 보존</b>(작업 환경 유지). 정지 중에도 디스크 요금은 발생, GPU·vCPU 요금은 멈춤</td></tr>\n<tr><td>조직 전체로 강제</td><td>조직 정책·인스턴스 생성 템플릿으로 표준화(Colab Enterprise는 런타임 템플릿의 유휴 종료, Q15)</td></tr>\n</tbody></table></div>",
  others: {
    A: "매일 밤 삭제·아침 재생성은 환경 재구축 수고가 매일 들고, 작업 중 데이터도 잃을 수 있어 “수고를 늘리지 않음”에 반합니다(1세트 Q30에서도 삭제·재생성 운영은 오답).",
    B: "예산 알림은 비용을 보여 줄 뿐 지출을 막지 않고, 통지 후 대응도 사람 손입니다.",
    D: "GPU를 금지하면 비용은 줄지만 GPU가 필요한 업무를 못 해 요건을 희생합니다."
  },
  rules: [
    ["노트북 인스턴스 정지 잊음으로 비용 증가", "유휴 종료(무조작 시 자동 정지)"],
    ["조직 전체 노트북 설정 표준화", "생성 템플릿·조직 정책, Colab Enterprise 런타임 템플릿(Q15)"],
    ["비용 가시화만", "예산 알림(지출 억제는 아님)"],
    ["삭제·재생성 운영 / 자원 금지", "수고 증가·요건 희생(오답)"]
  ],
  oneLine: "노트북 인스턴스의 정지 잊음으로 인한 비용은 유휴 종료를 구성해 무조작이 계속되면 자동 정지시키는 것으로 운영 수고 없이 막는다.",
  tip: "비용 문제의 공통 원칙: <b>사람의 규칙·알림보다 자동화</b>(유휴 종료, 자동 스케일링 Q30, 배치 할인 2세트 Q4). “運用の手間を増やさない”가 있으면 수동 운영 규칙 선택지는 제외. 정지 ≠ 삭제: 정지하면 디스크(작업 환경)는 남고 디스크 요금만 계속, 컴퓨팅·GPU 요금은 멈춥니다."
},
{
  id: 210,
  title: "3개월 전 커스텀 트레이닝 작업이 라이브러리 갱신으로 재현 안 됨, 앞으로의 재현성 → 버전 고정 컨테이너 이미지(다이제스트 지정) + 난수 시드·데이터 분할 고정 (2개 선택)",
  added: "2026-12-05",
  tags: ["재현성", "컨테이너 이미지", "Artifact Registry", "난수 시드", "커스텀 트레이닝", "Experiments"],
  mine: "AD",
  correct: "AD",
  section: "2.3",
  freq: "high",
  freqNote: "시험 가이드 2.3 “モデルのアーティファクト、バージョン、リネージの追跡と比較”의 재현성 문제입니다. <b>“환경 = 버전 고정 이미지(다이제스트), 무작위성 = 시드 고정”</b>은 ML 운영의 기본으로 반복해 나옵니다.",
  question: {
    en: "研究チームが、Agent Platform のカスタム トレーニングで 3 か月前に実行したジョブを再現しようとしましたが、当時と異なる結果になりました。原因調査の結果、ライブラリのバージョンが更新されていたことが分かりました。将来にわたって実行の再現性を高める対策として適切なものを 2 つ選んでください。",
    ko: "연구 팀이 Agent Platform 커스텀 트레이닝으로 3개월 전에 실행한 작업을 재현하려 했지만, 당시와 다른 결과가 나왔습니다. 원인을 조사한 결과, 라이브러리 버전이 갱신되어 있었다는 것을 알았습니다. 앞으로 실행의 재현성을 높이는 대책으로 적절한 것을 2개 고르세요."
  },
  options: {
    A: { en: "依存ライブラリのバージョンを固定したコンテナ イメージを作成し、タグまたはダイジェストで指定する", ko: "의존 라이브러리 버전을 고정한 컨테이너 이미지를 만들고, 태그 또는 다이제스트로 지정한다" },
    B: { en: "トレーニングのたびに最新版のライブラリへ自動更新する", ko: "학습할 때마다 최신 버전 라이브러리로 자동 갱신한다" },
    C: { en: "トレーニング ジョブのマシンタイプを毎回変更して頑健性を確かめる", ko: "트레이닝 작업의 머신 유형을 매번 변경해 견고성을 확인한다" },
    D: { en: "乱数シードを固定し、データの分割方法もコードで明示的に決める", ko: "난수 시드를 고정하고, 데이터 분할 방법도 코드로 명시적으로 정한다" },
    E: { en: "トレーニングのログを Cloud Logging に長期保存する", ko: "트레이닝 로그를 Cloud Logging에 장기 보존한다" }
  },
  explanation: {
    A: { en: "正解です。実行環境をイメージとして固定し、可変のタグではなく特定のバージョンで参照すれば、同じ環境を後から再現できます。", ko: "정답입니다. 실행 환경을 이미지로 고정하고, 가변 태그가 아니라 특정 버전으로 참조하면, 같은 환경을 나중에 재현할 수 있습니다." },
    B: { en: "環境が実行のたびに変わることになり、再現性はむしろ悪化します。", ko: "환경이 실행할 때마다 바뀌게 되어, 재현성은 오히려 악화됩니다." },
    C: { en: "環境を意図的に変える行為であり、過去の実行を再現するという目的に反します。", ko: "환경을 의도적으로 바꾸는 행위로, 과거 실행을 재현한다는 목적에 반합니다." },
    D: { en: "正解です。初期化やシャッフルに使われる乱数を固定し、分割を決定的にすることで実行ごとのばらつきを抑えられます。", ko: "정답입니다. 초기화나 셔플에 쓰이는 난수를 고정하고, 분할을 결정적으로 함으로써 실행마다의 편차를 억제할 수 있습니다." },
    E: { en: "調査の材料にはなりますが、それ自体は実行結果を再現するための仕組みではありません。", ko: "조사 재료는 되지만, 그 자체는 실행 결과를 재현하기 위한 구조가 아닙니다." }
  },
  explanationAll: {
    en: "再現性を確保する基本は、実行環境とアルゴリズムの非決定性の両方を固定することです。依存ライブラリのバージョンを固めたコンテナ イメージを特定のバージョン指定で参照すれば環境が変動せず、乱数シードの固定とデータ分割の決定化によって実行ごとのばらつきも抑えられます。Google Cloud では、トレーニング用のコンテナ イメージを Cloud Build でビルドして Artifact Registry に格納し、ダイジェストで参照する運用が有効です。あわせて Experiments on Agent Platform に実行ごとのパラメータと指標を記録しておくと、後から実行条件を突き合わせられます。",
    ko: "재현성을 확보하는 기본은, 실행 환경과 알고리즘의 비결정성 양쪽을 고정하는 것입니다. 의존 라이브러리 버전을 굳힌 컨테이너 이미지를 특정 버전 지정으로 참조하면 환경이 변동하지 않고, 난수 시드 고정과 데이터 분할의 결정화로 실행마다의 편차도 억제할 수 있습니다. Google Cloud에서는 트레이닝용 컨테이너 이미지를 Cloud Build로 빌드해 Artifact Registry에 저장하고, 다이제스트로 참조하는 운영이 유효합니다. 아울러 Experiments on Agent Platform에 실행마다의 파라미터와 지표를 기록해 두면, 나중에 실행 조건을 대조할 수 있습니다."
  },
  refs: [],
  keywords: [
    ["ライブラリのバージョンが更新されていた", "원인 = <mark>환경 변동</mark> → 이미지로 고정", "A"],
    ["将来にわたって再現性を高める", "환경 + 무작위성 둘 다 고정", "A·D"],
    ["乱数シードを固定・分割を明示", "<mark>무작위성</mark> 고정", "D"],
    ["最新版へ自動更新 / マシンタイプを毎回変更", "환경을 바꾸는 행위", "B·C 제외"],
    ["ログを長期保存", "조사 재료일 뿐 재현 수단 아님", "E 제외"]
  ],
  keywordNote: "일본어 표기: 再現性 = reproducibility(재현성), 乱数シード = random seed(난수 시드), ダイジェスト = digest(sha256), コンテナ イメージ = container image, 依存ライブラリ = 의존 라이브러리, 非決定性 = 비결정성, 決定的 = deterministic, ばらつき = 편차, 頑健性 = robustness(견고성). 문제집 표기 “Experiments on Agent Platform”.",
  whyWrong: "",
  whyRight: "<p>재현성 = <mark>실행 환경</mark>과 <mark>알고리즘의 무작위성</mark> 두 가지를 고정하는 것. 요구가 둘이라 답도 하나씩입니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>고정할 것</th><th>방법</th><th>선택지</th></tr></thead><tbody>\n<tr><td>실행 환경(라이브러리·OS)</td><td>버전을 고정한 <b>컨테이너 이미지</b>를 Cloud Build로 빌드 → Artifact Registry 저장 → <mark>다이제스트(sha256)</mark>로 참조</td><td>A</td></tr>\n<tr><td>무작위성</td><td><b>난수 시드</b> 고정(가중치 초기화·셔플·드롭아웃), 데이터 분할을 코드로 결정적으로</td><td>D</td></tr>\n<tr><td>(보조) 실행 조건 기록</td><td>Experiments에 파라미터·지표·이미지·데이터 버전 기록(Q12)</td><td>—</td></tr>\n</tbody></table></div>\n<p><b>태그 vs 다이제스트</b>: <code>trainer:latest</code>·<code>trainer:v1</code> 같은 태그는 다른 이미지로 다시 붙일 수 있어 가변, <code>trainer@sha256:...</code> 다이제스트는 내용이 1비트만 달라도 바뀌는 불변 식별자 → 엄밀한 재현은 다이제스트.</p>\n<p>참고: GPU의 일부 연산은 시드를 고정해도 비결정적일 수 있어(병렬 합산 순서), 완전 재현이 필요하면 프레임워크의 결정적 연산 옵션을 켭니다.</p>",
  others: {
    B: "매번 최신 라이브러리로 자동 갱신하면 실행마다 환경이 바뀌어 이번 문제의 원인을 오히려 반복합니다.",
    C: "머신 유형을 매번 바꾸는 건 견고성 시험일 수는 있어도, 과거 실행을 재현한다는 목적과 반대입니다.",
    E: "로그 장기 보존은 사후 조사 재료일 뿐, 같은 결과를 다시 만드는 구조가 아닙니다."
  },
  rules: [
    ["실행 환경(라이브러리) 고정", "버전 고정 컨테이너 이미지 + 다이제스트 참조(Artifact Registry)"],
    ["실행마다 결과 편차", "난수 시드 고정 + 결정적 데이터 분할"],
    ["실행 조건·지표 기록·비교", "Experiments(Q12)"],
    ["산출물 계보 추적", "ML Metadata(Q13)"],
    ["자동 최신화 / 환경 변경 / 로그 보존", "재현 수단 아님(오답)"]
  ],
  oneLine: "학습 재현성은 의존 라이브러리를 고정한 컨테이너 이미지를 다이제스트로 참조해 환경을 고정하고, 난수 시드와 데이터 분할을 고정해 무작위성을 없애서 확보한다.",
  tip: "재현성 4종 세트: <b>코드</b>(Git 커밋) + <b>환경</b>(이미지 다이제스트) + <b>데이터</b>(스냅샷·버전, BigQuery 시점 지정 등) + <b>무작위성</b>(시드). Experiments에 이 네 가지를 실행마다 기록하면 3개월 뒤에도 같은 조건을 다시 만들 수 있습니다. 태그(<code>:latest</code>)는 가변이라 엄밀한 재현에는 다이제스트(<code>@sha256:…</code>)."
},
{
  id: 211,
  title: "부정 청구 0.3%, 모델이 항상 ‘정상’ 예측해 정확도 99.7% → 부적절한 지표는 정확도, 대신 정밀도·재현율·PR-AUC 중시",
  added: "2026-12-05",
  tags: ["불균형 데이터", "평가 지표", "정확도", "재현율", "정밀도", "PR-AUC", "AutoML 표 형식"],
  mine: "C",
  correct: "C",
  guess: true,
  section: "2.3",
  freq: "high",
  freqNote: "시험 가이드 2.3 “予測 AI ソリューションと生成 AI ソリューションの評価（モデル評価指標…）”에 해당합니다. <b>“불균형 + 정확도 높음 = 함정, 정밀도·재현율·PR-AUC로”</b>는 PMLE 실제 시험의 단골 ML 이론 문제입니다.",
  question: {
    en: "医療機関が Agent Platform の AutoML 表形式で不正請求検知モデルをトレーニングしました。不正の割合は全体の 0.3% しかなく、その結果モデルは常に「正常」と予測し、正解率は 99.7% になりました。この状況の評価指標として最も不適切なものと、代わりに重視すべき指標の組み合わせはどれですか。",
    ko: "의료 기관이 Agent Platform의 AutoML 표 형식으로 부정 청구 탐지 모델을 학습했습니다. 부정의 비율은 전체의 0.3%밖에 되지 않고, 그 결과 모델은 항상 「정상」으로 예측해 정확도(정답률)가 99.7%가 되었습니다. 이 상황의 평가 지표로 가장 부적절한 것과, 대신 중시해야 할 지표의 조합은 무엇입니까?"
  },
  options: {
    A: { en: "再現率が不適切であり、代わりに正解率を重視する", ko: "재현율이 부적절하며, 대신 정확도를 중시한다" },
    B: { en: "適合率が不適切であり、代わりに平均二乗誤差を重視する", ko: "정밀도가 부적절하며, 대신 평균 제곱 오차를 중시한다" },
    C: { en: "正解率が不適切であり、代わりに適合率と再現率および PR 曲線下の面積を重視する", ko: "정확도가 부적절하며, 대신 정밀도와 재현율 및 PR 곡선 아래 면적을 중시한다" },
    D: { en: "F1 スコアが不適切であり、代わりに正解率と学習時の損失曲線の収束の速さと安定性を重視する", ko: "F1 점수가 부적절하며, 대신 정확도와 학습 시 손실 곡선의 수렴 속도와 안정성을 중시한다" }
  },
  explanation: {
    A: { en: "関係が逆です。不均衡データで意味を持たなくなるのは正解率のほうです。", ko: "관계가 반대입니다. 불균형 데이터에서 의미가 없어지는 것은 정확도 쪽입니다." },
    B: { en: "平均二乗誤差は回帰タスクの指標であり、分類タスクの評価には使えません。", ko: "평균 제곱 오차는 회귀 작업의 지표이며, 분류 작업의 평가에는 쓸 수 없습니다." },
    C: { en: "正解です。極端な不均衡では多数派を予測するだけで正解率が高く出るため、少数派クラスの検出性能を表す指標へ切り替える必要があります。", ko: "정답입니다. 극단적인 불균형에서는 다수파를 예측하는 것만으로 정확도가 높게 나오므로, 소수파 클래스의 검출 성능을 나타내는 지표로 바꿀 필요가 있습니다." },
    D: { en: "F1 スコアは適合率と再現率の調和平均で、不均衡データにおいて有用な指標です。不適切とする理由がありません。", ko: "F1 점수는 정밀도와 재현율의 조화 평균으로, 불균형 데이터에서 유용한 지표입니다. 부적절하다고 할 이유가 없습니다." }
  },
  explanationAll: {
    en: "陽性が極端に少ないデータでは、すべてを陰性と予測するだけで高い正解率が出るため、正解率はモデルの有用性を示しません。少数派クラスをどれだけ捉えられたか（再現率）と、陽性と予測したもののうち実際に陽性だった割合（適合率）、およびそのトレードオフを表す PR 曲線下の面積を評価軸に据えるべきです。Agent Platform のモデル評価では、分類モデルの指標として PR 曲線下の面積や ROC 曲線下の面積、しきい値ごとの適合率と再現率、混同行列が算出されるため、これらを用いて少数派クラスの検出性能を確認できます。あわせてクラス重みの調整やリサンプリングでの対処も検討します。",
    ko: "양성이 극단적으로 적은 데이터에서는, 모두를 음성으로 예측하는 것만으로 높은 정확도가 나오므로, 정확도는 모델의 유용성을 나타내지 않습니다. 소수파 클래스를 얼마나 잡아냈는지(재현율)와, 양성으로 예측한 것 중 실제로 양성이었던 비율(정밀도), 그리고 그 트레이드오프를 나타내는 PR 곡선 아래 면적을 평가 축으로 삼아야 합니다. Agent Platform 모델 평가에서는 분류 모델의 지표로 PR 곡선 아래 면적이나 ROC 곡선 아래 면적, 임곗값별 정밀도와 재현율, 혼동 행렬이 산출되므로, 이것들을 써서 소수파 클래스의 검출 성능을 확인할 수 있습니다. 아울러 클래스 가중치 조정이나 리샘플링으로의 대처도 검토합니다."
  },
  refs: [],
  keywords: [
    ["不正の割合は 0.3%", "극단적 <mark>불균형</mark> 데이터", "—"],
    ["常に「正常」と予測し、正解率は 99.7%", "다수파만 맞혀도 높음 = <mark>정확도 무의미</mark>", "A·D 제외"],
    ["平均二乗誤差", "회귀 지표, 분류에 못 씀", "B 제외"],
    ["F1 スコアが不適切", "F1은 불균형에서 유용(틀린 진단)", "D 제외"],
    ["適合率・再現率・PR 曲線下の面積", "소수 클래스 검출 성능", "C가 정답"]
  ],
  keywordNote: "일본어 표기: 正解率 = accuracy(정확도, 문제집 표기 확인), 適合率 = precision(정밀도), 再現率 = recall(재현율), PR 曲線下の面積 = PR-AUC, ROC 曲線下の面積 = ROC-AUC, 混同行列 = confusion matrix, 平均二乗誤差 = MSE, 調和平均 = 조화 평균, 少数派クラス = 소수 클래스, 陽性 / 陰性 = 양성 / 음성, リサンプリング = resampling, クラス重み = class weight, 不正請求 = 부정 청구.",
  whyWrong: "",
  whyRight: "<p>“0.3%만 양성 + 항상 ‘정상’ 예측인데 정확도 99.7%” = 불균형 데이터에서 <mark>정확도(正解率)가 무의미해지는</mark> 전형. 부정을 하나도 못 잡는데 점수만 높습니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>지표</th><th>이 모델(전부 정상 예측)</th><th>판단</th></tr></thead><tbody>\n<tr><td>정확도</td><td>99.7%</td><td><b>부적절</b>(다수파만 맞혀도 높음)</td></tr>\n<tr><td>재현율(再現率)</td><td><b>0%</b>(부정 하나도 못 잡음)</td><td>중시: 놓침 측정</td></tr>\n<tr><td>정밀도(適合率)</td><td>정의 불가(양성 예측 0건)</td><td>중시: 오탐 측정</td></tr>\n<tr><td><mark>PR-AUC</mark>(PR 曲線下の面積)</td><td>낮음</td><td>중시: 임곗값 전체의 정밀도·재현율 트레이드오프, 불균형에서 ROC-AUC보다 적합</td></tr>\n</tbody></table></div>\n<p>Agent Platform 모델 평가(AutoML 분류)는 PR-AUC·ROC-AUC·임곗값별 정밀도/재현율·혼동 행렬을 제공합니다. 대처는 클래스 가중치·리샘플링(ML 기초 5장). AutoML 표 형식에서는 최적화 목표를 <b>PR 곡선 아래 면적 최대화</b>(maximize-au-prc)로 설정할 수도 있습니다.</p>",
  others: {
    A: "관계가 반대입니다. 불균형 데이터에서 의미가 없어지는 건 정확도이고, 재현율(이 모델은 0%)이 오히려 문제를 드러냅니다.",
    B: "평균 제곱 오차(MSE)는 회귀 지표라 분류 평가에 쓰지 않습니다.",
    D: "F1은 정밀도·재현율의 조화 평균으로 불균형 데이터에서 유용한 지표입니다. 손실 곡선의 수렴은 학습 상태 확인용이지 업무 성능 지표가 아닙니다."
  },
  rules: [
    ["양성이 극히 적은 분류 + 정확도가 높게 나옴", "정확도는 부적절 → 정밀도·재현율·F1·PR-AUC"],
    ["불균형 데이터의 모델 비교", "PR-AUC(ROC-AUC보다 적합)"],
    ["불균형 대처", "클래스 가중치·리샘플링·임곗값 조정"],
    ["회귀 지표(MSE)로 분류 평가", "부적절(오답)"]
  ],
  oneLine: "양성이 극히 적은 데이터에서 정확도는 전부 다수파로 예측해도 높게 나오므로 부적절하고, 정밀도·재현율·PR-AUC로 소수 클래스 검출 성능을 평가한다.",
  tip: "신호: <b>“○○%しかない” + “正解率が高い”</b> → 정확도 함정. 이 모델의 재현율은 0%라는 걸 계산해 보면 바로 보입니다. AutoML 표 형식 분류는 최적화 목표로 PR-AUC 최대화를 고를 수 있고, BigQuery ML이면 <code>AUTO_CLASS_WEIGHTS=TRUE</code>. ML 기초 4장(지표)·5장(불균형) 참고."
},
{
  id: 212,
  title: "BigQuery 고객 테이블에서 기밀 열을 빼고 팀에 참조시킴, 테이블 복제 없이 → 필요한 열만 고른 승인된 뷰 + 뷰에만 권한 부여",
  added: "2026-12-05",
  tags: ["BigQuery", "승인된 뷰", "접근 제어", "기밀 데이터", "데이터 거버넌스"],
  mine: "B",
  correct: "B",
  section: "2.1",
  freq: "high",
  freqNote: "시험 가이드 2.1 “データ プライバシーの確保と機密情報…の取り扱い”에 해당합니다. <b>“일부 열만 공개 + 복제 금지” = 승인된 뷰</b>는 PDE·PCA에서도 나온 BigQuery 접근 제어의 기본 패턴입니다.",
  question: {
    en: "データ サイエンス チームが、BigQuery 上の顧客テーブルを分析します。テーブルには機密度の高い列と一般的な列が混在しており、チームには機密列以外だけを参照させたいです。テーブルを複製せずに実現する方法として最も適したものはどれですか。",
    ko: "데이터 사이언스 팀이 BigQuery의 고객 테이블을 분석합니다. 테이블에는 기밀도가 높은 열과 일반적인 열이 섞여 있으며, 팀에는 기밀 열 이외만 참조하게 하고 싶습니다. 테이블을 복제하지 않고 실현하는 방법으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "テーブルから機密列を除いたコピーを作成し、そのコピーに権限を付与する", ko: "테이블에서 기밀 열을 뺀 복사본을 만들고, 그 복사본에 권한을 부여한다" },
    B: { en: "必要な列だけを選択した承認済みビューを作成し、ビューに対してのみ参照権限を付与する", ko: "필요한 열만 선택한 승인된 뷰를 만들고, 뷰에 대해서만 참조 권한을 부여한다" },
    C: { en: "プロジェクト レベルで閲覧者ロールを付与し、機密列は見ないよう周知する", ko: "프로젝트 수준에서 뷰어 역할을 부여하고, 기밀 열은 보지 않도록 공지한다" },
    D: { en: "テーブルに対する読み取り権限を全員から外し、分析の依頼のたびに管理者が機密列を除いて抽出する", ko: "테이블에 대한 읽기 권한을 모두에게서 제거하고, 분석 의뢰 때마다 관리자가 기밀 열을 빼고 추출한다" }
  },
  explanation: {
    A: { en: "実現はできますが、テーブルを複製せずにという要件に反し、二重管理と鮮度のずれという問題も生じます。", ko: "실현은 가능하지만, 테이블을 복제하지 않고라는 요건에 반하며, 이중 관리와 신선도 차이라는 문제도 생깁니다." },
    B: { en: "正解です。ビューに必要な列だけを含め、基となるテーブルではなくビューへ権限を与えることで、テーブルを複製せずに参照範囲を限定できます。", ko: "정답입니다. 뷰에 필요한 열만 포함하고, 기반 테이블이 아니라 뷰에 권한을 줌으로써, 테이블을 복제하지 않고 참조 범위를 한정할 수 있습니다." },
    C: { en: "技術的な制御がまったく行われておらず、運用の周知だけでは機密情報の保護になりません。", ko: "기술적인 제어가 전혀 이루어지지 않아, 운영상 공지만으로는 기밀 정보 보호가 되지 않습니다." },
    D: { en: "分析業務が管理者の作業待ちで滞り、実務上運用できません。要件に対する適切な設計とは言えません。", ko: "분석 업무가 관리자의 작업 대기로 정체되어, 실무상 운영할 수 없습니다. 요건에 대한 적절한 설계라고 할 수 없습니다." }
  },
  explanationAll: {
    en: "参照できる列を限定しつつテーブルを複製したくない場合は、必要な列だけを選択したビューを作成し、そのビューが基のテーブルへアクセスする形（承認済みビュー）にして、利用者にはビューの参照権限だけを与えます。これにより単一のデータ実体を保ったまま、公開範囲をビュー定義で制御できます。コピーの作成は二重管理を生み、周知だけの運用は技術的な統制になりません。",
    ko: "참조할 수 있는 열을 한정하면서 테이블을 복제하고 싶지 않은 경우에는, 필요한 열만 선택한 뷰를 만들고, 그 뷰가 기반 테이블에 접근하는 형태(승인된 뷰)로 하여, 이용자에게는 뷰의 참조 권한만 줍니다. 이로써 단일 데이터 실체를 유지한 채, 공개 범위를 뷰 정의로 제어할 수 있습니다. 복사본 작성은 이중 관리를 낳고, 공지만의 운영은 기술적 통제가 되지 않습니다."
  },
  refs: [],
  keywords: [
    ["機密列以外だけを参照させたい", "열 단위 공개 범위 제어", "C 제외(공지만)"],
    ["テーブルを複製せずに", "복사본 금지(이중 관리·신선도)", "A 제외"],
    ["承認済みビュー・ビューに対してのみ参照権限", "원본 권한 없이 뷰로 일부만", "B가 정답"],
    ["分析の依頼のたびに管理者が抽出", "업무 정체, 운영 불가", "D 제외"]
  ],
  keywordNote: "일본어 표기: 承認済みビュー = authorized view(승인된 뷰), 機密列 = 기밀 열, 複製 = 복제, 閲覧者ロール = Viewer 역할, 周知 = 공지, 二重管理 = 이중 관리, 鮮度 = 신선도, 統制 = 통제, ポリシータグ = policy tag(열 수준 보안), 行レベルのセキュリティ = row-level security.",
  whyWrong: "",
  whyRight: "<p>요구: <mark>기밀 열 제외하고 참조</mark> + <mark>테이블 복제 없음</mark> → 필요한 열만 고른 뷰를 만들어 <b>승인된 뷰</b>로 등록하고, 팀에는 <b>뷰에만</b> 권한을 줍니다(원본 테이블 권한은 주지 않음).</p>\n<pre><code>-- 분석용 데이터셋(analytics)에 뷰 생성\nCREATE VIEW analytics.customers_public AS\nSELECT customer_id, region, signup_date, total_spend   -- 기밀 열(이름·전화·소득 등) 제외\nFROM secure.customers;\n-- secure 데이터셋에서 이 뷰를 “승인된 뷰”로 등록 → 뷰가 원본을 읽을 수 있음\n-- 팀에는 analytics 데이터셋(뷰)의 BigQuery 데이터 뷰어만 부여</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>BigQuery 접근 제어</th><th>단위</th><th>쓰는 경우</th></tr></thead><tbody>\n<tr><td><mark>승인된 뷰</mark></td><td>뷰 정의(열·행·집계)</td><td>원본 접근 없이 일부만 공개, 복제 없음(이 문제)</td></tr>\n<tr><td>열 수준 보안(정책 태그)</td><td>열</td><td>같은 테이블에서 열마다 볼 수 있는 사람을 다르게(데이터 카탈로그 분류 기반)</td></tr>\n<tr><td>행 수준 보안(행 액세스 정책)</td><td>행</td><td>지역별 담당자가 자기 지역 행만</td></tr>\n<tr><td>동적 데이터 마스킹</td><td>열 값</td><td>열은 보이되 값은 가림(해시·null)</td></tr>\n</tbody></table></div>\n<p>참고: 정책 태그도 복제 없이 열을 제한할 수 있지만, 이 문제의 선택지에는 없으므로 승인된 뷰가 유일한 기술적 해법입니다.</p>",
  others: {
    A: "기밀 열을 뺀 복사본은 “복제 없이”에 반하고, 원본이 바뀔 때마다 동기화해야 해 이중 관리·신선도 차이가 생깁니다.",
    C: "프로젝트 뷰어 역할을 주고 “보지 마세요”라고 공지하는 건 기술적 통제가 없어 보호가 안 됩니다(원본 전체가 보임).",
    D: "요청마다 관리자가 추출하면 분석이 관리자 대기로 멈춰 실무에서 운영할 수 없습니다."
  },
  rules: [
    ["일부 열·행만 공개 + 복제 금지", "승인된 뷰 + 뷰에만 권한"],
    ["같은 테이블에서 열마다 볼 사람을 다르게", "열 수준 보안(정책 태그)"],
    ["사용자별로 볼 수 있는 행 제한", "행 수준 보안"],
    ["열은 보이되 값만 가림", "동적 데이터 마스킹"],
    ["PII를 학습용으로 가명화(Q10)", "Sensitive Data Protection 결정적 토큰화"]
  ],
  oneLine: "BigQuery에서 테이블 복제 없이 기밀 열을 뺀 범위만 참조시키려면 필요한 열만 고른 승인된 뷰를 만들고 뷰에만 권한을 준다.",
  tip: "BigQuery 접근 제어 4종: <b>승인된 뷰</b>(뷰 정의로 일부 공개) / <b>정책 태그</b>(열) / <b>행 액세스 정책</b>(행) / <b>동적 데이터 마스킹</b>(값). “複製せず”가 있으면 복사본 선택지는 제외. 승인된 뷰는 뷰를 <b>원본과 다른 데이터셋</b>에 두고, 원본 데이터셋 쪽에서 그 뷰를 승인하는 구조입니다."
},
{
  id: 213,
  title: "놓침 비용이 오탐의 10배, 모델 선정·운영 방침 → 혼동 행렬로 오류별 비용을 매겨 기대 비용이 최소인 임곗값 선택",
  added: "2026-12-05",
  tags: ["임곗값 조정", "혼동 행렬", "비용 민감", "재현율", "모델 평가"],
  mine: "A",
  correct: "A",
  guess: true,
  section: "2.3",
  freq: "high",
  freqNote: "시험 가이드 2.3 모델 평가 지표 영역의 ML 이론 문제입니다. <b>“오류 비용이 비대칭” = 혼동 행렬 × 비용으로 임곗값 선택</b>은 2세트 Q1(임곗값)·Q11(불균형)과 함께 반복되는 평가 판단입니다.",
  question: {
    en: "ML チームが複数のモデル候補を評価しています。ビジネス上、見逃し（実際は不正なのに正常と判定）のコストが誤検知の 10 倍高いことが分かっています。モデルの選定と運用の方針として最も適切なものはどれですか。",
    ko: "ML 팀이 여러 모델 후보를 평가하고 있습니다. 비즈니스상 놓침(실제로는 부정인데 정상으로 판정)의 비용이 오탐의 10배 높다는 것을 알고 있습니다. 모델 선정과 운영 방침으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "混同行列に基づいて誤りの種類ごとのコストを見積もり、期待コストが最小になるしきい値を選ぶ", ko: "혼동 행렬을 바탕으로 오류 종류별 비용을 산정해, 기대 비용이 최소가 되는 임곗값을 고른다" },
    B: { en: "評価データで正解率が最も高くなるモデルとしきい値をそのまま採用する", ko: "평가 데이터에서 정확도가 가장 높아지는 모델과 임곗값을 그대로 채택한다" },
    C: { en: "しきい値は既定の 0.5 のまま固定し、見逃した事例を追加したデータでの再トレーニングだけで対応する", ko: "임곗값은 기본 0.5 그대로 고정하고, 놓친 사례를 추가한 데이터로 재학습하는 것만으로 대응한다" },
    D: { en: "適合率が最大になるしきい値を選び、一定の見逃しは許容する運用にする", ko: "정밀도가 최대가 되는 임곗값을 골라, 일정한 놓침은 허용하는 운영으로 한다" }
  },
  explanation: {
    A: { en: "正解です。誤りの種類ごとにコストが異なる場合は、混同行列の各セルにコストを割り当てて期待コストを最小化するしきい値を選ぶのが合理的です。", ko: "정답입니다. 오류 종류별로 비용이 다른 경우에는, 혼동 행렬의 각 셀에 비용을 할당해 기대 비용을 최소화하는 임곗값을 고르는 것이 합리적입니다." },
    B: { en: "正解率は誤りの種類を区別しないため、コストの非対称性を反映できません。", ko: "정확도는 오류 종류를 구별하지 않으므로, 비용의 비대칭성을 반영할 수 없습니다." },
    C: { en: "しきい値はコストの非対称性を運用で反映するための重要なつまみであり、固定したままにする理由がありません。", ko: "임곗값은 비용의 비대칭성을 운영에서 반영하기 위한 중요한 조절 손잡이로, 고정한 채로 둘 이유가 없습니다." },
    D: { en: "適合率を最大化すると陽性判定に慎重になり見逃しが増えます。見逃しのコストが高い本ケースとは逆方向です。", ko: "정밀도를 최대화하면 양성 판정에 신중해져 놓침이 늘어납니다. 놓침 비용이 높은 이 경우와는 반대 방향입니다." }
  },
  explanationAll: {
    en: "誤検知と見逃しのコストが非対称な場合、単一の指標を最大化するのではなく、混同行列の各セルに実際のビジネス コストを割り当て、期待コストが最小になる動作点（しきい値）を選ぶのが適切です。見逃しのコストが高い本ケースでは、再現率を高める方向のしきい値が選ばれ、その分の誤検知の増加はコスト計算の中で評価されます。",
    ko: "오탐과 놓침의 비용이 비대칭인 경우, 단일 지표를 최대화하는 것이 아니라, 혼동 행렬의 각 셀에 실제 비즈니스 비용을 할당해, 기대 비용이 최소가 되는 동작점(임곗값)을 고르는 것이 적절합니다. 놓침 비용이 높은 이 경우에는 재현율을 높이는 방향의 임곗값이 선택되고, 그만큼의 오탐 증가는 비용 계산 안에서 평가됩니다."
  },
  refs: [],
  keywords: [
    ["見逃しのコストが誤検知の 10 倍", "<mark>비용 비대칭</mark> → 오류 종류를 구별해야 함", "B 제외(정확도)"],
    ["しきい値は既定の 0.5 のまま固定", "비대칭을 반영하는 손잡이를 안 씀", "C 제외"],
    ["適合率が最大になるしきい値", "양성 판정에 신중 → 놓침 증가(반대 방향)", "D 제외"],
    ["混同行列・期待コストが最小になるしきい値", "셀별 비용 × 건수의 합을 최소화", "A가 정답"]
  ],
  keywordNote: "일본어 표기: 見逃し = 놓침(위음성, FN), 誤検知 = 오탐(위양성, FP), 混同行列 = 혼동 행렬, 期待コスト = 기대 비용, しきい値 = 임곗값, 動作点 = 동작점(operating point), 非対称性 = 비대칭성, つまみ = 조절 손잡이, 陽性判定 = 양성 판정.",
  whyWrong: "",
  whyRight: "<p>“놓침(FN) 비용 = 오탐(FP) 비용의 10배” = <mark>비용이 비대칭</mark>. 정확도·정밀도 같은 단일 지표 최대화가 아니라, 혼동 행렬 셀마다 <b>실제 비용</b>을 매겨 <mark>기대 비용이 최소인 임곗값</mark>을 고릅니다.</p>\n<pre><code>기대 비용(임곗값 t) = FN(t) × 10 + FP(t) × 1\n\n임곗값  FN   FP    비용\n0.5     40   100   40×10 + 100 = 500\n0.3     15   260   15×10 + 260 = 410   ← 최소\n0.1      5   800    5×10 + 800 = 850</code></pre>\n<p>놓침이 비싸므로 결과적으로 <b>임곗값을 낮춰 재현율을 높이는</b> 방향이 선택되지만, 낮출수록 늘어나는 오탐도 비용으로 계산해 균형점을 찾습니다(무작정 최저 임곗값이 아님). 임곗값별 FN·FP는 혼동 행렬·ROC 곡선 출력(BigQuery ML <code>ML.ROC_CURVE</code>, 2세트 Q1)이나 Agent Platform 모델 평가에서 얻습니다.</p>",
  others: {
    B: "정확도는 FN과 FP를 같은 1건으로 세므로 “놓침이 10배 비싸다”를 반영하지 못합니다(2세트 Q11처럼 불균형이면 더 왜곡).",
    C: "임곗값은 비용 비대칭을 운영에 반영하는 핵심 손잡이입니다. 0.5에 고정하고 재학습만 하면 모델이 나아져도 판정 기준은 비용과 무관하게 남습니다.",
    D: "정밀도를 최대화하면 확실할 때만 양성이라 해서 놓침이 늘어납니다. 놓침이 비싼 이 경우와 정반대입니다."
  },
  rules: [
    ["오류 종류별 비용이 다름", "혼동 행렬 × 비용 → 기대 비용 최소 임곗값"],
    ["놓침이 비쌈(사기·질병)", "결과적으로 임곗값↓·재현율↑(오탐 증가는 비용으로 평가)"],
    ["오탐이 비쌈(스팸·고가 후속 조치)", "결과적으로 임곗값↑·정밀도↑"],
    ["정확도 최대 / 0.5 고정", "비용 비대칭 미반영(오답)"]
  ],
  oneLine: "놓침과 오탐의 비용이 다르면 혼동 행렬의 각 칸에 비용을 매겨 기대 비용이 최소인 임곗값을 고른다(놓침이 비싸면 재현율을 높이는 쪽).",
  tip: "임곗값 3연타: 2세트 Q1(임곗값별 TPR·FPR을 보는 함수 = ML.ROC_CURVE), Q11(불균형이면 정확도 대신 정밀도·재현율·PR-AUC), Q13(비용이 비대칭이면 기대 비용 최소 임곗값). 단일 지표 최대화 선택지(정확도 최대, 정밀도 최대, F1 최대)는 비용 비율이 주어진 문제에서는 대개 오답입니다. ML 기초 4장 참고."
},
{
  id: 214,
  title: "상품 이미지 수백만 건 리사이즈·정규화 → TFRecord 변환, 매일·실행 시간 짧게 → Dataflow 파이프라인으로 병렬 처리",
  added: "2026-12-05",
  tags: ["Dataflow", "Apache Beam", "이미지 전처리", "TFRecord", "병렬 처리", "전처리 도구 선택"],
  mine: "D",
  correct: "D",
  section: "2.1",
  freq: "high",
  freqNote: "시험 가이드 2.1 “規模と複雑さに応じた、適切なデータ前処理ツールの選択（BigQuery [SQL]、Dataflow、Apache Spark、インメモリ Python…）”에 그대로 해당합니다. <b>“대량 비정형 파일의 독립 변환 = Dataflow”</b>는 Q8과 함께 전처리 도구 선택의 기본입니다.",
  question: {
    en: "ML チームが、数百万件の商品画像に対してリサイズと正規化を行い、TFRecord 形式に変換します。処理は日次で、実行時間は短く抑えたいです。前処理の実行基盤として最も適したものはどれですか。",
    ko: "ML 팀이 수백만 건의 상품 이미지에 대해 리사이즈와 정규화를 하고, TFRecord 형식으로 변환합니다. 처리는 매일이며, 실행 시간은 짧게 억제하고 싶습니다. 전처리 실행 기반으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "BigQuery の SQL クエリで画像を処理する", ko: "BigQuery의 SQL 쿼리로 이미지를 처리한다" },
    B: { en: "ノートブックの単一プロセスでループ処理する", ko: "노트북의 단일 프로세스로 루프 처리한다" },
    C: { en: "Cloud SQL に画像を格納してストアド プロシージャで処理する", ko: "Cloud SQL에 이미지를 저장하고 저장 프로시저로 처리한다" },
    D: { en: "Dataflow のパイプラインで並列に画像を処理して書き出す", ko: "Dataflow 파이프라인으로 병렬로 이미지를 처리해 출력한다" }
  },
  explanation: {
    A: { en: "BigQuery は構造化データの分析に最適化されており、画像のデコードやリサイズといった処理を行う基盤ではありません。", ko: "BigQuery는 구조화 데이터 분석에 최적화되어 있으며, 이미지 디코딩이나 리사이즈 같은 처리를 하는 기반이 아닙니다." },
    B: { en: "単一マシンでの逐次処理となり、数百万件を短時間で処理するという要件を満たせません。", ko: "단일 머신에서의 순차 처리가 되어, 수백만 건을 짧은 시간에 처리한다는 요건을 충족할 수 없습니다." },
    C: { en: "リレーショナル データベースは画像の一括変換処理に適した基盤ではなく、規模の面でも無理があります。", ko: "관계형 데이터베이스는 이미지 일괄 변환 처리에 적합한 기반이 아니며, 규모 면에서도 무리가 있습니다." },
    D: { en: "正解です。多数のファイルに対する独立した変換処理は水平にスケールでき、Dataflow の自動スケーリングで実行時間を短縮できます。", ko: "정답입니다. 다수의 파일에 대한 독립적인 변환 처리는 수평으로 확장할 수 있고, Dataflow의 자동 스케일링으로 실행 시간을 단축할 수 있습니다." }
  },
  explanationAll: {
    en: "多数の画像ファイルに対する独立した変換は典型的な並列処理であり、Dataflow のようにワーカーを自動でスケールさせる分散データ処理基盤が適します。読み込みから変換、TFRecord への書き出しまでを 1 つのパイプラインとして記述でき、日次実行のスケジュールにも組み込めます。BigQuery や Cloud SQL は画像処理の基盤ではなく、単一プロセスのループは規模に耐えません。",
    ko: "다수의 이미지 파일에 대한 독립적인 변환은 전형적인 병렬 처리로, Dataflow처럼 워커를 자동으로 확장하는 분산 데이터 처리 기반이 적합합니다. 읽기부터 변환, TFRecord로의 출력까지를 하나의 파이프라인으로 작성할 수 있고, 일일 실행 스케줄에도 넣을 수 있습니다. BigQuery나 Cloud SQL은 이미지 처리 기반이 아니며, 단일 프로세스 루프는 규모를 견디지 못합니다."
  },
  refs: [],
  keywords: [
    ["数百万件の商品画像・リサイズと正規化", "대량 <mark>비정형</mark> 파일의 독립 변환", "A·C 제외"],
    ["実行時間は短く抑えたい", "<mark>병렬·자동 스케일링</mark> 필요", "B 제외(단일 프로세스)"],
    ["TFRecord 形式に変換", "Beam의 WriteToTFRecord로 한 파이프라인에", "D"],
    ["Dataflow のパイプラインで並列に", "워커 자동 확장 분산 처리", "D가 정답"]
  ],
  keywordNote: "일본어 표기: TFRecord = 영어 그대로, リサイズ = resize, 正規化 = normalization(정규화), 並列 = 병렬, 水平にスケール = 수평 확장(scale out), 自動スケーリング = autoscaling, 逐次処理 = 순차 처리, ストアド プロシージャ = stored procedure, デコード = decode, 書き出す = 출력(write).",
  whyWrong: "",
  whyRight: "<p>조건: <mark>수백만 건 이미지</mark> + <mark>파일마다 독립적인 변환</mark>(리사이즈·정규화) + <mark>실행 시간 짧게</mark> → 워커를 자동으로 늘려 병렬 처리하는 <b>Dataflow(Apache Beam)</b>.</p>\n<pre><code>(p | beam.io.MatchFiles('gs://bucket/images/*.jpg')    # 파일 목록\n   | beam.io.ReadMatches()\n   | beam.Map(decode_resize_normalize)                  # 이미지마다 독립 변환 → 병렬\n   | beam.Map(to_tf_example)\n   | beam.io.WriteToTFRecord('gs://bucket/tfrecords/train', num_shards=256))</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>전처리 도구(2.1)</th><th>맞는 데이터·작업</th></tr></thead><tbody>\n<tr><td>BigQuery SQL</td><td>정형 데이터의 집계·조인·특징 생성</td></tr>\n<tr><td><mark>Dataflow(Beam)</mark></td><td>대량 파일·비정형(이미지·텍스트) 병렬 변환, 배치·스트리밍 통합(Q8)</td></tr>\n<tr><td>Managed Service for Apache Spark</td><td>기존 Spark 코드·라이브러리 재사용</td></tr>\n<tr><td>인메모리 Python(pandas)</td><td>한 대 메모리에 들어가는 소규모·탐색</td></tr>\n</tbody></table></div>\n<p><b>TFRecord</b> = TensorFlow용 직렬화 레코드 파일. 작은 이미지 수백만 개를 그대로 읽는 것보다 큰 샤드 파일 수백 개로 묶어 두면 학습 시 <code>tf.data</code>가 순차·병렬로 빠르게 읽습니다(1세트 Q17 입력 파이프라인과 연결).</p>",
  others: {
    A: "BigQuery는 정형 데이터 분석용이라 이미지 디코딩·리사이즈를 하는 기반이 아닙니다.",
    B: "노트북 단일 프로세스 루프는 한 대에서 순차 처리라 수백만 건을 짧은 시간에 못 끝냅니다(인메모리 Python은 소규모용).",
    C: "Cloud SQL(관계형 DB)에 이미지를 넣고 저장 프로시저로 변환하는 건 용도도 규모도 맞지 않습니다."
  },
  rules: [
    ["대량 이미지·텍스트 파일 병렬 변환", "Dataflow(Beam)"],
    ["정형 데이터 집계·특징 생성", "BigQuery SQL"],
    ["기존 Spark 코드 재사용(Q8)", "Managed Service for Apache Spark"],
    ["메모리에 들어가는 소규모 탐색", "노트북 pandas"],
    ["학습 입력용 대량 작은 파일", "TFRecord 샤드로 묶어 tf.data로 읽기(Q17)"]
  ],
  oneLine: "수백만 개 이미지처럼 파일마다 독립적인 대량 변환은 Dataflow 파이프라인으로 병렬 처리하고 TFRecord로 출력한다.",
  tip: "전처리 도구 선택 축: <b>데이터 형태</b>(정형 → BigQuery, 비정형 파일 → Dataflow) × <b>규모</b>(소규모 → pandas, 대규모 → 분산) × <b>기존 코드</b>(Spark → Managed Spark, Beam → Dataflow). 같은 Beam 코드를 학습 전처리와 서빙 전처리에 공유하는 것이 TFX Transform(1세트 Q38)입니다."
},
{
  id: 215,
  title: "여러 팀이 공유하는 GCS·BigQuery 학습 데이터셋이 몰래 갱신되어 옛 전제로 실험하는 사고 → 데이터셋 버전 관리 + 실험마다 참조 버전을 메타데이터로 기록",
  added: "2026-12-05",
  tags: ["데이터 버전 관리", "ML Metadata", "Experiments", "BigQuery 테이블 스냅샷", "재현성", "리니지"],
  mine: "A",
  correct: "A",
  section: "2.3",
  freq: "high",
  freqNote: "시험 가이드 2.3 “モデルのアーティファクト、バージョン、リネージの追跡と比較（Experiments、ML Metadata など）”에 해당합니다. <b>“데이터 변경 통제 = 버전 고정 + 실행별 참조 기록”</b>은 Q12·Q13·2세트 Q10과 이어지는 MLOps 기본입니다.",
  question: {
    en: "複数のチームが Cloud Storage と BigQuery 上の同じトレーニング データセットを参照していますが、誰かがデータを更新したことに気づかず、古い前提のまま実験を続けてしまう事故が起きました。データセットの変更に関する統制として最も効果的なものはどれですか。",
    ko: "여러 팀이 Cloud Storage와 BigQuery의 같은 학습 데이터셋을 참조하고 있는데, 누군가 데이터를 갱신한 것을 알아차리지 못하고 옛 전제 그대로 실험을 계속해 버리는 사고가 일어났습니다. 데이터셋 변경에 관한 통제로 가장 효과적인 것은 무엇입니까?"
  },
  options: {
    A: { en: "データセットをバージョン管理し、実験ごとに参照したバージョンをメタデータとして記録する", ko: "데이터셋을 버전 관리하고, 실험마다 참조한 버전을 메타데이터로 기록한다" },
    B: { en: "データセットの更新時に担当者が変更した列と行数の要約をチャットで全員に連絡する運用を定める", ko: "데이터셋 갱신 시 담당자가 변경한 열과 행 수의 요약을 채팅으로 모두에게 연락하는 운영을 정한다" },
    C: { en: "データセットへの書き込み権限を 1 名に限定し、更新頻度を下げる", ko: "데이터셋에 대한 쓰기 권한을 1명으로 한정하고, 갱신 빈도를 낮춘다" },
    D: { en: "各チームがデータセットを自分のプロジェクトにコピーしてから使う", ko: "각 팀이 데이터셋을 자기 프로젝트에 복사한 뒤 사용한다" }
  },
  explanation: {
    A: { en: "正解です。どの実験がどのバージョンのデータを使ったかを記録すれば、更新に気づかないまま比較する事故を防ぎ、結果の再現も可能になります。", ko: "정답입니다. 어느 실험이 어느 버전의 데이터를 썼는지 기록하면, 갱신을 모른 채 비교하는 사고를 막고, 결과 재현도 가능해집니다." },
    B: { en: "人手の連絡は見落とされやすく、後から「どの実験がどのデータを使ったか」を検証する手段にもなりません。", ko: "사람 손의 연락은 놓치기 쉽고, 나중에 「어느 실험이 어느 데이터를 썼는지」를 검증하는 수단도 되지 않습니다." },
    C: { en: "更新そのものは業務上必要であり、頻度を下げても「気づかずに古い前提で進む」という問題は残ります。", ko: "갱신 자체는 업무상 필요하며, 빈도를 낮춰도 「모른 채 옛 전제로 진행한다」는 문제는 남습니다." },
    D: { en: "コピーが増えて実体が分散し、どれが正なのか分からなくなります。データの一貫性という別の問題を生みます。", ko: "복사본이 늘어 실체가 분산되어, 어느 것이 정본인지 알 수 없게 됩니다. 데이터 일관성이라는 다른 문제를 낳습니다." }
  },
  explanationAll: {
    en: "データセットの更新に起因する混乱は、バージョンを明示的に管理し、各実験がどのバージョンを参照したかをメタデータとして記録することで解決できます。これにより実験結果の比較可能性と再現性が担保され、後から系譜をたどることもできます。Google Cloud では、Cloud Storage のオブジェクトのバージョニングや BigQuery のテーブル スナップショットでデータの状態を固定し、Experiments on Agent Platform や Agent Platform ML Metadata に、各実行が参照したデータセットをアーティファクトとして記録する構成が取れます。人手の連絡や権限の制限は根本的な統制にならず、コピーの分散はデータの一貫性を損ないます。",
    ko: "데이터셋 갱신에 기인한 혼란은, 버전을 명시적으로 관리하고, 각 실험이 어느 버전을 참조했는지를 메타데이터로 기록함으로써 해결할 수 있습니다. 이로써 실험 결과의 비교 가능성과 재현성이 담보되고, 나중에 계보를 따라갈 수도 있습니다. Google Cloud에서는 Cloud Storage의 객체 버전 관리나 BigQuery의 테이블 스냅샷으로 데이터 상태를 고정하고, Experiments on Agent Platform이나 Agent Platform ML Metadata에 각 실행이 참조한 데이터셋을 아티팩트로 기록하는 구성을 취할 수 있습니다. 사람 손의 연락이나 권한 제한은 근본적인 통제가 되지 않고, 복사본 분산은 데이터 일관성을 해칩니다."
  },
  refs: [],
  keywords: [
    ["更新したことに気づかず、古い前提のまま実験", "어느 실험이 어느 데이터 상태를 썼는지 <mark>추적 불가</mark>", "—"],
    ["バージョン管理・参照したバージョンをメタデータに記録", "데이터 고정 + <mark>실행별 기록</mark>", "A"],
    ["チャットで全員に連絡", "사람 손 연락, 검증 수단 아님", "B 제외"],
    ["書き込み権限を 1 名・更新頻度を下げる", "갱신은 필요, 모르는 문제는 남음", "C 제외"],
    ["各チームがコピー", "정본이 분산, 일관성 문제", "D 제외"]
  ],
  keywordNote: "일본어 표기: バージョン管理 = 버전 관리, メタデータ = metadata, オブジェクトのバージョニング = object versioning(GCS), テーブル スナップショット = table snapshot(BigQuery), 系譜 = 계보(lineage), 比較可能性 = 비교 가능성, 統制 = 통제, 一貫性 = 일관성, アーティファクト = artifact.",
  whyWrong: "",
  whyRight: "<p>사고의 본질: <mark>어느 실험이 어느 데이터 상태를 썼는지 모름</mark>. 해법은 데이터를 <b>버전으로 고정</b>하고 실험마다 <b>참조한 버전을 기록</b>하는 것.</p>\n<div class=\"tbl\"><table><thead><tr><th>단계</th><th>Google Cloud</th></tr></thead><tbody>\n<tr><td>데이터 상태 고정</td><td>Cloud Storage <b>객체 버전 관리</b>(또는 날짜별 경로), BigQuery <b>테이블 스냅샷</b>·시간 이동(<code>FOR SYSTEM_TIME AS OF</code>)</td></tr>\n<tr><td>실행이 쓴 버전 기록</td><td><mark>Experiments</mark>에 데이터셋 버전을 파라미터로, <mark>ML Metadata</mark>에 데이터셋을 아티팩트로(Pipelines면 자동 기록)</td></tr>\n<tr><td>비교·재현</td><td>같은 데이터 버전끼리만 비교, 재실행 시 같은 스냅샷 지정</td></tr>\n</tbody></table></div>\n<p>2세트 Q10(재현성)의 4종 세트 중 <b>“데이터” 축</b>에 해당합니다: 코드(Git) + 환경(이미지 다이제스트) + <b>데이터(스냅샷·버전)</b> + 무작위성(시드).</p>",
  others: {
    B: "채팅 연락은 놓치기 쉽고, 나중에 “어느 실험이 어느 데이터를 썼나”를 검증할 기록이 남지 않습니다.",
    C: "갱신은 업무상 필요하고, 빈도를 줄여도 갱신을 모른 채 진행하는 문제는 그대로입니다.",
    D: "팀마다 복사하면 정본이 흩어져 어느 것이 맞는지 모르게 되고, 1세트 Q9(특징 정의 분산)와 같은 일관성 문제가 생깁니다."
  },
  rules: [
    ["공유 데이터 갱신을 모르고 실험하는 사고 방지", "데이터 버전 고정 + 실행별 참조 버전 기록"],
    ["데이터 상태 고정", "GCS 객체 버전 관리·날짜 경로, BigQuery 테이블 스냅샷"],
    ["실행별 기록", "Experiments(파라미터), ML Metadata(아티팩트)"],
    ["연락 운영 / 권한 축소 / 팀별 복사", "근본 통제 아님(오답)"]
  ],
  oneLine: "공유 학습 데이터의 변경으로 인한 혼란은 데이터를 버전(스냅샷)으로 고정하고 실험마다 참조한 버전을 Experiments·ML Metadata에 기록해 막는다.",
  tip: "재현성 4종 세트(2세트 Q10)의 데이터 축입니다. BigQuery는 <b>테이블 스냅샷</b>(장기 보존, 읽기 전용)과 <b>시간 이동</b>(최대 7일 이내 과거 시점 조회)으로 학습 시점 데이터를 고정할 수 있습니다. Pipelines로 학습하면 입력 데이터셋이 ML Metadata 아티팩트로 자동 기록되어 계보 추적(1세트 Q13)까지 됩니다."
},
{
  id: 216,
  title: "딥러닝 학습에서 학습 손실은 계속 감소, 검증 손실은 도중부터 상승(과적합) → 정규화·드롭아웃 도입 + 검증 손실 악화 시점에 조기 종료",
  added: "2026-12-05",
  tags: ["과적합", "손실", "학습 곡선", "정규화", "드롭아웃", "조기 종료"],
  mine: "D",
  correct: "D",
  guess: true,
  section: "3.2",
  freq: "high",
  freqNote: "시험 가이드 3.2 “ML モデルのトレーニング失敗のトラブルシューティング”에 해당하는 ML 이론 문제입니다. <b>“학습↓·검증↑ = 과적합 → 정규화·드롭아웃·조기 종료”</b>는 PMLE 실제 시험의 단골 유형입니다.",
  question: {
    en: "ML エンジニアが、深層学習モデルのトレーニングでトレーニング データの損失は下がり続ける一方、検証データの損失が途中から上昇し始める現象を観測しました。この状況への対策として最も適切なものはどれですか。",
    ko: "ML 엔지니어가 딥러닝 모델 학습에서 학습 데이터의 손실은 계속 내려가는 한편, 검증 데이터의 손실이 도중부터 상승하기 시작하는 현상을 관측했습니다. 이 상황에 대한 대책으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "モデルの層を増やしてパラメータ数を大きくし、トレーニングのエポック数も延長する", ko: "모델의 층을 늘려 파라미터 수를 크게 하고, 학습 에포크 수도 연장한다" },
    B: { en: "学習率を大きくしてトレーニングの収束を速める", ko: "학습률을 크게 해 학습 수렴을 빠르게 한다" },
    C: { en: "検証データもトレーニング データに含めて学習させる", ko: "검증 데이터도 학습 데이터에 포함해 학습시킨다" },
    D: { en: "正則化やドロップアウトを導入し、検証損失の悪化時点で早期終了する", ko: "정규화나 드롭아웃을 도입하고, 검증 손실이 나빠지는 시점에 조기 종료한다" }
  },
  explanation: {
    A: { en: "モデルの表現力をさらに高める方向であり、過学習を悪化させます。", ko: "모델의 표현력을 더 높이는 방향이며, 과적합을 악화시킵니다." },
    B: { en: "学習率は収束の速さと安定性に関わるパラメータで、過学習そのものへの対処にはなりません。", ko: "학습률은 수렴 속도와 안정성에 관한 파라미터로, 과적합 자체에 대한 대처가 되지 않습니다." },
    C: { en: "過学習を検知する手段そのものを失うことになり、汎化性能の評価ができなくなります。", ko: "과적합을 감지하는 수단 자체를 잃게 되어, 일반화 성능 평가를 할 수 없게 됩니다." },
    D: { en: "正解です。検証損失の上昇は過学習の兆候であり、モデルの複雑さを抑える正則化と、悪化を検知して学習を打ち切る早期終了が定石の対処です。", ko: "정답입니다. 검증 손실의 상승은 과적합의 징후이며, 모델의 복잡도를 억제하는 정규화와, 악화를 감지해 학습을 중단하는 조기 종료가 정석적인 대처입니다." }
  },
  explanationAll: {
    en: "トレーニング損失は下がるのに検証損失が上昇するのは、モデルがトレーニング データに過剰適合している典型的な兆候です。対策としては、L1 / L2 正則化やドロップアウトでモデルの複雑さを抑える、データ拡張で実質的なデータ量を増やす、そして検証損失が改善しなくなった時点で学習を打ち切る早期終了を組み合わせます。モデルを大きくする方向や検証データの取り込みは事態を悪化させます。",
    ko: "학습 손실은 내려가는데 검증 손실이 상승하는 것은, 모델이 학습 데이터에 과잉 적합하고 있는 전형적인 징후입니다. 대책으로는 L1 / L2 정규화나 드롭아웃으로 모델의 복잡도를 억제하고, 데이터 증강으로 실질적인 데이터 양을 늘리고, 그리고 검증 손실이 개선되지 않게 된 시점에 학습을 중단하는 조기 종료를 조합합니다. 모델을 크게 하는 방향이나 검증 데이터의 포함은 사태를 악화시킵니다."
  },
  refs: [],
  concepts: "<p><b>손실(loss)</b> = 모델의 예측이 정답에서 <mark>얼마나 틀렸는지를 나타내는 숫자</mark>입니다. 작을수록 잘 맞힌 것이고, 학습이란 이 숫자를 줄이도록 가중치를 조금씩 고치는 반복입니다.</p>\n<h4>비유: 시험 공부</h4>\n<div class=\"tbl\"><table><thead><tr><th>ML 용어</th><th>시험 공부로 바꾸면</th></tr></thead><tbody>\n<tr><td>학습 데이터</td><td>문제집</td></tr>\n<tr><td>검증 데이터</td><td>처음 보는 모의고사(공부에는 안 씀)</td></tr>\n<tr><td><b>손실</b></td><td><b>틀린 정도(감점)</b>. 많이 틀릴수록, 크게 빗나갈수록 큼</td></tr>\n<tr><td>학습 손실</td><td>문제집을 다시 풀었을 때의 감점</td></tr>\n<tr><td>검증 손실</td><td>모의고사의 감점 = <b>진짜 실력</b></td></tr>\n<tr><td>에포크</td><td>문제집을 처음부터 끝까지 한 번 푼 횟수</td></tr>\n<tr><td>과적합</td><td>문제집 <b>답을 외워 버림</b> → 문제집 점수는 계속 오르는데 모의고사 점수는 오히려 떨어짐</td></tr>\n</tbody></table></div>\n<h4>손실은 어떻게 계산하나(예)</h4>\n<div class=\"tbl\"><table><thead><tr><th>문제 유형</th><th>대표 손실</th><th>감각</th></tr></thead><tbody>\n<tr><td>회귀(가격 예측)</td><td>평균 제곱 오차(MSE)</td><td>정답 100만 원, 예측 90만 원 → (10)² = 100. 크게 빗나갈수록 제곱으로 커짐</td></tr>\n<tr><td>분류(사기 여부)</td><td>교차 엔트로피(로그 손실)</td><td>정답이 “사기”인데 사기 확률을 0.9라 하면 손실 작음(약 0.1), 0.1이라 하면 큼(약 2.3). <b>자신 있게 틀리면 크게 벌점</b></td></tr>\n</tbody></table></div>\n<p>손실과 정확도의 차이: 정확도는 맞음/틀림만 세지만, 손실은 “얼마나 자신 있게 맞혔나·틀렸나”까지 반영한 연속값이라 학습(가중치 조정)에 쓰입니다.</p>\n<h4>학습 곡선 읽기 = 이 문제의 핵심</h4>\n<pre><code>손실\n │ ＼                       ← 검증 손실: 처음엔 같이 내려가다가\n │   ＼    ＿／￣￣            어느 시점부터 다시 올라감 = 과적합 시작\n │     ＼／                   ↑ 여기서 멈추는 것이 조기 종료\n │       ＼＿＿＿＿＿＿        ← 학습 손실: 계속 내려감(문제집 암기)\n └──────────────── 에포크</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>곡선 모양</th><th>진단</th><th>대책</th></tr></thead><tbody>\n<tr><td>학습↓ 검증↑(벌어짐)</td><td><mark>과적합</mark></td><td>정규화·드롭아웃·조기 종료·데이터 늘리기</td></tr>\n<tr><td>둘 다 높음</td><td>과소적합(공부 부족)</td><td>모델 키우기·특징 추가·더 오래 학습</td></tr>\n<tr><td>들쭉날쭉·NaN</td><td>학습률이 너무 큼</td><td>학습률 낮추기</td></tr>\n</tbody></table></div>\n<p>대책의 비유: <b>정규화</b> = 너무 복잡한 암기 공식을 쓰면 감점(단순한 이해를 유도), <b>드롭아웃</b> = 공부할 때마다 노트 일부를 가려 특정 요약에만 의존하지 않게, <b>조기 종료</b> = 모의고사 점수가 떨어지기 시작하면 그 자리에서 공부를 멈추고 가장 좋았던 시점의 상태를 씀.</p>",
  keywords: [
    ["トレーニング データの損失は下がり続ける", "학습 데이터에는 점점 잘 맞음(암기 중)", "—"],
    ["検証データの損失が途中から上昇", "처음 보는 데이터에서 나빠짐 = <mark>과적합</mark>", "D"],
    ["層を増やしエポック数も延長", "표현력↑·더 오래 = 과적합 악화", "A 제외"],
    ["学習率を大きく", "수렴 속도 문제, 과적합 대책 아님", "B 제외"],
    ["検証データもトレーニングに含める", "과적합을 감지할 수단을 잃음", "C 제외"]
  ],
  keywordNote: "일본어 표기: 損失 = loss(손실), 検証損失 = validation loss, 過学習 = overfitting(과적합, 문제집 표기 확인), 過剰適合 = 과잉 적합, 正則化 = regularization, ドロップアウト = dropout, 早期終了 = early stopping(조기 종료, 문제집 표기), エポック = epoch, 学習率 = learning rate, 収束 = 수렴, 汎化性能 = 일반화 성능, データ拡張 = data augmentation(데이터 증강), 表現力 = 표현력.",
  whyWrong: "",
  whyRight: "<p>학습 손실↓·검증 손실↑ = <mark>과적합(過学習)</mark>의 교과서적 신호. 모델이 학습 데이터를 “외우기” 시작해 처음 보는 데이터에서 나빠지고 있습니다. 대책은 <b>모델의 복잡도를 억제</b>하거나 <b>나빠지기 전에 멈추는</b> 것.</p>\n<div class=\"tbl\"><table><thead><tr><th>대책</th><th>효과</th></tr></thead><tbody>\n<tr><td><mark>정규화</mark>(L1·L2)</td><td>큰 가중치에 벌점 → 복잡한 암기 억제</td></tr>\n<tr><td><mark>드롭아웃</mark></td><td>학습 중 노드를 무작위로 꺼서 특정 노드 의존 방지</td></tr>\n<tr><td><mark>조기 종료</mark></td><td>검증 손실이 더 안 좋아지면 중단, 가장 좋았던 시점의 가중치 사용(Keras <code>EarlyStopping(restore_best_weights=True)</code>)</td></tr>\n<tr><td>데이터 증강·추가</td><td>외우기 어렵게 데이터 다양화</td></tr>\n</tbody></table></div>",
  others: {
    A: "층·파라미터를 늘리고 에포크를 연장하면 외우는 능력이 더 커져 과적합이 악화됩니다(과소적합일 때의 대책).",
    B: "학습률은 수렴 속도·안정성 문제(손실이 진동·NaN일 때 조정)로, 과적합 자체와 무관합니다.",
    C: "검증 데이터를 학습에 섞으면 과적합을 감지할 “처음 보는 데이터”가 없어져 일반화 성능을 잴 수 없습니다(2세트 Q6의 누수와 같은 계열)."
  },
  rules: [
    ["학습 손실↓·검증 손실↑", "과적합 → 정규화·드롭아웃·조기 종료·데이터 증강"],
    ["학습·검증 손실 둘 다 높음", "과소적합 → 모델 키우기·특징 추가·더 오래 학습"],
    ["손실이 진동·발산·NaN", "학습률 낮추기"],
    ["모델 키우기 / 학습률 증가 / 검증 데이터 학습에 포함", "과적합 대책 아님·악화(오답)"]
  ],
  oneLine: "학습 손실은 내려가는데 검증 손실이 올라가면 과적합이므로, 정규화·드롭아웃으로 복잡도를 억제하고 검증 손실이 나빠지는 시점에 조기 종료한다.",
  tip: "학습 곡선 3패턴만 외우면 됩니다: <b>벌어짐</b>(학습↓·검증↑) = 과적합 / <b>둘 다 높음</b> = 과소적합 / <b>들쭉날쭉·NaN</b> = 학습률 과대. 과적합 대책은 “줄이거나 멈추기”(정규화·드롭아웃·조기 종료), 과소적합 대책은 “키우기”(모델·특징·에포크)로 방향이 반대입니다. ML 기초 6장 참고."
},
{
  id: 217,
  title: "다중 노드 GPU 동기식 데이터 병렬 학습, 노드를 늘려도 처리량 정체·기울기 집계 통신이 병목 → Reduction Server로 all-reduce 효율화",
  added: "2026-12-05",
  tags: ["Reduction Server", "분산 학습", "데이터 병렬", "all-reduce", "GPU", "커스텀 트레이닝"],
  mine: "C",
  correct: "C",
  guess: true,
  section: "3.3",
  freq: "mid",
  freqNote: "시험 가이드 3.3 “データ並列処理戦略とモデル並列処理戦略を用いた、GPU と TPU の分散トレーニング”의 <b>세부 기능</b>이라 “중간”입니다. 가져갈 것: <b>“데이터 병렬 + 노드 간 기울기 집계 통신이 병목” = Reduction Server</b>(리듀서는 CPU VM).",
  question: {
    en: "ML チームが、複数ノードに搭載した多数の GPU で同期的なデータ並列トレーニングを実行しています。ノード数を増やしたところ、スループットが期待ほど伸びず、勾配の集約に伴うノード間通信がボトルネックになっていることが分かりました。有効な対策はどれですか。",
    ko: "ML 팀이 여러 노드에 탑재된 다수의 GPU로 동기식 데이터 병렬 학습을 실행하고 있습니다. 노드 수를 늘렸더니 처리량이 기대만큼 늘지 않았고, 기울기 집계에 따른 노드 간 통신이 병목이 되고 있다는 것을 알았습니다. 유효한 대책은 무엇입니까?"
  },
  options: {
    A: { en: "各ノードのバッチ サイズを 1 に下げて 1 回あたりの通信量を減らす", ko: "각 노드의 배치 크기를 1로 낮춰 1회당 통신량을 줄인다" },
    B: { en: "ノードを 1 台に減らし、単一ノードでトレーニングを完結させる", ko: "노드를 1대로 줄여, 단일 노드에서 학습을 완결한다" },
    C: { en: "Reduction Server を利用して勾配の集約を効率化する", ko: "Reduction Server를 이용해 기울기 집계를 효율화한다" },
    D: { en: "モデルを分割して各ノードに配置するモデル並列に切り替える", ko: "모델을 분할해 각 노드에 배치하는 모델 병렬로 전환한다" }
  },
  explanation: {
    A: { en: "バッチを小さくすると通信の頻度がむしろ増え、計算あたりの通信比率が悪化します。", ko: "배치를 작게 하면 통신 빈도가 오히려 늘어, 계산당 통신 비율이 악화됩니다." },
    B: { en: "ノード間通信は消えますが、分散によるスケールという目的そのものを放棄することになります。", ko: "노드 간 통신은 사라지지만, 분산에 의한 확장이라는 목적 자체를 포기하게 됩니다." },
    C: { en: "正解です。専用のリデューサー ノードを介して all-reduce の帯域効率を高める仕組みで、まさに勾配集約の通信ボトルネックを緩和する目的の機能です。", ko: "정답입니다. 전용 리듀서 노드를 거쳐 all-reduce의 대역폭 효율을 높이는 구조로, 바로 기울기 집계의 통신 병목을 완화하는 목적의 기능입니다." },
    D: { en: "モデル並列は単一デバイスにモデルが収まらない場合の手段で、層間の通信という別のオーバーヘッドを生みます。本問の課題への直接的な対処ではありません。", ko: "모델 병렬은 단일 디바이스에 모델이 들어가지 않는 경우의 수단으로, 층 간 통신이라는 다른 오버헤드를 낳습니다. 이 문제의 과제에 대한 직접적인 대처가 아닙니다." }
  },
  explanationAll: {
    en: "同期的なデータ並列トレーニングでは、各ステップで全ワーカーの勾配を集約する all-reduce の通信がスケールの制約になります。Reduction Server は専用のリデューサー ノードを配置して集約の帯域効率を高める仕組みで、GPU を用いた複数ノードの分散トレーニングにおける通信ボトルネックを緩和します。バッチの縮小やノードの削減は問題を解決せず、モデル並列は別の課題に対する手段です。",
    ko: "동기식 데이터 병렬 학습에서는, 각 스텝에서 모든 워커의 기울기를 집계하는 all-reduce 통신이 확장의 제약이 됩니다. Reduction Server는 전용 리듀서 노드를 배치해 집계의 대역폭 효율을 높이는 구조로, GPU를 사용한 다중 노드 분산 학습에서의 통신 병목을 완화합니다. 배치 축소나 노드 삭감은 문제를 해결하지 않으며, 모델 병렬은 다른 과제에 대한 수단입니다."
  },
  refs: [],
  concepts: "<h4>1. 배경: 동기식 데이터 병렬 학습</h4>\n<p>GPU 여러 대에 <b>같은 모델 복사본</b>을 두고, 데이터를 나눠 각자 계산합니다(1세트 Q18의 데이터 병렬). 한 스텝마다 이렇게 돕니다.</p>\n<pre><code>① 각 GPU가 자기 몫의 데이터로 기울기(가중치를 어느 쪽으로 고칠지) 계산\n② <b>모든 GPU의 기울기를 모아 평균</b>  ← all-reduce(올 리듀스)\n③ 평균 기울기로 모든 복사본을 똑같이 업데이트 → 다음 스텝</code></pre>\n<p>②는 <b>모든 GPU가 끝나야</b> 다음으로 갈 수 있고(동기식), 모델이 클수록 주고받는 기울기 데이터가 큽니다. 노드(서버)가 늘면 이 <mark>노드 간 통신</mark>이 계산보다 오래 걸려, GPU를 늘려도 빨라지지 않습니다 = 이 문제의 상황.</p>\n<h4>2. 비유: 조별 과제 의견 취합</h4>\n<div class=\"tbl\"><table><thead><tr><th>방식</th><th>비유</th><th>통신</th></tr></thead><tbody>\n<tr><td>링 all-reduce(기본)</td><td>8명이 원으로 앉아 메모를 옆 사람에게 돌리며 합산 → 한 바퀴 더 돌려 결과 공유</td><td>각자 데이터의 약 <b>2배</b>를 주고받음, 노드 간 대역폭이 병목</td></tr>\n<tr><td><mark>Reduction Server</mark></td><td><b>집계 전담 직원(리듀서)</b> 몇 명을 따로 둠. 모두 자기 메모를 직원에게 한 번 보내고, 직원이 합산해 결과를 한 번 돌려줌</td><td>각자 <b>보내기 1번 + 받기 1번</b> → 링 방식의 약 절반, 처리량↑</td></tr>\n</tbody></table></div>\n<h4>3. Reduction Server 정리</h4>\n<div class=\"tbl\"><table><thead><tr><th>항목</th><th>내용</th></tr></thead><tbody>\n<tr><td>무엇</td><td>Agent Platform 커스텀 트레이닝의 기능. 기울기 집계(all-reduce)를 전담하는 <b>리듀서 노드</b>를 추가해 통신 대역폭 효율을 높임</td></tr>\n<tr><td>리듀서 노드</td><td><b>GPU 없는 CPU VM</b>(값싼 머신)으로 충분. 워커 풀을 하나 더 만들어 지정</td></tr>\n<tr><td>대상</td><td><b>GPU 다중 노드</b> + <b>동기식 데이터 병렬</b> + NCCL 통신(TensorFlow·PyTorch 분산 학습)</td></tr>\n<tr><td>효과가 큰 경우</td><td>노드를 늘려도 처리량이 안 늘고 통신이 병목, 모델(기울기)이 큼</td></tr>\n<tr><td>안 맞는 경우</td><td>GPU 1노드 안에서만 학습(노드 간 통신 없음), 모델이 디바이스에 안 들어감(→ 모델 병렬)</td></tr>\n</tbody></table></div>\n<pre><code># 커스텀 트레이닝 워커 풀 구성 예(개념)\nworker_pool_specs = [\n  {GPU 노드 1대: 체프(chief)},\n  {GPU 노드 N대: 워커},\n  {CPU 노드 M대: 리듀서, image = Reduction Server 전용 컨테이너},   # ← 이것만 추가\n]</code></pre>\n<p>분산 학습 문제 해결 순서: 모델이 안 들어감 → <b>모델 병렬</b>(Q18) / 들어가지만 느림 → <b>데이터 병렬</b> / 데이터 병렬에서 노드 간 통신이 병목 → <mark>Reduction Server</mark>(2세트 Q17).</p>",
  keywords: [
    ["同期的なデータ並列トレーニング・複数ノード", "매 스텝 모든 GPU의 기울기를 모아야 함(all-reduce)", "D 약화"],
    ["勾配の集約に伴うノード間通信がボトルネック", "집계 <mark>통신</mark>을 효율화해야 함", "C"],
    ["バッチ サイズを 1 に", "통신 빈도↑ → 악화", "A 제외"],
    ["ノードを 1 台に", "분산 확장 목적 포기", "B 제외"],
    ["モデル並列に切り替える", "모델이 안 들어갈 때의 수단, 다른 통신 오버헤드", "D 제외"]
  ],
  keywordNote: "일본어 표기: Reduction Server = 영어 그대로, 勾配の集約 = 기울기 집계(gradient aggregation), リデューサー ノード = reducer node, all-reduce = 영어 그대로, 帯域効率 = 대역폭 효율, ノード間通信 = 노드 간 통신, データ並列 = data parallelism, 同期的 = 동기식, スループット = 처리량, ボトルネック = 병목.",
  whyWrong: "",
  whyRight: "<p>증상: <mark>동기식 데이터 병렬</mark> + <mark>노드를 늘려도 처리량이 안 늘어남</mark> + 원인은 <mark>기울기 집계의 노드 간 통신</mark> → 집계 통신 자체를 효율화하는 <b>Reduction Server</b>.</p>\n<p>Reduction Server는 기울기 집계를 전담하는 리듀서 노드(CPU VM)를 두어, 각 워커가 기울기를 <b>한 번 보내고 한 번 받기만</b> 하게 합니다. 기본 링 all-reduce보다 주고받는 데이터가 약 절반이라 GPU 노드를 늘린 만큼 처리량이 따라옵니다. 리듀서는 GPU가 필요 없어 추가 비용이 작습니다.</p>",
  others: {
    A: "배치를 1로 줄이면 같은 데이터에 스텝 수가 늘어 통신 횟수가 오히려 많아지고, 계산 대비 통신 비율이 더 나빠집니다.",
    B: "1노드로 줄이면 노드 간 통신은 사라지지만 분산으로 빠르게 하려던 목적 자체를 버립니다.",
    D: "모델 병렬은 모델이 디바이스 하나에 안 들어갈 때의 수단(1세트 Q18)이고, 층 사이 통신이라는 다른 오버헤드가 생깁니다."
  },
  rules: [
    ["데이터 병렬 + 노드 간 기울기 집계 통신이 병목", "Reduction Server(리듀서 = CPU VM)"],
    ["모델이 디바이스 하나에 안 들어감(Q18)", "모델 병렬"],
    ["모델은 들어가는데 학습이 느림", "데이터 병렬(노드·GPU 추가)"],
    ["배치 1 / 1노드 / 모델 병렬 전환", "병목 해결 아님(오답)"]
  ],
  oneLine: "다중 노드 GPU 데이터 병렬 학습에서 기울기 집계 통신이 병목이면, 집계 전담 리듀서 노드를 두는 Reduction Server로 all-reduce 효율을 높인다.",
  tip: "분산 학습 문제 해결 3단계: 안 들어감 → 모델 병렬 / 느림 → 데이터 병렬 / 데이터 병렬인데 노드 간 통신 병목 → <b>Reduction Server</b>. 리듀서는 GPU가 필요 없는 CPU VM이라 “비용 증가가 작다”는 점도 선택지 판단 근거가 됩니다. TPU는 칩 간 전용 고속 연결(ICI)이 있어 이 기능의 대상이 아닙니다(GPU + NCCL 전용)."
},
{
  id: 218,
  title: "비용 절감으로 장시간 커스텀 트레이닝을 Spot VM에서 실행, 언제든 중단 가능 → 정기적으로 체크포인트를 Cloud Storage에 저장하고 재개 시 복원",
  added: "2026-12-05",
  tags: ["Spot VM", "체크포인트", "커스텀 트레이닝", "비용 최적화", "내결함성"],
  mine: "B",
  correct: "B",
  section: "3.3",
  freq: "high",
  freqNote: "시험 가이드 3.3 “コンピューティング オプションとアクセラレータ オプションの評価”의 비용 옵션(Spot VM)과 학습 내결함성 문제입니다. <b>“Spot VM·선점형으로 장시간 학습” = 체크포인트 저장·재개</b>는 거의 고정 답입니다.",
  question: {
    en: "コスト削減のため、長時間のカスタム トレーニング ジョブを Spot VM で実行することにしました。Spot VM はいつでも中断される可能性があります。トレーニングを最後まで完了させるために必須の実装はどれですか。",
    ko: "비용 절감을 위해, 장시간 커스텀 트레이닝 작업을 Spot VM으로 실행하기로 했습니다. Spot VM은 언제든 중단될 가능성이 있습니다. 학습을 끝까지 완료시키기 위해 필수인 구현은 무엇입니까?"
  },
  options: {
    A: { en: "トレーニングのログを Cloud Logging に出力し、中断時に管理者へ通知する", ko: "트레이닝 로그를 Cloud Logging에 출력하고, 중단 시 관리자에게 통지한다" },
    B: { en: "定期的にチェックポイントを永続ストレージへ保存し、再開時にそこから復元する", ko: "정기적으로 체크포인트를 영구 스토리지에 저장하고, 재개 시 거기서 복원한다" },
    C: { en: "エポック数を減らして中断される前に終わるようにする", ko: "에포크 수를 줄여 중단되기 전에 끝나도록 한다" },
    D: { en: "ジョブのタイムアウトを短く設定して早期に終了させる", ko: "작업 타임아웃을 짧게 설정해 조기에 종료시킨다" }
  },
  explanation: {
    A: { en: "調査には役立ちますが、中断された学習の途中経過を復元する手段にはなりません。", ko: "조사에는 도움이 되지만, 중단된 학습의 중간 경과를 복원하는 수단은 되지 않습니다." },
    B: { en: "正解です。中断されうる環境では、途中経過を外部ストレージに保存して再開時に読み直す実装がなければ、進捗が失われて完了できません。", ko: "정답입니다. 중단될 수 있는 환경에서는, 중간 경과를 외부 스토리지에 저장해 재개 시 다시 읽는 구현이 없으면, 진척이 사라져 완료할 수 없습니다." },
    C: { en: "中断のタイミングは予測できず、学習を十分に行えないという別の問題も生じます。", ko: "중단 타이밍은 예측할 수 없고, 학습을 충분히 할 수 없다는 다른 문제도 생깁니다." },
    D: { en: "中断への耐性とは無関係で、必要な学習を完了できなくなります。", ko: "중단에 대한 내성과는 무관하며, 필요한 학습을 완료할 수 없게 됩니다." }
  },
  explanationAll: {
    en: "Spot VM はコストを大きく下げられる一方で、いつでも中断される可能性があります。そのため、一定のステップやエポックごとにモデルの重みと最適化器の状態をチェックポイントとして永続ストレージに保存し、ジョブが再開されたときに最後のチェックポイントから学習を継続する実装が必須です。この仕組みがなければ中断のたびに最初からやり直しになります。",
    ko: "Spot VM은 비용을 크게 낮출 수 있는 한편, 언제든 중단될 가능성이 있습니다. 그 때문에 일정 스텝이나 에포크마다 모델의 가중치와 옵티마이저 상태를 체크포인트로 영구 스토리지에 저장하고, 작업이 재개되었을 때 마지막 체크포인트에서 학습을 계속하는 구현이 필수입니다. 이 구조가 없으면 중단될 때마다 처음부터 다시 하게 됩니다."
  },
  refs: [],
  keywords: [
    ["Spot VM はいつでも中断される", "중단 전제 → <mark>이어서 할 수 있는 구조</mark> 필요", "—"],
    ["最後まで完了させるために必須", "중간 경과 보존·복원", "B"],
    ["ログ出力・管理者通知", "조사용, 복원 수단 아님", "A 제외"],
    ["エポック数を減らす / タイムアウトを短く", "중단 시점 예측 불가·학습 부족", "C·D 제외"],
    ["チェックポイントを永続ストレージへ保存", "Cloud Storage에 저장·재개 시 복원", "B가 정답"]
  ],
  keywordNote: "일본어 표기: Spot VM = 영어 그대로(옛 프리엠티블 VM), チェックポイント = checkpoint, 永続ストレージ = persistent storage(영구 스토리지), 中断 = 중단(preemption), 再開 = 재개, 復元 = 복원, 最適化器の状態 = optimizer state, 途中経過 = 중간 경과, 進捗 = 진척.",
  whyWrong: "",
  whyRight: "<p>Spot VM = <mark>크게 할인되지만 언제든 회수(중단)될 수 있는</mark> VM. 장시간 학습을 끝내려면 <b>중단돼도 이어서 할 수 있게</b> 만들어야 합니다 → <b>체크포인트</b>.</p>\n<div class=\"tbl\"><table><thead><tr><th>체크포인트 구현</th><th>내용</th></tr></thead><tbody>\n<tr><td>저장 대상</td><td>모델 가중치 + <b>옵티마이저 상태</b>(학습률 스케줄·모멘텀) + 현재 에포크·스텝(가중치만 저장하면 재개 후 학습이 흔들림)</td></tr>\n<tr><td>저장 위치</td><td><mark>영구 스토리지</mark>(Cloud Storage). VM 로컬 디스크는 중단 시 함께 사라짐</td></tr>\n<tr><td>주기</td><td>N 스텝·에포크마다(재작업 시간 vs 저장 오버헤드의 균형)</td></tr>\n<tr><td>재개</td><td>시작 시 최신 체크포인트가 있으면 불러와 그 스텝부터 계속</td></tr>\n</tbody></table></div>\n<p>Agent Platform 커스텀 트레이닝은 <code>AIP_CHECKPOINT_DIR</code> 환경 변수로 Cloud Storage 체크포인트 경로를 넘겨 주며, Spot VM 사용 시 중단되면 작업을 재시작합니다. 비유: 게임의 <b>세이브 포인트</b>. 세이브 없이 전원이 꺼지면 처음부터.</p>",
  others: {
    A: "로그·통지는 무슨 일이 있었는지 아는 데는 쓰이지만, 중단된 학습의 진척을 되살리지 못합니다.",
    C: "중단 시점은 예측할 수 없어 에포크를 줄여도 보장이 안 되고, 학습 부족(과소적합)이라는 다른 문제가 생깁니다.",
    D: "타임아웃을 짧게 하는 건 중단 내성과 무관하고, 필요한 학습을 끝내지 못하게 만들 뿐입니다."
  },
  rules: [
    ["Spot VM(중단 가능)으로 장시간 학습", "체크포인트(가중치 + 옵티마이저 상태)를 GCS에 정기 저장 + 재개 시 복원"],
    ["중단 없이 안정적으로 학습", "표준(온디맨드) VM, 예약"],
    ["로그·통지 / 에포크 감소 / 타임아웃 단축", "진척 보존 아님(오답)"]
  ],
  oneLine: "언제든 중단될 수 있는 Spot VM으로 장시간 학습할 때는 가중치와 옵티마이저 상태를 체크포인트로 Cloud Storage에 정기 저장하고 재개 시 복원해야 끝까지 완료된다.",
  tip: "비용 옵션 판단: <b>Spot VM</b> = 최대 큰 폭 할인·중단 가능 → 체크포인트 필수, 중단에 강한 작업(재시작 가능한 학습·배치)에 적합 / 마감이 엄격하거나 중단이 치명적이면 표준 VM. 체크포인트는 Spot이 아니어도 장시간 학습의 기본 습관(장애·OOM 후 재개, 조기 종료 시 최적 시점 복원 2세트 Q16)입니다."
},
{
  id: 219,
  title: "이미지 분류 라벨 데이터가 클래스당 300장, 처음부터 학습하면 과적합 → 대규모 사전 학습 모델을 전이 학습으로 자사 데이터에 적응",
  added: "2026-12-05",
  tags: ["전이 학습", "사전 학습 모델", "소량 데이터", "과적합", "이미지 분류", "데이터 증강"],
  mine: "A",
  correct: "A",
  section: "3.1",
  freq: "high",
  freqNote: "시험 가이드 3.1 모델 구축(모델 유형 선택) 영역의 ML 이론 문제입니다. <b>“라벨 데이터가 적음 = 전이 학습(+ 데이터 증강)”</b>은 PMLE에서 반복되는 기본 판단입니다.",
  question: {
    en: "画像分類の学習で、ラベル付きデータが 1 クラスあたり 300 枚しかありません。ゼロからモデルを学習させると過学習が激しく、精度が上がりません。限られたデータで精度を高めるアプローチとして最も適切なものはどれですか。",
    ko: "이미지 분류 학습에서, 라벨링된 데이터가 클래스당 300장밖에 없습니다. 처음부터 모델을 학습시키면 과적합이 심해 정확도가 오르지 않습니다. 한정된 데이터로 정확도를 높이는 접근 방식으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "大規模データで事前学習された画像モデルを転移学習で自社データに適応させる", ko: "대규모 데이터로 사전 학습된 이미지 모델을 전이 학습으로 자사 데이터에 적응시킨다" },
    B: { en: "モデルの層を深くしパラメータ数をさらに増やして、より複雑な画像特徴を学習させる", ko: "모델의 층을 깊게 하고 파라미터 수를 더 늘려, 더 복잡한 이미지 특징을 학습시킨다" },
    C: { en: "学習率を大きくして少ないエポックで学習を終える", ko: "학습률을 크게 해 적은 에포크로 학습을 끝낸다" },
    D: { en: "検証データを削減してトレーニング データに回す", ko: "검증 데이터를 줄여 학습 데이터로 돌린다" }
  },
  explanation: {
    A: { en: "正解です。汎用的な視覚特徴を学習済みのモデルを土台にすることで、少量のデータでも高い精度が得られやすくなります。", ko: "정답입니다. 범용적인 시각 특징을 학습한 모델을 토대로 함으로써, 소량의 데이터로도 높은 정확도를 얻기 쉬워집니다." },
    B: { en: "データ量に対してモデルが大きくなるほど過学習は悪化します。少量データでは逆効果です。", ko: "데이터 양에 비해 모델이 커질수록 과적합은 악화됩니다. 소량 데이터에서는 역효과입니다." },
    C: { en: "学習の進み方が変わるだけで、データ不足に起因する過学習の根本的な対処にはなりません。", ko: "학습 진행 방식이 바뀔 뿐, 데이터 부족에 기인한 과적합의 근본적인 대처가 되지 않습니다." },
    D: { en: "汎化性能を評価する手段が弱まるだけで、実質的なデータ不足は解消されません。", ko: "일반화 성능을 평가하는 수단이 약해질 뿐, 실질적인 데이터 부족은 해소되지 않습니다." }
  },
  explanationAll: {
    en: "ラベル付きデータが少ない状況では、大規模データで事前学習されたモデルの重みを初期値として使う転移学習が最も効果的です。低層の汎用的な特徴抽出をそのまま活かし、上位層だけを自社データで再学習することで、少量のデータでも高い精度に到達できます。あわせてデータ拡張を併用すると効果が高まります。モデルの拡大や検証データの削減は過学習を悪化させます。",
    ko: "라벨링된 데이터가 적은 상황에서는, 대규모 데이터로 사전 학습된 모델의 가중치를 초깃값으로 쓰는 전이 학습이 가장 효과적입니다. 하위 층의 범용적인 특징 추출을 그대로 살리고, 상위 층만 자사 데이터로 재학습함으로써, 소량의 데이터로도 높은 정확도에 도달할 수 있습니다. 아울러 데이터 증강을 병용하면 효과가 높아집니다. 모델 확대나 검증 데이터 삭감은 과적합을 악화시킵니다."
  },
  refs: [],
  keywords: [
    ["1 クラスあたり 300 枚しかありません", "라벨 데이터 <mark>부족</mark>", "—"],
    ["ゼロから学習させると過学習が激しい", "데이터에 비해 모델이 큼 → 사전 학습 활용", "B 제외"],
    ["事前学習された画像モデル・転移学習", "범용 시각 특징 재사용 + 상위 층만 재학습", "A"],
    ["学習率を大きく / 検証データを削減", "데이터 부족의 근본 해결 아님", "C·D 제외"]
  ],
  keywordNote: "일본어 표기: 転移学習 = transfer learning(전이 학습), 事前学習 = pre-training(사전 학습), ゼロから = from scratch(처음부터), 過学習 = 과적합, データ拡張 = data augmentation, 汎用的な視覚特徴 = 범용 시각 특징, 上位層 / 低層 = 상위 층 / 하위 층, 初期値 = 초깃값, ラベル付きデータ = labeled data.",
  whyWrong: "",
  whyRight: "<p>“<mark>클래스당 300장</mark> + 처음부터 학습하면 <mark>과적합</mark>” = 데이터가 모델에 비해 너무 적음 → 이미 대량 이미지로 “보는 법”을 배운 모델을 가져와 <b>전이 학습</b>.</p>\n<div class=\"tbl\"><table><thead><tr><th>층</th><th>배운 것</th><th>전이 학습에서</th></tr></thead><tbody>\n<tr><td>하위 층</td><td>가장자리·색·질감 같은 <b>범용 시각 특징</b></td><td>그대로 고정(재사용)</td></tr>\n<tr><td>상위 층(분류 헤드)</td><td>원래 데이터셋의 클래스 구분</td><td><b>자사 클래스용으로 교체·재학습</b></td></tr>\n<tr><td>(선택) 일부 상위 층</td><td>—</td><td>낮은 학습률로 미세 조정(fine-tuning)</td></tr>\n</tbody></table></div>\n<p>비유: 사진 판독을 배운 베테랑에게 “우리 회사 불량 유형 5가지”만 가르치기 vs 신입에게 300장으로 처음부터 가르치기. 데이터 증강(회전·반전·밝기)을 함께 쓰면 효과가 더 큽니다. GCP 선택지로는 AutoML 이미지(내부적으로 전이 학습), Model Garden의 사전 학습 비전 모델, Keras 사전 학습 모델(EfficientNet 등) + 커스텀 트레이닝.</p>",
  others: {
    B: "데이터가 적은데 모델을 더 키우면 외우는 능력만 커져 과적합이 악화됩니다(2세트 Q16의 A와 같은 함정).",
    C: "학습률·에포크는 학습 진행 방식만 바꿀 뿐 데이터 부족이라는 원인을 해결하지 못합니다.",
    D: "검증 데이터를 학습으로 돌려도 늘어나는 양은 미미하고, 과적합을 감지할 수단만 약해집니다."
  },
  rules: [
    ["라벨 데이터가 적은 이미지·텍스트 분류", "전이 학습(사전 학습 모델 + 상위 층 재학습) + 데이터 증강"],
    ["코드 없이 소량 이미지로 분류(Q6)", "AutoML 이미지(내부적으로 전이 학습)"],
    ["학습 손실↓·검증 손실↑(Q16)", "정규화·드롭아웃·조기 종료"],
    ["모델 확대 / 학습률 증가 / 검증 데이터 축소", "데이터 부족 해결 아님(오답)"]
  ],
  oneLine: "라벨 데이터가 적어 처음부터 학습하면 과적합될 때는 대규모로 사전 학습된 모델을 가져와 상위 층만 자사 데이터로 재학습하는 전이 학습을 쓴다.",
  tip: "“データが少ない / ラベル付けのコストが高い” → 전이 학습이 1순위. 생성 AI에서는 같은 아이디어가 기반 모델의 프롬프트·튜닝(1세트 Q21)입니다. 과적합 대책(2세트 Q16)과 함께 묶으면: 데이터가 적어 과적합 → 전이 학습·데이터 증강, 데이터는 충분한데 과적합 → 정규화·드롭아웃·조기 종료. ML 기초 8장 참고."
},
{
  id: 220,
  title: "하이퍼파라미터 튜닝에서 총 시도 수는 그대로 병렬 시도 수만 최대로 → 찾는 구성의 질 저하, 이유: 각 시도가 참고할 과거 결과가 줄어 베이즈 최적화의 탐색 효율이 떨어짐",
  added: "2026-12-05",
  tags: ["하이퍼파라미터 튜닝", "병렬 시도", "베이즈 최적화", "탐색 효율", "트레이드오프"],
  mine: "A",
  correct: "B",
  section: "3.2",
  freq: "high",
  freqNote: "시험 가이드 3.2 “ハイパーパラメータ チューニング”에 이름이 직접 나오고, CLAUDE.md 기준 high(하이퍼파라미터 튜닝)입니다. <b>“병렬↑ = 시간↓·탐색 질↓”</b>는 1세트 Q20(베이즈 최적화)의 원리를 묻는 단골 문제입니다.",
  question: {
    en: "ML エンジニアが、Agent Platform のハイパーパラメータ チューニング ジョブで並列試行数を最大まで上げました。しかし試行回数を同じにしたまま並列度だけを上げたところ、最終的に見つかる構成の質が下がりました。この理由として最も適切な説明はどれですか。",
    ko: "ML 엔지니어가 Agent Platform 하이퍼파라미터 튜닝 작업에서 병렬 시도 수를 최대까지 올렸습니다. 그런데 시도 횟수는 그대로 둔 채 병렬도만 올렸더니, 최종적으로 찾아지는 구성의 질이 떨어졌습니다. 이 이유로 가장 적절한 설명은 무엇입니까?"
  },
  options: {
    A: { en: "並列度を上げると各試行のトレーニング精度そのものが低下し、良い構成を見つけられなくなるため", ko: "병렬도를 올리면 각 시도의 학습 정확도 자체가 저하되어, 좋은 구성을 찾을 수 없게 되기 때문" },
    B: { en: "並列度を上げると各試行が参照できる過去の結果が減り、探索の効率が下がるため", ko: "병렬도를 올리면 각 시도가 참조할 수 있는 과거 결과가 줄어, 탐색 효율이 떨어지기 때문" },
    C: { en: "並列度を上げると自動的に探索空間が狭められるため", ko: "병렬도를 올리면 자동으로 탐색 공간이 좁혀지기 때문" },
    D: { en: "並列度を上げると各試行のエポック数が自動的に削減されるため", ko: "병렬도를 올리면 각 시도의 에포크 수가 자동으로 줄어들기 때문" }
  },
  explanation: {
    A: { en: "並列に実行しても個々のトレーニングの計算内容は変わらず、精度が下がる理由になりません。", ko: "병렬로 실행해도 개별 학습의 계산 내용은 바뀌지 않아, 정확도가 떨어지는 이유가 되지 않습니다." },
    B: { en: "正解です。過去の結果から次の候補を選ぶ探索では、同時に走る試行が増えるほど、開始時点で利用できる完了済みの情報が少なくなります。", ko: "정답입니다. 과거 결과로 다음 후보를 고르는 탐색에서는, 동시에 도는 시도가 늘수록, 시작 시점에 이용할 수 있는 완료된 정보가 적어집니다." },
    C: { en: "並列度の設定によって探索空間が変更されることはありません。", ko: "병렬도 설정에 의해 탐색 공간이 변경되는 일은 없습니다." },
    D: { en: "並列度とエポック数は独立した設定であり、自動的に削減される仕組みはありません。", ko: "병렬도와 에포크 수는 독립된 설정이며, 자동으로 줄어드는 구조는 없습니다." }
  },
  explanationAll: {
    en: "過去の試行結果を使って次の候補を選ぶ探索アルゴリズムでは、並列度と探索効率にトレードオフがあります。並列度を上げると総実行時間は短くなりますが、同時に開始される試行は互いの結果を参照できないため、実質的にランダム探索に近づき、同じ試行回数で到達できる構成の質が下がります。Agent Platform のハイパーパラメータ チューニング ジョブは、探索アルゴリズムを明示しない場合にベイズ最適化を用いた既定のアルゴリズムで動作するため、このトレードオフがそのまま当てはまります。時間を優先するなら並列度を上げ、質を優先するなら並列度を抑えるという判断になります。",
    ko: "과거 시도 결과를 써서 다음 후보를 고르는 탐색 알고리즘에서는, 병렬도와 탐색 효율에 트레이드오프가 있습니다. 병렬도를 올리면 총 실행 시간은 짧아지지만, 동시에 시작되는 시도는 서로의 결과를 참조할 수 없으므로, 실질적으로 랜덤 탐색에 가까워져, 같은 시도 횟수로 도달할 수 있는 구성의 질이 떨어집니다. Agent Platform 하이퍼파라미터 튜닝 작업은 탐색 알고리즘을 명시하지 않는 경우 베이즈 최적화를 쓴 기본 알고리즘으로 동작하므로, 이 트레이드오프가 그대로 해당됩니다. 시간을 우선하면 병렬도를 올리고, 질을 우선하면 병렬도를 억제하는 판단이 됩니다."
  },
  refs: [],
  keywords: [
    ["試行回数を同じにしたまま並列度だけを上げた", "총 시도는 같고 <mark>동시 실행</mark>만 늘림", "—"],
    ["最終的に見つかる構成の質が下がった", "떨어진 건 <mark>탐색</mark>의 질(개별 학습 아님)", "A 제외"],
    ["参照できる過去の結果が減り、探索の効率が下がる", "베이즈 최적화는 끝난 결과로 다음 후보 선택", "B가 정답"],
    ["探索空間が狭められる / エポック数が削減", "병렬도와 무관한 설정", "C·D 제외"]
  ],
  keywordNote: "일본어 표기: 並列試行数 = parallel trial count(병렬 시도 수), 並列度 = 병렬도, 試行 = trial(시도), 探索空間 = search space, 探索効率 = 탐색 효율, ベイズ最適化 = Bayesian optimization, ランダム探索 = random search, 構成 = configuration(구성), 完了済み = 완료된, トレードオフ = trade-off.",
  whyWrong: "<p>A는 “병렬로 돌리면 각 학습이 대충 돌아간다”는 직관으로 읽혔을 수 있습니다. 하지만 병렬은 <b>각 시도를 다른 머신에서 동시에</b> 돌릴 뿐, 시도 하나하나의 학습 내용(데이터·에포크·계산)은 똑같습니다.</p>\n<p>떨어진 건 <b>개별 학습의 질</b>이 아니라 <mark>다음 후보를 고르는 탐색의 질</mark>입니다. 1세트 Q20에서 본 베이즈 최적화는 “지금까지 끝난 시도의 결과를 보고 다음에 시험할 값을 고르는” 방식이라, 동시에 시작하는 시도가 많을수록 참고할 결과가 없는 상태로 출발합니다. 이 문제는 Q20의 “병렬 시도↑ → 시간↓ 효율↓” 한 줄을 원리까지 묻는 문제였습니다.</p>",
  whyRight: "<p>Agent Platform 하이퍼파라미터 튜닝의 기본 알고리즘은 <mark>베이즈 최적화</mark>: <b>끝난 시도의 결과로 “다음엔 어디를 시험할지”</b>를 고릅니다(1세트 Q20).</p>\n<pre><code>총 시도 20회\n\n병렬 1 : 시도1 → 결과 보고 시도2 → 결과 2개 보고 시도3 → …  (매번 지금까지의 결과를 활용)\n병렬 20: 시도1~20을 <b>동시에</b> 시작 → 아무 결과도 없이 고름 = 사실상 랜덤 탐색</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>병렬 시도 수</th><th>총 시간</th><th>같은 시도 횟수에서 찾는 구성의 질</th></tr></thead><tbody>\n<tr><td>작게</td><td>길다</td><td>높다(결과를 많이 참고)</td></tr>\n<tr><td>크게</td><td>짧다</td><td>낮다(랜덤에 가까움)</td></tr>\n</tbody></table></div>\n<p>비유: 보물찾기에서 한 명씩 차례로 파면 앞사람의 “여긴 없었다”를 보고 다음 위치를 정하지만, 20명이 동시에 파면 각자 감으로 고릅니다. 시간 우선이면 병렬↑, 질 우선이면 병렬↓(예: 총 시도 수의 일부만 병렬로).</p>",
  others: {
    C: "병렬도 설정은 탐색 공간(파라미터 범위)을 바꾸지 않습니다.",
    D: "병렬도와 에포크 수는 서로 독립된 설정이라 자동으로 줄어들지 않습니다."
  },
  rules: [
    ["같은 시도 수에서 병렬도만 올림", "총 시간↓ 대신 베이즈 최적화의 탐색 질↓(랜덤에 가까워짐)"],
    ["질 우선", "병렬 시도 수를 작게"],
    ["시간 우선", "병렬 시도 수를 크게(또는 랜덤·그리드 탐색은 병렬 영향 없음)"],
    ["1회 학습이 비싸고 시도를 줄여야 함(Q20)", "베이즈 최적화"]
  ],
  oneLine: "베이즈 최적화는 끝난 시도 결과로 다음 후보를 고르므로, 같은 시도 수에서 병렬도만 올리면 참고할 결과가 줄어 랜덤 탐색에 가까워지고 찾는 구성의 질이 떨어진다.",
  tip: "병렬도 트레이드오프는 <b>베이즈 최적화(순차적으로 배우는 탐색)에만</b> 해당합니다. 그리드·랜덤 탐색은 서로의 결과를 쓰지 않으므로 병렬도를 올려도 질이 안 떨어집니다. 시험에서는 “시간을 줄이고 싶다 → 병렬↑”, “같은 예산에서 최적에 가깝게 → 병렬↓” 두 방향 모두 나옵니다. 1세트 Q20과 함께 보세요."
},
{
  id: 221,
  title: "사내 문서 RAG에서 검색 재현율이 낮아 관련 문서를 못 가져옴, 검색 단계 개선 → 도메인에 맞는 임베딩 모델 재선정 + 문서 분할(청크) 방법 재검토",
  added: "2026-12-05",
  tags: ["RAG", "검색 품질", "임베딩 모델", "청크 설계", "Vector Search", "Agent Search"],
  mine: "D",
  correct: "C",
  section: "3.2",
  freq: "high",
  freqNote: "CLAUDE.md 기준 high(생성 AI: RAG)이며, 시험 가이드 3.2 기반 모델 활용과 6.2 생성 AI 평가에 걸칩니다. <b>“검색 단계 문제 = 임베딩·청크, 생성 단계 문제 = 프롬프트·모델”</b>로 단계를 가르는 것이 핵심입니다.",
  question: {
    en: "Cloud Storage に保管した社内文書を対象に、Agent Platform 上で RAG システムを構築します。検索の再現率が低く、関連文書が取得できていないことが判明しました。検索段階を改善する取り組みとして最も適切なものはどれですか。",
    ko: "Cloud Storage에 보관한 사내 문서를 대상으로, Agent Platform에서 RAG 시스템을 구축합니다. 검색 재현율이 낮아, 관련 문서를 가져오지 못하고 있다는 것이 판명되었습니다. 검색 단계를 개선하는 대처로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "生成に使う大規模言語モデルをより大きなモデルに変更する", ko: "생성에 쓰는 대규모 언어 모델을 더 큰 모델로 변경한다" },
    B: { en: "生成時の temperature を下げ、出力トークン数の上限も引き上げる", ko: "생성 시 temperature를 낮추고, 출력 토큰 수 상한도 올린다" },
    C: { en: "対象ドメインに適した埋め込みモデルを選び直し、文書の分割方法を見直す", ko: "대상 도메인에 적합한 임베딩 모델을 다시 고르고, 문서 분할 방법을 재검토한다" },
    D: { en: "システム プロンプトに回答の書式を詳しく指定する", ko: "시스템 프롬프트에 답변 서식을 자세히 지정한다" }
  },
  explanation: {
    A: { en: "生成段階の改善であり、そもそも関連文書が取得できていないという検索段階の課題には効きません。", ko: "생성 단계의 개선이며, 애초에 관련 문서를 가져오지 못하고 있다는 검색 단계의 과제에는 효과가 없습니다." },
    B: { en: "出力のばらつきを抑えるパラメータで、検索の再現率とは無関係です。", ko: "출력의 편차를 억제하는 파라미터로, 검색 재현율과는 무관합니다." },
    C: { en: "正解です。検索の品質は埋め込みの表現力と、文書をどの粒度で分割してインデックス化するかに強く依存します。", ko: "정답입니다. 검색 품질은 임베딩의 표현력과, 문서를 어떤 단위로 분할해 색인화하는지에 크게 의존합니다." },
    D: { en: "回答の形式を整える施策であり、検索で関連文書を取りこぼす問題は解決しません。", ko: "답변 형식을 정돈하는 시책이며, 검색에서 관련 문서를 놓치는 문제는 해결하지 않습니다." }
  },
  explanationAll: {
    en: "RAG の品質は検索段階と生成段階の積で決まります。関連文書が取得できていない場合の問題は検索段階にあり、対象ドメインの語彙や言語に適した埋め込みモデルの選定、文書をどの大きさと重なりで分割するか（チャンク設計）、検索方式の見直しといった対策が有効です。Google Cloud では、Model Garden で提供される埋め込みモデルでベクトルを生成し、Vector Search でインデックスを作って近傍検索を行う構成のほか、取り込みから検索までをマネージドに扱う Agent Search を利用する選択肢もあります。生成モデルの変更やプロンプトの調整は、取得できた文書を前提とした改善であり、検索の取りこぼしには効きません。",
    ko: "RAG의 품질은 검색 단계와 생성 단계의 곱으로 정해집니다. 관련 문서를 가져오지 못하는 경우의 문제는 검색 단계에 있으며, 대상 도메인의 어휘나 언어에 적합한 임베딩 모델 선정, 문서를 어떤 크기와 겹침으로 분할할지(청크 설계), 검색 방식의 재검토 같은 대책이 유효합니다. Google Cloud에서는 Model Garden에서 제공되는 임베딩 모델로 벡터를 생성하고, Vector Search로 색인을 만들어 근방 검색을 하는 구성 외에, 수집부터 검색까지를 관리형으로 다루는 Agent Search를 이용하는 선택지도 있습니다. 생성 모델 변경이나 프롬프트 조정은 가져온 문서를 전제로 한 개선이며, 검색의 누락에는 효과가 없습니다."
  },
  refs: [],
  keywords: [
    ["検索の再現率が低く、関連文書が取得できていない", "실패 지점 = <mark>검색 단계</mark>", "—"],
    ["検索段階を改善する", "생성 단계 대책은 모두 제외", "A·B·D 제외"],
    ["より大きなモデル / temperature / システム プロンプト", "가져온 문서를 받은 뒤의 생성 단계", "A·B·D 제외"],
    ["埋め込みモデルを選び直し、文書の分割方法を見直す", "검색 품질 = 임베딩 표현력 × 청크 단위", "C가 정답"]
  ],
  keywordNote: "일본어 표기: 検索段階 / 生成段階 = 검색 단계 / 생성 단계, 再現率 = recall, 埋め込みモデル = embedding model(공식 エンベディング), 文書の分割 = chunking, チャンク設計 = 청크 설계, 重なり = overlap(겹침), 取りこぼす = 놓치다, インデックス化 = 색인화, Agent Search = 일본어 가이드 표기 エージェント検索(옛 Vertex AI Search).",
  whyWrong: "<p>D(시스템 프롬프트에 답변 서식 지정)는 “RAG 답이 나쁘다 → 프롬프트를 고친다”는 흔한 처방이라 골랐을 수 있습니다. 하지만 문제는 <mark>検索の再現率が低く、関連文書が取得できていない</mark>, 즉 <b>LLM에 들어가기 전 단계</b>에서 이미 실패하고 있습니다.</p>\n<p>프롬프트·서식·temperature·모델 크기는 모두 <b>가져온 문서를 받은 뒤</b>의 생성 단계를 다룹니다. 재료(관련 문서)가 없으면 생성 쪽을 아무리 다듬어도 답은 좋아지지 않습니다. 문제에 “<b>検索段階を改善</b>”이라고 단계가 명시되어 있었으므로, 선택지를 <b>검색 단계 / 생성 단계</b>로 먼저 나눴다면 C 하나만 검색 단계였습니다. 두 번째 조건(어느 단계인가)을 놓친 패턴입니다.</p>",
  whyRight: "<p>RAG = <b>검색(Retrieval)</b> → <b>생성(Generation)</b>. 품질은 두 단계의 곱이라, 검색에서 관련 문서를 못 가져오면(재현율↓) 생성은 손쓸 수 없습니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>단계</th><th>증상</th><th>개선 수단</th></tr></thead><tbody>\n<tr><td><b>검색</b></td><td>관련 문서를 못 가져옴(재현율↓), 엉뚱한 문서(정밀도↓)</td><td><mark>도메인에 맞는 임베딩 모델</mark>(다국어·전문 용어), <mark>청크 설계</mark>(크기·겹침), 하이브리드 검색(키워드 + 벡터), 재순위(reranking), 메타데이터 필터</td></tr>\n<tr><td><b>생성</b></td><td>문서는 맞는데 답이 틀림·환각·형식 불량</td><td>프롬프트·시스템 지시, 모델 변경, temperature, 근거 충실성 평가(Q14)</td></tr>\n</tbody></table></div>\n<p><b>청크 설계</b>: 너무 크면 한 청크에 여러 주제가 섞여 임베딩이 흐려지고, 너무 작으면 문맥이 끊겨 검색에 안 걸립니다. 문단 단위 + 약간의 겹침(overlap)이 출발점.</p>\n<p>Google Cloud 구성: ① Model Garden 임베딩 모델 → Vector Search 색인 → 근방 검색(직접 구성) / ② 수집~검색을 관리형으로 처리하는 <b>Agent Search</b>(옛 Vertex AI Search) / ③ RAG Engine.</p>",
  others: {
    A: "더 큰 생성 모델은 생성 단계 개선입니다. 관련 문서를 못 가져오는 검색 문제에는 효과가 없습니다.",
    B: "temperature·출력 토큰 상한은 생성 출력의 편차·길이를 조절할 뿐 검색 재현율과 무관합니다."
  },
  rules: [
    ["RAG가 관련 문서를 못 가져옴(검색 재현율↓)", "임베딩 모델 재선정·청크 재설계·하이브리드 검색"],
    ["가져온 문서는 맞는데 답이 틀림·형식 불량", "프롬프트·모델·생성 파라미터"],
    ["관리형으로 수집~검색", "Agent Search(옛 Vertex AI Search)"],
    ["직접 구성", "Model Garden 임베딩 + Vector Search"]
  ],
  oneLine: "RAG에서 관련 문서를 못 가져오면 검색 단계의 문제이므로, 생성 모델·프롬프트가 아니라 도메인에 맞는 임베딩 모델과 청크(분할) 설계를 고친다.",
  tip: "RAG 문제는 먼저 <b>“어느 단계가 실패했나”</b>를 정합니다: 관련 문서를 못 찾음 = 검색(임베딩·청크·하이브리드·재순위), 찾았는데 답이 나쁨 = 생성(프롬프트·모델·근거 충실성). 평가도 나눠서: 검색 = 재현율·정밀도, 생성 = 근거 충실성(groundedness, 1세트 Q14·Q50). 1세트 Q21(RAG vs SFT)과 함께 보세요."
},
{
  id: 222,
  title: "문의 메일 5종 분류, 라벨 데이터 5만 건, 하루 수십만 건 저지연·저비용 → 충분한 라벨로 경량 텍스트 분류 모델 학습(LLM 아님)",
  added: "2026-12-05",
  tags: ["모델 선택", "텍스트 분류", "LLM vs 전용 모델", "비용 최적화", "저지연"],
  mine: "D",
  correct: "D",
  guess: true,
  section: "3.1",
  freq: "high",
  freqNote: "시험 가이드 3.1 “費用、複雑さ、レイテンシ、スケーラビリティを考慮し…モデルタイプの選択（ARIMA、DNN、LLM など）”에 그대로 해당합니다. <b>“라벨 충분 + 고정 클래스 + 대량·저비용 = 경량 전용 모델”</b>, LLM이 만능이 아니라는 판단이 핵심입니다.",
  question: {
    en: "スタートアップが、問い合わせメールを 5 種類のカテゴリに自動分類する機能を構築します。過去のラベル付きデータが 5 万件あり、1 日あたり数十万件を低レイテンシかつ低コストで処理する必要があります。最も適したモデル選択はどれですか。",
    ko: "스타트업이 문의 메일을 5종류의 카테고리로 자동 분류하는 기능을 구축합니다. 과거의 라벨링된 데이터가 5만 건 있고, 하루 수십만 건을 저지연이면서 저비용으로 처리해야 합니다. 가장 적합한 모델 선택은 무엇입니까?"
  },
  options: {
    A: { en: "大規模言語モデルに毎回プロンプトで分類させる", ko: "대규모 언어 모델에 매번 프롬프트로 분류시킨다" },
    B: { en: "大規模言語モデルを 5 万件のラベル付きデータでファインチューニングして分類させる", ko: "대규모 언어 모델을 5만 건의 라벨링된 데이터로 미세 조정해 분류시킨다" },
    C: { en: "ルールベースのキーワード判定だけで分類する", ko: "규칙 기반 키워드 판정만으로 분류한다" },
    D: { en: "十分なラベル付きデータで軽量なテキスト分類モデルをトレーニングして使う", ko: "충분한 라벨링된 데이터로 경량 텍스트 분류 모델을 학습해 사용한다" }
  },
  explanation: {
    A: { en: "少量データや柔軟な要件には有効ですが、大量処理では 1 件あたりのコストとレイテンシが軽量な分類器より不利になります。", ko: "소량 데이터나 유연한 요건에는 유효하지만, 대량 처리에서는 1건당 비용과 지연 시간이 경량 분류기보다 불리합니다." },
    B: { en: "精度は出やすくなりますが、推論のコストとレイテンシは依然として軽量な分類器より重くなります。", ko: "정확도는 내기 쉬워지지만, 추론 비용과 지연 시간은 여전히 경량 분류기보다 무겁습니다." },
    C: { en: "表現のゆれや例外への対応が難しく、5 万件のラベル付きデータという資産も活かせません。", ko: "표현의 흔들림이나 예외 대응이 어렵고, 5만 건의 라벨링된 데이터라는 자산도 살리지 못합니다." },
    D: { en: "正解です。ラベル付きデータが十分にあり、分類先が固定された定型タスクでは、専用の軽量モデルがコストとレイテンシの両面で優位です。", ko: "정답입니다. 라벨링된 데이터가 충분하고, 분류 대상이 고정된 정형 작업에서는, 전용 경량 모델이 비용과 지연 시간 양면에서 우위입니다." }
  },
  explanationAll: {
    en: "分類先が固定されていて、十分なラベル付きデータがあり、大量のリクエストを低コスト・低レイテンシで処理したいという条件では、専用にトレーニングした軽量な分類モデルが最も合理的です。大規模言語モデルは、ラベルが少ない場合や、柔軟な判断や自由記述の出力が必要な場合に価値を発揮します。要件に対して過大なモデルを選ぶと、推論コストとレイテンシの両方で不利になります。",
    ko: "분류 대상이 고정되어 있고, 충분한 라벨링된 데이터가 있으며, 대량의 요청을 저비용·저지연으로 처리하고 싶다는 조건에서는, 전용으로 학습한 경량 분류 모델이 가장 합리적입니다. 대규모 언어 모델은 라벨이 적은 경우나, 유연한 판단이나 자유 서술 출력이 필요한 경우에 가치를 발휘합니다. 요건에 비해 과도한 모델을 고르면, 추론 비용과 지연 시간 양쪽에서 불리합니다."
  },
  refs: [],
  keywords: [
    ["5 種類のカテゴリに分類", "출력이 <mark>고정 클래스</mark>(자유 서술 불필요)", "—"],
    ["ラベル付きデータが 5 万件", "지도 학습에 <mark>충분</mark>", "C 제외(자산 미활용)"],
    ["1 日数十万件・低レイテンシ・低コスト", "1건당 비용·지연이 큰 LLM은 불리", "A·B 제외"],
    ["軽量なテキスト分類モデルをトレーニング", "전용 모델 = 비용·지연 우위", "D가 정답"]
  ],
  keywordNote: "일본어 표기: 軽量な分類器 / 分類モデル = 경량 분류기·분류 모델, 大規模言語モデル = LLM, ラベル付きデータ = 라벨링된 데이터, ルールベース = rule-based, 表現のゆれ = 표현의 흔들림(같은 뜻 다른 표현), 定型タスク = 정형 작업, 過大なモデル = 과도한 모델, 自由記述 = 자유 서술.",
  whyWrong: "",
  whyRight: "<p>조건 세 개: <mark>분류 대상 5종 고정</mark> + <mark>라벨 데이터 5만 건(충분)</mark> + <mark>하루 수십만 건·저지연·저비용</mark> → LLM이 아니라 <b>전용 경량 분류 모델</b>.</p>\n<div class=\"tbl\"><table><thead><tr><th>상황</th><th>선택</th></tr></thead><tbody>\n<tr><td>고정 클래스 + <b>라벨 충분</b> + 대량·저지연·저비용</td><td><mark>경량 분류 모델 학습</mark>(AutoML 텍스트 분류, BigQuery ML, 작은 BERT 계열·로지스틱 회귀 + 임베딩)</td></tr>\n<tr><td>고정 클래스 + <b>라벨 없음·적음</b></td><td>LLM 프롬프트 분류(1세트 Q7 AI.GENERATE_TEXT)</td></tr>\n<tr><td>유연한 판단·자유 서술 출력(요약·답변 생성)</td><td>LLM</td></tr>\n<tr><td>LLM 품질이 필요하지만 형식 안정이 문제</td><td>LLM 미세 조정(1세트 Q21)</td></tr>\n</tbody></table></div>\n<p>LLM은 1건마다 수십억 파라미터를 계산해 비용·지연이 크고, 미세 조정해도 추론 비용은 그대로 큽니다. 고정 5클래스면 작은 모델로 충분히 높은 정확도가 나오고 1건당 비용은 수십~수백 분의 1입니다(<b>과한 모델을 고르지 않는다</b>).</p>",
  others: {
    A: "LLM 프롬프트 분류는 라벨이 없거나 요건이 유연할 때(1세트 Q7) 유효하지만, 하루 수십만 건이면 1건당 비용·지연이 경량 분류기보다 크게 불리합니다.",
    B: "미세 조정하면 정확도는 오르지만 추론은 여전히 큰 LLM이라 비용·지연이 무겁습니다.",
    C: "키워드 규칙은 표현의 흔들림·예외에 약하고, 5만 건의 라벨 데이터를 활용하지 못합니다."
  },
  rules: [
    ["고정 클래스 + 라벨 충분 + 대량·저지연·저비용", "경량 전용 분류 모델 학습"],
    ["고정 클래스 + 라벨 없음(Q7)", "LLM 프롬프트 분류(AI.GENERATE_TEXT)"],
    ["자유 서술 생성·유연한 판단", "LLM"],
    ["라벨 데이터가 적은 이미지·텍스트(2세트 Q19)", "전이 학습"],
    ["요건보다 큰 모델", "비용·지연 모두 불리(오답)"]
  ],
  oneLine: "분류 대상이 고정되고 라벨 데이터가 충분하며 대량을 저지연·저비용으로 처리해야 하면 LLM이 아니라 전용 경량 분류 모델을 학습해 쓴다.",
  tip: "LLM vs 전용 모델 판단 3질문: ① 출력이 고정 클래스인가, 자유 서술인가 ② 라벨이 충분한가 ③ 처리량·비용·지연 요건이 엄격한가. 고정 + 충분 + 엄격이면 전용 모델, 하나라도 반대면 LLM 쪽을 검토. 1세트 Q7(라벨 없음 → LLM 프롬프트)과 정반대 조건의 짝 문제입니다."
},
{
  id: 223,
  title: "GCS의 대용량 TFRecord로 학습 시 GPU 사용률 20%(입력 대기) → 다수 샤드로 분할해 병렬 읽기 + 프리페치로 GPU 계산과 겹치기 (2개 선택)",
  added: "2026-12-05",
  tags: ["입력 파이프라인", "tf.data", "프리페치", "샤드", "GPU 사용률", "TFRecord"],
  mine: "DE",
  correct: "DE",
  guess: true,
  section: "3.2",
  freq: "high",
  freqNote: "시험 가이드 3.2 “ML モデルのトレーニング失敗のトラブルシューティング”·학습 데이터 수집과 3.3 하드웨어 활용에 걸칩니다. <b>“가속기 사용률 낮음 = 입력 병목 → 샤드 병렬 읽기·prefetch”</b>는 1세트 Q17과 짝을 이루는 단골 문제입니다.",
  question: {
    en: "ML エンジニアが、数千万件のレコードを含む TFRecord ファイルを Cloud Storage に保存しています。トレーニング時に GPU の使用率が 20% 程度にとどまり、データの読み込み待ちが疑われます。入力パイプラインの改善策として適切なものを 2 つ選んでください。",
    ko: "ML 엔지니어가 수천만 건의 레코드를 포함한 TFRecord 파일을 Cloud Storage에 저장하고 있습니다. 학습 시 GPU 사용률이 20% 정도에 머물러, 데이터 읽기 대기가 의심됩니다. 입력 파이프라인 개선책으로 적절한 것을 2개 고르세요."
  },
  options: {
    A: { en: "バッチ サイズを 1 に下げて 1 件ずつ処理する", ko: "배치 크기를 1로 낮춰 1건씩 처리한다" },
    B: { en: "GPU をより高性能なものに交換する", ko: "GPU를 더 고성능인 것으로 교체한다" },
    C: { en: "エポック数を増やしてトレーニングを長く回す", ko: "에포크 수를 늘려 학습을 길게 돌린다" },
    D: { en: "データを多数のシャードに分割し、複数ファイルから並列に読み込む", ko: "데이터를 다수의 샤드로 분할해, 여러 파일에서 병렬로 읽는다" },
    E: { en: "前処理と読み込みをプリフェッチし、GPU の計算と重ねて実行する", ko: "전처리와 읽기를 프리페치해, GPU 계산과 겹쳐서 실행한다" }
  },
  explanation: {
    A: { en: "処理単位が小さくなるほどオーバーヘッドの比率が上がり、スループットは悪化します。", ko: "처리 단위가 작아질수록 오버헤드 비율이 올라가, 처리량은 악화됩니다." },
    B: { en: "ボトルネックは入力側にあるため、計算資源を強化しても使用率は改善せずコストだけが増えます。", ko: "병목은 입력 쪽에 있으므로, 계산 자원을 강화해도 사용률은 개선되지 않고 비용만 늘어납니다." },
    C: { en: "全体の実行時間が延びるだけで、1 ステップあたりのデータ供給の遅さは解消されません。", ko: "전체 실행 시간이 늘어날 뿐, 스텝당 데이터 공급의 느림은 해소되지 않습니다." },
    D: { en: "正解です。単一の巨大ファイルでは読み込みが直列化しやすく、シャード化して並列に読むことでスループットが向上します。", ko: "정답입니다. 단일 거대 파일에서는 읽기가 직렬화되기 쉽고, 샤드화해 병렬로 읽음으로써 처리량이 향상됩니다." },
    E: { en: "正解です。次のバッチの準備を計算と並行して進めることで、アクセラレータの待ち時間を減らせます。", ko: "정답입니다. 다음 배치의 준비를 계산과 병행해 진행함으로써, 가속기의 대기 시간을 줄일 수 있습니다." }
  },
  explanationAll: {
    en: "アクセラレータの使用率が低く入力待ちが疑われる場合は、データ供給の並列度とパイプライン化を見直します。ファイルを多数のシャードに分割して並列に読み込み、デコードや前処理を並列化し、次のバッチをプリフェッチして計算と重ねることで、GPU の待ち時間を大幅に減らせます。GPU の増強はボトルネックが計算側にある場合の対処で、入力側が詰まっている状況では効果がありません。",
    ko: "가속기 사용률이 낮고 입력 대기가 의심되는 경우에는, 데이터 공급의 병렬도와 파이프라인화를 재검토합니다. 파일을 다수의 샤드로 분할해 병렬로 읽고, 디코딩이나 전처리를 병렬화하고, 다음 배치를 프리페치해 계산과 겹침으로써, GPU의 대기 시간을 크게 줄일 수 있습니다. GPU 증강은 병목이 계산 쪽에 있는 경우의 대처이며, 입력 쪽이 막혀 있는 상황에서는 효과가 없습니다."
  },
  refs: [],
  keywords: [
    ["GPU の使用率が 20% 程度・読み込み待ち", "병목 = <mark>입력 쪽</mark>(GPU는 놀고 있음)", "B 제외"],
    ["多数のシャードに分割し並列に読み込む", "읽기 <mark>병렬화</mark>", "D"],
    ["プリフェッチし GPU の計算と重ねる", "다음 배치를 <mark>미리</mark> 준비", "E"],
    ["バッチ サイズを 1 / エポック数を増やす", "오버헤드↑·시간만 늘어남", "A·C 제외"]
  ],
  keywordNote: "일본어 표기: シャード = shard(샤드, 분할 파일), プリフェッチ = prefetch, 入力パイプライン = input pipeline, 使用率 = utilization, 読み込み待ち = 읽기 대기, 直列化 = 직렬화, 並列に読み込む = 병렬 읽기, オーバーヘッド = overhead, アクセラレータ = accelerator.",
  whyWrong: "",
  whyRight: "<p>GPU 사용률 20% = GPU가 <mark>80%의 시간 동안 데이터를 기다리며 놀고 있음</mark>(입력 병목). 대책은 데이터를 <b>더 많이 동시에</b>(D 샤드 병렬 읽기), <b>미리</b>(E 프리페치) 공급하는 것.</p>\n<pre><code>files = tf.data.Dataset.list_files('gs://bucket/train-*.tfrecord')   # D: 수백 개 샤드\nds = files.interleave(tf.data.TFRecordDataset,\n                      num_parallel_calls=tf.data.AUTOTUNE)          # D: 여러 파일 병렬 읽기\nds = ds.map(parse_and_preprocess, num_parallel_calls=tf.data.AUTOTUNE)  # 전처리 병렬화\nds = ds.batch(256).prefetch(tf.data.AUTOTUNE)                     # E: GPU가 계산하는 동안 다음 배치 준비</code></pre>\n<p>비유: 요리사(GPU)가 빠른데 재료 손질 담당이 한 명이라 요리사가 기다림 → 손질 담당을 여러 명으로(샤드 병렬), 요리하는 동안 다음 재료를 미리 손질(프리페치). 요리사를 더 비싼 사람으로 바꿔도(B) 기다리는 시간은 그대로입니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>증상</th><th>병목</th><th>대책</th></tr></thead><tbody>\n<tr><td>GPU 사용률 낮음 + 입력 대기</td><td>입력(I/O·전처리)</td><td>샤드 병렬 읽기·병렬 map·prefetch·캐시</td></tr>\n<tr><td>GPU 사용률 높음 + 느림</td><td>계산</td><td>더 좋은 GPU·TPU·분산 학습</td></tr>\n<tr><td>메모리 부족(OOM, Q17)</td><td>메모리</td><td>배치 축소·스트리밍 입력</td></tr>\n</tbody></table></div>",
  others: {
    A: "배치를 1로 줄이면 건당 오버헤드(읽기·전송·커널 실행)가 커져 처리량이 더 나빠집니다.",
    B: "병목이 입력 쪽이라 GPU를 더 좋은 것으로 바꿔도 기다리는 시간은 그대로이고 비용만 늘어납니다.",
    C: "에포크를 늘리면 전체 시간이 길어질 뿐 스텝당 데이터 공급 속도는 그대로입니다."
  },
  rules: [
    ["가속기 사용률 낮음 + 입력 대기", "샤드 병렬 읽기(interleave)·병렬 map·prefetch·cache"],
    ["가속기 사용률 높음 + 느림", "더 좋은 가속기·분산 학습"],
    ["OOM(Q17)", "배치 축소·스트리밍 입력"],
    ["배치 1 / GPU 교체 / 에포크 증가", "입력 병목 해결 아님(오답)"]
  ],
  oneLine: "GPU 사용률이 낮고 데이터 읽기를 기다린다면 입력 병목이므로, 데이터를 여러 샤드로 나눠 병렬로 읽고 프리페치로 다음 배치를 GPU 계산과 겹쳐 준비한다.",
  tip: "먼저 <b>병목이 어디인가</b>: 사용률 낮음 → 입력(데이터 공급), 사용률 높음 → 계산. tf.data 3종 세트: <code>interleave</code>(여러 파일 병렬 읽기) + <code>map(num_parallel_calls)</code>(전처리 병렬) + <code>prefetch</code>(계산과 겹치기), 값은 <code>tf.data.AUTOTUNE</code>. 2세트 Q14에서 TFRecord를 샤드로 출력한 이유가 바로 이것입니다."
},
{
  id: 224,
  title: "기존 scikit-learn 학습 스크립트(Python 패키지)를 코드 변경 최소로 관리형 환경에서 확장 → Agent Platform 커스텀 트레이닝 + 사전 빌드 컨테이너",
  added: "2026-12-05",
  tags: ["커스텀 트레이닝", "사전 빌드 컨테이너", "scikit-learn", "Python 패키지", "관리형 학습"],
  mine: "D",
  correct: "D",
  section: "3.2",
  freq: "high",
  freqNote: "시험 가이드 3.2 “さまざまな SDK を使用したモデルのトレーニング（Agent Platform カスタム トレーニング…）”에 해당하고, CLAUDE.md 기준 high(커스텀 트레이닝)입니다. <b>“기존 코드 + 변경 최소 + 관리형” = 커스텀 트레이닝 + 사전 빌드 컨테이너</b>.",
  question: {
    en: "ML チームが、既存の scikit-learn のトレーニング スクリプトを Google Cloud 上でスケールさせたいと考えています。スクリプトは Python パッケージとして整理済みで、コードの大幅な変更は避けたいです。マネージドなトレーニング環境で実行する方法として最も適したものはどれですか。",
    ko: "ML 팀이 기존 scikit-learn 학습 스크립트를 Google Cloud에서 확장하고 싶어 합니다. 스크립트는 Python 패키지로 정리되어 있으며, 코드의 대폭적인 변경은 피하고 싶습니다. 관리형 학습 환경에서 실행하는 방법으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "スクリプトを BigQuery ML の SQL に書き換えて実行する", ko: "스크립트를 BigQuery ML의 SQL로 다시 써서 실행한다" },
    B: { en: "Cloud Run のサービスとしてコンテナをデプロイし、HTTP リクエストの受信を契機に学習を起動する", ko: "Cloud Run 서비스로 컨테이너를 배포하고, HTTP 요청 수신을 계기로 학습을 기동한다" },
    C: { en: "Compute Engine の VM を手動で作成して環境を構築する", ko: "Compute Engine VM을 수동으로 만들어 환경을 구축한다" },
    D: { en: "Agent Platform のカスタム トレーニング ジョブとして、事前ビルド コンテナで実行する", ko: "Agent Platform 커스텀 트레이닝 작업으로, 사전 빌드 컨테이너에서 실행한다" }
  },
  explanation: {
    A: { en: "コードの大幅な書き換えが必要になり、scikit-learn 固有の処理を SQL で再現できるとも限りません。", ko: "코드를 대폭 다시 써야 하고, scikit-learn 고유의 처리를 SQL로 재현할 수 있다고도 할 수 없습니다." },
    B: { en: "Cloud Run はリクエスト駆動のサービス実行に適した基盤で、長時間のトレーニング ジョブの実行環境としては一般的ではありません。", ko: "Cloud Run은 요청 기반 서비스 실행에 적합한 기반으로, 장시간 학습 작업의 실행 환경으로는 일반적이지 않습니다." },
    C: { en: "実行は可能ですが、マシンの管理や環境構築、スケールの制御をすべて自前で行うことになります。", ko: "실행은 가능하지만, 머신 관리나 환경 구축, 확장 제어를 모두 직접 하게 됩니다." },
    D: { en: "正解です。対応するフレームワークの事前ビルド コンテナに Python パッケージを渡して実行でき、コードの変更を最小限に抑えられます。", ko: "정답입니다. 대응하는 프레임워크의 사전 빌드 컨테이너에 Python 패키지를 넘겨 실행할 수 있어, 코드 변경을 최소한으로 억제할 수 있습니다." }
  },
  explanationAll: {
    en: "既存の Python パッケージ形式のトレーニング コードをマネージド環境で実行するには、カスタム トレーニングのジョブとして投入するのが最短です。主要なフレームワーク向けの事前ビルド コンテナが用意されているため、依存関係が標準的であればコンテナを自作せずにパッケージを指定するだけで実行でき、マシンタイプやアクセラレータの指定でスケールも制御できます。",
    ko: "기존 Python 패키지 형식의 학습 코드를 관리형 환경에서 실행하려면, 커스텀 트레이닝 작업으로 제출하는 것이 가장 빠릅니다. 주요 프레임워크용 사전 빌드 컨테이너가 준비되어 있으므로, 의존 관계가 표준적이라면 컨테이너를 직접 만들지 않고 패키지를 지정하기만 하면 실행할 수 있고, 머신 유형이나 가속기 지정으로 확장도 제어할 수 있습니다."
  },
  refs: [],
  keywords: [
    ["既存の scikit-learn スクリプト・コードの大幅な変更は避けたい", "다시 쓰기 금지", "A 제외(SQL 재작성)"],
    ["マネージドなトレーニング環境", "VM 직접 관리 금지", "C 제외"],
    ["長時間のトレーニング", "요청 기반 서비스 실행 기반은 부적합", "B 제외(Cloud Run 서비스)"],
    ["カスタム トレーニング・事前ビルド コンテナ", "패키지만 넘겨 실행·머신으로 확장", "D가 정답"]
  ],
  keywordNote: "일본어 표기: カスタム トレーニング = custom training, 事前ビルド コンテナ = prebuilt container(가이드는 ビルド済みコンテナ), Python パッケージ = Python package, マネージド = managed(관리형), リクエスト駆動 = 요청 기반, 依存関係 = 의존 관계, 書き換え = 재작성, 自前で = 직접.",
  whyWrong: "",
  whyRight: "<p>조건: <mark>기존 scikit-learn 코드</mark> + <mark>Python 패키지로 정리됨</mark> + <mark>코드 변경 최소</mark> + <mark>관리형</mark> → Agent Platform <b>커스텀 트레이닝</b> + scikit-learn용 <b>사전 빌드 학습 컨테이너</b>.</p>\n<pre><code>job = aiplatform.CustomPythonPackageTrainingJob(\n    display_name=\"sklearn-train\",\n    python_package_gcs_uri=\"gs://bucket/trainer-0.1.tar.gz\",   # 기존 패키지 그대로\n    python_module_name=\"trainer.task\",\n    container_uri=\"(scikit-learn 사전 빌드 학습 컨테이너 URI)\")\njob.run(machine_type=\"n1-highmem-16\", replica_count=1)        # 머신 크기로 확장</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>커스텀 트레이닝 방식</th><th>쓰는 경우</th></tr></thead><tbody>\n<tr><td><mark>사전 빌드 컨테이너 + Python 패키지</mark></td><td>TensorFlow·PyTorch·scikit-learn·XGBoost 표준 의존성(이 문제)</td></tr>\n<tr><td>커스텀 컨테이너</td><td>비표준 라이브러리·OS 패키지, 버전 고정 재현(2세트 Q10)</td></tr>\n</tbody></table></div>\n<p>서빙 쪽의 같은 원칙: 표준 프레임워크·전후처리 없음 → 사전 빌드 <b>서빙</b> 컨테이너(1세트 Q35). 학습·서빙 모두 “표준이면 사전 빌드, 아니면 커스텀”.</p>",
  others: {
    A: "BigQuery ML SQL로 다시 쓰면 코드를 대폭 바꿔야 하고, scikit-learn 고유 처리를 SQL로 재현할 수 있다는 보장도 없습니다.",
    B: "Cloud Run 서비스는 HTTP 요청에 응답하는 용도라 장시간 학습 작업 실행 환경으로는 일반적이지 않습니다(요청 타임아웃·관리형 학습 기능 없음).",
    C: "Compute Engine VM을 직접 만들면 실행은 되지만 머신 관리·환경 구축·확장을 모두 직접 해야 해 “관리형”에 반합니다."
  },
  rules: [
    ["기존 표준 프레임워크 학습 코드 + 변경 최소 + 관리형", "커스텀 트레이닝 + 사전 빌드 학습 컨테이너"],
    ["비표준 의존성·환경 고정", "커스텀 컨테이너"],
    ["기존 Kubeflow·GKE 자산(Q22)", "GKE의 Kubeflow"],
    ["기존 Ray 코드(Q25)", "Ray on Agent Platform"],
    ["SQL 재작성 / Cloud Run 서비스 / VM 직접", "변경 큼·부적합·관리 부담(오답)"]
  ],
  oneLine: "기존 scikit-learn 학습 코드를 거의 바꾸지 않고 관리형으로 확장하려면 Python 패키지를 Agent Platform 커스텀 트레이닝의 사전 빌드 컨테이너로 실행한다.",
  tip: "학습 실행 환경도 <b>기존 자산에 맞춘다</b>: Python 패키지(표준 프레임워크) → 커스텀 트레이닝 사전 빌드 / Kubeflow·GKE → GKE(Q22) / Ray → Ray on Agent Platform(Q25) / 비표준 → 커스텀 컨테이너. 학습·서빙 모두 “표준이면 사전 빌드, 아니면 커스텀”(서빙은 1세트 Q35·Q26)."
},
{
  id: 225,
  title: "고성능 가속기 1기 장시간 vs 표준 가속기 여러 기 분산, 판단 전제 → 분산은 통신 부하로 디바이스 수에 비례한 고속화가 안 됨(실측해 비교)",
  added: "2026-12-05",
  tags: ["분산 학습", "스케일 효율", "통신 오버헤드", "가속기 선택", "비용 최적화", "학습률"],
  mine: "C",
  correct: "C",
  section: "3.3",
  freq: "high",
  freqNote: "시험 가이드 3.3 “コンピューティング オプションとアクセラレータ オプションの評価”·분산 학습에 해당하고, CLAUDE.md 기준 high(분산 학습)입니다. <b>“n배 디바이스 ≠ n배 속도(통신)”</b>는 분산 학습 판단의 기본 전제입니다.",
  question: {
    en: "ML エンジニアが、トレーニング ジョブの実行時間とコストのバランスを検討しています。同じモデルを、より高性能なアクセラレータ 1 基で長時間動かす構成と、標準的なアクセラレータ複数基で分散させる構成のどちらにすべきか判断が必要です。判断の前提として正しい説明はどれですか。",
    ko: "ML 엔지니어가 학습 작업의 실행 시간과 비용의 균형을 검토하고 있습니다. 같은 모델을, 더 고성능인 가속기 1기로 장시간 돌리는 구성과, 표준적인 가속기 여러 기로 분산시키는 구성 중 어느 쪽으로 할지 판단이 필요합니다. 판단의 전제로 올바른 설명은 무엇입니까?"
  },
  options: {
    A: { en: "分散トレーニングはデバイス数を増やすほど、常に単一デバイスの構成より総コストが低くなる", ko: "분산 학습은 디바이스 수를 늘릴수록, 항상 단일 디바이스 구성보다 총비용이 낮아진다" },
    B: { en: "分散トレーニングを使えばモデルの予測精度は必ず向上する", ko: "분산 학습을 쓰면 모델의 예측 정확도는 반드시 향상된다" },
    C: { en: "分散トレーニングは通信の負荷を伴うため、デバイス数に比例した高速化は得られない", ko: "분산 학습은 통신 부하를 동반하므로, 디바이스 수에 비례한 고속화는 얻을 수 없다" },
    D: { en: "分散トレーニングを使えばハイパーパラメータの調整は不要になる", ko: "분산 학습을 쓰면 하이퍼파라미터 조정은 불필요해진다" }
  },
  explanation: {
    A: { en: "通信のオーバーヘッドとスケール効率の低下があるため、必ず総コストが下がるとは限りません。", ko: "통신 오버헤드와 확장 효율 저하가 있으므로, 반드시 총비용이 내려간다고는 할 수 없습니다." },
    B: { en: "分散は計算の分割であり、精度そのものを高める手法ではありません。大きなバッチにより挙動が変わることはあります。", ko: "분산은 계산의 분할이며, 정확도 자체를 높이는 방법이 아닙니다. 큰 배치에 의해 동작이 바뀌는 일은 있습니다." },
    C: { en: "正解です。勾配の集約などの通信コストが加わるため、スケール効率は理想的な線形からは外れます。この前提のうえで実測して判断します。", ko: "정답입니다. 기울기 집계 등의 통신 비용이 더해지므로, 확장 효율은 이상적인 선형에서 벗어납니다. 이 전제 위에서 실측해 판단합니다." },
    D: { en: "分散化とハイパーパラメータの調整は独立した問題で、むしろ実効バッチ サイズの変化に応じた学習率の再調整が必要になります。", ko: "분산화와 하이퍼파라미터 조정은 독립된 문제로, 오히려 실효 배치 크기 변화에 따른 학습률 재조정이 필요해집니다." }
  },
  explanationAll: {
    en: "分散トレーニングでは、各ステップで勾配を集約するための通信が発生するため、デバイス数を n 倍にしても速度が n 倍になることはありません。ワークロードによってはスケール効率が大きく落ちるため、実測してスケール効率を確認したうえで、単一の高性能デバイスで動かす構成と比較するのが適切な進め方です。また実効バッチ サイズが変わるため、学習率などの再調整も必要になります。",
    ko: "분산 학습에서는 각 스텝에서 기울기를 집계하기 위한 통신이 발생하므로, 디바이스 수를 n배로 해도 속도가 n배가 되지는 않습니다. 워크로드에 따라서는 확장 효율이 크게 떨어지므로, 실측해 확장 효율을 확인한 뒤, 단일 고성능 디바이스로 돌리는 구성과 비교하는 것이 적절한 진행 방법입니다. 또한 실효 배치 크기가 바뀌므로, 학습률 등의 재조정도 필요해집니다."
  },
  refs: [],
  keywords: [
    ["高性能 1 基で長時間 vs 標準複数基で分散", "총비용 = 대수 × 시간, 스케일 효율이 관건", "—"],
    ["常に総コストが低くなる", "통신으로 효율↓ → 보장 없음", "A 제외"],
    ["予測精度は必ず向上", "분산은 계산 분할일 뿐", "B 제외"],
    ["ハイパーパラメータの調整は不要", "실효 배치↑ → 학습률 재조정 필요", "D 제외"],
    ["通信の負荷・比例した高速化は得られない", "<mark>스케일 효율 &lt; 100%</mark>", "C가 정답"]
  ],
  keywordNote: "일본어 표기: スケール効率 = scaling efficiency(확장 효율), 通信の負荷 / オーバーヘッド = 통신 부하·오버헤드, 勾配の集約 = 기울기 집계, 実効バッチ サイズ = effective batch size(실효 배치 크기), 線形 = 선형, 実測 = 실측, 総コスト = 총비용, 単一デバイス = 단일 디바이스.",
  whyWrong: "",
  whyRight: "<p>분산 학습은 매 스텝 기울기를 모으는 <mark>통신</mark>(2세트 Q17의 all-reduce)이 더해지므로, 디바이스를 n배로 늘려도 속도는 <b>n배가 안 됩니다</b>(스케일 효율 &lt; 100%).</p>\n<pre><code>스케일 효율 = (n대일 때 속도) ÷ (1대 속도 × n)\n\n예: 1대 100 step/s, 8대 600 step/s → 600 ÷ 800 = 75%\n    → 8대 비용으로 6대분 속도. 통신이 무거운 모델이면 50% 이하도</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>오해</th><th>실제</th></tr></thead><tbody>\n<tr><td>늘릴수록 항상 싸다(A)</td><td>스케일 효율이 낮으면 총비용(대수 × 시간)이 오히려 늘 수 있음</td></tr>\n<tr><td>정확도가 오른다(B)</td><td>계산을 나눌 뿐, 정확도 향상 기법이 아님</td></tr>\n<tr><td>튜닝이 필요 없다(D)</td><td>실효 배치 = 디바이스당 배치 × 대수 → 커지므로 <b>학습률 재조정</b> 필요</td></tr>\n</tbody></table></div>\n<p>판단 방법: 작은 규모로 <b>실측</b>해 스케일 효율을 확인하고, “고성능 1대 × 긴 시간” vs “표준 n대 × 짧은 시간”의 총비용·마감을 비교합니다. 통신이 병목이면 Reduction Server(2세트 Q17)로 효율을 올릴 수 있습니다.</p>",
  others: {
    A: "통신 오버헤드로 스케일 효율이 떨어지면 대수 × 시간인 총비용이 오히려 늘 수 있어 “항상 싸다”는 틀립니다.",
    B: "분산은 계산을 나누는 방법일 뿐 정확도를 높이지 않습니다(큰 배치로 학습 동작이 바뀔 수는 있음).",
    D: "대수가 늘면 실효 배치가 커져 학습률 등을 다시 조정해야 합니다. 분산과 하이퍼파라미터 조정은 별개 문제입니다."
  },
  rules: [
    ["고성능 1대 vs 표준 n대 판단", "스케일 효율을 실측해 총비용·마감 비교"],
    ["분산 시 대수 증가", "실효 배치↑ → 학습률 재조정"],
    ["노드 간 통신이 병목(2세트 Q17)", "Reduction Server"],
    ["분산 = 항상 싸다 / 정확도↑ / 튜닝 불필요", "잘못된 전제(오답)"]
  ],
  oneLine: "분산 학습은 기울기 집계 통신 때문에 디바이스 수에 비례해 빨라지지 않으므로, 스케일 효율을 실측해 고성능 1대 구성과 총비용·시간을 비교해 정한다.",
  tip: "분산 학습 3대 오해: ① 늘리면 항상 싸다 ② 정확도가 오른다 ③ 튜닝이 필요 없다 → 셋 다 틀림. 대수를 늘리면 실효 배치 = 디바이스당 배치 × 대수가 커지므로 학습률을 함께 올리는(선형 스케일링 등) 재조정이 필요합니다. 2세트 Q17(통신 병목 → Reduction Server)과 함께 보세요."
},
{
  id: 226,
  title: "1,000만 건 일일 스코어링, 입력·분석이 BigQuery → 배치 추론 작업의 입력·출력을 모두 BigQuery로 지정",
  added: "2026-12-06",
  tags: ["배치 추론", "BigQuery", "Agent Platform", "온라인 추론", "입출력 형식"],
  mine: "B",
  correct: "B",
  section: "4.1",
  freq: "high",
  freqNote: "시험 가이드 4.1 “バッチ推論とオンライン推論用のモデルのデプロイ”에 해당하고, CLAUDE.md 기준 high(배치/온라인 배포)입니다. <b>대량·정기 → 배치, 입출력 BigQuery 직결</b>은 배치 추론의 기본 패턴입니다.",
  question: {
    en: "ML チームが、1,000 万件のユーザーに対して日次でスコアを算出するバッチ推論ジョブを構成します。入力データは BigQuery のテーブルにあり、結果も分析に使うため BigQuery に戻したいです。最も適した構成はどれですか。",
    ko: "ML 팀이 1,000만 명의 사용자에 대해 매일 점수를 산출하는 배치 추론 작업을 구성합니다. 입력 데이터는 BigQuery 테이블에 있고, 결과도 분석에 쓰기 때문에 BigQuery로 되돌리고 싶습니다. 가장 적합한 구성은 무엇입니까?"
  },
  options: {
    A: { en: "BigQuery から CSV をエクスポートし、オンライン推論エンドポイントへ 1 件ずつ送る", ko: "BigQuery에서 CSV를 내보내고, 온라인 추론 엔드포인트로 1건씩 보낸다" },
    B: { en: "バッチ推論のジョブで BigQuery テーブルを入力に指定し、出力先も BigQuery を指定する", ko: "배치 추론 작업에서 BigQuery 테이블을 입력으로 지정하고, 출력 대상도 BigQuery로 지정한다" },
    C: { en: "BigQuery のデータを Firestore に移してからバッチ推論を実行する", ko: "BigQuery의 데이터를 Firestore로 옮긴 뒤 배치 추론을 실행한다" },
    D: { en: "推論結果を Cloud Storage にのみ書き出し、分析時に毎回読み込む", ko: "추론 결과를 Cloud Storage에만 내보내고, 분석할 때마다 매번 읽어 들인다" }
  },
  explanation: {
    A: { en: "1,000 万件を逐次のオンライン推論で処理するのは時間とコストの両面で非効率です。", ko: "1,000만 건을 순차적인 온라인 추론으로 처리하는 것은 시간과 비용 양면에서 비효율적입니다." },
    B: { en: "正解です。BigQuery のテーブルを入力元と出力先の両方に指定できるため、余計な変換や中間ファイルなしに完結します。", ko: "정답입니다. BigQuery 테이블을 입력원과 출력 대상 양쪽에 지정할 수 있으므로, 불필요한 변환이나 중간 파일 없이 완결됩니다." },
    C: { en: "中間のデータ移動が増えるだけで利点がなく、Firestore はバッチ推論の入力形式としても一般的ではありません。", ko: "중간 데이터 이동이 늘어날 뿐 이점이 없고, Firestore는 배치 추론의 입력 형식으로도 일반적이지 않습니다." },
    D: { en: "分析に BigQuery を使うなら結果も BigQuery に置くほうが素直で、都度の読み込みという手間も生じます。", ko: "분석에 BigQuery를 쓴다면 결과도 BigQuery에 두는 편이 자연스럽고, 매번 읽어 들이는 수고도 생깁니다." }
  },
  explanationAll: {
    en: "バッチ推論のジョブは、入力元として BigQuery のテーブルや Cloud Storage のファイルを指定でき、出力先も同様に選べます。入力も分析先も BigQuery である本ケースでは、両方に BigQuery を指定することで中間ファイルや形式変換を挟まずに完結し、運用がもっとも単純になります。オンライン推論での逐次処理は大量データに対して非効率です。",
    ko: "배치 추론 작업은 입력원으로 BigQuery 테이블이나 Cloud Storage 파일을 지정할 수 있고, 출력 대상도 마찬가지로 고를 수 있습니다. 입력도 분석처도 BigQuery인 이 경우에는 양쪽에 BigQuery를 지정함으로써 중간 파일이나 형식 변환을 끼우지 않고 완결되어, 운영이 가장 단순해집니다. 온라인 추론으로 순차 처리하는 것은 대량 데이터에 대해 비효율적입니다."
  },
  refs: [],
  keywords: [
    ["1,000 万件・日次でスコアを算出", "대량·정기·지연 무관 → <mark>배치 추론</mark>", "A 제외(1건씩 온라인)"],
    ["入力データは BigQuery のテーブル", "배치 추론 입력원으로 BigQuery 직접 지정", "C 제외(Firestore 경유)"],
    ["結果も分析に使うため BigQuery に戻したい", "출력 대상도 BigQuery", "D 제외(GCS만 → 매번 로드)"],
    ["入力・出力とも BigQuery を指定", "중간 파일·변환 없음", "B가 정답"]
  ],
  keywordNote: "일본어 표기: バッチ推論 = batch inference(배치 추론, 문서 표기 バッチ予測), オンライン推論エンドポイント = 온라인 추론 엔드포인트, 入力元 = 입력원, 出力先 = 출력 대상, 中間ファイル = 중간 파일, 形式変換 = 형식 변환, 逐次 = 순차, 日次 = 매일.",
  whyWrong: "",
  whyRight: "<p>조건은 ① <b>1,000만 건·일 1회</b>(지연 요구 없음 → <mark>배치 추론</mark>) ② <b>입력이 BigQuery</b> ③ <b>결과도 BigQuery에서 분석</b>. Agent Platform 배치 추론(옛 Vertex AI batch prediction)은 입력원·출력 대상으로 <mark>BigQuery 테이블</mark>과 Cloud Storage 파일을 모두 지정할 수 있으므로, <b>BigQuery → BigQuery</b>로 지정하면 중간 파일·형식 변환 없이 끝납니다.</p>\n<pre><code>BigQuery 테이블(입력) ─▶ 배치 추론 작업(엔드포인트 배포 불필요) ─▶ BigQuery 테이블(출력)\n                                                          └▶ 그대로 SQL 분석</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>요구</th><th>선택</th></tr></thead><tbody>\n<tr><td>대량·정기·지연 무관</td><td>배치 추론(엔드포인트 상시 비용 없음)</td></tr>\n<tr><td>요청마다 즉시 응답</td><td>온라인 추론 엔드포인트</td></tr>\n<tr><td>입출력이 BigQuery</td><td>배치 추론 입력·출력 모두 BigQuery 지정(BQML 모델이면 <code>ML.PREDICT</code>도 가능)</td></tr>\n</tbody></table></div>",
  others: {
    A: "1,000만 건을 온라인 엔드포인트에 1건씩 보내면 시간·비용 모두 비효율이고, 엔드포인트 상시 비용과 CSV 내보내기 수고까지 생깁니다.",
    C: "Firestore로 옮기는 중간 이동은 이점이 없고, Firestore는 배치 추론 입력원이 아닙니다(입력은 BigQuery·Cloud Storage).",
    D: "Cloud Storage 출력도 가능하지만 분석이 BigQuery라면 매번 읽어 들이는 수고가 생깁니다. 출력도 BigQuery로 두는 게 자연스럽습니다."
  },
  rules: [
    ["대량·정기·즉시 응답 불필요", "배치 추론"],
    ["요청마다 저지연 응답", "온라인 추론 엔드포인트"],
    ["입력·분석이 BigQuery", "배치 추론 입력·출력 모두 BigQuery"],
    ["중간 저장소(Firestore·CSV) 경유", "불필요한 이동(오답)"]
  ],
  oneLine: "대량·정기 스코어링은 배치 추론으로 하고, 입력과 분석이 BigQuery면 입력·출력을 모두 BigQuery로 지정해 중간 파일 없이 끝낸다.",
  tip: "배치 추론 입출력: 입력 = BigQuery 테이블 또는 Cloud Storage(JSONL·CSV·TFRecord 등), 출력 = BigQuery 또는 Cloud Storage. 배치 추론은 엔드포인트 배포 없이 모델에서 바로 실행되어 상시 비용이 없습니다. 모델이 BigQuery ML이면 <code>ML.PREDICT</code>로 SQL 안에서 끝낼 수도 있습니다(1세트 Q24 배포 전략, 2세트 Q4 Gemini 배치 추론과 함께 보세요)."
},
{
  id: 227,
  title: "앱 팀 서비스 계정에 추론 엔드포인트 호출 권한만(생성·삭제·배포 금지) → predict 권한만 담은 커스텀 역할 부여",
  added: "2026-12-06",
  tags: ["IAM", "최소 권한", "커스텀 역할", "서비스 계정", "엔드포인트", "Agent Platform"],
  mine: "A",
  correct: "A",
  section: "4.2",
  freq: "high",
  freqNote: "엔드포인트 배포·접근 제어(4.2 공개·비공개 엔드포인트)에 해당하고, IAM 최소 권한은 모든 Professional 시험의 단골입니다. <b>사전 정의 역할이 너무 넓으면 커스텀 역할</b>, 편집자·관리자·키 배포는 오답이라는 패턴을 가져가면 됩니다.",
  question: {
    en: "アプリケーション チームのサービス アカウントに、推論エンドポイントを呼び出す権限だけを与えたいと考えています。モデルの作成、削除、デプロイの操作は許可しません。最小権限の原則に沿った付与として最も適切なものはどれですか。",
    ko: "애플리케이션 팀의 서비스 계정에, 추론 엔드포인트를 호출하는 권한만을 주고 싶다고 생각하고 있습니다. 모델의 생성, 삭제, 배포 조작은 허용하지 않습니다. 최소 권한 원칙에 따른 부여로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "推論の実行権限だけを含むカスタム ロールを作成して付与し、それ以外は与えない", ko: "추론 실행 권한만을 포함하는 커스텀 역할을 만들어 부여하고, 그 외에는 주지 않는다" },
    B: { en: "プロジェクトの編集者ロールを付与し、運用ルールで操作範囲を制限する", ko: "프로젝트 편집자 역할을 부여하고, 운영 규칙으로 조작 범위를 제한한다" },
    C: { en: "aiplatform 系の管理者ロールを付与し、必要に応じて監査ログで確認する", ko: "aiplatform 계열의 관리자 역할을 부여하고, 필요에 따라 감사 로그로 확인한다" },
    D: { en: "サービス アカウントのキーを発行してアプリに埋め込み、ロールは付与しない", ko: "서비스 계정 키를 발급해 앱에 심고, 역할은 부여하지 않는다" }
  },
  explanation: {
    A: { en: "正解です。必要な操作に対応する権限のみを含むカスタム ロールを付与するのが最小権限の原則に沿った設計です。", ko: "정답입니다. 필요한 조작에 대응하는 권한만을 포함하는 커스텀 역할을 부여하는 것이 최소 권한 원칙에 따른 설계입니다." },
    B: { en: "編集者ロールは広範な変更権限を含み、最小権限の原則から大きく外れます。運用ルールは技術的な統制になりません。", ko: "편집자 역할은 광범위한 변경 권한을 포함해 최소 권한 원칙에서 크게 벗어납니다. 운영 규칙은 기술적인 통제가 되지 않습니다." },
    C: { en: "管理者ロールはモデルの作成や削除を含む強い権限であり、要件を超えています。", ko: "관리자 역할은 모델의 생성이나 삭제를 포함하는 강한 권한이며, 요건을 넘어섭니다." },
    D: { en: "キーの配布は漏洩リスクを高めるうえ、ロールを付与しなければそもそも呼び出せません。認証と認可を混同しています。", ko: "키 배포는 유출 위험을 높이는 데다, 역할을 부여하지 않으면 애초에 호출할 수 없습니다. 인증과 인가를 혼동하고 있습니다." }
  },
  explanationAll: {
    en: "最小権限の原則では、実行する必要のある操作に対応する権限だけを付与します。推論の呼び出しのみが必要な場合、事前定義ロールでは利用者向けのロールでもモデルのアップロードや削除、デプロイの権限まで含まれてしまうため、推論の実行権限だけを含むカスタム ロールを作成して割り当てるのが適切です。なお名称変更後も IAM のロール ID は roles/aiplatform.* のまま維持されており、変わったのは表示名だけです。",
    ko: "최소 권한 원칙에서는 실행할 필요가 있는 조작에 대응하는 권한만을 부여합니다. 추론 호출만 필요한 경우, 사전 정의 역할로는 이용자용 역할이라도 모델 업로드나 삭제, 배포 권한까지 포함되어 버리므로, 추론 실행 권한만을 포함하는 커스텀 역할을 만들어 할당하는 것이 적절합니다. 또한 명칭 변경 후에도 IAM 역할 ID는 roles/aiplatform.* 그대로 유지되고 있으며, 바뀐 것은 표시 이름뿐입니다."
  },
  refs: [],
  keywords: [
    ["推論エンドポイントを呼び出す権限だけ", "필요 권한 = <code>aiplatform.endpoints.predict</code>", "—"],
    ["作成・削除・デプロイは許可しない", "편집자·관리자·aiplatform.user는 범위 과다", "B·C 제외"],
    ["最小権限の原則", "필요한 권한만 → <mark>커스텀 역할</mark>", "A가 정답"],
    ["キーを発行・ロールは付与しない", "인증 ≠ 인가, 키 유출 위험", "D 제외"]
  ],
  keywordNote: "일본어 표기: 最小権限の原則 = principle of least privilege(최소 권한 원칙), カスタム ロール = custom role, 事前定義ロール = predefined role(사전 정의 역할), 編集者ロール = Editor(roles/editor), 管理者ロール = Admin, サービス アカウント キー = 서비스 계정 키, 監査ログ = 감사 로그, 認証 / 認可 = authentication / authorization.",
  whyWrong: "",
  whyRight: "<p>요건은 <b>엔드포인트 호출만</b> 허용, 모델 생성·삭제·배포는 금지입니다. Agent Platform의 사전 정의 역할은 이용자용(<code>roles/aiplatform.user</code>)조차 모델 업로드·삭제·배포 권한을 포함하므로 요건보다 넓습니다. 그래서 <mark>추론 권한(<code>aiplatform.endpoints.predict</code>)만 담은 커스텀 역할</mark>을 만들어 서비스 계정에 부여합니다.</p>\n<pre><code>커스텀 역할 \"endpointInvoker\"\n  includedPermissions:\n    - aiplatform.endpoints.predict   # 추론 호출만\n→ 앱 팀 서비스 계정에 부여(가능하면 엔드포인트 리소스 단위로)</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>보기</th><th>범위</th><th>판정</th></tr></thead><tbody>\n<tr><td>편집자(B)</td><td>프로젝트 전체 변경</td><td>과다. 운영 규칙은 기술적 통제 아님</td></tr>\n<tr><td>aiplatform 관리자(C)</td><td>모델 생성·삭제 포함</td><td>과다. 감사 로그는 사후 확인일 뿐</td></tr>\n<tr><td>키만 발급(D)</td><td>권한 0</td><td>인증(누구인가)과 인가(무엇을 할 수 있나) 혼동, 키 유출 위험</td></tr>\n<tr><td><b>커스텀 역할(A)</b></td><td>predict만</td><td><b>최소 권한</b></td></tr>\n</tbody></table></div>\n<p>참고: Vertex AI → Agent Platform 이름이 바뀌어도 IAM 역할 ID는 <code>roles/aiplatform.*</code> 그대로이고 표시 이름만 바뀌었습니다.</p>",
  others: {
    B: "편집자 역할은 프로젝트 전체 리소스를 변경할 수 있어 최소 권한에서 크게 벗어납니다. “운영 규칙으로 제한”은 기술적 통제가 아닙니다.",
    C: "aiplatform 관리자 역할(<code>roles/aiplatform.admin</code>)은 모델 생성·삭제·배포를 모두 포함합니다. 감사 로그는 사후에 확인할 뿐 막아 주지 않습니다.",
    D: "키는 “누구인가”(인증)만 증명하고, 역할이 없으면 “무엇을 할 수 있나”(인가)가 없어 호출 자체가 안 됩니다. 키를 앱에 심으면 유출 위험도 큽니다(Google Cloud 안에서는 연결된 서비스 계정·ADC(Application Default Credentials, 애플리케이션 기본 사용자 인증 정보)를 씀)."
  },
  rules: [
    ["특정 조작만 허용, 사전 정의 역할이 넓음", "필요 권한만 담은 커스텀 역할"],
    ["엔드포인트 호출만", "aiplatform.endpoints.predict"],
    ["편집자·관리자 + 운영 규칙·감사 로그", "과다 권한(오답)"],
    ["키 발급만, 역할 없음", "인증·인가 혼동(오답)"]
  ],
  oneLine: "추론 호출만 허용하려면 사전 정의 역할(이용자용도 배포·삭제 포함) 대신 predict 권한만 담은 커스텀 역할을 서비스 계정에 부여한다.",
  tip: "IAM 최소 권한 문제의 오답 패턴: ① 기본 역할(편집자·소유자) ② 관리자 역할 + “감사 로그로 확인” ③ “운영 규칙으로 제한” ④ 키 발급·배포. 정답은 “필요 권한만”(사전 정의 역할이 맞으면 그것, 너무 넓으면 커스텀 역할) + 가능하면 리소스 단위 부여입니다. 1세트 Q29(PSC 프라이빗 엔드포인트)는 네트워크 경로 통제, 이번은 IAM 인가 통제입니다."
},
{
  id: 228,
  title: "엔드포인트 입력·예측을 앱 수정 없이 계속 축적 → 엔드포인트 요청 / 응답 로깅을 켜고 BigQuery로 출력",
  added: "2026-12-06",
  tags: ["요청/응답 로깅", "엔드포인트", "BigQuery", "모니터링", "Cloud Audit Logs", "Cloud Monitoring"],
  mine: "C",
  correct: "C",
  section: "4.2",
  freq: "high",
  freqNote: "엔드포인트 운영(섹션 4 도메인)이면서 Model Monitoring·재학습 데이터의 출발점(6.2)이라 high로 봤습니다. <b>“페이로드를 남김 = 요청 / 응답 로깅 → BigQuery”</b>, 감사 로그·지표는 페이로드 없음을 가져가면 됩니다.",
  question: {
    en: "運用チームが、推論エンドポイントに送られた入力とモデルが返した予測を継続的に蓄積し、後からモニタリングと分析に使えるようにしたいと考えています。アプリケーション側の改修は避けたいです。最も適した方法はどれですか。",
    ko: "운영 팀이, 추론 엔드포인트로 보내진 입력과 모델이 반환한 예측을 지속적으로 축적해, 나중에 모니터링과 분석에 쓸 수 있도록 하고 싶다고 생각하고 있습니다. 애플리케이션 측의 수정은 피하고 싶습니다. 가장 적합한 방법은 무엇입니까?"
  },
  options: {
    A: { en: "クライアント アプリに、リクエストと結果を BigQuery へ書き込む処理を追加する", ko: "클라이언트 앱에, 요청과 결과를 BigQuery에 쓰는 처리를 추가한다" },
    B: { en: "Cloud Monitoring の指標としてリクエスト数とレイテンシを収集する", ko: "Cloud Monitoring 지표로 요청 수와 지연 시간을 수집한다" },
    C: { en: "エンドポイントのリクエスト / レスポンス ロギングを有効にし、BigQuery テーブルへ出力する", ko: "엔드포인트의 요청 / 응답 로깅을 활성화하고, BigQuery 테이블로 출력한다" },
    D: { en: "エンドポイントのアクセス ログを Cloud Audit Logs で有効化する", ko: "엔드포인트의 액세스 로그를 Cloud Audit Logs에서 활성화한다" }
  },
  explanation: {
    A: { en: "実現はできますが、アプリケーション側の改修を避けたいという要件に反します。", ko: "실현은 가능하지만, 애플리케이션 측의 수정을 피하고 싶다는 요건에 반합니다." },
    B: { en: "集計された運用指標であり、個々の入力値と予測値そのものは記録されません。", ko: "집계된 운영 지표이며, 개별 입력값과 예측값 자체는 기록되지 않습니다." },
    C: { en: "正解です。サービング側の設定として有効にするだけで入力と予測が蓄積され、アプリケーションの改修が不要です。", ko: "정답입니다. 서빙 측 설정으로 활성화하기만 하면 입력과 예측이 축적되어, 애플리케이션 수정이 불필요합니다." },
    D: { en: "監査ログは誰がいつ API を呼んだかを記録するもので、ペイロードである入力特徴量や予測値を蓄積する仕組みではありません。", ko: "감사 로그는 누가 언제 API를 호출했는지를 기록하는 것으로, 페이로드인 입력 특징량이나 예측값을 축적하는 구조가 아닙니다." }
  },
  explanationAll: {
    en: "推論の入力と出力を継続的に蓄積したい場合は、エンドポイント側のリクエスト / レスポンス ロギングを有効にし、サンプリング レートを指定して BigQuery テーブルへ書き出す構成が適します。サービング側の設定だけで完結するためアプリケーションの改修が不要で、蓄積されたデータはドリフトの監視や再トレーニング用のデータセットとして活用できます。監査ログや運用指標ではペイロードそのものは得られません。",
    ko: "추론의 입력과 출력을 지속적으로 축적하고 싶은 경우에는, 엔드포인트 측의 요청 / 응답 로깅을 활성화하고, 샘플링 비율을 지정해 BigQuery 테이블로 내보내는 구성이 적합합니다. 서빙 측 설정만으로 완결되므로 애플리케이션 수정이 불필요하고, 축적된 데이터는 드리프트 감시나 재학습용 데이터셋으로 활용할 수 있습니다. 감사 로그나 운영 지표로는 페이로드 자체는 얻을 수 없습니다."
  },
  refs: [],
  keywords: [
    ["入力とモデルが返した予測を継続的に蓄積", "개별 페이로드 기록 필요", "B·D 제외(집계 지표·호출 기록)"],
    ["アプリケーション側の改修は避けたい", "서빙 측 설정만으로", "A 제외(앱에 쓰기 처리 추가)"],
    ["リクエスト / レスポンス ロギング → BigQuery", "<mark>엔드포인트 설정 + 샘플링 비율</mark>", "C가 정답"],
    ["後からモニタリングと分析", "드리프트 감시·재학습 데이터로 활용", "—"]
  ],
  keywordNote: "일본어 표기: リクエスト / レスポンス ロギング = request-response logging(요청 / 응답 로깅), サンプリング レート = sampling rate(샘플링 비율), ペイロード = payload, Cloud Audit Logs / 監査ログ = 감사 로그, 指標 = 지표(metrics), 改修 = 수정·개수, 蓄積 = 축적, 再トレーニング = 재학습.",
  whyWrong: "",
  whyRight: "<p>조건은 ① <b>개별 입력·예측(페이로드)</b>을 계속 쌓기 ② 나중에 모니터링·분석 ③ <b>앱 수정 없음</b>. 엔드포인트의 <mark>요청 / 응답 로깅</mark>(request-response logging)은 엔드포인트 설정만으로 켜지고, <b>샘플링 비율</b>을 정해 요청·응답을 <mark>BigQuery 테이블</mark>에 기록합니다.</p>\n<pre><code>클라이언트 ─▶ 엔드포인트(요청/응답 로깅 ON, 샘플링 비율 예: 0.1)\n                 └─▶ BigQuery 테이블(입력·예측 저장)\n                        ├▶ 드리프트 분석·Model Monitoring\n                        └▶ 재학습 데이터셋(정답 라벨 붙여서)</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>기록 수단</th><th>남는 것</th><th>판정</th></tr></thead><tbody>\n<tr><td>요청 / 응답 로깅(C)</td><td><b>입력·예측 값 자체</b></td><td>정답(설정만)</td></tr>\n<tr><td>Cloud Monitoring 지표(B)</td><td>요청 수·지연 같은 집계값</td><td>페이로드 없음</td></tr>\n<tr><td>Cloud Audit Logs(D)</td><td>누가·언제·어떤 API 호출</td><td>페이로드 없음</td></tr>\n<tr><td>앱에서 BigQuery 쓰기(A)</td><td>입력·예측</td><td>앱 수정 필요</td></tr>\n</tbody></table></div>",
  others: {
    A: "동작은 하지만 클라이언트 앱에 쓰기 처리를 넣어야 해서 “앱 수정을 피한다”는 요건에 어긋납니다.",
    B: "Cloud Monitoring 지표는 요청 수·지연 같은 집계값이라 개별 입력·예측 값은 남지 않습니다.",
    D: "Cloud Audit Logs는 누가·언제·어떤 API를 호출했는지 기록할 뿐, 입력 특징량·예측값(페이로드)은 쌓지 않습니다."
  },
  rules: [
    ["입력·예측 페이로드를 앱 수정 없이 축적", "엔드포인트 요청 / 응답 로깅 → BigQuery"],
    ["요청 수·지연·오류율 추적", "Cloud Monitoring 지표"],
    ["누가 언제 API를 호출했나", "Cloud Audit Logs"],
    ["축적한 입력 분포 감시", "Model Monitoring(드리프트·스큐)"]
  ],
  oneLine: "엔드포인트의 입력·예측을 앱 수정 없이 남기려면 요청 / 응답 로깅을 켜고 샘플링 비율을 정해 BigQuery 테이블로 내보낸다.",
  tip: "로그 3종 구분: 요청 / 응답 로깅 = <b>무엇을 넣고 무엇이 나왔나</b>(페이로드), Cloud Audit Logs = <b>누가 언제 호출했나</b>, Cloud Monitoring = <b>얼마나 많이·빨리</b>(집계). 쌓인 BigQuery 테이블은 Model Monitoring의 분포 비교(1세트 Q45)와 재학습 데이터(Q39)로 이어집니다. 트래픽이 많으면 샘플링 비율로 비용을 조절합니다."
},
{
  id: 229,
  title: "저빈도 소형 모델 20개가 개별 엔드포인트에서 유휴 비용 누적 → 배포 리소스 풀로 같은 VM에 코호스트",
  added: "2026-12-06",
  tags: ["배포 리소스 풀", "코호스트", "엔드포인트", "비용 최적화", "레플리카", "Agent Platform"],
  mine: "B",
  correct: "B",
  section: "4.2",
  freq: "mid",
  freqNote: "4.2 서빙 확장·비용에 해당하지만 배포 리소스 풀은 엔드포인트 배포의 세부 옵션이라 mid로 봤습니다. <b>“저빈도 모델 다수 + 유휴 비용 → 코호스트”</b>와 “한 엔드포인트 여러 모델 = 트래픽 분할(VM 공유 아님)” 구분만 가져가면 됩니다.",
  question: {
    en: "ある企業が、利用頻度の低い 20 種類の小さなモデルを個別のエンドポイントにデプロイしています。各エンドポイントは最低 1 レプリカを維持するため、アイドル時のコストが積み上がっています。コストを削減する構成として最も適したものはどれですか。",
    ko: "어떤 기업이, 이용 빈도가 낮은 20종류의 작은 모델을 개별 엔드포인트에 배포하고 있습니다. 각 엔드포인트는 최소 1레플리카를 유지하므로, 유휴 시 비용이 쌓이고 있습니다. 비용을 절감하는 구성으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "各エンドポイントのマシンタイプを最も高性能なものに変更する", ko: "각 엔드포인트의 머신 유형을 가장 고성능인 것으로 변경한다" },
    B: { en: "デプロイ リソース プールを作成し、複数のモデルを同一の VM にコホストする", ko: "배포 리소스 풀을 만들고, 여러 모델을 같은 VM에 코호스트한다" },
    C: { en: "複数のモデルを同一のエンドポイントにデプロイし、トラフィックを均等に分割して割り当てる", ko: "여러 모델을 같은 엔드포인트에 배포하고, 트래픽을 균등하게 분할해 할당한다" },
    D: { en: "各エンドポイントの最大レプリカ数を引き上げる", ko: "각 엔드포인트의 최대 레플리카 수를 올린다" }
  },
  explanation: {
    A: { en: "1 レプリカあたりの単価が上がるだけで、アイドル時のコストはむしろ増加します。", ko: "1레플리카당 단가가 오를 뿐이고, 유휴 시 비용은 오히려 증가합니다." },
    B: { en: "正解です。デプロイ リソース プールにモデルをまとめると、複数のモデルが同一の VM 上でリソースを共有するため、モデルごとに最小構成の VM を確保する無駄を減らせます。", ko: "정답입니다. 배포 리소스 풀에 모델을 모으면, 여러 모델이 같은 VM 위에서 리소스를 공유하므로, 모델마다 최소 구성의 VM을 확보하는 낭비를 줄일 수 있습니다." },
    C: { en: "同一エンドポイントへの複数デプロイは段階的な入れ替えのための構成で、計算リソースはモデルごとに確保されるためアイドル コストは減りません。", ko: "같은 엔드포인트로의 복수 배포는 단계적인 교체를 위한 구성으로, 계산 리소스는 모델마다 확보되므로 유휴 비용은 줄지 않습니다." },
    D: { en: "ピーク時の処理能力に関わる設定で、アイドル時のコストの削減にはつながりません。", ko: "피크 시 처리 능력에 관한 설정으로, 유휴 시 비용 절감으로는 이어지지 않습니다." }
  },
  explanationAll: {
    en: "デプロイされたモデルは既定でそれぞれ専用の VM を持つため、利用頻度が低いモデルが多いほど最小構成の重複が積み上がります。デプロイ リソース プールでモデルをコホストすると、同一 VM 上でリソースを共有できるためこの重複を減らせます（事前ビルド コンテナを使う同一イメージのモデルであることなどの制約があります）。同一エンドポイントへの複数デプロイはトラフィック分割による段階的な入れ替えのための構成であり、リソースの共有にはなりません。",
    ko: "배포된 모델은 기본적으로 각각 전용 VM을 가지므로, 이용 빈도가 낮은 모델이 많을수록 최소 구성의 중복이 쌓입니다. 배포 리소스 풀로 모델을 코호스트하면, 같은 VM 위에서 리소스를 공유할 수 있으므로 이 중복을 줄일 수 있습니다(사전 빌드 컨테이너를 쓰는 같은 이미지의 모델이어야 하는 등의 제약이 있습니다). 같은 엔드포인트로의 복수 배포는 트래픽 분할에 의한 단계적인 교체를 위한 구성이며, 리소스 공유가 되지 않습니다."
  },
  refs: [],
  keywords: [
    ["利用頻度の低い 20 種類の小さなモデル", "저빈도·소형 다수 → VM 공유 여지", "—"],
    ["最低 1 レプリカ・アイドル時のコスト", "모델마다 전용 VM 상시 과금이 원인", "A·D 제외(단가↑·피크용)"],
    ["同一エンドポイント・トラフィック分割", "교체용 구성, VM은 모델마다", "C 제외"],
    ["デプロイ リソース プール・コホスト", "<mark>같은 VM 공유</mark>", "B가 정답"]
  ],
  keywordNote: "일본어 표기: デプロイ リソース プール = deployment resource pool(배포 리소스 풀), コホスト = co-host(공동 호스팅, 공식 문서 표기 확인 필요), レプリカ = replica, アイドル時のコスト = 유휴 비용, マシンタイプ = 머신 유형, トラフィック分割 = 트래픽 분할, 段階的な入れ替え = 단계적 교체.",
  whyWrong: "",
  whyRight: "<p>원인은 <b>모델마다 전용 VM</b>(최소 1레플리카)이 20개 상시 떠 있는 것입니다. <mark>배포 리소스 풀</mark>(deployment resource pool)을 만들어 여러 모델을 <mark>같은 VM에 코호스트(co-hosting)</mark>하면 VM을 공유하므로 최소 구성의 중복이 사라집니다.</p>\n<pre><code>기존: 모델1─VM  모델2─VM  …  모델20─VM   → 유휴 VM 20대분 과금\n코호스트: [배포 리소스 풀: VM 1~2대]\n            ├ 엔드포인트1 ← 모델1\n            ├ 엔드포인트2 ← 모델2\n            └ …             → 공유 VM분만 과금</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>구성</th><th>VM</th><th>용도</th></tr></thead><tbody>\n<tr><td>배포 리소스 풀 코호스트(B)</td><td><b>여러 모델이 공유</b></td><td>저빈도 소형 모델 다수의 유휴 비용 절감</td></tr>\n<tr><td>한 엔드포인트에 여러 모델(C)</td><td>모델마다 따로 확보</td><td>트래픽 분할로 단계적 교체(카나리·A/B, 1세트 Q27)</td></tr>\n<tr><td>최대 레플리카↑(D)</td><td>피크 시 증설</td><td>피크 처리량(1세트 Q30)</td></tr>\n</tbody></table></div>\n<p>제약: 사전 빌드 컨테이너·같은 이미지의 모델 등 조건이 있습니다.</p>",
  others: {
    A: "고성능 머신은 레플리카당 단가만 올라 유휴 비용이 오히려 늘어납니다.",
    C: "한 엔드포인트에 여러 모델을 배포하는 것은 트래픽 분할로 단계적 교체(카나리·A/B)를 하기 위한 구성이고, 계산 리소스는 모델마다 따로 잡혀 유휴 비용이 줄지 않습니다.",
    D: "최대 레플리카는 피크 처리량 설정이라 유휴 시 최소 레플리카 비용과 무관합니다."
  },
  rules: [
    ["저빈도 소형 모델 다수 + 유휴 비용", "배포 리소스 풀로 코호스트(VM 공유)"],
    ["한 모델의 시간대별 변동 트래픽", "최소 작게·최대 크게 + 자동 스케일링(1세트 Q30)"],
    ["신구 모델 단계적 교체", "같은 엔드포인트 + 트래픽 분할(1세트 Q27)"],
    ["머신 고성능화·최대 레플리카↑", "유휴 비용과 무관(오답)"]
  ],
  oneLine: "자주 안 쓰는 작은 모델이 많아 모델마다 최소 1레플리카 비용이 쌓이면, 배포 리소스 풀로 여러 모델을 같은 VM에 코호스트해 공유한다.",
  tip: "“한 엔드포인트에 여러 모델”과 “한 VM에 여러 모델”을 구분하세요. 전자는 트래픽 분할(교체·A/B)용으로 VM은 모델마다, 후자(배포 리소스 풀 코호스트)가 리소스 공유입니다. 반대로 “한 모델을 여러 엔드포인트”도 가능합니다."
},
{
  id: 230,
  title: "실시간 입찰 p99 30ms, 단일 리전이라 원격 클라이언트만 느림 → 가까운 리전에도 엔드포인트를 두고 가까운 쪽으로 라우팅",
  added: "2026-12-06",
  tags: ["저지연", "멀티 리전", "엔드포인트", "네트워크 왕복 시간", "실시간 추론", "배치 추론"],
  mine: "C",
  correct: "D",
  section: "4.2",
  freq: "high",
  freqNote: "4.2 온라인 서빙 확장·엔드포인트 배포에 해당하고 CLAUDE.md 기준 high입니다. <b>“지연 원인을 진단(거리·계산·큐잉)하고 원인에 맞는 대책”</b>은 서빙 문제의 핵심 패턴입니다.",
  question: {
    en: "リアルタイム入札システムのモデルが、99 パーセンタイルで 30 ミリ秒以内に応答する必要があります。現在は単一のリージョンにのみ Agent Platform Endpoints を配置していますが、遠隔地のクライアントで応答が遅くなっています。最も効果的な対策はどれですか。",
    ko: "실시간 입찰 시스템의 모델이, 99퍼센타일에서 30밀리초 이내에 응답해야 합니다. 현재는 단일 리전에만 Agent Platform Endpoints를 배치하고 있는데, 원격지의 클라이언트에서 응답이 느려지고 있습니다. 가장 효과적인 대책은 무엇입니까?"
  },
  options: {
    A: { en: "単一リージョンのままエンドポイントのマシンタイプを増強する", ko: "단일 리전 그대로 엔드포인트의 머신 유형을 증강한다" },
    B: { en: "クライアント側のリクエストのタイムアウト値を長く設定する", ko: "클라이언트 측의 요청 타임아웃 값을 길게 설정한다" },
    C: { en: "バッチ推論に切り替え、想定される入札の結果を前日の夜間に一括で計算して保持しておく", ko: "배치 추론으로 전환해, 예상되는 입찰 결과를 전날 야간에 일괄 계산해 보관해 둔다" },
    D: { en: "クライアントに近いリージョンにもエンドポイントを置き、近い方へ振り分ける", ko: "클라이언트에 가까운 리전에도 엔드포인트를 두고, 가까운 쪽으로 분배한다" }
  },
  explanation: {
    A: { en: "計算時間は短縮できても、地理的距離によるネットワーク遅延は変わりません。", ko: "계산 시간은 단축할 수 있어도, 지리적 거리에 의한 네트워크 지연은 변하지 않습니다." },
    B: { en: "遅い応答を許容するだけで、レイテンシ要件を満たすことにはなりません。", ko: "느린 응답을 허용할 뿐이고, 지연 시간 요건을 충족하는 것이 되지 않습니다." },
    C: { en: "入札のような入力が実行時に決まるリアルタイム処理では、事前計算で全ケースを網羅できません。", ko: "입찰처럼 입력이 실행 시에 정해지는 실시간 처리에서는, 사전 계산으로 모든 경우를 망라할 수 없습니다." },
    D: { en: "正解です。物理的な距離に起因するネットワーク往復時間は、クライアントに近い場所で推論することでしか短縮できません。", ko: "정답입니다. 물리적인 거리에 기인하는 네트워크 왕복 시간은, 클라이언트에 가까운 장소에서 추론하는 것으로만 단축할 수 있습니다." }
  },
  explanationAll: {
    en: "厳しいレイテンシ要件があり、遠隔地のクライアントで応答が遅い場合、支配的な要因はネットワークの往復時間です。これは計算資源の増強では短縮できないため、クライアントに近いリージョンにもエンドポイントを配置し、地理的に近い方へルーティングする構成が有効です。Agent Platform Endpoints はリージョン単位のリソースであるため、配信したいリージョンごとにエンドポイントを作成してモデルをデプロイし、クライアント側またはロード バランシングで最も近いエンドポイントへ振り分けます。タイムアウトの延長は要件の放棄であり、バッチ推論はリアルタイム性を満たせません。",
    ko: "엄격한 지연 시간 요건이 있고, 원격지의 클라이언트에서 응답이 느린 경우, 지배적인 요인은 네트워크 왕복 시간입니다. 이것은 계산 자원의 증강으로는 단축할 수 없으므로, 클라이언트에 가까운 리전에도 엔드포인트를 배치하고, 지리적으로 가까운 쪽으로 라우팅하는 구성이 유효합니다. Agent Platform Endpoints는 리전 단위의 리소스이므로, 서비스하고 싶은 리전마다 엔드포인트를 만들어 모델을 배포하고, 클라이언트 측 또는 부하 분산으로 가장 가까운 엔드포인트로 분배합니다. 타임아웃 연장은 요건의 포기이며, 배치 추론은 실시간성을 충족할 수 없습니다."
  },
  refs: [],
  keywords: [
    ["リアルタイム入札", "입력이 실행 시점에 정해짐 → 사전 계산 불가", "C 제외"],
    ["99 パーセンタイルで 30 ミリ秒", "엄격한 지연 요건, 완화 불가", "B 제외(타임아웃 연장 = 요건 포기)"],
    ["遠隔地のクライアントで応答が遅い", "원인 = <mark>거리(네트워크 왕복)</mark>", "A 제외(계산 증강 무효)"],
    ["近いリージョンにもエンドポイント", "리전마다 배포 + 가까운 쪽 라우팅", "D가 정답"]
  ],
  keywordNote: "일본어 표기: 99 パーセンタイル = p99(99퍼센타일), レイテンシ = 지연 시간, リージョン = 리전, 遠隔地 = 원격지, ネットワーク往復時間 = RTT(네트워크 왕복 시간), 振り分ける / ルーティング = 분배·라우팅, ロード バランシング = 부하 분산, リアルタイム入札 = 실시간 입찰(RTB), 事前計算 = 사전 계산.",
  whyWrong: "<p>C(배치 추론으로 사전 계산)를 고른 것은 “지연을 0으로 만들려면 미리 계산해 두면 된다”는 발상이었을 것입니다. 하지만 사전 계산은 <b>입력이 미리 정해진 경우</b>(예: 사용자별 추천 목록)에만 통합니다. <mark>실시간 입찰은 입력(경매 요청·입찰 맥락)이 실행 시점에 정해지므로</mark> 모든 경우를 미리 계산할 수 없습니다.</p>\n<p>또 하나 놓친 단서는 <b>“遠隔地のクライアントで”</b>입니다. 가까운 클라이언트는 빠르고 먼 클라이언트만 느리다 = 원인은 계산이 아니라 <mark>거리(네트워크 왕복)</mark>라는 진단 신호입니다.</p>",
  whyRight: "<p>진단: 먼 곳만 느림 → 지배 요인은 <b>네트워크 왕복 시간(RTT, Round-Trip Time)</b>. 빛의 속도로 정해지는 물리 지연이라 머신을 키워도 줄지 않습니다. 줄이는 방법은 <mark>클라이언트 가까이에서 추론</mark>하는 것뿐입니다.</p>\n<pre><code>Agent Platform Endpoints = 리전 단위 리소스\n→ 리전마다 엔드포인트 생성 + 모델 배포\n   us-central1 ─ 엔드포인트 A ◀─ 미국 클라이언트\n   asia-northeast1 ─ 엔드포인트 B ◀─ 일본 클라이언트\n→ 클라이언트 측 선택 또는 부하 분산으로 가장 가까운 쪽에 라우팅</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>지연 원인</th><th>대책</th></tr></thead><tbody>\n<tr><td>거리(먼 클라이언트만 느림)</td><td><b>멀티 리전 배치 + 가까운 쪽 라우팅</b></td></tr>\n<tr><td>계산(사용률 낮은데 느림, 딥러닝)</td><td>GPU 할당(1세트 Q34)</td></tr>\n<tr><td>큐잉(피크에 몰림)</td><td>자동 스케일링·레플리카↑(1세트 Q30)</td></tr>\n<tr><td>네트워크 자체가 불안정·오프라인</td><td>엣지 디바이스 로컬 추론(1세트 Q31)</td></tr>\n<tr><td>입력이 미리 정해짐</td><td>배치 사전 계산 + 조회</td></tr>\n</tbody></table></div>",
  others: {
    A: "머신을 키우면 계산 시간은 줄지만 지리적 거리에 따른 네트워크 왕복 지연은 그대로입니다.",
    B: "타임아웃 연장은 느린 응답을 참는 것일 뿐, p99 30ms 요건을 포기하는 것입니다.",
    C: "입찰처럼 입력이 실행 시점에 정해지는 실시간 처리는 사전 계산으로 모든 경우를 덮을 수 없습니다."
  },
  rules: [
    ["먼 클라이언트만 느림(거리)", "가까운 리전에도 엔드포인트 + 가까운 쪽 라우팅"],
    ["사용률 낮은데 느림(계산)", "GPU 등 가속기(1세트 Q34)"],
    ["피크에만 느림(큐잉)", "자동 스케일링(1세트 Q30)"],
    ["입력이 실행 시점에 정해짐", "배치 사전 계산 불가(오답)"],
    ["타임아웃 연장", "요건 포기(오답)"]
  ],
  oneLine: "원격 클라이언트만 느리면 원인은 네트워크 왕복 거리이므로, 리전 단위인 엔드포인트를 클라이언트 가까운 리전에도 배포하고 가까운 쪽으로 라우팅한다.",
  tip: "지연 문제는 먼저 원인을 진단하세요: <b>누가</b> 느린가(먼 곳만 → 거리), <b>언제</b> 느린가(피크만 → 큐잉), <b>사용률</b>은(낮은데 느림 → 계산 장치). 배치 사전 계산은 입력이 미리 정해질 때(사용자별 추천 등)만 가능하고, 입찰·사기 탐지처럼 요청 내용이 실행 시점에 정해지면 불가입니다. Agent Platform Endpoints는 리전 리소스라 멀티 리전은 리전마다 배포합니다."
},
{
  id: 231,
  title: "트래픽 급증 시 스케일 아웃 후 처리 가능까지의 지연 → 최소 레플리카 수를 급증 수준에 맞춰 올림",
  added: "2026-12-06",
  tags: ["자동 스케일링", "최소 레플리카", "콜드 스타트", "엔드포인트", "Agent Platform Inference"],
  mine: "A",
  correct: "A",
  section: "4.2",
  freq: "high",
  freqNote: "4.2 “スループットに基づいたサービング バックエンドのスケーリング”에 해당하고 CLAUDE.md 기준 high(엔드포인트 확장)입니다. <b>최소 = 늘 떠 있는 용량(기동 지연 흡수), 최대 = 상한</b> 구분이 핵심입니다.",
  question: {
    en: "ML エンジニアが、TensorFlow のモデルを Agent Platform Endpoints にオンライン推論としてデプロイしています。トラフィックが急増する時間帯に、スケールアウトしてから実際にリクエストを処理できるまでの遅延が問題になっています。この遅延を緩和する対策として最も適したものはどれですか。",
    ko: "ML 엔지니어가, TensorFlow 모델을 Agent Platform Endpoints에 온라인 추론으로 배포하고 있습니다. 트래픽이 급증하는 시간대에, 스케일 아웃하고 나서 실제로 요청을 처리할 수 있게 되기까지의 지연이 문제가 되고 있습니다. 이 지연을 완화하는 대책으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "最小レプリカ数を、平常時の負荷ではなく急増時を見込んだ水準に引き上げる", ko: "최소 레플리카 수를, 평상시 부하가 아니라 급증 시를 예상한 수준으로 올린다" },
    B: { en: "最大レプリカ数だけをさらに大きくする", ko: "최대 레플리카 수만 더 크게 한다" },
    C: { en: "推論リクエストのタイムアウトを短く設定する", ko: "추론 요청의 타임아웃을 짧게 설정한다" },
    D: { en: "モデルのバージョンを増やして同一のエンドポイントに登録し、トラフィックを分散させる", ko: "모델 버전을 늘려 같은 엔드포인트에 등록하고, 트래픽을 분산시킨다" }
  },
  explanation: {
    A: { en: "正解です。新しいレプリカの起動には時間がかかるため、あらかじめ一定数を確保しておくことで急増時の立ち上がり遅延を吸収できます。", ko: "정답입니다. 새 레플리카 기동에는 시간이 걸리므로, 미리 일정 수를 확보해 둠으로써 급증 시의 기동 지연을 흡수할 수 있습니다." },
    B: { en: "上限が上がるだけで、新しいレプリカが起動して準備が整うまでの時間は変わりません。", ko: "상한이 올라갈 뿐이고, 새 레플리카가 기동해 준비가 갖춰지기까지의 시간은 변하지 않습니다." },
    C: { en: "処理しきれないリクエストが早く失敗するだけで、遅延の緩和にはなりません。", ko: "다 처리하지 못하는 요청이 빨리 실패할 뿐이고, 지연 완화가 되지 않습니다." },
    D: { en: "バージョンの数はスケールアウトの所要時間と関係がありません。", ko: "버전 수는 스케일 아웃 소요 시간과 관계가 없습니다." }
  },
  explanationAll: {
    en: "自動スケーリングでは、負荷の増加を検知してから新しいレプリカが起動し、コンテナとモデルの読み込みが完了するまでに時間がかかります。急増が予測できる場合は、最小レプリカ数をあらかじめ高めに設定して立ち上がり済みの容量を確保するのが有効です。Agent Platform Inference のオンライン推論では、モデルのデプロイ時に最小レプリカ数と最大レプリカ数を指定でき、最小レプリカ数の分の容量はトラフィックがなくても維持されます（その分の費用は発生します）。最大レプリカ数の引き上げは上限の話で、起動にかかる時間そのものは短くなりません。",
    ko: "자동 스케일링에서는, 부하 증가를 감지하고 나서 새 레플리카가 기동하고, 컨테이너와 모델 로딩이 완료되기까지 시간이 걸립니다. 급증을 예측할 수 있는 경우에는, 최소 레플리카 수를 미리 높게 설정해 기동이 끝난 용량을 확보하는 것이 유효합니다. Agent Platform Inference의 온라인 추론에서는, 모델 배포 시에 최소 레플리카 수와 최대 레플리카 수를 지정할 수 있고, 최소 레플리카 수만큼의 용량은 트래픽이 없어도 유지됩니다(그만큼의 비용은 발생합니다). 최대 레플리카 수 인상은 상한의 이야기로, 기동에 걸리는 시간 자체는 짧아지지 않습니다."
  },
  refs: [],
  keywords: [
    ["スケールアウトしてから処理できるまでの遅延", "기동·모델 로딩 시간이 원인", "—"],
    ["最大レプリカ数だけ大きく", "상한만 ↑, 기동 시간 그대로", "B 제외"],
    ["タイムアウトを短く・バージョンを増やす", "실패만 빨라짐 / 스케일 시간과 무관", "C·D 제외"],
    ["最小レプリカ数を急増時を見込んだ水準に", "<mark>미리 떠 있는 용량</mark>으로 흡수", "A가 정답"]
  ],
  keywordNote: "일본어 표기: スケールアウト = scale out(수평 확장), 最小レプリカ数 / 最大レプリカ数 = min / max replica count, 自動スケーリング = autoscaling, 立ち上がり遅延 = 기동 지연, 急増 = 급증, 平常時 = 평상시, 読み込み = 로딩, Agent Platform Inference(옛 Vertex AI Prediction).",
  whyWrong: "",
  whyRight: "<p>자동 스케일링은 <b>감지 → VM 기동 → 컨테이너·모델 로딩</b>까지 시간이 걸려, 급증 직후에는 새 레플리카가 아직 요청을 받지 못합니다. 이 <mark>기동 지연(콜드 스타트)</mark>은 상한(최대)을 올려도 줄지 않으므로, <mark>최소 레플리카 수를 급증 수준에 맞춰 미리 확보</mark>(워밍된 용량)해 흡수합니다. 대가: 최소분은 트래픽이 없어도 과금됩니다.</p>\n<pre><code>트래픽 급증 ──▶ 감지 ──▶ 레플리카 기동 ──▶ 모델 로딩 ──▶ 처리 가능\n                └──────── 이 구간이 지연(최대↑로 안 줄어듦) ────────┘\n대책: 최소 레플리카를 미리 높여 \"이미 떠 있는\" 용량으로 받기</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>설정</th><th>효과</th></tr></thead><tbody>\n<tr><td>최소 레플리카↑</td><td>항상 떠 있는 용량 → <b>기동 지연 흡수</b>(대신 유휴 비용)</td></tr>\n<tr><td>최대 레플리카↑</td><td>늘어날 수 있는 <b>상한</b>만 ↑(기동 시간 그대로)</td></tr>\n</tbody></table></div>\n<p>1세트 Q30과의 차이: 그때는 “유휴 비용 + 피크”가 함께라 <b>최소 작게·최대 크게</b>가 정답, 이번은 <b>스케일 아웃 대기 시간</b>이 문제라 <b>최소를 올림</b>. 요구가 무엇인지(비용 vs 기동 지연)로 방향이 반대가 됩니다.</p>",
  others: {
    B: "최대 레플리카는 늘어날 수 있는 상한일 뿐, 새 레플리카가 기동·로딩을 마치는 시간은 그대로입니다.",
    C: "타임아웃을 줄이면 처리하지 못한 요청이 빨리 실패할 뿐 지연은 완화되지 않습니다.",
    D: "같은 엔드포인트의 모델 버전 수(트래픽 분할)는 스케일 아웃 소요 시간과 관계없습니다."
  },
  rules: [
    ["급증 시 스케일 아웃 대기 지연(예측 가능)", "최소 레플리카를 급증 수준으로 ↑"],
    ["유휴 비용 + 피크 대응(1세트 Q30)", "최소 작게·최대 크게 + 자동 스케일링"],
    ["저빈도 모델 다수의 유휴 비용(2세트 Q29)", "배포 리소스 풀 코호스트"],
    ["최대↑·타임아웃 단축·버전 추가", "기동 지연과 무관(오답)"]
  ],
  oneLine: "스케일 아웃은 레플리카 기동·모델 로딩에 시간이 걸리므로, 급증이 예상되면 최소 레플리카 수를 미리 올려 이미 떠 있는 용량으로 받는다(대신 유휴 비용 발생).",
  tip: "최소 vs 최대 레플리카: 최소 = 트래픽 0이어도 과금되는 상시 용량(기동 지연 흡수·가용성), 최대 = 비용 상한·피크 처리 한계. 요구가 “비용 절감”이면 최소를 낮추고(1세트 Q30), “급증 시 대기 지연”이면 최소를 올립니다. 급증 시각이 정해져 있으면 그 시간대만 최소를 올리는 운영도 있습니다."
},
{
  id: 232,
  title: "기존 서비스 메시·모니터링에 통합하려 자사 GKE에서 서빙 → 모델 아티팩트를 내보내 추론 서버와 컨테이너화해 워크로드로 배포",
  added: "2026-12-06",
  tags: ["GKE", "셀프 호스트", "추론 서버", "컨테이너", "TensorFlow Serving", "TorchServe", "서빙 방식 선택"],
  mine: "C",
  correct: "A",
  section: "4.1",
  freq: "high",
  freqNote: "시험 가이드 4.1이 서빙 서비스로 GKE를 직접 이름으로 들고 있고, CLAUDE.md 기준 high(엔드포인트 배포·커스텀 컨테이너)입니다. <b>관리형 vs 셀프 호스트(GKE)의 책임 범위</b>를 가져가면 됩니다.",
  question: {
    en: "ある企業が、モデルを自社の GKE クラスタ上でサービングしたいと考えています。理由は、既存のサービス メッシュと監視基盤に統合し、推論サービスを他のマイクロサービスと同じ運用体系に載せるためです。この方針で必要になる作業として正しいものはどれですか。",
    ko: "어떤 기업이, 모델을 자사 GKE 클러스터 위에서 서빙하고 싶다고 생각하고 있습니다. 이유는, 기존의 서비스 메시와 모니터링 기반에 통합해, 추론 서비스를 다른 마이크로서비스와 같은 운영 체계에 올리기 위해서입니다. 이 방침에서 필요해지는 작업으로 올바른 것은 무엇입니까?"
  },
  options: {
    A: { en: "モデル成果物をエクスポートし、推論サーバーをコンテナ化してワークロードとしてデプロイする", ko: "모델 아티팩트를 내보내고, 추론 서버를 컨테이너화해 워크로드로 배포한다" },
    B: { en: "モデルをマネージドなエンドポイントにデプロイし、GKE からその URL を呼び出す", ko: "모델을 관리형 엔드포인트에 배포하고, GKE에서 그 URL을 호출한다" },
    C: { en: "GKE のノードにモデル ファイルを配置するだけで自動的に推論 API が公開される", ko: "GKE 노드에 모델 파일을 배치하기만 하면 자동으로 추론 API가 공개된다" },
    D: { en: "BigQuery ML にモデルを登録し、GKE のアプリから SQL で呼び出す", ko: "BigQuery ML에 모델을 등록하고, GKE 앱에서 SQL로 호출한다" }
  },
  explanation: {
    A: { en: "正解です。セルフホストする場合は、モデルを取り出して推論サーバーとともにコンテナ化し、クラスタ上のワークロードとして自分で運用します。", ko: "정답입니다. 셀프 호스트하는 경우에는, 모델을 꺼내 추론 서버와 함께 컨테이너화하고, 클러스터 위의 워크로드로서 직접 운영합니다." },
    B: { en: "それはマネージド サービングを使う構成であり、GKE 上でサービングするという方針とは異なります。", ko: "그것은 관리형 서빙을 쓰는 구성이며, GKE 위에서 서빙한다는 방침과는 다릅니다." },
    C: { en: "ファイルを置くだけで API が公開される仕組みはありません。推論サーバーの実装とデプロイが必要です。", ko: "파일을 두기만 하면 API가 공개되는 구조는 없습니다. 추론 서버의 구현과 배포가 필요합니다." },
    D: { en: "オンラインの低レイテンシ推論を BigQuery 経由で行う構成であり、GKE 上でのサービングという方針を満たしません。", ko: "온라인 저지연 추론을 BigQuery 경유로 하는 구성이며, GKE 위에서의 서빙이라는 방침을 충족하지 않습니다." }
  },
  explanationAll: {
    en: "既存の Kubernetes 運用基盤に統合したいという理由でセルフホストを選ぶ場合は、モデル成果物をエクスポートし、推論サーバー（TensorFlow Serving や TorchServe、独自の HTTP サーバーなど）とともにコンテナ イメージを作り、Deployment と Service として GKE にデプロイします。スケーリングや監視、ロールアウトの制御も自前で構成することになり、マネージド サービングと比べて運用の自由度と引き換えに責任範囲が広がります。",
    ko: "기존 Kubernetes 운영 기반에 통합하고 싶다는 이유로 셀프 호스트를 고르는 경우에는, 모델 아티팩트를 내보내고, 추론 서버(TensorFlow Serving이나 TorchServe, 자체 HTTP 서버 등)와 함께 컨테이너 이미지를 만들어, Deployment와 Service로서 GKE에 배포합니다. 스케일링이나 모니터링, 롤아웃 제어도 직접 구성하게 되어, 관리형 서빙과 비교해 운영의 자유도와 맞바꿔 책임 범위가 넓어집니다."
  },
  refs: [],
  keywords: [
    ["自社の GKE クラスタ上でサービング", "<mark>셀프 호스트</mark>", "B·D 제외(관리형·BigQuery)"],
    ["既存のサービス メッシュと監視基盤に統合", "K8s 운영 체계에 맞춤 → 직접 운영", "—"],
    ["モデル ファイルを配置するだけで自動的に", "그런 기능 없음, 추론 서버 필요", "C 제외"],
    ["推論サーバーをコンテナ化してワークロードとして", "내보내기 → 컨테이너화 → Deployment·Service", "A가 정답"]
  ],
  keywordNote: "일본어 표기: セルフホスト = self-host, サービス メッシュ = service mesh(Cloud Service Mesh), 監視基盤 = 모니터링 기반, モデル成果物 = model artifact(모델 아티팩트), 推論サーバー = inference server, コンテナ化 = 컨테이너화, ワークロード = workload, マネージド サービング = 관리형 서빙, 責任範囲 = 책임 범위.",
  whyWrong: "<p>C(노드에 모델 파일을 두면 자동으로 API 공개)를 고른 것은 관리형 엔드포인트처럼 “모델만 올리면 서빙된다”는 경험을 GKE에도 기대했기 때문일 것입니다. 하지만 GKE는 <b>컨테이너 실행 기반</b>일 뿐이라 모델 파일을 해석해 HTTP로 응답해 주는 기능이 없습니다. 요청을 받아 모델을 로드·예측하는 <mark>추론 서버</mark>(TensorFlow Serving·TorchServe 등)를 직접 컨테이너로 만들어 띄워야 합니다.</p>\n<p>보기에 <b>“だけで自動的に”</b>(~하기만 하면 자동으로)가 붙은 것은 대표적인 오답 신호입니다.</p>",
  whyRight: "<p>요건은 <b>자사 GKE에서 서빙</b>(기존 서비스 메시·모니터링에 통합) = <mark>셀프 호스트</mark>입니다. 관리형 엔드포인트가 해 주던 일을 모두 직접 해야 합니다.</p>\n<pre><code>1. 모델 아티팩트 내보내기(SavedModel, model.mar 등 → Cloud Storage)\n2. 추론 서버 + 모델로 컨테이너 이미지 빌드\n   (TensorFlow Serving / TorchServe / 자체 HTTP 서버)\n3. Artifact Registry에 푸시\n4. GKE에 Deployment(레플리카) + Service(엔드포인트)로 배포\n5. 스케일링(HPA)·모니터링·롤아웃도 직접 구성</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>방식</th><th>누가 운영</th><th>선택 기준</th></tr></thead><tbody>\n<tr><td>관리형 엔드포인트(Agent Platform Inference)</td><td>Google(스케일링·모니터링 내장)</td><td>운영 부담 최소</td></tr>\n<tr><td><b>GKE 셀프 호스트</b></td><td>자사(자유도↑·책임↑)</td><td>기존 K8s 운영 체계·서비스 메시 통합, 세밀한 제어</td></tr>\n<tr><td>BigQuery ML <code>ML.PREDICT</code></td><td>Google</td><td>SQL 배치·분석용(온라인 저지연 아님)</td></tr>\n</tbody></table></div>",
  others: {
    B: "관리형 엔드포인트(Agent Platform Inference)를 쓰는 구성이라 “GKE에서 서빙”이라는 방침과 다릅니다.",
    C: "노드에 파일을 두기만 하면 API가 생기는 기능은 없습니다. 추론 서버 구현·배포가 필요합니다.",
    D: "BigQuery ML <code>ML.PREDICT</code>는 SQL 배치·분석용이라 온라인 저지연 추론이 아니고, GKE 서빙 방침도 충족하지 않습니다."
  },
  rules: [
    ["기존 K8s·서비스 메시·모니터링 통합", "GKE 셀프 호스트(추론 서버 컨테이너화 + Deployment·Service)"],
    ["운영 부담 최소", "관리형 엔드포인트"],
    ["“~하기만 하면 자동으로”", "오답 신호"],
    ["온라인 저지연을 BigQuery 경유", "부적합(오답)"]
  ],
  oneLine: "GKE에서 셀프 호스트하려면 모델 아티팩트를 내보내 TensorFlow Serving·TorchServe 같은 추론 서버와 함께 컨테이너화하고 Deployment·Service로 배포하며, 스케일링·모니터링도 직접 맡는다.",
  tip: "관리형 엔드포인트가 대신해 주는 것 = 추론 서버·스케일링·헬스 체크·모니터링·트래픽 분할. GKE 셀프 호스트는 이걸 전부 직접(HPA, Prometheus, 서비스 메시 등) 합니다. 이유가 “기존 K8s 운영 체계에 통합”이면 GKE, “운영 최소”면 관리형. 1세트 Q26·Q35(사전 빌드 vs 커스텀 컨테이너)와 함께 보세요."
},
{
  id: 233,
  title: "GPU 이미지 인식 엔드포인트(요청당 처리 시간 일정)의 자동 스케일링 지표 → 가속기 사용률(듀티 사이클)",
  added: "2026-12-06",
  guess: true,
  tags: ["자동 스케일링", "GPU", "듀티 사이클", "엔드포인트", "스케일링 지표"],
  mine: "C",
  correct: "C",
  section: "4.2",
  freq: "mid",
  freqNote: "4.2 엔드포인트 확장의 세부 설정(스케일링 지표)이라 mid로 봤습니다. <b>“병목 자원을 지표로”: GPU → 듀티 사이클, CPU → CPU 사용률, 대기열 → 요청 수</b>만 가져가면 됩니다.",
  question: {
    en: "推論エンドポイントの自動スケーリングを構成します。ワークロードは GPU を使う画像認識で、リクエストあたりの処理時間はほぼ一定です。スケーリングの判断に用いる指標として最も適したものはどれですか。",
    ko: "추론 엔드포인트의 자동 스케일링을 구성합니다. 워크로드는 GPU를 쓰는 이미지 인식이고, 요청당 처리 시간은 거의 일정합니다. 스케일링 판단에 쓰는 지표로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "ノードのディスク使用率を指標にする", ko: "노드의 디스크 사용률을 지표로 한다" },
    B: { en: "モデルのファイル サイズを指標にする", ko: "모델의 파일 크기를 지표로 한다" },
    C: { en: "アクセラレータの使用率（デューティ サイクル）を指標にする", ko: "가속기 사용률(듀티 사이클)을 지표로 한다" },
    D: { en: "エンドポイントに登録されたモデルとバージョンの合計数を指標にする", ko: "엔드포인트에 등록된 모델과 버전의 합계 수를 지표로 한다" }
  },
  explanation: {
    A: { en: "ストレージの消費量は推論の負荷を表さず、スケーリングの判断材料になりません。", ko: "스토리지 소비량은 추론 부하를 나타내지 않아, 스케일링 판단 재료가 되지 않습니다." },
    B: { en: "静的な属性であり、実行時の負荷とは無関係です。", ko: "정적인 속성이며, 실행 시 부하와는 무관합니다." },
    C: { en: "正解です。GPU で処理するワークロードでは、実際のボトルネックであるアクセラレータの稼働状況がスケーリングの判断材料として最も適切です。", ko: "정답입니다. GPU로 처리하는 워크로드에서는, 실제 병목인 가속기의 가동 상황이 스케일링 판단 재료로 가장 적절합니다." },
    D: { en: "構成上の情報であって、実際のトラフィック量や資源の逼迫を示すものではありません。", ko: "구성상의 정보이지, 실제 트래픽 양이나 자원의 압박을 나타내는 것이 아닙니다." }
  },
  explanationAll: {
    en: "自動スケーリングは、実際のボトルネックを表す指標に基づいて判断するのが原則です。GPU で推論を行うワークロードでは、アクセラレータの使用率（デューティ サイクル）が負荷を最もよく表します。CPU で処理するワークロードでは CPU 使用率が、リクエストの待ち行列が支配的な場合はレプリカあたりのリクエスト数が適します。ディスク使用率やモデル数は負荷を表しません。",
    ko: "자동 스케일링은, 실제 병목을 나타내는 지표에 기반해 판단하는 것이 원칙입니다. GPU로 추론을 하는 워크로드에서는, 가속기 사용률(듀티 사이클)이 부하를 가장 잘 나타냅니다. CPU로 처리하는 워크로드에서는 CPU 사용률이, 요청 대기열이 지배적인 경우에는 레플리카당 요청 수가 적합합니다. 디스크 사용률이나 모델 수는 부하를 나타내지 않습니다."
  },
  refs: [],
  keywords: [
    ["GPU を使う画像認識", "병목 = GPU", "—"],
    ["処理時間はほぼ一定", "요청↑ ∝ GPU 가동률↑ → 깨끗한 신호", "—"],
    ["ディスク使用率・ファイル サイズ・モデル数", "부하를 나타내지 않음(정적·구성 정보)", "A·B·D 제외"],
    ["アクセラレータの使用率（デューティ サイクル）", "<mark>병목 자원의 가동률</mark>", "C가 정답"]
  ],
  keywordNote: "일본어 표기: デューティ サイクル = duty cycle(듀티 사이클, 가동 시간 비율), アクセラレータの使用率 = 가속기 사용률, ボトルネック = 병목, 待ち行列 = 대기열(queue), 逼迫 = 압박·부족, 指標 = 지표, 静的な属性 = 정적 속성.",
  whyWrong: "",
  whyRight: "<p>원칙: 자동 스케일링 지표는 <b>실제 병목</b>을 나타내야 합니다. GPU 이미지 인식이면 병목은 GPU이므로 <mark>가속기 사용률(듀티 사이클)</mark>이 부하를 가장 잘 나타냅니다. 처리 시간이 거의 일정하다 = 요청이 늘면 GPU 가동률이 그대로 비례해 오르므로 신호로 깨끗합니다.</p>\n<p><b>듀티 사이클(duty cycle)</b>: 일정 시간 중 GPU가 실제로 계산하고 있던 시간의 비율(예: 70% = 10초 중 7초 가동). 목표값(예: 60%)을 넘으면 레플리카를 늘립니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>워크로드</th><th>스케일링 지표</th></tr></thead><tbody>\n<tr><td>GPU 추론(이미지·딥러닝)</td><td><b>가속기 듀티 사이클</b></td></tr>\n<tr><td>CPU 추론(트리·선형 모델)</td><td>CPU 사용률</td></tr>\n<tr><td>요청 대기열이 지배적</td><td>레플리카당 요청 수</td></tr>\n<tr><td>디스크 사용률·모델 파일 크기·모델 수</td><td>부하가 아님(오답)</td></tr>\n</tbody></table></div>",
  others: {
    A: "디스크 사용률은 저장 공간 소비량이라 추론 부하를 나타내지 않습니다.",
    B: "모델 파일 크기는 바뀌지 않는 정적 속성이라 실행 중 부하와 무관합니다.",
    D: "모델·버전 수는 구성 정보일 뿐 트래픽 양이나 자원 압박을 나타내지 않습니다."
  },
  rules: [
    ["GPU 추론 워크로드", "가속기 듀티 사이클"],
    ["CPU 추론 워크로드", "CPU 사용률"],
    ["요청 대기열이 지배적", "레플리카당 요청 수"],
    ["디스크·파일 크기·모델 수", "부하 아님(오답)"]
  ],
  oneLine: "자동 스케일링 지표는 실제 병목을 나타내야 하므로, GPU 이미지 인식이면 가속기 사용률(듀티 사이클)을 쓴다.",
  tip: "Agent Platform Inference 자동 스케일링 지표: CPU 사용률, GPU 듀티 사이클, 레플리카당 요청 수 등을 목표값으로 지정합니다. GPU 워크로드에서 CPU 사용률만 보면 GPU가 꽉 차도 스케일 아웃이 안 될 수 있습니다. 1세트 Q30(자동 스케일링 최소·최대)·2세트 Q31(최소 레플리카↑)과 같은 행에 있습니다."
},
{
  id: 234,
  title: "작은 요청이 대량인 온라인 추론의 처리량 향상(2개) → 요청을 묶어 1회 추론(배칭) + 레플리카 수 증가",
  added: "2026-12-06",
  tags: ["처리량", "배칭", "레플리카", "수평 확장", "온라인 추론", "지연 vs 처리량"],
  mine: "BD",
  correct: "BC",
  section: "4.2",
  freq: "high",
  freqNote: "시험 가이드 4.2 “スループットに基づいたサービング バックエンドのスケーリング” 그 자체이고 CLAUDE.md 기준 high입니다. <b>지연과 처리량의 구분, 처리량 대책 = 배칭 + 수평 확장</b>을 가져가면 됩니다.",
  question: {
    en: "ML チームがオンライン推論のスループットを高めたいと考えています。クライアントからは大量の小さなリクエストが届いており、1 件あたりの計算量は小さいです。有効な対策として適切なものを 2 つ選んでください。",
    ko: "ML 팀이 온라인 추론의 처리량을 높이고 싶다고 생각하고 있습니다. 클라이언트로부터는 대량의 작은 요청이 도착하고 있고, 1건당 계산량은 작습니다. 유효한 대책으로 적절한 것을 2개 고르십시오."
  },
  options: {
    A: { en: "各リクエストの入力データ量を増やして情報量を高める", ko: "각 요청의 입력 데이터 양을 늘려 정보량을 높인다" },
    B: { en: "複数のリクエストをまとめて 1 回の推論として処理し、アクセラレータの並列性を活かす", ko: "여러 요청을 묶어 1회의 추론으로 처리해, 가속기의 병렬성을 살린다" },
    C: { en: "レプリカ数を増やし、リクエストを複数のレプリカへ分散させる", ko: "레플리카 수를 늘려, 요청을 여러 레플리카로 분산시킨다" },
    D: { en: "モデルのパラメータ数を増やして表現力を高める", ko: "모델의 파라미터 수를 늘려 표현력을 높인다" },
    E: { en: "リクエストのタイムアウトを長く設定する", ko: "요청의 타임아웃을 길게 설정한다" }
  },
  explanation: {
    A: { en: "1 件あたりの計算量が増え、スループットはむしろ低下します。", ko: "1건당 계산량이 늘어, 처리량은 오히려 저하됩니다." },
    B: { en: "正解です。小さなリクエストを束ねて処理すると、1 件あたりのオーバーヘッドが下がりアクセラレータの利用効率が上がります。", ko: "정답입니다. 작은 요청을 묶어 처리하면, 1건당 오버헤드가 내려가고 가속기 이용 효율이 올라갑니다." },
    C: { en: "正解です。処理主体を増やすことで、単位時間あたりに処理できるリクエスト数を線形に近い形で増やせます。", ko: "정답입니다. 처리 주체를 늘림으로써, 단위 시간당 처리할 수 있는 요청 수를 선형에 가까운 형태로 늘릴 수 있습니다." },
    D: { en: "モデルを大きくすると推論の計算量が増え、スループットが下がります。", ko: "모델을 크게 하면 추론 계산량이 늘어, 처리량이 내려갑니다." },
    E: { en: "失敗するまでの猶予が延びるだけで、単位時間あたりの処理能力は変わりません。", ko: "실패할 때까지의 유예가 늘어날 뿐이고, 단위 시간당 처리 능력은 변하지 않습니다." }
  },
  explanationAll: {
    en: "小さなリクエストが大量に届くワークロードでは、リクエストを束ねて 1 回の推論として処理することで、呼び出しごとの固定オーバーヘッドを減らしアクセラレータの並列性を活用できます（ただし束ねる待ち時間の分だけレイテンシは増えるためトレードオフの調整が必要です）。あわせてレプリカ数を増やして水平にスケールさせれば、スループットをさらに高められます。モデルや入力を大きくする選択肢はいずれも計算量を増やす方向です。",
    ko: "작은 요청이 대량으로 도착하는 워크로드에서는, 요청을 묶어 1회의 추론으로 처리함으로써, 호출마다의 고정 오버헤드를 줄이고 가속기의 병렬성을 활용할 수 있습니다(단 묶는 대기 시간만큼 지연 시간은 늘어나므로 트레이드오프 조정이 필요합니다). 아울러 레플리카 수를 늘려 수평으로 스케일시키면, 처리량을 더욱 높일 수 있습니다. 모델이나 입력을 크게 하는 선택지는 모두 계산량을 늘리는 방향입니다."
  },
  refs: [],
  keywords: [
    ["スループットを高めたい", "목표 = 초당 처리 건수(지연 아님)", "—"],
    ["大量の小さなリクエスト・計算量は小さい", "호출마다 고정 오버헤드가 지배 → <mark>묶기</mark>", "B가 정답"],
    ["レプリカ数を増やし分散", "<mark>수평 확장</mark> → 처리량 거의 선형↑", "C가 정답"],
    ["入力データ量・パラメータ数を増やす", "1건 계산량↑ → 처리량↓", "A·D 제외"],
    ["タイムアウトを長く", "처리 능력 불변", "E 제외"]
  ],
  keywordNote: "일본어 표기: スループット = throughput(처리량), 並列性 = 병렬성, 束ねる / まとめて処理 = 묶어 처리(batching), オーバーヘッド = 오버헤드, 水平にスケール = 수평 확장, 単位時間あたり = 단위 시간당, パラメータ数 = 파라미터 수, 表現力 = 표현력, トレードオフ = 트레이드오프.",
  whyWrong: "<p>B(요청 묶기)는 맞혔지만 C 대신 D(파라미터 수 증가)를 골랐습니다. D는 “표현력을 높인다”가 좋은 말처럼 들리지만, 질문은 <b>처리량(스루풋)</b>이지 정확도가 아닙니다. 모델이 커지면 요청 1건의 계산량이 늘어 <mark>단위 시간당 처리 건수는 오히려 줄어듭니다</mark>.</p>\n<p>C(레플리카 증가)를 놓친 것은 2세트 Q30·Q31에서 “레플리카↑는 지연 대책이 아니다”를 연달아 본 영향일 수 있습니다. 구분: 레플리카↑는 <b>지연(1건이 얼마나 빨리)</b>은 못 줄여도 <b>처리량(초당 몇 건)</b>은 늘립니다. 이번 질문은 처리량이므로 C가 정답입니다.</p>",
  whyRight: "<p>목표는 <b>처리량</b>(단위 시간당 처리 건수)이고, 상황은 <b>작은 요청이 대량</b>입니다.</p>\n<ul><li><b>B 요청 묶기(배칭)</b>: 작은 요청을 하나씩 처리하면 호출마다 고정 오버헤드(전송·전처리·GPU 커널 기동)가 붙고 GPU 병렬성이 놀게 됩니다. 묶어서 1회 추론하면 <mark>1건당 오버헤드↓·가속기 이용 효율↑</mark>. 대가: 묶는 대기 시간만큼 지연↑(트레이드오프).</li>\n<li><b>C 레플리카 증가</b>: 처리 주체를 늘려 <mark>수평 확장</mark> → 처리량이 거의 선형으로 증가.</li></ul>\n<div class=\"tbl\"><table><thead><tr><th>대책</th><th>지연(1건 응답 시간)</th><th>처리량(초당 건수)</th></tr></thead><tbody>\n<tr><td>요청 묶기</td><td>약간↑(대기)</td><td><b>↑</b></td></tr>\n<tr><td>레플리카↑</td><td>그대로(큐잉 해소 시만↓)</td><td><b>↑</b></td></tr>\n<tr><td>모델·입력 크게</td><td>↑</td><td>↓</td></tr>\n<tr><td>타임아웃 연장</td><td>—</td><td>그대로</td></tr>\n</tbody></table></div>",
  others: {
    A: "요청 1건의 입력을 늘리면 계산량이 늘어 처리량이 오히려 떨어집니다.",
    D: "파라미터 수를 늘리면 추론 계산량이 늘어 처리량이 떨어집니다. “표현력”은 정확도 이야기라 질문(처리량)과 어긋납니다.",
    E: "타임아웃 연장은 실패까지의 유예만 늘릴 뿐 단위 시간당 처리 능력은 그대로입니다."
  },
  rules: [
    ["작은 요청 대량 + 처리량↑", "요청 묶기(배칭) + 레플리카↑"],
    ["먼 클라이언트 지연(2세트 Q30)", "가까운 리전 배포(레플리카↑는 무효)"],
    ["1건 지연 단축(계산)", "GPU·양자화(1세트 Q34)"],
    ["모델·입력 키우기, 타임아웃 연장", "처리량에 역효과·무관(오답)"]
  ],
  oneLine: "작은 요청이 많을 때 처리량을 올리려면 요청을 묶어 1회 추론으로 처리해 가속기 병렬성을 살리고, 레플리카를 늘려 수평 확장한다(모델·입력 확대는 역효과).",
  tip: "<b>지연 vs 처리량</b>을 먼저 구분하세요. 지연(1건이 얼마나 빨리) 대책 = 가까운 리전·GPU·양자화·최소 레플리카↑, 처리량(초당 몇 건) 대책 = 배칭·레플리카↑(수평 확장). 레플리카↑는 지연 문제에선 대개 오답, 처리량 문제에선 정답입니다. 배칭은 처리량↑ 대신 지연↑ 트레이드오프가 있습니다."
},
{
  id: 235,
  title: "프로덕션 엔드포인트의 신 모델 결함, 다운타임 최소로 직전 버전 복귀 → 배포된 채인 구 버전으로 트래픽 배분 100% 되돌리기",
  added: "2026-12-06",
  tags: ["롤백", "트래픽 분할", "엔드포인트", "Model Registry", "다운타임", "롤아웃"],
  mine: "D",
  correct: "D",
  section: "4.1",
  freq: "high",
  freqNote: "시험 가이드 4.1 “モデル ロールアウト戦略”에 해당하고 CLAUDE.md 기준 high(롤아웃 A/B·카나리)입니다. <b>“구 버전을 배포한 채 남김 → 배분만 변경”</b>이 즉시 롤백의 표준 답입니다.",
  question: {
    en: "本番の Agent Platform Endpoints にデプロイしたモデルに不具合が見つかり、直前のバージョンへ即座に戻す必要があります。ダウンタイムを最小にする対応として最も適したものはどれですか。",
    ko: "프로덕션 Agent Platform Endpoints에 배포한 모델에 결함이 발견되어, 직전 버전으로 즉시 되돌려야 합니다. 다운타임을 최소로 하는 대응으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "エンドポイントを削除し、旧バージョンのモデルで新しいエンドポイントを作成して接続先を変更する", ko: "엔드포인트를 삭제하고, 구 버전 모델로 새 엔드포인트를 만들어 접속 대상을 변경한다" },
    B: { en: "旧バージョンのモデルを再トレーニングしてからデプロイする", ko: "구 버전 모델을 재학습한 뒤 배포한다" },
    C: { en: "新バージョンのモデルを削除してから旧バージョンをアップロードし直す", ko: "새 버전 모델을 삭제한 뒤 구 버전을 다시 업로드한다" },
    D: { en: "エンドポイントのトラフィック配分を、既にデプロイ済みの旧バージョンへ 100% 戻す", ko: "엔드포인트의 트래픽 배분을, 이미 배포되어 있는 구 버전으로 100% 되돌린다" }
  },
  explanation: {
    A: { en: "再作成とデプロイに時間がかかり、その間サービスが停止します。クライアント側の設定変更も必要になります。", ko: "재작성과 배포에 시간이 걸려, 그동안 서비스가 정지됩니다. 클라이언트 측 설정 변경도 필요해집니다." },
    B: { en: "再トレーニングには長い時間がかかり、緊急の切り戻し手段になりません。", ko: "재학습에는 긴 시간이 걸려, 긴급 롤백 수단이 되지 않습니다." },
    C: { en: "アップロードとデプロイの時間だけサービスが停止し、切り戻しが遅れます。", ko: "업로드와 배포 시간만큼 서비스가 정지되어, 롤백이 늦어집니다." },
    D: { en: "正解です。旧バージョンがエンドポイントに残っていれば、トラフィックの配分を変更するだけで即座に切り戻せます。", ko: "정답입니다. 구 버전이 엔드포인트에 남아 있으면, 트래픽 배분을 변경하는 것만으로 즉시 롤백할 수 있습니다." }
  },
  explanationAll: {
    en: "切り戻しを高速に行うための前提は、旧バージョンをエンドポイントにデプロイしたまま残しておくことです。この状態であればトラフィック配分の変更だけで瞬時に旧バージョンへ戻せ、ダウンタイムがほぼ発生しません。Agent Platform Endpoints は 1 つのエンドポイントに複数のモデルをデプロイして配分を指定できるため、Model Registry で管理している旧バージョンを残しておけば、この配分の更新だけで切り戻しが完了します。エンドポイントの再作成やモデルの再アップロードは時間がかかるため、緊急時の手段としては不適切です。",
    ko: "롤백을 고속으로 하기 위한 전제는, 구 버전을 엔드포인트에 배포한 채로 남겨 두는 것입니다. 이 상태라면 트래픽 배분 변경만으로 순식간에 구 버전으로 되돌릴 수 있어, 다운타임이 거의 발생하지 않습니다. Agent Platform Endpoints는 1개의 엔드포인트에 여러 모델을 배포해 배분을 지정할 수 있으므로, Model Registry에서 관리하고 있는 구 버전을 남겨 두면, 이 배분 갱신만으로 롤백이 완료됩니다. 엔드포인트 재작성이나 모델 재업로드는 시간이 걸리므로, 긴급 시 수단으로는 부적절합니다."
  },
  refs: [],
  keywords: [
    ["直前のバージョンへ即座に戻す", "긴급 롤백 → 시간 드는 작업 제외", "B 제외(재학습)"],
    ["ダウンタイムを最小", "삭제·재작성·재업로드는 정지 발생", "A·C 제외"],
    ["既にデプロイ済みの旧バージョン", "구 버전이 엔드포인트에 남아 있음이 전제", "—"],
    ["トラフィック配分を 100% 戻す", "<mark>배분 변경만으로 즉시</mark>", "D가 정답"]
  ],
  keywordNote: "일본어 표기: 切り戻し = rollback(롤백), トラフィック配分 = traffic split(트래픽 배분, 1세트 Q27 표기 トラフィック分割), ダウンタイム = 다운타임, 不具合 = 결함·버그, 直前のバージョン = 직전 버전, デプロイ済み = 배포 완료, 再アップロード = 재업로드, 接続先 = 접속 대상.",
  whyWrong: "",
  whyRight: "<p>전제: 구 버전을 <b>엔드포인트에 배포한 채로 남겨 둔다</b>. 그러면 엔드포인트의 <mark>트래픽 배분(traffic split)</mark>만 <code>신 0% / 구 100%</code>로 바꾸면 즉시 롤백되고, 엔드포인트 URL도 그대로라 클라이언트 변경도 없습니다.</p>\n<pre><code>롤아웃 중: 엔드포인트 ─┬ 구 모델(v1) 90%\n                      └ 신 모델(v2) 10%   ← 카나리\n결함 발견: 엔드포인트 ─┬ v1 100%            ← 배분 변경만(수 초)\n                      └ v2 0%  (나중에 배포 해제)</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>방법</th><th>소요</th><th>다운타임</th></tr></thead><tbody>\n<tr><td><b>트래픽 배분 변경(D)</b></td><td>즉시</td><td>거의 없음</td></tr>\n<tr><td>새 엔드포인트 생성(A)</td><td>생성·배포 수 분~</td><td>있음 + 클라이언트 URL 변경</td></tr>\n<tr><td>재업로드(C)</td><td>업로드·배포 시간</td><td>있음</td></tr>\n<tr><td>재학습(B)</td><td>수 시간~</td><td>긴급 수단 아님</td></tr>\n</tbody></table></div>",
  others: {
    A: "엔드포인트 재작성·배포 동안 서비스가 멈추고, 엔드포인트 URL이 바뀌어 클라이언트 설정도 고쳐야 합니다.",
    B: "재학습은 시간이 오래 걸려 긴급 롤백 수단이 아닙니다. 구 버전 모델은 이미 Model Registry에 있습니다.",
    C: "신 버전을 먼저 지우고 다시 업로드·배포하면 그 시간만큼 서비스가 멈춥니다."
  },
  rules: [
    ["긴급 롤백 + 다운타임 최소", "배포된 구 버전으로 트래픽 배분 100%"],
    ["신 모델을 프로덕션 트래픽으로 검증(1세트 Q27)", "같은 엔드포인트 + 트래픽 분할(카나리)"],
    ["엔드포인트 재작성·재업로드·재학습", "시간·정지 발생(오답)"]
  ],
  oneLine: "구 버전을 엔드포인트에 배포한 채 남겨 두면, 결함 시 트래픽 배분만 구 버전 100%로 바꿔 다운타임 없이 즉시 롤백할 수 있다.",
  tip: "즉시 롤백의 전제는 “구 버전을 바로 배포 해제하지 않는 것”입니다. 카나리로 신 버전을 100%까지 올린 뒤에도 안정이 확인될 때까지 구 버전을 0%로 남겨 두면 롤백이 배분 변경 한 번으로 끝납니다(대신 구 버전 레플리카 비용). 1세트 Q27(롤아웃)과 짝입니다."
},
{
  id: 236,
  title: "재학습 파이프라인 끝에서 프로덕션 반영을 자동 판단, 열화 모델 절대 금지 → 같은 테스트 데이터로 현행 모델과 비교해 웃돌 때만 배포(조건 분기)",
  added: "2026-12-07",
  tags: ["Agent Platform Pipelines", "모델 검증", "조건 분기", "CT", "품질 게이트", "Model Registry"],
  mine: "B",
  correct: "B",
  section: "5.1",
  freq: "high",
  freqNote: "시험 가이드 5.1 “データとモデルの検証”·5.2 CT에 해당하고 CLAUDE.md 기준 high(Pipelines·CI/CD/CT·재학습)입니다. <b>학습 → 평가(현행과 비교) → 조건부 배포</b>는 CT 파이프라인의 정석입니다.",
  question: {
    en: "Agent Platform Pipelines で実行している再トレーニング パイプラインの最後に、新しいモデルを本番へ反映するかどうかを自動で判断させたいと考えています。品質が下がったモデルが本番に出ることは絶対に避けたいです。パイプラインに組み込むべきステップはどれですか。",
    ko: "Agent Platform Pipelines에서 실행하고 있는 재학습 파이프라인의 마지막에, 새 모델을 프로덕션에 반영할지 여부를 자동으로 판단하게 하고 싶다고 생각하고 있습니다. 품질이 떨어진 모델이 프로덕션에 나가는 것은 절대로 피하고 싶습니다. 파이프라인에 넣어야 할 단계는 무엇입니까?"
  },
  options: {
    A: { en: "トレーニング ジョブが正常終了したら無条件で本番へデプロイする", ko: "학습 작업이 정상 종료되면 무조건 프로덕션에 배포한다" },
    B: { en: "新モデルの指標を現行モデルと同じテスト データで比較し、上回る場合のみデプロイする", ko: "새 모델의 지표를 현행 모델과 같은 테스트 데이터로 비교해, 웃도는 경우에만 배포한다" },
    C: { en: "新モデルを本番へデプロイしてから、指標を見て問題があれば切り戻す", ko: "새 모델을 프로덕션에 배포한 뒤, 지표를 보고 문제가 있으면 롤백한다" },
    D: { en: "評価ステップは設けず、デプロイの翌日に担当者が本番の指標ダッシュボードを目視で確認する", ko: "평가 단계는 두지 않고, 배포 다음 날 담당자가 프로덕션 지표 대시보드를 눈으로 확인한다" }
  },
  explanation: {
    A: { en: "学習が完走したことは品質の保証になりません。劣化したモデルがそのまま本番へ出てしまいます。", ko: "학습이 완주한 것은 품질 보증이 되지 않습니다. 열화된 모델이 그대로 프로덕션에 나가 버립니다." },
    B: { en: "正解です。共通のテスト データで現行モデルと比較し、基準を満たした場合にのみ次のステップへ進める条件分岐が品質のゲートになります。", ko: "정답입니다. 공통 테스트 데이터로 현행 모델과 비교해, 기준을 충족한 경우에만 다음 단계로 진행하는 조건 분기가 품질 게이트가 됩니다." },
    C: { en: "劣化したモデルが一度は本番トラフィックに触れることになり、絶対に避けたいという要件に反します。", ko: "열화된 모델이 한 번은 프로덕션 트래픽에 닿게 되어, 절대로 피하고 싶다는 요건에 반합니다." },
    D: { en: "自動化のゲートが存在せず、確認までの間に品質の低いモデルが稼働してしまいます。", ko: "자동화 게이트가 존재하지 않아, 확인까지의 사이에 품질이 낮은 모델이 가동되어 버립니다." }
  },
  explanationAll: {
    en: "継続的トレーニングのパイプラインでは、トレーニングとデプロイの間にモデル検証のステップを置くのが定石です。新しいモデルを現行の本番モデルと同一のテスト データで評価し、指標が基準を満たす、あるいは現行を上回る場合にのみデプロイのステップへ進む条件分岐を入れます。Agent Platform Pipelines では評価結果に応じて後続のタスクを実行できるため、基準を満たしたモデルだけを Model Registry に登録して Endpoints へデプロイする流れを 1 本のパイプラインで表現できます。これにより劣化したモデルが本番に出ることを構造的に防げます。",
    ko: "지속적 학습 파이프라인에서는, 학습과 배포 사이에 모델 검증 단계를 두는 것이 정석입니다. 새 모델을 현행 프로덕션 모델과 동일한 테스트 데이터로 평가해, 지표가 기준을 충족하거나 혹은 현행을 웃도는 경우에만 배포 단계로 진행하는 조건 분기를 넣습니다. Agent Platform Pipelines에서는 평가 결과에 따라 후속 태스크를 실행할 수 있으므로, 기준을 충족한 모델만 Model Registry에 등록해 Endpoints에 배포하는 흐름을 1개의 파이프라인으로 표현할 수 있습니다. 이로써 열화된 모델이 프로덕션에 나가는 것을 구조적으로 막을 수 있습니다."
  },
  refs: [],
  keywords: [
    ["自動で判断", "사람 확인 X → 파이프라인 안의 자동 게이트", "D 제외(다음 날 육안)"],
    ["品質が下がったモデルが本番に出ることは絶対に避けたい", "배포 <b>전</b>에 걸러야 함", "A·C 제외(무조건·배포 후 롤백)"],
    ["現行モデルと同じテスト データで比較", "공정한 비교 기준", "—"],
    ["上回る場合のみデプロイ", "<mark>조건 분기 = 품질 게이트</mark>", "B가 정답"]
  ],
  keywordNote: "일본어 표기: 条件分岐 = conditional branch(조건 분기), モデル検証 = model validation, 現行モデル = 현행(챔피언) 모델, 品質のゲート = 품질 게이트, 継続的トレーニング = CT(Continuous Training, 지속적 학습), 劣化 = 열화, 目視 = 육안, 正常終了 = 정상 종료, 無条件 = 무조건, 定石 = 정석.",
  whyWrong: "",
  whyRight: "<p>요건은 <b>자동 판단</b> + 열화 모델이 <b>한 번도</b> 프로덕션에 나가지 않을 것. 그러려면 학습과 배포 사이에 <mark>모델 검증 게이트</mark>를 둡니다: 새 모델과 현행 모델을 <b>같은 테스트 데이터</b>로 평가해 <mark>현행 이상일 때만 배포 단계로 진행하는 조건 분기</mark>.</p>\n<pre><code>데이터 검증 → 학습 → 평가(신 vs 현행, 같은 테스트 데이터)\n                         │\n                 dsl.If(신 지표 &gt; 현행 지표)   # KFP 조건 분기(옛 dsl.Condition)\n                         ├ 참: Model Registry 등록 → Endpoints 배포\n                         └ 거짓: 종료(현행 유지)</code></pre>\n<p>“같은 테스트 데이터”가 중요합니다. 데이터가 다르면 지표 차이가 모델 차이인지 데이터 차이인지 알 수 없습니다.</p>",
  others: {
    A: "학습이 끝까지 돌았다는 것은 품질 보증이 아닙니다. 열화 모델이 그대로 프로덕션에 나갑니다.",
    C: "배포 후 롤백(2세트 Q35)은 빠르긴 해도 열화 모델이 한 번은 프로덕션 트래픽을 받으므로 “절대 피한다”에 어긋납니다.",
    D: "자동 게이트가 없고, 다음 날 확인할 때까지 품질 낮은 모델이 가동됩니다."
  },
  rules: [
    ["열화 모델 프로덕션 반영 절대 금지 + 자동", "학습 후 현행과 비교 평가 → 조건 분기로 배포"],
    ["학습 전 데이터 이상 차단(1세트 Q42)", "데이터 검증(스키마·통계)"],
    ["배포 후 문제 발생 시 즉시 복귀(2세트 Q35)", "트래픽 배분 롤백"],
    ["무조건 배포·배포 후 확인·육안 확인", "게이트 없음(오답)"]
  ],
  oneLine: "재학습 파이프라인은 학습과 배포 사이에 모델 검증 단계를 두고, 같은 테스트 데이터로 현행 모델보다 나을 때만 Model Registry 등록·배포로 진행하는 조건 분기를 넣는다.",
  tip: "CT 파이프라인 두 개의 게이트: ① 학습 <b>전</b> 데이터 검증(스키마·분포, 1세트 Q42) ② 학습 <b>후</b> 모델 검증(현행 대비, 이번 문제). KFP에서는 <code>dsl.If</code>(옛 <code>dsl.Condition</code>)로 분기합니다. “배포 후 지표 보고 롤백”은 사후 대응이라 “절대 피한다” 요건에선 오답입니다."
},
{
  id: 237,
  title: "여러 프로젝트에서 같은 전처리·학습 절차를 경로·하이퍼파라미터만 바꿔 재사용 → 파이프라인을 파라미터화해 컴파일, 실행 시 값 전달(템플릿)",
  added: "2026-12-07",
  guess: true,
  tags: ["Agent Platform Pipelines", "파이프라인 파라미터", "템플릿", "재사용", "Artifact Registry", "KFP"],
  mine: "A",
  correct: "A",
  section: "5.1",
  freq: "high",
  freqNote: "시험 가이드 5.1 “テンプレートまたはカスタム ソリューションから行うパイプラインの構築”에 해당하고 CLAUDE.md 기준 high(Pipelines)입니다. <b>재사용 = 가변 부분을 파라미터로, 정의는 하나(템플릿)</b>를 가져가면 됩니다.",
  question: {
    en: "ML チームが、Agent Platform Pipelines で複数のプロジェクトから同じ前処理とトレーニングの手順を使い回したいと考えています。データセットのパスやハイパーパラメータだけを変えて実行できるようにしたいです。最も適した設計はどれですか。",
    ko: "ML 팀이, Agent Platform Pipelines에서 여러 프로젝트에서 같은 전처리와 학습 절차를 재사용하고 싶다고 생각하고 있습니다. 데이터셋 경로나 하이퍼파라미터만 바꿔서 실행할 수 있게 하고 싶습니다. 가장 적합한 설계는 무엇입니까?"
  },
  options: {
    A: { en: "パイプラインをパラメータ化してコンパイルし、実行時に引数として値を渡す", ko: "파이프라인을 파라미터화해 컴파일하고, 실행 시에 인수로 값을 전달한다" },
    B: { en: "プロジェクトごとにパイプラインのコードをコピーして値を書き換える", ko: "프로젝트마다 파이프라인 코드를 복사해 값을 바꿔 쓴다" },
    C: { en: "値をコンポーネントのソースコードに直接埋め込み、必要に応じて編集する", ko: "값을 컴포넌트 소스 코드에 직접 심고, 필요에 따라 편집한다" },
    D: { en: "全プロジェクトのデータを 1 つのデータセットに統合してから実行する", ko: "전 프로젝트의 데이터를 1개의 데이터셋으로 통합한 뒤 실행한다" }
  },
  explanation: {
    A: { en: "正解です。可変部分をパイプラインのパラメータとして定義すれば、同じ定義を再利用しながら実行ごとに値を差し替えられます。", ko: "정답입니다. 가변 부분을 파이프라인 파라미터로 정의하면, 같은 정의를 재사용하면서 실행마다 값을 바꿔 끼울 수 있습니다." },
    B: { en: "コピーが増えるほど改修の反映漏れが起きやすく、保守が破綻します。", ko: "복사본이 늘수록 수정 반영 누락이 일어나기 쉬워, 유지보수가 파탄 납니다." },
    C: { en: "実行のたびにコードを書き換える運用になり、再現性とレビューの観点で問題があります。", ko: "실행할 때마다 코드를 고쳐 쓰는 운영이 되어, 재현성과 리뷰 관점에서 문제가 있습니다." },
    D: { en: "データの性質や権限が異なるプロジェクトを無理に統合することになり、要件に対する解決になっていません。", ko: "데이터의 성질이나 권한이 다른 프로젝트를 무리하게 통합하게 되어, 요건에 대한 해결이 되지 않습니다." }
  },
  explanationAll: {
    en: "パイプラインの再利用は、可変部分をパラメータとして外出しする設計で実現します。データセットのパスやハイパーパラメータをパイプライン パラメータとして定義しておけば、コンパイル済みの同一定義に対して実行時に異なる値を渡すだけで済み、コードの重複を避けられます。Agent Platform Pipelines では、コンパイルしたパイプライン定義を Artifact Registry にテンプレートとして登録してバージョン管理でき、実行のたびにパラメータの値だけを差し替えて呼び出せます。コピーによる分岐やソースコードの直接編集は、保守性と再現性を大きく損ないます。",
    ko: "파이프라인 재사용은, 가변 부분을 파라미터로 밖으로 빼는 설계로 실현합니다. 데이터셋 경로나 하이퍼파라미터를 파이프라인 파라미터로 정의해 두면, 컴파일된 동일 정의에 대해 실행 시에 다른 값을 전달하기만 하면 되어, 코드 중복을 피할 수 있습니다. Agent Platform Pipelines에서는, 컴파일한 파이프라인 정의를 Artifact Registry에 템플릿으로 등록해 버전 관리할 수 있고, 실행할 때마다 파라미터 값만 바꿔 끼워 호출할 수 있습니다. 복사에 의한 분기나 소스 코드 직접 편집은, 유지보수성과 재현성을 크게 해칩니다."
  },
  refs: [],
  keywords: [
    ["複数のプロジェクトから同じ手順を使い回したい", "정의는 하나로 재사용", "B 제외(복사)"],
    ["パスやハイパーパラメータだけを変えて実行", "가변 부분 = <mark>파이프라인 파라미터</mark>", "C 제외(하드코딩)"],
    ["全プロジェクトのデータを統合", "요건(재사용)과 무관, 권한 문제", "D 제외"],
    ["パラメータ化してコンパイル・実行時に引数", "1회 컴파일 → 템플릿 → 값만 교체", "A가 정답"]
  ],
  keywordNote: "일본어 표기: パイプライン パラメータ = pipeline parameter, パラメータ化 = 파라미터화, コンパイル = 컴파일, 引数 = 인수(argument), テンプレート = template(Artifact Registry에 등록), 使い回す = 재사용하다, 外出し = 밖으로 빼기, 保守性 = 유지보수성, 再現性 = 재현성, 反映漏れ = 반영 누락.",
  whyWrong: "",
  whyRight: "<p>원칙: <b>바뀌는 부분(경로·하이퍼파라미터)만 파라미터로 밖으로 빼고</b>, 절차(정의)는 하나로 둡니다. 함수에 인수를 주는 것과 같습니다.</p>\n<pre><code>@dsl.pipeline(name=\"train-pipeline\")\ndef pipeline(data_path: str, learning_rate: float = 0.01):   # ← 파이프라인 파라미터\n    prep = preprocess(data_path=data_path)\n    train(data=prep.output, lr=learning_rate)\n\ncompiler.Compiler().compile(pipeline, \"pipeline.yaml\")   # 1회 컴파일\n# → Artifact Registry에 템플릿으로 등록(버전 관리)\n\n# 프로젝트 A 실행\naiplatform.PipelineJob(template_path=..., parameter_values={\"data_path\": \"gs://a/...\", \"learning_rate\": 0.01})\n# 프로젝트 B 실행: 같은 템플릿, 값만 다르게\naiplatform.PipelineJob(template_path=..., parameter_values={\"data_path\": \"gs://b/...\", \"learning_rate\": 0.005})</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>방법</th><th>문제</th></tr></thead><tbody>\n<tr><td><b>파라미터화 + 템플릿(A)</b></td><td>정의 1개, 실행마다 값만 교체(재사용·재현성)</td></tr>\n<tr><td>프로젝트별 복사(B)</td><td>수정 반영 누락 → 유지보수 파탄</td></tr>\n<tr><td>값을 코드에 하드코딩(C)</td><td>실행마다 코드 수정 → 재현성·리뷰 문제</td></tr>\n<tr><td>데이터 통합(D)</td><td>성질·권한이 다른 데이터를 억지로 합침, 요건과 무관</td></tr>\n</tbody></table></div>",
  others: {
    B: "프로젝트마다 복사하면 한쪽을 고쳤을 때 다른 복사본에 반영이 누락되기 쉬워 유지보수가 무너집니다.",
    C: "값을 소스 코드에 심으면 실행할 때마다 코드를 고쳐야 해서 재현성·리뷰 관점에서 문제입니다.",
    D: "성질과 권한이 다른 데이터를 억지로 합치는 것일 뿐, “같은 절차를 값만 바꿔 재사용”이라는 요건의 해결이 아닙니다."
  },
  rules: [
    ["같은 절차를 값만 바꿔 여러 곳에서 실행", "파이프라인 파라미터화 + 컴파일 정의(템플릿) 재사용"],
    ["파이프라인 정의를 버전 관리·공유", "Artifact Registry 템플릿 등록"],
    ["복사·하드코딩", "유지보수·재현성 파탄(오답)"]
  ],
  oneLine: "같은 파이프라인을 여러 프로젝트에서 쓰려면 데이터 경로·하이퍼파라미터를 파이프라인 파라미터로 정의해 한 번 컴파일하고, 실행할 때 값만 바꿔 넘긴다(Artifact Registry 템플릿으로 버전 관리).",
  tip: "KFP 파이프라인 함수의 인수 = 파이프라인 파라미터입니다. 컴파일한 YAML은 Artifact Registry(KFP 저장소)에 템플릿으로 올려 태그·버전으로 관리하고, <code>PipelineJob(template_path=..., parameter_values={...})</code>로 실행합니다. “복사해서 고친다”·“코드에 직접 쓴다”는 어느 시험에서나 오답 신호입니다."
},
{
  id: 238,
  title: "파이프라인 컴포넌트 이미지를 가변 태그로 참조해 결과가 갑자기 바뀜, 재발 방지 → 다이제스트 또는 고정 버전 태그로 참조",
  added: "2026-12-07",
  tags: ["Agent Platform Pipelines", "컨테이너 이미지", "다이제스트", "재현성", "Artifact Registry", "가변 태그"],
  mine: "D",
  correct: "D",
  section: "5.1",
  freq: "high",
  freqNote: "5.1 파이프라인 구축·운영(Pipelines는 CLAUDE.md 기준 high)이고 2.3 재현성과도 겹칩니다. <b>가변 태그(:latest) = 재현성 파괴, 다이제스트·고정 태그 = 환경 고정</b>을 가져가면 됩니다.",
  question: {
    en: "Agent Platform Pipelines のコンポーネントが依存するコンテナ イメージを、Artifact Registry の可変のタグで参照していました。ある日、パイプラインの実行結果が突然変わり、原因の特定に時間がかかりました。再発防止策として最も適したものはどれですか。",
    ko: "Agent Platform Pipelines의 컴포넌트가 의존하는 컨테이너 이미지를, Artifact Registry의 가변 태그로 참조하고 있었습니다. 어느 날, 파이프라인의 실행 결과가 갑자기 바뀌어, 원인 특정에 시간이 걸렸습니다. 재발 방지책으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "パイプラインの実行前に毎回コンテナ イメージを再ビルドする", ko: "파이프라인 실행 전에 매번 컨테이너 이미지를 재빌드한다" },
    B: { en: "イメージのタグを常に最新版を指すものに統一して運用する", ko: "이미지 태그를 항상 최신판을 가리키는 것으로 통일해 운영한다" },
    C: { en: "パイプラインの実行ログの保存期間を延長して調査に備える", ko: "파이프라인 실행 로그의 보존 기간을 연장해 조사에 대비한다" },
    D: { en: "イメージをダイジェストまたは固定のバージョン タグで参照する", ko: "이미지를 다이제스트 또는 고정 버전 태그로 참조한다" }
  },
  explanation: {
    A: { en: "ビルドのたびに依存関係が更新される可能性があり、かえって環境が不安定になります。", ko: "빌드할 때마다 의존 관계가 갱신될 가능성이 있어, 오히려 환경이 불안정해집니다." },
    B: { en: "まさに問題の原因となった運用であり、再発を促進します。", ko: "바로 문제의 원인이 된 운영이며, 재발을 촉진합니다." },
    C: { en: "調査はしやすくなりますが、環境が勝手に変わるという原因そのものは解消されません。", ko: "조사는 쉬워지지만, 환경이 멋대로 바뀐다는 원인 자체는 해소되지 않습니다." },
    D: { en: "正解です。実行のたびに中身が変わりうる可変タグをやめ、内容が一意に定まる参照にすることで、環境の意図しない変化を防げます。", ko: "정답입니다. 실행할 때마다 내용이 바뀔 수 있는 가변 태그를 그만두고, 내용이 유일하게 정해지는 참조로 함으로써, 환경의 의도치 않은 변화를 막을 수 있습니다." }
  },
  explanationAll: {
    en: "可変のタグは同じ名前で異なる内容を指しうるため、参照している中身がいつの間にか変わり、実行結果が再現しなくなる原因になります。イメージのダイジェストや、内容を一意に特定できる固定のバージョン タグで参照すれば、パイプラインが使う実行環境が常に同一であることを保証できます。Artifact Registry のイメージはダイジェストで一意に参照でき、Cloud Build のビルドごとに後から書き換えないバージョン タグを付与する運用と組み合わせると、実行環境を固定できます。ログの保存はあくまで調査の材料です。",
    ko: "가변 태그는 같은 이름으로 다른 내용을 가리킬 수 있으므로, 참조하고 있는 내용이 어느새 바뀌어, 실행 결과가 재현되지 않게 되는 원인이 됩니다. 이미지의 다이제스트나, 내용을 유일하게 특정할 수 있는 고정 버전 태그로 참조하면, 파이프라인이 쓰는 실행 환경이 항상 동일하다는 것을 보장할 수 있습니다. Artifact Registry의 이미지는 다이제스트로 유일하게 참조할 수 있고, Cloud Build의 빌드마다 나중에 고쳐 쓰지 않는 버전 태그를 부여하는 운영과 조합하면, 실행 환경을 고정할 수 있습니다. 로그 보존은 어디까지나 조사 재료입니다."
  },
  refs: [],
  keywords: [
    ["可変のタグで参照", "같은 이름이 다른 내용을 가리킴 = 원인", "B 제외(최신 태그 통일)"],
    ["実行結果が突然変わり", "환경이 모르게 바뀜 → 재현성 문제", "—"],
    ["毎回再ビルド・ログ保存延長", "불안정 증가 / 조사용일 뿐", "A·C 제외"],
    ["ダイジェストまたは固定のバージョン タグ", "<mark>내용이 유일하게 정해지는 참조</mark>", "D가 정답"]
  ],
  keywordNote: "일본어 표기: 可変のタグ = mutable tag(가변 태그, 예: latest), ダイジェスト = digest(sha256 내용 해시), 固定のバージョン タグ = 고정 버전 태그, 一意に定まる = 유일하게 정해지다, 再発防止策 = 재발 방지책, 再ビルド = 재빌드, 依存関係 = 의존 관계, 実行環境 = 실행 환경.",
  whyWrong: "",
  whyRight: "<p>원인은 <b>가변 태그</b>(예: <code>:latest</code>)입니다. 같은 이름이 다른 이미지를 가리킬 수 있어, 누군가 새 이미지를 푸시하면 파이프라인이 모르는 사이 다른 환경으로 돌게 됩니다. 재발 방지는 <mark>내용이 유일하게 정해지는 참조</mark>로 바꾸는 것입니다.</p>\n<pre><code>가변:   us-docker.pkg.dev/proj/repo/train:latest          ← 푸시할 때마다 내용이 바뀜\n고정 태그: us-docker.pkg.dev/proj/repo/train:v1.4.2     ← 덮어쓰지 않는 운영(Cloud Build 빌드마다 부여)\n다이제스트: us-docker.pkg.dev/proj/repo/train@sha256:3f9a…  ← 내용 해시, 절대 안 바뀜</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>보기</th><th>판정</th></tr></thead><tbody>\n<tr><td>매번 재빌드(A)</td><td>빌드마다 의존 패키지가 바뀔 수 있어 오히려 불안정</td></tr>\n<tr><td>항상 최신 태그(B)</td><td>원인 그 자체</td></tr>\n<tr><td>로그 보존 연장(C)</td><td>조사 재료일 뿐 원인 해소 아님</td></tr>\n<tr><td><b>다이제스트·고정 버전 태그(D)</b></td><td>실행 환경 고정 → 재현성</td></tr>\n</tbody></table></div>",
  others: {
    A: "매번 재빌드하면 빌드 시점마다 의존 패키지 버전이 바뀔 수 있어 환경이 오히려 더 불안정해집니다.",
    B: "“항상 최신을 가리키는 태그”가 바로 이번 문제의 원인인 가변 태그입니다.",
    C: "로그를 오래 남기면 조사는 쉬워지지만 환경이 멋대로 바뀌는 원인은 그대로입니다."
  },
  rules: [
    ["이미지 변경으로 결과가 바뀌는 것 방지", "다이제스트(@sha256) 또는 덮어쓰지 않는 버전 태그로 참조"],
    ["학습 재현성 전체(2세트 Q10)", "이미지 다이제스트 + 난수 시드 + 데이터 버전"],
    ["latest 태그·매번 재빌드", "재현성 파괴(오답)"],
    ["로그 보존 연장", "사후 조사용(오답)"]
  ],
  oneLine: "가변 태그는 같은 이름으로 다른 이미지를 가리킬 수 있으므로, 파이프라인 컴포넌트 이미지는 다이제스트나 덮어쓰지 않는 고정 버전 태그로 참조해 실행 환경을 고정한다.",
  tip: "다이제스트(<code>@sha256:…</code>)는 이미지 내용의 해시라 절대 바뀌지 않고, 버전 태그(<code>:v1.4.2</code>)는 “덮어쓰지 않는다”는 운영 약속이 있어야 고정됩니다(Artifact Registry 저장소의 태그 불변 설정도 있음). 2세트 Q10(재현성: 이미지 다이제스트 + 시드)과 같은 원리입니다."
},
{
  id: 239,
  title: "야간 재학습 파이프라인이 외부 API 일시 오류로 가끔 실패(재실행하면 성공) → 해당 태스크에 재시도 횟수 + 백오프 설정",
  added: "2026-12-07",
  tags: ["Agent Platform Pipelines", "재시도", "백오프", "일과성 장애", "운영 자동화", "Managed Service for Apache Airflow"],
  mine: "A",
  correct: "A",
  section: "5.1",
  freq: "mid",
  freqNote: "5.1 파이프라인 운영의 세부 설정(태스크 재시도)이라 mid로 봤습니다. <b>일시 오류 → 태스크 단위 재시도 + 백오프, 항구 결함 → 알림</b>만 가져가면 됩니다.",
  question: {
    en: "Agent Platform Pipelines で夜間に実行している再トレーニング パイプラインが、外部 API の一時的なエラーで週に 1 回ほど失敗しています。翌朝に手動で再実行すれば成功するため、恒久的な不具合ではありません。運用の手間を減らす対策として最も適したものはどれですか。",
    ko: "Agent Platform Pipelines에서 야간에 실행하고 있는 재학습 파이프라인이, 외부 API의 일시적인 오류로 주 1회 정도 실패하고 있습니다. 다음 날 아침 수동으로 재실행하면 성공하므로, 항구적인 결함은 아닙니다. 운영의 수고를 줄이는 대책으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "該当するタスクにリトライ回数とバックオフを設定し、一時的な失敗は自動で回復させる", ko: "해당 태스크에 재시도 횟수와 백오프를 설정해, 일시적인 실패는 자동으로 회복시킨다" },
    B: { en: "失敗したらパイプライン全体を最初から自動で再実行する設定にする", ko: "실패하면 파이프라인 전체를 처음부터 자동으로 재실행하는 설정으로 한다" },
    C: { en: "外部 API を呼び出すステップをパイプラインから外し、担当者が手動で実施する", ko: "외부 API를 호출하는 단계를 파이프라인에서 빼고, 담당자가 수동으로 실시한다" },
    D: { en: "パイプラインの実行を担当者が在席する日中の時間帯へ移動する", ko: "파이프라인 실행을 담당자가 자리에 있는 낮 시간대로 옮긴다" }
  },
  explanation: {
    A: { en: "正解です。一過性のエラーはタスク単位のリトライで吸収でき、人手の再実行を待たずに自動で回復します。", ko: "정답입니다. 일과성 오류는 태스크 단위 재시도로 흡수할 수 있어, 사람의 재실행을 기다리지 않고 자동으로 회복합니다." },
    B: { en: "成功済みのステップまでやり直すことになり、実行時間と計算コストが無駄に増えます。", ko: "성공한 단계까지 다시 하게 되어, 실행 시간과 계산 비용이 쓸데없이 늘어납니다." },
    C: { en: "自動化の範囲を狭めることになり、運用の手間を減らすという目的に反します。", ko: "자동화 범위를 좁히게 되어, 운영 수고를 줄인다는 목적에 반합니다." },
    D: { en: "失敗の頻度は変わらず、手動での再実行が必要という状況も解消されません。", ko: "실패 빈도는 변하지 않고, 수동 재실행이 필요하다는 상황도 해소되지 않습니다." }
  },
  explanationAll: {
    en: "外部サービスの一時的なエラーのように、再実行すれば成功する種類の失敗には、タスク単位のリトライ設定が有効です。リトライ回数と待機時間のバックオフを指定しておけば、一過性の障害は人手を介さず自動で回復します。Agent Platform Pipelines ではタスクに対してリトライ回数とバックオフを指定でき、Managed Service for Apache Airflow でオーケストレーションする場合もタスク単位で同様の設定が可能です。パイプライン全体の再実行は成功済みのステップまでやり直すため非効率で、手動化や実行時間帯の変更は運用の手間を減らしません。恒久的な不具合による失敗はリトライで回復しないため、アラートによる通知と組み合わせて運用します。",
    ko: "외부 서비스의 일시적인 오류처럼, 재실행하면 성공하는 종류의 실패에는, 태스크 단위 재시도 설정이 유효합니다. 재시도 횟수와 대기 시간 백오프를 지정해 두면, 일과성 장애는 사람 손을 거치지 않고 자동으로 회복합니다. Agent Platform Pipelines에서는 태스크에 대해 재시도 횟수와 백오프를 지정할 수 있고, Managed Service for Apache Airflow로 오케스트레이션하는 경우도 태스크 단위로 같은 설정이 가능합니다. 파이프라인 전체 재실행은 성공한 단계까지 다시 하므로 비효율적이고, 수동화나 실행 시간대 변경은 운영 수고를 줄이지 않습니다. 항구적인 결함에 의한 실패는 재시도로 회복되지 않으므로, 알림에 의한 통지와 조합해 운영합니다."
  },
  refs: [],
  keywords: [
    ["外部 API の一時的なエラー・再実行すれば成功", "일과성 장애 → 재시도로 회복 가능", "—"],
    ["運用の手間を減らす", "사람 개입 없이 자동", "C·D 제외(수동화·시간대 이동)"],
    ["パイプライン全体を最初から再実行", "성공한 단계까지 반복 → 낭비", "B 제외"],
    ["タスクにリトライ回数とバックオフ", "<mark>실패한 태스크만 자동 회복</mark>", "A가 정답"]
  ],
  keywordNote: "일본어 표기: リトライ = retry(재시도), バックオフ = backoff(재시도 간격을 점점 늘림), 一過性 / 一時的なエラー = 일과성·일시적 오류(transient), 恒久的な不具合 = 항구적 결함, タスク単位 = 태스크 단위, 成功済みのステップ = 성공한 단계, 在席 = 자리에 있음, アラート = 알림.",
  whyWrong: "",
  whyRight: "<p>단서는 <b>일시적 오류</b> + <b>재실행하면 성공</b> = 일과성 장애. 이런 실패는 <mark>해당 태스크에만 재시도 횟수 + 백오프</mark>를 걸면 사람 없이 자동 회복됩니다. 백오프(backoff) = 재시도 간격을 점점 늘리는 것(예: 1분 → 2분 → 4분)으로, 외부 API가 회복할 시간을 주고 부하를 더하지 않습니다.</p>\n<pre><code>call_api_task = call_external_api(...)\ncall_api_task.set_retry(\n    num_retries=3,\n    backoff_duration=\"60s\",     # 첫 대기\n    backoff_factor=2,            # 60s → 120s → 240s\n)\n# Managed Service for Apache Airflow: retries=3, retry_exponential_backoff=True</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>보기</th><th>판정</th></tr></thead><tbody>\n<tr><td><b>태스크 단위 재시도 + 백오프(A)</b></td><td>실패한 태스크만 자동 회복</td></tr>\n<tr><td>파이프라인 전체 재실행(B)</td><td>성공한 단계까지 다시 → 시간·비용 낭비</td></tr>\n<tr><td>그 단계를 수동화(C)</td><td>자동화 축소, 목적 위반</td></tr>\n<tr><td>낮 시간대로 이동(D)</td><td>실패 빈도·수동 재실행 그대로</td></tr>\n</tbody></table></div>\n<p>보충: 항구적 결함은 재시도로 안 고쳐지므로 재시도를 다 써도 실패하면 알림으로 사람에게 알립니다.</p>",
  others: {
    B: "파이프라인 전체를 처음부터 다시 돌리면 이미 성공한 전처리·학습까지 반복해 실행 시간과 계산 비용이 낭비됩니다.",
    C: "외부 API 단계를 수동으로 돌리면 자동화 범위가 줄어 “운영 수고를 줄인다”는 목적에 반합니다.",
    D: "실행 시간대를 옮겨도 실패 빈도는 같고 수동 재실행이 필요한 상황도 그대로입니다."
  },
  rules: [
    ["일시적 오류(재실행하면 성공)", "해당 태스크에 재시도 횟수 + 백오프"],
    ["재시도 후에도 실패(항구 결함)", "알림으로 사람에게 통지"],
    ["같은 입력의 단계 반복 실행 낭비(1세트 Q41)", "실행 캐시"],
    ["전체 재실행·수동화·시간대 이동", "낭비·목적 위반(오답)"]
  ],
  oneLine: "재실행하면 성공하는 일시적 오류는 해당 태스크에만 재시도 횟수와 백오프를 걸어 자동 회복시키고, 항구적 실패는 알림으로 알린다.",
  tip: "KFP: <code>task.set_retry(num_retries=…, backoff_duration=…, backoff_factor=…)</code>, Airflow: <code>retries</code>·<code>retry_delay</code>·<code>retry_exponential_backoff</code>. 전체 재실행보다 태스크 재시도가 낫고, 혹시 전체를 다시 돌려도 실행 캐시(1세트 Q41)가 켜져 있으면 성공한 단계는 건너뜁니다."
},
{
  id: 240,
  title: "TFX에서 수집 데이터의 통계를 내고 스키마 이탈·이상을 검출하는 표준 컴포넌트 → StatisticsGen + ExampleValidator",
  added: "2026-12-07",
  tags: ["TFX", "StatisticsGen", "ExampleValidator", "데이터 검증", "TFDV", "파이프라인 컴포넌트"],
  mine: "D",
  correct: "C",
  section: "5.1",
  freq: "mid",
  freqNote: "시험 가이드 5.1 “データとモデルの検証”에 해당하고 TFX는 가이드에 이름이 나오는 도구입니다. 컴포넌트 이름 세부라 mid로 봤고, <b>TFX 컴포넌트 순서와 Validator 3종(데이터·모델·인프라)</b>만 가져가면 됩니다.",
  question: {
    en: "TFX を使って本番の ML パイプラインを構築します。取り込んだデータの統計量を算出し、想定するスキーマからの逸脱や異常を検出する役割を担う標準コンポーネントはどれですか。",
    ko: "TFX를 사용해 프로덕션 ML 파이프라인을 구축합니다. 수집한 데이터의 통계량을 산출하고, 상정한 스키마로부터의 이탈이나 이상을 검출하는 역할을 맡는 표준 컴포넌트는 무엇입니까?"
  },
  options: {
    A: { en: "Trainer と Pusher", ko: "Trainer와 Pusher" },
    B: { en: "ExampleGen と Transform", ko: "ExampleGen과 Transform" },
    C: { en: "StatisticsGen と ExampleValidator", ko: "StatisticsGen과 ExampleValidator" },
    D: { en: "Evaluator と InfraValidator", ko: "Evaluator와 InfraValidator" }
  },
  explanation: {
    A: { en: "Trainer はモデルの学習を、Pusher は検証を通過したモデルの配置を担当します。データの検証は行いません。", ko: "Trainer는 모델 학습을, Pusher는 검증을 통과한 모델의 배치를 담당합니다. 데이터 검증은 하지 않습니다." },
    B: { en: "ExampleGen はデータの取り込み、Transform は特徴量エンジニアリングを担当します。異常検出の役割は持ちません。", ko: "ExampleGen은 데이터 수집, Transform은 특징량 엔지니어링을 담당합니다. 이상 검출 역할은 갖지 않습니다." },
    C: { en: "正解です。StatisticsGen がデータの統計量を算出し、ExampleValidator がスキーマと突き合わせて異常を検出します。", ko: "정답입니다. StatisticsGen이 데이터의 통계량을 산출하고, ExampleValidator가 스키마와 대조해 이상을 검출합니다." },
    D: { en: "Evaluator は学習済みモデルの評価、InfraValidator はサービング環境での動作確認を担当し、入力データの検証は行いません。", ko: "Evaluator는 학습된 모델의 평가, InfraValidator는 서빙 환경에서의 동작 확인을 담당하며, 입력 데이터 검증은 하지 않습니다." }
  },
  explanationAll: {
    en: "TFX の標準コンポーネントでは、ExampleGen がデータを取り込み、StatisticsGen が統計量を算出し、SchemaGen がスキーマを推論し、ExampleValidator がその統計量とスキーマを突き合わせて欠損や未知のカテゴリ値、分布の異常を検出します。Transform が特徴量変換、Trainer が学習、Evaluator が評価、Pusher がデプロイを担当します。",
    ko: "TFX의 표준 컴포넌트에서는, ExampleGen이 데이터를 수집하고, StatisticsGen이 통계량을 산출하고, SchemaGen이 스키마를 추론하고, ExampleValidator가 그 통계량과 스키마를 대조해 결측이나 미지의 범주 값, 분포 이상을 검출합니다. Transform이 특징량 변환, Trainer가 학습, Evaluator가 평가, Pusher가 배포를 담당합니다."
  },
  refs: [],
  keywords: [
    ["取り込んだデータの統計量を算出", "데이터 통계 → StatisticsGen", "—"],
    ["スキーマからの逸脱や異常を検出", "데이터 검증 → <mark>ExampleValidator</mark>", "C가 정답"],
    ["Evaluator / InfraValidator", "모델 품질 / 서빙 동작 검증(데이터 아님)", "D 제외"],
    ["ExampleGen・Transform / Trainer・Pusher", "수집·변환 / 학습·배포", "A·B 제외"]
  ],
  keywordNote: "일본어 표기: 標準コンポーネント = 표준 컴포넌트, 統計量 = 통계량, スキーマ = schema, 逸脱 = 이탈, 異常 = 이상(anomaly), 突き合わせ = 대조, 欠損 = 결측, 未知のカテゴリ値 = 미지의 범주 값, 取り込み = 수집(ingest), 配置 = 배치·배포. TFX 컴포넌트 이름은 영어 그대로 나옵니다.",
  whyWrong: "<p>D(Evaluator·InfraValidator)를 고른 것은 이름에 “Validator(검증)”가 들어 있어서일 것입니다. 하지만 TFX에는 검증 컴포넌트가 <b>무엇을 검증하느냐</b>에 따라 셋 있습니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>컴포넌트</th><th>검증 대상</th><th>시점</th></tr></thead><tbody>\n<tr><td><b>ExampleValidator</b></td><td><mark>데이터</mark>(스키마·분포 이상)</td><td>학습 <b>전</b></td></tr>\n<tr><td>Evaluator</td><td>모델 품질(지표, 기준 모델 대비)</td><td>학습 후</td></tr>\n<tr><td>InfraValidator</td><td>모델이 서빙 환경에서 로드·응답되는가</td><td>배포 전</td></tr>\n</tbody></table></div>\n<p>질문의 “取り込んだデータの統計量”(수집한 데이터의 통계량)은 <b>데이터</b> 검증이므로 Example(=데이터 샘플)Validator입니다. 이름의 앞부분(Example / Infra)을 보면 대상이 보입니다.</p>",
  whyRight: "<p>TFX 표준 컴포넌트는 파이프라인 순서대로 외우면 됩니다. 데이터 검증은 <mark>StatisticsGen(통계 산출) → SchemaGen(스키마 추론) → ExampleValidator(대조해 이상 검출)</mark>입니다.</p>\n<pre><code>ExampleGen ─▶ StatisticsGen ─▶ SchemaGen ─▶ ExampleValidator   ← 데이터 검증(이번 문제)\n  (수집)        (통계)           (스키마)      (결측·미지 범주·분포 이상)\n     └─▶ Transform ─▶ Trainer ─▶ Evaluator ─▶ InfraValidator ─▶ Pusher\n         (특징 변환)   (학습)    (모델 평가)    (서빙 동작 확인)    (배포)</code></pre>\n<p>내부적으로 StatisticsGen·SchemaGen·ExampleValidator는 TFDV(TensorFlow Data Validation) 라이브러리를 씁니다(1세트 Q42).</p>",
  others: {
    A: "Trainer는 모델 학습, Pusher는 검증을 통과한 모델 배포 담당이라 데이터 검증을 하지 않습니다.",
    B: "ExampleGen은 데이터 수집, Transform은 특징량 변환 담당입니다. 이상 검출 역할은 없습니다.",
    D: "Evaluator는 학습된 모델 품질 평가, InfraValidator는 모델이 서빙 환경에서 동작하는지 확인합니다. 입력 데이터는 검증하지 않습니다."
  },
  rules: [
    ["데이터 통계·스키마 이탈 검출", "StatisticsGen + (SchemaGen) + ExampleValidator"],
    ["학습된 모델 품질·기준 모델 비교", "Evaluator"],
    ["모델이 서빙 환경에서 동작하나", "InfraValidator"],
    ["검증 통과 모델 배포", "Pusher"]
  ],
  oneLine: "TFX에서 데이터 통계 산출은 StatisticsGen, 스키마와 대조한 이상 검출은 ExampleValidator가 맡고, Evaluator(모델 품질)·InfraValidator(서빙 동작)는 데이터가 아니라 모델을 검증한다.",
  tip: "Validator 3종은 이름 앞부분이 대상입니다: <b>Example</b>Validator = 데이터 샘플, <b>Infra</b>Validator = 서빙 인프라, Evaluator = 모델 지표. 순서: ExampleGen → StatisticsGen → SchemaGen → ExampleValidator → Transform → Trainer → Evaluator → InfraValidator → Pusher. 1세트 Q42(데이터 검증 단계)·2세트 Q36(모델 검증 게이트 = Evaluator 역할)과 함께 보세요."
},
{
  id: 241,
  title: "수요 예측 재학습 데이터 기간(1년 주기 변화, 5년 전은 경향 다름) → 최근 일정 기간으로 좁히고 길이는 실험으로 결정(슬라이딩 윈도우)",
  added: "2026-12-07",
  tags: ["재학습 정책", "슬라이딩 윈도우", "데이터 기간", "계절성", "드리프트", "BigQuery 파티션"],
  mine: "A",
  correct: "A",
  section: "5.2",
  freq: "high",
  freqNote: "시험 가이드 5.2 “適切な再トレーニング ポリシーの決定”에 해당하고 CLAUDE.md 기준 high(재학습)입니다. <b>짧으면 계절성 손실, 길면 옛 경향 혼입 → 최근 윈도우 + 길이 실험</b>을 가져가면 됩니다.",
  question: {
    en: "BigQuery に蓄積した販売実績を使う需要予測モデルの再トレーニングで、学習に使うデータの期間を決める必要があります。市場環境は 1 年ほどの周期で変化し、5 年前のデータは現在の傾向と大きく異なることが分かっています。データ ウィンドウの設計として最も適したものはどれですか。",
    ko: "BigQuery에 축적한 판매 실적을 쓰는 수요 예측 모델의 재학습에서, 학습에 쓸 데이터의 기간을 정해야 합니다. 시장 환경은 1년 정도의 주기로 변화하고, 5년 전 데이터는 현재의 경향과 크게 다르다는 것을 알고 있습니다. 데이터 윈도우의 설계로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "直近の一定期間に絞って学習し、その期間の長さを実験で決める", ko: "최근 일정 기간으로 좁혀 학습하고, 그 기간의 길이를 실험으로 정한다" },
    B: { en: "蓄積された全期間のデータを毎回すべて学習に使い、古い行にも同じ重みを与える", ko: "축적된 전체 기간의 데이터를 매번 모두 학습에 쓰고, 오래된 행에도 같은 가중치를 준다" },
    C: { en: "直近 1 週間分のデータのみを学習に使う", ko: "최근 1주일분 데이터만 학습에 쓴다" },
    D: { en: "5 年前の同じ月のデータのみを学習に使う", ko: "5년 전 같은 달의 데이터만 학습에 쓴다" }
  },
  explanation: {
    A: { en: "正解です。古すぎるデータを除外しつつ十分な学習量を確保する必要があるため、ウィンドウの長さを候補ごとに評価して選ぶのが妥当です。", ko: "정답입니다. 너무 오래된 데이터를 제외하면서 충분한 학습량을 확보해야 하므로, 윈도우 길이를 후보마다 평가해 고르는 것이 타당합니다." },
    B: { en: "現在の傾向と大きく異なる古いデータが学習を歪め、精度を下げる要因になります。", ko: "현재 경향과 크게 다른 오래된 데이터가 학습을 왜곡해, 정확도를 떨어뜨리는 요인이 됩니다." },
    C: { en: "1 年周期の変化を学習できるだけの期間がなく、季節性を捉えられません。", ko: "1년 주기 변화를 학습할 수 있을 만한 기간이 없어, 계절성을 포착할 수 없습니다." },
    D: { en: "現在の傾向と乖離した期間だけを使うことになり、直近の変化をまったく反映できません。", ko: "현재 경향과 괴리된 기간만 쓰게 되어, 최근 변화를 전혀 반영할 수 없습니다." }
  },
  explanationAll: {
    en: "データ分布が時間とともに変化するワークロードでは、直近の一定期間だけを使うスライディング ウィンドウが基本になります。ウィンドウが短すぎると季節性や周期的な変動を学習できず、長すぎると現在と乖離した古い傾向を取り込んでしまうため、複数の候補期間でモデルを作って評価し、実測に基づいて長さを決めるのが適切な進め方です。BigQuery では日付でパーティション分割したテーブルに対して期間を条件に指定することで、スキャン量と費用を抑えながらウィンドウの候補を切り替えて比較できます。",
    ko: "데이터 분포가 시간과 함께 변화하는 워크로드에서는, 최근 일정 기간만 쓰는 슬라이딩 윈도우가 기본이 됩니다. 윈도우가 너무 짧으면 계절성이나 주기적 변동을 학습할 수 없고, 너무 길면 현재와 괴리된 오래된 경향을 받아들여 버리므로, 여러 후보 기간으로 모델을 만들어 평가하고, 실측에 기반해 길이를 정하는 것이 적절한 진행 방법입니다. BigQuery에서는 날짜로 파티션 분할한 테이블에 대해 기간을 조건으로 지정함으로써, 스캔량과 비용을 억제하면서 윈도우 후보를 바꿔 가며 비교할 수 있습니다."
  },
  refs: [],
  keywords: [
    ["1 年ほどの周期で変化", "하한: 1년 이상 있어야 계절성 학습", "C 제외(1주)"],
    ["5 年前のデータは現在の傾向と大きく異なる", "상한: 너무 길면 옛 경향 혼입", "B·D 제외(전체·5년 전만)"],
    ["直近の一定期間に絞る", "<mark>슬라이딩 윈도우</mark>", "—"],
    ["期間の長さを実験で決める", "후보별 학습·평가 → 실측으로 선택", "A가 정답"]
  ],
  keywordNote: "일본어 표기: データ ウィンドウ = data window(학습 데이터 기간), スライディング ウィンドウ = sliding window, 直近 = 최근, 周期 = 주기, 季節性 = 계절성, 乖離 = 괴리, 歪める = 왜곡하다, 販売実績 = 판매 실적, 需要予測 = 수요 예측(forecasting), パーティション分割 = 파티션 분할.",
  whyWrong: "",
  whyRight: "<p>두 조건이 길이의 <b>하한과 상한</b>을 정합니다: ① 1년 주기 변화 → 최소 1년 이상은 있어야 계절성을 배움 ② 5년 전은 현재와 다름 → 너무 길면 옛 경향이 섞임. 그 사이 최적 길이는 미리 알 수 없으므로 <mark>최근 일정 기간(슬라이딩 윈도우)으로 좁히고, 길이는 후보별로 실험해 정합니다</mark>.</p>\n<pre><code>후보: 최근 1년 / 2년 / 3년 → 각각 학습 → 같은 최근 검증 기간(시간순 분할)으로 평가 → 최적 선택\n\nSELECT * FROM sales\nWHERE sale_date &gt;= DATE_SUB(CURRENT_DATE(), INTERVAL 2 YEAR)   -- 날짜 파티션 → 스캔·비용 절감</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>윈도우</th><th>문제</th></tr></thead><tbody>\n<tr><td>전체 기간 같은 가중치(B)</td><td>현재와 다른 옛 경향이 학습 왜곡</td></tr>\n<tr><td>최근 1주(C)</td><td>너무 짧아 1년 주기·계절성 못 배움</td></tr>\n<tr><td>5년 전 같은 달(D)</td><td>현재와 괴리된 데이터만</td></tr>\n<tr><td><b>최근 일정 기간 + 길이 실험(A)</b></td><td>상한·하한 사이 최적값을 실측으로</td></tr>\n</tbody></table></div>",
  others: {
    B: "현재 경향과 크게 다른 옛 데이터를 같은 가중치로 넣으면 학습이 왜곡되어 정확도가 떨어집니다.",
    C: "1주는 너무 짧아 1년 주기 변화·계절성을 배울 수 없습니다.",
    D: "현재와 괴리된 5년 전 데이터만 쓰면 최근 변화를 전혀 반영하지 못합니다."
  },
  rules: [
    ["분포가 시간에 따라 변함 + 주기 있음", "최근 일정 기간(슬라이딩 윈도우), 길이는 실험"],
    ["윈도우 하한", "주기(계절성)를 담을 길이 이상"],
    ["윈도우 상한", "현재와 경향이 달라지는 시점 이전은 제외"],
    ["후보 비교 평가", "같은 최근 검증 기간·시간순 분할(2세트 Q6)"]
  ],
  oneLine: "시간에 따라 분포가 변하는 데이터의 재학습은 최근 일정 기간만 쓰는 슬라이딩 윈도우로 하고, 너무 짧으면 계절성을, 너무 길면 현재 경향을 놓치므로 길이는 후보별 실험으로 정한다.",
  tip: "윈도우 길이 = 하한(주기·계절성 포함) ~ 상한(옛 경향 제외) 사이를 실험으로. 후보 평가는 반드시 같은 최근 기간을 검증으로 둔 시간순 분할(2세트 Q6)로 합니다. BigQuery 날짜 파티션 + WHERE 기간 조건이면 후보 전환이 싸고 쉽습니다. 옛 데이터를 완전히 버리는 대신 가중치를 낮추는 방법(시간 감쇠)도 있습니다."
},
{
  id: 242,
  title: "파이프라인 실행 서비스 계정 권한 설계(2개) → 파이프라인 전용 서비스 계정 + 필요 권한만, 쓰기 버킷을 한정해 그 버킷에만 권한",
  added: "2026-12-07",
  tags: ["IAM", "최소 권한", "서비스 계정", "Agent Platform Pipelines", "리소스 단위 권한"],
  mine: "AE",
  correct: "AE",
  section: "5.1",
  freq: "high",
  freqNote: "파이프라인 실행 기반 설계(5.1)이면서 IAM 최소 권한은 모든 Professional 시험의 단골입니다. <b>전용 SA + 필요 권한만 + 리소스 단위 부여</b>, 기본 SA·소유자·개인 계정은 오답을 가져가면 됩니다.",
  question: {
    en: "パイプラインの実行に使うサービス アカウントの権限設計を行います。パイプラインは BigQuery からデータを読み、Cloud Storage に成果物を書き、モデルをアップロードします。設計として適切なものを 2 つ選んでください。",
    ko: "파이프라인 실행에 쓰는 서비스 계정의 권한 설계를 합니다. 파이프라인은 BigQuery에서 데이터를 읽고, Cloud Storage에 아티팩트를 쓰고, 모델을 업로드합니다. 설계로 적절한 것을 2개 고르십시오."
  },
  options: {
    A: { en: "パイプライン専用のサービス アカウントを用意し、必要な操作に対応する権限だけを付与する", ko: "파이프라인 전용 서비스 계정을 준비하고, 필요한 조작에 대응하는 권한만 부여한다" },
    B: { en: "既定の Compute Engine サービス アカウントをそのまま使う", ko: "기본 Compute Engine 서비스 계정을 그대로 쓴다" },
    C: { en: "プロジェクトのオーナー ロールを付与して権限不足が起きないようにする", ko: "프로젝트 소유자 역할을 부여해 권한 부족이 일어나지 않게 한다" },
    D: { en: "各開発者の個人アカウントの権限でパイプラインを実行させる", ko: "각 개발자의 개인 계정 권한으로 파이프라인을 실행시킨다" },
    E: { en: "書き込み先のバケットを限定し、そのバケットに対してのみ権限を与える", ko: "쓰기 대상 버킷을 한정하고, 그 버킷에 대해서만 권한을 준다" }
  },
  explanation: {
    A: { en: "正解です。用途ごとに専用のサービス アカウントを分け、必要最小限の権限を与えるのが基本の設計です。", ko: "정답입니다. 용도마다 전용 서비스 계정을 나누고, 필요 최소한의 권한을 주는 것이 기본 설계입니다." },
    B: { en: "既定のサービス アカウントは広い権限を持ちがちで、他のワークロードとも共有されるため、最小権限と責任分界の両面で望ましくありません。", ko: "기본 서비스 계정은 넓은 권한을 갖기 쉽고, 다른 워크로드와도 공유되므로, 최소 권한과 책임 분계 양면에서 바람직하지 않습니다." },
    C: { en: "あらゆる操作が可能になり、最小権限の原則から大きく外れます。", ko: "모든 조작이 가능해져, 최소 권한 원칙에서 크게 벗어납니다." },
    D: { en: "実行者によって挙動が変わり、退職や異動で動かなくなります。自動処理は専用のサービス アカウントで実行すべきです。", ko: "실행자에 따라 동작이 바뀌고, 퇴직이나 이동으로 움직이지 않게 됩니다. 자동 처리는 전용 서비스 계정으로 실행해야 합니다." },
    E: { en: "正解です。リソースのスコープを絞って権限を付与することで、影響範囲を必要な場所に限定できます。", ko: "정답입니다. 리소스 범위를 좁혀 권한을 부여함으로써, 영향 범위를 필요한 곳으로 한정할 수 있습니다." }
  },
  explanationAll: {
    en: "自動実行されるパイプラインには専用のサービス アカウントを用意し、実行に必要な操作に対応する権限だけを付与します。さらに、権限を付与する対象をプロジェクト全体ではなく特定のバケットやデータセットに絞ることで、影響範囲を限定できます。既定のサービス アカウントの流用や広範なロールの付与、個人アカウントでの実行は、いずれも最小権限と運用の安定性を損ないます。",
    ko: "자동 실행되는 파이프라인에는 전용 서비스 계정을 준비하고, 실행에 필요한 조작에 대응하는 권한만 부여합니다. 나아가, 권한을 부여하는 대상을 프로젝트 전체가 아니라 특정 버킷이나 데이터셋으로 좁힘으로써, 영향 범위를 한정할 수 있습니다. 기본 서비스 계정의 유용이나 광범위한 역할 부여, 개인 계정으로의 실행은, 모두 최소 권한과 운영 안정성을 해칩니다."
  },
  refs: [],
  keywords: [
    ["パイプライン専用のサービス アカウント・必要な権限だけ", "누가 × 무엇을 최소로", "A가 정답"],
    ["書き込み先のバケットに対してのみ", "<mark>어디에</mark>도 최소로(리소스 단위)", "E가 정답"],
    ["既定の Compute Engine サービス アカウント", "넓은 권한 + 다른 워크로드와 공유", "B 제외"],
    ["オーナー ロール / 個人アカウント", "과다 권한 / 퇴직·이동 시 정지", "C·D 제외"]
  ],
  keywordNote: "일본어 표기: 既定の Compute Engine サービス アカウント = Compute Engine 기본 서비스 계정, オーナー ロール = Owner(소유자) 역할, 個人アカウント = 개인 계정, 責任分界 = 책임 분계(누가 무엇을 했는지 구분), スコープを絞る = 범위를 좁히다, 影響範囲 = 영향 범위(blast radius), 退職・異動 = 퇴직·이동.",
  whyWrong: "",
  whyRight: "<p>최소 권한은 두 축으로 좁힙니다: <b>누가</b>(전용 서비스 계정) × <b>무엇을</b>(필요한 권한만) × <b>어디에</b>(특정 리소스만).</p>\n<div class=\"tbl\"><table><thead><tr><th>파이프라인 조작</th><th>부여 예(리소스 단위)</th></tr></thead><tbody>\n<tr><td>BigQuery에서 읽기</td><td>대상 <b>데이터셋</b>에 BigQuery 데이터 뷰어 + 프로젝트에 작업 사용자(쿼리 실행)</td></tr>\n<tr><td>Cloud Storage에 아티팩트 쓰기</td><td>대상 <b>버킷</b>에만 Storage 객체 사용자(E)</td></tr>\n<tr><td>모델 업로드</td><td>Agent Platform 사용자(또는 필요 권한만 담은 커스텀 역할, 2세트 Q27)</td></tr>\n</tbody></table></div>\n<pre><code>PipelineJob.submit(service_account=\"pipeline-runner@proj.iam.gserviceaccount.com\")   # 전용 SA 지정(A)</code></pre>",
  others: {
    B: "Compute Engine 기본 서비스 계정은 넓은 권한을 갖기 쉽고 다른 워크로드와 공유되어, 최소 권한과 책임 분계(누가 무엇을 했나 구분) 모두 해칩니다.",
    C: "소유자 역할은 모든 조작이 가능해 최소 권한에서 크게 벗어납니다.",
    D: "개인 계정으로 돌리면 실행자마다 동작이 달라지고, 퇴직·이동 시 파이프라인이 멈춥니다. 자동 처리는 전용 서비스 계정으로 합니다."
  },
  rules: [
    ["자동 실행 주체", "용도별 전용 서비스 계정"],
    ["권한 범위", "필요 조작만 + 특정 버킷·데이터셋 단위"],
    ["기본 SA·소유자·편집자", "과다 권한(오답)"],
    ["개인 계정 실행", "운영 불안정(오답)"]
  ],
  oneLine: "파이프라인은 전용 서비스 계정으로 실행하고, 필요한 조작의 권한만 프로젝트 전체가 아닌 특정 버킷·데이터셋 단위로 부여한다.",
  tip: "최소 권한 3축: 누가(전용 SA), 무엇을(필요 권한·필요하면 커스텀 역할, 2세트 Q27), 어디에(리소스 단위: 버킷·데이터셋·엔드포인트). 오답 단골: 기본 Compute Engine SA, 소유자·편집자, 개인 계정, 서비스 계정 키 배포."
},
{
  id: 243,
  title: "파이프라인 컴포넌트 간 데이터셋·모델 전달을 나중에 계보 추적 가능하게 → 입출력을 아티팩트로 선언하고 아티팩트 참조로 전달(ML Metadata 자동 기록)",
  added: "2026-12-07",
  guess: true,
  tags: ["Agent Platform Pipelines", "아티팩트", "계보", "ML Metadata", "KFP", "재현성"],
  mine: "D",
  correct: "D",
  section: "5.1",
  freq: "high",
  freqNote: "5.1 파이프라인 구축(Pipelines high)이고, 시험 가이드에 이름이 나오는 ML Metadata(2.3 계보)와 직결됩니다. <b>계보 = 아티팩트 선언 → ML Metadata 자동 기록</b>을 가져가면 됩니다.",
  question: {
    en: "Agent Platform Pipelines のコンポーネント間で、前処理済みのデータセットや学習済みモデルを受け渡します。後から系譜をたどれるようにしたい場合、コンポーネントの入出力の設計として最も適したものはどれですか。",
    ko: "Agent Platform Pipelines의 컴포넌트 간에, 전처리된 데이터셋이나 학습된 모델을 주고받습니다. 나중에 계보를 추적할 수 있게 하고 싶은 경우, 컴포넌트 입출력의 설계로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "各コンポーネントが実行のたびに固定のパスへ書き込み、次のコンポーネントが同じパスを読み込む", ko: "각 컴포넌트가 실행할 때마다 고정 경로에 쓰고, 다음 컴포넌트가 같은 경로를 읽어 들인다" },
    B: { en: "成果物をコンポーネントの標準出力にログとして書き出す", ko: "산출물을 컴포넌트의 표준 출력에 로그로 내보낸다" },
    C: { en: "成果物を base64 に変換して文字列パラメータとして渡す", ko: "산출물을 base64로 변환해 문자열 파라미터로 전달한다" },
    D: { en: "入出力をアーティファクトとして宣言し、パスではなくアーティファクトの参照で受け渡す", ko: "입출력을 아티팩트로 선언하고, 경로가 아니라 아티팩트 참조로 주고받는다" }
  },
  explanation: {
    A: { en: "実行ごとの成果物が上書きされ、どの実行がどの成果物を使ったのかを後から特定できません。", ko: "실행마다의 산출물이 덮어쓰여, 어느 실행이 어느 산출물을 썼는지 나중에 특정할 수 없습니다." },
    B: { en: "大きなデータの受け渡しに適さず、構造化された系譜の記録にもなりません。", ko: "큰 데이터의 전달에 적합하지 않고, 구조화된 계보 기록도 되지 않습니다." },
    C: { en: "サイズの制約が厳しく、系譜の記録という目的にも合致しません。", ko: "크기 제약이 엄격하고, 계보 기록이라는 목적에도 부합하지 않습니다." },
    D: { en: "正解です。アーティファクトとして宣言すればメタデータ ストアに型と場所が記録され、どの実行がどれを生成し消費したかを追跡できます。", ko: "정답입니다. 아티팩트로 선언하면 메타데이터 저장소에 타입과 위치가 기록되어, 어느 실행이 어느 것을 생성하고 소비했는지 추적할 수 있습니다." }
  },
  explanationAll: {
    en: "コンポーネントの入出力をアーティファクトとして宣言すると、その型と保存場所、生成した実行との関係がメタデータ ストアに記録されます。これによりモデルから遡って入力データセットや中間成果物を特定でき、監査や再現に必要な系譜が自動的に構築されます。Agent Platform Pipelines ではこの記録先が Agent Platform ML Metadata であり、コンソールの系譜グラフからどの実行がどのアーティファクトを生成し消費したかをたどれます。固定パスへの読み書きは実行ごとの区別ができず、系譜が失われます。",
    ko: "컴포넌트의 입출력을 아티팩트로 선언하면, 그 타입과 저장 위치, 생성한 실행과의 관계가 메타데이터 저장소에 기록됩니다. 이로써 모델에서 거슬러 올라가 입력 데이터셋이나 중간 산출물을 특정할 수 있어, 감사나 재현에 필요한 계보가 자동으로 구축됩니다. Agent Platform Pipelines에서는 이 기록처가 Agent Platform ML Metadata이며, 콘솔의 계보 그래프에서 어느 실행이 어느 아티팩트를 생성하고 소비했는지 추적할 수 있습니다. 고정 경로로의 읽고 쓰기는 실행마다의 구분이 되지 않아, 계보가 사라집니다."
  },
  refs: [],
  concepts: "<p><b>아티팩트 vs 파라미터 (KFP)</b></p>\n<div class=\"tbl\"><table><thead><tr><th></th><th>파라미터</th><th>아티팩트</th></tr></thead><tbody>\n<tr><td>내용</td><td>작은 값(문자열·숫자·리스트)</td><td>파일 산출물(데이터셋·모델·지표)</td></tr>\n<tr><td>전달</td><td>값 자체</td><td>저장 위치(URI) 참조</td></tr>\n<tr><td>메타데이터</td><td>실행 입력값으로 기록</td><td>타입·위치·생성/소비 실행이 <b>계보</b>로 기록</td></tr>\n<tr><td>예</td><td><code>learning_rate: float</code></td><td><code>Input[Dataset]</code>, <code>Output[Model]</code></td></tr>\n</tbody></table></div>",
  keywords: [
    ["後から系譜をたどれる", "생성·소비 관계를 구조적으로 기록해야 함", "B 제외(로그)"],
    ["固定のパスへ書き込み", "실행마다 덮어씀 → 구분 불가", "A 제외"],
    ["base64 文字列パラメータ", "크기 제약·계보 아님", "C 제외"],
    ["アーティファクトとして宣言・参照で受け渡す", "<mark>ML Metadata에 타입·위치·실행 관계 자동 기록</mark>", "D가 정답"]
  ],
  keywordNote: "일본어 표기: 系譜 = lineage(계보), アーティファクト = artifact(아티팩트), メタデータ ストア = metadata store, 系譜グラフ = 계보 그래프, 成果物 = 산출물, 受け渡す = 주고받다, 標準出力 = 표준 출력, 遡る = 거슬러 올라가다, Agent Platform ML Metadata(옛 Vertex ML Metadata).",
  whyWrong: "",
  whyRight: "<p><b>계보(lineage)</b> = “이 모델은 어떤 데이터·어떤 실행에서 나왔나”의 연결 기록입니다. KFP에서 입출력을 <mark>아티팩트(Dataset·Model 등 타입)</mark>로 선언하면, 파이프라인이 실행마다 고유 경로를 자동으로 잡고 <b>타입·위치·생성/소비한 실행</b>을 <mark>ML Metadata</mark>(메타데이터 저장소)에 자동 기록합니다.</p>\n<pre><code>@dsl.component\ndef preprocess(raw: Input[Dataset], out: Output[Dataset]): ...\n@dsl.component\ndef train(data: Input[Dataset], model: Output[Model]): ...\n\n# 실행마다 gs://…/run-123/preprocess/out 같은 고유 경로가 자동 할당\n# ML Metadata: 실행 run-123 ─생성→ Dataset ─소비→ train ─생성→ Model\n#  → 콘솔 계보 그래프에서 Model → 입력 Dataset까지 거슬러 추적</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>전달 방식</th><th>문제</th></tr></thead><tbody>\n<tr><td>고정 경로(A)</td><td>실행마다 덮어씀 → 어느 실행의 산출물인지 모름</td></tr>\n<tr><td>표준 출력 로그(B)</td><td>큰 데이터 부적합, 구조화된 기록 아님</td></tr>\n<tr><td>base64 문자열 파라미터(C)</td><td>크기 제약, 계보 기록 아님</td></tr>\n<tr><td><b>아티팩트 선언(D)</b></td><td>실행별 고유 위치 + 메타데이터 자동 기록</td></tr>\n</tbody></table></div>\n<p>파라미터(문자열·숫자, 2세트 Q37)는 작은 설정값, 아티팩트는 데이터·모델 같은 파일 산출물에 씁니다.</p>",
  others: {
    A: "고정 경로는 실행할 때마다 덮어써져, 어느 실행이 어느 산출물을 만들고 썼는지 나중에 알 수 없습니다.",
    B: "표준 출력 로그는 큰 데이터 전달에 맞지 않고, 구조화된 계보 기록도 아닙니다.",
    C: "base64 문자열 파라미터는 크기 제약이 엄격하고 계보 기록이라는 목적에도 맞지 않습니다."
  },
  rules: [
    ["데이터셋·모델 전달 + 계보 추적", "입출력을 아티팩트로 선언(ML Metadata 자동 기록)"],
    ["작은 설정값(경로 문자열·하이퍼파라미터)", "파이프라인 파라미터(2세트 Q37)"],
    ["고정 경로·로그·base64", "계보 소실·크기 제약(오답)"]
  ],
  oneLine: "컴포넌트 간 데이터셋·모델은 아티팩트로 선언해 참조로 넘기면, 실행별 고유 위치와 생성·소비 관계가 ML Metadata에 자동 기록되어 계보를 추적할 수 있다.",
  tip: "KFP 타입: <code>Input[Dataset]</code>·<code>Output[Model]</code>·<code>Output[Metrics]</code> 등. 아티팩트를 쓰면 ① 실행별 고유 경로(덮어쓰기 없음) ② ML Metadata 계보 ③ 실행 캐시(1세트 Q41)의 입력 비교가 모두 자동입니다. 2세트 Q15(데이터셋 버전 + 메타데이터)와 같은 계보 이야기입니다."
},
{
  id: 244,
  title: "MLOps 성숙도: 노트북 수작업 + GCS로 모델 인계 체제의 다음 단계 → 학습·평가·모델 등록을 자동 파이프라인으로 구축",
  added: "2026-12-07",
  tags: ["MLOps 성숙도", "Agent Platform Pipelines", "Model Registry", "자동화", "재현성", "CT"],
  mine: "C",
  correct: "C",
  section: "5.2",
  freq: "high",
  freqNote: "5.2 CI/CD/CT와 MLOps 성숙도에 해당하고 CLAUDE.md 기준 high(Pipelines·CI/CD/CT)입니다. <b>레벨 0(수동) → 1(파이프라인 + CT) → 2(CI/CD)</b>와 각 단계의 다음 한 걸음을 가져가면 됩니다.",
  question: {
    en: "ある企業が MLOps の成熟度を評価しています。現状は、データ サイエンティストが Workbench のノートブックで手動でモデルを作り、完成したモデル ファイルを Cloud Storage 経由で運用チームへ渡してデプロイしてもらう体制です。次の段階へ進むために優先度が最も高い取り組みはどれですか。",
    ko: "어떤 기업이 MLOps 성숙도를 평가하고 있습니다. 현재는, 데이터 과학자가 Workbench 노트북에서 수동으로 모델을 만들고, 완성된 모델 파일을 Cloud Storage 경유로 운영 팀에 넘겨 배포해 받는 체제입니다. 다음 단계로 나아가기 위해 우선도가 가장 높은 대처는 무엇입니까?"
  },
  options: {
    A: { en: "より高性能な GPU を購入してトレーニング時間を短縮する", ko: "더 고성능 GPU를 구입해 학습 시간을 단축한다" },
    B: { en: "使用する ML フレームワークを最新のものへ移行する", ko: "사용하는 ML 프레임워크를 최신 것으로 이행한다" },
    C: { en: "トレーニングから評価、モデルの登録までを自動化されたパイプラインとして構築する", ko: "학습부터 평가, 모델 등록까지를 자동화된 파이프라인으로 구축한다" },
    D: { en: "データ サイエンティストの人数を増やし、ノートブックの実行環境も個人ごとに用意する", ko: "데이터 과학자 인원을 늘리고, 노트북 실행 환경도 개인별로 준비한다" }
  },
  explanation: {
    A: { en: "計算資源の増強はプロセスの成熟度を上げるものではなく、手作業に依存した構造は変わりません。", ko: "계산 자원 증강은 프로세스 성숙도를 올리는 것이 아니며, 수작업에 의존한 구조는 변하지 않습니다." },
    B: { en: "技術の刷新であって、手動の受け渡しという運用上の課題は解決しません。", ko: "기술 쇄신이지, 수동 인계라는 운영상 과제는 해결하지 않습니다." },
    C: { en: "正解です。手作業のノートブック中心の体制から抜け出す第一歩は、一連の手順を再実行可能なパイプラインとして自動化することです。", ko: "정답입니다. 수작업 노트북 중심 체제에서 벗어나는 첫걸음은, 일련의 절차를 재실행 가능한 파이프라인으로 자동화하는 것입니다." },
    D: { en: "手作業のプロセスをそのまま拡大することになり、属人性と再現性の問題はむしろ悪化します。", ko: "수작업 프로세스를 그대로 확대하게 되어, 속인성과 재현성 문제는 오히려 악화됩니다." }
  },
  explanationAll: {
    en: "手作業中心の段階から次へ進む鍵は、実験から本番への道筋を自動化されたパイプラインとして表現することです。データの準備、トレーニング、評価、モデルの登録までを再実行可能なパイプラインにすることで、再現性が確保され、以降の継続的トレーニングや自動デプロイの土台ができます。Google Cloud では、この一連の手順を Agent Platform Pipelines として実装し、生成したモデルを Model Registry に登録するところまでを 1 回の実行に含めるのが出発点になります。計算資源やフレームワーク、人員の増強は、プロセスそのものの成熟には直結しません。",
    ko: "수작업 중심 단계에서 다음으로 나아가는 열쇠는, 실험에서 프로덕션으로의 경로를 자동화된 파이프라인으로 표현하는 것입니다. 데이터 준비, 학습, 평가, 모델 등록까지를 재실행 가능한 파이프라인으로 함으로써, 재현성이 확보되고, 이후의 지속적 학습이나 자동 배포의 토대가 생깁니다. Google Cloud에서는, 이 일련의 절차를 Agent Platform Pipelines로 구현하고, 생성한 모델을 Model Registry에 등록하는 데까지를 1회 실행에 포함하는 것이 출발점이 됩니다. 계산 자원이나 프레임워크, 인원 증강은, 프로세스 자체의 성숙에는 직결되지 않습니다."
  },
  refs: [],
  keywords: [
    ["ノートブックで手動・モデル ファイルを渡す", "MLOps <mark>레벨 0</mark>(수동 프로세스)", "—"],
    ["次の段階・優先度が最も高い", "프로세스 성숙(구조 변화)이 목표", "A·B 제외(GPU·프레임워크)"],
    ["人数を増やし個人ごとの環境", "수작업 확대 → 속인성·재현성 악화", "D 제외"],
    ["トレーニングから評価・登録までをパイプライン", "<mark>레벨 1의 토대</mark>", "C가 정답"]
  ],
  keywordNote: "일본어 표기: 成熟度 = 성숙도, 手作業 / 手動 = 수작업·수동, 受け渡し = 인계, 属人性 = 속인성(특정 사람에게 의존), 再実行可能 = 재실행 가능, 道筋 = 경로, 土台 = 토대, 刷新 = 쇄신, Workbench(옛 Vertex AI Workbench).",
  whyWrong: "",
  whyRight: "<p>현재 = 노트북 수작업 + 파일 인계 = <b>MLOps 레벨 0</b>(수동 프로세스). 다음 단계(레벨 1)의 핵심은 <mark>학습 → 평가 → 모델 등록을 재실행 가능한 자동 파이프라인으로</mark> 만드는 것입니다. 그래야 재현성이 생기고, 그 위에 CT(지속적 학습)·자동 배포를 얹을 수 있습니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>레벨</th><th>모습</th><th>다음으로 가는 열쇠</th></tr></thead><tbody>\n<tr><td>0 수동</td><td>노트북 수작업, 파일로 인계(이번 문제)</td><td><b>파이프라인 자동화</b>(Pipelines + Model Registry)</td></tr>\n<tr><td>1 파이프라인 + CT</td><td>파이프라인이 트리거로 재학습·검증</td><td>파이프라인 자체의 CI/CD</td></tr>\n<tr><td>2 CI/CD</td><td>파이프라인 코드 변경도 자동 테스트·배포(Cloud Build)</td><td>—</td></tr>\n</tbody></table></div>\n<p>GPU·프레임워크·인원은 “더 빠르게·더 많이” 할 뿐, 수작업 구조(속인성·재현성)는 그대로입니다.</p>",
  others: {
    A: "고성능 GPU는 학습을 빠르게 할 뿐, 노트북 수작업·파일 인계라는 구조는 그대로입니다.",
    B: "프레임워크 갱신은 기술 교체일 뿐 수동 인계라는 운영 과제를 해결하지 않습니다.",
    D: "사람과 개인 환경을 늘리면 수작업이 확대되어 속인성·재현성 문제가 오히려 커집니다."
  },
  rules: [
    ["레벨 0(노트북 수작업·파일 인계) → 다음", "학습·평가·등록 자동 파이프라인"],
    ["레벨 1 → 다음", "파이프라인 코드의 CI/CD(Cloud Build, 1세트 Q40)"],
    ["GPU·프레임워크·인원 증강", "프로세스 성숙 아님(오답)"]
  ],
  oneLine: "노트북 수작업과 파일 인계(MLOps 레벨 0)에서 다음 단계로 가려면 학습부터 평가·Model Registry 등록까지를 재실행 가능한 자동 파이프라인으로 만든다.",
  tip: "MLOps 성숙도 문제는 “현재 레벨 → 바로 다음 한 걸음”을 고르는 문제입니다. 레벨 0이면 파이프라인화(CT·CI/CD는 그 다음), 레벨 1이면 CI/CD. 자원·도구·인원 증강은 성숙도를 올리지 않습니다. 1세트 Q44(CT 효과)와 함께 보세요."
},
{
  id: 245,
  title: "Model Monitoring에서 프로덕션 입력이 학습 시와 어긋나는지(스큐) 감지할 기준선 → 모델 학습에 쓴 데이터셋",
  added: "2026-12-07",
  tags: ["Model Monitoring", "기준선", "학습-서빙 스큐", "드리프트", "입력 분포"],
  mine: "D",
  correct: "B",
  section: "6.2",
  freq: "high",
  freqNote: "시험 가이드 6.2 Model Monitoring·스큐/드리프트에 해당하고 CLAUDE.md 기준 high입니다. <b>스큐 기준선 = 학습 데이터, 드리프트 기준선 = 과거 프로덕션</b>이 Model Monitoring 설정의 기본입니다.",
  question: {
    en: "Model Monitoring の構成でベースラインを指定する必要があります。目的は、本番に届く入力データがトレーニング時と食い違っていないかを検知することです。ベースラインとして指定すべきものはどれですか。",
    ko: "Model Monitoring 구성에서 기준선(베이스라인)을 지정해야 합니다. 목적은, 프로덕션에 도착하는 입력 데이터가 학습 시와 어긋나 있지 않은지를 검지하는 것입니다. 기준선으로 지정해야 할 것은 무엇입니까?"
  },
  options: {
    A: { en: "直近 1 時間の本番の推論リクエスト", ko: "최근 1시간의 프로덕션 추론 요청" },
    B: { en: "モデルのトレーニングに使用したデータセット", ko: "모델 학습에 사용한 데이터셋" },
    C: { en: "ランダムに生成した合成データ", ko: "무작위로 생성한 합성 데이터" },
    D: { en: "モデルの評価に使用したテスト データの予測結果", ko: "모델 평가에 사용한 테스트 데이터의 예측 결과" }
  },
  explanation: {
    A: { en: "直近の本番データを基準にすると、本番同士の時間変化（ドリフト）の検知にはなりますが、トレーニングとの食い違いは検知できません。", ko: "최근 프로덕션 데이터를 기준으로 하면, 프로덕션끼리의 시간 변화(드리프트) 검지는 되지만, 학습과의 어긋남은 검지할 수 없습니다." },
    B: { en: "正解です。トレーニング時の分布と本番の入力を比較することが、トレーニング / サービング スキューの検知そのものです。", ko: "정답입니다. 학습 시의 분포와 프로덕션 입력을 비교하는 것이, 학습 / 서빙 스큐 검지 그 자체입니다." },
    C: { en: "実際のデータ分布と無関係な基準であり、意味のある比較になりません。", ko: "실제 데이터 분포와 무관한 기준이라, 의미 있는 비교가 되지 않습니다." },
    D: { en: "予測の出力であって入力特徴量の分布ではなく、入力側の食い違いを検知する基準にはなりません。", ko: "예측의 출력이지 입력 특징량의 분포가 아니라, 입력 측의 어긋남을 검지하는 기준이 되지 않습니다." }
  },
  explanationAll: {
    en: "監視の目的によってベースラインの選び方が変わります。トレーニング / サービング スキュー（トレーニング時と本番入力の食い違い）を検知したい場合はトレーニング データセットをベースラインに指定し、本番データが時間とともに変化していく予測ドリフトを検知したい場合は、過去の一定期間の本番データをベースライン データセットとして指定します（トレーニング データを与えない構成で予測ドリフトの検知になるバージョンもあります）。本問はトレーニングとの食い違いが目的なのでトレーニング データが正解です。",
    ko: "감시 목적에 따라 기준선 선택 방법이 바뀝니다. 학습 / 서빙 스큐(학습 시와 프로덕션 입력의 어긋남)를 검지하고 싶은 경우에는 학습 데이터셋을 기준선으로 지정하고, 프로덕션 데이터가 시간과 함께 변화해 가는 예측 드리프트를 검지하고 싶은 경우에는, 과거 일정 기간의 프로덕션 데이터를 기준선 데이터셋으로 지정합니다(학습 데이터를 주지 않는 구성으로 예측 드리프트 검지가 되는 버전도 있습니다). 본 문제는 학습과의 어긋남이 목적이므로 학습 데이터가 정답입니다."
  },
  refs: [],
  keywords: [
    ["本番に届く入力データ", "비교 대상 = 프로덕션 <b>입력</b>", "D 제외(예측 = 출력)"],
    ["トレーニング時と食い違っていないか", "<mark>학습-서빙 스큐</mark> 감지", "A 제외(최근 프로덕션 = 드리프트용)"],
    ["ランダムに生成した合成データ", "실제 분포와 무관", "C 제외"],
    ["トレーニングに使用したデータセット", "<mark>스큐 기준선</mark>", "B가 정답"]
  ],
  keywordNote: "일본어 표기: ベースライン = baseline(기준선), トレーニング / サービング スキュー = training-serving skew(공식 표기 トレーニング サービング スキュー), 予測ドリフト = prediction drift, 食い違い = 어긋남, 入力特徴量 = 입력 특징량, 合成データ = 합성 데이터, 直近 = 최근.",
  whyWrong: "<p>D(테스트 데이터의 예측 결과)를 고른 것은 “모델이 학습 때 보인 성능”을 기준으로 삼으면 된다고 생각했기 때문일 것입니다. 하지만 질문은 <b>入力データ</b>(입력)의 어긋남입니다. 예측 결과는 모델의 <b>출력</b>이라, 입력 특징량 분포와 비교할 수 없습니다.</p>\n<p>기준선 선택은 “<b>무엇과 무엇을 비교하나</b>”로 정합니다: 프로덕션 <u>입력</u>을 학습 <u>입력</u>과 비교 → 기준선 = 학습 데이터셋. 같은 종류(입력 vs 입력)끼리 비교해야 합니다.</p>",
  whyRight: "<p>목적 “프로덕션 입력이 <b>학습 시</b>와 어긋나는가” = <mark>학습-서빙 스큐</mark> 감지. 그러려면 기준선이 <mark>학습에 쓴 데이터셋</mark>이어야 합니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>감시 목적</th><th>기준선</th><th>비교 대상</th></tr></thead><tbody>\n<tr><td><b>스큐</b>(학습 vs 프로덕션)</td><td><b>학습 데이터셋</b></td><td>프로덕션 입력</td></tr>\n<tr><td><b>드리프트</b>(프로덕션의 시간 변화)</td><td>과거 일정 기간의 프로덕션 데이터</td><td>최근 프로덕션 입력</td></tr>\n</tbody></table></div>\n<p>오답 A(최근 1시간 프로덕션)는 드리프트용 기준선, D(예측 결과)는 출력이라 입력 비교 불가, C(합성 데이터)는 무의미한 기준입니다.</p>",
  others: {
    A: "최근 프로덕션 데이터를 기준으로 하면 프로덕션끼리의 시간 변화(드리프트)는 잡지만, 학습과의 어긋남(스큐)은 잡지 못합니다.",
    C: "무작위 합성 데이터는 실제 분포와 무관해 의미 있는 비교가 되지 않습니다.",
    D: "테스트 데이터의 예측 결과는 모델의 출력이라 입력 특징량 분포와 비교할 수 없습니다."
  },
  rules: [
    ["프로덕션 입력 vs 학습 시(스큐)", "기준선 = 학습 데이터셋"],
    ["프로덕션 입력의 시간 변화(드리프트)", "기준선 = 과거 일정 기간 프로덕션"],
    ["예측 결과·합성 데이터", "입력 비교 기준 아님(오답)"]
  ],
  oneLine: "프로덕션 입력이 학습 시와 어긋나는지(학습-서빙 스큐) 감지하려면 Model Monitoring 기준선을 학습에 쓴 데이터셋으로 지정한다(드리프트면 과거 프로덕션 데이터).",
  tip: "기준선은 “무엇과 비교하나”로 정합니다: 스큐 = 학습 데이터 vs 프로덕션, 드리프트 = 과거 프로덕션 vs 최근 프로덕션. 비교는 항상 입력끼리(또는 출력끼리). 1세트 Q45(스큐·드리프트 감지)의 설정 버전입니다."
},
{
  id: 246,
  title: "정답 라벨이 3개월 늦어 정확도를 실시간 추적 불가, 열화 조기 감지 대체 감시 → 입력 특징량 분포와 예측 분포의 변화 감시",
  added: "2026-12-07",
  tags: ["Model Monitoring", "라벨 지연", "데이터 드리프트", "예측 드리프트", "대리 지표"],
  mine: "A",
  correct: "A",
  section: "6.2",
  freq: "high",
  freqNote: "시험 가이드 6.2 Model Monitoring·드리프트에 해당하고 CLAUDE.md 기준 high입니다. <b>라벨이 늦으면 입력·예측 분포를 대리 신호로</b>가 운영 모니터링의 단골 패턴입니다.",
  question: {
    en: "Agent Platform Endpoints で運用している表形式データの分類モデルについて、正解ラベルが得られるまでに 3 か月かかるため、精度指標をリアルタイムに追跡できません。モデルの劣化を早期に察知するための代替的な監視方法として最も適したものはどれですか。",
    ko: "Agent Platform Endpoints에서 운영하고 있는 표 형식 데이터 분류 모델에 대해, 정답 라벨을 얻기까지 3개월이 걸리기 때문에, 정확도 지표를 실시간으로 추적할 수 없습니다. 모델 열화를 조기에 알아차리기 위한 대체 감시 방법으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "入力特徴量の分布と、モデルが出力する予測の分布の変化を監視する", ko: "입력 특징량의 분포와, 모델이 출력하는 예측의 분포 변화를 감시한다" },
    B: { en: "正解ラベルが揃う 3 か月後まで待って精度を評価する", ko: "정답 라벨이 갖춰지는 3개월 후까지 기다려 정확도를 평가한다" },
    C: { en: "モデルのファイル サイズとバージョン数を監視する", ko: "모델의 파일 크기와 버전 수를 감시한다" },
    D: { en: "推論エンドポイントのレイテンシとエラー率、スループットのみを監視する", ko: "추론 엔드포인트의 지연 시간과 오류율, 처리량만 감시한다" }
  },
  explanation: {
    A: { en: "正解です。正解ラベルがなくても入力と出力の分布は即座に得られるため、その変化を劣化の予兆として監視できます。", ko: "정답입니다. 정답 라벨이 없어도 입력과 출력의 분포는 즉시 얻을 수 있으므로, 그 변화를 열화의 징후로 감시할 수 있습니다." },
    B: { en: "早期に察知したいという要件に反します。3 か月間は劣化に気づけません。", ko: "조기에 알아차리고 싶다는 요건에 반합니다. 3개월간은 열화를 알아차릴 수 없습니다." },
    C: { en: "静的な属性であり、モデルの予測性能の変化とは関係がありません。", ko: "정적인 속성이며, 모델의 예측 성능 변화와는 관계가 없습니다." },
    D: { en: "サービスの健全性を示す運用指標で、予測の中身が劣化しているかどうかは分かりません。", ko: "서비스 건전성을 나타내는 운영 지표로, 예측 내용이 열화되고 있는지는 알 수 없습니다." }
  },
  explanationAll: {
    en: "正解ラベルの取得に時間差がある場合、精度指標の直接監視は現実的ではありません。代わりに、正解を必要としない指標として入力特徴量の分布の変化（データドリフト）と、モデルが出力する予測の分布の変化（予測ドリフト）を監視します。これらの変化は精度劣化の予兆となることが多く、閾値を超えた時点で調査や再トレーニングのトリガーにできます。表形式のモデルであれば Model Monitoring on Agent Platform でこれらの分布の変化を継続的に検知し、しきい値を超えた際のアラートを構成できます。",
    ko: "정답 라벨 취득에 시간 차가 있는 경우, 정확도 지표의 직접 감시는 현실적이지 않습니다. 대신, 정답을 필요로 하지 않는 지표로서 입력 특징량 분포의 변화(데이터 드리프트)와, 모델이 출력하는 예측 분포의 변화(예측 드리프트)를 감시합니다. 이러한 변화는 정확도 열화의 징후가 되는 경우가 많아, 임곗값을 넘은 시점에서 조사나 재학습의 트리거로 할 수 있습니다. 표 형식 모델이라면 Model Monitoring on Agent Platform에서 이러한 분포 변화를 지속적으로 검지하고, 임곗값을 넘었을 때의 알림을 구성할 수 있습니다."
  },
  refs: [],
  keywords: [
    ["正解ラベルが得られるまでに 3 か月", "정확도 직접 감시 불가", "B 제외(3개월 대기)"],
    ["早期に察知・代替的な監視", "라벨 없이 바로 얻는 신호 필요", "—"],
    ["ファイル サイズ / レイテンシ・エラー率", "정적 속성 / 서비스 건전성(예측 품질 아님)", "C·D 제외"],
    ["入力特徴量の分布と予測の分布", "<mark>데이터 드리프트 + 예측 드리프트</mark>", "A가 정답"]
  ],
  keywordNote: "일본어 표기: 正解ラベル = 정답 라벨(ground truth), 予測の分布 = 예측 분포, 予測ドリフト = prediction drift, データドリフト = data drift, 予兆 = 징후, 代替的 = 대체적, 察知 = 알아차림, 健全性 = 건전성, 時間差 = 시간 차, Model Monitoring on Agent Platform(옛 Vertex AI Model Monitoring).",
  whyWrong: "",
  whyRight: "<p>정답 라벨이 3개월 늦게 옴 → 정확도를 바로 잴 수 없음. 그래도 <b>입력과 출력은 요청 즉시</b> 손에 들어옵니다. 그래서 <mark>라벨 없이 볼 수 있는 대리 신호</mark>로 감시합니다.</p>\n<div class=\"tbl\"><table><thead><tr><th>신호</th><th>무엇의 변화</th><th>라벨</th></tr></thead><tbody>\n<tr><td>데이터 드리프트</td><td>입력 특징량 분포 P(x)</td><td>불필요</td></tr>\n<tr><td>예측 드리프트</td><td>모델 출력 분포(예: 양성 예측 비율 5% → 15%)</td><td>불필요</td></tr>\n<tr><td>특징 기여도 드리프트(1세트 Q49)</td><td>예측 근거 비중</td><td>불필요</td></tr>\n<tr><td>정확도</td><td>예측 vs 정답</td><td>필요(3개월 후 확정 평가용)</td></tr>\n</tbody></table></div>\n<p>이 분포 변화는 정확도 열화의 <b>징후</b>입니다. 임곗값 초과 시 알림 → 조사·재학습 트리거. 라벨이 도착하면 정확도로 사후 확인합니다(콘셉트 드리프트는 결국 라벨로만 확정, 1세트 Q46).</p>",
  others: {
    B: "3개월을 기다리면 그동안 열화를 알 수 없어 “조기에”라는 요건에 어긋납니다.",
    C: "파일 크기·버전 수는 정적 속성이라 예측 성능 변화와 관계없습니다.",
    D: "지연·오류율·처리량은 서비스가 살아 있는지(건전성)를 보는 운영 지표라 예측 내용의 품질 저하는 알 수 없습니다."
  },
  rules: [
    ["정답 라벨이 늦음 + 조기 감지", "입력 분포(데이터 드리프트) + 예측 분포(예측 드리프트) 감시"],
    ["라벨 도착 후", "정확도로 확정 평가(콘셉트 드리프트 확인)"],
    ["지연·오류율·처리량", "서비스 건전성(예측 품질 아님)"],
    ["정적 속성(크기·버전 수)", "무관(오답)"]
  ],
  oneLine: "정답 라벨이 늦게 오면 정확도 대신 라벨 없이 바로 얻는 입력 특징량 분포와 예측 분포의 변화를 감시해 열화 징후를 조기에 잡는다.",
  tip: "감시 지표 3층: ① 운영(지연·오류율·처리량) = 서비스가 살아 있나 ② 분포(입력·예측·기여도 드리프트) = 라벨 없이 열화 징후 ③ 정확도 = 라벨 필요, 확정 평가. 라벨이 늦을수록 ②가 주력. 2세트 Q28(요청·응답 로깅)로 입력·예측을 쌓아 두면 분석에도 쓸 수 있습니다."
},
{
  id: 247,
  title: "생성 AI 어시스턴트에서 유해 출력 차단 + 정당한 답변 과잉 차단 회피 → 유해 카테고리별 안전 필터 임곗값을 설정하고 실제 데이터로 평가·조정",
  added: "2026-12-07",
  tags: ["안전 필터", "생성 AI", "책임 있는 AI", "임곗값", "오검지 vs 놓침", "Gemini"],
  mine: "C",
  correct: "C",
  section: "6.1",
  freq: "high",
  freqNote: "시험 가이드 6.1이 “安全フィルタ”를 직접 들고 있고 CLAUDE.md 기준 high(책임 있는 AI·생성 AI)입니다. <b>카테고리별 임곗값 + 실데이터로 오검지·놓침 균형</b>을 가져가면 됩니다.",
  question: {
    en: "顧客向けの生成 AI アシスタントで、ハラスメントや危険な内容を含む出力が返らないようにする必要があります。一方で、正当な業務上の問い合わせに対する回答まで過剰にブロックされることも避けたいです。適切な対応はどれですか。",
    ko: "고객용 생성 AI 어시스턴트에서, 괴롭힘이나 위험한 내용을 포함하는 출력이 반환되지 않도록 해야 합니다. 한편, 정당한 업무상 문의에 대한 답변까지 과도하게 차단되는 것도 피하고 싶습니다. 적절한 대응은 무엇입니까?"
  },
  options: {
    A: { en: "すべての有害カテゴリのしきい値を最も厳しい水準に設定し、該当する応答を一律にブロックする", ko: "모든 유해 카테고리의 임곗값을 가장 엄격한 수준으로 설정하고, 해당하는 응답을 일률적으로 차단한다" },
    B: { en: "安全フィルタを無効にしておき、問題が起きた場合に事後対応する", ko: "안전 필터를 비활성화해 두고, 문제가 일어난 경우에 사후 대응한다" },
    C: { en: "有害カテゴリごとに安全フィルタのしきい値を設定し、実データで評価して調整する", ko: "유해 카테고리별로 안전 필터의 임곗값을 설정하고, 실제 데이터로 평가해 조정한다" },
    D: { en: "出力の文字数に上限を設け、長すぎる回答を切り詰めるようにする", ko: "출력 문자 수에 상한을 두고, 너무 긴 답변을 잘라내도록 한다" }
  },
  explanation: {
    A: { en: "有害な出力は減りますが、正当な問い合わせも過剰にブロックされ、要件の後半を満たせません。", ko: "유해한 출력은 줄지만, 정당한 문의도 과도하게 차단되어, 요건의 후반을 충족할 수 없습니다." },
    B: { en: "有害な出力が顧客に届いてしまうため、要件の前半を満たせません。", ko: "유해한 출력이 고객에게 도달해 버리므로, 요건의 전반을 충족할 수 없습니다." },
    C: { en: "正解です。カテゴリごとにブロックの強さを設定できるため、実データで過剰ブロックと見逃しの状況を測りながら調整するのが適切です。", ko: "정답입니다. 카테고리별로 차단 강도를 설정할 수 있으므로, 실제 데이터로 과잉 차단과 놓침 상황을 측정하면서 조정하는 것이 적절합니다." },
    D: { en: "回答の長さと有害性は無関係で、安全性の制御にはなりません。", ko: "답변의 길이와 유해성은 무관해, 안전성 제어가 되지 않습니다." }
  },
  explanationAll: {
    en: "生成 AI の安全フィルタは、有害カテゴリごとにブロックの強さを設定できる設計になっています。厳しくすれば見逃しは減りますが正当な入出力の過剰ブロックが増えるというトレードオフがあるため、実際の入出力を用いて誤検知と見逃しの両方を評価しながらしきい値を調整するのが実務的な進め方です。一律の最厳設定も無効化も、どちらか一方の要件を犠牲にします。",
    ko: "생성 AI의 안전 필터는, 유해 카테고리별로 차단 강도를 설정할 수 있는 설계로 되어 있습니다. 엄격하게 하면 놓침은 줄지만 정당한 입출력의 과잉 차단이 늘어난다는 트레이드오프가 있으므로, 실제 입출력을 이용해 오검지와 놓침 양쪽을 평가하면서 임곗값을 조정하는 것이 실무적인 진행 방법입니다. 일률적인 최엄격 설정도 비활성화도, 어느 한쪽 요건을 희생합니다."
  },
  refs: [],
  keywords: [
    ["ハラスメントや危険な内容を返さない", "놓침 줄이기", "B 제외(필터 비활성화)"],
    ["過剰にブロックされることも避けたい", "오검지 줄이기", "A 제외(전부 최엄격)"],
    ["出力の文字数に上限", "길이와 유해성 무관", "D 제외"],
    ["カテゴリごとのしきい値・実データで評価して調整", "<mark>트레이드오프를 실측으로 조정</mark>", "C가 정답"]
  ],
  keywordNote: "일본어 표기: 安全フィルタ = safety filter(안전 필터), 有害カテゴリ = harm category(유해 카테고리: ハラスメント·ヘイトスピーチ·性的·危険), しきい値 = 임곗값, 過剰ブロック = 과잉 차단, 見逃し = 놓침(false negative), 誤検知 = 오검지(false positive), 一律 = 일률, 事後対応 = 사후 대응.",
  whyWrong: "",
  whyRight: "<p>요건이 둘: ① 유해 출력 차단(<b>놓침</b> 줄이기) ② 정당한 답변 과잉 차단 금지(<b>오검지</b> 줄이기). 이 둘은 트레이드오프라 한쪽 끝(최엄격·비활성화)은 답이 아닙니다. Gemini 안전 필터는 <mark>유해 카테고리별로 차단 임곗값</mark>을 따로 정할 수 있으므로, <mark>실제 데이터로 오검지·놓침을 재며 조정</mark>합니다.</p>\n<pre><code>safety_settings = [\n  SafetySetting(category=HARM_CATEGORY_HARASSMENT,        threshold=BLOCK_LOW_AND_ABOVE),     # 엄격\n  SafetySetting(category=HARM_CATEGORY_DANGEROUS_CONTENT, threshold=BLOCK_MEDIUM_AND_ABOVE),\n  SafetySetting(category=HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold=BLOCK_MEDIUM_AND_ABOVE),\n  SafetySetting(category=HARM_CATEGORY_HATE_SPEECH,       threshold=BLOCK_ONLY_HIGH),        # 업무상 오검지 많으면 완화\n]\n→ 실제 문의 샘플로 차단률·놓침 측정 → 카테고리별 재조정</code></pre>\n<p>2세트 Q13(비용이 다른 오류의 임곗값 조정)과 같은 구조입니다: 임곗값을 올리고 내리면 두 오류가 반대로 움직이므로, 실측으로 균형점을 찾습니다.</p>",
  others: {
    A: "모든 카테고리를 최엄격으로 하면 유해 출력은 줄지만 정당한 문의까지 과잉 차단되어 요건 후반을 못 지킵니다.",
    B: "필터를 끄면 유해 출력이 고객에게 그대로 가서 요건 전반을 못 지킵니다. 사후 대응은 예방이 아닙니다.",
    D: "답변 길이와 유해성은 무관해 안전 제어가 되지 않습니다."
  },
  rules: [
    ["유해 차단 + 과잉 차단 회피", "카테고리별 안전 필터 임곗값 + 실데이터 평가·조정"],
    ["프롬프트 인젝션·민감 데이터 유출(1세트 Q47)", "Model Armor"],
    ["전부 최엄격 / 비활성화", "한쪽 요건 희생(오답)"]
  ],
  oneLine: "유해 출력은 막고 정당한 답변은 막지 않으려면, 안전 필터 임곗값을 유해 카테고리별로 정하고 실제 입출력으로 오검지·놓침을 평가하며 조정한다.",
  tip: "안전 필터 임곗값: BLOCK_LOW_AND_ABOVE(엄격) ~ BLOCK_ONLY_HIGH(완화) ~ BLOCK_NONE. “전부 최엄격”·“끄고 사후 대응”은 두 요건 중 하나를 버리는 오답. 안전 필터 = 유해 콘텐츠 카테고리, Model Armor(1세트 Q47) = 프롬프트 인젝션·탈옥·민감 데이터·악성 URL까지 포함한 입출력 검사로 구분하세요."
},
{
  id: 248,
  title: "직원이 고객 개인정보를 생성 AI 프롬프트에 붙여넣는 위험의 기술적 통제 → 프롬프트를 모델에 보내기 전에 검사해 차단·비식별화",
  added: "2026-12-07",
  tags: ["생성 AI 보안", "PII", "Model Armor", "Sensitive Data Protection", "입력 검사", "데이터 유출 방지"],
  mine: "D",
  correct: "D",
  section: "6.1",
  freq: "high",
  freqNote: "시험 가이드 6.1 “LLM とのセンシティブ データの共有”을 막는 보안 도구 그 자체이고 CLAUDE.md 기준 high(Model Armor·PII)입니다. <b>입력 위험은 모델 앞에서 검사</b>를 가져가면 됩니다.",
  question: {
    en: "社内の従業員が、顧客の個人情報を含む文章をそのまま生成 AI アプリケーションのプロンプトに貼り付けてしまうリスクが指摘されました。技術的な統制として最も適したものはどれですか。",
    ko: "사내 직원이, 고객의 개인정보를 포함하는 문장을 그대로 생성 AI 애플리케이션의 프롬프트에 붙여넣어 버리는 위험이 지적되었습니다. 기술적인 통제로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "利用規約に個人情報を入力しないよう明記し、全従業員に周知する", ko: "이용 약관에 개인정보를 입력하지 않도록 명기하고, 전 직원에게 주지시킨다" },
    B: { en: "モデルが生成した回答のみを検査し、個人情報が含まれていた場合は該当箇所を伏せ字にして返す", ko: "모델이 생성한 답변만 검사하고, 개인정보가 포함되어 있던 경우는 해당 부분을 가림 문자로 해서 반환한다" },
    C: { en: "アプリケーションの利用ログを保存し、月次で監査する", ko: "애플리케이션 이용 로그를 저장하고, 월 단위로 감사한다" },
    D: { en: "プロンプトをモデルへ送る前に検査し、機密情報が含まれる場合はブロックまたは秘匿化する", ko: "프롬프트를 모델에 보내기 전에 검사하고, 기밀 정보가 포함된 경우는 차단 또는 비식별화한다" }
  },
  explanation: {
    A: { en: "重要な補完策ですが、技術的な統制ではなく、誤操作や不注意を防ぐ効果は限定的です。", ko: "중요한 보완책이지만, 기술적인 통제가 아니며, 오조작이나 부주의를 막는 효과는 한정적입니다." },
    B: { en: "出力側だけの対策では、入力として機密情報が送信されてしまう事実は変わりません。", ko: "출력 측만의 대책으로는, 입력으로서 기밀 정보가 송신되어 버리는 사실은 변하지 않습니다." },
    C: { en: "事後の検出には役立ちますが、送信そのものを防止する仕組みではありません。", ko: "사후 검출에는 도움이 되지만, 송신 자체를 방지하는 구조가 아닙니다." },
    D: { en: "正解です。入力がモデルに渡る前段で検査する統制を置けば、意図しない機密情報の送信を実際に止められます。", ko: "정답입니다. 입력이 모델에 건네지기 전 단계에서 검사하는 통제를 두면, 의도치 않은 기밀 정보 송신을 실제로 막을 수 있습니다." }
  },
  explanationAll: {
    en: "機密データが大規模言語モデルへ送信されるリスクには、入力がモデルに到達する前段での検査が有効です。プロンプトを検査して機密情報を検出し、ブロックまたは秘匿化する統制を置くことで、送信そのものを防げます。公式試験ガイドでも、データの引き出しや機密データの共有を防ぐための適切なセキュリティ ツールの利用が挙げられています。周知や事後監査は補完策にとどまります。",
    ko: "기밀 데이터가 대규모 언어 모델로 송신되는 위험에는, 입력이 모델에 도달하기 전 단계에서의 검사가 유효합니다. 프롬프트를 검사해 기밀 정보를 검출하고, 차단 또는 비식별화하는 통제를 둠으로써, 송신 자체를 막을 수 있습니다. 공식 시험 가이드에서도, 데이터 반출이나 기밀 데이터 공유를 막기 위한 적절한 보안 도구 이용이 들어 있습니다. 주지나 사후 감사는 보완책에 그칩니다."
  },
  refs: [],
  keywords: [
    ["個人情報を含む文章をプロンプトに貼り付け", "위험 지점 = <b>입력</b>(모델로 송신)", "B 제외(출력만 검사)"],
    ["技術的な統制", "사람 의존 X", "A 제외(약관·주지)"],
    ["利用ログを月次で監査", "사후 검출, 송신 방지 X", "C 제외"],
    ["モデルへ送る前に検査・ブロックまたは秘匿化", "<mark>모델 앞단 입력 검사</mark>", "D가 정답"]
  ],
  keywordNote: "일본어 표기: 技術的な統制 = 기술적 통제, 秘匿化 = 비식별화·마스킹(de-identification), 伏せ字 = 가림 문자(****), 機密情報 / 個人情報 = 기밀 정보 / 개인정보(PII), 前段 = 앞단, 補完策 = 보완책, 周知 = 주지, 月次 = 월 단위, データの引き出し = 데이터 반출(exfiltration), Sensitive Data Protection(機密データの保護, 옛 Cloud DLP).",
  whyWrong: "",
  whyRight: "<p>위험은 <b>입력</b>(프롬프트)으로 개인정보가 모델에 <b>보내지는 것</b>. 그러므로 통제는 <mark>모델 앞단에서 프롬프트를 검사</mark>해 기밀 정보가 있으면 <mark>차단 또는 비식별화(마스킹)</mark>하는 것입니다. 구현 예: <b>Model Armor</b>의 프롬프트 검사(Sensitive Data Protection 연동), 또는 앱에서 Sensitive Data Protection(옛 Cloud DLP)으로 비식별화 후 전송.</p>\n<pre><code>직원 입력 ─▶ [프롬프트 검사: Model Armor / Sensitive Data Protection]\n                ├ 개인정보 없음 → 모델로 전송\n                └ 개인정보 검출 → 차단 또는 \"고객 [PERSON_NAME] 님의 [PHONE_NUMBER]…\"로 비식별화 후 전송</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>보기</th><th>성격</th><th>판정</th></tr></thead><tbody>\n<tr><td>약관·주지(A)</td><td>사람에 의존(비기술)</td><td>보완책</td></tr>\n<tr><td>출력만 마스킹(B)</td><td>모델 뒤</td><td>이미 송신됨</td></tr>\n<tr><td>로그 월간 감사(C)</td><td>사후</td><td>송신을 못 막음</td></tr>\n<tr><td><b>입력 전 검사(D)</b></td><td>모델 앞, 기술적 예방</td><td>정답</td></tr>\n</tbody></table></div>",
  others: {
    A: "약관 명기·주지는 중요한 보완책이지만 사람의 주의에 의존해 기술적 통제가 아니고, 실수·부주의를 막는 효과가 한정적입니다.",
    B: "출력만 마스킹해도 입력으로 개인정보가 이미 모델에 보내진 사실은 그대로입니다.",
    C: "로그 월간 감사는 사후 검출에는 도움이 되지만 송신 자체를 막지 못합니다."
  },
  rules: [
    ["입력(프롬프트)으로 기밀 정보 송신 위험", "모델 앞단에서 검사 → 차단·비식별화(Model Armor·SDP)"],
    ["출력에 기밀·유해 내용", "출력 검사(Model Armor·안전 필터)"],
    ["약관·교육 / 로그 감사", "보완책 / 사후(오답)"]
  ],
  oneLine: "직원이 개인정보를 프롬프트에 넣는 위험은 모델에 보내기 전에 프롬프트를 검사해 차단·비식별화하는 기술적 통제(Model Armor·Sensitive Data Protection)로 막는다.",
  tip: "위험이 생기는 지점에 통제를 둡니다: 입력으로 새는 위험 → 모델 앞(프롬프트 검사), 출력으로 나가는 위험 → 모델 뒤(응답 검사). Model Armor는 양쪽 다 검사 가능. “약관·교육”, “로그 감사”, “사후 대응”은 기술적 예방을 묻는 문제에서 오답 단골입니다."
},
{
  id: 249,
  title: "Cloud Monitoring 알림을 확실히 알아차리게(평일 낮 채팅, 야간·휴일 온콜 전화), 2개 → 알림 채널 여러 개 등록 + 심각도별 정책 분리(긴급만 온콜)",
  added: "2026-12-07",
  tags: ["Cloud Monitoring", "알림 정책", "알림 채널", "심각도", "온콜", "알림 피로"],
  mine: "CD",
  correct: "DE",
  section: "6.2",
  freq: "mid",
  freqNote: "6.2 모니터링 운영의 세부 설정(Cloud Monitoring 알림 라우팅)이라 mid로 봤습니다. <b>채널 여러 개 + 심각도별 라우팅, 과잉 알림은 역효과</b>를 가져가면 됩니다.",
  question: {
    en: "Cloud Monitoring のアラートが上がったとき、担当者が確実に気づける仕組みを構成します。運用チームは平日日中はチャット、夜間と休日はオンコールの電話で連絡を受ける体制です。適切な構成を 2 つ選んでください。",
    ko: "Cloud Monitoring 알림이 발생했을 때, 담당자가 확실하게 알아차릴 수 있는 구조를 구성합니다. 운영 팀은 평일 낮에는 채팅, 야간과 휴일에는 온콜 전화로 연락을 받는 체제입니다. 적절한 구성을 2개 고르십시오."
  },
  options: {
    A: { en: "すべてのアラートを 1 つのメール アドレスにのみ送る", ko: "모든 알림을 1개의 메일 주소로만 보낸다" },
    B: { en: "アラートを無効にし、担当者が定期的にダッシュボードを確認する", ko: "알림을 비활성화하고, 담당자가 정기적으로 대시보드를 확인한다" },
    C: { en: "しきい値を極端に低く設定してアラートを多く発報させる", ko: "임곗값을 극단적으로 낮게 설정해 알림을 많이 발생시킨다" },
    D: { en: "通知チャネルを複数登録し、アラート ポリシーから必要なチャネルへ配信する", ko: "알림 채널을 여러 개 등록하고, 알림 정책에서 필요한 채널로 전달한다" },
    E: { en: "アラートの重大度に応じてポリシーを分け、緊急度の高いものだけをオンコールへ送る", ko: "알림의 심각도에 따라 정책을 나누고, 긴급도가 높은 것만 온콜로 보낸다" }
  },
  explanation: {
    A: { en: "夜間や休日に確実に気づける体制にならず、重大度の区別もできません。", ko: "야간이나 휴일에 확실히 알아차릴 수 있는 체제가 되지 않고, 심각도 구별도 할 수 없습니다." },
    B: { en: "気づくのが遅れる運用であり、確実に気づける仕組みを作るという要件に反します。", ko: "알아차리는 것이 늦어지는 운영이며, 확실히 알아차릴 수 있는 구조를 만든다는 요건에 반합니다." },
    C: { en: "誤報が増えて通知が形骸化し、重要なアラートが見過ごされる原因になります。", ko: "오보가 늘어 알림이 형식화되고, 중요한 알림을 놓치는 원인이 됩니다." },
    D: { en: "正解です。チャットやメールなど複数の通知先を登録し、ポリシーごとに配信先を指定できます。", ko: "정답입니다. 채팅이나 메일 등 여러 알림 대상을 등록하고, 정책별로 전달 대상을 지정할 수 있습니다." },
    E: { en: "正解です。すべてを同じ経路で通知するとノイズで重要な通知が埋もれるため、重大度で経路を分けるのが実務的です。", ko: "정답입니다. 모든 것을 같은 경로로 알리면 노이즈로 중요한 알림이 묻히므로, 심각도로 경로를 나누는 것이 실무적입니다." }
  },
  explanationAll: {
    en: "アラートの運用では、通知チャネルを複数登録して配信先を選べるようにし、さらにアラートの重大度に応じてポリシーと配信先を分けるのが実務的な設計です。緊急性の高いものだけをオンコールに送り、情報提供にとどまるものはチャットやメールに流すことで、通知の形骸化を防げます。Cloud Monitoring では、メールやモバイル アプリ、Pub/Sub、Webhook、サードパーティのインシデント管理サービスなどを通知チャネルとして登録し、アラート ポリシーごとに送信先を選択できます。しきい値を過度に下げて誤報を増やす運用は、かえって重要な通知を見過ごす原因になります。",
    ko: "알림 운영에서는, 알림 채널을 여러 개 등록해 전달 대상을 고를 수 있게 하고, 나아가 알림의 심각도에 따라 정책과 전달 대상을 나누는 것이 실무적인 설계입니다. 긴급성이 높은 것만 온콜로 보내고, 정보 제공에 그치는 것은 채팅이나 메일로 흘림으로써, 알림의 형식화를 막을 수 있습니다. Cloud Monitoring에서는, 메일이나 모바일 앱, Pub/Sub, Webhook, 서드파티 인시던트 관리 서비스 등을 알림 채널로 등록하고, 알림 정책별로 송신 대상을 선택할 수 있습니다. 임곗값을 과도하게 낮춰 오보를 늘리는 운영은, 오히려 중요한 알림을 놓치는 원인이 됩니다."
  },
  refs: [],
  keywords: [
    ["平日日中はチャット・夜間と休日はオンコール", "전달 경로가 여럿 → 채널 여러 개", "A 제외(메일 1곳)"],
    ["確実に気づける", "신호 대 잡음이 관건(양 아님)", "C 제외(임곗값↓ → 오보·피로)"],
    ["通知チャネルを複数登録", "<mark>알림 채널</mark>", "D가 정답"],
    ["重大度に応じてポリシーを分け・緊急だけオンコール", "<mark>심각도별 라우팅</mark>", "E가 정답"]
  ],
  keywordNote: "일본어 표기: 通知チャネル = notification channel(알림 채널), アラート ポリシー = alerting policy(알림 정책), 重大度 = severity(심각도), オンコール = on-call(온콜), 発報 = 알림 발생, 誤報 = 오보(false alarm), 形骸化 = 형식화(유명무실해짐), 見過ごす = 놓치다, 埋もれる = 묻히다.",
  whyWrong: "<p>D(알림 채널 여러 개)는 맞혔지만 E 대신 C(임곗값을 극단적으로 낮춤)를 골랐습니다. “알림이 많을수록 확실히 알아차린다”는 발상이지만 실제로는 반대입니다. 오보가 쏟아지면 담당자가 알림을 무시하게 되어(<mark>알림 피로 → 형식화</mark>) 정작 중요한 알림을 놓칩니다.</p>\n<p>“確実に気づける”(확실히 알아차림)의 열쇠는 <b>양</b>이 아니라 <b>신호 대 잡음</b>입니다. 중요한 것만 전화로 울리게(E) 해야 전화가 울렸을 때 반드시 반응합니다. 2세트 Q47(안전 필터 과잉 차단)과 같은 “과잉은 역효과” 구조입니다.</p>",
  whyRight: "<p>두 장치를 조합합니다.</p>\n<ul><li><b>D 알림 채널 여러 개</b>: 채팅(Slack 등)·이메일·SMS·모바일 앱·Pub/Sub·Webhook·인시던트 관리 서비스(PagerDuty 등)를 <mark>알림 채널</mark>로 등록하고, 알림 정책마다 보낼 채널을 지정.</li>\n<li><b>E 심각도별 정책 분리</b>: 긴급(예: 엔드포인트 오류율 급증) → 온콜 전화, 정보성(예: 드리프트 경고) → 채팅·메일.</li></ul>\n<pre><code>알림 정책 \"critical\" (severity=CRITICAL) ─▶ 온콜(PagerDuty·SMS) + 채팅\n알림 정책 \"warning\"  (severity=WARNING)  ─▶ 채팅·이메일만</code></pre>\n<div class=\"tbl\"><table><thead><tr><th>보기</th><th>판정</th></tr></thead><tbody>\n<tr><td>메일 1곳(A)</td><td>야간·휴일에 못 알아차림, 심각도 구분 없음</td></tr>\n<tr><td>알림 끄고 대시보드(B)</td><td>늦게 알아차림</td></tr>\n<tr><td>임곗값 극단적으로 낮춤(C)</td><td>오보 증가 → 알림 피로 → 중요 알림 놓침</td></tr>\n</tbody></table></div>",
  others: {
    A: "메일 한 곳으로만 보내면 야간·휴일에 확실히 알아차릴 수 없고 심각도 구분도 없습니다.",
    B: "알림을 끄고 대시보드를 정기 확인하면 알아차리는 게 늦어져 “확실히 알아차림” 요건에 반합니다.",
    C: "임곗값을 극단적으로 낮추면 오보가 늘어 알림이 형식화(알림 피로)되고, 중요한 알림을 놓치는 원인이 됩니다."
  },
  rules: [
    ["연락 경로가 여럿(채팅·전화)", "알림 채널 여러 개 등록 + 정책별 채널 지정"],
    ["긴급과 정보성 구분", "심각도별 정책 분리, 긴급만 온콜"],
    ["임곗값 극단 하향·알림 남발", "알림 피로 → 놓침(오답)"],
    ["알림 끄고 대시보드", "늦게 알아차림(오답)"]
  ],
  oneLine: "알림을 확실히 알아차리게 하려면 알림 채널을 여러 개 등록해 정책별로 보내고, 심각도별로 정책을 나눠 긴급한 것만 온콜로 보낸다(알림 남발은 오히려 놓침의 원인).",
  tip: "Cloud Monitoring 알림 채널: 이메일·SMS·모바일 앱·Slack·PagerDuty·Pub/Sub·Webhook. 알림 정책에 severity(CRITICAL·ERROR·WARNING)를 붙여 라우팅을 나눕니다. “많이 울리게”는 알림 피로로 역효과. Model Monitoring 알림(1세트 Q45)도 이메일·Cloud Monitoring·Pub/Sub로 받아 같은 방식으로 라우팅합니다."
},
{
  id: 250,
  title: "이미지 분류 모델이 야간 촬영 이미지에서만 정확도 급락, 전체 지표로는 못 알아챔 → 촬영 시간대 등 세그먼트별로 지표를 집계해 각각 감시",
  added: "2026-12-07",
  tags: ["세그먼트별 평가", "슬라이스", "모니터링", "이미지 분류", "요청/응답 로깅", "Cloud Monitoring"],
  mine: "B",
  correct: "B",
  section: "6.2",
  freq: "high",
  freqNote: "시험 가이드 6.2 “本番環境モデルの継続評価指標の確立”에 해당하고 CLAUDE.md 기준 high(모니터링)입니다. <b>전체 평균은 부분 열화를 숨긴다 → 세그먼트(슬라이스)별 지표</b>를 가져가면 됩니다.",
  question: {
    en: "Agent Platform Endpoints で運用している画像分類モデルで、特定の条件下（夜間に撮影された画像）でのみ精度が大きく落ちていることが判明しました。全体の精度指標では気づけませんでした。今後この種の劣化を早期に発見するための監視方法として最も適したものはどれですか。",
    ko: "Agent Platform Endpoints에서 운영하고 있는 이미지 분류 모델에서, 특정 조건(야간에 촬영된 이미지)에서만 정확도가 크게 떨어지고 있다는 것이 판명되었습니다. 전체 정확도 지표로는 알아차리지 못했습니다. 앞으로 이런 종류의 열화를 조기에 발견하기 위한 감시 방법으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "全体の精度指標の監視頻度を上げ、日次集計から毎時集計へ切り替えて追跡する", ko: "전체 정확도 지표의 감시 빈도를 올려, 일별 집계에서 시간별 집계로 바꿔 추적한다" },
    B: { en: "撮影時間帯などのセグメント別に指標を集計し、それぞれを監視する", ko: "촬영 시간대 등 세그먼트별로 지표를 집계하고, 각각을 감시한다" },
    C: { en: "モデルのバージョンを増やして相互に比較する", ko: "모델 버전을 늘려 서로 비교한다" },
    D: { en: "推論のレイテンシの分布を継続的に監視する", ko: "추론 지연 시간의 분포를 지속적으로 감시한다" }
  },
  explanation: {
    A: { en: "集計の頻度を上げても、平均に埋もれる特定条件下の劣化は見えるようになりません。", ko: "집계 빈도를 올려도, 평균에 묻히는 특정 조건의 열화는 보이게 되지 않습니다." },
    B: { en: "正解です。全体の平均では埋もれてしまう部分的な劣化も、セグメント単位で指標を分けて追えば検知できます。", ko: "정답입니다. 전체 평균으로는 묻혀 버리는 부분적 열화도, 세그먼트 단위로 지표를 나눠 추적하면 검지할 수 있습니다." },
    C: { en: "バージョン間の比較は改善の検証に使いますが、特定条件下の劣化を発見する監視方法ではありません。", ko: "버전 간 비교는 개선 검증에 쓰지만, 특정 조건의 열화를 발견하는 감시 방법이 아닙니다." },
    D: { en: "処理時間の指標であり、特定条件下の予測精度の劣化とは関係がありません。", ko: "처리 시간 지표이며, 특정 조건의 예측 정확도 열화와는 관계가 없습니다." }
  },
  explanationAll: {
    en: "全体を平均した指標は、データの一部分でのみ起きている劣化を隠してしまいます。撮影時間帯、地域、デバイス、顧客セグメントなど、意味のある切り口ごとに指標を分けて集計し、それぞれを監視することで、部分的な性能低下を早期に発見できます。画像モデルは Model Monitoring on Agent Platform の対象（表形式モデル）に含まれないため、エンドポイントのリクエスト / レスポンス ロギングで入力と予測を BigQuery に蓄積し、属性と突き合わせてセグメント別に集計した指標を Cloud Monitoring のダッシュボードで追跡する構成が現実的です。",
    ko: "전체를 평균한 지표는, 데이터의 일부분에서만 일어나고 있는 열화를 숨겨 버립니다. 촬영 시간대, 지역, 디바이스, 고객 세그먼트 등, 의미 있는 기준별로 지표를 나눠 집계하고, 각각을 감시함으로써, 부분적인 성능 저하를 조기에 발견할 수 있습니다. 이미지 모델은 Model Monitoring on Agent Platform의 대상(표 형식 모델)에 포함되지 않으므로, 엔드포인트의 요청 / 응답 로깅으로 입력과 예측을 BigQuery에 축적하고, 속성과 대조해 세그먼트별로 집계한 지표를 Cloud Monitoring 대시보드로 추적하는 구성이 현실적입니다."
  },
  refs: [],
  keywords: [
    ["特定の条件下でのみ精度が大きく落ちる", "부분(세그먼트) 열화", "—"],
    ["全体の精度指標では気づけなかった", "평균이 숨김 → 빈도↑로도 안 보임", "A 제외"],
    ["バージョン比較 / レイテンシ分布", "개선 검증용 / 처리 시간(정확도 아님)", "C·D 제외"],
    ["セグメント別に指標を集計し監視", "<mark>슬라이스별 평가</mark>", "B가 정답"]
  ],
  keywordNote: "일본어 표기: セグメント別 = 세그먼트별(slice), 切り口 = 기준·관점, 平均に埋もれる = 평균에 묻히다, 部分的な劣化 = 부분적 열화, 撮影時間帯 = 촬영 시간대, 毎時集計 / 日次集計 = 시간별 / 일별 집계, 属性 = 속성, 突き合わせ = 대조.",
  whyWrong: "",
  whyRight: "<p>전체 평균은 <b>일부에서만 일어나는 열화를 숨깁니다</b>. 예: 야간 이미지가 10%뿐이면 야간 정확도가 90% → 50%로 떨어져도 전체는 90% → 86%로 조금만 내려가 놓치기 쉽습니다. 그래서 <mark>의미 있는 기준(세그먼트·슬라이스)별로 지표를 나눠 각각 감시</mark>합니다.</p>\n<pre><code>                 전체     주간(90%)   야간(10%)\n평소 정확도      90%      90%         90%\n열화 후 정확도   86%      90%         50%   ← 세그먼트별로 봐야 보임</code></pre>\n<p>구현(이미지 모델은 Model Monitoring의 표 형식 대상이 아님): 엔드포인트 <b>요청 / 응답 로깅 → BigQuery</b>(2세트 Q28)에 입력·예측 축적 → 촬영 시간대 등 속성·정답과 조인 → 세그먼트별 정확도 집계 → Cloud Monitoring 대시보드·알림(2세트 Q49).</p>\n<p>1세트 Q48(속성 그룹별 공정성 감시)과 같은 “슬라이스별 평가” 원리입니다.</p>",
  others: {
    A: "집계 빈도를 시간 단위로 올려도 여전히 전체 평균이라, 평균에 묻힌 특정 조건의 열화는 보이지 않습니다.",
    C: "버전 간 비교는 개선 검증용이지 특정 조건의 열화를 발견하는 감시 방법이 아닙니다.",
    D: "지연 분포는 처리 시간 지표라 특정 조건의 예측 정확도 열화와 관계없습니다."
  },
  rules: [
    ["특정 조건에서만 열화(전체 지표로는 안 보임)", "세그먼트(슬라이스)별 지표 집계·감시"],
    ["속성 그룹 간 불공정(1세트 Q48)", "그룹별 예측 결과·오류율 비교"],
    ["이미지 모델 지표 감시 구현", "요청/응답 로깅 → BigQuery → 세그먼트 집계 → Cloud Monitoring"],
    ["전체 지표 빈도↑·지연 감시", "평균에 묻힘 / 무관(오답)"]
  ],
  oneLine: "전체 평균 지표는 일부 조건에서만 생긴 열화를 숨기므로, 촬영 시간대 같은 의미 있는 세그먼트별로 지표를 나눠 각각 감시한다.",
  tip: "“전체로는 못 알아챘다”가 나오면 세그먼트(슬라이스)별 평가가 답입니다. 이미지·텍스트 모델은 Model Monitoring(표 형식) 대상이 아니므로 요청/응답 로깅(2세트 Q28) → BigQuery 집계 → Cloud Monitoring(알림 라우팅은 2세트 Q49)으로 직접 구성합니다. 1세트 Q48(공정성 슬라이스)과 같은 원리입니다."
},
{
  id: 301,
  title: "애널리스트가 ML 엔지니어의 추론 엔드포인트를 SQL에서 Python 없이 사용 → BigQuery 리모트 모델 + ML.PREDICT",
  added: "2026-12-08",
  tags: ["BigQuery ML", "리모트 모델", "ML.PREDICT", "Agent Platform 엔드포인트", "SQL 추론"],
  mine: "D",
  correct: "D",
  section: "1.1",
  freq: "high",
  freqNote: "시험 가이드 1.1 “BigQuery ML を使用した予測の生成”에 해당하고 CLAUDE.md 기준 high(BigQuery ML)입니다. <b>기존 엔드포인트를 SQL에서 쓰려면 리모트 모델 + ML.PREDICT</b>를 가져가면 됩니다.",
  question: {
    en: "アナリスト チームが、ML エンジニアの作成した推論エンドポイントを SQL から利用したいと考えています。分析対象のデータは BigQuery にあり、Python を書かずに予測結果を得たいです。最も適した方法はどれですか。",
    ko: "애널리스트 팀이 ML 엔지니어가 만든 추론 엔드포인트를 SQL에서 이용하고 싶어 합니다. 분석 대상 데이터는 BigQuery에 있으며, Python을 작성하지 않고 예측 결과를 얻고 싶습니다. 가장 적합한 방법은 무엇입니까?"
  },
  options: {
    A: { en: "BigQuery のデータをエクスポートし、アナリストが Python スクリプトで推論を実行する", ko: "BigQuery 데이터를 내보내고, 애널리스트가 Python 스크립트로 추론을 실행한다" },
    B: { en: "同等のモデルを BigQuery ML で一から作り直し、ML.PREDICT で推論する", ko: "동등한 모델을 BigQuery ML로 처음부터 다시 만들고, ML.PREDICT로 추론한다" },
    C: { en: "推論結果をあらかじめ全件計算し、静的なテーブルとして毎日置き換える", ko: "추론 결과를 미리 전부 계산해, 정적 테이블로 매일 교체한다" },
    D: { en: "BigQuery でリモートモデルを作成し、ML.PREDICT で推論エンドポイントを呼び出す", ko: "BigQuery에서 리모트 모델을 만들고, ML.PREDICT로 추론 엔드포인트를 호출한다" }
  },
  explanation: {
    A: { en: "Python を書かずに済ませたいという要件に反し、データの移動という手間も発生します。", ko: "Python을 작성하지 않고 끝내고 싶다는 요건에 반하며, 데이터를 옮기는 수고도 발생합니다." },
    B: { en: "既存のモデルがあるにもかかわらず二重にモデルを保守することになり、精度の一致も保証されません。", ko: "기존 모델이 있는데도 모델을 이중으로 유지보수하게 되며, 정확도가 일치한다는 보장도 없습니다." },
    C: { en: "運用としては成立しますが、新しい行や任意の条件に対して即座に推論できず、要件に対して回りくどい方法です。", ko: "운영으로서는 성립하지만, 새 행이나 임의의 조건에 대해 즉시 추론할 수 없어 요건에 비해 우회적인 방법입니다." },
    D: { en: "正解です。リモートモデルとして登録したエンドポイントを SQL の関数から呼び出せるため、Python を書かずに予測結果を取得できます。", ko: "정답입니다. 리모트 모델로 등록한 엔드포인트를 SQL 함수에서 호출할 수 있으므로, Python을 작성하지 않고 예측 결과를 얻을 수 있습니다." }
  },
  explanationAll: {
    en: "BigQuery ではリモートモデルという仕組みで外部の推論エンドポイントを登録でき、登録後は ML.PREDICT を使って通常の SQL クエリの中から推論を実行できます。これにより ML エンジニアが作成したモデルを、アナリストが Python を書かずに利用できます。モデルの再実装やデータのエクスポートは、保守コストと手間の面で不利です。",
    ko: "BigQuery에서는 리모트 모델이라는 구조로 외부 추론 엔드포인트를 등록할 수 있으며, 등록 후에는 ML.PREDICT를 사용해 일반 SQL 쿼리 안에서 추론을 실행할 수 있습니다. 이를 통해 ML 엔지니어가 만든 모델을 애널리스트가 Python을 작성하지 않고 이용할 수 있습니다. 모델 재구현이나 데이터 내보내기는 유지보수 비용과 수고 면에서 불리합니다."
  },
  refs: [],
  keywords: [
    ["ML エンジニアの作成した推論エンドポイント", "이미 있는 모델(엔드포인트)을 재사용해야 함", "B(재구현)"],
    ["SQL から利用 / Python を書かずに", "SQL 안에서 끝나야 함", "A(Python 스크립트)"],
    ["分析対象のデータは BigQuery にあり", "데이터를 옮기지 않고 그 자리에서 추론", "A(내보내기)"],
    ["予測結果を得たい(任意の行・条件)", "필요할 때 바로 추론", "C(사전 전량 계산)"],
    ["リモートモデル + ML.PREDICT", "외부 엔드포인트를 BigQuery 모델로 등록해 SQL로 호출", "D 정답"]
  ],
  keywordNote: "“기존 엔드포인트 + SQL만 + 데이터는 BigQuery” 세 조건이 모두 리모트 모델을 가리킵니다.",
  whyWrong: "",
  whyRight: "<p>BigQuery ML의 <mark>리모트 모델</mark>은 BigQuery 밖의 모델(Agent Platform 엔드포인트, Gemini 등)을 BigQuery 모델 객체로 등록하는 기능입니다. 등록하면 일반 BigQuery ML 모델처럼 <code>ML.PREDICT</code>로 호출할 수 있고, 행 데이터는 BigQuery가 엔드포인트로 보내고 결과를 테이블 형태로 돌려줍니다.</p><pre><code>-- ① 연결(Cloud 리소스 연결)의 서비스 계정에 엔드포인트 호출 권한(Vertex AI User 등)을 준 뒤\nCREATE MODEL `proj.ds.churn_remote`\n  INPUT (age INT64, plan STRING)\n  OUTPUT (score FLOAT64)\n  REMOTE WITH CONNECTION `proj.us.my_conn`\n  OPTIONS (endpoint = 'https://us-central1-aiplatform.googleapis.com/v1/projects/proj/locations/us-central1/endpoints/1234');\n\n-- ② 애널리스트는 SQL만\nSELECT * FROM ML.PREDICT(MODEL `proj.ds.churn_remote`, TABLE `proj.ds.customers`);</code></pre><p>모델은 ML 엔지니어가 엔드포인트 하나로 관리하고, 애널리스트는 SQL만 씁니다. 데이터 이동도, 모델 이중 관리도 없습니다. 1세트 Q7(리모트 모델로 Gemini 호출)과 같은 구조로, 대상이 Gemini가 아니라 자체 엔드포인트일 뿐입니다.</p>",
  others: {
    A: "내보내기 + Python은 “Python 없이” 요건에 정면으로 반하고 데이터 이동 수고도 생깁니다.",
    B: "BigQuery ML로 재구현하면 같은 모델을 두 벌 유지보수해야 하고 정확도 일치도 보장되지 않습니다. 기존 엔드포인트를 재사용하는 것이 핵심입니다.",
    C: "매일 전량 사전 계산은 동작은 하지만 새 행·임의 조건에 즉시 추론할 수 없고, 쓰지 않는 결과까지 계산하는 우회 방법입니다."
  },
  rules: [
    ["기존 Agent Platform 엔드포인트를 SQL에서 호출(Python 없이)", "BigQuery 리모트 모델 + ML.PREDICT"],
    ["BigQuery에서 Gemini 호출(1세트 Q7)", "리모트 모델 + AI.GENERATE_TEXT"],
    ["BigQuery 밖에서 학습한 TensorFlow·ONNX 등 모델 파일을 BigQuery 안에서 실행", "모델 가져오기(CREATE MODEL ... model_type='TENSORFLOW'/'ONNX')"],
    ["같은 모델 재구현·데이터 내보내기·전량 사전 계산", "이중 관리·요건 위반·즉시성 없음(오답)"]
  ],
  oneLine: "이미 있는 추론 엔드포인트를 애널리스트가 SQL만으로 쓰게 하려면, BigQuery에 리모트 모델로 등록하고 ML.PREDICT로 호출한다.",
  tip: "“엔드포인트는 이미 있다 + SQL만”이면 리모트 모델, “모델 파일(TensorFlow·ONNX 등)은 있다 + BigQuery 안에서 실행”이면 모델 가져오기(import)입니다. 리모트 모델은 BigQuery 연결(Cloud 리소스 연결)의 서비스 계정에 엔드포인트 호출 권한이 필요합니다."
},
{
  id: 302,
  title: "사내 Q&A 앱(Gemini)이 최신 제품 발표·시장 동향에 낡은·틀린 답, 외부 문서 기반 없음 → Google 검색 그라운딩 활성화",
  added: "2026-12-08",
  tags: ["Gemini", "그라운딩", "Google 검색", "환각", "최신 정보", "RAG"],
  mine: "A",
  correct: "A",
  section: "1.2",
  freq: "high",
  freqNote: "시험 가이드 1.2(기반 모델로 AI 솔루션 구축)에 해당하고 CLAUDE.md 기준 high(생성 AI·RAG)입니다. <b>최신 공개 정보 + 문서 기반 없음 → Google 검색 그라운딩</b>, 사내 문서면 RAG·자체 데이터 그라운딩을 가져가면 됩니다.",
  question: {
    en: "社内向けの質問応答アプリを Gemini で構築しました。最新の製品発表や市場動向についての質問に対し、モデルが古い情報や事実と異なる内容を返す問題が起きています。外部のドキュメント基盤は用意していません。最も手軽に改善できる方法はどれですか。",
    ko: "사내용 질의응답 앱을 Gemini로 구축했습니다. 최신 제품 발표나 시장 동향에 관한 질문에 대해, 모델이 오래된 정보나 사실과 다른 내용을 반환하는 문제가 일어나고 있습니다. 외부 문서 기반은 마련하지 않았습니다. 가장 손쉽게 개선할 수 있는 방법은 무엇입니까?"
  },
  options: {
    A: { en: "Google 検索によるグラウンディングを有効にし、回答を検索結果に基づかせる", ko: "Google 검색에 의한 그라운딩을 활성화해, 답변이 검색 결과에 근거하도록 한다" },
    B: { en: "モデルを自社データで教師ありファインチューニングする", ko: "모델을 자사 데이터로 지도 미세 조정한다" },
    C: { en: "temperature を 0 に設定し、出力のばらつきを抑えて回答の再現性を高める", ko: "temperature를 0으로 설정해, 출력의 편차를 억제하고 답변의 재현성을 높인다" },
    D: { en: "システム プロンプトに「事実のみを答えよ」と明記する", ko: "시스템 프롬프트에 \"사실만 답하라\"고 명기한다" }
  },
  explanation: {
    A: { en: "正解です。公開情報に関する最新性の問題は、検索結果に基づいて回答を生成させるグラウンディングで直接的に改善できます。", ko: "정답입니다. 공개 정보에 관한 최신성 문제는 검색 결과에 근거해 답변을 생성하게 하는 그라운딩으로 직접 개선할 수 있습니다." },
    B: { en: "ファインチューニングは出力のスタイルや形式を学習させる手段で、最新情報を継続的に反映する仕組みにはなりません。", ko: "미세 조정은 출력의 스타일이나 형식을 학습시키는 수단으로, 최신 정보를 지속적으로 반영하는 구조가 되지 않습니다." },
    C: { en: "出力の再現性は上がりますが、モデルが保持していない最新情報を補うことはできません。", ko: "출력의 재현성은 올라가지만, 모델이 갖고 있지 않은 최신 정보를 보완할 수는 없습니다." },
    D: { en: "指示だけでは知らない情報を補えず、事実と異なる回答が出る根本原因は解消されません。", ko: "지시만으로는 모르는 정보를 보완할 수 없어, 사실과 다른 답변이 나오는 근본 원인은 해소되지 않습니다." }
  },
  explanationAll: {
    en: "モデルの学習時点以降の情報や、頻繁に変わる公開情報に関する質問では、生成の根拠となる外部情報を与えるグラウンディングが有効です。Google 検索によるグラウンディングを有効にすると、モデルは検索結果を根拠として回答を生成し、根拠へのリンクも得られます。ファインチューニングは知識の更新手段ではなく、生成パラメータやプロンプトの指示だけでは知らない情報を補えません。",
    ko: "모델의 학습 시점 이후 정보나 자주 바뀌는 공개 정보에 관한 질문에서는, 생성의 근거가 되는 외부 정보를 주는 그라운딩이 효과적입니다. Google 검색에 의한 그라운딩을 활성화하면 모델은 검색 결과를 근거로 답변을 생성하고, 근거로의 링크도 얻을 수 있습니다. 미세 조정은 지식 갱신 수단이 아니며, 생성 파라미터나 프롬프트 지시만으로는 모르는 정보를 보완할 수 없습니다."
  },
  refs: [],
  keywords: [
    ["最新の製品発表や市場動向", "학습 시점 이후에 생긴 공개 정보 → 모델이 원래 모름", "B·C·D(모델 내부만 바꿈)"],
    ["古い情報や事実と異なる内容", "지식 부족에서 오는 환각", "C(편차 문제가 아님)"],
    ["外部のドキュメント基盤は用意していません", "벡터 DB·사내 문서 RAG를 새로 만들 여유 없음 → 관리형 검색 사용", ""],
    ["最も手軽に", "설정 하나로 켜는 방법", "B(학습 비용)"],
    ["Google 検索によるグラウンディング", "검색 결과를 근거로 답변 + 출처 링크", "A 정답"]
  ],
  keywordNote: "“최신 공개 정보”와 “문서 기반 없음”이 겹치면 Google 검색 그라운딩입니다. 사내 비공개 문서였다면 RAG(자체 데이터 그라운딩)입니다.",
  whyWrong: "",
  whyRight: "<p>모델은 학습 시점까지의 지식만 갖고 있어서, 그 뒤의 제품 발표·시장 동향은 <b>원래 모르는 정보</b>입니다. 모르는 것을 그럴듯하게 지어내는 것이 환각(hallucination)입니다. 해결하려면 답변할 때 외부 정보를 근거로 넣어 줘야 하는데, 이것이 <mark>그라운딩(grounding)</mark>입니다.</p><p><mark>Google 검색 그라운딩</mark>은 요청에 도구 하나(<code>google_search</code>)를 켜면, 모델이 필요할 때 검색해 결과를 근거로 답하고 출처 링크(grounding metadata)도 돌려줍니다. 벡터 DB·문서 수집 같은 기반이 필요 없어 “가장 손쉬운” 조건과 맞습니다.</p><pre><code>정보 종류            근거를 주는 방법\n최신 공개 정보        Google 검색 그라운딩   ← 이 문제\n사내 비공개 문서       RAG(Vector Search·RAG Engine) / Agent Search 그라운딩\n형식·어조·전문 서식    미세 조정(SFT)·프롬프트  (지식 갱신 아님)</code></pre>",
  others: {
    B: "미세 조정은 출력 형식·어조를 익히는 수단이지 지식을 계속 갱신하는 구조가 아닙니다. 새 소식이 나올 때마다 다시 학습해야 하고 손쉽지도 않습니다.",
    C: "temperature 0은 같은 질문에 같은 답을 내게 할 뿐, 모르는 최신 정보를 채우지 못합니다. 틀린 답을 일관되게 낼 수 있습니다.",
    D: "“사실만 답하라”는 지시로는 모르는 정보를 알게 되지 않습니다. 근본 원인(근거 정보 부족)이 그대로입니다."
  },
  rules: [
    ["최신 공개 정보(뉴스·발표·시장) + 문서 기반 없음·손쉽게", "Google 검색 그라운딩"],
    ["사내 비공개 문서 근거 답변", "RAG / 자체 데이터 그라운딩(Agent Search 등)"],
    ["형식·어조·전문 서식을 안정적으로", "지도 미세 조정(1세트 Q21)"],
    ["temperature↓·“사실만” 지시", "재현성·지시일 뿐 지식 보완 아님(오답)"]
  ],
  oneLine: "모델이 모르는 최신 공개 정보 때문에 틀린 답이 나오면, 문서 기반 없이 켤 수 있는 Google 검색 그라운딩으로 검색 결과를 근거로 답하게 한다.",
  tip: "환각 대책 보기에서 temperature·프롬프트 지시·미세 조정은 “모르는 지식을 채우지 못한다”로 한 번에 지웁니다. 남는 그라운딩 중 공개 정보면 Google 검색, 사내 문서면 RAG·자체 데이터를 고릅니다."
},
{
  id: 303,
  title: "사진 공유 서비스의 투고 이미지 부적절 콘텐츠(성인·폭력) 자동 판정, 자사 고유 분류 불필요·개발 공수 최소 → Cloud Vision API 세이프서치 감지",
  added: "2026-12-08",
  tags: ["Cloud Vision API", "세이프서치 감지", "사전 학습 API", "콘텐츠 검토", "AutoML"],
  mine: "C",
  correct: "C",
  section: "1.2",
  freq: "high",
  freqNote: "시험 가이드 1.2 “業界固有の API（Document AI API、Vision API…）を使用したアプリケーションの構築”에 Vision API가 이름으로 나옵니다. <b>범용 기준 + 공수 최소 → 사전 학습 API, 자사 고유 분류면 AutoML</b>을 가져가면 됩니다.",
  question: {
    en: "写真共有サービスが、ユーザーが投稿した画像に不適切なコンテンツが含まれていないかを自動判定する機能を追加します。判定基準は一般的な成人向け・暴力的表現などで、自社固有の分類は不要です。開発工数を最小にしたいです。最も適したアプローチはどれですか。",
    ko: "사진 공유 서비스가 사용자가 투고한 이미지에 부적절한 콘텐츠가 포함되어 있지 않은지 자동 판정하는 기능을 추가합니다. 판정 기준은 일반적인 성인용·폭력적 표현 등이며, 자사 고유의 분류는 필요하지 않습니다. 개발 공수를 최소로 하고 싶습니다. 가장 적합한 접근 방식은 무엇입니까?"
  },
  options: {
    A: { en: "Agent Platform AutoML で不適切コンテンツの分類モデルをトレーニングする", ko: "Agent Platform AutoML로 부적절 콘텐츠 분류 모델을 학습시킨다" },
    B: { en: "Document AI のプロセッサで画像を解析して判定する", ko: "Document AI 프로세서로 이미지를 분석해 판정한다" },
    C: { en: "Cloud Vision API のセーフサーチ検出を呼び出して判定結果を利用する", ko: "Cloud Vision API의 세이프서치 감지를 호출해 판정 결과를 이용한다" },
    D: { en: "BigQuery ML でロジスティック回帰モデルを構築して判定する", ko: "BigQuery ML로 로지스틱 회귀 모델을 구축해 판정한다" }
  },
  explanation: {
    A: { en: "ラベル付きデータの収集とトレーニングが必要になり、汎用的な判定で足りる本ケースでは工数が過大です。", ko: "라벨이 붙은 데이터 수집과 학습이 필요해져, 범용적인 판정으로 충분한 이 경우에는 공수가 과대합니다." },
    B: { en: "Document AI は文書からの情報抽出に特化しており、画像の不適切コンテンツ判定を行うサービスではありません。", ko: "Document AI는 문서에서의 정보 추출에 특화되어 있어, 이미지의 부적절 콘텐츠 판정을 하는 서비스가 아닙니다." },
    C: { en: "正解です。一般的な不適切コンテンツの判定に特化した機能が事前学習済みで提供されており、呼び出すだけで利用できます。", ko: "정답입니다. 일반적인 부적절 콘텐츠 판정에 특화된 기능이 사전 학습된 상태로 제공되어, 호출하기만 하면 이용할 수 있습니다." },
    D: { en: "構造化データ向けのモデリングであり、生の画像から不適切表現を判定する用途には適しません。", ko: "구조화 데이터용 모델링이라, 원시 이미지에서 부적절 표현을 판정하는 용도에는 적합하지 않습니다." }
  },
  explanationAll: {
    en: "成人向けや暴力的表現といった一般的な基準での画像判定は、事前学習済みの汎用 API を呼ぶだけで実現できます。Cloud Vision API のセーフサーチ検出はカテゴリごとの可能性を返すため、しきい値を決めるだけで運用できます。自社固有の分類が必要な場合に初めて AutoML やカスタム トレーニングを検討します。",
    ko: "성인용이나 폭력적 표현 같은 일반적인 기준의 이미지 판정은 사전 학습된 범용 API를 호출하기만 하면 실현할 수 있습니다. Cloud Vision API의 세이프서치 감지는 카테고리별 가능성을 반환하므로, 임곗값을 정하기만 하면 운영할 수 있습니다. 자사 고유의 분류가 필요한 경우에 비로소 AutoML이나 커스텀 트레이닝을 검토합니다."
  },
  refs: [],
  keywords: [
    ["一般的な成人向け・暴力的表現", "범용 기준 → 사전 학습 API로 충분", "A(학습 불필요)"],
    ["自社固有の分類は不要", "AutoML·커스텀 학습이 필요한 유일한 이유가 없음", "A"],
    ["開発工数を最小", "호출만 하는 API", "A·D(데이터 수집·학습)"],
    ["ユーザーが投稿した画像", "비정형 이미지 → 문서·표 형식 도구 아님", "B(문서 추출)·D(구조화 데이터)"],
    ["セーフサーチ検出", "adult·violence·racy 등 카테고리별 가능성(Likelihood) 반환", "C 정답"]
  ],
  keywordNote: "“범용 기준 + 고유 분류 불필요 + 공수 최소”는 사전 학습 API 3종 세트 조건입니다. 1세트 Q6(Vision 라벨은 범용만 → 고유 클래스는 AutoML)의 반대 방향 문제입니다.",
  whyWrong: "",
  whyRight: "<p>Cloud Vision API의 <mark>세이프서치 감지(SAFE_SEARCH_DETECTION)</mark>는 이미지 하나를 보내면 <code>adult</code>(성인), <code>violence</code>(폭력), <code>racy</code>(선정적), <code>medical</code>, <code>spoof</code>(패러디) 카테고리별로 가능성(<code>VERY_UNLIKELY</code> ~ <code>VERY_LIKELY</code>)을 돌려줍니다. 학습 없이 호출만 하면 되고, 운영자는 “adult가 LIKELY 이상이면 차단”처럼 임곗값만 정합니다.</p><pre><code>판정 기준             접근                     공수\n범용(성인·폭력)        Vision API 세이프서치     호출만      ← 이 문제\n자사 고유 클래스        AutoML 이미지 분류        라벨 데이터 + 학습(1세트 Q6)\n더 복잡한 요구          커스텀 학습               최대</code></pre><p>원칙은 1세트 Q3·Q6과 같습니다: 사전 학습 API → AutoML(커스텀) → 기반 모델·자체 학습 순으로 검토합니다.</p>",
  others: {
    A: "AutoML은 라벨이 붙은 데이터 수집과 학습이 필요합니다. 자사 고유 분류가 있을 때 고르는 것이지, 범용 판정으로 충분하면 공수가 과합니다.",
    B: "Document AI는 문서(청구서·양식 등)에서 항목을 추출하는 서비스라 이미지의 부적절 콘텐츠 판정과 관계없습니다.",
    D: "BigQuery ML 로지스틱 회귀는 표 형식(구조화) 데이터용이라 원시 이미지를 판정할 수 없습니다."
  },
  rules: [
    ["이미지 부적절 콘텐츠(성인·폭력 등 범용 기준), 공수 최소", "Vision API 세이프서치 감지"],
    ["자사 고유 클래스(외관 불량 등)", "AutoML 이미지 분류(1세트 Q6)"],
    ["문서에서 항목 추출", "Document AI(1세트 Q3)"],
    ["원시 이미지를 BigQuery ML 로지스틱 회귀로", "구조화 데이터용(오답)"]
  ],
  oneLine: "성인·폭력 같은 범용 기준의 이미지 판정은 학습 없이 Cloud Vision API 세이프서치 감지를 호출하고 임곗값만 정한다. 고유 분류가 필요할 때 비로소 AutoML.",
  tip: "“自社固有の分類は不要” / “一般的な”가 보이면 사전 학습 API, “自社固有のクラス”가 보이면 AutoML입니다. Vision API 기능 이름: ラベル検出(범용 라벨), セーフサーチ検出(부적절 콘텐츠), テキスト検出(OCR), 物体検出, 顔検出."
},
{
  id: 304,
  title: "BigQuery ML 모델을 100ms 이내 온라인 추론에 사용 → 모델을 Cloud Storage로 내보내 Agent Platform 엔드포인트에 배포(또는 Model Registry 등록 후 배포)",
  added: "2026-12-08",
  tags: ["BigQuery ML", "EXPORT MODEL", "온라인 추론", "Agent Platform 엔드포인트", "Model Registry", "구체화된 뷰"],
  mine: "D",
  correct: "B",
  section: "1.1",
  freq: "high",
  freqNote: "시험 가이드 1.1(BigQuery ML) + 4.1(온라인 서빙)에 걸치고 CLAUDE.md 기준 high(BigQuery ML·엔드포인트 배포)입니다. <b>BigQuery ML = 학습·배치, 저지연 온라인 = 내보내기(또는 Model Registry) → 엔드포인트</b>를 가져가면 됩니다.",
  question: {
    en: "データ サイエンス チームが BigQuery ML でトレーニングしたモデルを、低レイテンシのオンライン推論に使いたいと考えています。アプリケーションからは 100 ミリ秒以内の応答が求められます。最も適した手順はどれですか。",
    ko: "데이터 사이언스 팀이 BigQuery ML로 학습한 모델을 저지연 온라인 추론에 사용하고 싶어 합니다. 애플리케이션에서는 100밀리초 이내의 응답이 요구됩니다. 가장 적합한 절차는 무엇입니까?"
  },
  options: {
    A: { en: "アプリケーションから BigQuery に対して ML.PREDICT のクエリを毎回発行して結果を受け取る", ko: "애플리케이션에서 BigQuery에 대해 ML.PREDICT 쿼리를 매번 발행해 결과를 받는다" },
    B: { en: "モデルを Cloud Storage へエクスポートし、推論エンドポイントにデプロイして呼び出す", ko: "모델을 Cloud Storage로 내보내고, 추론 엔드포인트에 배포해 호출한다" },
    C: { en: "ML.PREDICT の結果を毎晩テーブルに書き出し、アプリはそのテーブルを参照する", ko: "ML.PREDICT 결과를 매일 밤 테이블에 써 두고, 앱은 그 테이블을 참조한다" },
    D: { en: "BigQuery のマテリアライズド ビューとしてモデルを公開する", ko: "BigQuery의 구체화된 뷰(materialized view)로 모델을 공개한다" }
  },
  explanation: {
    A: { en: "BigQuery は大規模分析向けで、リクエストごとのクエリ発行では 100 ミリ秒の応答予算に収まりません。", ko: "BigQuery는 대규모 분석용이라, 요청마다 쿼리를 발행해서는 100밀리초의 응답 예산에 들어오지 않습니다." },
    B: { en: "正解です。BigQuery ML のモデルをエクスポートしてオンライン推論のエンドポイントにデプロイすれば、低レイテンシのサービングが可能になります。", ko: "정답입니다. BigQuery ML 모델을 내보내 온라인 추론 엔드포인트에 배포하면 저지연 서빙이 가능해집니다." },
    C: { en: "入力が実行時に決まるオンライン推論では、事前計算した結果ですべてのケースを網羅できません。", ko: "입력이 실행 시에 정해지는 온라인 추론에서는 사전 계산한 결과로 모든 경우를 망라할 수 없습니다." },
    D: { en: "マテリアライズド ビューはクエリ結果を事前計算する仕組みで、モデルを公開してオンライン推論を提供する機能ではありません。", ko: "구체화된 뷰는 쿼리 결과를 사전 계산하는 구조로, 모델을 공개해 온라인 추론을 제공하는 기능이 아닙니다." }
  },
  explanationAll: {
    en: "BigQuery ML でトレーニングしたモデルの多くは Cloud Storage へエクスポートでき、エクスポートした成果物をオンライン推論のエンドポイントへデプロイすることで低レイテンシのサービングが可能になります。なおモデル レジストリに登録すればエクスポートを経ずにデプロイすることもでき、逆に AutoML 系や時系列モデル、リモートモデルのように対象外の種別もあるため、事前に対応状況を確認します。BigQuery への都度クエリは分析用の実行基盤を経由するためレイテンシ要件を満たせず、事前計算は任意の入力に対応できません。",
    ko: "BigQuery ML로 학습한 모델의 대부분은 Cloud Storage로 내보낼 수 있고, 내보낸 산출물을 온라인 추론 엔드포인트에 배포함으로써 저지연 서빙이 가능해집니다. 또한 모델 레지스트리에 등록하면 내보내기를 거치지 않고 배포할 수도 있으며, 반대로 AutoML 계열이나 시계열 모델, 리모트 모델처럼 대상 외인 종류도 있으므로 사전에 지원 상황을 확인합니다. BigQuery에 대한 매번 쿼리는 분석용 실행 기반을 경유하기 때문에 지연 요건을 충족할 수 없고, 사전 계산은 임의의 입력에 대응할 수 없습니다."
  },
  refs: [],
  keywords: [
    ["低レイテンシのオンライン推論 / 100 ミリ秒以内", "요청마다 즉시 응답 → 서빙 전용 엔드포인트 필요", "A(분석 엔진 경유)"],
    ["BigQuery ML でトレーニングしたモデル", "학습은 BigQuery, 서빙은 밖으로 꺼내야 함", "A·D(BigQuery 안에 머묾)"],
    ["(入力が実行時に決まる)", "임의 입력 → 사전 계산 불가", "C(매일 밤 사전 계산)·D(구체화된 뷰)"],
    ["Cloud Storage へエクスポート → エンドポイントにデプロイ", "EXPORT MODEL → Agent Platform 엔드포인트", "B 정답"],
    ["モデル レジストリに登録", "model_registry='VERTEX_AI'로 등록하면 내보내기 없이 배포 가능", ""]
  ],
  keywordNote: "“BigQuery ML 학습 + 저지연 온라인” 조합이면 모델을 BigQuery 밖(엔드포인트)으로 옮기는 보기가 답입니다. BigQuery 안의 기능(ML.PREDICT·뷰·테이블)은 분석·배치용입니다.",
  whyWrong: "<p><mark>구체화된 뷰(materialized view)</mark>는 <b>쿼리 결과를 미리 계산해 저장</b>해 두는 기능이지, 모델을 API처럼 공개하는 기능이 아닙니다. 뷰 안에서 ML.PREDICT를 돌릴 수 있다 해도 결과는 이미 테이블에 있는 행에 대한 것뿐이라, 앱이 실행 시에 보내는 새 입력에는 답할 수 없습니다. 게다가 조회 자체도 BigQuery 쿼리라 100ms 예산에 맞지 않습니다.</p><p>즉 D는 C(매일 밤 사전 계산)와 같은 “미리 계산” 계열입니다. 2세트 Q30에서도 “입력이 실행 시에 정해지는데 사전 계산”을 골랐던 것과 같은 함정입니다. “구체화된 뷰 = 빠르다”는 인상이 보기를 그럴듯하게 만들었습니다.</p>",
  whyRight: "<p>BigQuery ML은 <b>학습과 대량(배치) 추론</b>에 강하지만, 요청 하나하나에 수십 ms로 답하는 서빙 엔진이 아닙니다(쿼리마다 작업 스케줄링이 붙어 보통 초 단위). 그래서 저지연 온라인 추론은 모델을 서빙 전용 엔드포인트로 옮깁니다.</p><pre><code>-- ① 모델 내보내기 (TensorFlow SavedModel / XGBoost Booster 형식)\nEXPORT MODEL `proj.ds.churn_model`\n  OPTIONS (uri = 'gs://my-bucket/churn_model/');\n-- ② Model Registry에 업로드 → 엔드포인트에 배포 (사전 빌드 컨테이너)\n-- ③ 앱은 엔드포인트 predict 호출 (ms 단위)\n\n-- 대안: 학습할 때 바로 등록 (내보내기 생략)\nCREATE MODEL ... OPTIONS (model_type='LOGISTIC_REG', model_registry='VERTEX_AI', ...);</code></pre><p>모든 모델이 되는 것은 아닙니다. 해설대로 AutoML 계열·시계열(ARIMA_PLUS)·리모트 모델 등은 내보내기 대상이 아니므로 미리 확인합니다.</p>",
  others: {
    A: "요청마다 BigQuery에 ML.PREDICT 쿼리를 보내면 분석 엔진의 작업 실행을 거쳐 보통 초 단위가 걸려 100ms 예산에 맞지 않습니다. ML.PREDICT는 배치용입니다(1세트 Q24).",
    C: "매일 밤 사전 계산은 실행 시에 정해지는 임의 입력을 망라하지 못합니다. 입력이 미리 정해진 배치 사용 사례에서나 맞는 방법입니다(2세트 Q30과 같은 함정)."
  },
  rules: [
    ["BigQuery ML 모델 + 저지연 온라인 추론(ms 단위)", "EXPORT MODEL → Cloud Storage → Agent Platform 엔드포인트 배포(또는 model_registry 등록 후 배포)"],
    ["BigQuery 데이터에 대량·정기 추론(실시간 불필요)", "ML.PREDICT(예약 쿼리, 1세트 Q24)"],
    ["기존 엔드포인트를 SQL에서 호출", "리모트 모델 + ML.PREDICT(3세트 Q1)"],
    ["매번 ML.PREDICT 쿼리·사전 계산 테이블·구체화된 뷰", "지연 초과 / 임의 입력 불가(오답)"]
  ],
  oneLine: "BigQuery ML은 학습·배치용이라, 100ms 이내 온라인 추론이 필요하면 모델을 내보내거나 Model Registry에 등록해 Agent Platform 엔드포인트에 배포한다.",
  tip: "3세트 Q1(엔드포인트 → BigQuery로 끌어오기: 리모트 모델)과 방향이 반대입니다. 이번은 BigQuery 모델 → 엔드포인트로 내보내기. “구체화된 뷰·사전 계산 테이블”은 결과 캐시일 뿐 모델 서빙이 아니고, 입력이 실행 시에 정해지면 항상 오답입니다."
},
{
  id: 305,
  title: "AutoML 표 형식 해지 예측의 평가 지표가 비정상적으로 높고 “해지 절차 완료일” 열 하나가 특징 중요도 압도적 → 타깃 누수, 이 열을 제외",
  added: "2026-12-08",
  guess: true,
  tags: ["데이터 누수", "타깃 누수", "특징 중요도", "AutoML 표 형식", "해지 예측"],
  mine: "D",
  correct: "D",
  section: "1.1",
  freq: "high",
  freqNote: "시험 가이드 1.1(AutoML 모델 학습)에 해당하고, 누수는 ML 기초에서 매 세트 나오는 주제입니다. <b>“지표가 비정상적으로 높다 + 특징 하나만 중요도 압도적 → 누수 의심, 예측 시점에 확정되지 않는 열 제외”</b>를 가져가면 됩니다.",
  question: {
    en: "AutoML の表形式データで解約予測モデルをトレーニングしたところ、評価指標が異常に高くなりました。特徴量の重要度を確認すると、ある 1 つの列が突出して高い寄与を示しています。その列は「解約手続き完了日」でした。この状況の説明として最も適切なものはどれですか。",
    ko: "AutoML 표 형식 데이터로 해지 예측 모델을 학습시켰더니, 평가 지표가 비정상적으로 높게 나왔습니다. 특징량 중요도를 확인하니 어떤 1개 열이 두드러지게 높은 기여를 보이고 있습니다. 그 열은 \"해지 절차 완료일\"이었습니다. 이 상황의 설명으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "特徴量の重要度が偏るのは正常であり、そのままデプロイしてよい", ko: "특징량 중요도가 치우치는 것은 정상이며, 그대로 배포해도 된다" },
    B: { en: "モデルの学習が不足しているため、トレーニングの予算を増やすべきである", ko: "모델 학습이 부족하므로, 트레이닝 예산을 늘려야 한다" },
    C: { en: "特徴量の数が少なすぎるため、より多くの列を追加すべきである", ko: "특징량 수가 너무 적으므로, 더 많은 열을 추가해야 한다" },
    D: { en: "目的変数の情報が特徴量に混入しており、この列は除外する必要がある", ko: "목적 변수의 정보가 특징량에 섞여 있으므로, 이 열은 제외할 필요가 있다" }
  },
  explanation: {
    A: { en: "予測時点で本来知りえない情報が混入している疑いが濃く、そのままデプロイすると本番で精度が崩壊します。", ko: "예측 시점에 본래 알 수 없는 정보가 섞여 있을 의심이 짙어, 그대로 배포하면 프로덕션에서 정확도가 붕괴합니다." },
    B: { en: "指標が異常に高いのは学習不足の兆候ではありません。原因はデータ側にあります。", ko: "지표가 비정상적으로 높은 것은 학습 부족의 징후가 아닙니다. 원인은 데이터 쪽에 있습니다." },
    C: { en: "列を追加してもリークしている列の影響は残り、評価が過大に出る問題は解消されません。", ko: "열을 추가해도 누수되고 있는 열의 영향은 남아, 평가가 과대하게 나오는 문제는 해소되지 않습니다." },
    D: { en: "正解です。予測したい事象の結果として初めて確定する列は、予測時点では利用できずリークの原因になります。", ko: "정답입니다. 예측하고 싶은 사건의 결과로서 비로소 확정되는 열은 예측 시점에는 이용할 수 없어 누수의 원인이 됩니다." }
  },
  explanationAll: {
    en: "解約手続きが完了した日付は、解約という事象が起きた後にしか確定しません。これを特徴量に含めると目的変数の情報が入力側に漏れ、評価指標が実際より大幅に良く見えるターゲット リークが発生します。本番では予測時点でこの列が空になるため精度が崩壊します。予測時点で確定していない列は必ず除外し、特徴量の重要度が突出している列はリークを疑って点検します。",
    ko: "해지 절차가 완료된 날짜는 해지라는 사건이 일어난 뒤에만 확정됩니다. 이것을 특징량에 포함하면 목적 변수의 정보가 입력 쪽으로 새어, 평가 지표가 실제보다 크게 좋아 보이는 타깃 누수(target leak)가 발생합니다. 프로덕션에서는 예측 시점에 이 열이 비어 있으므로 정확도가 붕괴합니다. 예측 시점에 확정되지 않은 열은 반드시 제외하고, 특징량 중요도가 두드러진 열은 누수를 의심해 점검합니다."
  },
  refs: [],
  keywords: [
    ["評価指標が異常に高く", "너무 좋은 결과 = 누수 신호", "B(학습 부족이면 낮게 나옴)"],
    ["ある 1 つの列が突出して高い寄与", "특징 하나가 정답을 거의 알려 줌 → 누수 점검 대상", "A(정상 아님)"],
    ["解約手続き完了日", "해지가 일어난 뒤에야 값이 생김 = 예측 시점에 없음", "C(열 추가로 해결 안 됨)"],
    ["目的変数の情報が特徴量に混入 / 除外", "타깃 누수 → 그 열 제거", "D 정답"]
  ],
  keywordNote: "“지표가 비정상적으로 높다”는 칭찬이 아니라 경고입니다. 중요도가 튀는 열이 “결과가 난 뒤에야 확정되는 값”이면 타깃 누수입니다.",
  whyWrong: "",
  whyRight: "<p><mark>타깃 누수(target leakage)</mark>는 예측하려는 결과(목적 변수)의 정보가 입력 특징에 섞이는 것입니다. “해지 절차 완료일”은 해지한 고객에게만 값이 있고 해지하지 않은 고객은 비어 있습니다. 모델은 “이 열에 값이 있으면 해지”라는 규칙만 배우면 거의 100% 맞히므로 평가 지표가 비정상적으로 높아지고, 특징 중요도도 이 열 하나에 몰립니다.</p><pre><code>             학습·평가 때        프로덕션 예측 시점(아직 해지 전)\n해지 고객     완료일 = 2026-11-30   완료일 = (비어 있음)\n유지 고객     완료일 = (비어 있음)  완료일 = (비어 있음)\n→ 학습에선 정답이 보이지만 실제로는 모든 고객이 “비어 있음” → 정확도 붕괴</code></pre><p>판단 질문은 하나입니다: <b>“이 값은 예측하는 순간에 이미 확정돼 있는가?”</b> 아니면 제외합니다. 2세트 Q6(무작위 분할로 미래 정보 혼입), 2세트 Q8(최신값 결합)과 같은 누수 계열입니다.</p>",
  others: {
    A: "중요도가 어느 정도 치우치는 건 흔하지만, 결과가 난 뒤에야 확정되는 열이 압도적이면 누수입니다. 그대로 배포하면 프로덕션에서 이 열이 늘 비어 정확도가 무너집니다.",
    B: "학습이 부족하면 지표가 낮게 나옵니다. 비정상적으로 높은 지표는 학습 부족이 아니라 데이터 쪽 문제의 신호입니다.",
    C: "열을 더 넣어도 누수 열이 그대로 있으면 모델은 계속 그 열에 의존하고, 과대평가 문제도 그대로입니다."
  },
  rules: [
    ["평가 지표가 비정상적으로 높음 + 특징 하나가 중요도 압도적", "누수 의심 → 그 열이 예측 시점에 확정되는지 점검"],
    ["결과가 난 뒤에야 확정되는 열(해지 완료일·환불 여부 등)", "타깃 누수 → 특징에서 제외"],
    ["시간 순서 데이터를 무작위 분할", "시계열 분할(2세트 Q6)"],
    ["학습 부족·특징 수 부족으로 해석", "지표가 높은 이유가 아님(오답)"]
  ],
  oneLine: "평가 지표가 비정상적으로 높고 특징 하나가 중요도를 독차지하면 타깃 누수를 의심하고, 예측 시점에 확정되지 않는 그 열(해지 완료일)을 제외한다.",
  tip: "“異常に高い” + “突出した寄与”는 누수 2종 세트 신호입니다. 열 이름을 보고 “예측하는 순간에 이 값이 있나?”만 물으면 됩니다. 일본어: ターゲット リーク = 타깃 누수, 目的変数 = 목적 변수, 混入 = 혼입, 特徴量の重要度 = 특징 중요도."
},
{
  id: 306,
  title: "강의 동영상(음성 + 슬라이드)에서 장 구성·요약 자동 생성 → 동영상을 멀티모달 Gemini에 직접 입력(긴 강의는 장 단위 분할)",
  added: "2026-12-08",
  tags: ["Gemini", "멀티모달", "동영상 이해", "요약", "기반 모델"],
  mine: "B",
  correct: "B",
  section: "1.2",
  freq: "high",
  freqNote: "시험 가이드 1.2 “特定のユースケース向けのソリューションの構築（Gemini…）”에 해당하고 CLAUDE.md 기준 high(생성 AI·Gemini)입니다. <b>음성 + 화면 양쪽에 정보 → 멀티모달 Gemini에 동영상 그대로</b>를 가져가면 됩니다.",
  question: {
    en: "教育系サービスが、講義動画の内容を理解して章立てと要約を自動生成したいと考えています。動画は音声とスライドの両方に情報が含まれています。最も適したアプローチはどれですか。",
    ko: "교육 계열 서비스가 강의 동영상의 내용을 이해해 장 구성과 요약을 자동 생성하고 싶어 합니다. 동영상은 음성과 슬라이드 양쪽에 정보가 포함되어 있습니다. 가장 적합한 접근 방식은 무엇입니까?"
  },
  options: {
    A: { en: "音声のみを文字起こしし、テキストだけを要約する", ko: "음성만 문자로 변환해, 텍스트만 요약한다" },
    B: { en: "動画をマルチモーダル対応の Gemini モデルに入力し、要約と章立てを生成させる", ko: "동영상을 멀티모달 대응 Gemini 모델에 입력해, 요약과 장 구성을 생성하게 한다" },
    C: { en: "動画のサムネイル画像を Cloud Vision API で解析して要約する", ko: "동영상의 썸네일 이미지를 Cloud Vision API로 분석해 요약한다" },
    D: { en: "BigQuery ML のテキスト生成関数に動画のファイル名とアップロード日時を渡して要約させる", ko: "BigQuery ML의 텍스트 생성 함수에 동영상의 파일 이름과 업로드 일시를 넘겨 요약하게 한다" }
  },
  explanation: {
    A: { en: "スライドに含まれる図表や箇条書きの情報が失われ、要約の品質が落ちます。", ko: "슬라이드에 포함된 도표나 글머리 기호 정보가 사라져, 요약의 품질이 떨어집니다." },
    B: { en: "正解です。音声と映像の両方を理解できるマルチモーダル モデルであれば、スライドの内容と発話の双方を踏まえた要約を生成できます。", ko: "정답입니다. 음성과 영상 양쪽을 이해할 수 있는 멀티모달 모델이라면, 슬라이드 내용과 발화 양쪽을 바탕으로 한 요약을 생성할 수 있습니다." },
    C: { en: "1 枚の静止画からは講義全体の内容を把握できず、要約の材料になりません。", ko: "1장의 정지 이미지로는 강의 전체 내용을 파악할 수 없어, 요약의 재료가 되지 않습니다." },
    D: { en: "ファイル名には内容の情報がほとんど含まれておらず、要約を生成する根拠になりません。", ko: "파일 이름에는 내용 정보가 거의 포함되어 있지 않아, 요약을 생성하는 근거가 되지 않습니다." }
  },
  explanationAll: {
    en: "音声と映像の両方に情報がある素材では、テキストだけに変換すると情報が欠落します。Gemini のようなマルチモーダル モデルは動画を直接入力として受け取り、発話内容と画面上の情報を統合して理解できるため、章立てと要約の生成に適します。ただし 1 回のリクエストで扱える動画の長さには上限があるため、長時間の講義は章単位に分割して処理する運用が必要になります。文字起こしのみの処理はスライド情報を落とし、静止画やファイル名からは全体の内容を把握できません。",
    ko: "음성과 영상 양쪽에 정보가 있는 소재에서는 텍스트로만 변환하면 정보가 누락됩니다. Gemini 같은 멀티모달 모델은 동영상을 직접 입력으로 받아 발화 내용과 화면상의 정보를 통합해 이해할 수 있으므로, 장 구성과 요약 생성에 적합합니다. 다만 1회 요청으로 다룰 수 있는 동영상 길이에는 상한이 있으므로, 장시간 강의는 장 단위로 분할해 처리하는 운용이 필요합니다. 문자 변환만 하는 처리는 슬라이드 정보를 떨어뜨리고, 정지 이미지나 파일 이름으로는 전체 내용을 파악할 수 없습니다."
  },
  refs: [],
  keywords: [
    ["音声とスライドの両方に情報", "한쪽만 보면 정보 누락 → 둘 다 이해하는 모델", "A(음성만)·C(이미지 1장)"],
    ["内容を理解して章立てと要約", "내용 이해·생성 작업 → 생성 모델", "D(파일 이름엔 내용 없음)"],
    ["マルチモーダル対応の Gemini", "동영상(음성 + 영상)을 그대로 입력", "B 정답"],
    ["動画の長さには上限 / 章単位に分割", "긴 강의는 나눠서 요청", ""]
  ],
  keywordNote: "정보가 여러 형태(음성·화면)에 흩어져 있으면 한 형태로 변환하지 말고 멀티모달 모델에 원본을 그대로 넣습니다.",
  whyWrong: "",
  whyRight: "<p><mark>멀티모달(multimodal)</mark> 모델은 텍스트뿐 아니라 이미지·음성·동영상을 함께 입력받아 이해하는 모델입니다. Gemini는 동영상 파일(Cloud Storage URI 등)을 그대로 받아, 발화 내용과 화면의 슬라이드 글자·도표를 <b>시간축에 맞춰 함께</b> 이해하므로 “몇 분부터 몇 분까지 ○○ 설명” 같은 장 구성과 요약을 한 번에 만들 수 있습니다.</p><pre><code>방법                     음성   슬라이드   결과\n음성 문자 변환 → 텍스트 요약  ○      ✕        도표·글머리 정보 누락\n썸네일 1장 → Vision API     ✕      △(1장)    전체 내용 모름\n동영상 → 멀티모달 Gemini     ○      ○        장 구성 + 요약  ← 정답</code></pre><p>운영 주의: 한 요청에 넣을 수 있는 동영상 길이·토큰에 상한이 있으므로, 긴 강의는 장(구간) 단위로 나눠 처리합니다.</p>",
  others: {
    A: "음성만 문자로 바꾸면 슬라이드의 도표·글머리 정보가 빠져 요약 품질이 떨어집니다. “음성과 슬라이드 양쪽에 정보”라는 조건을 놓친 보기입니다.",
    C: "썸네일 한 장으로는 강의 전체 흐름을 알 수 없고, Vision API는 라벨·글자 감지일 뿐 요약을 만들지 않습니다.",
    D: "파일 이름·업로드 일시에는 내용이 없으므로 무엇을 넣어도 근거 없는 요약(환각)이 됩니다."
  },
  rules: [
    ["음성 + 화면(슬라이드) 양쪽에 정보가 있는 동영상 이해·요약", "멀티모달 Gemini에 동영상 직접 입력"],
    ["긴 동영상", "장·구간 단위로 분할해 요청"],
    ["정지 이미지 생성·편집 / 동영상 생성", "Imagen / Veo(2세트 Q7)"],
    ["음성만 변환·썸네일만 분석·메타데이터만", "정보 누락(오답)"]
  ],
  oneLine: "음성과 슬라이드 양쪽에 정보가 있는 강의 동영상은 텍스트로 바꾸지 말고 멀티모달 Gemini에 그대로 넣어 장 구성과 요약을 만들고, 긴 강의는 장 단위로 나눈다.",
  tip: "“동영상을 이해(입력)”는 Gemini 멀티모달, “동영상을 생성(출력)”은 Veo입니다(2세트 Q7). 정보가 두 형태에 걸쳐 있다는 문장이 나오면 한쪽만 쓰는 보기(문자 변환만·이미지만)를 먼저 지웁니다."
},
{
  id: 307,
  title: "콜센터 통화 녹음: 음성 텍스트화 + 응대문 언어 자동 판별에 맞는 특화 API 2개 → Speech-to-Text + Cloud Translation API 언어 감지",
  added: "2026-12-08",
  tags: ["Speech-to-Text", "Cloud Translation API", "언어 감지", "특화 API", "Text-to-Speech"],
  mine: "BC",
  correct: "BC",
  section: "1.2",
  freq: "high",
  freqNote: "시험 가이드 1.2 “業界固有の API…を使用したアプリケーションの構築”에 해당합니다(Translate API가 이름으로 나옴). <b>작업 → 특화 API 대응(음성→글 Speech-to-Text, 언어 판별 Translation 언어 감지)과 변환 방향</b>을 가져가면 됩니다.",
  question: {
    en: "コールセンターの通話録音を活用する施策を検討しています。次の 2 つの要件に対して、業種特化やタスク特化の API を用いる組み合わせとして適切なものを 2 つ選んでください。要件は「通話音声のテキスト化」と「オペレーターの応対文の言語を自動判別する」ことです。",
    ko: "콜센터의 통화 녹음을 활용하는 시책을 검토하고 있습니다. 다음 2개 요건에 대해, 업종 특화나 작업 특화 API를 사용하는 조합으로 적절한 것을 2개 고르십시오. 요건은 \"통화 음성의 텍스트화\"와 \"상담원 응대문의 언어를 자동 판별하는 것\"입니다."
  },
  options: {
    A: { en: "通話音声のテキスト化に Document AI を用いる", ko: "통화 음성의 텍스트화에 Document AI를 사용한다" },
    B: { en: "通話音声のテキスト化に Speech-to-Text を用いる", ko: "통화 음성의 텍스트화에 Speech-to-Text를 사용한다" },
    C: { en: "応対文の言語判別に Cloud Translation API の言語検出を用いる", ko: "응대문의 언어 판별에 Cloud Translation API의 언어 감지를 사용한다" },
    D: { en: "応対文の言語判別に Cloud Vision API を用いる", ko: "응대문의 언어 판별에 Cloud Vision API를 사용한다" },
    E: { en: "通話音声のテキスト化に Text-to-Speech を用いる", ko: "통화 음성의 텍스트화에 Text-to-Speech를 사용한다" }
  },
  explanation: {
    A: { en: "Document AI は文書からの情報抽出に特化しており、音声を扱うサービスではありません。", ko: "Document AI는 문서에서의 정보 추출에 특화되어 있어, 음성을 다루는 서비스가 아닙니다." },
    B: { en: "正解です。音声を文字に変換するタスクに特化したサービスで、話者分離や句読点の自動付与といった機能も備えます。", ko: "정답입니다. 음성을 문자로 변환하는 작업에 특화된 서비스로, 화자 분리나 구두점 자동 부여 같은 기능도 갖추고 있습니다." },
    C: { en: "正解です。翻訳サービスには入力テキストの言語を判定する機能が含まれており、言語の自動判別に利用できます。", ko: "정답입니다. 번역 서비스에는 입력 텍스트의 언어를 판정하는 기능이 포함되어 있어, 언어 자동 판별에 이용할 수 있습니다." },
    D: { en: "Vision API は画像の解析を行うサービスで、テキストの言語判別を目的とした機能ではありません。", ko: "Vision API는 이미지 분석을 하는 서비스로, 텍스트의 언어 판별을 목적으로 한 기능이 아닙니다." },
    E: { en: "Text-to-Speech はテキストから音声を合成するサービスで、変換の向きが逆です。", ko: "Text-to-Speech는 텍스트에서 음성을 합성하는 서비스로, 변환 방향이 반대입니다." }
  },
  explanationAll: {
    en: "タスクに特化した API を選ぶ問題です。音声からテキストへの変換は Speech-to-Text、テキストの言語判別は翻訳サービスに含まれる言語検出機能が担当します。Text-to-Speech は逆方向の合成、Document AI は文書解析、Vision API は画像解析であり、いずれも要件と対象が異なります。汎用の大規模言語モデルでも実現できる場合がありますが、定型的なタスクでは特化 API のほうがコストと精度の面で有利なことが多くあります。",
    ko: "작업에 특화된 API를 고르는 문제입니다. 음성에서 텍스트로의 변환은 Speech-to-Text, 텍스트의 언어 판별은 번역 서비스에 포함된 언어 감지 기능이 담당합니다. Text-to-Speech는 반대 방향의 합성, Document AI는 문서 분석, Vision API는 이미지 분석으로, 모두 요건과 대상이 다릅니다. 범용 대규모 언어 모델로도 실현할 수 있는 경우가 있지만, 정형적인 작업에서는 특화 API 쪽이 비용과 정확도 면에서 유리한 경우가 많습니다."
  },
  refs: [],
  keywords: [
    ["通話音声のテキスト化", "음성 → 글(전사) = Speech-to-Text", "A(문서)·E(방향 반대)"],
    ["応対文の言語を自動判別", "텍스트 언어 감지 = Translation API detectLanguage", "D(이미지)"],
    ["業種特化やタスク特化の API", "작업별 사전 학습 API를 고르는 문제", ""],
    ["Text-to-Speech", "글 → 음성 합성(반대 방향)", "E"]
  ],
  keywordNote: "입력·출력 형태(음성→글, 글→언어 코드)를 먼저 정하고, 그 방향을 맡는 API를 고릅니다. 이름이 비슷한 Speech-to-Text / Text-to-Speech는 방향으로 구별합니다.",
  whyWrong: "",
  whyRight: "<p>작업마다 입력과 출력의 형태를 적으면 API가 바로 정해집니다.</p><pre><code>작업                  입력 → 출력           특화 API\n통화 음성 텍스트화       음성 → 글             Speech-to-Text   ← B\n응대문 언어 판별         글 → 언어 코드(ja 등)   Cloud Translation API 언어 감지(detectLanguage)  ← C\n(참고) 글을 읽어 주기     글 → 음성             Text-to-Speech(반대 방향)\n(참고) 문서 항목 추출     PDF·이미지 → 항목      Document AI\n(참고) 이미지 분석       이미지 → 라벨·글자     Vision API</code></pre><p>Speech-to-Text는 콜센터용으로 <b>화자 분리</b>(누가 말했는지 구분)·자동 구두점·전화 음성용 모델을 갖추고 있습니다. Translation API의 언어 감지는 번역하지 않고 언어 코드와 신뢰도만 돌려줍니다. 해설대로 Gemini로도 가능하지만, 정형 작업은 특화 API가 비용·정확도에서 유리한 경우가 많습니다(2세트 Q3과 같은 원칙).</p>",
  others: {
    A: "Document AI는 청구서·양식 같은 문서에서 항목을 추출하는 서비스로 음성을 다루지 않습니다.",
    D: "Vision API는 이미지 분석(라벨·글자 감지) 서비스라 텍스트의 언어 판별용이 아닙니다.",
    E: "Text-to-Speech는 글을 음성으로 합성하는 서비스로, 요건(음성 → 글)과 방향이 반대입니다."
  },
  rules: [
    ["음성 → 텍스트(통화·회의 녹음 전사)", "Speech-to-Text(화자 분리·자동 구두점)"],
    ["텍스트 언어 판별", "Cloud Translation API 언어 감지"],
    ["텍스트 → 음성(안내 음성 합성)", "Text-to-Speech"],
    ["정형 작업에 범용 LLM vs 특화 API", "특화 API가 비용·정확도 유리한 경우 많음(2세트 Q3)"]
  ],
  oneLine: "통화 음성의 텍스트화는 Speech-to-Text, 텍스트의 언어 판별은 Cloud Translation API의 언어 감지로, 작업의 입력→출력 방향에 맞는 특화 API를 고른다.",
  tip: "Speech-to-Text(음성→글)와 Text-to-Speech(글→음성)는 이름 순서가 곧 변환 방향입니다. “언어 판별”은 번역 API 안의 기능이라 별도 API 이름이 없다는 점도 기억해 두세요."
},
{
  id: 308,
  title: "Cloud Storage의 대량 이미지와 BigQuery 메타데이터를 이미지 수집 없이 SQL로 결합 → BigQuery 오브젝트 테이블",
  added: "2026-12-08",
  tags: ["BigQuery", "오브젝트 테이블", "비정형 데이터", "Cloud Storage", "이미지"],
  mine: "A",
  correct: "A",
  section: "2.1",
  freq: "high",
  freqNote: "시험 가이드 2.1 “さまざまなデータタイプ（表形式、テキスト、画像など）の整理と探索”에 해당하고, 오브젝트 테이블은 BigQuery에서 비정형 데이터를 다루는 기본 수단이라 생성 AI 함수 입력으로도 자주 나옵니다. <b>GCS 파일을 옮기지 않고 SQL로 → 오브젝트 테이블</b>을 가져가면 됩니다.",
  question: {
    en: "ML チームが、Cloud Storage に置かれた大量の画像と、BigQuery にあるメタデータを組み合わせて分析したいと考えています。画像そのものを BigQuery に取り込まずに、SQL で両者を関連付けて扱いたいです。最も適した仕組みはどれですか。",
    ko: "ML 팀이 Cloud Storage에 놓인 대량의 이미지와 BigQuery에 있는 메타데이터를 조합해 분석하고 싶어 합니다. 이미지 자체를 BigQuery에 가져오지 않고, SQL로 둘을 연관 지어 다루고 싶습니다. 가장 적합한 구조는 무엇입니까?"
  },
  options: {
    A: { en: "BigQuery のオブジェクト テーブルを作成し、Cloud Storage 上のファイルを行として扱う", ko: "BigQuery 오브젝트 테이블을 만들어, Cloud Storage 상의 파일을 행으로 다룬다" },
    B: { en: "画像をすべて base64 に変換して BigQuery の文字列カラムに格納する", ko: "이미지를 모두 base64로 변환해 BigQuery의 문자열 열에 저장한다" },
    C: { en: "画像のファイル名の一覧を手動で CSV にまとめ、BigQuery に読み込む", ko: "이미지 파일 이름 목록을 수동으로 CSV로 정리해, BigQuery에 로드한다" },
    D: { en: "画像を Cloud SQL に BLOB として格納し、BigQuery から federated query で参照する", ko: "이미지를 Cloud SQL에 BLOB으로 저장하고, BigQuery에서 연합 쿼리(federated query)로 참조한다" }
  },
  explanation: {
    A: { en: "正解です。非構造化ファイルのメタデータと参照を行として表現できるため、画像を取り込まずに SQL で他のテーブルと結合できます。", ko: "정답입니다. 비정형 파일의 메타데이터와 참조를 행으로 표현할 수 있으므로, 이미지를 가져오지 않고 SQL로 다른 테이블과 결합할 수 있습니다." },
    B: { en: "ストレージ コストとクエリ性能の面で非効率で、画像を取り込まないという要件にも反します。", ko: "스토리지 비용과 쿼리 성능 면에서 비효율적이고, 이미지를 가져오지 않는다는 요건에도 반합니다." },
    C: { en: "ファイルの追加や削除に追随できず、手作業の同期が必要になります。", ko: "파일 추가나 삭제를 따라갈 수 없어, 수작업 동기화가 필요해집니다." },
    D: { en: "リレーショナル データベースに大量の画像を格納する構成は規模とコストの面で適さず、要件にも合致しません。", ko: "관계형 데이터베이스에 대량의 이미지를 저장하는 구성은 규모와 비용 면에서 적합하지 않고, 요건에도 맞지 않습니다." }
  },
  explanationAll: {
    en: "BigQuery のオブジェクト テーブルは、Cloud Storage 上の非構造化ファイルを行として表現し、URI や更新時刻などのメタデータを持つテーブルとして扱える仕組みです。ファイル本体を BigQuery に取り込むことなく、他のテーブルと結合したり生成 AI の関数へ入力として渡したりできます。base64 での格納や手動の一覧管理は、コストと運用の両面で非効率です。",
    ko: "BigQuery 오브젝트 테이블은 Cloud Storage 상의 비정형 파일을 행으로 표현해, URI나 갱신 시각 등의 메타데이터를 가진 테이블로 다룰 수 있는 구조입니다. 파일 본체를 BigQuery에 가져오지 않고 다른 테이블과 결합하거나 생성 AI 함수에 입력으로 넘길 수 있습니다. base64로 저장하거나 수동으로 목록을 관리하는 것은 비용과 운영 양면에서 비효율적입니다."
  },
  refs: [],
  keywords: [
    ["画像そのものを BigQuery に取り込まずに", "파일은 GCS에 그대로, BigQuery에는 참조만", "B(base64 저장)·D(Cloud SQL로 옮김)"],
    ["SQL で両者を関連付けて", "메타데이터 테이블과 JOIN", "C(수동 CSV는 동기화 불가)"],
    ["大量の画像", "관계형 DB BLOB·문자열 열은 규모·비용 부적합", "B·D"],
    ["オブジェクト テーブル", "GCS 파일 1개 = 1행(uri·size·updated 등), 외부 테이블의 일종", "A 정답"]
  ],
  keywordNote: "“GCS의 비정형 파일 + 옮기지 않고 + SQL”이면 오브젝트 테이블입니다. 수동 목록·인코딩해서 넣기·다른 DB로 옮기기는 모두 동기화·비용 문제가 있습니다.",
  whyWrong: "",
  whyRight: "<p><mark>오브젝트 테이블(object table)</mark>은 Cloud Storage 버킷의 파일 하나하나를 BigQuery의 <b>행</b>으로 보여 주는 읽기 전용 외부 테이블입니다. 행에는 <code>uri</code>·<code>size</code>·<code>content_type</code>·<code>updated</code> 같은 메타데이터가 들어가고, 파일 본체는 GCS에 그대로 있습니다. 메타데이터 캐시를 켜 두면 파일 추가·삭제도 따라갑니다.</p><pre><code>CREATE EXTERNAL TABLE `proj.ds.images`\n  WITH CONNECTION `proj.us.my_conn`\n  OPTIONS (object_metadata = 'SIMPLE', uris = ['gs://my-bucket/images/*']);\n\n-- 메타데이터 테이블과 JOIN\nSELECT i.uri, m.label, m.shot_at\nFROM `proj.ds.images` i JOIN `proj.ds.meta` m ON i.uri = m.uri;\n\n-- 그대로 생성 AI·추론 함수 입력으로도 사용 가능\n-- SELECT * FROM AI.GENERATE_TEXT(MODEL ..., TABLE `proj.ds.images`, ...)</code></pre><p>접근은 BigQuery 연결의 서비스 계정을 통하므로, 사용자에게 버킷 권한을 직접 주지 않아도 됩니다.</p>",
  others: {
    B: "이미지를 base64 문자열로 넣으면 용량이 약 1.33배로 커지고 쿼리 스캔 비용도 늘며, “가져오지 않는다”는 요건에도 반합니다.",
    C: "수동 CSV 목록은 파일이 추가·삭제될 때마다 손으로 다시 맞춰야 합니다.",
    D: "대량 이미지를 Cloud SQL BLOB으로 넣는 것은 규모·비용에 맞지 않고, 결국 이미지를 GCS 밖으로 옮기는 것이라 요건과 다릅니다."
  },
  rules: [
    ["GCS의 이미지·PDF 등 비정형 파일을 옮기지 않고 SQL로 결합·분석", "BigQuery 오브젝트 테이블"],
    ["오브젝트 테이블 + 생성 AI·추론", "AI.GENERATE_TEXT / ML.PREDICT 입력으로 전달"],
    ["GCS의 CSV·Parquet 등 구조화 파일을 SQL로", "외부 테이블·BigLake 테이블"],
    ["base64 저장·수동 목록·Cloud SQL BLOB", "비용·동기화·규모 문제(오답)"]
  ],
  oneLine: "Cloud Storage의 대량 이미지를 BigQuery로 가져오지 않고 메타데이터와 SQL로 결합하려면, 파일을 행으로 보여 주는 BigQuery 오브젝트 테이블을 만든다.",
  tip: "비정형 파일(이미지·PDF·음성) → 오브젝트 테이블, 구조화 파일(CSV·Parquet) → 외부 테이블·BigLake 테이블로 구분합니다. 오브젝트 테이블은 BigQuery에서 Gemini·Vision 처리를 할 때 입력 테이블로 자주 등장합니다."
},
{
  id: 309,
  title: "Workbench에서 모델링 전 새 BigQuery 데이터셋 파악, 탐색적 데이터 분석(EDA)의 목적 → 결측·이상치·분포 치우침·특징 간 상관을 파악해 전처리·모델 선택 방침 결정",
  added: "2026-12-08",
  tags: ["탐색적 데이터 분석", "EDA", "Workbench", "결측값", "이상치", "상관"],
  mine: "C",
  correct: "C",
  section: "2.1",
  freq: "mid",
  freqNote: "시험 가이드 2.1 “ML 用データの探索と前処理”의 기초 개념 문제입니다. 서비스 선택보다 개념 확인이라 mid로 봤습니다. <b>EDA = 데이터 성질(결측·이상치·분포·상관·누수 징후) 파악 → 전처리·모델·평가 방침</b>을 가져가면 됩니다.",
  question: {
    en: "BigQuery に取り込まれた新しいデータセットを受け取った ML エンジニアが、Agent Platform Workbench のノートブックでモデリングを始める前にデータの素性を把握したいと考えています。探索的データ分析（EDA）の目的として最も適切なものはどれですか。",
    ko: "BigQuery에 수집된 새 데이터셋을 받은 ML 엔지니어가, Agent Platform Workbench 노트북에서 모델링을 시작하기 전에 데이터의 성질을 파악하고 싶어 합니다. 탐색적 데이터 분석(EDA)의 목적으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "学習と評価を繰り返しながら、最も評価指標が高くなるモデルのハイパーパラメータを決定する", ko: "학습과 평가를 반복하면서, 평가 지표가 가장 높아지는 모델의 하이퍼파라미터를 결정한다" },
    B: { en: "本番環境へデプロイするインフラの構成を決定する", ko: "프로덕션 환경에 배포할 인프라 구성을 결정한다" },
    C: { en: "欠損や外れ値、分布の偏り、特徴量間の相関を把握し、前処理とモデル選択の方針を決める", ko: "결측이나 이상치, 분포의 치우침, 특징량 간 상관을 파악해, 전처리와 모델 선택의 방침을 정한다" },
    D: { en: "モデルの推論レイテンシの目標値を決定する", ko: "모델의 추론 지연 시간 목표치를 결정한다" }
  },
  explanation: {
    A: { en: "ハイパーパラメータの決定はモデリングとチューニングの段階の作業で、探索的データ分析の目的ではありません。", ko: "하이퍼파라미터 결정은 모델링과 튜닝 단계의 작업으로, 탐색적 데이터 분석의 목적이 아닙니다." },
    B: { en: "デプロイの設計はサービング段階の検討事項で、データの理解を目的とする作業ではありません。", ko: "배포 설계는 서빙 단계의 검토 사항으로, 데이터 이해를 목적으로 하는 작업이 아닙니다." },
    C: { en: "正解です。データの性質を理解して以降の判断の土台を作ることが探索的データ分析の目的です。", ko: "정답입니다. 데이터의 성질을 이해해 이후 판단의 토대를 만드는 것이 탐색적 데이터 분석의 목적입니다." },
    D: { en: "レイテンシ目標はビジネス要件から決まるもので、データの探索から導かれるものではありません。", ko: "지연 시간 목표는 비즈니스 요건에서 정해지는 것으로, 데이터 탐색에서 도출되는 것이 아닙니다." }
  },
  explanationAll: {
    en: "探索的データ分析は、欠損値や外れ値の有無、各特徴量の分布、目的変数との関係、特徴量どうしの相関やリークの兆候といったデータの性質を把握し、必要な前処理やモデルの種類、評価設計の方針を決めるために行います。この段階を省くと、リークや極端な不均衡に気づかないまま学習を進めてしまい、後の工程で大きな手戻りが生じます。",
    ko: "탐색적 데이터 분석은 결측값이나 이상치의 유무, 각 특징량의 분포, 목적 변수와의 관계, 특징량끼리의 상관이나 누수 징후 같은 데이터의 성질을 파악해, 필요한 전처리나 모델의 종류, 평가 설계의 방침을 정하기 위해 수행합니다. 이 단계를 생략하면 누수나 극단적인 불균형을 알아차리지 못한 채 학습을 진행해 버려, 이후 공정에서 큰 재작업이 생깁니다."
  },
  refs: [],
  keywords: [
    ["モデリングを始める前に / データの素性", "학습 전, 데이터 자체를 이해하는 단계", "A(튜닝은 모델링 단계)"],
    ["探索的データ分析（EDA）", "결측·이상치·분포·상관·누수 징후 파악", "B·D(서빙·요건 단계)"],
    ["前処理とモデル選択の方針", "EDA 결과가 이후 결정의 토대", "C 정답"],
    ["リークや極端な不均衡 / 手戻り", "EDA를 건너뛰면 늦게 발견해 재작업", ""]
  ],
  keywordNote: "ML 수명 주기에서 단계를 맞추는 문제입니다. 데이터 이해(EDA) → 전처리 → 모델링·튜닝 → 서빙(인프라·지연 목표) 순서에서 “모델링 전”에 해당하는 것만 고릅니다.",
  whyWrong: "",
  whyRight: "<p><mark>탐색적 데이터 분석(EDA, Exploratory Data Analysis)</mark>은 모델을 만들기 전에 데이터가 어떻게 생겼는지 확인하는 단계입니다. 확인한 내용이 그대로 다음 결정으로 이어집니다.</p><pre><code>EDA에서 보는 것         발견하면 → 다음 결정\n결측값                  대체(중앙값 등) + 결측 표시 특징\n이상치·분포 치우침        클리핑·로그 변환, 트리 모델 검토\n클래스 비율              불균형 → PR-AUC·클래스 가중치(2세트 Q11)\n목적 변수와의 관계         너무 강한 열 → 누수 점검(3세트 Q5)\n특징 간 상관              중복 특징 제거·정규화\n시간 순서                시계열 분할(2세트 Q6)</code></pre><p>Workbench 노트북에서는 BigQuery 매직(<code>%%bigquery</code>)으로 가져와 pandas·시각화로 보거나, 대량이면 BigQuery SQL로 집계부터 합니다.</p>",
  others: {
    A: "하이퍼파라미터 결정은 학습·평가를 반복하는 모델링·튜닝 단계 작업이라 EDA보다 뒤입니다.",
    B: "배포 인프라 구성은 서빙 단계에서 정하는 것으로 데이터 이해와 관계없습니다.",
    D: "추론 지연 목표는 비즈니스 요건(응답 시간 예산)에서 정해지며, 데이터를 탐색해서 나오는 값이 아닙니다."
  },
  rules: [
    ["모델링 전 데이터 성질 파악(EDA)의 목적", "결측·이상치·분포·상관·누수 징후 → 전처리·모델·평가 방침"],
    ["하이퍼파라미터 결정", "모델링·튜닝 단계"],
    ["배포 인프라·지연 목표", "서빙 단계 / 비즈니스 요건"],
    ["EDA 생략", "누수·불균형을 늦게 발견 → 재작업"]
  ],
  oneLine: "탐색적 데이터 분석(EDA)은 모델링 전에 결측·이상치·분포 치우침·특징 간 상관·누수 징후를 파악해 전처리와 모델 선택 방침을 정하는 단계다.",
  tip: "단계 맞추기 문제는 수명 주기 순서(데이터 이해 → 전처리 → 학습·튜닝 → 평가 → 서빙 → 모니터링)를 떠올리면 보기 3개가 바로 지워집니다. EDA에서 찾는 것 목록은 3세트 Q5(누수), 2세트 Q11(불균형)과 연결됩니다."
},
{
  id: 310,
  title: "ML 개발·프로덕션 환경 분리(개발자는 자유 실험, 프로덕션 모델·데이터는 일부만 접근) → 개발용·프로덕션용 Google Cloud 프로젝트를 나누고 프로젝트 단위로 권한 부여",
  added: "2026-12-08",
  tags: ["프로젝트 분리", "IAM", "환경 분리", "최소 권한", "서비스 계정 키"],
  mine: "A",
  correct: "A",
  section: "2.2",
  freq: "high",
  freqNote: "시험 가이드 2.2 “コラボレーションとセキュリティのベスト プラクティス”에 해당하고 CLAUDE.md 기준 high(IAM·보안)입니다. <b>환경 분리 = 프로젝트 분리(IAM·과금·할당량 경계)</b>, 이름 규칙·신청제·키 배포는 기술적 통제가 아님을 가져가면 됩니다.",
  question: {
    en: "組織内で ML の開発環境と本番環境を分離したいと考えています。開発者は自由に実験できる一方、本番のモデルとデータには限られたメンバーだけがアクセスできるようにする必要があります。最も適した構成はどれですか。",
    ko: "조직 내에서 ML의 개발 환경과 프로덕션 환경을 분리하고 싶습니다. 개발자는 자유롭게 실험할 수 있는 한편, 프로덕션의 모델과 데이터에는 한정된 멤버만 접근할 수 있도록 해야 합니다. 가장 적합한 구성은 무엇입니까?"
  },
  options: {
    A: { en: "開発用と本番用で Google Cloud プロジェクトを分け、プロジェクト単位で権限を付与する", ko: "개발용과 프로덕션용으로 Google Cloud 프로젝트를 나누고, 프로젝트 단위로 권한을 부여한다" },
    B: { en: "単一プロジェクト内でリソース名の接頭辞を dev と prod に分けて運用する", ko: "단일 프로젝트 안에서 리소스 이름의 접두사를 dev와 prod로 나눠 운용한다" },
    C: { en: "全員にプロジェクトの編集者ロールを付与し、本番作業は申請制にする", ko: "전원에게 프로젝트의 편집자 역할을 부여하고, 프로덕션 작업은 신청제로 한다" },
    D: { en: "開発者ごとにサービス アカウント キーを発行し、キーの配布範囲によって本番環境へのアクセスを制御する", ko: "개발자마다 서비스 계정 키를 발급하고, 키의 배포 범위로 프로덕션 환경에 대한 접근을 제어한다" }
  },
  explanation: {
    A: { en: "正解です。プロジェクトは IAM と課金の境界であり、環境を分離して権限を明確に切り分ける標準的な手段です。", ko: "정답입니다. 프로젝트는 IAM과 과금의 경계이며, 환경을 분리해 권한을 명확히 나누는 표준적인 수단입니다." },
    B: { en: "命名規則だけでは技術的なアクセス制御にならず、誤操作で本番リソースに触れる余地が残ります。", ko: "명명 규칙만으로는 기술적인 접근 제어가 되지 않아, 오조작으로 프로덕션 리소스를 건드릴 여지가 남습니다." },
    C: { en: "技術的には誰でも本番を変更できる状態であり、限られたメンバーだけがアクセスするという要件を満たしません。", ko: "기술적으로는 누구나 프로덕션을 변경할 수 있는 상태라, 한정된 멤버만 접근한다는 요건을 충족하지 못합니다." },
    D: { en: "キーの配布は漏洩リスクが高く、環境の分離という設計上の課題への解決にもなりません。", ko: "키 배포는 유출 위험이 높고, 환경 분리라는 설계상의 과제에 대한 해결도 되지 않습니다." }
  },
  explanationAll: {
    en: "Google Cloud のプロジェクトは IAM、課金、割り当ての境界として機能するため、開発と本番を別プロジェクトに分けるのが環境分離の基本です。プロジェクト単位で権限を付与すれば、開発者は開発プロジェクトで自由に実験しつつ、本番プロジェクトには限られたメンバーだけがアクセスする構成を技術的に強制できます。命名規則や申請制の運用は技術的な統制になりません。",
    ko: "Google Cloud 프로젝트는 IAM, 과금, 할당량의 경계로 기능하므로, 개발과 프로덕션을 별도 프로젝트로 나누는 것이 환경 분리의 기본입니다. 프로젝트 단위로 권한을 부여하면, 개발자는 개발 프로젝트에서 자유롭게 실험하면서 프로덕션 프로젝트에는 한정된 멤버만 접근하는 구성을 기술적으로 강제할 수 있습니다. 명명 규칙이나 신청제 운용은 기술적인 통제가 되지 않습니다."
  },
  refs: [],
  keywords: [
    ["開発環境と本番環境を分離", "분리 경계 = 프로젝트", "B(같은 프로젝트 안 이름만)"],
    ["限られたメンバーだけがアクセス", "기술적으로 강제되는 접근 제어", "C(전원 편집자 + 신청제)"],
    ["開発者は自由に実験", "개발 프로젝트에는 넓은 권한 OK", ""],
    ["サービス アカウント キーの配布", "유출 위험, 환경 분리가 아님", "D"],
    ["IAM、課金、割り当ての境界", "프로젝트 = 권한·비용·할당량을 나누는 단위", "A 정답"]
  ],
  keywordNote: "“운영 규칙(이름·신청)”과 “기술적 통제(IAM 경계)”를 구분하는 문제입니다. 요건이 “접근할 수 있게/없게”면 사람의 약속이 아니라 IAM으로 막아야 합니다.",
  whyWrong: "",
  whyRight: "<p>Google Cloud <mark>프로젝트</mark>는 IAM 권한·과금·할당량(quota)이 나뉘는 기본 단위입니다. 개발과 프로덕션을 프로젝트로 나누면 “누가 어디에 무엇을 할 수 있나”를 IAM이 기술적으로 강제합니다.</p><pre><code>폴더 ml/\n ├─ ml-dev 프로젝트   개발자 그룹: Agent Platform User·BigQuery 편집 등(자유 실험)\n └─ ml-prod 프로젝트  소수 운영자 그룹 + 배포 파이프라인 전용 SA만\n                     개발자: 권한 없음(또는 조회만)</code></pre><p>모델은 개발에서 검증한 뒤 CI/CD 파이프라인(전용 서비스 계정)이 프로덕션 프로젝트의 Model Registry·엔드포인트로 승격하는 형태가 일반적입니다. 과금도 프로젝트별로 나뉘어 실험 비용과 운영 비용을 따로 볼 수 있습니다.</p>",
  others: {
    B: "접두사 dev·prod는 사람이 알아보는 표시일 뿐 IAM 경계가 아니라, 같은 프로젝트 권한이 있으면 프로덕션 리소스도 건드릴 수 있습니다.",
    C: "전원이 편집자이면 기술적으로는 누구나 프로덕션을 바꿀 수 있습니다. 신청제는 운영 약속이지 접근 제어가 아니고, 기본 역할(편집자)은 최소 권한 원칙에도 어긋납니다(2세트 Q27).",
    D: "서비스 계정 키는 유출 위험이 큰 장기 자격 증명이라 배포 범위로 통제하는 것은 피해야 하고(2세트 Q42), 환경을 나누는 설계도 아닙니다."
  },
  rules: [
    ["개발·프로덕션 환경 분리 + 프로덕션은 일부만 접근", "프로젝트 분리 + 프로젝트 단위 IAM(그룹에 부여)"],
    ["프로덕션 배포", "전용 서비스 계정을 쓰는 CI/CD 파이프라인으로 승격"],
    ["엔드포인트 호출만 허용", "최소 권한 커스텀 역할(2세트 Q27)"],
    ["이름 접두사·신청제·전원 편집자·SA 키 배포", "기술적 통제 아님 / 유출 위험(오답)"]
  ],
  oneLine: "개발과 프로덕션은 IAM·과금·할당량의 경계인 Google Cloud 프로젝트로 나누고, 프로젝트 단위로 권한을 줘서 프로덕션 접근을 기술적으로 제한한다.",
  tip: "“운영 규칙으로 막는다(이름·신청·문서)” 보기는 보안 문제에서 거의 항상 오답입니다. 환경 분리 → 프로젝트, 같은 프로젝트 안 세밀한 제어 → IAM 역할·리소스 수준 권한, 서비스 계정 키 → 피함."
},
{
  id: 311,
  title: "고객 데이터를 특정 지역 밖으로 내보내면 안 됨(학습·추론 포함) 설계 2개 → 저장·처리 리전을 허용 지역으로 한정 + 조직 정책으로 리소스 생성 위치 제한",
  added: "2026-12-08",
  tags: ["데이터 레지던시", "리전", "조직 정책", "gcp.resourceLocations", "컴플라이언스"],
  mine: "DE",
  correct: "DE",
  section: "2.1",
  freq: "high",
  freqNote: "시험 가이드 2.1 “データ プライバシーの確保と機密情報の取り扱い”에 해당하고 CLAUDE.md 기준 high(보안·거버넌스)입니다. <b>데이터 위치 요건 = 저장·처리 리전 한정 + 조직 정책 리소스 위치 제한</b>, 암호화·익명화는 위치 요건을 대신하지 못함을 가져가면 됩니다.",
  question: {
    en: "コンプライアンス部門から、顧客データを特定の地域の外に出してはならないという要件が示されました。ML のトレーニングと推論もその制約に従う必要があります。設計として適切なものを 2 つ選んでください。",
    ko: "컴플라이언스 부서로부터 고객 데이터를 특정 지역 밖으로 내보내서는 안 된다는 요건이 제시되었습니다. ML의 학습과 추론도 그 제약을 따라야 합니다. 설계로서 적절한 것을 2개 고르십시오."
  },
  options: {
    A: { en: "データを暗号化しておけば、どのリージョンで処理してもよい", ko: "데이터를 암호화해 두면 어느 리전에서 처리해도 된다" },
    B: { en: "グローバルなマルチリージョン構成にして可用性を最大化する", ko: "글로벌 멀티 리전 구성으로 해서 가용성을 최대화한다" },
    C: { en: "データを匿名化すれば地域の制約は適用されなくなる", ko: "데이터를 익명화하면 지역 제약은 적용되지 않게 된다" },
    D: { en: "データの保存先と処理を行うリージョンを、許可された地域内のものに限定する", ko: "데이터의 저장 위치와 처리를 하는 리전을, 허가된 지역 안의 것으로 한정한다" },
    E: { en: "組織のポリシーでリソースを作成できるロケーションを制限する", ko: "조직 정책으로 리소스를 만들 수 있는 위치를 제한한다" }
  },
  explanation: {
    A: { en: "暗号化は保護の手段であり、データを地域外に出さないというロケーションの要件を満たすものではありません。", ko: "암호화는 보호 수단이며, 데이터를 지역 밖으로 내보내지 않는다는 위치 요건을 충족하는 것이 아닙니다." },
    B: { en: "許可されていない地域にデータが配置される可能性があり、要件に反します。", ko: "허가되지 않은 지역에 데이터가 배치될 가능성이 있어, 요건에 반합니다." },
    C: { en: "匿名化の程度と適用される規制の関係は一律には決まらず、ロケーション要件が自動的に解除されるとは限りません。", ko: "익명화의 정도와 적용되는 규제의 관계는 일률적으로 정해지지 않아, 위치 요건이 자동으로 해제된다고는 할 수 없습니다." },
    D: { en: "正解です。ストレージとコンピューティングの双方のロケーションを明示的に指定することが、データ所在地の要件を満たす基本です。", ko: "정답입니다. 스토리지와 컴퓨팅 양쪽의 위치를 명시적으로 지정하는 것이 데이터 소재지 요건을 충족하는 기본입니다." },
    E: { en: "正解です。許可されていないリージョンでのリソース作成そのものを組織レベルで禁止すれば、設定漏れによる違反を防げます。", ko: "정답입니다. 허가되지 않은 리전에서의 리소스 생성 자체를 조직 수준에서 금지하면, 설정 누락에 의한 위반을 막을 수 있습니다." }
  },
  explanationAll: {
    en: "データ所在地の要件に対しては、ストレージのロケーションと処理を行うリージョンの双方を許可された地域に限定するのが基本です。加えて、組織のポリシーでリソースを作成できるロケーションを制限しておけば、個々の設定漏れによる違反を組織レベルで防げます。暗号化や匿名化は保護の手段であって、データがどこに置かれるかという制約を置き換えるものではありません。",
    ko: "데이터 소재지 요건에 대해서는 스토리지 위치와 처리를 하는 리전 양쪽을 허가된 지역으로 한정하는 것이 기본입니다. 더해서 조직 정책으로 리소스를 만들 수 있는 위치를 제한해 두면, 개별 설정 누락에 의한 위반을 조직 수준에서 막을 수 있습니다. 암호화나 익명화는 보호 수단이지, 데이터가 어디에 놓이느냐는 제약을 대체하는 것이 아닙니다."
  },
  refs: [],
  keywords: [
    ["特定の地域の外に出してはならない", "데이터 레지던시(소재지) 요건 = 위치의 문제", "A·C(보호 수단으로 대체 불가)"],
    ["トレーニングと推論も", "저장뿐 아니라 처리(학습 작업·엔드포인트) 리전도 한정", "D"],
    ["グローバルなマルチリージョン", "허용 밖 지역에 배치될 수 있음", "B"],
    ["組織のポリシーでロケーションを制限", "gcp.resourceLocations 제약으로 실수까지 예방", "E"]
  ],
  keywordNote: "위치 요건은 위치로만 충족합니다. “개별 설정(D)”과 “조직 단위 예방 통제(E)”를 함께 고르는 짝 문제입니다.",
  whyWrong: "",
  whyRight: "<p><mark>데이터 레지던시(データ所在地)</mark> 요건은 “데이터가 <b>어디에</b> 있고 어디서 처리되는가”의 문제라서 위치를 직접 정하는 방법으로만 충족됩니다. 두 층으로 막습니다.</p><pre><code>층            방법                                        역할\n개별 설정(D)   BigQuery 데이터셋·GCS 버킷 위치 = 허용 리전       저장 위치\n              학습 작업·엔드포인트·Workbench = 같은 리전        처리 위치(학습·추론)\n조직 정책(E)   gcp.resourceLocations 제약(예: in:asia-northeast1-locations)\n              허용 밖 리전에 리소스 생성 자체를 거부              설정 실수 예방</code></pre><p>D만 있으면 누군가 실수로 us-central1에 엔드포인트를 만들 수 있고, E만 있으면 개별 리소스가 정확히 어느 리전을 쓰는지 설계가 비어 있습니다. 그래서 짝으로 고릅니다. 생성 AI(Gemini)를 쓸 때도 글로벌 엔드포인트가 아니라 리전 엔드포인트를 지정해야 처리 위치가 고정됩니다.</p>",
  others: {
    A: "암호화는 데이터를 읽지 못하게 보호하는 수단일 뿐, 데이터가 지역 밖으로 나가는 것 자체를 막지 못합니다.",
    B: "글로벌 멀티 리전은 허용되지 않은 지역에도 데이터를 둘 수 있어 요건과 정반대입니다. 가용성은 허용 지역 안의 여러 존·리전으로 확보합니다.",
    C: "익명화하면 규제가 풀린다는 보장이 없고(규제·익명화 정도에 따라 다름), 위치 요건을 자동으로 해제하지 않습니다."
  },
  rules: [
    ["데이터를 특정 지역 밖으로 내보내면 안 됨(학습·추론 포함)", "저장·처리 리전을 허용 지역으로 한정 + 조직 정책 gcp.resourceLocations"],
    ["설정 실수로 허용 밖 리전 리소스가 생기는 것 방지", "조직 정책(예방 통제)"],
    ["Gemini 등 생성 AI 호출 위치 고정", "리전 엔드포인트 지정(글로벌 엔드포인트 피함)"],
    ["암호화·익명화·글로벌 멀티 리전", "위치 요건을 대체하지 못함(오답)"]
  ],
  oneLine: "데이터 소재지 요건은 저장·학습·추론 리전을 허용 지역으로 한정하고, 조직 정책으로 허용 밖 리전의 리소스 생성을 막아 두 층으로 지킨다. 암호화·익명화는 대체 수단이 아니다.",
  tip: "“위치 요건” 문제에서 암호화(CMEK 포함)·익명화는 다른 요건(보호·프라이버시)의 답이라 함정입니다. 다중 선택은 “개별 설정 + 조직 수준 강제”의 짝으로 나오는 경우가 많습니다(2세트 Q42의 전용 SA + 버킷 범위 권한과 같은 구조)."
},
{
  id: 312,
  title: "대량 고객 레코드의 어느 열에 PII가 있는지 사전 파악(열 이름으로 판단 불가·육안 확인 비현실적) → Sensitive Data Protection 검사로 값을 스캔해 종류·위치 특정",
  added: "2026-12-08",
  tags: ["Sensitive Data Protection", "검사", "infoType", "PII", "데이터 프로파일링"],
  mine: "D",
  correct: "D",
  section: "2.1",
  freq: "high",
  freqNote: "시험 가이드 2.1 “機密情報（個人を特定できる情報 [PII] など）の取り扱い”에 해당하고 CLAUDE.md 기준 high(PII)입니다. <b>어디에 PII가 있는지 모름 → Sensitive Data Protection 검사(값 스캔), 위치를 안 뒤 비식별화·접근 제어</b>를 가져가면 됩니다.",
  question: {
    en: "ML エンジニアが、大量の顧客レコードのうち、どのカラムに個人を特定できる情報が含まれているかを事前に把握したいと考えています。カラム名からは判断がつかず、値を目視で確認するのは現実的ではありません。最も適したアプローチはどれですか。",
    ko: "ML 엔지니어가 대량의 고객 레코드 중 어느 열에 개인을 특정할 수 있는 정보가 포함되어 있는지 사전에 파악하고 싶어 합니다. 열 이름으로는 판단이 되지 않고, 값을 육안으로 확인하는 것은 현실적이지 않습니다. 가장 적합한 접근 방식은 무엇입니까?"
  },
  options: {
    A: { en: "社内で定めた命名規則のガイドラインをもとに、カラム名に「name」や「email」が含まれるものを正規表現で抽出する", ko: "사내에서 정한 명명 규칙 가이드라인을 바탕으로, 열 이름에 \"name\"이나 \"email\"이 포함된 것을 정규 표현식으로 추출한다" },
    B: { en: "各カラムの先頭 10 行を目視で確認する", ko: "각 열의 처음 10행을 육안으로 확인한다" },
    C: { en: "IAM でテーブル全体へのアクセスを制限し、内容の確認は行わない", ko: "IAM으로 테이블 전체에 대한 접근을 제한하고, 내용 확인은 하지 않는다" },
    D: { en: "Sensitive Data Protection の検査でデータを走査し、機密情報の種類と所在を特定する", ko: "Sensitive Data Protection 검사로 데이터를 스캔해, 기밀 정보의 종류와 소재를 특정한다" }
  },
  explanation: {
    A: { en: "カラム名からは判断がつかないという前提に反し、命名規則に依存するため見落としが避けられません。", ko: "열 이름으로는 판단이 되지 않는다는 전제에 반하며, 명명 규칙에 의존하므로 누락을 피할 수 없습니다." },
    B: { en: "現実的でないと明示されているうえ、サンプル数が少なく網羅性もありません。", ko: "현실적이지 않다고 명시되어 있는 데다, 샘플 수가 적어 망라성도 없습니다." },
    C: { en: "アクセス制御は必要ですが、どこに機密情報があるかを把握するという目的を果たしません。", ko: "접근 제어는 필요하지만, 어디에 기밀 정보가 있는지 파악한다는 목적을 달성하지 못합니다." },
    D: { en: "正解です。定義済みの検出器で値の内容を走査し、どのカラムにどの種類の機密情報が含まれるかを自動的に特定できます。", ko: "정답입니다. 정의된 검출기로 값의 내용을 스캔해, 어느 열에 어떤 종류의 기밀 정보가 포함되어 있는지 자동으로 특정할 수 있습니다." }
  },
  explanationAll: {
    en: "どこに機密情報が存在するか分からない状態では、値の内容を走査して機密情報の種類を検出するアプローチが有効です。Sensitive Data Protection は氏名、メールアドレス、クレジット カード番号などの検出器を備え、対象を走査して検出結果とその所在を報告します。この結果をもとに、秘匿化やアクセス制御の対象を決められます。",
    ko: "어디에 기밀 정보가 존재하는지 모르는 상태에서는 값의 내용을 스캔해 기밀 정보의 종류를 검출하는 접근이 효과적입니다. Sensitive Data Protection은 성명, 이메일 주소, 신용카드 번호 등의 검출기를 갖추고 있어, 대상을 스캔해 검출 결과와 그 소재를 보고합니다. 이 결과를 바탕으로 비식별화나 접근 제어의 대상을 정할 수 있습니다."
  },
  refs: [],
  keywords: [
    ["どのカラムに個人を特定できる情報", "PII의 위치(어느 열)를 찾는 발견 단계", "C(제한만, 위치는 모름)"],
    ["カラム名からは判断がつかず", "이름이 아니라 값으로 판단해야 함", "A(열 이름 정규식)"],
    ["値を目視で確認するのは現実的ではない", "자동 스캔 필요", "B(10행 육안)"],
    ["Sensitive Data Protection の検査 / 検出器", "infoType 검출기로 값을 스캔해 종류·위치 보고", "D 정답"]
  ],
  keywordNote: "PII 문제는 단계가 둘입니다: ① 어디에 있는지 찾기(검사·프로파일링) ② 찾은 것을 처리(비식별화·접근 제어). 이번은 ①입니다.",
  whyWrong: "",
  whyRight: "<p>Cloud DLP → <mark>Sensitive Data Protection</mark>은 이름·이메일·전화번호·신용카드 번호 같은 <b>infoType 검출기</b>를 150개 이상 갖추고, 열 이름이 아니라 <b>값의 내용</b>(패턴·체크섬·문맥)을 스캔해 어떤 종류의 기밀 정보가 어디에 몇 건 있는지 보고합니다.</p><pre><code>방식                     설명\n검사 작업(inspection job)  특정 테이블·버킷을 스캔(샘플링 가능), 결과를 BigQuery 등에 저장\n검색(discovery)·데이터 프로파일 조직·프로젝트 전체 BigQuery 테이블을 자동·정기적으로 열 단위 프로파일링\n\n다음 단계: 찾은 열 → 비식별화(마스킹·토큰화, 1세트 Q10) / 정책 태그로 열 접근 제어</code></pre><p>순서가 핵심입니다: <b>찾기(검사) → 처리(비식별화·접근 제어)</b>. 위치를 모르면 무엇을 숨기고 누구를 막을지 정할 수 없습니다.</p>",
  others: {
    A: "열 이름 정규식은 “열 이름으로 판단 불가”라는 전제에 정면으로 반하고, 이름 규칙을 안 지킨 열(예: col_17에 이메일)을 놓칩니다.",
    B: "육안은 비현실적이라고 문제에 명시돼 있고, 처음 10행만으로는 드물게 섞인 PII를 놓칩니다.",
    C: "접근 제한은 필요한 조치지만 “어느 열에 PII가 있는지 파악”이라는 목적을 달성하지 못하고, 테이블 전체를 막으면 ML 작업도 막힙니다."
  },
  rules: [
    ["어느 열·파일에 PII가 있는지 모름(대량)", "Sensitive Data Protection 검사·데이터 프로파일(값 스캔)"],
    ["찾은 PII를 숨기되 결합은 유지", "결정적 토큰화(1세트 Q10)"],
    ["찾은 PII 열을 특정 사람만 보게", "정책 태그(열 수준 접근 제어)"],
    ["열 이름 정규식·육안 샘플·전체 접근 제한만", "누락·비현실적·목적 미달(오답)"]
  ],
  oneLine: "어느 열에 PII가 있는지 모르면 Sensitive Data Protection 검사로 값의 내용을 스캔해 종류와 위치를 특정하고, 그 결과로 비식별화·접근 제어 대상을 정한다.",
  tip: "PII 문제는 “찾기 → 처리” 순서로 봅니다. 찾기 = 검사(inspection)·검색(discovery), 처리 = 비식별화(de-identification)·정책 태그. 일본어: 検査 = 검사, 検出器 = 검출기(infoType), 走査 = 스캔, 所在 = 소재, 秘匿化 = 비식별화(문제집 표기)."
},
{
  id: 313,
  title: "만든 특징량을 의미·계산 원천·갱신 빈도와 함께 다른 팀과 공유 → Feature Store 특징 레지스트리에 등록(정의·메타데이터, 검색 가능)",
  added: "2026-12-08",
  tags: ["Feature Store", "특징 레지스트리", "특징 그룹", "메타데이터", "특징 재사용"],
  mine: "B",
  correct: "B",
  section: "2.1",
  freq: "high",
  freqNote: "시험 가이드 2.1 “Feature Store での特徴量の作成と統合”에 해당하고 CLAUDE.md 기준 high(Feature Store)입니다. <b>팀 간 특징 공유·재사용 + 메타데이터 → Feature Store 특징 레지스트리</b>, Wiki·CSV·노트북 배포는 신선도·일관성 없음을 가져가면 됩니다.",
  question: {
    en: "特徴量エンジニアリングの担当チームが、作成した特徴量を他のチームにも使ってもらいたいと考えています。特徴量の意味、計算元、更新頻度といった情報を含めて共有する必要があります。最も適した方法はどれですか。",
    ko: "특징량 엔지니어링 담당 팀이 만든 특징량을 다른 팀에서도 사용하게 하고 싶어 합니다. 특징량의 의미, 계산 원천, 갱신 빈도 같은 정보를 포함해 공유해야 합니다. 가장 적합한 방법은 무엇입니까?"
  },
  options: {
    A: { en: "特徴量を計算する SQL を社内 Wiki に貼り付けて共有する", ko: "특징량을 계산하는 SQL을 사내 Wiki에 붙여 넣어 공유한다" },
    B: { en: "特徴量レジストリに登録し、定義とメタデータを付与して検索可能にする", ko: "특징량 레지스트리에 등록하고, 정의와 메타데이터를 부여해 검색 가능하게 한다" },
    C: { en: "特徴量を CSV としてエクスポートし、共有ドライブに置く", ko: "특징량을 CSV로 내보내, 공유 드라이브에 둔다" },
    D: { en: "特徴量を計算するノートブックを各チームに配布する", ko: "특징량을 계산하는 노트북을 각 팀에 배포한다" }
  },
  explanation: {
    A: { en: "更新の追随や実際に使われている定義との一致が保証されず、値そのものの提供にもなりません。", ko: "갱신 추종이나 실제로 사용되고 있는 정의와의 일치가 보장되지 않고, 값 자체의 제공도 되지 않습니다." },
    B: { en: "正解です。特徴量を定義とメタデータとともに登録すれば、他のチームが意味を理解したうえで検索して再利用できます。", ko: "정답입니다. 특징량을 정의와 메타데이터와 함께 등록하면, 다른 팀이 의미를 이해한 다음 검색해 재사용할 수 있습니다." },
    C: { en: "静的なファイルは鮮度が保てず、オンライン推論での利用にも耐えません。", ko: "정적 파일은 신선도를 유지할 수 없고, 온라인 추론에서의 이용에도 견디지 못합니다." },
    D: { en: "各チームが個別に実行することになり、定義のずれと計算タイミングの不一致が生じます。", ko: "각 팀이 개별적으로 실행하게 되어, 정의의 어긋남과 계산 타이밍의 불일치가 생깁니다." }
  },
  explanationAll: {
    en: "特徴量の再利用を促すには、値だけでなく「その特徴量が何を表し、どのデータから、どの頻度で計算されるのか」というメタデータをあわせて管理し、検索できるようにする必要があります。Feature Store の特徴量レジストリは、BigQuery 上の特徴量データに対するメタデータの層として定義や説明、所属するグループを登録して検索可能にする仕組みで、トレーニング用の取得とオンライン サービングの双方の起点になります。ファイルや Wiki での共有は鮮度と一貫性を担保できません。",
    ko: "특징량의 재사용을 촉진하려면 값뿐 아니라 \"그 특징량이 무엇을 나타내고, 어느 데이터로부터, 어느 빈도로 계산되는가\"라는 메타데이터를 함께 관리해 검색할 수 있게 해야 합니다. Feature Store의 특징량 레지스트리는 BigQuery 상의 특징량 데이터에 대한 메타데이터 층으로서 정의나 설명, 소속 그룹을 등록해 검색 가능하게 하는 구조로, 학습용 조회와 온라인 서빙 양쪽의 기점이 됩니다. 파일이나 Wiki로의 공유는 신선도와 일관성을 담보할 수 없습니다."
  },
  refs: [],
  keywords: [
    ["他のチームにも使ってもらいたい", "팀 간 재사용 → 중앙 등록·검색", "D(팀별 실행은 정의 어긋남)"],
    ["意味、計算元、更新頻度", "값 + 메타데이터를 함께 관리", "C(값만)·A(정의만)"],
    ["(鮮度・一貫性)", "원천 데이터와 연결돼 계속 최신", "A·C(정적 사본)"],
    ["特徴量レジストリ", "BigQuery 특징 데이터 위의 메타데이터 층(특징 그룹·특징), 학습 조회·온라인 서빙의 기점", "B 정답"]
  ],
  keywordNote: "“공유 + 메타데이터 + 재사용”이면 레지스트리(Feature Store)입니다. Wiki·CSV·노트북 배포는 모두 사본이라 원본과 어긋납니다.",
  whyWrong: "",
  whyRight: "<p>새 구조의 Agent Platform Feature Store(옛 Vertex AI Feature Store)는 특징 데이터를 BigQuery에 그대로 두고, 그 위에 <mark>특징 레지스트리</mark>라는 메타데이터 층을 얹습니다.</p><pre><code>BigQuery 테이블·뷰(실제 특징 값, 오프라인 원천)\n   ↑ 참조\n특징 그룹(feature group) ─ 특징(feature): 이름·설명·라벨(계산 원천·갱신 빈도 등)  ← 레지스트리(검색 가능)\n   ↓\n학습: BigQuery에서 조회(포인트 인 타임, 2세트 Q8)\n온라인: 온라인 스토어 + 특징 뷰로 동기화 → 밀리초 서빙(1세트 Q9)</code></pre><p>다른 팀은 레지스트리에서 검색해 의미를 확인하고, <b>같은 정의</b>를 학습과 서빙에 그대로 씁니다. 원천이 BigQuery라 값도 항상 최신이고, 팀마다 다시 계산하지 않으니 학습-서빙 스큐도 줄어듭니다.</p>",
  others: {
    A: "Wiki의 SQL은 실제 쓰이는 정의와 어긋나도 알 수 없고, 값 자체를 제공하지도 않습니다.",
    C: "CSV 사본은 내보낸 순간부터 낡아 신선도가 없고, 온라인 추론에 쓸 수 없습니다.",
    D: "노트북을 나눠 주면 팀마다 따로 실행해 정의가 갈라지고 계산 시점도 달라집니다(학습-서빙 스큐 원인)."
  },
  rules: [
    ["특징을 의미·원천·갱신 빈도와 함께 팀 간 공유·재사용", "Feature Store 특징 레지스트리(특징 그룹·특징 + 메타데이터)"],
    ["같은 특징을 밀리초로 온라인 서빙", "온라인 스토어 + 특징 뷰(1세트 Q9)"],
    ["학습 데이터에 라벨 시점 특징 결합", "포인트 인 타임 조회(2세트 Q8)"],
    ["Wiki SQL·CSV 사본·노트북 배포", "신선도·일관성 없음(오답)"]
  ],
  oneLine: "특징을 의미·계산 원천·갱신 빈도와 함께 다른 팀이 검색·재사용하게 하려면 Feature Store 특징 레지스트리에 정의·메타데이터와 함께 등록한다.",
  tip: "Feature Store 문제 3종: 공유·재사용 → 레지스트리(이번), 저지연 서빙 → 온라인 스토어(1세트 Q9), 학습 데이터 누수 방지 → 포인트 인 타임 조회(2세트 Q8). 일본어: 特徴量レジストリ(문제집 표기), 計算元 = 계산 원천, 更新頻度 = 갱신 빈도, 再利用 = 재사용."
},
{
  id: 314,
  title: "노트북 코드를 팀에서 공유·리뷰, 변경 이력 + 여러 명의 변경 통합 → Git 리포지토리로 관리하고 풀 리퀘스트로 리뷰",
  added: "2026-12-08",
  tags: ["노트북", "Git", "풀 리퀘스트", "버전 관리", "Workbench", "협업"],
  mine: "C",
  correct: "C",
  section: "2.2",
  freq: "mid",
  freqNote: "시험 가이드 2.2 “ノートブック環境…コラボレーションとセキュリティのベスト プラクティス”에 해당합니다. 일반 개발 관행을 묻는 기초 문제라 mid로 봤습니다. <b>이력 + 리뷰 + 통합 → Git + 풀 리퀘스트, 노트북은 출력 제거·모듈 분리</b>를 가져가면 됩니다.",
  question: {
    en: "データ サイエンティストがノートブックで試行錯誤したコードを、チームで共有してレビューできるようにしたいと考えています。変更履歴を残し、複数人の変更を統合できる必要があります。最も適した運用はどれですか。",
    ko: "데이터 사이언티스트가 노트북에서 시행착오를 거친 코드를 팀에서 공유하고 리뷰할 수 있도록 하고 싶어 합니다. 변경 이력을 남기고, 여러 명의 변경을 통합할 수 있어야 합니다. 가장 적합한 운용은 무엇입니까?"
  },
  options: {
    A: { en: "ノートブックのコピーを日付付きのファイル名で Cloud Storage に保存する", ko: "노트북의 복사본을 날짜가 붙은 파일 이름으로 Cloud Storage에 저장한다" },
    B: { en: "ノートブックを共有ドライブに置き、全員が同じファイルを直接編集する", ko: "노트북을 공유 드라이브에 두고, 전원이 같은 파일을 직접 편집한다" },
    C: { en: "ノートブックを Git リポジトリで管理し、変更はプル リクエストでレビューする", ko: "노트북을 Git 리포지토리로 관리하고, 변경은 풀 리퀘스트로 리뷰한다" },
    D: { en: "完成したノートブックの内容をチャットに貼り付けて共有する", ko: "완성된 노트북의 내용을 채팅에 붙여 넣어 공유한다" }
  },
  explanation: {
    A: { en: "履歴の保存にはなりますが、差分の確認やレビュー、複数人の変更の統合ができません。", ko: "이력 저장은 되지만, 차이 확인이나 리뷰, 여러 명의 변경 통합을 할 수 없습니다." },
    B: { en: "変更が上書きされる危険があり、誰が何を変えたかの追跡もレビューもできません。", ko: "변경이 덮어써질 위험이 있고, 누가 무엇을 바꿨는지 추적도 리뷰도 할 수 없습니다." },
    C: { en: "正解です。バージョン管理システムで履歴を残し、レビューを経て統合する運用が、共同開発の標準的な進め方です。", ko: "정답입니다. 버전 관리 시스템으로 이력을 남기고, 리뷰를 거쳐 통합하는 운용이 공동 개발의 표준적인 진행 방식입니다." },
    D: { en: "履歴管理にも統合にもならず、コードの再利用や実行もできません。", ko: "이력 관리도 통합도 되지 않고, 코드의 재사용이나 실행도 할 수 없습니다." }
  },
  explanationAll: {
    en: "ノートブックであっても、共同開発とレビューを行うならバージョン管理システムでの管理が基本です。Git リポジトリに置くことで変更履歴が残り、差分の確認とプル リクエストによるレビュー、複数人の変更の統合が可能になります。ノートブック形式は差分が読みにくいという課題があるため、出力を除去してからコミットする、あるいはロジックを Python モジュールへ切り出すといった工夫も併用されます。",
    ko: "노트북이라도 공동 개발과 리뷰를 한다면 버전 관리 시스템으로 관리하는 것이 기본입니다. Git 리포지토리에 두면 변경 이력이 남고, 차이 확인과 풀 리퀘스트에 의한 리뷰, 여러 명의 변경 통합이 가능해집니다. 노트북 형식은 차이가 읽기 어렵다는 과제가 있으므로, 출력을 제거한 뒤 커밋하거나 로직을 Python 모듈로 잘라 내는 등의 궁리도 함께 사용됩니다."
  },
  refs: [],
  keywords: [
    ["変更履歴を残し", "버전 관리 필요", "B(덮어쓰기)·D(채팅)"],
    ["レビュー", "차이(diff)를 보고 승인하는 절차", "A(날짜별 사본은 diff·리뷰 불가)"],
    ["複数人の変更を統合", "브랜치·병합(merge)", "A·B·D"],
    ["Git リポジトリ + プル リクエスト", "이력·리뷰·통합 세 가지를 모두 충족", "C 정답"]
  ],
  keywordNote: "요건 세 개(이력·리뷰·통합)를 모두 만족하는 보기는 Git + 풀 리퀘스트뿐입니다. A는 이력만, B·D는 아무것도 충족하지 못합니다.",
  whyWrong: "",
  whyRight: "<p>노트북도 결국 코드라서 협업은 일반 소프트웨어와 같이 <mark>Git(버전 관리) + 풀 리퀘스트(리뷰 후 병합)</mark>로 합니다. Agent Platform Workbench(JupyterLab)에는 Git 확장이 들어 있어 노트북 화면에서 바로 clone·commit·push할 수 있습니다.</p><pre><code>요건           날짜별 사본(A)  공유 드라이브(B)  채팅(D)  Git + PR(C)\n변경 이력        △(파일 수만)    ✕(덮어쓰기)       ✕        ○ 커밋 이력\n리뷰(차이 확인)   ✕              ✕                ✕        ○ PR diff·코멘트\n여러 명 통합      ✕              ✕(충돌)          ✕        ○ 브랜치·병합</code></pre><p>노트북(.ipynb)은 JSON이라 실행 결과·그래프가 섞여 diff가 읽기 어렵습니다. 그래서 <b>출력을 지우고 커밋</b>(nbstripout 등)하거나, 재사용 로직은 <b>Python 모듈로 분리</b>해 노트북은 얇게 유지합니다. 모듈로 분리해 두면 나중에 파이프라인 컴포넌트로 옮기기도 쉽습니다.</p>",
  others: {
    A: "날짜별 사본은 이력처럼 보이지만 무엇이 바뀌었는지 비교·리뷰할 수 없고, 두 사람이 고친 것을 합칠 방법도 없습니다.",
    B: "같은 파일을 동시에 고치면 덮어쓰기가 일어나고, 누가 무엇을 바꿨는지 추적·리뷰할 수 없습니다.",
    D: "채팅 붙여 넣기는 이력도 통합도 안 되고, 코드를 다시 실행·재사용하기도 어렵습니다."
  },
  rules: [
    ["노트북 코드 공유 + 이력 + 리뷰 + 여러 명 통합", "Git 리포지토리 + 풀 리퀘스트"],
    ["노트북 diff가 읽기 어려움", "출력 제거 후 커밋·로직을 Python 모듈로 분리"],
    ["노트북 환경 자체를 조직 표준으로", "Colab Enterprise 런타임 템플릿(1세트 Q15)"],
    ["날짜별 사본·공유 드라이브 직접 편집·채팅", "리뷰·통합 불가(오답)"]
  ],
  oneLine: "노트북 코드를 팀에서 이력을 남기며 리뷰·통합하려면 Git 리포지토리로 관리하고 풀 리퀘스트로 리뷰하며, 출력 제거·모듈 분리로 diff를 읽기 쉽게 한다.",
  tip: "요건이 여러 개 나열되면 표처럼 보기마다 ○✕를 매겨 전부 ○인 것을 고릅니다. 일본어: プル リクエスト = 풀 리퀘스트, 差分 = 차이(diff), 統合 = 통합(병합), 上書き = 덮어쓰기, 試行錯誤 = 시행착오, 切り出す = 잘라 내다."
},
{
  id: 315,
  title: "BigQuery 학습 테이블에 같은 거래가 여러 번 기록(중복 행), 그대로 커스텀 트레이닝에 쓰면 → 중복 행이 학습·평가 양쪽에 들어가 평가 지표가 실력보다 좋게 보임(분할 전에 중복 제거)",
  added: "2026-12-08",
  guess: true,
  tags: ["중복 행", "데이터 누수", "데이터 검증", "평가 과대", "커스텀 트레이닝"],
  mine: "D",
  correct: "D",
  section: "2.1",
  freq: "mid",
  freqNote: "시험 가이드 2.1 “ML 用データの探索と前処理”의 데이터 품질 개념 문제라 mid로 봤습니다. <b>중복 행 + 무작위 분할 → 학습·평가 양쪽에 같은 행 → 평가 과대, 분할 전에 중복 제거</b>를 가져가면 됩니다.",
  question: {
    en: "ML チームが受け取った BigQuery のトレーニング用テーブルに、同一の取引が複数回記録されている行が含まれていることが判明しました。このテーブルをそのまま Agent Platform のカスタム トレーニングの入力に使って学習を進めた場合に生じる問題として最も適切なものはどれですか。",
    ko: "ML 팀이 받은 BigQuery 학습용 테이블에, 동일한 거래가 여러 번 기록된 행이 포함되어 있다는 것이 판명되었습니다. 이 테이블을 그대로 Agent Platform 커스텀 트레이닝의 입력으로 사용해 학습을 진행했을 경우에 생기는 문제로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "重複があると前処理の段階でスキーマ検証に失敗し、モデルのトレーニングがエラーで停止する", ko: "중복이 있으면 전처리 단계에서 스키마 검증에 실패해, 모델 학습이 오류로 정지한다" },
    B: { en: "重複は自動的に除去されるため、特に問題は生じない", ko: "중복은 자동으로 제거되므로, 특별히 문제는 생기지 않는다" },
    C: { en: "重複があると推論のレイテンシが悪化する", ko: "중복이 있으면 추론 지연 시간이 악화된다" },
    D: { en: "重複した行がトレーニングと評価の両方に入り、評価指標が実力より良く見える恐れがある", ko: "중복된 행이 학습과 평가 양쪽에 들어가, 평가 지표가 실력보다 좋게 보일 우려가 있다" }
  },
  explanation: {
    A: { en: "重複行があってもトレーニング自体は実行されます。問題は結果の妥当性にあります。", ko: "중복 행이 있어도 학습 자체는 실행됩니다. 문제는 결과의 타당성에 있습니다." },
    B: { en: "重複の除去が自動で行われる保証はなく、前処理で明示的に対処する必要があります。", ko: "중복 제거가 자동으로 이루어진다는 보장은 없으며, 전처리에서 명시적으로 대처해야 합니다." },
    C: { en: "トレーニング データの重複は推論時の処理時間に影響しません。", ko: "학습 데이터의 중복은 추론 시의 처리 시간에 영향을 주지 않습니다." },
    D: { en: "正解です。同一のレコードが学習側と評価側に分かれて入ると、実質的に学習済みのデータで評価することになり、汎化性能を過大評価します。", ko: "정답입니다. 동일한 레코드가 학습 쪽과 평가 쪽에 나뉘어 들어가면, 실질적으로 이미 학습한 데이터로 평가하게 되어 일반화 성능을 과대평가합니다." }
  },
  explanationAll: {
    en: "重複したレコードが存在すると、ランダムにデータを分割した際に同じ内容の行がトレーニング側と評価側の双方に入る可能性があります。その結果、実質的に学習済みのデータで評価することになり、評価指標が実力より良く見えます。加えて、重複の多いパターンに学習が偏るという問題も生じます。データ検証の段階で重複を検出し、分割の前に除去するのが適切な対処です。",
    ko: "중복된 레코드가 존재하면, 무작위로 데이터를 분할했을 때 같은 내용의 행이 학습 쪽과 평가 쪽 양쪽에 들어갈 가능성이 있습니다. 그 결과 실질적으로 이미 학습한 데이터로 평가하게 되어, 평가 지표가 실력보다 좋게 보입니다. 더해서 중복이 많은 패턴으로 학습이 치우친다는 문제도 생깁니다. 데이터 검증 단계에서 중복을 검출하고, 분할 전에 제거하는 것이 적절한 대처입니다."
  },
  refs: [],
  keywords: [
    ["同一の取引が複数回記録", "중복 행", "A(오류로 멈추지 않음)·B(자동 제거 안 됨)"],
    ["そのままトレーニングの入力に", "무작위 분할 시 같은 행이 학습·평가 양쪽으로", "C(추론 지연과 무관)"],
    ["評価指標が実力より良く見える", "이미 본 데이터로 평가 = 누수의 일종 → 일반화 성능 과대평가", "D 정답"],
    ["分割の前に除去", "데이터 검증 단계에서 중복 검출 → 분할 전 제거", ""]
  ],
  keywordNote: "중복 행은 “에러”가 아니라 “조용히 평가를 부풀리는” 문제입니다. 1세트·2세트의 누수 문제와 같은 결론(평가 과대)으로 이어집니다.",
  whyWrong: "",
  whyRight: "<p>무작위로 학습·평가를 나누면 같은 거래의 복사본이 <b>학습 쪽에도, 평가 쪽에도</b> 들어갈 수 있습니다. 모델은 평가 문제의 “답”을 이미 외운 셈이라 평가 지표가 실력보다 좋게 나옵니다(<mark>일반화 성능 과대평가</mark>). 누수의 한 형태로, 그룹 분할(같은 사용자를 한쪽에만)과 같은 원리입니다.</p><pre><code>원본: 거래 T1, T1(중복), T1(중복), T2, T3 ...\n무작위 분할 → 학습: T1, T2 ...   평가: T1(중복), T3 ...\n                         ↑ 학습에서 본 행 → 맞히기 쉬움 → 지표 부풀림\n추가 문제: 중복이 많은 패턴에 학습이 치우침(가중치를 준 것과 같은 효과)\n\n대처: 데이터 검증에서 중복 검출 → <b>분할 전에</b> 제거\n  SELECT * EXCEPT(rn) FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY transaction_id ORDER BY ingested_at DESC) rn FROM t) WHERE rn = 1</code></pre><p>순서가 중요합니다. 분할한 <b>뒤에</b> 각각 중복을 지워도 학습·평가 사이에 걸친 복사본은 남습니다.</p>",
  others: {
    A: "중복 행은 스키마(열 이름·타입) 문제가 아니라서 학습은 오류 없이 그대로 돌아갑니다. 그래서 더 위험합니다(조용히 결과가 틀림).",
    B: "커스텀 트레이닝은 넘겨준 데이터를 그대로 씁니다. 중복 제거는 자동으로 되지 않으니 전처리에서 명시적으로 해야 합니다.",
    C: "학습 데이터의 중복은 학습 결과(모델 가중치)에만 영향을 주고, 추론 시 처리 시간과는 관계없습니다."
  },
  rules: [
    ["학습 데이터에 중복 행 + 무작위 분할", "같은 행이 학습·평가 양쪽 → 평가 과대(분할 전에 중복 제거)"],
    ["같은 사용자·환자 데이터가 여러 행", "그룹 분할(한쪽에만)"],
    ["시간 순서 데이터", "시계열 분할(2세트 Q6)"],
    ["중복 → 학습 오류·자동 제거·추론 지연", "일어나지 않음(오답)"]
  ],
  oneLine: "학습 테이블에 중복 행이 있으면 무작위 분할 때 같은 행이 학습·평가 양쪽에 들어가 평가 지표가 부풀려지므로, 데이터 검증 단계에서 찾아 분할 전에 제거한다.",
  tip: "“평가가 실력보다 좋게 보인다” 계열은 모두 누수입니다: 결과 후 확정 열(3세트 Q5), 무작위 분할(2세트 Q6), 최신값 결합(2세트 Q8), 중복 행(이번). 일본어: 重複 = 중복, 汎化性能 = 일반화 성능, 過大評価 = 과대평가, 妥当性 = 타당성, 偏る = 치우치다."
},
{
  id: 316,
  title: "수천 개 특징의 표 데이터, 학습 시간 길고 과적합 경향 → 해석 가능성을 유지하며 특징 수 줄이기 = 중요도·통계 지표 기반 특징 선택(PCA는 해석 불가)",
  added: "2026-12-08",
  tags: ["특징 선택", "차원 축소", "주성분 분석", "해석 가능성", "과적합", "L1 정규화"],
  mine: "C",
  correct: "C",
  section: "3.1",
  freq: "mid",
  freqNote: "시험 가이드 3.1 “解釈可能性要件のあるモデル手法”과 ML 기초(특징 선택) 개념 문제라 mid로 봤습니다. <b>해석 가능성 유지 → 특징 선택(원래 열 유지), PCA 등 차원 축소는 합성 변수라 해석 어려움</b>을 가져가면 됩니다.",
  question: {
    en: "ML エンジニアが、数千の特徴量を持つ表形式データでモデルを構築しています。学習時間が長く、過学習の傾向も見られます。特徴量の数を減らす手立てとして、モデルの解釈可能性を保ちながら実施できるものはどれですか。",
    ko: "ML 엔지니어가 수천 개의 특징량을 가진 표 형식 데이터로 모델을 구축하고 있습니다. 학습 시간이 길고, 과적합 경향도 보입니다. 특징량 수를 줄이는 수단으로서, 모델의 해석 가능성을 유지하면서 실시할 수 있는 것은 무엇입니까?"
  },
  options: {
    A: { en: "主成分分析で特徴量を少数の合成変数に圧縮し、累積寄与率の高い成分だけを残す", ko: "주성분 분석으로 특징량을 소수의 합성 변수로 압축하고, 누적 기여율이 높은 성분만 남긴다" },
    B: { en: "特徴量を無作為に半分だけ選んで使う", ko: "특징량을 무작위로 절반만 골라 사용한다" },
    C: { en: "重要度や統計的な指標に基づいて特徴量を選択し、寄与の小さい列を除外する", ko: "중요도나 통계적인 지표에 근거해 특징량을 선택하고, 기여가 작은 열을 제외한다" },
    D: { en: "すべての特徴量を残したままモデルの層を増やす", ko: "모든 특징량을 남긴 채 모델의 층을 늘린다" }
  },
  explanation: {
    A: { en: "次元は減らせますが、合成された成分は元の特徴量の線形結合であり、個々の意味が失われて解釈が難しくなります。", ko: "차원은 줄일 수 있지만, 합성된 성분은 원래 특징량의 선형 결합이라 개별 의미가 사라져 해석이 어려워집니다." },
    B: { en: "重要な特徴量を落とす可能性が高く、性能の劣化を招きます。", ko: "중요한 특징량을 떨어뜨릴 가능성이 높아, 성능 저하를 초래합니다." },
    C: { en: "正解です。元の列をそのまま残したまま数を減らすため、どの特徴量が使われているかが明確で解釈可能性が保たれます。", ko: "정답입니다. 원래 열을 그대로 남긴 채 수를 줄이므로, 어느 특징량이 사용되고 있는지가 명확해 해석 가능성이 유지됩니다." },
    D: { en: "特徴量の数を減らすという目的に反し、過学習と学習時間の両方をさらに悪化させます。", ko: "특징량 수를 줄인다는 목적에 반하며, 과적합과 학습 시간 양쪽을 더 악화시킵니다." }
  },
  explanationAll: {
    en: "特徴量の数を減らす方法には、元の列から有用なものを選ぶ特徴量選択と、新しい合成変数へ圧縮する次元削減があります。解釈可能性を保ちたい場合は前者が適し、重要度や目的変数との相関、正則化による係数の縮小といった基準で不要な列を除外します。主成分分析は次元削減として有効ですが、合成された成分の意味を説明しにくくなります。",
    ko: "특징량 수를 줄이는 방법에는 원래 열에서 유용한 것을 고르는 특징량 선택과, 새로운 합성 변수로 압축하는 차원 축소가 있습니다. 해석 가능성을 유지하고 싶은 경우에는 전자가 적합하며, 중요도나 목적 변수와의 상관, 정규화에 의한 계수 축소 같은 기준으로 불필요한 열을 제외합니다. 주성분 분석은 차원 축소로서 유효하지만, 합성된 성분의 의미를 설명하기 어려워집니다."
  },
  refs: [],
  keywords: [
    ["数千の特徴量 / 学習時間が長く / 過学習", "특징 수를 줄이면 시간·과적합 모두 개선", "D(층 추가는 악화)"],
    ["解釈可能性を保ちながら", "원래 열 이름이 남아야 함", "A(PCA 합성 변수)"],
    ["重要度や統計的な指標に基づいて", "근거 있는 선택", "B(무작위)"],
    ["特徴量選択 vs 次元削減", "고르기(원래 열) vs 압축(새 변수)", "C 정답"]
  ],
  keywordNote: "“특징 수 줄이기” 자체는 둘 다 되지만, “해석 가능성 유지”라는 두 번째 조건이 특징 선택과 차원 축소를 가릅니다.",
  whyWrong: "",
  whyRight: "<p>특징 수를 줄이는 방법은 두 갈래입니다.</p><pre><code>방법             하는 일                         결과 열         해석\n특징 선택(C)      원래 열 중 쓸모 있는 것만 고름        age, income…    ○ 그대로 설명 가능\n차원 축소(A, PCA)  열 전체를 섞어 새 축으로 압축          PC1, PC2…       ✕ “PC1 = 0.3×age + 0.2×income − …”</code></pre><p>특징 선택 기준: <b>특징 중요도</b>(트리 모델·Explainable AI 기여도), 목적 변수와의 <b>상관·상호 정보량</b>, <mark>L1 정규화</mark>(불필요한 계수를 0으로 → 자동 선택). 줄이면 학습 시간이 짧아지고 노이즈 특징이 빠져 과적합도 줄어듭니다. 선택 기준은 <b>학습 데이터로만</b> 계산해야 평가에 누수가 생기지 않습니다.</p>",
  others: {
    A: "주성분 분석(PCA)은 차원은 줄이지만 성분이 원래 특징의 선형 결합이라 “이 성분이 무엇을 뜻하나”를 설명하기 어렵습니다. 해석 가능성 요건에 맞지 않습니다.",
    B: "무작위로 절반을 버리면 중요한 특징이 빠져 성능이 떨어집니다. 근거 없는 선택입니다.",
    D: "층을 늘리면 특징 수는 그대로이고 파라미터만 늘어 과적합과 학습 시간이 모두 나빠집니다."
  },
  rules: [
    ["특징 수 줄이기 + 해석 가능성 유지", "특징 선택(중요도·상관·L1 정규화)"],
    ["특징 수 줄이기, 해석 불필요(압축·시각화)", "차원 축소(PCA)·임베딩"],
    ["표 데이터 + 개별 예측 설명 필수", "트리 계열 + 특징 기여도(1세트 Q16)"],
    ["무작위 선택·층 추가", "성능 저하·과적합 악화(오답)"]
  ],
  oneLine: "해석 가능성을 유지하며 특징 수를 줄이려면 원래 열을 남기는 특징 선택(중요도·통계 지표·L1)을 쓰고, 합성 변수를 만드는 PCA는 피한다.",
  tip: "“解釈可能性”이 붙으면 원래 열이 남는 쪽(특징 선택)을, 안 붙으면 PCA·임베딩도 후보입니다. 일본어: 特徴量選択 = 특징 선택, 次元削減 = 차원 축소, 主成分分析 = 주성분 분석(PCA), 合成変数 = 합성 변수, 累積寄与率 = 누적 기여율, 線形結合 = 선형 결합."
},
{
  id: 317,
  title: "딥러닝 학습 초기에 손실 발산, 최종적으로는 낮은 학습률로 안정 + 수렴은 빠르게 → 학습률 워밍업 + 감쇠 스케줄",
  added: "2026-12-08",
  guess: true,
  tags: ["학습률", "워밍업", "학습률 감쇠", "학습률 스케줄", "손실 발산", "학습 문제 해결"],
  mine: "B",
  correct: "B",
  section: "3.2",
  freq: "mid",
  freqNote: "시험 가이드 3.2 “ML モデルのトレーニング失敗のトラブルシューティング”에 해당합니다. 프레임워크 세부보다는 학습 원리 문제라 mid로 봤습니다. <b>초기 발산 → 워밍업(작게 시작해 올림), 후반 안정 → 감쇠(점점 낮춤)</b>를 가져가면 됩니다.",
  question: {
    en: "深層学習モデルのトレーニングで、学習の初期に損失が発散してしまう現象が起きています。最終的には低い学習率で安定させたいものの、収束は速くしたいです。有効な手立てはどれですか。",
    ko: "딥러닝 모델 학습에서, 학습 초기에 손실이 발산해 버리는 현상이 일어나고 있습니다. 최종적으로는 낮은 학습률로 안정시키고 싶지만, 수렴은 빠르게 하고 싶습니다. 유효한 수단은 무엇입니까?"
  },
  options: {
    A: { en: "学習率を最初から最大値に固定して学習を進める", ko: "학습률을 처음부터 최대값으로 고정해 학습을 진행한다" },
    B: { en: "学習率のウォームアップと減衰を組み合わせたスケジュールを設定する", ko: "학습률의 워밍업과 감쇠를 조합한 스케줄을 설정한다" },
    C: { en: "バッチ サイズを 1 に固定し、勾配の分散を大きくして局所解からの脱出を促す", ko: "배치 크기를 1로 고정하고, 기울기의 분산을 크게 해 국소해로부터의 탈출을 촉진한다" },
    D: { en: "エポック数を増やして学習を長く続ける", ko: "에포크 수를 늘려 학습을 오래 계속한다" }
  },
  explanation: {
    A: { en: "初期の不安定な段階で大きな更新が入り、発散という現在の問題を再現します。", ko: "초기의 불안정한 단계에서 큰 갱신이 들어가, 발산이라는 현재의 문제를 재현합니다." },
    B: { en: "正解です。学習の初期は小さな学習率から徐々に上げて安定させ、その後は段階的に下げることで、安定性と収束速度を両立できます。", ko: "정답입니다. 학습 초기에는 작은 학습률에서 서서히 올려 안정시키고, 그 후에는 단계적으로 낮춤으로써 안정성과 수렴 속도를 양립할 수 있습니다." },
    C: { en: "勾配のばらつきが増えて学習はより不安定になり、スループットも大きく落ちます。", ko: "기울기의 편차가 늘어 학습은 더 불안정해지고, 처리량도 크게 떨어집니다." },
    D: { en: "初期に発散してしまうため、長く回しても収束しません。", ko: "초기에 발산해 버리므로, 오래 돌려도 수렴하지 않습니다." }
  },
  explanationAll: {
    en: "学習率のスケジューリングは、学習の進行に応じて学習率を変化させる手法です。ウォームアップでは初期の数ステップを小さな学習率から始めて徐々に上げ、パラメータが不安定な段階での大きな更新による発散を防ぎます。その後は減衰させることで、細かい調整に移行して安定した収束を得られます。学習率を固定したりバッチを極端に小さくしたりする対処は、いずれも不安定さを悪化させます。",
    ko: "학습률 스케줄링은 학습의 진행에 따라 학습률을 변화시키는 기법입니다. 워밍업에서는 초기 몇 스텝을 작은 학습률에서 시작해 서서히 올려, 파라미터가 불안정한 단계에서의 큰 갱신에 의한 발산을 막습니다. 그 후에는 감쇠시킴으로써 세밀한 조정으로 이행해 안정된 수렴을 얻을 수 있습니다. 학습률을 고정하거나 배치를 극단적으로 작게 하는 대처는 모두 불안정함을 악화시킵니다."
  },
  refs: [],
  keywords: [
    ["学習の初期に損失が発散", "초기 큰 갱신이 원인 → 초기 학습률을 작게", "A(처음부터 최대)·D(오래 돌려도 발산)"],
    ["最終的には低い学習率で安定", "후반에 학습률을 낮춤 = 감쇠", ""],
    ["収束は速く", "중간에는 큰 학습률 → 고정 소(小) 학습률은 느림", ""],
    ["ウォームアップと減衰のスケジュール", "작게 → 올림 → 점점 낮춤", "B 정답"],
    ["バッチ サイズを 1", "기울기 노이즈↑ = 더 불안정, 처리량↓", "C"]
  ],
  keywordNote: "요구가 시점별로 다릅니다(초기 = 안정, 중간 = 빠르게, 후반 = 안정). 하나의 고정값으로는 못 맞추니 “시간에 따라 바꾸는” 스케줄이 답입니다.",
  whyWrong: "",
  whyRight: "<p><mark>학습률 스케줄</mark>은 학습 진행에 따라 학습률을 바꾸는 방법입니다. 이 문제의 요구 세 가지를 시점별로 나눠 맞춥니다.</p><pre><code>학습률\n  ▲        ┌──╮\n  │       ╱     ╲___          ← 감쇠(코사인·단계): 후반 미세 조정, 안정 수렴\n  │      ╱          ╲___\n  │ ____╱               ╲___\n  └─────────────────────────▶ 스텝\n   워밍업: 처음 몇백~몇천 스텝, 0 근처에서 서서히 올림 → 초기 발산 방지\n   정점: 큰 학습률로 빠르게 진행 → 수렴 속도</code></pre><p>왜 초기에 발산하나: 가중치가 무작위인 초기에는 기울기가 크고 방향이 들쭉날쭉해서, 큰 학습률로 한 번에 크게 움직이면 손실이 튑니다(특히 큰 배치·Transformer·Adam). 워밍업으로 처음만 조심스럽게 움직이면 이후 큰 학습률을 써도 안정됩니다. Keras는 <code>LearningRateSchedule</code>, PyTorch는 <code>torch.optim.lr_scheduler</code>로 설정합니다.</p>",
  others: {
    A: "처음부터 최대 학습률이면 가중치가 불안정한 초기에 큰 갱신이 들어가 지금의 발산을 그대로 재현합니다.",
    C: "배치 1은 기울기 노이즈가 커져 더 불안정해지고, GPU를 거의 못 써서 처리량도 크게 떨어집니다(2세트 Q23에서도 배치 1은 오답).",
    D: "초기에 이미 발산하므로 에포크를 늘려도 수렴하지 않습니다. 원인(초기 큰 갱신)을 고치지 않는 보기입니다."
  },
  rules: [
    ["학습 초기 발산 + 후반 안정 + 빠른 수렴", "학습률 워밍업 + 감쇠 스케줄"],
    ["학습 내내 진동·NaN", "학습률 낮추기·기울기 클리핑·입력 표준화"],
    ["손실이 거의 안 줄어듦", "학습률 올리기·기울기 소실 대책"],
    ["학습률 최대 고정·배치 1·에포크 증가", "불안정 악화·원인 미해결(오답)"]
  ],
  oneLine: "학습 초기 발산을 막으면서 빠르게 수렴하고 마지막엔 안정시키려면, 작게 시작해 올리는 워밍업과 점점 낮추는 감쇠를 조합한 학습률 스케줄을 쓴다.",
  tip: "손실 증상 → 학습률 대응: 초기만 발산 → 워밍업, 내내 진동·NaN → 낮추기(+ 클리핑), 안 줄어듦 → 올리기, 후반 정체 → 감쇠. 일본어: ウォームアップ = 워밍업, 減衰 = 감쇠, 発散 = 발산, 収束 = 수렴, 局所解 = 국소해, 勾配の分散 = 기울기 분산."
},
{
  id: 318,
  title: "GPU 커스텀 트레이닝에서 GPU 메모리 부족으로 배치 크기가 작게 제한, 정확도 영향 최소 + 메모리 감소 + 처리량 개선 → 혼합 정밀도 학습(일부 계산을 16비트로)",
  added: "2026-12-08",
  tags: ["혼합 정밀도", "GPU 메모리", "bfloat16", "float16", "배치 크기", "커스텀 트레이닝"],
  mine: "C",
  correct: "A",
  section: "3.3",
  freq: "mid",
  freqNote: "시험 가이드 3.3(학습용 하드웨어 선택)과 3.2(학습 문제 해결)에 걸칩니다. 하드웨어 선택 세부(분산 학습 전략 세부와 같은 급)라 mid로 봤습니다. <b>GPU·TPU 메모리 부족 + 정확도 유지 + 속도 → 혼합 정밀도</b>를 가져가면 됩니다.",
  question: {
    en: "Agent Platform のカスタム トレーニングで、GPU を搭載したワーカー プールを使って大規模な深層学習モデルを学習させています。GPU のメモリが不足し、実行できるバッチ サイズが小さく制限されています。精度への影響を抑えつつメモリ使用量を減らし、スループットも改善したいです。有効な手法はどれですか。",
    ko: "Agent Platform 커스텀 트레이닝에서, GPU를 탑재한 워커 풀을 사용해 대규모 딥러닝 모델을 학습시키고 있습니다. GPU 메모리가 부족해, 실행할 수 있는 배치 크기가 작게 제한되어 있습니다. 정확도에 대한 영향을 억제하면서 메모리 사용량을 줄이고, 처리량도 개선하고 싶습니다. 유효한 기법은 무엇입니까?"
  },
  options: {
    A: { en: "混合精度トレーニングを導入し、一部の計算を低精度の浮動小数点で行う", ko: "혼합 정밀도 학습을 도입해, 일부 계산을 저정밀도 부동소수점으로 수행한다" },
    B: { en: "すべての計算を倍精度の浮動小数点で行うよう変更する", ko: "모든 계산을 배정밀도 부동소수점으로 수행하도록 변경한다" },
    C: { en: "モデルのレイヤー数を増やして表現力を高める", ko: "모델의 레이어 수를 늘려 표현력을 높인다" },
    D: { en: "データセットのサイズを増やして学習量を確保する", ko: "데이터셋 크기를 늘려 학습량을 확보한다" }
  },
  explanation: {
    A: { en: "正解です。重みや勾配の一部を低精度で保持することでメモリ使用量が減り、対応するハードウェアでは計算も高速化されます。", ko: "정답입니다. 가중치나 기울기의 일부를 저정밀도로 보유함으로써 메모리 사용량이 줄고, 대응하는 하드웨어에서는 계산도 고속화됩니다." },
    B: { en: "精度を上げる方向の変更で、メモリ使用量と計算時間はどちらも増加します。", ko: "정밀도를 올리는 방향의 변경으로, 메모리 사용량과 계산 시간이 모두 증가합니다." },
    C: { en: "パラメータが増えるためメモリ使用量はさらに増加し、問題が悪化します。", ko: "파라미터가 늘어나므로 메모리 사용량은 더 증가해, 문제가 악화됩니다." },
    D: { en: "データ量はステップあたりのメモリ使用量に直接は影響せず、メモリ不足の解決になりません。", ko: "데이터 양은 스텝당 메모리 사용량에 직접 영향을 주지 않아, 메모리 부족의 해결이 되지 않습니다." }
  },
  explanationAll: {
    en: "混合精度トレーニングは、計算の一部を 16 ビットの浮動小数点で行い、数値的に敏感な部分だけを 32 ビットで保持する手法です。活性化や勾配のメモリ使用量が減るためバッチ サイズを大きく取れるようになり、低精度演算に対応したアクセラレータでは計算そのものも高速化されます。倍精度への変更やモデルの拡大は、いずれもメモリと計算量を増やす方向です。",
    ko: "혼합 정밀도 학습은 계산의 일부를 16비트 부동소수점으로 수행하고, 수치적으로 민감한 부분만 32비트로 보유하는 기법입니다. 활성화나 기울기의 메모리 사용량이 줄어들므로 배치 크기를 크게 잡을 수 있게 되고, 저정밀도 연산에 대응한 가속기에서는 계산 자체도 고속화됩니다. 배정밀도로의 변경이나 모델 확대는 모두 메모리와 계산량을 늘리는 방향입니다."
  },
  refs: [],
  keywords: [
    ["GPU のメモリが不足 / バッチ サイズが小さく制限", "메모리를 줄이는 보기만 후보", "C(층 추가 = 메모리↑)·D(데이터 양은 무관)"],
    ["精度への影響を抑えつつ", "정확도 손실이 거의 없어야 함 → 민감한 부분은 32비트 유지", ""],
    ["メモリ使用量を減らし、スループットも改善", "16비트 = 절반 메모리 + Tensor Core 고속 연산", "B(배정밀도 = 메모리·시간↑)"],
    ["混合精度トレーニング", "16비트 계산 + 32비트 마스터 가중치", "A 정답"]
  ],
  keywordNote: "요구 세 가지(메모리↓·처리량↑·정확도 유지)를 모두 만족하는 것은 혼합 정밀도뿐입니다. 먼저 “메모리를 늘리는 보기(B·C)”와 “메모리와 무관한 보기(D)”를 지웁니다.",
  whyWrong: "<p>레이어를 늘리면 <b>파라미터·활성화가 모두 늘어</b> GPU 메모리를 더 씁니다. 지금 문제는 “메모리가 모자라 배치가 작다”인데, 층 추가는 그 문제를 키우는 방향입니다. “표현력을 높인다”는 정확도 쪽 장점에 끌린 것으로 보이지만, 문제의 첫 요구는 <b>메모리 감소</b>입니다.</p><p>요구가 여러 개일 때 하나(정확도)만 보고 고르면 이런 실수가 납니다. 2세트에서 자주 나온 “두 번째 조건 놓치기”와 같은 패턴이니, 요구를 하나씩 ○✕로 대조하는 습관이 효과적입니다(층 추가: 메모리 ✕, 처리량 ✕).</p>",
  whyRight: "<p><mark>혼합 정밀도(mixed precision)</mark>는 대부분의 계산(행렬 곱, 활성화)을 <b>16비트</b>(float16·bfloat16)로 하고, 수치에 민감한 부분(마스터 가중치, 손실 합계 등)만 <b>32비트</b>로 유지하는 방법입니다.</p><pre><code>             메모리     속도              정확도\nfloat64(B)    ×2        느림              필요 이상\nfloat32       기준       기준              기준\n혼합 정밀도(A)  약 ½(활성화·기울기)  Tensor Core·TPU에서 빠름  거의 같음\n\nKeras:   tf.keras.mixed_precision.set_global_policy('mixed_float16')  # TPU는 'mixed_bfloat16'\nPyTorch: torch.autocast + GradScaler(float16일 때 손실 스케일링)</code></pre><p>메모리가 줄어든 만큼 배치 크기를 키울 수 있어 처리량이 오르고, 최신 GPU(Tensor Core)·TPU는 16비트 연산 자체가 빠릅니다. float16은 표현 범위가 좁아 작은 기울기가 0이 되는 것을 막는 <b>손실 스케일링</b>을 함께 씁니다(bfloat16은 범위가 넓어 보통 불필요).</p>",
  others: {
    B: "배정밀도(64비트)는 정밀도를 올리는 방향이라 메모리와 계산 시간이 모두 늘어납니다. 딥러닝 학습에는 필요 이상입니다.",
    D: "데이터셋을 늘려도 한 스텝에서 GPU에 올리는 양(배치)은 그대로라 메모리 부족은 해결되지 않고, 학습 시간만 늘어납니다."
  },
  rules: [
    ["GPU·TPU 메모리 부족 + 정확도 유지 + 처리량 개선", "혼합 정밀도 학습(16비트 계산 + 32비트 마스터 가중치)"],
    ["학습 OOM 첫 대응", "배치 축소 + tf.data 스트리밍(1세트 Q17)"],
    ["모델 자체가 디바이스 하나에 안 들어감", "모델 병렬(1세트 Q18)"],
    ["배정밀도·층 추가·데이터 증가", "메모리↑ 또는 무관(오답)"]
  ],
  oneLine: "GPU 메모리가 부족해 배치가 작을 때 정확도를 거의 유지하면서 메모리를 줄이고 처리량을 높이려면, 계산 대부분을 16비트로 하는 혼합 정밀도 학습을 쓴다.",
  tip: "메모리 대책 정리: 활성화·기울기를 줄임 → 혼합 정밀도, 배치를 나눠 누적 → 기울기 누적, 한 번에 읽지 않음 → tf.data 스트리밍, 모델이 안 들어감 → 모델 병렬. 일본어: 混合精度トレーニング = 혼합 정밀도 학습, 浮動小数点 = 부동소수점, 倍精度 = 배정밀도(64비트), 低精度 = 저정밀도, 活性化 = 활성화."
},
{
  id: 319,
  title: "이미지 분류 학습 데이터가 클래스당 수백 장, 촬영 각도·조명 변화에 약함, 추가 수집 어려움 → 회전·반전·밝기 변경 등 데이터 증강",
  added: "2026-12-08",
  tags: ["데이터 증강", "이미지 분류", "견고성", "과적합", "소량 데이터"],
  mine: "D",
  correct: "D",
  section: "3.1",
  freq: "mid",
  freqNote: "시험 가이드 3.1(모델 구축)과 ML 기초(과적합 대책)에 해당하는 개념 문제라 mid로 봤습니다. <b>데이터 적음 + 변화(각도·조명)에 약함 + 추가 수집 불가 → 실제 변화를 흉내 낸 데이터 증강</b>(필요하면 전이 학습과 함께)을 가져가면 됩니다.",
  question: {
    en: "画像分類のトレーニング データが 1 クラスあたり数百枚しかなく、撮影角度や照明条件のばらつきに対してモデルが弱いことが分かりました。追加のデータ収集は難しいです。最も適した対策はどれですか。",
    ko: "이미지 분류의 학습 데이터가 1클래스당 수백 장밖에 없어, 촬영 각도나 조명 조건의 편차에 대해 모델이 약하다는 것을 알았습니다. 추가 데이터 수집은 어렵습니다. 가장 적합한 대책은 무엇입니까?"
  },
  options: {
    A: { en: "検証用に確保したテスト データもトレーニングに含めて、クラスあたりの学習枚数を増やす", ko: "검증용으로 확보한 테스트 데이터도 학습에 포함해, 클래스당 학습 장수를 늘린다" },
    B: { en: "同じ画像を単純に複製して枚数を増やす", ko: "같은 이미지를 단순히 복제해 장수를 늘린다" },
    C: { en: "画像の解像度を下げて情報量を減らす", ko: "이미지 해상도를 낮춰 정보량을 줄인다" },
    D: { en: "回転、反転、明度変更などのデータ拡張を適用して学習時のバリエーションを増やす", ko: "회전, 반전, 밝기 변경 등의 데이터 증강을 적용해 학습 시의 변형을 늘린다" }
  },
  explanation: {
    A: { en: "汎化性能の評価ができなくなるうえ、未知のデータに対する頑健性は改善しません。", ko: "일반화 성능의 평가를 할 수 없게 되는 데다, 미지의 데이터에 대한 견고성은 개선되지 않습니다." },
    B: { en: "情報量が増えないためバリエーションへの耐性は向上せず、過学習を強めるだけです。", ko: "정보량이 늘지 않으므로 변형에 대한 내성은 향상되지 않고, 과적합을 강화할 뿐입니다." },
    C: { en: "識別に必要な特徴まで失われる可能性があり、角度や照明への頑健性の改善にはなりません。", ko: "식별에 필요한 특징까지 잃을 가능성이 있어, 각도나 조명에 대한 견고성 개선은 되지 않습니다." },
    D: { en: "正解です。実世界で起こりうる変化を模した変換を学習時に加えることで、追加の撮影なしに頑健性を高められます。", ko: "정답입니다. 실세계에서 일어날 수 있는 변화를 흉내 낸 변환을 학습 시에 더함으로써, 추가 촬영 없이 견고성을 높일 수 있습니다." }
  },
  explanationAll: {
    en: "データ拡張は、既存の画像に回転、左右反転、切り抜き、明度やコントラストの変更といった変換を加えて学習時のバリエーションを増やす手法です。実運用で起こりうる変化を模した変換を選ぶことで、追加のデータ収集なしにモデルの頑健性を高められます。単純な複製は新しい情報をもたらさず、テスト データの取り込みは評価の妥当性を失わせます。",
    ko: "데이터 증강은 기존 이미지에 회전, 좌우 반전, 잘라 내기, 밝기나 대비 변경 같은 변환을 더해 학습 시의 변형을 늘리는 기법입니다. 실제 운영에서 일어날 수 있는 변화를 흉내 낸 변환을 고름으로써, 추가 데이터 수집 없이 모델의 견고성을 높일 수 있습니다. 단순 복제는 새로운 정보를 가져오지 않고, 테스트 데이터를 포함하는 것은 평가의 타당성을 잃게 합니다."
  },
  refs: [],
  keywords: [
    ["1 クラスあたり数百枚しかなく", "데이터 부족 → 과적합 위험", "B(복제는 과적합 강화)"],
    ["撮影角度や照明条件のばらつきに弱い", "그 변화를 학습 때 보여 줘야 함", "C(해상도↓는 무관)"],
    ["追加のデータ収集は難しい", "있는 이미지를 변형해 늘림", ""],
    ["(テスト データを学習に)", "평가 불가 = 누수", "A"],
    ["データ拡張(回転、反転、明度変更)", "실제 변화를 흉내 낸 변환 → 견고성↑", "D 정답"]
  ],
  keywordNote: "약점(각도·조명)과 같은 종류의 변환을 학습 때 넣는 것이 핵심입니다. 단순 복제는 “같은 것을 여러 번”이라 새 정보가 없습니다.",
  whyWrong: "",
  whyRight: "<p><mark>데이터 증강(data augmentation)</mark>은 있는 이미지에 변환을 걸어 “조금씩 다른 이미지”를 학습 때마다 만들어 내는 방법입니다. 약점이 각도·조명이니 그 변화를 흉내 내는 변환을 고릅니다.</p><pre><code>약점              변환\n촬영 각도         회전·반전·잘라 내기(crop)·확대\n조명 조건         밝기·대비·색조 변경\n\nKeras: tf.keras.Sequential([layers.RandomRotation(0.1), layers.RandomFlip('horizontal'),\n                            layers.RandomBrightness(0.2), layers.RandomContrast(0.2)])\n       → 학습 때만 무작위 적용(추론 때는 자동으로 꺼짐)</code></pre><p>주의: 증강은 <b>학습 데이터에만</b> 적용하고 검증·테스트는 원본 그대로 둡니다. 뜻이 바뀌는 변환은 피합니다(예: 숫자 6을 180도 회전하면 9, 좌우가 의미 있는 표지판 반전). 데이터가 정말 적으면 2세트 Q19처럼 <b>전이 학습</b>과 함께 씁니다.</p>",
  others: {
    A: "테스트 데이터를 학습에 넣으면 일반화 성능을 평가할 수 없게 되고(누수), 각도·조명에 대한 견고성도 나아지지 않습니다.",
    B: "같은 이미지를 복제하면 새 정보가 없어 변화에 대한 내성은 그대로이고, 같은 이미지를 여러 번 외우게 되어 과적합만 심해집니다.",
    C: "해상도를 낮추면 식별에 필요한 특징까지 잃을 수 있고, 각도·조명 변화와는 관계없습니다."
  },
  rules: [
    ["이미지 데이터 적음 + 각도·조명 변화에 약함 + 추가 수집 불가", "데이터 증강(실제 변화를 흉내 낸 변환)"],
    ["클래스당 수백 장 + 처음부터 학습하면 과적합", "전이 학습 + 데이터 증강(2세트 Q19)"],
    ["증강 적용 범위", "학습 데이터에만(검증·테스트는 원본)"],
    ["테스트 데이터 혼입·단순 복제·해상도↓", "누수·과적합·특징 손실(오답)"]
  ],
  oneLine: "이미지가 적고 각도·조명 변화에 약한데 추가 수집이 어려우면, 회전·반전·밝기 변경 같은 실제 변화를 흉내 낸 데이터 증강을 학습 데이터에만 적용한다.",
  tip: "“단순 복제” vs “증강”을 구분하세요: 복제는 같은 정보 반복(과적합↑), 증강은 변형을 만들어 새 정보 추가(견고성↑). 일본어: データ拡張 = 데이터 증강, 頑健性 = 견고성(robustness), 反転 = 반전, 明度 = 밝기, 切り抜き = 잘라 내기, 撮影角度 = 촬영 각도."
},
{
  id: 320,
  title: "의료 이미지 800장, 학습·테스트 분할 방식에 따라 평가가 크게 흔들림 → k-겹 교차 검증으로 분할을 바꾼 여러 번 평가의 평균 사용(불균형이면 층화)",
  added: "2026-12-08",
  guess: true,
  tags: ["k-겹 교차 검증", "홀드아웃", "소량 데이터", "평가 신뢰성", "층화"],
  mine: "B",
  correct: "B",
  section: "3.2",
  freq: "mid",
  freqNote: "시험 가이드 3.2(모델 학습)와 ML 기초(데이터 분할) 개념 문제라 mid로 봤습니다. <b>데이터 적음 + 평가가 분할에 좌우됨 → k-겹 교차 검증(평균), 불균형이면 층화</b>를 가져가면 됩니다.",
  question: {
    en: "医療画像のデータセットが 800 枚しかなく、トレーニングとテストに分割すると評価が分割の仕方に大きく左右されてしまいます。限られたデータで評価の信頼性を高める方法として最も適したものはどれですか。",
    ko: "의료 이미지 데이터셋이 800장밖에 없어, 학습과 테스트로 분할하면 평가가 분할 방식에 크게 좌우되어 버립니다. 한정된 데이터로 평가의 신뢰성을 높이는 방법으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "1 回のホールドアウト分割の結果をそのまま採用する", ko: "1회의 홀드아웃 분할 결과를 그대로 채택한다" },
    B: { en: "k 分割交差検証を行い、分割を変えた複数回の評価の平均を用いる", ko: "k-겹 교차 검증을 수행해, 분할을 바꾼 여러 번의 평가 평균을 사용한다" },
    C: { en: "テスト データの割合を 1% まで下げてトレーニング量を増やす", ko: "테스트 데이터의 비율을 1%까지 낮춰 학습량을 늘린다" },
    D: { en: "同じテスト データで何度も評価を繰り返して平均する", ko: "같은 테스트 데이터로 여러 번 평가를 반복해 평균한다" }
  },
  explanation: {
    A: { en: "分割の仕方に評価が左右されるという現在の課題がそのまま残ります。", ko: "분할 방식에 평가가 좌우된다는 현재의 과제가 그대로 남습니다." },
    B: { en: "正解です。すべてのデータが一度は評価側に回るため、特定の分割に依存しない安定した推定が得られます。", ko: "정답입니다. 모든 데이터가 한 번은 평가 쪽으로 가므로, 특정 분할에 의존하지 않는 안정된 추정을 얻을 수 있습니다." },
    C: { en: "評価に使うサンプルが極端に少なくなり、指標のばらつきがさらに大きくなります。", ko: "평가에 쓰는 샘플이 극단적으로 적어져, 지표의 편차가 더 커집니다." },
    D: { en: "同一データでの繰り返しでは新しい情報が得られず、推定のばらつきは減りません。", ko: "동일 데이터로의 반복으로는 새로운 정보를 얻을 수 없어, 추정의 편차는 줄지 않습니다." }
  },
  explanationAll: {
    en: "データが少ない場合、1 回のホールドアウト分割では評価がどの標本を検証側に回したかに強く依存します。k 分割交差検証はデータを k 個に分け、各分割を順に評価用として使って学習と評価を k 回繰り返し、その平均を性能の推定値とします。すべてのデータが一度は評価側に回るため、限られたデータでも安定した推定が得られます。クラスの偏りがある場合は層化を併用します。",
    ko: "데이터가 적은 경우, 1회의 홀드아웃 분할로는 평가가 어느 표본을 검증 쪽으로 보냈는지에 강하게 의존합니다. k-겹 교차 검증은 데이터를 k개로 나누고, 각 분할을 차례로 평가용으로 사용해 학습과 평가를 k회 반복하며, 그 평균을 성능 추정치로 합니다. 모든 데이터가 한 번은 평가 쪽으로 가므로, 한정된 데이터로도 안정된 추정을 얻을 수 있습니다. 클래스 치우침이 있는 경우에는 층화를 병용합니다."
  },
  refs: [],
  keywords: [
    ["800 枚しかなく", "데이터 적음 → 한 번 나눈 결과는 운에 좌우", "A(1회 홀드아웃)"],
    ["評価が分割の仕方に大きく左右", "분할을 여러 번 바꿔 평균 내야 안정", "D(같은 테스트 반복은 의미 없음)"],
    ["評価の信頼性を高める", "평가 샘플을 줄이면 오히려 흔들림", "C(테스트 1%)"],
    ["k 分割交差検証", "k번 학습·평가, 모든 데이터가 한 번씩 평가에 쓰임", "B 정답"],
    ["層化", "클래스 비율을 각 폴드에 똑같이 유지", ""]
  ],
  keywordNote: "평가가 흔들리는 원인은 “어느 샘플이 평가 쪽에 갔느냐”입니다. 그러니 평가 쪽을 바꿔 가며 여러 번 재고 평균하는 것이 답입니다.",
  whyWrong: "",
  whyRight: "<p><mark>k-겹 교차 검증(k-fold cross-validation)</mark>은 데이터를 k개 묶음(폴드)으로 나눈 뒤, 한 묶음씩 돌아가며 평가용으로 쓰고 나머지로 학습하기를 k번 반복해 평균을 냅니다.</p><pre><code>k = 5, 800장 → 폴드당 160장\n1회차: [평가][학습][학습][학습][학습]\n2회차: [학습][평가][학습][학습][학습]\n...\n5회차: [학습][학습][학습][학습][평가]\n→ 5개 점수의 평균(± 표준편차)을 성능으로 보고</code></pre><p>모든 이미지가 한 번씩 평가에 쓰이므로 “운 좋은/나쁜 분할” 영향이 줄고, 점수의 편차(표준편차)로 신뢰도도 알 수 있습니다. 의료처럼 클래스가 치우쳤으면 각 폴드의 클래스 비율을 같게 하는 <b>층화(stratified) k-겹</b>을 쓰고, 같은 환자의 이미지가 여러 장이면 <b>환자 단위로 그룹 분할</b>해 한 환자가 학습·평가 양쪽에 들어가지 않게 합니다(누수 방지). 비용은 학습이 k배라 데이터가 많을 때는 잘 쓰지 않습니다.</p>",
  others: {
    A: "1회 홀드아웃은 어느 샘플이 테스트 쪽에 갔는지에 결과가 좌우된다는 지금의 문제를 그대로 둡니다.",
    C: "테스트를 1%(8장)로 줄이면 한두 장 차이로 점수가 크게 바뀌어 편차가 오히려 커집니다.",
    D: "같은 테스트 데이터로 여러 번 평가해도 결과가 같거나 새 정보가 없어 편차가 줄지 않습니다. 바꿔야 하는 것은 “어느 데이터로 평가하느냐”입니다."
  },
  rules: [
    ["데이터 적음 + 평가가 분할 방식에 좌우됨", "k-겹 교차 검증(평균 ± 표준편차)"],
    ["클래스 불균형 데이터의 교차 검증", "층화 k-겹"],
    ["같은 환자·사용자의 데이터가 여러 개", "그룹 분할(그룹 k-겹)"],
    ["1회 홀드아웃·테스트 1%·같은 테스트 반복", "편차 그대로·악화(오답)"]
  ],
  oneLine: "데이터가 적어 평가가 분할 방식에 좌우되면, k-겹 교차 검증으로 평가 쪽을 바꿔 가며 k번 평가해 평균을 쓰고, 불균형이면 층화를 함께 쓴다.",
  tip: "데이터 분할 정리: 일반 → 학습/검증/테스트 홀드아웃, 데이터 적음 → k-겹, 불균형 → 층화, 같은 사람 여러 행 → 그룹 분할, 시간 순서 → 시계열 분할(2세트 Q6). 일본어: k 分割交差検証 = k-겹 교차 검증, ホールドアウト = 홀드아웃, 層化 = 층화, 標本 = 표본, 推定値 = 추정치."
},
{
  id: 321,
  title: "Model Garden의 고정밀·대형 모델을 리소스가 제한된 환경에서, 정확도 저하 최소로 경량 모델 → 큰 모델 출력을 교사로 작은 모델을 학습시키는 지식 증류",
  added: "2026-12-08",
  tags: ["지식 증류", "모델 경량화", "교사 모델", "학생 모델", "양자화", "Model Garden"],
  mine: "A",
  correct: "A",
  section: "3.1",
  freq: "mid",
  freqNote: "시험 가이드 3.1(비용·지연을 고려한 모델 구축)에 해당하는 경량화 기법 문제라 mid로 봤습니다. <b>큰 모델의 지식을 작은 모델로 → 지식 증류(+ 양자화·가지치기와 조합)</b>를 가져가면 됩니다.",
  question: {
    en: "Model Garden から選んだ高精度だが大きなモデルを、リソースの限られた環境で動かす必要が出てきました。精度の低下を最小限に抑えつつ、軽量なモデルを得たいです。有効な手法はどれですか。",
    ko: "Model Garden에서 고른 정확도는 높지만 큰 모델을, 리소스가 제한된 환경에서 움직여야 할 필요가 생겼습니다. 정확도 저하를 최소한으로 억제하면서 경량 모델을 얻고 싶습니다. 유효한 기법은 무엇입니까?"
  },
  options: {
    A: { en: "大きなモデルの出力を教師として小さなモデルを学習させる知識蒸留を行う", ko: "큰 모델의 출력을 교사로 삼아 작은 모델을 학습시키는 지식 증류를 수행한다" },
    B: { en: "小さなモデルを正解ラベルだけでゼロから学習させる", ko: "작은 모델을 정답 라벨만으로 처음부터 학습시킨다" },
    C: { en: "大きなモデルのレイヤーを無作為に半分削除する", ko: "큰 모델의 레이어를 무작위로 절반 삭제한다" },
    D: { en: "大きなモデルをそのまま使い、リクエストを間引いて処理する", ko: "큰 모델을 그대로 사용하고, 요청을 솎아 내 처리한다" }
  },
  explanation: {
    A: { en: "正解です。大きなモデルの予測分布を教師信号として使うことで、正解ラベルだけで学習するより高い精度の小型モデルを得られます。", ko: "정답입니다. 큰 모델의 예측 분포를 교사 신호로 사용함으로써, 정답 라벨만으로 학습하는 것보다 높은 정확도의 소형 모델을 얻을 수 있습니다." },
    B: { en: "実施は可能ですが、大きなモデルが持つ知識を活用できないため、蒸留を用いた場合より精度が劣るのが一般的です。", ko: "실시는 가능하지만, 큰 모델이 가진 지식을 활용할 수 없으므로 증류를 사용한 경우보다 정확도가 떨어지는 것이 일반적입니다." },
    C: { en: "学習された構造を破壊するため精度が大きく損なわれ、再学習なしでは実用になりません。", ko: "학습된 구조를 파괴하므로 정확도가 크게 손상되어, 재학습 없이는 실용적이지 않습니다." },
    D: { en: "モデルの軽量化という要件に応えておらず、処理できるリクエスト数を減らすだけです。", ko: "모델 경량화라는 요건에 응하지 않고, 처리할 수 있는 요청 수를 줄일 뿐입니다." }
  },
  explanationAll: {
    en: "知識蒸留は、大きな教師モデルの出力（各クラスの確率分布など）を教師信号として小さな生徒モデルを学習させる手法です。正解ラベルだけでは得られない、クラス間の類似性といった情報が伝わるため、同じ規模のモデルをゼロから学習させる場合より高い精度を得やすくなります。量子化や枝刈りと組み合わせることも一般的です。蒸留の学習は Agent Platform のカスタム トレーニングで実行し、得られた小型モデルを Agent Platform Model Registry に登録して配布や再現の起点にします。",
    ko: "지식 증류는 큰 교사 모델의 출력(각 클래스의 확률 분포 등)을 교사 신호로 삼아 작은 학생 모델을 학습시키는 기법입니다. 정답 라벨만으로는 얻을 수 없는 클래스 간 유사성 같은 정보가 전달되므로, 같은 규모의 모델을 처음부터 학습시키는 경우보다 높은 정확도를 얻기 쉬워집니다. 양자화나 가지치기와 조합하는 것도 일반적입니다. 증류 학습은 Agent Platform 커스텀 트레이닝으로 실행하고, 얻은 소형 모델을 Agent Platform Model Registry에 등록해 배포나 재현의 기점으로 합니다."
  },
  refs: [],
  keywords: [
    ["高精度だが大きなモデル", "좋은 교사가 이미 있음 → 그 지식을 활용", "B(교사 지식 미사용)"],
    ["リソースの限られた環境", "모델 자체를 작게 해야 함", "D(요청 솎아 내기는 경량화 아님)"],
    ["精度の低下を最小限", "학습된 구조를 무작위로 부수면 안 됨", "C(층 무작위 삭제)"],
    ["知識蒸留(教師 → 生徒)", "큰 모델의 확률 분포(소프트 라벨)로 작은 모델 학습", "A 정답"]
  ],
  keywordNote: "“큰 고정밀 모델이 이미 있다 + 작게 만들고 싶다 + 정확도 유지”면 지식 증류입니다. 비트 수를 줄이는 것은 양자화(2세트 Q34), 작은 가중치를 빼는 것은 가지치기입니다.",
  whyWrong: "",
  whyRight: "<p><mark>지식 증류(knowledge distillation)</mark>는 큰 <b>교사 모델</b>의 출력을 정답처럼 써서 작은 <b>학생 모델</b>을 학습시키는 방법입니다.</p><pre><code>입력: 고양이 사진\n정답 라벨(하드):  고양이 1.0 / 개 0.0 / 자동차 0.0\n교사 출력(소프트): 고양이 0.85 / 개 0.14 / 자동차 0.01   ← “개와 좀 닮았다”는 정보까지 담김\n학생 학습: 정답 라벨 + 교사 출력을 함께 맞히도록 → 같은 크기를 처음부터 학습한 것보다 정확</code></pre><p>교사의 확률 분포에는 클래스 간 유사성 같은 “암묵 지식”이 들어 있어, 작은 모델이 적은 파라미터로도 그 판단 방식을 흉내 낼 수 있습니다. 실무에서는 증류 → 양자화(2세트 Q34) → 필요하면 가지치기를 차례로 겹쳐 씁니다. 증류 학습은 커스텀 트레이닝으로 돌리고, 결과 모델은 Model Registry에 등록해 배포·재현의 기점으로 삼습니다. 생성 AI에서도 큰 Gemini로 작은 모델을 증류하는 방식이 쓰입니다.</p>",
  others: {
    B: "작은 모델을 정답 라벨만으로 학습하면 가능은 하지만 큰 모델이 가진 지식을 버리는 셈이라, 보통 증류보다 정확도가 낮습니다.",
    C: "층을 무작위로 절반 지우면 학습된 구조가 망가져 정확도가 크게 떨어지고, 재학습 없이는 쓸 수 없습니다. 근거 없는 삭제는 가지치기가 아닙니다.",
    D: "요청을 솎아 내는 것은 처리량을 줄일 뿐 모델이 가벼워지지 않아, 리소스 제한 환경에서 돌린다는 요건을 해결하지 못합니다."
  },
  rules: [
    ["고정밀 대형 모델 → 정확도 유지하며 작은 모델로", "지식 증류(교사 → 학생)"],
    ["같은 모델의 지연·메모리를 줄임(정확도 손실 최소)", "양자화(2세트 Q34)"],
    ["중요도 낮은 가중치 제거", "가지치기(재학습과 함께)"],
    ["처음부터 작은 모델·층 무작위 삭제·요청 솎아 내기", "정확도↓·경량화 아님(오답)"]
  ],
  oneLine: "큰 고정밀 모델을 정확도 손실 최소로 작게 만들려면, 큰 모델의 출력(확률 분포)을 교사로 작은 모델을 학습시키는 지식 증류를 쓰고 양자화·가지치기와 조합한다.",
  tip: "경량화 3종: 증류 = 작은 모델을 새로 학습(구조가 바뀜), 양자화 = 숫자 비트 수를 줄임(구조 그대로), 가지치기 = 작은 가중치 제거. 일본어: 知識蒸留 = 지식 증류, 教師モデル / 生徒モデル = 교사 / 학생 모델, 枝刈り = 가지치기, 量子化 = 양자화, 確率分布 = 확률 분포, 間引く = 솎아 내다."
},
{
  id: 322,
  title: "Model Garden의 LLM을 자사 도메인에 적응, 전체 파라미터 미세 조정은 계산 자원·비용상 어려움 → LoRA 등 파라미터 효율적 미세 조정(PEFT)",
  added: "2026-12-08",
  guess: true,
  tags: ["PEFT", "LoRA", "미세 조정", "Model Garden", "LLM", "도메인 적응"],
  mine: "C",
  correct: "C",
  section: "3.2",
  freq: "high",
  freqNote: "시험 가이드 3.2 “基盤モデルのファインチューニングと、チューニングを検討すべきタイミング”에 해당하고 CLAUDE.md 기준 high(Gemini·기반 모델 튜닝)입니다. <b>전체 미세 조정이 비쌈 → PEFT(LoRA): 원래 가중치 동결 + 소수 추가 파라미터만 학습</b>을 가져가면 됩니다.",
  question: {
    en: "Model Garden で公開されている大規模言語モデルを自社ドメインに適応させたいのですが、全パラメータを更新するファインチューニングは計算資源とコストの面で難しいです。少ない計算資源で適応させる手法として最も適したものはどれですか。",
    ko: "Model Garden에서 공개되어 있는 대규모 언어 모델을 자사 도메인에 적응시키고 싶은데, 전체 파라미터를 갱신하는 미세 조정은 계산 자원과 비용 면에서 어렵습니다. 적은 계산 자원으로 적응시키는 기법으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "モデルをゼロから事前学習し直す", ko: "모델을 처음부터 다시 사전 학습한다" },
    B: { en: "推論時のバッチ サイズを大きくし、1 秒あたりに処理できるリクエスト数を増やす", ko: "추론 시의 배치 크기를 크게 해, 1초당 처리할 수 있는 요청 수를 늘린다" },
    C: { en: "低ランク適応などのパラメータ効率的なファインチューニングを用いる", ko: "저랭크 적응 등의 파라미터 효율적인 미세 조정을 사용한다" },
    D: { en: "モデルの語彙サイズを縮小して軽量化する", ko: "모델의 어휘 크기를 축소해 경량화한다" }
  },
  explanation: {
    A: { en: "全パラメータの更新よりさらに膨大な計算資源を要し、要件と正反対の選択です。", ko: "전체 파라미터 갱신보다 더 방대한 계산 자원이 필요해, 요건과 정반대의 선택입니다." },
    B: { en: "推論のスループットに関わる設定で、モデルをドメインに適応させる手段ではありません。", ko: "추론 처리량에 관한 설정으로, 모델을 도메인에 적응시키는 수단이 아닙니다." },
    C: { en: "正解です。追加した少数のパラメータだけを学習することで、全パラメータの更新に比べて計算資源とストレージを大幅に節約できます。", ko: "정답입니다. 추가한 소수의 파라미터만 학습함으로써, 전체 파라미터 갱신에 비해 계산 자원과 스토리지를 대폭 절약할 수 있습니다." },
    D: { en: "語彙の縮小は表現能力を損ない、ドメインへの適応という目的にも合致しません。", ko: "어휘 축소는 표현 능력을 손상시키고, 도메인 적응이라는 목적에도 맞지 않습니다." }
  },
  explanationAll: {
    en: "パラメータ効率的なファインチューニングは、事前学習済みの重みを凍結したまま、少数の追加パラメータだけを学習させる手法群です。低ランク適応（LoRA）はその代表で、更新対象のパラメータ数が大幅に減るため必要な計算資源とメモリが小さく、学習結果も小さなファイルとして保存できます。Model Garden はチューニング、評価、サービングの各機能と統合されており、適応させたモデルをそのまま Agent Platform Inference のエンドポイントで提供できます。ゼロからの事前学習は計算量の面で正反対の選択です。",
    ko: "파라미터 효율적인 미세 조정은 사전 학습된 가중치를 동결한 채, 소수의 추가 파라미터만 학습시키는 기법군입니다. 저랭크 적응(LoRA)은 그 대표로, 갱신 대상 파라미터 수가 대폭 줄어들므로 필요한 계산 자원과 메모리가 작고, 학습 결과도 작은 파일로 저장할 수 있습니다. Model Garden은 튜닝, 평가, 서빙의 각 기능과 통합되어 있어, 적응시킨 모델을 그대로 Agent Platform Inference 엔드포인트로 제공할 수 있습니다. 처음부터의 사전 학습은 계산량 면에서 정반대의 선택입니다."
  },
  refs: [],
  keywords: [
    ["自社ドメインに適応", "모델 가중치를 도메인에 맞게 학습(튜닝)", "B(추론 설정)·D(어휘 축소)"],
    ["全パラメータを更新するファインチューニングは難しい", "전체 갱신 대신 일부만 학습", "A(처음부터 사전 학습은 더 비쌈)"],
    ["少ない計算資源", "GPU 메모리·시간·저장 공간 절약", ""],
    ["低ランク適応(LoRA) / パラメータ効率的なファインチューニング", "원래 가중치 동결 + 작은 어댑터만 학습", "C 정답"]
  ],
  keywordNote: "적응(학습)이 필요한데 전체 갱신이 비싸다 → 일부만 학습하는 PEFT입니다. 추론 설정(B)·구조 축소(D)는 “적응”이 아닙니다.",
  whyWrong: "",
  whyRight: "<p><mark>PEFT(Parameter-Efficient Fine-Tuning, 파라미터 효율적 미세 조정)</mark>는 사전 학습된 가중치는 <b>동결</b>하고, 아주 작은 추가 파라미터만 학습하는 방법들입니다. 대표가 <mark>LoRA(Low-Rank Adaptation, 저랭크 적응)</mark>입니다.</p><pre><code>전체 미세 조정: 가중치 W(예: 70억 개) 전부 갱신 → GPU 메모리·시간·저장 공간 큼\nLoRA:          W는 동결,  W + A×B  (A·B는 아주 작은 행렬, 전체의 약 0.1~1%)만 학습\n               → 필요 메모리·시간↓, 결과물은 수십 MB 어댑터 파일\n               → 하나의 기반 모델에 도메인별 어댑터를 갈아 끼우며 서빙 가능\n(QLoRA: 기반 모델을 4비트 양자화해 메모리를 더 줄임)</code></pre><p>Model Garden의 오픈 모델(Llama·Gemma 등)은 LoRA 튜닝 → 평가 → Agent Platform 엔드포인트 배포까지 한 흐름으로 지원됩니다. Gemini의 관리형 지도 미세 조정도 내부적으로 PEFT 방식이라, “전체 재학습”을 고민할 필요가 거의 없습니다. 튜닝 전에 프롬프트·RAG로 충분한지 먼저 확인하는 순서(1세트 Q21)는 그대로입니다.</p>",
  others: {
    A: "처음부터 사전 학습은 전체 미세 조정보다 훨씬 많은 계산 자원·데이터가 필요해 요건과 정반대입니다.",
    B: "추론 배치 크기는 처리량 설정일 뿐 모델 가중치를 바꾸지 않으니 도메인 적응이 되지 않습니다.",
    D: "어휘를 줄이면 표현 능력이 떨어지고(도메인 용어를 오히려 못 다룰 수 있음), 적응이라는 목적과 무관합니다."
  },
  rules: [
    ["LLM 도메인 적응 + 전체 미세 조정은 비쌈", "PEFT(LoRA·QLoRA): 가중치 동결 + 어댑터만 학습"],
    ["튜닝 전에", "프롬프트 → RAG → SFT 순서로 검토(1세트 Q21)"],
    ["큰 모델을 작게(추론용)", "지식 증류·양자화(3세트 Q21·2세트 Q34)"],
    ["처음부터 사전 학습·추론 배치↑·어휘 축소", "비용 폭증·적응 아님(오답)"]
  ],
  oneLine: "LLM을 도메인에 적응시키되 전체 파라미터 미세 조정이 비싸면, 원래 가중치를 동결하고 작은 추가 파라미터만 학습하는 LoRA 같은 PEFT를 쓴다.",
  tip: "“少ない計算資源でファインチューニング” = PEFT·LoRA 공식처럼 기억하세요. 어댑터가 작아 도메인별로 여러 개 만들어 하나의 기반 모델에 갈아 끼울 수 있다는 점도 자주 나옵니다. 일본어: パラメータ効率的なファインチューニング = PEFT, 低ランク適応（LoRA） = 저랭크 적응, 凍結 = 동결, 事前学習 = 사전 학습, 語彙 = 어휘."
},
{
  id: 323,
  title: "Gemini 앱이 여러 단계 추론이 필요한 질문에서 중간 추론을 건너뛰어 오답, 모델 변경·미세 조정 없이 먼저 시도 → 단계적 사고 과정을 보여 주는 예시를 프롬프트에 넣음(Chain-of-Thought)",
  added: "2026-12-08",
  tags: ["프롬프트 설계", "Chain-of-Thought", "few-shot", "Gemini", "Agent Studio"],
  mine: "A",
  correct: "A",
  section: "3.2",
  freq: "high",
  freqNote: "시험 가이드 3.2 “チューニングを検討すべきタイミング”(튜닝 전에 프롬프트부터)에 해당하고 CLAUDE.md 기준 high(Gemini 최적화)입니다. <b>여러 단계 추론 실수 + 튜닝 없이 → 단계적 사고 예시(Chain-of-Thought) 프롬프트</b>를 가져가면 됩니다.",
  question: {
    en: "Gemini を利用する生成 AI アプリケーションで、複数の手順を踏んで結論を導く必要のある問い合わせに対し、モデルが途中の推論を飛ばして誤った答えを返します。モデルの変更やファインチューニングは行わずに改善したいです。最初に試すべき手法はどれですか。",
    ko: "Gemini를 이용하는 생성 AI 애플리케이션에서, 여러 단계를 거쳐 결론을 이끌어 내야 하는 문의에 대해 모델이 중간 추론을 건너뛰고 잘못된 답을 반환합니다. 모델 변경이나 미세 조정은 하지 않고 개선하고 싶습니다. 가장 먼저 시도해야 할 기법은 무엇입니까?"
  },
  options: {
    A: { en: "段階的に考える過程を示す例をプロンプトに含め、思考の手順を促す", ko: "단계적으로 생각하는 과정을 보여 주는 예시를 프롬프트에 포함해, 사고 절차를 촉진한다" },
    B: { en: "maxOutputTokens を小さくして回答を簡潔にする", ko: "maxOutputTokens를 작게 해서 답변을 간결하게 한다" },
    C: { en: "temperature を 1.0 まで上げて多様な回答を得る", ko: "temperature를 1.0까지 올려 다양한 답변을 얻는다" },
    D: { en: "プロンプトを短くして指示を最小限にする", ko: "프롬프트를 짧게 해서 지시를 최소한으로 한다" }
  },
  explanation: {
    A: { en: "正解です。手順を追って考える例を示すことで、途中の推論を明示的にたどらせ、複数段階の問題での正確さを高められます。", ko: "정답입니다. 절차를 따라 생각하는 예시를 보여 줌으로써 중간 추론을 명시적으로 따라가게 해, 여러 단계 문제에서의 정확도를 높일 수 있습니다." },
    B: { en: "出力の長さを制限すると、途中の推論を書き出す余地が減り、かえって精度が下がります。", ko: "출력 길이를 제한하면 중간 추론을 써 낼 여지가 줄어, 오히려 정확도가 떨어집니다." },
    C: { en: "出力のばらつきが増えるだけで、推論手順を踏ませることにはなりません。", ko: "출력의 편차가 늘 뿐, 추론 절차를 밟게 하는 것은 되지 않습니다." },
    D: { en: "指示や例が減ることでモデルへの手がかりが乏しくなり、複雑な問い合わせでは精度が落ちます。", ko: "지시나 예시가 줄어 모델에 대한 단서가 부족해져, 복잡한 문의에서는 정확도가 떨어집니다." }
  },
  explanationAll: {
    en: "複数の手順を要する問い合わせでは、結論だけを求めると途中の推論が省略されて誤りが生じやすくなります。段階的に考える過程を示した例をプロンプトに含める、あるいは手順を追って考えるよう明示的に指示することで、モデルに中間の推論を書き出させ、正確さを高められます。Agent Studio でプロンプトを保存しながら候補を試し、効果を比べてからアプリケーションの設定に反映すると、手戻りを抑えられます。ファインチューニング前にまず試すべき、コストの低い改善手段です。",
    ko: "여러 단계가 필요한 문의에서는 결론만 요구하면 중간 추론이 생략되어 오류가 생기기 쉬워집니다. 단계적으로 생각하는 과정을 보여 준 예시를 프롬프트에 포함하거나, 절차를 따라 생각하도록 명시적으로 지시함으로써 모델에 중간 추론을 써 내게 해 정확도를 높일 수 있습니다. Agent Studio에서 프롬프트를 저장하면서 후보를 시험하고, 효과를 비교한 뒤 애플리케이션 설정에 반영하면 재작업을 억제할 수 있습니다. 미세 조정 전에 먼저 시도해야 할, 비용이 낮은 개선 수단입니다."
  },
  refs: [],
  keywords: [
    ["複数の手順を踏んで結論を導く", "여러 단계 추론 문제", "D(지시 축소는 단서↓)"],
    ["途中の推論を飛ばして誤った答え", "중간 과정을 쓰게 하면 해결", "B(출력 짧게 = 과정 쓸 공간↓)"],
    ["モデルの変更やファインチューニングは行わずに / 最初に", "가장 싼 수단 = 프롬프트", "C(temperature는 다양성일 뿐)"],
    ["段階的に考える過程を示す例", "Chain-of-Thought(few-shot 예시 또는 “단계적으로 생각하라” 지시)", "A 정답"]
  ],
  keywordNote: "“중간 추론을 건너뛴다”가 원인이니 “중간 추론을 쓰게 하는” 보기가 답입니다. 생성 파라미터(maxOutputTokens·temperature)는 추론 절차를 만들지 못합니다.",
  whyWrong: "",
  whyRight: "<p><mark>Chain-of-Thought(CoT, 사고의 연쇄) 프롬프트</mark>는 답만 묻지 않고 <b>중간 과정을 단계적으로 쓰게</b> 하는 방법입니다. 모델은 앞에서 쓴 내용을 이어 받아 다음 말을 만들기 때문에, 중간 단계를 글로 적게 하면 여러 단계 문제에서 정확도가 오릅니다.</p><pre><code>[예시(few-shot CoT)]\nQ: 사과 3상자(상자당 12개) 중 7개가 상했다. 남은 개수는?\nA: ① 전체 = 3 × 12 = 36  ② 남은 개수 = 36 − 7 = 29  → 답: 29\n\nQ: (실제 질문)\nA:            ← 모델이 같은 형식으로 단계를 밟음\n\n또는 지시만: “단계적으로 생각한 뒤 마지막 줄에 답만 쓰세요”</code></pre><p>순서: 프롬프트 개선(지시·few-shot·CoT) → RAG(지식 부족일 때) → 미세 조정(1세트 Q21). Agent Studio(옛 Vertex AI Studio)에서 프롬프트를 저장·비교하며 시험한 뒤 앱에 반영합니다. Gemini 2.5 이후 모델은 내부 사고(thinking) 기능이 있어 사고 예산(thinking budget)을 늘리는 것도 같은 방향의 대책입니다.</p>",
  others: {
    B: "maxOutputTokens를 줄이면 중간 과정을 써 낼 공간이 없어져 오히려 정확도가 떨어집니다. 비용 대책이지 정확도 대책이 아닙니다.",
    C: "temperature를 올리면 답이 다양해질 뿐 추론 단계를 밟게 하지 않고, 사실·논리 문제에서는 오답이 늘 수 있습니다.",
    D: "프롬프트를 줄이면 지시·예시라는 단서가 줄어 복잡한 질문에서 정확도가 더 떨어집니다."
  },
  rules: [
    ["여러 단계 추론에서 중간을 건너뛰어 오답 + 튜닝 없이", "Chain-of-Thought 프롬프트(단계 예시·단계적 지시)"],
    ["최신·사내 지식 부족", "그라운딩·RAG(3세트 Q2)"],
    ["형식·스타일이 프롬프트로도 안정 안 됨", "지도 미세 조정·PEFT(1세트 Q21·3세트 Q22)"],
    ["maxOutputTokens↓·temperature↑·프롬프트 축소", "추론 공간·단서↓(오답)"]
  ],
  oneLine: "여러 단계 추론에서 모델이 중간을 건너뛰어 틀리면, 튜닝 전에 먼저 단계적 사고 과정을 보여 주는 예시나 지시(Chain-of-Thought)를 프롬프트에 넣는다.",
  tip: "생성 AI 개선 순서 = 프롬프트(CoT·few-shot) → 그라운딩·RAG → 미세 조정(PEFT). “モデルの変更やファインチューニングは行わずに / 最初に”가 보이면 프롬프트 쪽 보기를 고릅니다. 일본어: 段階的に考える = 단계적으로 생각하다, 思考の手順 = 사고 절차, 途中の推論 = 중간 추론, 手がかり = 단서, 簡潔 = 간결."
},
{
  id: 324,
  title: "커스텀 트레이닝 GPU 분산 학습의 워커 풀 구성으로 옳은 것 2개 → 역할별로 워커 풀을 나눠 머신 유형·복제본 수를 각각 지정 + 주 워커 풀은 복제본 1개",
  added: "2026-12-08",
  tags: ["워커 풀", "분산 학습", "커스텀 트레이닝", "주 워커", "파라미터 서버", "Reduction Server"],
  mine: "BE",
  correct: "AB",
  section: "3.3",
  freq: "mid",
  freqNote: "시험 가이드 3.3(GPU·TPU 분산 학습 옵션)의 커스텀 트레이닝 세부 설정이라 CLAUDE.md 기준 mid(분산 학습 전략 세부)입니다. <b>워커 풀 0 = 주 워커(복제본 1), 1 = 워커, 2 = 파라미터 서버(또는 Reduction Server), 3 = 평가자, 풀마다 머신·가속기·복제본 수를 명시</b>를 가져가면 됩니다.",
  question: {
    en: "ML エンジニアが、Agent Platform のカスタム トレーニングで GPU を使う分散トレーニングのジョブ構成を設計しています。ワーカー プールの構成について正しい説明として適切なものを 2 つ選んでください。",
    ko: "ML 엔지니어가 Agent Platform 커스텀 트레이닝에서 GPU를 사용하는 분산 학습의 작업 구성을 설계하고 있습니다. 워커 풀 구성에 대한 올바른 설명으로 적절한 것을 2개 고르십시오."
  },
  options: {
    A: { en: "役割ごとにワーカー プールを分け、それぞれ異なるマシンタイプとレプリカ数を指定できる", ko: "역할별로 워커 풀을 나누고, 각각 다른 머신 유형과 복제본 수를 지정할 수 있다" },
    B: { en: "分散構成では、主となるワーカーのプールを 1 つのレプリカとして指定する", ko: "분산 구성에서는 주가 되는 워커의 풀을 1개의 복제본으로 지정한다" },
    C: { en: "すべてのワーカーは必ず同一のマシンタイプでなければならない", ko: "모든 워커는 반드시 동일한 머신 유형이어야 한다" },
    D: { en: "GPU を使う場合はワーカー プールを 1 つしか構成できない", ko: "GPU를 사용하는 경우에는 워커 풀을 1개밖에 구성할 수 없다" },
    E: { en: "ワーカー プールの数はトレーニング データのサイズによって自動的に決まる", ko: "워커 풀의 수는 학습 데이터의 크기에 따라 자동으로 정해진다" }
  },
  explanation: {
    A: { en: "正解です。主ワーカーとその他のワーカー、パラメータ サーバーといった役割ごとに構成を分けて指定できます。", ko: "정답입니다. 주 워커와 그 밖의 워커, 파라미터 서버 같은 역할별로 구성을 나눠 지정할 수 있습니다." },
    B: { en: "正解です。分散トレーニングでは主ワーカーのプールにレプリカを 1 つ指定し、追加のワーカーは別のプールとして構成します。", ko: "정답입니다. 분산 학습에서는 주 워커 풀에 복제본을 1개 지정하고, 추가 워커는 별도의 풀로 구성합니다." },
    C: { en: "プールごとにマシンタイプを指定できるため、役割に応じて異なる構成を取れます。", ko: "풀마다 머신 유형을 지정할 수 있으므로, 역할에 따라 다른 구성을 취할 수 있습니다." },
    D: { en: "GPU を使う場合に複数のプールを構成できます。なお TPU VM を使う場合はワーカー プールもレプリカも 1 つに限るという制約があり、それと混同しないよう注意が必要です。", ko: "GPU를 사용하는 경우에 여러 풀을 구성할 수 있습니다. 또한 TPU VM을 사용하는 경우에는 워커 풀도 복제본도 1개로 한정된다는 제약이 있으므로, 그것과 혼동하지 않도록 주의가 필요합니다." },
    E: { en: "プールの構成はジョブの定義として明示的に指定するもので、データ量から自動的に決まるものではありません。", ko: "풀 구성은 작업 정의로서 명시적으로 지정하는 것으로, 데이터 양에서 자동으로 정해지는 것이 아닙니다." }
  },
  explanationAll: {
    en: "カスタム トレーニングのジョブは複数のワーカー プールで構成でき、プールごとにマシンタイプ、アクセラレータの種類と数、レプリカ数を指定します。分散トレーニングでは、主となるワーカーのプールにレプリカを 1 つ指定し、追加のワーカーやパラメータ サーバーを別のプールとして定義するのが基本の形です。マシンタイプの統一やプール数の制約といった決まりはなく、構成はジョブ定義として明示的に指定します。",
    ko: "커스텀 트레이닝 작업은 여러 워커 풀로 구성할 수 있고, 풀마다 머신 유형, 가속기의 종류와 수, 복제본 수를 지정합니다. 분산 학습에서는 주가 되는 워커의 풀에 복제본을 1개 지정하고, 추가 워커나 파라미터 서버를 별도의 풀로 정의하는 것이 기본 형태입니다. 머신 유형 통일이나 풀 수 제약 같은 규칙은 없으며, 구성은 작업 정의로서 명시적으로 지정합니다."
  },
  refs: [],
  keywords: [
    ["役割ごとにワーカー プール", "풀 = 역할 단위(주 워커·워커·파라미터 서버·평가자)", "C(머신 통일 강제 없음)"],
    ["主となるワーカーのプールを 1 つのレプリカ", "워커 풀 0은 복제본 1개(조정 담당)", "B 정답"],
    ["異なるマシンタイプとレプリカ数", "풀마다 머신·가속기·복제본 수를 따로", "A 정답"],
    ["GPU / TPU VM", "풀 1개 제약은 TPU VM 쪽(GPU는 여러 풀 가능)", "D"],
    ["自動的に決まる", "구성은 작업 정의에 명시(자동 아님)", "E"]
  ],
  keywordNote: "“자동으로 정해진다”·“반드시 같아야 한다”·“1개밖에 안 된다” 같은 단정 표현은 설정 문제에서 오답일 가능성이 큽니다.",
  whyWrong: "<p>E(“데이터 크기에 따라 워커 풀 수가 자동으로 정해진다”)를 골랐습니다. 커스텀 트레이닝의 워커 풀은 작업을 만들 때 <code>workerPoolSpecs</code>로 <b>직접 적는</b> 설정이고, 데이터 양을 보고 바뀌지 않습니다. 자동으로 노드를 늘리고 줄이는 것은 서빙(엔드포인트 자동 확장)이나 Dataflow 쪽 이야기라, 그 인상과 섞인 것으로 보입니다.</p><p>그 결과 A(역할별로 머신 유형·복제본 수를 다르게)를 놓쳤습니다. A는 C(“모두 같은 머신이어야 한다”)의 정반대 문장이라, C가 오답이라고 판단했다면 A가 정답 짝이 됩니다. 다중 선택에서 <b>서로 반대되는 보기 한 쌍</b>이 있으면 한쪽은 거의 정답이라는 점을 이용하면 짝을 놓치지 않습니다(2세트 Q34·Q49와 같은 “짝 놓치기” 패턴).</p>",
  whyRight: "<p>커스텀 트레이닝 작업은 최대 4개의 <mark>워커 풀</mark>을 가지며, 순서마다 역할이 정해져 있습니다. 풀마다 머신 유형·가속기 종류와 수·복제본 수·컨테이너를 따로 지정합니다.</p><pre><code>workerPoolSpecs[0]  주 워커(chief)          복제본 <b>1개</b>  ← B: 조정·체크포인트 저장 담당\nworkerPoolSpecs[1]  워커                     복제본 n개   예: a2-highgpu-8g × 4\nworkerPoolSpecs[2]  파라미터 서버 또는 Reduction Server(2세트 Q17)   예: n1-highcpu-16(CPU만)\nworkerPoolSpecs[3]  평가자(evaluator)\n→ 역할마다 머신·복제본이 달라도 됨(A). 예: 워커는 GPU, 리듀서는 싼 CPU VM\n\n각 복제본에는 CLUSTER_SPEC / TF_CONFIG 환경 변수로 자기 역할이 전달됨</code></pre><p>주의: 해설대로 <b>TPU VM</b>을 쓸 때는 워커 풀 1개·복제본 1개 제약이 있습니다(D와 혼동 금지). GPU는 여러 풀·여러 복제본이 가능합니다.</p>",
  others: {
    C: "풀마다 머신 유형을 지정하므로 역할별로 달라도 됩니다. 예를 들어 Reduction Server 풀은 GPU 없는 CPU VM을 씁니다.",
    D: "GPU는 여러 풀을 구성할 수 있습니다. 풀·복제본 1개 제약은 TPU VM 쪽입니다.",
    E: "워커 풀 수와 구성은 작업 정의에 명시적으로 적는 것이지, 데이터 크기에서 자동으로 정해지지 않습니다."
  },
  rules: [
    ["커스텀 트레이닝 분산 구성", "workerPoolSpecs: [0] 주 워커(복제본 1) / [1] 워커 / [2] 파라미터 서버·Reduction Server / [3] 평가자"],
    ["역할마다 다른 하드웨어", "풀마다 머신 유형·가속기·복제본 수를 따로 지정"],
    ["TPU VM 사용", "워커 풀 1개·복제본 1개 제약"],
    ["머신 통일 강제·GPU는 풀 1개·자동 결정", "사실과 다름(오답)"]
  ],
  oneLine: "커스텀 트레이닝 분산 구성은 역할별 워커 풀([0] 주 워커는 복제본 1개, [1] 워커, [2] 파라미터 서버·Reduction Server, [3] 평가자)로 나누고, 풀마다 머신 유형·복제본 수를 명시적으로 지정한다.",
  tip: "다중 선택에서 “반드시·자동으로·1개밖에” 같은 단정 보기는 먼저 지우고, 서로 반대인 보기(A ↔ C)가 있으면 한쪽을 정답 후보로 둡니다. 일본어: ワーカー プール = 워커 풀, レプリカ数 = 복제본 수, 主ワーカー = 주 워커(chief), パラメータ サーバー = 파라미터 서버, マシンタイプ = 머신 유형."
},
{
  id: 325,
  title: "추천 후보 생성: 아이템 임베딩 5,000만 건에서 요청마다 상위 100건을 수십 ms로 → Vector Search 인덱스 + 근사 최근접 이웃(ANN) 탐색",
  added: "2026-12-08",
  guess: true,
  tags: ["Vector Search", "근사 최근접 이웃", "ANN", "ScaNN", "추천 시스템", "임베딩"],
  mine: "C",
  correct: "C",
  section: "3.1",
  freq: "high",
  freqNote: "시험 가이드 3.1(비용·지연·확장성을 고려한 모델 구축)에 해당하고, Vector Search는 RAG·추천의 기반이라 CLAUDE.md 기준 high(생성 AI·RAG)입니다. <b>수천만 벡터 + 수십 ms + 상위 k → Vector Search(ANN, ScaNN)</b>를 가져가면 됩니다.",
  question: {
    en: "推薦システムの候補生成に、ユーザーとアイテムの埋め込みベクトルを使います。埋め込みは BigQuery に保存されており、アイテム数は 5,000 万件、リクエストごとに上位 100 件を数十ミリ秒で取得する必要があります。最も適した実装はどれですか。",
    ko: "추천 시스템의 후보 생성에 사용자와 아이템의 임베딩 벡터를 사용합니다. 임베딩은 BigQuery에 저장되어 있고, 아이템 수는 5,000만 건, 요청마다 상위 100건을 수십 밀리초로 가져와야 합니다. 가장 적합한 구현은 무엇입니까?"
  },
  options: {
    A: { en: "リクエストごとに 5,000 万件すべてとの内積を計算して並べ替える", ko: "요청마다 5,000만 건 전부와의 내적을 계산해 정렬한다" },
    B: { en: "アイテムをリレーショナル データベースに格納し、SQL の ORDER BY で並べ替える", ko: "아이템을 관계형 데이터베이스에 저장하고, SQL의 ORDER BY로 정렬한다" },
    C: { en: "ベクトル検索のインデックスを構築し、近似最近傍探索で上位候補を取得する", ko: "벡터 검색 인덱스를 구축하고, 근사 최근접 이웃 탐색으로 상위 후보를 가져온다" },
    D: { en: "全ユーザーの推薦結果を毎晩バッチで計算し、キャッシュから返す", ko: "전체 사용자의 추천 결과를 매일 밤 배치로 계산해, 캐시에서 반환한다" }
  },
  explanation: {
    A: { en: "全件との厳密な距離計算は計算量が大きすぎ、数十ミリ秒の要件を満たせません。", ko: "전체 건과의 엄밀한 거리 계산은 계산량이 너무 커서, 수십 밀리초 요건을 충족할 수 없습니다." },
    B: { en: "ベクトルの類似度計算に最適化されておらず、この規模では応答時間の要件を満たせません。", ko: "벡터 유사도 계산에 최적화되어 있지 않아, 이 규모에서는 응답 시간 요건을 충족할 수 없습니다." },
    C: { en: "正解です。大規模なベクトル集合に対して、近似的な手法で高速に上位の近傍を取得する用途に設計された仕組みです。", ko: "정답입니다. 대규모 벡터 집합에 대해 근사적인 기법으로 고속으로 상위 근방을 가져오는 용도로 설계된 구조입니다." },
    D: { en: "実行時のコンテキストを反映できず、新規ユーザーや直近の行動変化にも対応できません。", ko: "실행 시의 컨텍스트를 반영할 수 없고, 신규 사용자나 최근 행동 변화에도 대응할 수 없습니다." }
  },
  explanationAll: {
    en: "数千万規模のベクトル集合から低レイテンシで上位の近傍を取得するには、近似最近傍探索のインデックスを用いるのが定石です。厳密解をわずかに犠牲にする代わりに、探索空間を絞り込むことで大幅な高速化を実現します。Google Cloud では、Google Research が開発した ScaNN アルゴリズムに基づく Vector Search がこの用途のマネージド サービスにあたります。全件との厳密な距離計算やリレーショナル データベースでの並べ替えは、この規模とレイテンシ要件では成立しません。",
    ko: "수천만 규모의 벡터 집합에서 저지연으로 상위 근방을 가져오려면, 근사 최근접 이웃 탐색 인덱스를 사용하는 것이 정석입니다. 엄밀해를 약간 희생하는 대신 탐색 공간을 좁혀 대폭적인 고속화를 실현합니다. Google Cloud에서는 Google Research가 개발한 ScaNN 알고리즘에 기반한 Vector Search가 이 용도의 관리형 서비스에 해당합니다. 전체 건과의 엄밀한 거리 계산이나 관계형 데이터베이스에서의 정렬은 이 규모와 지연 요건에서는 성립하지 않습니다."
  },
  refs: [],
  keywords: [
    ["アイテム数は 5,000 万件", "전수 비교는 계산량 폭발", "A(전체 내적)·B(RDB 정렬)"],
    ["上位 100 件を数十ミリ秒", "저지연 상위 k 근방 = ANN 인덱스", ""],
    ["リクエストごと(実行時のコンテキスト)", "사전 계산 캐시는 신규 사용자·최근 행동 반영 불가", "D(매일 밤 배치)"],
    ["ベクトル検索のインデックス / 近似最近傍探索", "Vector Search(ScaNN), 정확도를 약간 양보해 대폭 고속화", "C 정답"]
  ],
  keywordNote: "“대량 벡터 + 상위 k + 수십 ms”는 ANN 인덱스의 정의 그대로입니다. “매일 밤 배치 + 캐시”는 또 나온 “미리 계산” 함정입니다(3세트 Q4·2세트 Q30).",
  whyWrong: "",
  whyRight: "<p><mark>근사 최근접 이웃(ANN, Approximate Nearest Neighbor) 탐색</mark>은 모든 벡터와 거리를 재지 않고, 미리 만든 <b>인덱스</b>로 가까울 법한 영역만 뒤져 상위 k개를 찾는 방법입니다. 정확도(재현율)를 조금 양보하고 속도를 수백~수천 배 얻습니다.</p><pre><code>방식                      5,000만 건에서 상위 100\n전수 비교(A·B)              매 요청 5,000만 번 거리 계산 → 초 단위\nANN 인덱스(C, Vector Search) 클러스터·트리로 후보 영역만 탐색 → 수 ms~수십 ms\n\n흐름: BigQuery 임베딩 → Cloud Storage로 내보내기 → Vector Search 인덱스 빌드\n      → 인덱스 엔드포인트에 배포 → 요청 시 사용자 벡터로 상위 100 조회\n      (스트리밍 갱신으로 새 아이템을 바로 반영 가능)</code></pre><p>Vector Search(옛 Vertex AI Vector Search)는 Google Research의 <b>ScaNN</b> 알고리즘 기반 관리형 서비스입니다. 대량·저지연 온라인 조회는 Vector Search, BigQuery 안에서 분석·배치로 유사 검색은 <code>VECTOR_SEARCH</code> + 벡터 인덱스(2세트 Q2)로 나눕니다. 추천은 보통 “후보 생성(ANN, 수백 건) → 순위 매기기(정밀 모델)”의 2단계로 구성합니다.</p>",
  others: {
    A: "요청마다 5,000만 건 전부와 내적을 계산하면 계산량이 너무 커서 수십 ms에 끝나지 않습니다(정확하지만 느림).",
    B: "관계형 DB의 ORDER BY는 벡터 유사도 계산에 최적화되어 있지 않아, 결국 전수 계산 + 정렬이라 이 규모에서 응답 시간을 못 맞춥니다.",
    D: "매일 밤 미리 계산한 캐시는 요청 시점의 맥락·신규 사용자·최근 행동을 반영하지 못합니다(“미리 계산” 함정)."
  },
  rules: [
    ["수천만 벡터에서 요청마다 상위 k를 수십 ms(추천 후보·RAG 검색)", "Vector Search 인덱스 + ANN(ScaNN)"],
    ["BigQuery 안에서 분석·배치 의미 검색", "VECTOR_SEARCH + 벡터 인덱스(2세트 Q2)"],
    ["추천 시스템 구성", "후보 생성(ANN) → 순위 매기기(정밀 모델) 2단계"],
    ["전수 내적·RDB ORDER BY·매일 밤 캐시", "지연 초과·실행 시 맥락 반영 불가(오답)"]
  ],
  oneLine: "수천만 건 임베딩에서 요청마다 상위 100건을 수십 ms로 가져오려면, Vector Search 인덱스를 만들어 근사 최근접 이웃(ANN) 탐색으로 조회한다.",
  tip: "“厳密 vs 近似”: 정확한 전수 탐색은 소량·배치용, 대량·저지연은 근사(ANN). Vector Search = 온라인 서빙, BigQuery VECTOR_SEARCH = 분석. 일본어: 近似最近傍探索 = 근사 최근접 이웃 탐색, ベクトル検索 = 벡터 검색(Vector Search), 内積 = 내적, 候補生成 = 후보 생성, 厳密解 = 엄밀해, 探索空間 = 탐색 공간."
},
{
  id: 326,
  title: "신모델을 실제 프로덕션 트래픽으로 검증하되 예측은 사용자에게 절대 반환 금지 → 섀도 배포(요청 복제·결과는 기록만)",
  added: "2026-12-09",
  tags: ["섀도 배포", "미러링", "롤아웃 전략", "카나리", "트래픽 분할", "Agent Platform Inference"],
  mine: "B",
  correct: "B",
  section: "4.1",
  freq: "high",
  freqNote: "시험 가이드 4.1의 “모델 롤아웃 전략(A/B 테스트·카나리 등)”에 직접 해당해 CLAUDE.md 기준 high(Model Registry·롤아웃)입니다. <b>“사용자에게 결과 반환 금지 + 실제 트래픽” → 섀도, “소량 반환 허용” → 카나리</b>를 가져가면 됩니다.",
  question: {
    en: "Agent Platform Inference のオンライン エンドポイントで提供しているモデルを新しいバージョンへ入れ替える前に、実際の本番トラフィックで挙動を確認したいと考えています。ただし新モデルの予測結果をユーザーに返すことは一切許可されていません。最も適した手法はどれですか。",
    ko: "Agent Platform Inference의 온라인 엔드포인트에서 제공하고 있는 모델을 새 버전으로 교체하기 전에, 실제 프로덕션 트래픽으로 동작을 확인하고 싶습니다. 단, 새 모델의 예측 결과를 사용자에게 반환하는 것은 일절 허용되지 않습니다. 가장 적합한 기법은 무엇입니까?"
  },
  options: {
    A: { en: "本番トラフィックの 1% を新モデルへ振り分け、残りは現行モデルで処理して結果を返す", ko: "프로덕션 트래픽의 1%를 새 모델로 배분하고, 나머지는 현행 모델로 처리해 결과를 반환한다" },
    B: { en: "本番リクエストを新モデルにも複製して送り、結果は記録するだけで返さない", ko: "프로덕션 요청을 새 모델에도 복제해 보내고, 결과는 기록만 하고 반환하지 않는다" },
    C: { en: "過去のログを使ってオフラインで新モデルを評価する", ko: "과거 로그를 사용해 오프라인으로 새 모델을 평가한다" },
    D: { en: "新モデルを本番へ全面的に切り替え、問題があれば戻す", ko: "새 모델을 프로덕션으로 전면 전환하고, 문제가 있으면 되돌린다" }
  },
  explanation: {
    A: { en: "少量とはいえ新モデルの結果がユーザーに返るため、一切許可されていないという制約に反します。", ko: "소량이라고는 해도 새 모델의 결과가 사용자에게 반환되므로, 일절 허용되지 않는다는 제약에 반합니다." },
    B: { en: "正解です。実トラフィックでの挙動を観測しつつ、ユーザーへの応答には影響を与えないシャドー デプロイの構成です。", ko: "정답입니다. 실제 트래픽에서의 동작을 관측하면서, 사용자에 대한 응답에는 영향을 주지 않는 섀도 배포 구성입니다." },
    C: { en: "有用な検証ですが、実際の本番トラフィックでの挙動やレイテンシを観測することにはなりません。", ko: "유용한 검증이지만, 실제 프로덕션 트래픽에서의 동작이나 지연 시간을 관측하는 것은 되지 않습니다." },
    D: { en: "全ユーザーに新モデルの結果が返ることになり、制約に真っ向から反します。", ko: "모든 사용자에게 새 모델의 결과가 반환되게 되어, 제약에 정면으로 반합니다." }
  },
  explanationAll: {
    en: "シャドー デプロイ（ミラーリング）は、本番のリクエストを新しいモデルにも複製して送り、その予測結果を記録するだけでユーザーへの応答には使わない手法です。実際の入力分布に対する挙動、レイテンシ、エラー率を、ユーザーへの影響ゼロで観測できます。Agent Platform Inference のエンドポイント自体は、デプロイしたモデル間でトラフィックの割合を指定する機能しか備えないため、実装にはロード バランサのリクエスト ミラーリングや呼び出し側での複製を用います。トラフィックの割り当ては少量でも結果がユーザーに返るため、本問の制約下では使えません。",
    ko: "섀도 배포(미러링)는 프로덕션 요청을 새 모델에도 복제해 보내고, 그 예측 결과를 기록만 할 뿐 사용자에 대한 응답에는 사용하지 않는 기법입니다. 실제 입력 분포에 대한 동작, 지연 시간, 오류율을 사용자 영향 제로로 관측할 수 있습니다. Agent Platform Inference의 엔드포인트 자체는 배포한 모델 간에 트래픽 비율을 지정하는 기능만 갖추고 있으므로, 구현에는 로드 밸런서의 요청 미러링이나 호출 측에서의 복제를 사용합니다. 트래픽 할당은 소량이라도 결과가 사용자에게 반환되므로, 이 문제의 제약하에서는 사용할 수 없습니다."
  },
  refs: [],
  keywords: [
    ["実際の本番トラフィックで挙動を確認", "오프라인 평가로는 부족", "C(과거 로그 오프라인 평가)"],
    ["予測結果をユーザーに返すことは一切許可されていません", "소량이라도 반환되면 위반", "A(1% 카나리)·D(전면 전환)"],
    ["複製して送り、結果は記録するだけ", "섀도 배포(미러링): 응답은 현행 모델만", "B 정답"]
  ],
  keywordNote: "“一切”가 결정타입니다. 카나리(1%)도 일부 사용자에게는 새 모델 결과가 가므로 탈락합니다. “실제 트래픽” 조건이 오프라인 평가를 지웁니다.",
  whyWrong: "",
  whyRight: "<p><mark>섀도 배포(shadow deployment, 미러링)</mark>는 프로덕션 요청을 현행 모델과 새 모델 <b>양쪽에 복제</b>해 보내고, 사용자에게는 현행 모델 결과만 돌려주며 새 모델 결과는 <b>로그로만 기록</b>하는 방식입니다.</p><pre><code>전략         새 모델 결과가 사용자에게?   실제 트래픽?   용도\n오프라인 평가   ✕                         ✕(과거 로그)   사전 검증\n섀도(미러링)    ✕                         ○             무위험 관측(동작·지연·오류율)\n카나리         ○(소량, 1%→확대)           ○             점진 출시\nA/B 테스트     ○(고정 비율)               ○             비즈니스 지표 비교\n전면 전환      ○(전원)                    ○             —</code></pre><p>주의: Agent Platform Inference(옛 Vertex AI Prediction) 엔드포인트의 기능은 배포 모델 간 <b>트래픽 분할(비율)</b>뿐이라 섀도를 직접 지원하지 않습니다. 로드 밸런서의 요청 미러링이나 호출 측(애플리케이션)에서 두 엔드포인트로 복제해 구현합니다. 섀도로 문제가 없으면 다음 단계로 카나리 → 전면 전환을 진행합니다.</p>",
  others: {
    A: "1% 카나리도 그 1%의 사용자에게는 새 모델 결과가 반환되므로 “일절 허용하지 않음” 제약에 반합니다. 반환이 허용될 때의 다음 단계입니다.",
    C: "오프라인 평가는 유용하지만 과거 데이터라 실제 프로덕션 트래픽의 입력 분포·지연 시간·오류율을 관측하지 못합니다.",
    D: "전면 전환 후 롤백은 모든 사용자에게 새 모델 결과가 가므로 제약에 정면으로 반합니다."
  },
  rules: [
    ["실제 트래픽으로 검증 + 새 모델 결과 반환 일절 금지", "섀도 배포(요청 복제, 결과는 기록만)"],
    ["소량 사용자에게 반환 허용 + 점진 확대", "카나리(트래픽 분할 소량→확대)"],
    ["두 버전의 지표를 고정 비율로 비교", "A/B 테스트(트래픽 분할)"],
    ["Agent Platform 엔드포인트로 섀도 구현", "트래픽 분할로는 불가 → LB 미러링·호출 측 복제"]
  ],
  oneLine: "새 모델 결과를 사용자에게 한 건도 돌려주면 안 되는데 실제 트래픽으로 검증하려면, 요청을 복제해 새 모델에 보내고 결과는 기록만 하는 섀도 배포를 쓴다.",
  tip: "롤아웃 사다리: 오프라인 평가 → 섀도(반환 0) → 카나리(소량 반환) → 전면. 엔드포인트 트래픽 분할은 “반환하는” 전략(카나리·A/B)용. 일본어: シャドー デプロイ = 섀도 배포, ミラーリング = 미러링, 複製 = 복제, 振り分け = 배분, 全面的に切り替え = 전면 전환."
},
{
  id: 327,
  title: "결정적 모델에 같은 입력이 반복 요청 → 입력을 키로 예측 결과 캐시(히트 시 추론 생략), 모델 갱신 시 캐시 무효화",
  added: "2026-12-09",
  tags: ["예측 캐시", "결정적 모델", "서빙 비용", "지연 시간", "캐시 무효화"],
  mine: "D",
  correct: "D",
  section: "4.2",
  freq: "mid",
  freqNote: "시험 가이드 4.2(프로덕션 서빙용 최적화)에 속하지만 특정 서비스가 아니라 일반 설계 원칙이라 mid로 봤습니다. <b>“같은 입력 반복 + 결정적” → 결과 캐시로 추론 횟수 자체를 줄인다</b>만 가져가면 됩니다.",
  question: {
    en: "推論エンドポイントに同一の入力が繰り返し送られてくることが分かりました。モデルは決定的で、同じ入力には常に同じ結果を返します。コストとレイテンシを改善する対策として最も適したものはどれですか。",
    ko: "추론 엔드포인트에 동일한 입력이 반복해서 보내지고 있다는 것을 알았습니다. 모델은 결정적이어서, 같은 입력에는 항상 같은 결과를 반환합니다. 비용과 지연 시간을 개선하는 대책으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "レプリカ数を増やして処理能力を高める", ko: "레플리카 수를 늘려 처리 능력을 높인다" },
    B: { en: "モデルをより少ないパラメータ数で再トレーニングし、1 件あたりの予測を高速化する", ko: "모델을 더 적은 파라미터 수로 재학습해, 1건당 예측을 고속화한다" },
    C: { en: "リクエストのタイムアウトを短く設定する", ko: "요청의 타임아웃을 짧게 설정한다" },
    D: { en: "入力をキーとして予測結果をキャッシュし、ヒットした場合は推論を省略する", ko: "입력을 키로 하여 예측 결과를 캐시하고, 히트한 경우에는 추론을 생략한다" }
  },
  explanation: {
    A: { en: "同じ計算を繰り返す構造は変わらないため、コストはむしろ増加します。", ko: "같은 계산을 반복하는 구조는 바뀌지 않으므로, 비용은 오히려 증가합니다." },
    B: { en: "モデルの軽量化は 1 件あたりのコストを下げますが、同じ入力に対する推論を何度も実行する構造は変わらず、本問の重複リクエストという原因には対処できません。", ko: "모델의 경량화는 1건당 비용을 낮추지만, 같은 입력에 대한 추론을 몇 번이고 실행하는 구조는 바뀌지 않아, 이 문제의 중복 요청이라는 원인에는 대처할 수 없습니다." },
    C: { en: "処理時間そのものは変わらず、失敗が増えるだけです。", ko: "처리 시간 자체는 바뀌지 않고, 실패가 늘어날 뿐입니다." },
    D: { en: "正解です。決定的なモデルであれば同じ入力の結果を再利用でき、推論の実行回数そのものを減らせます。", ko: "정답입니다. 결정적인 모델이라면 같은 입력의 결과를 재사용할 수 있어, 추론의 실행 횟수 자체를 줄일 수 있습니다." }
  },
  explanationAll: {
    en: "同じ入力に対して常に同じ結果を返す決定的なモデルでは、入力をキーとして予測結果をキャッシュすることで、重複するリクエストに対する推論の実行を省略できます。キャッシュ ヒット時は計算コストが不要になり応答も高速になります。モデルの更新時にキャッシュを無効化する仕組みを併せて設計する必要があります。",
    ko: "같은 입력에 대해 항상 같은 결과를 반환하는 결정적인 모델에서는, 입력을 키로 하여 예측 결과를 캐시함으로써 중복되는 요청에 대한 추론 실행을 생략할 수 있습니다. 캐시 히트 시에는 계산 비용이 필요 없어지고 응답도 빨라집니다. 모델 갱신 시에 캐시를 무효화하는 구조를 함께 설계할 필요가 있습니다."
  },
  refs: [],
  keywords: [
    ["同一の入力が繰り返し送られてくる", "원인 = 중복 요청(같은 계산 반복)", "A(레플리카↑)·B(경량화): 반복 구조 그대로"],
    ["モデルは決定的", "같은 입력 → 같은 결과라 재사용 가능", "D 정답의 전제"],
    ["コストとレイテンシを改善", "둘 다 개선 = 계산 자체를 생략", "C(타임아웃 단축: 실패만 증가)"]
  ],
  keywordNote: "원인(중복 요청)에 직접 대응하는 보기를 고릅니다. 레플리카·경량화는 “1건 처리”를 개선할 뿐 반복 횟수는 그대로입니다. “決定的”이 캐시를 허용하는 조건입니다.",
  whyWrong: "",
  whyRight: "<p>모델이 <mark>결정적(deterministic)</mark>이면 같은 입력의 결과는 언제나 같으므로, <b>입력을 키로 예측 결과를 캐시</b>해 두면 중복 요청에서는 추론을 아예 실행하지 않아도 됩니다. 계산 비용이 0이 되고 응답도 캐시 조회 시간만큼으로 빨라집니다.</p><pre><code>요청 → 입력 해시로 캐시 조회(예: Memorystore)\n  ├ 히트  → 저장된 예측 반환(추론 생략: 비용↓·지연↓)\n  └ 미스  → 엔드포인트 추론 → 결과 저장 → 반환\n모델 갱신 시 → 캐시 무효화(키에 모델 버전 포함 등)</code></pre><p>대책 비교: 레플리카 증가는 처리량 대책이라 같은 계산을 더 많은 머신으로 반복(비용↑), 경량화는 1건당 비용만 낮춤. 원인이 “반복”이면 <b>횟수 자체를 줄이는</b> 대책이 정답입니다. 생성 AI의 컨텍스트 캐시(Q4)도 반복 입력을 재사용한다는 점에서 같은 발상입니다.</p>",
  others: {
    A: "레플리카 증가는 처리량 대책입니다. 같은 계산을 반복하는 구조는 그대로라 비용은 오히려 늘어납니다.",
    B: "경량화는 1건당 비용·지연을 낮추지만 중복 추론 횟수는 그대로라 원인(중복 요청)에 대처하지 못합니다. 재학습 비용과 정확도 저하 위험도 있습니다.",
    C: "타임아웃 단축은 처리 시간을 바꾸지 않고 실패만 늘립니다."
  },
  rules: [
    ["같은 입력이 반복 + 결정적 모델", "입력을 키로 예측 결과 캐시(히트 시 추론 생략)"],
    ["캐시 설계 시 주의", "모델 갱신 시 캐시 무효화(키에 모델 버전)"],
    ["처리량 부족·대기열 발생", "레플리카·자동 스케일링(4.2)"],
    ["1건당 추론이 느림", "양자화·증류·경량화(Q34)"]
  ],
  oneLine: "결정적 모델에 같은 입력이 반복되면, 입력을 키로 예측 결과를 캐시해 추론 횟수 자체를 줄인다(모델 갱신 시 무효화).",
  tip: "원인별 대책: 반복 → 캐시, 처리량 → 스케일 아웃, 1건이 느림 → 경량화·GPU, 거리 → 가까운 리전. 일본어: 決定的 = 결정적, キャッシュ ヒット = 캐시 히트, 無効化 = 무효화, 重複 = 중복, レプリカ = 레플리카."
},
{
  id: 328,
  title: "모델 아티팩트·추론 작업의 중간 데이터·결과를 자사 관리 키로 암호화(Google 관리 기본 키 불가) → CMEK(Cloud KMS 키 지정)",
  added: "2026-12-09",
  tags: ["CMEK", "Cloud KMS", "저장 데이터 암호화", "보안", "컴플라이언스"],
  mine: "A",
  correct: "A",
  section: "4.2",
  freq: "high",
  freqNote: "모든 Professional 시험에 반복되는 보안 기본 문제이고, 금융·의료 규제 요건으로 Agent Platform 리소스(모델·엔드포인트·작업) 암호화를 묻는 형태로 나옵니다. <b>“자사가 관리하는 키” → CMEK</b>를 가져가면 됩니다.",
  question: {
    en: "金融機関のポリシーにより、モデルの成果物と、推論ジョブが保存する中間データや結果は、自社が管理する鍵で暗号化されている必要があります。Google が管理する既定の鍵では要件を満たしません。最も適した構成はどれですか。",
    ko: "금융 기관의 정책에 따라, 모델의 산출물과 추론 작업이 저장하는 중간 데이터나 결과는 자사가 관리하는 키로 암호화되어 있어야 합니다. Google이 관리하는 기본 키로는 요건을 충족하지 않습니다. 가장 적합한 구성은 무엇입니까?"
  },
  options: {
    A: { en: "顧客管理の暗号鍵（CMEK）を構成し、対象リソースの暗号化に使用する", ko: "고객 관리 암호화 키(CMEK)를 구성하고, 대상 리소스의 암호화에 사용한다" },
    B: { en: "既定の Google 管理鍵をそのまま使い、追加でアクセス ログを有効にする", ko: "기본 Google 관리 키를 그대로 사용하고, 추가로 액세스 로그를 활성화한다" },
    C: { en: "データを保存する前にアプリケーション側で圧縮する", ko: "데이터를 저장하기 전에 애플리케이션 측에서 압축한다" },
    D: { en: "リソースへのアクセスを IAM で制限し、暗号化は行わない", ko: "리소스에 대한 액세스를 IAM으로 제한하고, 암호화는 하지 않는다" }
  },
  explanation: {
    A: { en: "正解です。自社が鍵の作成・ローテーション・無効化を管理でき、Google 管理の既定鍵では満たせない要件に対応できます。", ko: "정답입니다. 자사가 키의 생성·로테이션·비활성화를 관리할 수 있어, Google 관리 기본 키로는 충족할 수 없는 요건에 대응할 수 있습니다." },
    B: { en: "ログの有効化は監査の手段であり、自社が鍵を管理するという要件を満たしません。", ko: "로그 활성화는 감사의 수단이며, 자사가 키를 관리한다는 요건을 충족하지 않습니다." },
    C: { en: "圧縮は容量を減らす処理で、暗号化とは目的も効果も異なります。", ko: "압축은 용량을 줄이는 처리로, 암호화와는 목적도 효과도 다릅니다." },
    D: { en: "アクセス制御は必要ですが、暗号鍵の管理に関する要件を置き換えるものではありません。", ko: "액세스 제어는 필요하지만, 암호화 키 관리에 관한 요건을 대체하는 것은 아닙니다." }
  },
  explanationAll: {
    en: "既定では Google が管理する鍵で保存時の暗号化が行われますが、鍵そのものを自社で管理する必要がある場合は顧客管理の暗号鍵（CMEK）を構成します。Cloud KMS 上の鍵を指定することで、鍵のローテーションや無効化を自社の統制下に置けます。なお CMEK が対象とするのは保存時のデータであり、処理中にメモリ上にあるデータは対象外である点に注意が必要です。ログやアクセス制御は補完的な統制であり、鍵の管理主体に関する要件を満たすものではありません。",
    ko: "기본적으로는 Google이 관리하는 키로 저장 시 암호화가 이루어지지만, 키 자체를 자사에서 관리해야 하는 경우에는 고객 관리 암호화 키(CMEK)를 구성합니다. Cloud KMS상의 키를 지정함으로써 키의 로테이션이나 비활성화를 자사의 통제하에 둘 수 있습니다. 또한 CMEK가 대상으로 하는 것은 저장 시의 데이터이며, 처리 중에 메모리상에 있는 데이터는 대상 외라는 점에 주의가 필요합니다. 로그나 액세스 제어는 보완적인 통제이며, 키의 관리 주체에 관한 요건을 충족하는 것은 아닙니다."
  },
  refs: [],
  keywords: [
    ["自社が管理する鍵で暗号化", "키 관리 주체가 고객 = CMEK", "A 정답"],
    ["Google が管理する既定の鍵では要件を満たしません", "기본 암호화(Google 관리 키) 유지 보기 탈락", "B(기본 키 + 액세스 로그)"],
    ["暗号化されている必要", "로그·IAM·압축은 암호화가 아님", "C(압축)·D(IAM만, 암호화 없음)"]
  ],
  keywordNote: "요건의 주어가 “鍵の管理主体”입니다. 로그(감사)·IAM(접근 제어)는 보완 통제일 뿐 키 관리 요건을 대체하지 못합니다.",
  whyWrong: "",
  whyRight: "<p>Google Cloud는 기본적으로 모든 저장 데이터를 <b>Google 관리 키</b>로 암호화합니다. 규제상 키를 자사가 통제해야 하면 <mark>CMEK(Customer-Managed Encryption Keys, 고객 관리 암호화 키)</mark>를 씁니다. Cloud KMS(Key Management Service)에 키를 만들고, Agent Platform 리소스(모델, 엔드포인트, 학습·배치 추론 작업 등)를 만들 때 그 키를 지정합니다.</p><pre><code>암호화 방식        키 관리 주체   할 수 있는 것\nGoogle 관리 키(기본) Google        설정 불필요\nCMEK              고객(Cloud KMS) 생성·로테이션·비활성화·폐기(→ 데이터 접근 차단)\n\n주의: CMEK 대상은 저장 시 데이터(at rest). 처리 중 메모리상 데이터는 대상 외\n      Agent Platform 서비스 에이전트에 키 사용 권한(암호화/복호화 역할) 부여 필요</code></pre><p>로그·IAM은 “누가 접근했나/할 수 있나”를 다루는 보완 통제이고, “어떤 키로 암호화되나”라는 요건과는 별개입니다.</p>",
  others: {
    B: "액세스 로그는 감사 수단입니다. Google 관리 기본 키를 그대로 쓰므로 “자사 관리 키” 요건을 충족하지 못합니다.",
    C: "압축은 용량을 줄이는 처리로 암호화가 아닙니다.",
    D: "IAM 접근 제한은 필요하지만 암호화 키 관리 요건을 대체하지 못하고, “암호화하지 않음”은 요건에 정면으로 반합니다."
  },
  rules: [
    ["자사가 키를 관리(생성·로테이션·비활성화)해야 함", "CMEK(Cloud KMS 키를 리소스에 지정)"],
    ["특별한 요건 없음", "Google 관리 기본 암호화(설정 불필요)"],
    ["누가 접근했는지 기록 / 접근 제한", "Cloud Audit Logs / IAM(보완 통제, 키 요건 대체 불가)"],
    ["처리 중(메모리) 데이터까지 보호", "CMEK 대상 외 → Confidential Computing 계열"]
  ],
  oneLine: "모델 아티팩트·추론 결과를 자사가 관리하는 키로 암호화해야 하면, Cloud KMS 키로 CMEK를 구성해 대상 리소스에 지정한다.",
  tip: "“自社が管理する鍵” = CMEK, 키를 Google 밖에 두면 EKM(외부 키 관리)으로 한 단계 더. 일본어: 顧客管理の暗号鍵（CMEK） = 고객 관리 암호화 키, 保存時の暗号化 = 저장 데이터 암호화, ローテーション = 로테이션, 無効化 = 비활성화, 成果物 = 아티팩트(산출물)."
},
{
  id: 329,
  title: "부정 탐지 온라인 추론에 “최근 5분 거래 횟수” 특징을 수 초 이내 신선도로 → 스트리밍 수집으로 온라인 스토어 값을 계속 갱신(Pub/Sub → Dataflow 윈도 집계 → 온라인 스토어)",
  added: "2026-12-09",
  guess: true,
  tags: ["Feature Store", "온라인 스토어", "스트리밍 특징", "Pub/Sub", "Dataflow", "특징 신선도"],
  mine: "C",
  correct: "C",
  section: "4.2",
  freq: "high",
  freqNote: "시험 가이드 4.2의 “Feature Store로 특징 관리·서빙”에 해당하고 CLAUDE.md 기준 high(Feature Store·학습-서빙 일관성)입니다. <b>짧은 시간 윈도 특징 + 수 초 신선도 → 스트리밍으로 온라인 스토어 갱신</b>을 가져가면 됩니다.",
  question: {
    en: "Agent Platform Inference のオンライン エンドポイントで提供する不正検知モデルで、「直近 5 分間の取引回数」という特徴量を使います。この特徴量は数秒以内に最新の状態が反映されている必要があります。最も適した構成はどれですか。",
    ko: "Agent Platform Inference의 온라인 엔드포인트에서 제공하는 부정 탐지 모델에서, “최근 5분간의 거래 횟수”라는 특징량을 사용합니다. 이 특징량은 수 초 이내에 최신 상태가 반영되어 있어야 합니다. 가장 적합한 구성은 무엇입니까?"
  },
  options: {
    A: { en: "日次のバッチ処理で直近 5 分間の取引回数を集計し、オンライン ストアへ書き込む", ko: "일별 배치 처리로 최근 5분간의 거래 횟수를 집계해, 온라인 스토어에 기록한다" },
    B: { en: "推論のたびに全取引履歴を集計して特徴量を計算する", ko: "추론할 때마다 전체 거래 이력을 집계해 특징량을 계산한다" },
    C: { en: "ストリーミングで特徴量を取り込み、オンライン ストアの値を継続的に更新する", ko: "스트리밍으로 특징량을 수집하고, 온라인 스토어의 값을 지속적으로 갱신한다" },
    D: { en: "特徴量の値をモデルの重みに埋め込んでおく", ko: "특징량의 값을 모델의 가중치에 포함시켜 둔다" }
  },
  explanation: {
    A: { en: "更新の間隔が長すぎ、直近 5 分間という時間窓の特徴量として意味をなしません。", ko: "갱신 간격이 너무 길어, 최근 5분간이라는 시간 윈도의 특징량으로서 의미가 없습니다." },
    B: { en: "オンライン推論のレイテンシ予算では、大量の履歴をその場で集計する処理は成立しません。", ko: "온라인 추론의 지연 시간 예산으로는, 대량의 이력을 그 자리에서 집계하는 처리는 성립하지 않습니다." },
    C: { en: "正解です。イベントの発生に応じて特徴量を更新し続けることで、推論時に数秒以内の鮮度を保った値を参照できます。", ko: "정답입니다. 이벤트 발생에 따라 특징량을 계속 갱신함으로써, 추론 시에 수 초 이내의 신선도를 유지한 값을 참조할 수 있습니다." },
    D: { en: "実行時に変化する値を静的な重みとして持たせることはできません。", ko: "실행 시에 변화하는 값을 정적인 가중치로 갖게 할 수는 없습니다." }
  },
  explanationAll: {
    en: "時間窓の短い特徴量をオンライン推論で使う場合、更新の頻度が鮮度を決めます。ストリーミングでイベントを取り込み、オンライン ストアの値を継続的に更新する構成にすれば、推論時に最新に近い値を低レイテンシで取得できます。Google Cloud では、取引イベントを Pub/Sub で受け取り、Dataflow のストリーミング パイプラインで時間窓ごとに集計して、低レイテンシで読み出せるオンライン ストアへ書き込む構成が典型です。日次のバッチ更新では鮮度が足りず、推論のたびに全履歴を集計する方式はレイテンシ要件を満たせません。",
    ko: "시간 윈도가 짧은 특징량을 온라인 추론에서 사용하는 경우, 갱신 빈도가 신선도를 결정합니다. 스트리밍으로 이벤트를 수집하고 온라인 스토어의 값을 지속적으로 갱신하는 구성으로 하면, 추론 시에 최신에 가까운 값을 저지연으로 가져올 수 있습니다. Google Cloud에서는 거래 이벤트를 Pub/Sub로 받고, Dataflow의 스트리밍 파이프라인에서 시간 윈도마다 집계해, 저지연으로 읽어낼 수 있는 온라인 스토어에 기록하는 구성이 전형적입니다. 일별 배치 갱신으로는 신선도가 부족하고, 추론할 때마다 전체 이력을 집계하는 방식은 지연 시간 요건을 충족할 수 없습니다."
  },
  refs: [],
  keywords: [
    ["直近 5 分間の取引回数", "짧은 시간 윈도 집계 특징", "A(일별 배치: 갱신 간격이 윈도보다 김)"],
    ["数秒以内に最新の状態が反映", "신선도 = 갱신 빈도 → 이벤트마다 갱신(스트리밍)", "C 정답"],
    ["オンライン エンドポイント", "지연 시간 예산 안에서 대량 집계 불가", "B(추론마다 전체 이력 집계)"],
    ["特徴量の値をモデルの重みに", "실행 시 변하는 값은 가중치에 못 넣음", "D"]
  ],
  keywordNote: "“신선도(数秒)”와 “지연(オンライン)” 두 조건을 동시에 만족해야 합니다. 배치는 신선도, 요청 시 전체 집계는 지연에서 탈락. 미리 스트리밍으로 집계해 두고 추론 때는 읽기만 하는 구조가 답입니다.",
  whyWrong: "",
  whyRight: "<p>짧은 시간 윈도 특징의 신선도는 <b>갱신 빈도</b>가 결정합니다. 이벤트가 올 때마다 집계를 갱신해 <mark>온라인 스토어</mark>에 써 두면, 추론 시에는 키(카드·사용자 ID)로 <b>읽기만</b> 하므로 신선도(수 초)와 지연(ms)을 모두 만족합니다.</p><pre><code>거래 이벤트 → Pub/Sub → Dataflow 스트리밍(5분 슬라이딩 윈도로 카드별 거래 수 집계)\n           → 온라인 스토어(Feature Store 온라인 서빙 / Bigtable 등) 지속 갱신\n추론 요청 → 엔드포인트가 카드 ID로 최신 특징 조회(ms) → 예측\n\n일별 배치(A)       : 지연 OK, 신선도 ✕(최대 하루 늦음)\n요청 시 전체 집계(B): 신선도 OK, 지연 ✕(대량 스캔)\n스트리밍 갱신(C)    : 둘 다 OK</code></pre><p>Feature Store(옛 Vertex AI Feature Store)는 BigQuery 원천에서 온라인 스토어로 동기화하는 구조가 기본이라, 수 초 신선도가 필요하면 스트리밍 파이프라인으로 값을 직접 갱신(또는 BigQuery 스트리밍 + 연속 동기화)합니다. 같은 집계 로직을 학습 데이터 생성에도 써야 학습-서빙 스큐가 생기지 않습니다.</p>",
  others: {
    A: "일별 배치는 갱신 간격(하루)이 윈도(5분)보다 훨씬 길어, “최근 5분” 특징으로 의미가 없습니다.",
    B: "추론마다 전체 거래 이력을 집계하면 온라인 지연 예산을 넘습니다(Q9·Q28의 “요청마다 BigQuery 쿼리”와 같은 오답).",
    D: "실행 시 변하는 값을 정적인 모델 가중치에 넣을 수 없습니다."
  },
  rules: [
    ["짧은 시간 윈도 특징 + 수 초 신선도 + 온라인 추론", "스트리밍(Pub/Sub → Dataflow 윈도 집계) → 온라인 스토어 지속 갱신"],
    ["신선도 요건이 느슨(일·시간 단위)", "배치 집계 → Feature Store 정기 동기화"],
    ["추론 시 특징 조회", "온라인 스토어에서 키로 읽기만(요청 시 대량 집계 ✕)"],
    ["학습-서빙 일관성", "학습 데이터도 같은 집계 로직으로 생성"]
  ],
  oneLine: "“최근 5분 거래 수”처럼 짧은 윈도 특징을 수 초 신선도로 온라인 추론에 쓰려면, 스트리밍으로 집계해 온라인 스토어 값을 계속 갱신하고 추론 때는 읽기만 한다.",
  tip: "신선도는 갱신 빈도, 지연은 추론 시 작업량. 둘 다 만족 = “미리 스트리밍 집계 + 추론 시 조회”. 일본어: 時間窓 = 시간 윈도, 鮮度 = 신선도, オンライン ストア = 온라인 스토어, 継続的に更新 = 지속 갱신, 不正検知 = 부정 탐지, 取り込み = 수집."
},
{
  id: 330,
  title: "BigQuery 입력 1,000만 건 배치 추론이 8시간 걸려 마감 초과(행은 독립) → 작업의 머신(컴퓨팅 노드) 수를 늘려 병렬화",
  added: "2026-12-09",
  tags: ["배치 추론", "병렬화", "컴퓨팅 노드", "수평 확장", "Agent Platform Inference"],
  mine: "D",
  correct: "D",
  section: "4.1",
  freq: "high",
  freqNote: "시험 가이드 4.1의 배치 추론 배포에 해당하고 CLAUDE.md 기준 high(엔드포인트 배포·확장, 배치/온라인)입니다. <b>행이 독립 + 배치가 느림 → 노드 수를 늘려 수평 병렬화</b>를 가져가면 됩니다.",
  question: {
    en: "BigQuery のテーブルを入力とする 1,000 万件の Agent Platform Inference のバッチ推論ジョブに 8 時間かかっており、業務の締め切りに間に合いません。入力データは独立した行の集まりです。最も効果的な短縮策はどれですか。",
    ko: "BigQuery 테이블을 입력으로 하는 1,000만 건의 Agent Platform Inference 배치 추론 작업에 8시간이 걸려, 업무 마감에 맞추지 못하고 있습니다. 입력 데이터는 독립적인 행의 모음입니다. 가장 효과적인 단축 방안은 무엇입니까?"
  },
  options: {
    A: { en: "オンライン推論のエンドポイントへ 1 件ずつ送るよう変更する", ko: "온라인 추론 엔드포인트로 1건씩 보내도록 변경한다" },
    B: { en: "入力データの件数を減らして処理対象を絞る", ko: "입력 데이터의 건수를 줄여 처리 대상을 좁힌다" },
    C: { en: "ジョブのタイムアウトを 8 時間より長く設定する", ko: "작업의 타임아웃을 8시간보다 길게 설정한다" },
    D: { en: "ジョブに割り当てるマシンの数を増やし、処理を並列化する", ko: "작업에 할당하는 머신의 수를 늘려, 처리를 병렬화한다" }
  },
  explanation: {
    A: { en: "逐次の呼び出しに変えると、この規模ではむしろ時間もコストも増大します。", ko: "순차 호출로 바꾸면, 이 규모에서는 오히려 시간도 비용도 증대합니다." },
    B: { en: "業務要件である対象範囲を削ることになり、問題の解決ではありません。", ko: "업무 요건인 대상 범위를 깎는 것이 되어, 문제의 해결이 아닙니다." },
    C: { en: "失敗を避けられるだけで、締め切りに間に合わせるという目的は果たせません。", ko: "실패를 피할 수 있을 뿐, 마감에 맞춘다는 목적은 달성할 수 없습니다." },
    D: { en: "正解です。行どうしに依存関係がないため、処理を担うマシンを増やせばほぼ比例して実行時間を短縮できます。", ko: "정답입니다. 행끼리 의존 관계가 없으므로, 처리를 담당하는 머신을 늘리면 거의 비례해서 실행 시간을 단축할 수 있습니다." }
  },
  explanationAll: {
    en: "バッチ推論は行ごとに独立した処理であるため、典型的な並列処理として水平にスケールできます。Agent Platform Inference のバッチ推論ジョブではマシンタイプとコンピューティング ノードの数を指定でき、BigQuery や JSON Lines のような分割可能な入力は各レプリカへ振り分けられるため、ノード数を増やすほどスループットが線形に近い形で向上します（CSV は自動で分割されないため大量処理には向きません）。オンライン推論への切り替えは大量処理には不向きで、対象件数の削減やタイムアウトの延長は要件を満たしません。",
    ko: "배치 추론은 행마다 독립적인 처리이므로, 전형적인 병렬 처리로서 수평으로 확장할 수 있습니다. Agent Platform Inference의 배치 추론 작업에서는 머신 유형과 컴퓨팅 노드 수를 지정할 수 있고, BigQuery나 JSON Lines 같은 분할 가능한 입력은 각 레플리카로 배분되므로, 노드 수를 늘릴수록 처리량이 선형에 가까운 형태로 향상됩니다(CSV는 자동으로 분할되지 않으므로 대량 처리에는 적합하지 않습니다). 온라인 추론으로의 전환은 대량 처리에 부적합하고, 대상 건수 삭감이나 타임아웃 연장은 요건을 충족하지 않습니다."
  },
  refs: [],
  keywords: [
    ["入力データは独立した行の集まり", "행 간 의존 없음 = 수평 병렬화로 거의 선형 단축", "D 정답"],
    ["締め切りに間に合いません", "실행 시간 자체를 줄여야 함", "C(타임아웃 연장: 실패만 회피)"],
    ["1,000 万件", "대량은 배치가 적합, 1건씩 온라인은 오히려 느림", "A(온라인 1건씩)"],
    ["業務の締め切り", "대상 범위는 업무 요건", "B(건수 삭감)"]
  ],
  keywordNote: "“独立した行”이 병렬화 가능하다는 신호입니다. 마감 문제는 처리량(노드 수)으로 풀고, 요건(대상 범위)·제약(타임아웃)을 바꾸는 보기는 회피일 뿐입니다.",
  whyWrong: "",
  whyRight: "<p>배치 추론은 행마다 독립이라 전형적인 <mark>완전 병렬(embarrassingly parallel)</mark> 작업입니다. Agent Platform Inference 배치 추론 작업(옛 Vertex AI Batch Prediction)은 <b>머신 유형</b>과 <mark>컴퓨팅 노드 수(starting/max replica count)</mark>를 지정할 수 있고, 입력을 노드들에 나눠 처리하므로 노드를 늘리면 처리 시간이 거의 비례해서 줄어듭니다.</p><pre><code>노드 1대   : 1,000만 건 ──────────────── 8시간\n노드 8대   : 125만 건 × 8 병렬 ── 약 1시간(+ 기동 오버헤드)\n\n분할 가능한 입력: BigQuery 테이블, JSON Lines → 레플리카에 자동 배분\nCSV          : 자동 분할 안 됨 → 대량 처리에 부적합</code></pre><p>노드 1대가 무거운 모델로 느리면 머신 유형 상향(GPU 부착)도 함께 검토합니다. 1건당 개선(수직)과 노드 수(수평)는 서로 보완 관계입니다.</p>",
  others: {
    A: "1,000만 건을 온라인 엔드포인트에 1건씩 보내면 호출 오버헤드로 시간·비용이 오히려 늘고, 엔드포인트 상시 과금도 생깁니다.",
    B: "대상 건수 삭감은 업무 요건(대상 범위)을 깎는 것이라 해결이 아닙니다.",
    C: "타임아웃 연장은 작업 실패를 피할 뿐, 8시간이라는 실행 시간은 그대로라 마감에 맞추지 못합니다."
  },
  rules: [
    ["배치 추론이 느림 + 행이 독립", "컴퓨팅 노드(레플리카) 수 증가로 수평 병렬화"],
    ["1건당 추론이 무거움(대형 모델)", "머신 유형 상향·GPU(수직), 노드 수와 병행"],
    ["대량 입력 형식", "BigQuery·JSON Lines(분할 가능), CSV는 자동 분할 ✕"],
    ["1건씩 온라인·건수 삭감·타임아웃 연장", "느려짐·요건 위반·회피(오답)"]
  ],
  oneLine: "행이 독립인 대량 배치 추론이 마감에 늦으면, 작업의 컴퓨팅 노드 수를 늘려 병렬로 처리한다.",
  tip: "“独立した行” = 병렬화 OK 신호. 마감·처리량 문제 → 노드 수(수평), 1건 지연 → 머신·GPU(수직). 일본어: コンピューティング ノード = 컴퓨팅 노드, 並列化 = 병렬화, 水平にスケール = 수평 확장, 締め切り = 마감, 逐次 = 순차, 分割可能 = 분할 가능."
},
{
  id: 331,
  title: "알고리즘 3개 모델의 평균 앙상블을 운영·갱신 쉽게 서빙 → 모델별로 따로 배포 + 호출·통합하는 서비스(서버 측 통합 계층)",
  added: "2026-12-09",
  guess: true,
  tags: ["앙상블", "서빙 아키텍처", "통합 계층", "모델 독립 갱신", "엔드포인트"],
  mine: "B",
  correct: "B",
  section: "4.1",
  freq: "mid",
  freqNote: "시험 가이드 4.1(배포·전후처리 솔루션)에 속하는 서빙 구성 문제지만 출제 빈도는 높지 않아 mid로 봤습니다. <b>여러 클라이언트가 쓰는 로직은 서버 측 한 곳, 모델은 독립 배포</b>만 가져가면 됩니다.",
  question: {
    en: "3 つの異なるアルゴリズムで作成したモデルの予測を組み合わせ、平均を最終的な予測とするアンサンブルを本番で提供します。運用と更新のしやすさを重視した構成として最も適したものはどれですか。",
    ko: "3개의 서로 다른 알고리즘으로 만든 모델의 예측을 조합해, 평균을 최종 예측으로 하는 앙상블을 프로덕션에서 제공합니다. 운영과 갱신의 용이성을 중시한 구성으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "3 つのモデルを 1 つのファイルに結合し、単一のモデルとしてデプロイする", ko: "3개의 모델을 1개의 파일로 결합해, 단일 모델로 배포한다" },
    B: { en: "各モデルを別々にデプロイし、それらを呼び出して結果を統合するサービスを設ける", ko: "각 모델을 따로 배포하고, 그것들을 호출해 결과를 통합하는 서비스를 둔다" },
    C: { en: "クライアント アプリが 3 つのエンドポイントを呼び出して平均を計算する", ko: "클라이언트 앱이 3개의 엔드포인트를 호출해 평균을 계산한다" },
    D: { en: "最も精度の高い 1 つのモデルだけをデプロイする", ko: "가장 정확도가 높은 1개의 모델만 배포한다" }
  },
  explanation: {
    A: { en: "一体化すると 1 つのモデルだけを差し替えることができず、更新のたびに全体を作り直すことになります。", ko: "일체화하면 1개의 모델만 교체할 수 없어, 갱신할 때마다 전체를 다시 만들게 됩니다." },
    B: { en: "正解です。モデルを独立して更新でき、統合ロジックも 1 か所で管理できるため、運用と更新のしやすさに優れます。", ko: "정답입니다. 모델을 독립적으로 갱신할 수 있고, 통합 로직도 한 곳에서 관리할 수 있으므로, 운영과 갱신의 용이성이 뛰어납니다." },
    C: { en: "統合ロジックが各クライアントに分散し、アルゴリズムの変更時にすべてのクライアントを改修する必要が生じます。", ko: "통합 로직이 각 클라이언트에 분산되어, 알고리즘 변경 시에 모든 클라이언트를 수정할 필요가 생깁니다." },
    D: { en: "アンサンブルを提供するという要件そのものを満たしていません。", ko: "앙상블을 제공한다는 요건 자체를 충족하지 않습니다." }
  },
  explanationAll: {
    en: "アンサンブルを本番で提供する場合、各モデルを独立したエンドポイントとしてデプロイし、それらを呼び出して結果を統合する層を設ける構成が、運用と更新のしやすさに優れます。個別のモデルを他に影響を与えずに更新でき、重み付けなどの統合ロジックもサーバー側の一箇所で管理できます。クライアント側に統合ロジックを置くと、変更のたびに全クライアントの改修が必要になります。",
    ko: "앙상블을 프로덕션에서 제공하는 경우, 각 모델을 독립된 엔드포인트로 배포하고 그것들을 호출해 결과를 통합하는 계층을 두는 구성이 운영과 갱신의 용이성이 뛰어납니다. 개별 모델을 다른 것에 영향을 주지 않고 갱신할 수 있고, 가중치 부여 등의 통합 로직도 서버 측의 한 곳에서 관리할 수 있습니다. 클라이언트 측에 통합 로직을 두면, 변경할 때마다 모든 클라이언트의 수정이 필요해집니다."
  },
  refs: [],
  keywords: [
    ["運用と更新のしやすさ", "모델 하나만 교체 가능 + 로직 한 곳", "A(1파일 결합: 전체 재작성)"],
    ["平均を最終的な予測とする", "통합 로직(평균·가중치)은 서버 측 한 곳", "C(클라이언트에서 평균: 전 클라이언트 수정)"],
    ["アンサンブルを本番で提供", "단일 모델은 요건 미충족", "D(최고 정확도 1개만)"],
    ["別々にデプロイ + 統合するサービス", "독립 배포 + 서버 측 통합 계층", "B 정답"]
  ],
  keywordNote: "“운영·갱신 용이”는 결합도를 낮추라는 뜻입니다. 모델끼리(A)도, 모델과 클라이언트(C)도 묶지 않는 구성이 답입니다. Q33의 “전후처리는 서빙 측에 집약”과 같은 원리입니다.",
  whyWrong: "",
  whyRight: "<p>운영·갱신을 쉽게 하려면 <b>결합을 끊는</b> 것이 핵심입니다. 모델 3개를 각각 <mark>독립 배포</mark>하고, 앞단에 <mark>호출·통합 서비스</mark>(예: Cloud Run)를 둬서 세 모델을 호출하고 평균을 내 반환합니다.</p><pre><code>클라이언트 → 통합 서비스(Cloud Run 등) ─┬→ 모델 A 엔드포인트\n           (평균·가중치 로직 1곳)      ├→ 모델 B 엔드포인트\n                                      └→ 모델 C 엔드포인트\n\n모델 B만 재학습 → B만 교체(A·C·클라이언트 영향 없음)\n평균 → 가중 평균으로 변경 → 통합 서비스만 수정</code></pre><p>세 호출은 병렬로 보내 지연을 가장 느린 모델 수준으로 억제합니다. 구성이 같은 컨테이너에 들어가도 된다면 커스텀 컨테이너 하나에 모델 3개를 넣는 방법도 있지만, “개별 갱신” 요건에는 독립 배포가 가장 맞습니다.</p>",
  others: {
    A: "1파일로 결합하면 모델 하나만 교체할 수 없어, 갱신할 때마다 전체를 다시 만들고 다시 배포해야 합니다.",
    C: "클라이언트에서 평균을 내면 통합 로직이 모든 클라이언트에 흩어져, 가중치·알고리즘 변경 때 전 클라이언트를 수정해야 합니다(Q33의 “전후처리를 클라이언트에” 오답과 같음).",
    D: "정확도 최고 1개만 배포하면 “앙상블 제공” 요건 자체를 충족하지 않습니다."
  },
  rules: [
    ["앙상블 서빙 + 운영·갱신 용이", "모델별 독립 배포 + 서버 측 호출·통합 서비스"],
    ["여러 클라이언트가 쓰는 공통 로직(전후처리·통합)", "서빙 측 한 곳에 집약(클라이언트 분산 ✕)"],
    ["모델 하나만 재학습·교체", "독립 배포라 그 모델만 교체"],
    ["1파일 결합·클라이언트 통합·단일 모델", "갱신 곤란·전 클라이언트 수정·요건 위반(오답)"]
  ],
  oneLine: "앙상블을 운영·갱신하기 쉽게 서빙하려면, 모델을 각각 따로 배포하고 그 앞에 호출·통합 서비스를 두어 평균 로직을 서버 측 한 곳에서 관리한다.",
  tip: "“운영·갱신 용이” = 결합도↓. 모델끼리 묶지 말고(독립 배포), 로직을 클라이언트에 흩지 말 것(서버 측 집약). 일본어: アンサンブル = 앙상블, 統合 = 통합, 差し替え = 교체, 改修 = 수정(개수), 重み付け = 가중치 부여, 一箇所で管理 = 한 곳에서 관리."
},
{
  id: 332,
  title: "누가 언제 어느 추론 엔드포인트에 관리 작업을 했는지 추적 → Cloud Audit Logs(관리 활동 로그는 기본 기록)",
  added: "2026-12-09",
  tags: ["Cloud Audit Logs", "감사 로그", "관리 활동 로그", "데이터 액세스 로그", "요청/응답 로깅", "보안"],
  mine: "D",
  correct: "D",
  section: "4.2",
  freq: "high",
  freqNote: "모든 Professional 시험의 보안 기본 문제이고, PMLE에서는 2세트 Q28(요청/응답 로깅)과 짝으로 “어떤 로그가 무엇을 남기나”를 묻습니다. <b>누가·언제·무엇을 → Cloud Audit Logs, 입력·예측 값 → 요청/응답 로깅, 집계 → Monitoring</b>을 가져가면 됩니다.",
  question: {
    en: "セキュリティ チームから「誰がいつどの推論エンドポイントに対して管理操作を行ったかを追跡できるようにせよ」と要求されました。最も適した仕組みはどれですか。",
    ko: "보안 팀으로부터 “누가 언제 어느 추론 엔드포인트에 대해 관리 작업을 했는지 추적할 수 있도록 하라”는 요구를 받았습니다. 가장 적합한 구조는 무엇입니까?"
  },
  options: {
    A: { en: "Cloud Monitoring でエンドポイントのリクエスト数を記録する", ko: "Cloud Monitoring으로 엔드포인트의 요청 수를 기록한다" },
    B: { en: "エンドポイントのリクエスト / レスポンス ロギングを有効にし、推論の入力と予測結果を保存する", ko: "엔드포인트의 요청 / 응답 로깅을 활성화해, 추론의 입력과 예측 결과를 저장한다" },
    C: { en: "Model Registry にモデルの説明として作業記録を残す運用を定める", ko: "Model Registry에 모델의 설명으로 작업 기록을 남기는 운영 규칙을 정한다" },
    D: { en: "Cloud Audit Logs で API 呼び出しの実行者と操作内容を追跡する", ko: "Cloud Audit Logs로 API 호출의 실행자와 작업 내용을 추적한다" }
  },
  explanation: {
    A: { en: "集計された運用指標であり、個々の操作の実行者を特定することはできません。", ko: "집계된 운영 지표이며, 개별 작업의 실행자를 특정할 수는 없습니다." },
    B: { en: "推論の入力と予測結果を蓄積する仕組みで、管理操作の実行者を追跡するものではありません。", ko: "추론의 입력과 예측 결과를 축적하는 구조로, 관리 작업의 실행자를 추적하는 것이 아닙니다." },
    C: { en: "人手による記録は抜け漏れが避けられず、監査要件を満たす追跡手段になりません。", ko: "사람 손에 의한 기록은 누락을 피할 수 없어, 감사 요건을 충족하는 추적 수단이 되지 않습니다." },
    D: { en: "正解です。誰がいつどのリソースに対してどの操作を行ったかを記録する、監査を目的とした仕組みです。", ko: "정답입니다. 누가 언제 어느 리소스에 대해 어떤 작업을 했는지를 기록하는, 감사를 목적으로 한 구조입니다." }
  },
  explanationAll: {
    en: "誰がいつどのリソースに対してどの操作を行ったかという監査証跡は Cloud Audit Logs が担います。管理アクティビティのログは既定で記録され、データアクセスのログは必要に応じて有効化します。運用指標の監視や推論ログの蓄積は目的が異なり、人手による記録は監査の要件を満たしません。",
    ko: "누가 언제 어느 리소스에 대해 어떤 작업을 했는가라는 감사 추적은 Cloud Audit Logs가 담당합니다. 관리 활동 로그는 기본으로 기록되고, 데이터 액세스 로그는 필요에 따라 활성화합니다. 운영 지표의 모니터링이나 추론 로그의 축적은 목적이 다르고, 사람 손에 의한 기록은 감사 요건을 충족하지 않습니다."
  },
  refs: [],
  keywords: [
    ["誰がいつどの…管理操作", "실행자·시각·리소스·작업 = 감사 추적", "D 정답(Cloud Audit Logs)"],
    ["リクエスト数", "집계 지표라 실행자 특정 불가", "A(Cloud Monitoring)"],
    ["推論の入力と予測結果", "페이로드 기록이지 관리 작업 기록 아님", "B(요청/응답 로깅)"],
    ["作業記録を残す運用", "사람 손 기록은 누락 → 감사 요건 미충족", "C(Model Registry 설명란)"]
  ],
  keywordNote: "2세트 Q28의 반대 방향입니다. 그때는 “입력·예측 값” → 요청/응답 로깅(감사 로그 ✕), 이번엔 “누가 언제 관리 작업” → 감사 로그(요청/응답 로깅 ✕).",
  whyWrong: "",
  whyRight: "<p><mark>Cloud Audit Logs</mark>는 Google Cloud API 호출마다 <b>누가(주체)·언제·어느 리소스에·무슨 작업</b>을 했는지 기록하는 감사 전용 로그입니다. 엔드포인트 생성·모델 배포·배포 해제·삭제 같은 <b>관리 작업</b>은 <mark>관리 활동(Admin Activity) 로그</mark>에 <b>기본으로 항상</b> 기록됩니다(끌 수 없음, 무료).</p><pre><code>로그 종류                 무엇이 남나                 기본\n관리 활동(Admin Activity)  리소스 설정·변경(배포 등)     항상 ON\n데이터 액세스(Data Access) 데이터 읽기·쓰기(predict 등)  OFF → 필요 시 활성화\n\n비교:\nCloud Audit Logs          누가·언제·무엇을(감사)        ← 이번 정답\n요청/응답 로깅             입력·예측 값(페이로드)        2세트 Q28\nCloud Monitoring          집계 지표(요청 수·지연)       Q29 등</code></pre><p>예측 호출(predict) 자체를 누가 했는지까지 추적하려면 데이터 액세스 로그를 활성화합니다.</p>",
  others: {
    A: "Cloud Monitoring의 요청 수는 집계 지표라 개별 작업의 실행자를 특정할 수 없습니다.",
    B: "요청/응답 로깅은 추론 입력·예측 결과(페이로드)를 BigQuery에 쌓는 기능으로, 관리 작업 실행자 추적용이 아닙니다(2세트 Q28의 정답 용도).",
    C: "사람 손 기록은 누락·위조를 막을 수 없어 감사 요건을 충족하지 못합니다."
  },
  rules: [
    ["누가 언제 어느 리소스에 어떤 관리 작업", "Cloud Audit Logs(관리 활동 로그, 기본 ON)"],
    ["누가 예측 API를 호출했나(데이터 접근)", "Cloud Audit Logs 데이터 액세스 로그(활성화 필요)"],
    ["추론 입력·예측 값 축적", "엔드포인트 요청/응답 로깅 → BigQuery(2세트 Q28)"],
    ["요청 수·지연 등 집계", "Cloud Monitoring"]
  ],
  oneLine: "누가 언제 어느 엔드포인트에 관리 작업을 했는지 추적하려면 Cloud Audit Logs(관리 활동 로그, 기본 기록)를 쓴다.",
  tip: "로그 3종 구분: 誰が・いつ・何を → 監査ログ, 入力・予測値 → リクエスト / レスポンス ロギング, 件数・レイテンシ → Monitoring. 일본어: 監査ログ = 감사 로그, 管理アクティビティ = 관리 활동, データアクセス = 데이터 액세스, 監査証跡 = 감사 추적(audit trail), 実行者 = 실행자, 抜け漏れ = 누락."
},
{
  id: 333,
  title: "엔드포인트에 예상 밖 형식의 요청(필드 누락·범위 밖 값)이 와서 무의미한 예측 반환 → 서빙 측에서 입력 검증 + 명시적 오류 반환",
  added: "2026-12-09",
  tags: ["입력 검증", "스키마", "서빙 측 처리", "커스텀 컨테이너", "Cloud Run", "오류율 모니터링"],
  mine: "C",
  correct: "C",
  section: "4.1",
  freq: "mid",
  freqNote: "시험 가이드 4.1의 “추론 전처리·후처리 솔루션 개발”에 해당하는 서빙 설계 문제로 mid로 봤습니다. <b>모든 호출자에게 적용할 처리(검증·전후처리·통합)는 서빙 측 한 곳</b>만 가져가면 됩니다.",
  question: {
    en: "Agent Platform Inference のオンライン エンドポイントに、想定していない形式のリクエスト（欠けたフィールドや範囲外の値）が届き、意味のない予測が返されるケースが見つかりました。最も適した対策はどれですか。",
    ko: "Agent Platform Inference의 온라인 엔드포인트에 예상하지 않은 형식의 요청(누락된 필드나 범위 밖의 값)이 도착해, 의미 없는 예측이 반환되는 경우가 발견되었습니다. 가장 적합한 대책은 무엇입니까?"
  },
  options: {
    A: { en: "想定外の入力に対しては固定値の予測を返すようにする", ko: "예상 밖의 입력에 대해서는 고정값의 예측을 반환하도록 한다" },
    B: { en: "各クライアント アプリを担当するチームに、入力の検証処理をそれぞれ実装してもらう", ko: "각 클라이언트 앱을 담당하는 팀에, 입력 검증 처리를 각각 구현하게 한다" },
    C: { en: "サービング側で入力を検証し、想定外のリクエストは明示的なエラーとして返す", ko: "서빙 측에서 입력을 검증하고, 예상 밖의 요청은 명시적인 오류로 반환한다" },
    D: { en: "モデルを再トレーニングして異常な入力にも対応させる", ko: "모델을 재학습시켜 이상한 입력에도 대응하게 한다" }
  },
  explanation: {
    A: { en: "誤りが呼び出し元に伝わらないまま下流へ流れるため、問題の発見が遅れます。", ko: "오류가 호출자에게 전달되지 않은 채 하류로 흘러가므로, 문제 발견이 늦어집니다." },
    B: { en: "実装のばらつきや漏れが避けられず、新しい呼び出し元が増えるたびに同じ検証を繰り返し実装することになります。", ko: "구현의 편차나 누락을 피할 수 없고, 새로운 호출자가 늘어날 때마다 같은 검증을 반복해서 구현하게 됩니다." },
    C: { en: "正解です。検証をサービング側に置けばすべての呼び出し元に適用され、誤った入力に対して意味のない予測を返すことを防げます。", ko: "정답입니다. 검증을 서빙 측에 두면 모든 호출자에게 적용되어, 잘못된 입력에 대해 의미 없는 예측을 반환하는 것을 막을 수 있습니다." },
    D: { en: "本来受け付けるべきでない入力を学習させることになり、入力仕様の逸脱という問題の解決になりません。", ko: "본래 받아들여서는 안 되는 입력을 학습시키게 되어, 입력 사양 이탈이라는 문제의 해결이 되지 않습니다." }
  },
  explanationAll: {
    en: "サービング側で入力のスキーマや値域を検証し、逸脱したリクエストを明示的なエラーとして返す構成にすれば、すべての呼び出し元に同じ検証が適用され、意味のない予測が下流へ流れることを防げます。検証はカスタム コンテナの推論ルーティンに実装するか、エンドポイントの手前に置いた Cloud Run のサービスとして実装でき、エラーの発生率は Cloud Monitoring の指標として監視して呼び出し元の不具合やデータの変質を早期に検知できます。クライアント側に検証を委ねると実装のばらつきと漏れが生じます。",
    ko: "서빙 측에서 입력의 스키마나 값 범위를 검증하고, 이탈한 요청을 명시적인 오류로 반환하는 구성으로 하면, 모든 호출자에게 같은 검증이 적용되어 의미 없는 예측이 하류로 흘러가는 것을 막을 수 있습니다. 검증은 커스텀 컨테이너의 추론 루틴에 구현하거나, 엔드포인트 앞에 둔 Cloud Run 서비스로 구현할 수 있고, 오류 발생률은 Cloud Monitoring의 지표로 모니터링해 호출자의 결함이나 데이터 변질을 조기에 감지할 수 있습니다. 클라이언트 측에 검증을 맡기면 구현의 편차와 누락이 생깁니다."
  },
  refs: [],
  keywords: [
    ["欠けたフィールドや範囲外の値", "입력 사양(스키마·값 범위) 이탈 → 입력 검증 문제", "D(재학습: 모델 문제가 아님)"],
    ["意味のない予測が返される", "조용히 잘못된 값 반환이 문제 → 명시적 오류로", "A(고정값 반환: 오류 은폐)"],
    ["サービング側で検証", "모든 호출자에게 같은 검증 적용", "B(클라이언트별 구현: 편차·누락)"],
    ["明示的なエラー", "호출자가 즉시 알아챔 + 오류율 모니터링", "C 정답"]
  ],
  keywordNote: "Q33·3세트 Q31과 같은 “서빙 측 한 곳에 집약” 원리입니다. 거기에 “조용히 실패하지 말고 명시적으로 실패(fail fast)”가 더해졌습니다.",
  whyWrong: "",
  whyRight: "<p>입력 사양을 벗어난 요청은 모델 문제가 아니라 <b>입력 계약 위반</b>입니다. <mark>서빙 측에서 스키마·값 범위를 검증</mark>하고 벗어나면 <mark>명시적 오류(예: HTTP 400)</mark>로 돌려주면, 모든 호출자에게 같은 규칙이 적용되고 호출자도 즉시 잘못을 알아챕니다.</p><pre><code>구현 위치(둘 중 하나)\n  ① 커스텀 컨테이너 / Custom Prediction Routine의 preprocess에서 검증\n  ② 엔드포인트 앞단 Cloud Run 서비스에서 검증 후 전달\n\n요청 → 검증(필수 필드·타입·값 범위)\n        ├ OK  → 모델 예측 → 반환\n        └ NG  → 400 오류 + 사유(어느 필드가 왜)\n오류율 → Cloud Monitoring 지표로 감시(호출자 버그·데이터 변질 조기 감지)</code></pre><p>조용히 무의미한 값이나 고정값을 돌려주면 오류가 하류로 흘러가 발견이 늦어집니다(silent failure). “빨리, 명시적으로 실패(fail fast)”가 원칙입니다.</p>",
  others: {
    A: "고정값을 반환하면 오류가 호출자에게 전달되지 않고 하류로 흘러가 문제 발견이 늦어집니다(오류 은폐).",
    B: "클라이언트마다 검증을 구현하면 편차·누락이 생기고 새 호출자가 늘 때마다 반복 구현해야 합니다(Q33·3세트 Q31과 같은 오답 패턴).",
    D: "받아들이면 안 되는 입력을 학습시키는 것이라 입력 사양 이탈이라는 원인을 해결하지 못합니다."
  },
  rules: [
    ["예상 밖 형식 요청(필드 누락·범위 밖)", "서빙 측 입력 검증 + 명시적 오류 반환"],
    ["검증 구현 위치", "커스텀 컨테이너 추론 루틴(preprocess) 또는 앞단 Cloud Run"],
    ["모든 호출자에게 공통 적용할 처리", "서빙 측 한 곳에 집약(클라이언트 분산 ✕)"],
    ["잘못된 입력에 고정값·무의미한 값 반환", "오류 은폐 → 발견 지연(오답)"]
  ],
  oneLine: "엔드포인트에 사양 밖 입력이 와서 무의미한 예측이 나가면, 서빙 측에서 입력을 검증해 벗어난 요청은 명시적 오류로 돌려준다.",
  tip: "서빙 설계 3원칙: 공통 로직은 서버 측 한 곳(Q33·3세트 Q31·Q33), 모델은 독립 배포(3세트 Q31), 잘못된 입력은 명시적으로 실패. 일본어: 入力の検証 = 입력 검증, 値域 = 값 범위, 逸脱 = 이탈, 呼び出し元 = 호출자, ばらつき = 편차, 漏れ = 누락, 明示的なエラー = 명시적 오류."
},
{
  id: 334,
  title: "오프라인 정확도는 높은 추천 모델이 프로덕션에서 클릭률을 거의 개선 못 함 → 오프라인 지표와 비즈니스 지표의 대응, 평가 데이터와 실제 트래픽의 차이를 검증(최종 판단은 A/B 테스트)",
  added: "2026-12-09",
  tags: ["오프라인 지표", "비즈니스 지표", "평가 데이터 대표성", "A/B 테스트", "추천 시스템", "선택 편향"],
  mine: "A",
  correct: "A",
  section: "4.1",
  freq: "high",
  freqNote: "시험 가이드 4.1의 롤아웃 전략(A/B 테스트)과 모델 평가에 걸친 문제로, “오프라인 지표 ↔ 비즈니스 성과”는 PMLE에서 반복되는 주제입니다. <b>오프라인 지표가 좋은데 비즈니스가 안 움직이면 → 지표 대응·평가 데이터 대표성 의심, 최종 판단은 A/B 테스트</b>를 가져가면 됩니다.",
  question: {
    en: "オフラインのテスト データでは高い精度を示したレコメンド モデルが、本番導入後にクリック率をほとんど改善しませんでした。原因調査の観点として最も適切なものはどれですか。",
    ko: "오프라인 테스트 데이터에서는 높은 정확도를 보인 추천 모델이, 프로덕션 도입 후에 클릭률을 거의 개선하지 못했습니다. 원인 조사의 관점으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "オフライン指標とビジネス指標の対応関係、および評価データと本番トラフィックの差異を検証する", ko: "오프라인 지표와 비즈니스 지표의 대응 관계, 그리고 평가 데이터와 프로덕션 트래픽의 차이를 검증한다" },
    B: { en: "モデルのファイル サイズが大きすぎないかを確認する", ko: "모델의 파일 크기가 너무 크지 않은지 확인한다" },
    C: { en: "トレーニングに使った GPU の種類を見直す", ko: "학습에 사용한 GPU의 종류를 재검토한다" },
    D: { en: "エンドポイントのレプリカ数を増やす", ko: "엔드포인트의 레플리카 수를 늘린다" }
  },
  explanation: {
    A: { en: "正解です。オフラインで最適化した指標がビジネス上の成果に結びつくとは限らず、評価データの代表性も検証すべき論点です。", ko: "정답입니다. 오프라인에서 최적화한 지표가 비즈니스상의 성과로 이어진다고는 할 수 없고, 평가 데이터의 대표성도 검증해야 할 논점입니다." },
    B: { en: "モデルの容量はオフライン指標とビジネス指標の乖離の原因になりません。", ko: "모델의 용량은 오프라인 지표와 비즈니스 지표의 괴리 원인이 되지 않습니다." },
    C: { en: "計算資源の種類は学習結果の指標に影響しても、指標間の乖離を説明する要因ではありません。", ko: "계산 자원의 종류는 학습 결과의 지표에 영향을 주더라도, 지표 간의 괴리를 설명하는 요인은 아닙니다." },
    D: { en: "処理能力に関わる設定で、予測の有用性がビジネス成果に結びつかない理由とは無関係です。", ko: "처리 능력에 관한 설정으로, 예측의 유용성이 비즈니스 성과로 이어지지 않는 이유와는 무관합니다." }
  },
  explanationAll: {
    en: "オフラインの精度指標が高くてもビジネス成果が改善しない場合、まず疑うべきは指標の対応関係と評価データの代表性です。過去のログで学習・評価すると、既存の推薦によって生じた偏りがデータに含まれ、実際の本番トラフィックと分布が異なることがあります。また、精度が高いことと利用者の行動が変わることは別問題であり、最終的な判断は A/B テストによるビジネス指標の比較で行う必要があります。",
    ko: "오프라인의 정확도 지표가 높아도 비즈니스 성과가 개선되지 않는 경우, 먼저 의심해야 할 것은 지표의 대응 관계와 평가 데이터의 대표성입니다. 과거 로그로 학습·평가하면, 기존 추천에 의해 생긴 편향이 데이터에 포함되어, 실제 프로덕션 트래픽과 분포가 다른 경우가 있습니다. 또한 정확도가 높은 것과 이용자의 행동이 바뀌는 것은 별개의 문제이며, 최종 판단은 A/B 테스트에 의한 비즈니스 지표 비교로 해야 합니다."
  },
  refs: [],
  keywords: [
    ["オフラインのテスト データでは高い精度", "오프라인 지표는 좋음 = 모델 학습 자체는 됨", "C(GPU 종류: 학습 결과 문제 아님)"],
    ["クリック率をほとんど改善しませんでした", "비즈니스 지표와의 괴리 = 지표 대응·데이터 대표성 문제", "A 정답"],
    ["原因調査の観点", "성능·용량·처리 능력은 예측의 유용성과 무관", "B(파일 크기)·D(레플리카 수)"]
  ],
  keywordNote: "“精度は高いのに成果が出ない” = 지표 간 괴리. 인프라(크기·GPU·레플리카) 보기는 전부 관점이 다릅니다. 해설의 “既存の推薦による偏り”(추천이 만든 선택 편향)까지 기억해 두세요.",
  whyWrong: "",
  whyRight: "<p>오프라인 지표(정확도·AUC·NDCG)와 비즈니스 지표(클릭률·매출)는 <b>같은 것이 아닙니다</b>. 괴리가 나면 두 가지를 의심합니다.</p><pre><code>① 지표 대응: 오프라인에서 최적화한 지표가 비즈니스 성과와 연결되나?\n   예) “사용자가 어차피 살 상품”을 잘 맞히면 정확도↑, 하지만 클릭률·매출은 안 늘어남\n② 평가 데이터 대표성: 평가 데이터 분포 = 프로덕션 트래픽 분포인가?\n   예) 과거 로그 = 기존 추천이 보여 준 상품에만 클릭 기록 → <mark>선택 편향</mark>\n       (보여 주지 않은 상품은 평가 불가, 신규 사용자·계절 변화 반영 안 됨)\n\n최종 판단 → <mark>A/B 테스트</mark>로 비즈니스 지표를 직접 비교</code></pre><p>모델 크기·GPU·레플리카는 지연·처리량 같은 <b>인프라</b> 관점이라, “예측이 성과로 이어지지 않는” 원인과는 관계가 없습니다.</p>",
  others: {
    B: "모델 파일 크기는 지연·메모리 문제일 뿐, 오프라인 지표와 비즈니스 지표의 괴리를 설명하지 못합니다.",
    C: "GPU 종류는 학습 속도에 영향을 줄 뿐, 지표 간 괴리의 원인이 아닙니다(오프라인 지표는 이미 높음).",
    D: "레플리카 수는 처리 능력 설정이라 예측의 유용성과 무관합니다."
  },
  rules: [
    ["오프라인 지표는 높은데 비즈니스 지표(클릭률·매출)가 안 오름", "지표 대응 관계 + 평가 데이터와 실제 트래픽 차이(대표성·선택 편향) 검증"],
    ["새 모델이 비즈니스에 효과가 있는지 최종 판단", "A/B 테스트로 비즈니스 지표 비교"],
    ["과거 추천 로그로 학습·평가", "기존 추천이 만든 편향(선택 편향) 주의"],
    ["모델 크기·GPU·레플리카", "인프라 관점(지연·처리량), 지표 괴리와 무관"]
  ],
  oneLine: "오프라인 정확도는 높은데 클릭률이 안 오르면, 오프라인 지표와 비즈니스 지표의 대응 관계와 평가 데이터와 실제 트래픽의 차이를 검증하고, 최종 판단은 A/B 테스트로 한다.",
  tip: "“精度↑ 成果→” = 지표 괴리 + 데이터 대표성. 인프라 보기는 소거. 일본어: オフライン指標 = 오프라인 지표, ビジネス指標 = 비즈니스 지표, 乖離 = 괴리, 代表性 = 대표성, 偏り = 편향, クリック率 = 클릭률(CTR), レコメンド = 추천."
},
{
  id: 335,
  title: "Pipelines에서 프로덕션 엔드포인트 반영 전 자동 검증 2가지 → 서빙 환경에서 로드·응답 확인(동작 검증) + 공통 테스트 데이터 평가 지표가 기준 충족(품질 게이트)",
  added: "2026-12-09",
  tags: ["배포 전 검증", "품질 게이트", "InfraValidator", "Agent Platform Pipelines", "CI/CD", "모델 검증"],
  mine: "AE",
  correct: "AE",
  section: ["4.1", "5.1"],
  freq: "high",
  freqNote: "시험 가이드 5.1(데이터·모델 검증)과 4.1(배포)에 걸치고 CLAUDE.md 기준 high(Pipelines·CI/CD/CT)입니다. <b>배포 전 검증 = 품질(같은 테스트 데이터로 기준 충족) + 동작(서빙 환경에서 로드·응답)</b>을 가져가면 됩니다.",
  question: {
    en: "Agent Platform Pipelines の中で、新しいモデルを本番の Agent Platform Inference のエンドポイントへ反映する前に自動化された検証を行いたいと考えています。デプロイ前に確認すべき事項として適切なものを 2 つ選んでください。",
    ko: "Agent Platform Pipelines 안에서, 새 모델을 프로덕션 Agent Platform Inference 엔드포인트에 반영하기 전에 자동화된 검증을 하고 싶습니다. 배포 전에 확인해야 할 사항으로 적절한 것을 2개 고르십시오."
  },
  options: {
    A: { en: "サービング環境でモデルが正常に読み込まれ、推論リクエストに応答すること", ko: "서빙 환경에서 모델이 정상적으로 로드되고, 추론 요청에 응답할 것" },
    B: { en: "トレーニングに使用した GPU の使用率が一定以上であったこと", ko: "학습에 사용한 GPU의 사용률이 일정 이상이었을 것" },
    C: { en: "モデルのファイル サイズが前バージョンより小さいこと", ko: "모델의 파일 크기가 이전 버전보다 작을 것" },
    D: { en: "トレーニング ジョブの実行時間が前回より短いこと", ko: "학습 작업의 실행 시간이 지난번보다 짧을 것" },
    E: { en: "共通のテスト データでの評価指標が、定めた基準を満たしていること", ko: "공통 테스트 데이터에서의 평가 지표가, 정한 기준을 충족하고 있을 것" }
  },
  explanation: {
    A: { en: "正解です。学習が成功してもサービング環境で読み込めない、あるいは応答しないという不具合は起こりうるため、実際に動くことの確認が必要です。", ko: "정답입니다. 학습이 성공해도 서빙 환경에서 로드하지 못하거나, 응답하지 않는 결함은 일어날 수 있으므로, 실제로 동작하는 것의 확인이 필요합니다." },
    B: { en: "学習時の計算資源の使用効率であり、デプロイしてよいかどうかの判断材料にはなりません。", ko: "학습 시 계산 자원의 사용 효율이며, 배포해도 되는지의 판단 재료는 되지 않습니다." },
    C: { en: "容量の増減は品質と直接の関係がなく、デプロイ可否の基準になりません。", ko: "용량의 증감은 품질과 직접적인 관계가 없어, 배포 가부의 기준이 되지 않습니다." },
    D: { en: "学習にかかった時間はモデルの品質を表さず、デプロイの判断基準として不適切です。", ko: "학습에 걸린 시간은 모델의 품질을 나타내지 않아, 배포의 판단 기준으로 부적절합니다." },
    E: { en: "正解です。品質のゲートとして、現行モデルと同じ条件での評価が基準を満たすことを確認します。", ko: "정답입니다. 품질 게이트로서, 현행 모델과 같은 조건에서의 평가가 기준을 충족하는 것을 확인합니다." }
  },
  explanationAll: {
    en: "デプロイ前の自動検証は、品質と動作の 2 つの観点で行います。共通のテスト データによる評価指標が基準を満たすことを確認する品質のゲートと、実際のサービング環境でモデルが読み込まれ推論リクエストに応答することを確認する動作検証です。後者は、学習は成功したのに依存関係や成果物の形式の問題でサービングできないという事故を防ぎます。学習時の資源使用率やファイル サイズ、実行時間は品質を表しません。",
    ko: "배포 전 자동 검증은 품질과 동작의 2가지 관점에서 합니다. 공통 테스트 데이터에 의한 평가 지표가 기준을 충족하는 것을 확인하는 품질 게이트와, 실제 서빙 환경에서 모델이 로드되고 추론 요청에 응답하는 것을 확인하는 동작 검증입니다. 후자는, 학습은 성공했는데 의존 관계나 산출물 형식의 문제로 서빙할 수 없는 사고를 방지합니다. 학습 시의 자원 사용률이나 파일 크기, 실행 시간은 품질을 나타내지 않습니다."
  },
  refs: [],
  keywords: [
    ["共通のテスト データでの評価指標", "품질 게이트(현행 모델과 같은 조건 비교)", "E 정답"],
    ["サービング環境で…読み込まれ…応答", "동작 검증(InfraValidator에 해당)", "A 정답"],
    ["GPU の使用率 / ファイル サイズ / 実行時間", "학습 효율·용량·시간은 품질을 나타내지 않음", "B·C·D"]
  ],
  keywordNote: "배포 가부 = “좋은 모델인가(품질)” + “실제로 서빙되나(동작)”. 학습 과정의 부산물(GPU 사용률·크기·시간)은 판단 재료가 아닙니다.",
  whyWrong: "",
  whyRight: "<p>배포 전 자동 검증은 <b>두 관점</b>입니다.</p><pre><code>관점   확인 내용                                   TFX 컴포넌트\n품질   공통 테스트 데이터의 평가 지표가 기준 충족        Evaluator\n       (현행 모델과 같은 조건 → 웃돌 때만 배포)\n동작   서빙 환경에서 모델 로드 + 추론 요청에 응답        InfraValidator\n       (의존 관계·아티팩트 형식 문제로 서빙 불가 사고 방지)\n\n파이프라인: 학습 → 평가(<mark>품질 게이트</mark>) → <mark>동작 검증</mark> → 통과 시 Model Registry 등록 → 엔드포인트 배포</code></pre><p>KFP(Kubeflow Pipelines)에서는 평가 결과로 <code>dsl.If</code> 조건 분기(2세트 Q40), 동작 검증은 임시 엔드포인트·컨테이너에 배포해 테스트 요청을 보내는 단계로 구현합니다.</p>",
  others: {
    B: "학습 시 GPU 사용률은 계산 자원 효율일 뿐, 모델을 배포해도 되는지의 판단 재료가 아닙니다.",
    C: "파일 크기 증감은 품질과 직접 관계가 없어 배포 기준이 되지 않습니다.",
    D: "학습 실행 시간은 모델 품질을 나타내지 않습니다."
  },
  rules: [
    ["배포 전 자동 검증(품질)", "공통 테스트 데이터 평가 지표가 기준 충족·현행 모델 이상(Evaluator, dsl.If)"],
    ["배포 전 자동 검증(동작)", "서빙 환경에서 로드·응답 확인(InfraValidator)"],
    ["학습 GPU 사용률·파일 크기·학습 시간", "품질과 무관(오답)"],
    ["학습 전 데이터 이탈", "데이터 검증(StatisticsGen·ExampleValidator, Q42)"]
  ],
  oneLine: "Pipelines에서 배포 전 자동 검증은 품질(공통 테스트 데이터의 지표가 기준 충족)과 동작(서빙 환경에서 로드·응답) 두 가지를 확인한다.",
  tip: "게이트 3단: 학습 전 데이터 검증(ExampleValidator) → 학습 후 품질(Evaluator) → 배포 전 동작(InfraValidator). 일본어: 品質のゲート = 품질 게이트, 動作検証 = 동작 검증, 読み込まれ = 로드되어, 依存関係 = 의존 관계, 成果物の形式 = 아티팩트 형식, デプロイ可否 = 배포 가부."
},
{
  id: 336,
  title: "데이터 양이 임곗값을 넘을 때만 무거운 전처리 단계 실행 → 파이프라인 정의에 조건 분기(KFP dsl.If, 앞 단계 출력으로 전환)",
  added: "2026-12-09",
  tags: ["Agent Platform Pipelines", "Kubeflow Pipelines", "조건 분기", "dsl.If", "파이프라인 정의"],
  mine: "B",
  correct: "B",
  section: "5.1",
  freq: "high",
  freqNote: "시험 가이드 5.1의 파이프라인 구축·오케스트레이션에 해당하고 CLAUDE.md 기준 high(Pipelines·Kubeflow)입니다. <b>“조건에 따라 단계 실행/생략” → 정의 안의 조건 분기(dsl.If)</b>를 가져가면 됩니다.",
  question: {
    en: "Agent Platform Pipelines で実行しているパイプラインの中で、データ量が一定の閾値を超えた場合だけ重い前処理ステップを実行し、そうでない場合はスキップしたいと考えています。パイプラインの定義として最も適した方法はどれですか。",
    ko: "Agent Platform Pipelines에서 실행하고 있는 파이프라인 안에서, 데이터 양이 일정한 임곗값을 넘은 경우에만 무거운 전처리 단계를 실행하고, 그렇지 않은 경우는 건너뛰고 싶습니다. 파이프라인 정의로서 가장 적합한 방법은 무엇입니까?"
  },
  options: {
    A: { en: "パイプラインを 2 種類作成し、実行時に人が適切な方を選んで起動する", ko: "파이프라인을 2종류 만들고, 실행 시에 사람이 적절한 쪽을 골라 기동한다" },
    B: { en: "パイプライン定義に条件分岐を記述し、前段の出力に応じて実行するステップを切り替える", ko: "파이프라인 정의에 조건 분기를 기술하고, 앞 단계의 출력에 따라 실행할 단계를 전환한다" },
    C: { en: "前処理ステップのコンテナの中でデータ量の条件を毎回判定し、不要な場合は即座に正常終了する", ko: "전처리 단계의 컨테이너 안에서 데이터 양 조건을 매번 판정하고, 불필요한 경우에는 즉시 정상 종료한다" },
    D: { en: "常に前処理を実行し、結果が不要な場合は後段で無視する", ko: "항상 전처리를 실행하고, 결과가 불필요한 경우는 뒤 단계에서 무시한다" }
  },
  explanation: {
    A: { en: "自動化の目的に反し、定義が二重管理になって保守性も損なわれます。", ko: "자동화의 목적에 반하고, 정의가 이중 관리가 되어 유지보수성도 손상됩니다." },
    B: { en: "正解です。前段のコンポーネントの出力を条件として、後続のステップを実行するかどうかを定義の中で分岐できます。", ko: "정답입니다. 앞 단계 컴포넌트의 출력을 조건으로 하여, 후속 단계를 실행할지 여부를 정의 안에서 분기할 수 있습니다." },
    C: { en: "実現はできますが、コンテナの起動コストが毎回発生し、パイプラインの図からも分岐の意図が読み取れません。", ko: "실현은 가능하지만, 컨테이너의 기동 비용이 매번 발생하고, 파이프라인 그림에서도 분기의 의도를 읽을 수 없습니다." },
    D: { en: "不要な処理を毎回実行することになり、実行時間とコストの無駄が残ります。", ko: "불필요한 처리를 매번 실행하게 되어, 실행 시간과 비용의 낭비가 남습니다." }
  },
  explanationAll: {
    en: "Agent Platform Pipelines のパイプラインを記述する Kubeflow Pipelines SDK は、前段のコンポーネントの出力を条件として後続の実行を制御する条件分岐の構文を備えています。定義の中で分岐を表現すると、実行グラフに意図が反映され、不要なステップのコンテナ起動そのものを回避できます。コンポーネント内部での判定は起動コストが無駄になり、パイプラインの構造からは分岐が見えません。",
    ko: "Agent Platform Pipelines의 파이프라인을 기술하는 Kubeflow Pipelines SDK는, 앞 단계 컴포넌트의 출력을 조건으로 후속 실행을 제어하는 조건 분기 구문을 갖추고 있습니다. 정의 안에서 분기를 표현하면, 실행 그래프에 의도가 반영되고, 불필요한 단계의 컨테이너 기동 자체를 회피할 수 있습니다. 컴포넌트 내부에서의 판정은 기동 비용이 낭비되고, 파이프라인 구조에서는 분기가 보이지 않습니다."
  },
  refs: [],
  keywords: [
    ["閾値を超えた場合だけ…スキップ", "실행 시 조건에 따라 단계 실행/생략 = 조건 분기", "B 정답(dsl.If)"],
    ["人が適切な方を選んで起動", "자동화 목적 위반·정의 이중 관리", "A"],
    ["コンテナの中で…判定", "컨테이너 기동 비용 낭비 + 그래프에 분기가 안 보임", "C"],
    ["常に前処理を実行", "불필요한 처리 비용·시간 낭비", "D"]
  ],
  keywordNote: "C가 가장 그럴듯한 함정입니다. 동작은 하지만 “컨테이너는 이미 기동됨(비용)”과 “실행 그래프에서 분기가 안 보임(가시성)” 두 가지로 탈락합니다.",
  whyWrong: "",
  whyRight: "<p>KFP(Kubeflow Pipelines) SDK는 앞 단계 출력을 조건으로 후속 단계 실행을 제어하는 <mark>조건 분기</mark>(<code>dsl.If</code> / <code>dsl.Elif</code> / <code>dsl.Else</code>, 옛 <code>dsl.Condition</code>)를 지원합니다.</p><pre><code>@dsl.pipeline\ndef pipeline():\n    size = count_rows_op()                       # 앞 단계: 데이터 양 출력\n    with dsl.If(size.output > THRESHOLD):\n        heavy = heavy_preprocess_op()            # 조건 충족 시에만 컨테이너 기동\n    train_op(...)\n\n효과: 조건 미충족이면 무거운 단계의 컨테이너를 아예 띄우지 않음(비용↓)\n      실행 그래프(콘솔 DAG)에 분기가 보임(가시성·유지보수↑)</code></pre><p>같은 구문이 “평가 지표가 기준을 넘을 때만 배포”(2세트 Q40·3세트 Q35)에도 쓰입니다.</p>",
  others: {
    A: "파이프라인 2종 + 사람이 선택은 자동화 목적에 반하고, 정의를 이중 관리해야 해 유지보수성이 떨어집니다.",
    C: "동작은 하지만 판정을 위해 컨테이너가 매번 기동되어 비용이 들고, 실행 그래프에서 분기 의도가 보이지 않습니다.",
    D: "항상 실행하면 불필요한 무거운 처리의 시간·비용이 그대로 남습니다."
  },
  rules: [
    ["조건에 따라 단계를 실행/생략", "파이프라인 정의에 조건 분기(KFP dsl.If)"],
    ["평가가 기준을 넘을 때만 배포", "같은 dsl.If 조건 분기(2세트 Q40)"],
    ["컴포넌트 안에서 판정 후 즉시 종료", "기동 비용 낭비·그래프에 분기 안 보임(차선)"],
    ["사람이 파이프라인 선택·항상 실행", "자동화 위반·낭비(오답)"]
  ],
  oneLine: "데이터 양 등 실행 시 조건에 따라 무거운 단계를 실행하거나 건너뛰려면, 파이프라인 정의에 조건 분기(KFP dsl.If)를 써서 앞 단계 출력으로 전환한다.",
  tip: "분기는 “정의(그래프)에”, 판정은 “앞 단계 출력으로”. 컴포넌트 내부 판정은 기동 비용 + 가시성 문제. 일본어: 条件分岐 = 조건 분기, 閾値 = 임곗값, 前段 = 앞 단계, 後続 = 후속, 実行グラフ = 실행 그래프, 二重管理 = 이중 관리, 保守性 = 유지보수성."
},
{
  id: 337,
  title: "파이프라인에서 데이터 준비는 CPU, 학습은 GPU 필요 + 비용 억제 → 컴포넌트(태스크)마다 머신 유형·액셀러레이터 지정",
  added: "2026-12-09",
  tags: ["Agent Platform Pipelines", "컴포넌트별 리소스", "액셀러레이터", "GPU", "비용 최적화", "Kubeflow Pipelines"],
  mine: "D",
  correct: "D",
  section: "5.1",
  freq: "mid",
  freqNote: "시험 가이드 5.1의 파이프라인 구축에 속하는 KFP 세부 설정(태스크별 리소스) 문제라 mid로 봤습니다. <b>단계마다 필요한 리소스가 다르면 → 태스크 단위로 머신·GPU 지정</b>을 가져가면 됩니다.",
  question: {
    en: "Agent Platform Pipelines のパイプラインで、データ準備ステップは CPU のみで十分な一方、トレーニング ステップには GPU が必要です。コストを抑えつつ両方を実行する構成として最も適したものはどれですか。",
    ko: "Agent Platform Pipelines의 파이프라인에서, 데이터 준비 단계는 CPU만으로 충분한 반면, 학습 단계에는 GPU가 필요합니다. 비용을 억제하면서 양쪽을 실행하는 구성으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "パイプライン全体を GPU 付きのマシンタイプで実行する", ko: "파이프라인 전체를 GPU가 달린 머신 유형으로 실행한다" },
    B: { en: "パイプライン全体を CPU のみで実行する", ko: "파이프라인 전체를 CPU만으로 실행한다" },
    C: { en: "データ準備とトレーニングを別々のパイプラインに分け、手動で順に起動する", ko: "데이터 준비와 학습을 별도의 파이프라인으로 나누고, 수동으로 차례로 기동한다" },
    D: { en: "コンポーネントごとに必要なマシンタイプとアクセラレータを指定する", ko: "컴포넌트마다 필요한 머신 유형과 액셀러레이터를 지정한다" }
  },
  explanation: {
    A: { en: "GPU を必要としないステップでも課金され、コストの無駄が生じます。", ko: "GPU를 필요로 하지 않는 단계에서도 과금되어, 비용 낭비가 생깁니다." },
    B: { en: "トレーニング ステップに必要な GPU が割り当てられず、学習時間が大幅に伸びるか実行できません。", ko: "학습 단계에 필요한 GPU가 할당되지 않아, 학습 시간이 대폭 늘어나거나 실행할 수 없습니다." },
    C: { en: "資源の指定という課題に対して過剰な分割であり、手動の連携という運用負荷も生みます。", ko: "자원 지정이라는 과제에 대해 과잉 분할이며, 수동 연계라는 운영 부하도 만듭니다." },
    D: { en: "正解です。ステップ単位で計算資源を指定できるため、GPU が必要なステップにだけ割り当ててコストを抑えられます。", ko: "정답입니다. 단계 단위로 계산 자원을 지정할 수 있으므로, GPU가 필요한 단계에만 할당해 비용을 억제할 수 있습니다." }
  },
  explanationAll: {
    en: "Agent Platform Pipelines では、タスク単位で CPU やメモリの上限、アクセラレータの種類と数を指定でき、指定した構成に最も近いマシンタイプが選ばれます。コンポーネントをカスタム トレーニング ジョブとして実行すれば、マシンタイプを直接指定することもできます。CPU のみで足りるステップには軽量なマシンを、GPU を必要とするトレーニング ステップにはアクセラレータ付きのマシンを割り当てることで、必要な性能を確保しながらコストを最小化できます。パイプライン全体で構成を統一すると、どちらかで無駄か不足が生じます。",
    ko: "Agent Platform Pipelines에서는 태스크 단위로 CPU나 메모리의 상한, 액셀러레이터의 종류와 수를 지정할 수 있고, 지정한 구성에 가장 가까운 머신 유형이 선택됩니다. 컴포넌트를 커스텀 학습 작업으로 실행하면, 머신 유형을 직접 지정할 수도 있습니다. CPU만으로 충분한 단계에는 경량 머신을, GPU를 필요로 하는 학습 단계에는 액셀러레이터가 달린 머신을 할당함으로써, 필요한 성능을 확보하면서 비용을 최소화할 수 있습니다. 파이프라인 전체에서 구성을 통일하면, 어느 한쪽에서 낭비나 부족이 생깁니다."
  },
  refs: [],
  keywords: [
    ["データ準備ステップは CPU のみで十分", "단계마다 필요한 리소스가 다름", "A(전체 GPU: 낭비)"],
    ["トレーニング ステップには GPU が必要", "GPU가 없으면 학습 지연·불가", "B(전체 CPU: 부족)"],
    ["コストを抑えつつ両方を実行", "단계 단위 리소스 지정", "D 정답"],
    ["別々のパイプライン + 手動", "과잉 분할·수동 연계 부하", "C"]
  ],
  keywordNote: "“전체 통일(A·B)”은 낭비 아니면 부족, “분할 + 수동(C)”은 자동화 위반입니다. 파이프라인은 태스크마다 리소스를 따로 줄 수 있다는 점이 핵심입니다.",
  whyWrong: "",
  whyRight: "<p>Agent Platform Pipelines는 <mark>태스크(컴포넌트) 단위</mark>로 CPU·메모리 상한과 <mark>액셀러레이터 종류·수</mark>를 지정할 수 있고, 지정에 가장 가까운 머신 유형이 자동 선택됩니다.</p><pre><code>@dsl.pipeline\ndef pipeline():\n    prep = prepare_data_op()                 # CPU만\n    prep.set_cpu_limit('4').set_memory_limit('16G')\n    train = train_op(data=prep.outputs['out'])\n    train.set_accelerator_type('NVIDIA_TESLA_T4').set_accelerator_limit(1)\n\n머신 유형을 직접 지정하려면 → 컴포넌트를 커스텀 학습 작업으로 실행\n  (create_custom_training_job_from_component 등)</code></pre><p>GPU가 필요한 단계에만 GPU를 할당하므로 성능을 확보하면서 비용을 최소화합니다.</p>",
  others: {
    A: "전체를 GPU 머신으로 실행하면 GPU가 필요 없는 데이터 준비 단계에도 GPU 요금이 붙습니다.",
    B: "전체를 CPU로 실행하면 학습 단계에 GPU가 없어 학습 시간이 크게 늘거나 실행할 수 없습니다.",
    C: "파이프라인을 나누고 수동으로 차례로 기동하는 것은 리소스 지정 문제에 대한 과잉 분할이고, 수동 연계라는 운영 부하도 생깁니다."
  },
  rules: [
    ["단계마다 필요한 리소스(CPU/GPU)가 다름 + 비용 억제", "컴포넌트(태스크)별 머신·액셀러레이터 지정"],
    ["머신 유형을 정확히 지정하고 싶음", "컴포넌트를 커스텀 학습 작업으로 실행"],
    ["파이프라인 전체를 한 구성으로 통일", "낭비 또는 부족(오답)"],
    ["파이프라인 분할 + 수동 기동", "자동화 위반·운영 부하(오답)"]
  ],
  oneLine: "파이프라인에서 단계마다 필요한 리소스가 다르면, 컴포넌트(태스크)마다 머신 유형과 액셀러레이터를 지정해 GPU가 필요한 단계에만 할당한다.",
  tip: "파이프라인 설정은 “단계 단위로”: 조건 분기(3세트 Q36), 리소스(이번), 캐시(실행 캐싱). 일본어: アクセラレータ = 액셀러레이터, マシンタイプ = 머신 유형, タスク単位 = 태스크 단위, 課金 = 과금, 過剰な分割 = 과잉 분할."
},
{
  id: 338,
  title: "여러 ML 팀이 비슷한 파이프라인을 따로 구현 → 공통 컴포넌트·파이프라인을 템플릿으로 공개해 각 팀이 참조(Artifact Registry의 KFP 템플릿 저장소)",
  added: "2026-12-09",
  tags: ["파이프라인 템플릿", "재사용 컴포넌트", "Artifact Registry", "표준화", "Agent Platform Pipelines", "팀 협업"],
  mine: "A",
  correct: "A",
  section: "5.1",
  freq: "high",
  freqNote: "시험 가이드 5.1 “템플릿 또는 커스텀 솔루션으로 파이프라인 구축”에 직접 해당하고 CLAUDE.md 기준 high(Pipelines)입니다. <b>팀 간 표준화·재사용 → 검증된 컴포넌트·템플릿을 Artifact Registry로 공유</b>를 가져가면 됩니다.",
  question: {
    en: "組織内で複数の ML チームが、Agent Platform Pipelines で同じような前処理とトレーニングのパイプラインをそれぞれ個別に実装しています。標準化と再利用を進めたいです。最も適した取り組みはどれですか。",
    ko: "조직 내에서 여러 ML 팀이, Agent Platform Pipelines에서 비슷한 전처리와 학습 파이프라인을 각각 개별적으로 구현하고 있습니다. 표준화와 재사용을 추진하고 싶습니다. 가장 적합한 대처는 무엇입니까?"
  },
  options: {
    A: { en: "共通のコンポーネントとパイプラインをテンプレートとして公開し、各チームが参照して使う", ko: "공통 컴포넌트와 파이프라인을 템플릿으로 공개하고, 각 팀이 참조해서 사용한다" },
    B: { en: "各チームのパイプラインを 1 つの巨大なパイプラインに統合する", ko: "각 팀의 파이프라인을 1개의 거대한 파이프라인으로 통합한다" },
    C: { en: "パイプラインの実装を 1 つの基盤チームに集約し、他チームはチケットで依頼する運用にする", ko: "파이프라인 구현을 1개의 기반 팀에 집약하고, 다른 팀은 티켓으로 의뢰하는 운영으로 한다" },
    D: { en: "各チームが独自に実装を続け、定期的に成果を共有する会議を設ける", ko: "각 팀이 독자적으로 구현을 계속하고, 정기적으로 성과를 공유하는 회의를 둔다" }
  },
  explanation: {
    A: { en: "正解です。検証済みの部品を組織で共有すれば、実装の重複を減らしつつ品質と標準を揃えられます。", ko: "정답입니다. 검증된 부품을 조직에서 공유하면, 구현의 중복을 줄이면서 품질과 표준을 맞출 수 있습니다." },
    B: { en: "チームごとに異なる要件を無理に統合することになり、変更の影響範囲が広がって保守が困難になります。", ko: "팀마다 다른 요건을 무리하게 통합하게 되어, 변경의 영향 범위가 넓어지고 유지보수가 어려워집니다." },
    C: { en: "依頼の滞留がボトルネックとなり、各チームの試行錯誤の速度が大きく落ちます。", ko: "의뢰의 적체가 병목이 되어, 각 팀의 시행착오 속도가 크게 떨어집니다." },
    D: { en: "情報共有にはなりますが、実装の重複という課題そのものは解消されません。", ko: "정보 공유는 되지만, 구현의 중복이라는 과제 자체는 해소되지 않습니다." }
  },
  explanationAll: {
    en: "複数チームでの標準化と再利用は、検証済みのコンポーネントとパイプラインをテンプレートとして公開し、各チームがそれを参照して自分の要件に合わせて組み合わせる形が適します。Artifact Registry は Kubeflow パイプライン テンプレートの形式に対応しており、コンパイル済みのテンプレートを組織で共有するリポジトリとして利用できます。共通部分の改善が全チームに波及し、品質とセキュリティの基準も揃います。統合や集約は柔軟性とスピードを損ない、会議による共有だけでは重複が解消されません。",
    ko: "여러 팀에서의 표준화와 재사용은, 검증된 컴포넌트와 파이프라인을 템플릿으로 공개하고, 각 팀이 그것을 참조해 자신의 요건에 맞춰 조합하는 형태가 적합합니다. Artifact Registry는 Kubeflow 파이프라인 템플릿 형식에 대응하고 있어, 컴파일된 템플릿을 조직에서 공유하는 저장소로 이용할 수 있습니다. 공통 부분의 개선이 모든 팀에 파급되고, 품질과 보안 기준도 맞춰집니다. 통합이나 집약은 유연성과 속도를 해치고, 회의에 의한 공유만으로는 중복이 해소되지 않습니다."
  },
  refs: [],
  keywords: [
    ["同じような…それぞれ個別に実装", "구현 중복 → 공통 부품화", "D(회의 공유: 중복 그대로)"],
    ["標準化と再利用", "검증된 컴포넌트·템플릿 공개 + 각 팀이 참조·조합", "A 정답"],
    ["1 つの巨大なパイプライン", "다른 요건 강제 통합 → 영향 범위·유지보수 악화", "B"],
    ["基盤チームに集約…チケット", "의뢰 적체가 병목 → 실험 속도 저하", "C"]
  ],
  keywordNote: "“표준화 + 재사용”의 답은 “공유 부품 + 각 팀의 자율 조합”입니다. 통합(B)·집중(C)은 유연성과 속도를, 회의(D)는 중복 해소를 놓칩니다.",
  whyWrong: "",
  whyRight: "<p>검증된 <mark>공통 컴포넌트·파이프라인을 템플릿으로 공개</mark>하고 각 팀이 참조해 자기 요건에 맞게 조합합니다. 저장소로는 <mark>Artifact Registry</mark>의 Kubeflow Pipelines(KFP) 템플릿 형식 저장소를 씁니다.</p><pre><code>플랫폼(공통) 측: 전처리·학습·평가 컴포넌트 작성·검증 → 컴파일\n              → Artifact Registry(KFP 저장소)에 템플릿 업로드(버전·태그 관리)\n각 팀       : 템플릿을 참조 → parameter_values만 바꿔 실행, 또는 컴포넌트를 조합\n효과        : 중복 구현↓, 공통 부분 개선이 전 팀에 파급, 품질·보안 기준 통일</code></pre><p>2세트 Q37(같은 절차를 여러 프로젝트에서 파라미터만 바꿔 재사용 → 파라미터화 + Artifact Registry 템플릿)의 조직 확장판입니다.</p>",
  others: {
    B: "거대한 하나로 통합하면 팀마다 다른 요건을 억지로 묶게 되어, 변경 영향 범위가 넓어지고 유지보수가 어려워집니다.",
    C: "기반 팀 집중 + 티켓 의뢰는 의뢰 적체가 병목이 되어 각 팀의 시행착오 속도가 크게 떨어집니다.",
    D: "정기 공유 회의는 정보 공유일 뿐, 구현 중복이라는 과제 자체는 해소되지 않습니다."
  },
  rules: [
    ["여러 팀의 비슷한 파이프라인 표준화·재사용", "공통 컴포넌트·파이프라인 템플릿 공개(Artifact Registry KFP 저장소), 각 팀이 참조·조합"],
    ["같은 절차를 경로·파라미터만 바꿔 재사용", "파라미터화 + 1회 컴파일 + 템플릿 등록(2세트 Q37)"],
    ["거대 통합·기반 팀 집중", "유연성·속도 저하(오답)"],
    ["회의로 공유만", "중복 미해소(오답)"]
  ],
  oneLine: "여러 팀이 비슷한 파이프라인을 따로 만들고 있으면, 검증된 공통 컴포넌트·파이프라인을 템플릿(Artifact Registry)으로 공개해 각 팀이 참조·조합하게 한다.",
  tip: "재사용 단위: 컴포넌트(부품) → 파이프라인 템플릿(조립품), 공유 장소는 Artifact Registry. 일본어: テンプレート = 템플릿, 再利用 = 재사용, 標準化 = 표준화, 検証済み = 검증된, 基盤チーム = 기반(플랫폼) 팀, 滞留 = 적체, 試行錯誤 = 시행착오, 波及 = 파급."
},
{
  id: 339,
  title: "특징 생성 파이프라인과 학습 파이프라인을 분리하는 이점 → 특징을 여러 모델에서 재사용 + 각각 다른 빈도로 실행(정확도·데이터 양·실행 시간 개선은 아님)",
  added: "2026-12-09",
  tags: ["특징 파이프라인", "학습 파이프라인", "파이프라인 분리", "재사용", "Feature Store", "책임 분리"],
  mine: "B",
  correct: "B",
  section: "5.1",
  freq: "mid",
  freqNote: "시험 가이드 5.1 파이프라인 설계에 속하는 개념 문제라 mid로 봤습니다. <b>파이프라인 분리 = 재사용 + 독립 실행 빈도(책임 분리), “必ず” 성능 향상은 아님</b>만 가져가면 됩니다.",
  question: {
    en: "特徴量の生成処理と、モデルのトレーニング処理を別々のパイプラインに分ける構成を検討しています。この分離によって得られる利点として最も適切なものはどれですか。",
    ko: "특징량의 생성 처리와 모델의 학습 처리를 별도의 파이프라인으로 나누는 구성을 검토하고 있습니다. 이 분리로 얻을 수 있는 이점으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "モデルの予測精度が必ず向上する", ko: "모델의 예측 정확도가 반드시 향상된다" },
    B: { en: "生成した特徴量を複数のモデルで再利用でき、それぞれを異なる頻度で実行できる", ko: "생성한 특징량을 여러 모델에서 재사용할 수 있고, 각각을 다른 빈도로 실행할 수 있다" },
    C: { en: "トレーニングに必要なデータ量が削減される", ko: "학습에 필요한 데이터 양이 줄어든다" },
    D: { en: "パイプラインの総実行時間が必ず短縮される", ko: "파이프라인의 총 실행 시간이 반드시 단축된다" }
  },
  explanation: {
    A: { en: "パイプラインの分割は構成上の設計であり、それ自体が精度を高めるものではありません。", ko: "파이프라인의 분할은 구성상의 설계이며, 그 자체가 정확도를 높이는 것은 아닙니다." },
    B: { en: "正解です。特徴量を独立した成果物として管理することで、複数のモデルから共有でき、更新の頻度も個別に設計できます。", ko: "정답입니다. 특징량을 독립된 산출물로 관리함으로써, 여러 모델에서 공유할 수 있고, 갱신 빈도도 개별적으로 설계할 수 있습니다." },
    C: { en: "処理を分けても、学習に必要なデータの量は変わりません。", ko: "처리를 나눠도, 학습에 필요한 데이터의 양은 바뀌지 않습니다." },
    D: { en: "分割によってオーケストレーションが増えるため、総実行時間が必ず短くなるとは限りません。", ko: "분할에 의해 오케스트레이션이 늘어나므로, 총 실행 시간이 반드시 짧아진다고는 할 수 없습니다." }
  },
  explanationAll: {
    en: "特徴量パイプラインとトレーニング パイプラインを分けると、特徴量が独立した成果物として管理されるため、複数のモデルから同じ特徴量を再利用できます。また、特徴量の更新は日次、モデルの再トレーニングは週次といったように、それぞれ適した頻度で実行できます。分割は再利用性と責務の明確化のための設計であり、精度やデータ量、実行時間を直接改善するものではありません。",
    ko: "특징량 파이프라인과 학습 파이프라인을 나누면, 특징량이 독립된 산출물로 관리되므로, 여러 모델에서 같은 특징량을 재사용할 수 있습니다. 또한 특징량 갱신은 일별, 모델 재학습은 주별과 같이, 각각 적합한 빈도로 실행할 수 있습니다. 분할은 재사용성과 책임 명확화를 위한 설계이며, 정확도나 데이터 양, 실행 시간을 직접 개선하는 것은 아닙니다."
  },
  refs: [],
  keywords: [
    ["別々のパイプラインに分ける", "설계(구성) 변경 = 재사용·책임 분리", "B 정답"],
    ["必ず向上 / 必ず短縮", "설계 변경으로 성능이 “반드시” 좋아지지 않음", "A·D(절대 표현)"],
    ["データ量が削減", "분할해도 학습 데이터 양은 그대로", "C"]
  ],
  keywordNote: "“必ず”가 붙은 보기(A·D)는 설계 문제에서 거의 항상 오답입니다(3세트 Q24의 “自動で” 절대 표현과 같은 계열).",
  whyWrong: "",
  whyRight: "<p>특징 생성과 학습을 나누면 <mark>특징이 독립된 산출물</mark>(예: Feature Store·BigQuery 테이블)이 되어, ① <b>여러 모델이 같은 특징을 재사용</b>하고 ② <b>각자 맞는 빈도로 실행</b>할 수 있습니다.</p><pre><code>특징 파이프라인(일별)  : 원천 데이터 → 특징 생성 → Feature Store / BigQuery\n                                            ├→ 모델 A 학습 파이프라인(주별)\n                                            ├→ 모델 B 학습 파이프라인(월별)\n                                            └→ 온라인 서빙(같은 정의 → 스큐 방지)\n\n분리의 이점: 재사용, 독립 실행 빈도, 책임(담당) 명확화\n분리로 “안” 되는 것: 정확도↑, 데이터 양↓, 실행 시간 단축(오케스트레이션은 오히려 늘어남)</code></pre>",
  others: {
    A: "파이프라인 분할은 구성 설계일 뿐, 그 자체로 정확도를 높이지 않습니다(“必ず”도 절대 표현).",
    C: "처리를 나눠도 학습에 필요한 데이터 양은 같습니다.",
    D: "분할하면 오케스트레이션(단계 간 연계)이 늘어나므로 총 실행 시간이 반드시 짧아지지는 않습니다."
  },
  rules: [
    ["특징 파이프라인 / 학습 파이프라인 분리의 이점", "특징 재사용(여러 모델) + 각자 다른 실행 빈도 + 책임 분리"],
    ["특징을 여러 모델·서빙에서 공유", "Feature Store 등 독립 산출물로 관리(스큐 방지)"],
    ["“必ず” 정확도↑·실행 시간↓", "설계 변경은 성능을 보장하지 않음(오답)"]
  ],
  oneLine: "특징 생성과 학습 파이프라인을 나누면 특징을 여러 모델에서 재사용하고 각각 다른 빈도로 실행할 수 있다(정확도·데이터 양·실행 시간이 좋아지는 것은 아님).",
  tip: "설계 이점 = 재사용·독립성·책임 분리, 성능 보장이 아님. “必ず”는 소거. 일본어: 特徴量パイプライン = 특징 파이프라인, 成果物 = 산출물, 責務の明確化 = 책임 명확화, 頻度 = 빈도, 日次 / 週次 = 일별 / 주별."
},
{
  id: 340,
  title: "ML 고유 자동 테스트 중 가장 중요한 것 → 특징 생성 로직이 기대한 값을 반환하는지 단위 테스트(예측값 완전 일치·실행 시간·로그 행 수는 불안정·무의미)",
  added: "2026-12-09",
  tags: ["ML 테스트", "단위 테스트", "특징 생성", "CI", "학습-서빙 스큐", "MLOps"],
  mine: "C",
  correct: "C",
  section: "5.2",
  freq: "mid",
  freqNote: "시험 가이드 5.2 CI/CD/CT 파이프라인에 속하는 ML 테스트 개념 문제라 mid로 봤습니다. <b>ML 코드 테스트의 핵심 = 특징 변환 로직의 입력-기대 출력 단위 테스트</b>만 가져가면 됩니다.",
  question: {
    en: "ML システムの品質を保つため、コードに対する自動テストを整備します。ML 固有のテストとして最も重要度が高いものはどれですか。",
    ko: "ML 시스템의 품질을 유지하기 위해, 코드에 대한 자동 테스트를 정비합니다. ML 고유의 테스트로서 가장 중요도가 높은 것은 무엇입니까?"
  },
  options: {
    A: { en: "モデルの予測結果が特定の固定値と完全に一致するかを検証するテスト", ko: "모델의 예측 결과가 특정 고정값과 완전히 일치하는지를 검증하는 테스트" },
    B: { en: "トレーニングの実行時間が毎回同じであることを検証するテスト", ko: "학습의 실행 시간이 매번 같은 것을 검증하는 테스트" },
    C: { en: "特徴量生成のロジックが期待どおりの値を返すかを検証するテスト", ko: "특징량 생성 로직이 기대대로의 값을 반환하는지를 검증하는 테스트" },
    D: { en: "ログの出力行数が一定であることを検証するテスト", ko: "로그의 출력 행 수가 일정한 것을 검증하는 테스트" }
  },
  explanation: {
    A: { en: "学習は確率的な要素を含むため、予測値の完全一致を要求するテストは容易に壊れ、保守できません。", ko: "학습은 확률적인 요소를 포함하므로, 예측값의 완전 일치를 요구하는 테스트는 쉽게 깨지고, 유지보수할 수 없습니다." },
    B: { en: "実行時間は環境や負荷に左右されるため、品質を測る自動テストとして機能しません。", ko: "실행 시간은 환경이나 부하에 좌우되므로, 품질을 재는 자동 테스트로서 기능하지 않습니다." },
    C: { en: "正解です。特徴量の計算はトレーニングとサービングの両方に影響し、誤りが静かに精度を蝕むため、自動テストの価値が特に高い領域です。", ko: "정답입니다. 특징량 계산은 학습과 서빙 양쪽에 영향을 주고, 오류가 조용히 정확도를 갉아먹으므로, 자동 테스트의 가치가 특히 높은 영역입니다." },
    D: { en: "ログの量は品質を表さず、検証する意味がほとんどありません。", ko: "로그의 양은 품질을 나타내지 않아, 검증할 의미가 거의 없습니다." }
  },
  explanationAll: {
    en: "ML システムでは、コードが例外なく動くことよりも、データの変換が意図どおりであることのほうが品質への影響が大きくなります。特徴量生成のロジックに対して、代表的な入力と期待される出力の組で検証する単体テストを整備すると、静かに精度を損なう不具合を早期に捕捉できます。予測値の完全一致や実行時間の一致を要求するテストは、確率的な要素や環境差により不安定になります。",
    ko: "ML 시스템에서는 코드가 예외 없이 동작하는 것보다, 데이터 변환이 의도대로인 것이 품질에 대한 영향이 더 커집니다. 특징량 생성 로직에 대해, 대표적인 입력과 기대되는 출력의 쌍으로 검증하는 단위 테스트를 정비하면, 조용히 정확도를 해치는 결함을 조기에 포착할 수 있습니다. 예측값의 완전 일치나 실행 시간의 일치를 요구하는 테스트는, 확률적인 요소나 환경 차이에 의해 불안정해집니다."
  },
  refs: [],
  keywords: [
    ["ML 固有のテスト", "예외 없이 동작보다 데이터 변환이 의도대로인지가 핵심", "C 정답(특징 생성 로직)"],
    ["予測結果が特定の固定値と完全に一致", "학습의 확률성 → 쉽게 깨지는 테스트", "A"],
    ["実行時間が毎回同じ / ログの出力行数", "환경 의존·품질과 무관", "B·D"]
  ],
  keywordNote: "ML 버그는 예외를 던지지 않고 “조용히” 정확도를 깎습니다(silent failure). 그래서 변환 로직을 입력-기대 출력 쌍으로 고정 검증하는 것이 가장 가치가 큽니다.",
  whyWrong: "",
  whyRight: "<p>ML 시스템의 버그는 대개 <b>예외 없이 조용히</b> 정확도를 깎습니다(단위 변환 실수, 결측 처리 차이, 원-핫 순서 뒤바뀜 등). 특징 계산은 <b>학습과 서빙 양쪽</b>에 쓰이므로 틀리면 학습-서빙 스큐까지 만듭니다. 그래서 <mark>특징 생성 로직의 단위 테스트</mark>(대표 입력 → 기대 출력)가 가장 가치가 큽니다.</p><pre><code>def test_days_since_last_purchase():\n    assert days_since(\"2026-12-01\", today=\"2026-12-09\") == 8\ndef test_missing_income_imputed_with_median():\n    assert impute_income(None, median=500) == 500\n\nCI(Cloud Build)에서 코드 변경마다 실행 → 조용한 결함을 학습 전에 차단\n\n불안정한 테스트: 예측값 완전 일치(확률적 학습), 실행 시간 일치(환경 차이)\n무의미한 테스트: 로그 행 수</code></pre><p>모델 품질 자체는 테스트 대신 <b>평가 게이트</b>(지표가 기준 이상, 3세트 Q35)로 허용 범위를 두고 검증합니다.</p>",
  others: {
    A: "학습에는 확률적 요소(초기화·셔플)가 있어 예측값 완전 일치를 요구하는 테스트는 쉽게 깨지고 유지보수할 수 없습니다. 모델 품질은 허용 범위가 있는 평가 지표 게이트로 확인합니다.",
    B: "실행 시간은 환경·부하에 좌우되므로 품질 테스트로 기능하지 않습니다.",
    D: "로그 행 수는 품질을 나타내지 않아 검증할 의미가 거의 없습니다."
  },
  rules: [
    ["ML 고유 코드 테스트 중 가장 중요", "특징 생성(데이터 변환) 로직의 단위 테스트(입력 → 기대 출력)"],
    ["모델 품질 확인", "완전 일치 테스트 ✕ → 평가 지표가 기준 이상인지 게이트(3세트 Q35)"],
    ["학습 전 데이터 이상", "데이터 검증(스키마·통계, Q42)"],
    ["실행 시간·로그 행 수 테스트", "환경 의존·품질 무관(오답)"]
  ],
  oneLine: "ML 시스템의 코드 테스트에서 가장 중요한 것은 특징 생성 로직이 기대한 값을 반환하는지 확인하는 단위 테스트다(조용히 정확도를 깎는 결함을 조기 차단).",
  tip: "ML 테스트 3층: 코드(특징 로직 단위 테스트) → 데이터(스키마·통계 검증) → 모델(평가 게이트·서빙 동작). 일본어: 単体テスト = 단위 테스트, 特徴量生成 = 특징 생성, 確率的 = 확률적, 蝕む = 갉아먹다, 捕捉 = 포착, 不具合 = 결함."
},
{
  id: 341,
  title: "데이터 검증 vs 모델 검증의 역할 차이 → 데이터 검증 = 학습 전 입력 데이터 품질, 모델 검증 = 학습 후 모델 성능·타당성",
  added: "2026-12-09",
  tags: ["데이터 검증", "모델 검증", "MLOps", "파이프라인", "품질 게이트"],
  mine: "C",
  correct: "C",
  section: "5.1",
  freq: "high",
  freqNote: "시험 가이드 5.1 “データとモデルの検証” 항목을 정의 그대로 묻는 문제라 high입니다. <b>데이터 검증 = 학습 전·입력 품질, 모델 검증 = 학습 후·성능·타당성</b>을 가져가면 됩니다.",
  question: {
    en: "MLOps の文脈で語られるデータ検証とモデル検証について、その役割の違いとして最も適切な説明はどれですか。",
    ko: "MLOps의 맥락에서 이야기되는 데이터 검증과 모델 검증에 대해, 그 역할의 차이로서 가장 적절한 설명은 무엇입니까?"
  },
  options: {
    A: { en: "データ検証はトレーニング後に、モデル検証はトレーニング前に実行する", ko: "데이터 검증은 학습 후에, 모델 검증은 학습 전에 실행한다" },
    B: { en: "データ検証とモデル検証はどちらも推論時にのみ実行する", ko: "데이터 검증과 모델 검증은 둘 다 추론 시에만 실행한다" },
    C: { en: "データ検証は入力データの品質を、モデル検証は学習済みモデルの性能と妥当性を確認する", ko: "데이터 검증은 입력 데이터의 품질을, 모델 검증은 학습된 모델의 성능과 타당성을 확인한다" },
    D: { en: "データ検証とモデル検証は同じ処理を指す別名である", ko: "데이터 검증과 모델 검증은 같은 처리를 가리키는 다른 이름이다" }
  },
  explanation: {
    A: { en: "順序が逆です。データ検証は学習の前、モデル検証は学習の後に実行します。", ko: "순서가 반대입니다. 데이터 검증은 학습 전, 모델 검증은 학습 후에 실행합니다." },
    B: { en: "両者はいずれもパイプラインの中で実行されるものであり、推論時に限定されません。", ko: "둘 다 파이프라인 안에서 실행되는 것이며, 추론 시에 한정되지 않습니다." },
    C: { en: "正解です。パイプライン上で前者は学習の前段、後者は学習の後段に置かれ、確認する対象が異なります。", ko: "정답입니다. 파이프라인상에서 전자는 학습의 앞 단계, 후자는 학습의 뒤 단계에 놓이며, 확인하는 대상이 다릅니다." },
    D: { en: "確認する対象も配置される段階も異なる、別々の工程です。", ko: "확인하는 대상도 배치되는 단계도 다른, 별개의 공정입니다." }
  },
  explanationAll: {
    en: "データ検証は、パイプラインに入ってきたデータがスキーマや統計的な期待に沿っているかを学習の前段で確認する工程です。モデル検証は、学習済みモデルの評価指標が基準を満たすか、現行モデルを上回るか、公平性やサービング環境での動作に問題がないかを学習の後段で確認する工程です。両者を組み合わせることで、劣悪なデータでの学習と、劣化したモデルのデプロイの双方を防げます。",
    ko: "데이터 검증은, 파이프라인에 들어온 데이터가 스키마나 통계적인 기대에 부합하는지를 학습의 앞 단계에서 확인하는 공정입니다. 모델 검증은, 학습된 모델의 평가 지표가 기준을 충족하는지, 현행 모델을 웃도는지, 공정성이나 서빙 환경에서의 동작에 문제가 없는지를 학습의 뒤 단계에서 확인하는 공정입니다. 둘을 조합함으로써, 열악한 데이터로의 학습과, 열화된 모델의 배포 양쪽을 막을 수 있습니다."
  },
  refs: [],
  keywords: [
    ["データ検証", "학습 전: 스키마·통계 기대 부합(입력 품질)", "A(순서 반대)"],
    ["モデル検証", "학습 후: 지표 기준·현행 대비·공정성·서빙 동작", "C 정답"],
    ["推論時にのみ / 同じ処理の別名", "둘 다 파이프라인 안의 별개 공정", "B·D"]
  ],
  keywordNote: "대상(데이터 vs 모델)과 위치(학습 전 vs 후) 두 축으로 구분합니다. 둘을 합쳐야 “나쁜 데이터로 학습”과 “열화 모델 배포”를 모두 막습니다.",
  whyWrong: "",
  whyRight: "<p>두 검증은 <b>대상</b>과 <b>위치</b>가 다릅니다.</p><pre><code>             대상                         위치      막는 것                TFX\n데이터 검증   입력 데이터(스키마·분포·결측)    학습 전   나쁜 데이터로 학습      StatisticsGen·SchemaGen·ExampleValidator\n모델 검증     학습된 모델(지표 기준·현행 대비   학습 후   열화 모델 배포          Evaluator·InfraValidator\n             ·공정성·서빙 동작)\n\n파이프라인: 데이터 수집 → <mark>데이터 검증</mark> → 전처리 → 학습 → <mark>모델 검증</mark> → 등록·배포</code></pre>",
  others: {
    A: "순서가 반대입니다. 데이터 검증은 학습 전, 모델 검증은 학습 후입니다.",
    B: "둘 다 파이프라인 안에서 실행되는 공정으로, 추론 시에 한정되지 않습니다(추론 시 입력 검증은 3세트 Q33의 별도 주제).",
    D: "확인 대상도 배치 단계도 다른 별개의 공정입니다."
  },
  rules: [
    ["데이터 검증", "학습 전, 입력 데이터의 스키마·통계 확인(Q42)"],
    ["모델 검증", "학습 후, 지표 기준·현행 모델 대비·공정성·서빙 동작 확인(3세트 Q35)"],
    ["둘의 조합 효과", "나쁜 데이터 학습 + 열화 모델 배포 둘 다 방지"]
  ],
  oneLine: "데이터 검증은 학습 전에 입력 데이터의 품질을, 모델 검증은 학습 후에 모델의 성능과 타당성을 확인한다.",
  tip: "“データ → 前, モデル → 後”. 일본어: データ検証 = 데이터 검증, モデル検証 = 모델 검증, 妥当性 = 타당성, 前段 / 後段 = 앞 단계 / 뒤 단계, 劣悪なデータ = 열악한 데이터, 劣化 = 열화, 工程 = 공정."
},
{
  id: 342,
  title: "매일 재학습 파이프라인 비용 초과(전체 데이터 재읽기·변화 없는 전처리 매번 실행) 2가지 → 실행 캐시로 변화 없는 단계 재실행 회피 + 실행 빈도를 비즈니스 요건에 맞게 재검토",
  added: "2026-12-09",
  tags: ["실행 캐시", "재학습 빈도", "비용 최적화", "Agent Platform Pipelines", "이벤트 기반 재학습"],
  mine: "CD",
  correct: "CD",
  section: ["5.1", "5.2"],
  freq: "high",
  freqNote: "시험 가이드 5.1(파이프라인)·5.2(재학습 정책)에 걸치고 CLAUDE.md 기준 high(Pipelines·재학습)입니다. <b>파이프라인 비용 = 낭비 계산 제거(실행 캐시) + 빈도 적정화(간격·이벤트 기반)</b>를 가져가면 됩니다.",
  question: {
    en: "Agent Platform Pipelines で毎日実行している再トレーニング パイプラインのコストが想定を大きく超えています。実行のたびに全データを読み直し、変化のない前処理も毎回実行しています。コスト削減の取り組みとして適切なものを 2 つ選んでください。",
    ko: "Agent Platform Pipelines에서 매일 실행하고 있는 재학습 파이프라인의 비용이 예상을 크게 넘고 있습니다. 실행할 때마다 전체 데이터를 다시 읽고, 변화가 없는 전처리도 매번 실행하고 있습니다. 비용 절감 대처로 적절한 것을 2개 고르십시오."
  },
  options: {
    A: { en: "すべてのコンポーネントを GPU 付きのマシンタイプで実行する", ko: "모든 컴포넌트를 GPU가 달린 머신 유형으로 실행한다" },
    B: { en: "パイプラインの実行ログの保存期間を延長する", ko: "파이프라인 실행 로그의 보존 기간을 연장한다" },
    C: { en: "入力とコンポーネント定義が変わらないステップは、キャッシュを活用して再実行を避ける", ko: "입력과 컴포넌트 정의가 바뀌지 않는 단계는, 캐시를 활용해 재실행을 피한다" },
    D: { en: "実行頻度がビジネス要件に対して過剰でないかを見直し、必要に応じて間隔を延ばす", ko: "실행 빈도가 비즈니스 요건에 비해 과잉이 아닌지 재검토하고, 필요에 따라 간격을 늘린다" },
    E: { en: "パイプラインの実行を手動起動に切り替える", ko: "파이프라인 실행을 수동 기동으로 전환한다" }
  },
  explanation: {
    A: { en: "GPU を必要としないステップにも高価な資源を割り当てることになり、コストが増加します。", ko: "GPU를 필요로 하지 않는 단계에도 고가의 자원을 할당하게 되어, 비용이 증가합니다." },
    B: { en: "ログの保管期間は計算コストと無関係で、むしろストレージ費用が増えます。", ko: "로그의 보관 기간은 계산 비용과 무관하며, 오히려 스토리지 비용이 늘어납니다." },
    C: { en: "正解です。変化のないステップの実行をスキップすれば、計算資源の消費をそのまま削減できます。", ko: "정답입니다. 변화가 없는 단계의 실행을 건너뛰면, 계산 자원의 소비를 그대로 줄일 수 있습니다." },
    D: { en: "正解です。データの変化の速さに対して毎日の再トレーニングが必要かを検証し、頻度を適正化するのは有効な削減策です。", ko: "정답입니다. 데이터 변화의 속도에 비해 매일 재학습이 필요한지를 검증하고, 빈도를 적정화하는 것은 유효한 절감책입니다." },
    E: { en: "自動化を放棄することになり、実行漏れや属人化という別の問題を生みます。", ko: "자동화를 포기하는 것이 되어, 실행 누락이나 속인화라는 다른 문제를 낳습니다." }
  },
  explanationAll: {
    en: "パイプラインのコスト削減は、無駄な計算をなくすことと、実行の頻度を要件に合わせることの 2 方向で進めます。Agent Platform Pipelines は実行のたびに各タスクの入力と定義が前回と同じかを確認し、同じであれば前回の出力を再利用する実行キャッシュの仕組みを備えています。データの変化が緩やかであれば再トレーニングの間隔を延ばすか、ドリフト検知を起点に Eventarc や Cloud Run functions で起動するイベント駆動へ切り替えることでさらに削減できます。あわせてタスクごとに適切なマシン構成を選ぶことも重要です。",
    ko: "파이프라인의 비용 절감은, 낭비되는 계산을 없애는 것과, 실행 빈도를 요건에 맞추는 것의 2가지 방향으로 진행합니다. Agent Platform Pipelines는 실행할 때마다 각 태스크의 입력과 정의가 이전과 같은지를 확인하고, 같으면 이전 출력을 재사용하는 실행 캐시 구조를 갖추고 있습니다. 데이터 변화가 완만하면 재학습 간격을 늘리거나, 드리프트 감지를 기점으로 Eventarc나 Cloud Run functions로 기동하는 이벤트 기반으로 전환함으로써 더 절감할 수 있습니다. 아울러 태스크마다 적절한 머신 구성을 선택하는 것도 중요합니다."
  },
  refs: [],
  keywords: [
    ["変化のない前処理も毎回実行", "입력·정의가 같으면 이전 출력 재사용 = 실행 캐시", "C 정답"],
    ["毎日実行…コストが想定を大きく超え", "빈도가 요건 대비 과잉인지 재검토(간격↑·이벤트 기반)", "D 정답"],
    ["GPU / ログ保存期間", "비용 증가·계산 비용과 무관", "A·B"],
    ["手動起動", "자동화 포기 → 실행 누락·속인화", "E"]
  ],
  keywordNote: "비용 절감 2방향: “1회당 낭비 제거(캐시)” × “실행 횟수 적정화(빈도)”. 섹션 5에서 “手動”은 늘 오답입니다.",
  whyWrong: "",
  whyRight: "<p>파이프라인 비용 = <b>1회당 계산량 × 실행 횟수</b>이므로 두 방향으로 줄입니다.</p><pre><code>① 1회당 낭비 제거 → <mark>실행 캐시</mark>\n   각 태스크의 입력 + 컴포넌트 사양이 이전과 같으면 이전 출력 재사용(기본 활성)\n   예) 원천 데이터가 안 바뀐 전처리 단계 → 건너뜀\n② 실행 횟수 적정화 → <mark>빈도 재검토</mark>\n   데이터 변화가 완만하면 매일 → 주 1회 등으로 간격↑\n   또는 드리프트 감지 기점 이벤트 기반 재학습(Eventarc·Cloud Run functions)\n\n추가: 태스크별 알맞은 머신 구성(3세트 Q37)</code></pre>",
  others: {
    A: "모든 컴포넌트를 GPU로 실행하면 GPU가 필요 없는 단계에도 고가 자원이 붙어 비용이 늘어납니다(3세트 Q37과 반대).",
    B: "로그 보존 기간은 계산 비용과 무관하고, 늘리면 스토리지 비용이 오히려 증가합니다.",
    E: "수동 기동은 자동화를 포기하는 것이라 실행 누락·속인화라는 다른 문제를 낳습니다."
  },
  rules: [
    ["입력·정의가 같은 단계가 매번 실행", "실행 캐시(기본 활성, 캐시 키 = 입력 + 사양)"],
    ["재학습 빈도가 데이터 변화 대비 과잉", "간격 연장 또는 드리프트 기점 이벤트 기반 재학습"],
    ["단계마다 필요한 리소스가 다름", "태스크별 머신 구성(3세트 Q37)"],
    ["전체 GPU·로그 보존 연장·수동 기동", "비용↑·무관·자동화 포기(오답)"]
  ],
  oneLine: "재학습 파이프라인 비용이 크면, 변화 없는 단계는 실행 캐시로 건너뛰고, 재학습 빈도가 요건에 비해 과하지 않은지 재검토한다.",
  tip: "비용 = 1회당 × 횟수 → 캐시 × 빈도. 일본어: 実行キャッシュ = 실행 캐시, 再実行 = 재실행, 頻度の適正化 = 빈도 적정화, イベント駆動 = 이벤트 기반, 緩やか = 완만, 実行漏れ = 실행 누락, 属人化 = 속인화."
},
{
  id: 343,
  title: "프로덕션 반영에 책임자 승인 필요 + 그 전 공정은 최대한 자동화 → 검증 통과 모델을 후보로 등록까지 자동화, 프로덕션 반영만 승인 후 실행(수동 게이트 1곳)",
  added: "2026-12-09",
  tags: ["승인 게이트", "거버넌스", "CI/CD", "Model Registry", "지속적 전달", "Human-in-the-loop"],
  mine: "B",
  correct: "B",
  section: "5.2",
  freq: "high",
  freqNote: "시험 가이드 5.2 CI/CD/CT 배포에 해당하고 CLAUDE.md 기준 high(CI/CD/CT)입니다. <b>승인 필요 + 자동화 → 사람 판단이 필요한 한 지점(프로덕션 반영)만 수동 게이트, 나머지 자동</b>을 가져가면 됩니다.",
  question: {
    en: "組織のガバナンス方針により、本番環境へのモデルの反映には責任者の承認が必要です。一方で、承認までの工程はできるだけ自動化したいと考えています。最も適した構成はどれですか。",
    ko: "조직의 거버넌스 방침에 따라, 프로덕션 환경으로의 모델 반영에는 책임자의 승인이 필요합니다. 한편, 승인까지의 공정은 가능한 한 자동화하고 싶습니다. 가장 적합한 구성은 무엇입니까?"
  },
  options: {
    A: { en: "データの準備から学習、評価までを含むパイプライン全体を手動実行にし、各ステップで担当者が確認する", ko: "데이터 준비부터 학습, 평가까지를 포함하는 파이프라인 전체를 수동 실행으로 하고, 각 단계에서 담당자가 확인한다" },
    B: { en: "検証を通過したモデルを候補として登録するまでを自動化し、本番への反映だけを承認後に実行する", ko: "검증을 통과한 모델을 후보로 등록하기까지를 자동화하고, 프로덕션으로의 반영만을 승인 후에 실행한다" },
    C: { en: "承認を省略し、問題があった場合に事後承認とする", ko: "승인을 생략하고, 문제가 있었던 경우에 사후 승인으로 한다" },
    D: { en: "本番への反映を自動化し、承認は月次でまとめて記録する", ko: "프로덕션으로의 반영을 자동화하고, 승인은 월별로 모아서 기록한다" }
  },
  explanation: {
    A: { en: "自動化したいという要件に反し、確認の手間も大きくなります。", ko: "자동화하고 싶다는 요건에 반하고, 확인의 수고도 커집니다." },
    B: { en: "正解です。人手の判断が必要な一点に承認を集約し、そこに至るまでの反復作業をすべて自動化する構成です。", ko: "정답입니다. 사람의 판단이 필요한 한 지점에 승인을 집약하고, 거기에 이르기까지의 반복 작업을 모두 자동화하는 구성입니다." },
    C: { en: "ガバナンス方針に反する運用であり、要件を満たしていません。", ko: "거버넌스 방침에 반하는 운영이며, 요건을 충족하지 않습니다." },
    D: { en: "反映が承認より先に行われるため、承認を要するという方針の意図を満たしません。", ko: "반영이 승인보다 먼저 이루어지므로, 승인을 필요로 한다는 방침의 의도를 충족하지 않습니다." }
  },
  explanationAll: {
    en: "承認が必要な工程を含む場合は、人の判断が本質的に必要な一点だけを手動のゲートとして残し、それ以外を自動化するのが定石です。データの準備から学習、評価、候補モデルとしての登録までを自動で進め、責任者の承認をもって本番への反映を実行する構成にすれば、ガバナンスを守りながら反復作業の負荷を最小化できます。",
    ko: "승인이 필요한 공정을 포함하는 경우는, 사람의 판단이 본질적으로 필요한 한 지점만을 수동 게이트로 남기고, 그 외를 자동화하는 것이 정석입니다. 데이터 준비부터 학습, 평가, 후보 모델로서의 등록까지를 자동으로 진행하고, 책임자의 승인을 받아 프로덕션으로의 반영을 실행하는 구성으로 하면, 거버넌스를 지키면서 반복 작업의 부하를 최소화할 수 있습니다."
  },
  refs: [],
  keywords: [
    ["責任者の承認が必要", "프로덕션 반영 전에 사람 판단(사전 승인)", "C(사후 승인)·D(반영 후 월별 기록)"],
    ["承認までの工程はできるだけ自動化", "승인 직전까지 전부 자동", "A(전체 수동)"],
    ["候補として登録…本番への反映だけを承認後", "수동 게이트는 1곳에 집약", "B 정답"]
  ],
  keywordNote: "“승인”과 “자동화”가 충돌하는 것처럼 보이지만, 수동 게이트를 프로덕션 반영 한 지점에만 두면 둘 다 만족합니다. 승인은 반영 “전”이어야 합니다(C·D 탈락).",
  whyWrong: "",
  whyRight: "<p>사람의 판단이 본질적으로 필요한 <b>한 지점만 수동 게이트</b>로 남기고 나머지는 자동화하는 것이 정석입니다.</p><pre><code>[자동] 데이터 준비 → 학습 → 평가(품질 게이트) → 동작 검증\n       → Model Registry에 <mark>후보</mark>로 등록(버전·별칭 예: candidate)\n[수동 게이트] 책임자 <mark>승인</mark>\n[자동] 승인 이벤트 → 프로덕션 엔드포인트 배포(별칭 production 이동, 카나리 등)\n\n구현 예: Cloud Build·Cloud Deploy의 승인 단계, 승인 후 배포 파이프라인 트리거</code></pre><p>승인은 반드시 반영 <b>전</b>이어야 합니다. 사후 승인(C)·반영 후 기록(D)은 “승인이 필요하다”는 방침의 의도를 만족하지 못합니다.</p>",
  others: {
    A: "파이프라인 전체를 수동 실행으로 하면 자동화 요건에 반하고, 단계마다 확인 수고도 커집니다.",
    C: "승인 생략 + 사후 승인은 거버넌스 방침 위반입니다.",
    D: "반영을 먼저 자동으로 하고 승인은 월별 기록이면, 승인이 반영보다 늦어 방침의 의도를 만족하지 못합니다."
  },
  rules: [
    ["프로덕션 반영에 승인 필요 + 그 외는 자동화", "후보 등록까지 자동 → 승인 게이트 1곳 → 승인 후 반영"],
    ["승인 시점", "반드시 반영 전(사후 승인·반영 후 기록 ✕)"],
    ["후보·프로덕션 구분", "Model Registry 버전 별칭(candidate / production)"],
    ["전체 수동 + 단계별 확인", "자동화 위반(오답)"]
  ],
  oneLine: "프로덕션 반영에 책임자 승인이 필요하면, 검증 통과 모델을 후보로 등록하기까지 자동화하고 프로덕션 반영만 승인 후에 실행한다.",
  tip: "수동 게이트는 “필요한 한 곳에만”. 섹션 5에서 手動은 소거하되, 승인처럼 요건이 사람을 요구하는 지점은 예외. 일본어: 承認 = 승인, 責任者 = 책임자, ガバナンス方針 = 거버넌스 방침, 事後承認 = 사후 승인, 候補 = 후보, ゲート = 게이트, 定石 = 정석."
},
{
  id: 344,
  title: "requirements의 범위 지정 의존 라이브러리가 마이너 업데이트되어 파이프라인 실패 → 엄격한 버전으로 고정 + 업데이트는 명시적 변경으로 관리(이미지는 다이제스트 참조)",
  added: "2026-12-09",
  tags: ["의존성 고정", "재현성", "컨테이너 이미지", "다이제스트", "Agent Platform Pipelines", "Cloud Build"],
  mine: "D",
  correct: "D",
  section: "5.1",
  freq: "mid",
  freqNote: "시험 가이드 5.1 파이프라인 구축에 속하는 운영 세부(의존성 관리) 문제라 mid로 봤습니다. <b>갑자기 깨짐 = 환경이 바뀜 → 버전 고정 + 명시적 업데이트(재시도는 무효)</b>를 가져가면 됩니다.",
  question: {
    en: "Agent Platform Pipelines のコンポーネントが、その中で使うライブラリのバージョンを requirements ファイルで範囲指定していました。ある日、依存ライブラリのマイナー更新によってパイプラインが失敗しました。最も適した恒久対策はどれですか。",
    ko: "Agent Platform Pipelines의 컴포넌트가, 그 안에서 사용하는 라이브러리의 버전을 requirements 파일에서 범위 지정하고 있었습니다. 어느 날, 의존 라이브러리의 마이너 업데이트에 의해 파이프라인이 실패했습니다. 가장 적합한 항구 대책은 무엇입니까?"
  },
  options: {
    A: { en: "失敗したときに自動でリトライする設定を追加する", ko: "실패했을 때 자동으로 재시도하는 설정을 추가한다" },
    B: { en: "requirements ファイルの記述を削除し、実行時に自動解決させる", ko: "requirements 파일의 기술을 삭제하고, 실행 시에 자동 해결시킨다" },
    C: { en: "パイプラインの実行前に依存ライブラリを毎回最新へ更新する", ko: "파이프라인 실행 전에 의존 라이브러리를 매번 최신으로 업데이트한다" },
    D: { en: "依存関係を厳密なバージョンで固定し、更新は明示的な変更として管理する", ko: "의존 관계를 엄격한 버전으로 고정하고, 업데이트는 명시적인 변경으로 관리한다" }
  },
  explanation: {
    A: { en: "依存関係の非互換が原因の場合はリトライしても同じ失敗を繰り返します。", ko: "의존 관계의 비호환이 원인인 경우는 재시도해도 같은 실패를 반복합니다." },
    B: { en: "バージョンの制約がまったくなくなり、環境の変動がさらに大きくなります。", ko: "버전 제약이 전혀 없어져, 환경의 변동이 더욱 커집니다." },
    C: { en: "非互換な更新を積極的に取り込む運用になり、問題の再発確率を高めます。", ko: "비호환 업데이트를 적극적으로 받아들이는 운영이 되어, 문제의 재발 확률을 높입니다." },
    D: { en: "正解です。使用するバージョンを固定すれば、意図しない更新による突然の失敗を防ぎ、更新はレビューを経た変更として扱えます。", ko: "정답입니다. 사용할 버전을 고정하면, 의도하지 않은 업데이트에 의한 갑작스러운 실패를 막고, 업데이트는 리뷰를 거친 변경으로 다룰 수 있습니다." }
  },
  explanationAll: {
    en: "範囲指定の依存関係は、上流のライブラリが更新された瞬間に実行環境が変わってしまい、突然の失敗を招きます。使用するバージョンを厳密に固定し、Artifact Registry に保存したコンテナ イメージをタグではなくダイジェストで参照することで、実行環境を再現可能にします。更新は Cloud Build でのビルドとテストを経た明示的な変更として取り込む運用にすれば、非互換の混入を制御できます。",
    ko: "범위 지정된 의존 관계는, 상류 라이브러리가 업데이트된 순간에 실행 환경이 바뀌어 버려, 갑작스러운 실패를 초래합니다. 사용할 버전을 엄격하게 고정하고, Artifact Registry에 저장한 컨테이너 이미지를 태그가 아니라 다이제스트로 참조함으로써, 실행 환경을 재현 가능하게 합니다. 업데이트는 Cloud Build에서의 빌드와 테스트를 거친 명시적인 변경으로 받아들이는 운영으로 하면, 비호환의 혼입을 제어할 수 있습니다."
  },
  refs: [],
  keywords: [
    ["範囲指定 / マイナー更新によって失敗", "상류 업데이트로 실행 환경이 바뀜 = 재현성 문제", "D 정답(엄격 고정)"],
    ["恒久対策", "같은 실패를 반복하지 않게 원인 제거", "A(재시도: 비호환은 매번 실패)"],
    ["記述を削除 / 毎回最新へ更新", "제약을 더 풀거나 비호환을 적극 수용", "B·C"]
  ],
  keywordNote: "재시도는 “일시 오류”용(2세트 Q39 계열)이고, “비호환(항구 원인)”에는 무효입니다. 원인이 환경 변화이므로 환경을 고정하는 보기가 답입니다.",
  whyWrong: "",
  whyRight: "<p>범위 지정(<code>pandas&gt;=2.0,&lt;3</code>)은 상류가 마이너 업데이트되는 순간 <b>실행 환경이 조용히 바뀌어</b> 갑자기 실패를 만듭니다. 항구 대책은 <mark>엄격한 버전 고정</mark> + <mark>업데이트는 명시적 변경</mark>입니다.</p><pre><code>requirements.txt     pandas==2.2.3   (범위 → 정확한 버전, 잠금 파일·해시까지 고정하면 더 엄격)\n컨테이너 이미지        Artifact Registry의 이미지를 @sha256 다이제스트로 참조(가변 태그 ✕)\n업데이트 절차          버전 변경 PR → Cloud Build로 빌드·테스트 → 통과 시 새 다이제스트로 교체\n\n재시도(A)            일시 오류(네트워크·외부 API)에만 유효, 비호환은 매번 실패</code></pre><p>2세트 Q38(가변 태그 <code>:latest</code> → 다이제스트 참조)과 같은 “재현 가능한 실행 환경” 원리입니다.</p>",
  others: {
    A: "비호환이 원인이면 재시도해도 같은 실패를 반복합니다. 재시도는 일시 오류용입니다.",
    B: "requirements를 지우면 버전 제약이 아예 사라져 환경 변동이 더 커집니다.",
    C: "매번 최신으로 업데이트하면 비호환 업데이트를 적극적으로 받아들이게 되어 재발 확률이 높아집니다."
  },
  rules: [
    ["의존 라이브러리 업데이트로 갑자기 실패(항구 대책)", "엄격한 버전 고정 + 업데이트는 명시적 변경(빌드·테스트 후)"],
    ["컨테이너 이미지 참조", "다이제스트(@sha256)·덮어쓰지 않는 고정 태그(2세트 Q38)"],
    ["외부 API 일시 오류로 가끔 실패", "태스크 재시도 + 백오프(set_retry)"],
    ["요구 사항 삭제·매번 최신", "환경 변동 확대·비호환 수용(오답)"]
  ],
  oneLine: "범위 지정 의존 라이브러리가 업데이트되어 파이프라인이 깨지면, 버전을 엄격히 고정하고 업데이트는 빌드·테스트를 거친 명시적 변경으로 관리한다.",
  tip: "원인별: 일시 오류 → 재시도, 환경 변화(의존성·태그) → 고정. 일본어: 恒久対策 = 항구 대책, 範囲指定 = 범위 지정, 厳密に固定 = 엄격히 고정, 非互換 = 비호환, ダイジェスト = 다이제스트, 再現可能 = 재현 가능, 上流 = 상류, 混入 = 혼입."
},
{
  id: 345,
  title: "하루 수억 건 요청의 표 형식 모델에 Model Monitoring, 전수 분포 계산은 감시 비용 과대 → 요청을 샘플링해 통계적으로 충분한 건수로 분포 평가",
  added: "2026-12-09",
  tags: ["Model Monitoring", "샘플링 비율", "감시 비용", "드리프트 감지", "표 형식 모델"],
  mine: "A",
  correct: "A",
  section: "6.2",
  freq: "mid",
  freqNote: "시험 가이드 6.2 Model Monitoring 설정에 속하는 세부 옵션(샘플링 비율) 문제라 mid로 봤습니다. <b>대량 요청 감시 비용 → 샘플링 비율(+ 중요 특징 한정·적절한 빈도), 감시 중단은 ✕</b>를 가져가면 됩니다.",
  question: {
    en: "本番の推論リクエストが 1 日あたり数億件に達する表形式モデルに、Model Monitoring on Agent Platform を構成します。すべてのリクエストを対象に分布を計算すると監視自体のコストが大きくなります。適切な対応はどれですか。",
    ko: "프로덕션 추론 요청이 하루당 수억 건에 달하는 표 형식 모델에, Model Monitoring on Agent Platform을 구성합니다. 모든 요청을 대상으로 분포를 계산하면 감시 자체의 비용이 커집니다. 적절한 대응은 무엇입니까?"
  },
  options: {
    A: { en: "監視対象のリクエストをサンプリングし、統計的に十分な件数で分布を評価する", ko: "감시 대상 요청을 샘플링하고, 통계적으로 충분한 건수로 분포를 평가한다" },
    B: { en: "モニタリングを無効にしてコストをゼロにする", ko: "모니터링을 비활성화해 비용을 제로로 한다" },
    C: { en: "監視の実行間隔を年に 1 回に設定する", ko: "감시 실행 간격을 1년에 1번으로 설정한다" },
    D: { en: "すべての特徴量ではなく、最も件数の少ない特徴量だけを監視する", ko: "모든 특징량이 아니라, 가장 건수가 적은 특징량만 감시한다" }
  },
  explanation: {
    A: { en: "正解です。分布の比較は全件を必要とせず、代表性のある標本で十分な精度が得られるためコストを抑えられます。", ko: "정답입니다. 분포 비교는 전수를 필요로 하지 않고, 대표성 있는 표본으로 충분한 정확도를 얻을 수 있으므로 비용을 억제할 수 있습니다." },
    B: { en: "劣化の検知手段を失うことになり、本番運用のリスクが大きく高まります。", ko: "열화 감지 수단을 잃게 되어, 프로덕션 운영의 위험이 크게 높아집니다." },
    C: { en: "検知が大幅に遅れ、モニタリングを行う意味がほとんど失われます。", ko: "감지가 대폭 늦어져, 모니터링을 하는 의미가 거의 없어집니다." },
    D: { en: "監視対象を選ぶ基準として件数の少なさは適切ではなく、重要な特徴量の変化を見落とします。", ko: "감시 대상을 고르는 기준으로 건수가 적은 것은 적절하지 않고, 중요한 특징량의 변화를 놓칩니다." }
  },
  explanationAll: {
    en: "モニタリングは入力の分布を統計的に比較する処理であるため、全件を対象にする必要はありません。Model Monitoring on Agent Platform では、コスト効率のために推論リクエストのサンプリング レートを指定でき、代表性のある標本で評価すれば検知の精度を保ちながら監視のコストを抑えられます。あわせて、監視する特徴量を重要度の高いものに絞る、監視の実行頻度を適切に設定するといった調整も有効です。監視自体をやめる選択は取るべきではありません。",
    ko: "모니터링은 입력 분포를 통계적으로 비교하는 처리이므로, 전수를 대상으로 할 필요는 없습니다. Model Monitoring on Agent Platform에서는 비용 효율을 위해 추론 요청의 샘플링 비율을 지정할 수 있고, 대표성 있는 표본으로 평가하면 감지 정확도를 유지하면서 감시 비용을 억제할 수 있습니다. 아울러 감시할 특징량을 중요도가 높은 것으로 좁히거나, 감시 실행 빈도를 적절히 설정하는 등의 조정도 유효합니다. 감시 자체를 그만두는 선택은 해서는 안 됩니다."
  },
  refs: [],
  keywords: [
    ["1 日あたり数億件 / 分布を計算", "분포 비교는 전수 불필요 → 대표 표본으로 충분", "A 정답(샘플링 비율)"],
    ["モニタリングを無効 / 年に 1 回", "감지 수단 상실·감지 대폭 지연", "B·C"],
    ["最も件数の少ない特徴量だけ", "대상 선택 기준은 중요도(건수 아님)", "D"]
  ],
  keywordNote: "감시 비용은 “줄이되 끄지 않는다”. 조정 손잡이는 샘플링 비율·감시 특징(중요도순)·실행 빈도 3개입니다.",
  whyWrong: "",
  whyRight: "<p>드리프트 감지는 <b>분포의 통계적 비교</b>라 전수가 필요 없습니다. 하루 수억 건이면 1%만 뽑아도 수백만 건으로 분포 추정에 충분합니다. Model Monitoring(옛 Vertex AI Model Monitoring)은 <mark>샘플링 비율</mark>을 지정할 수 있습니다.</p><pre><code>감시 비용 조정 손잡이\n① 샘플링 비율   : 예) 1% → 대표 표본으로 분포 계산(정답 A)\n② 감시 특징     : 중요도(특징 기여도) 높은 특징 위주로 한정\n③ 실행 빈도     : 데이터 변화 속도에 맞게(매시간·매일 등)\n\n✕ 감시 끄기(B)·연 1회(C) → 열화를 못 잡음\n✕ 건수가 적은 특징만(D) → 선택 기준이 틀림</code></pre>",
  others: {
    B: "모니터링을 끄면 열화 감지 수단을 잃어 프로덕션 위험이 크게 커집니다.",
    C: "연 1회 감시는 감지가 너무 늦어 모니터링 의미가 거의 없습니다.",
    D: "감시 대상은 중요도로 고르는 것이고, 건수가 적은 특징만 보면 중요한 특징의 변화를 놓칩니다."
  },
  rules: [
    ["대량 요청에서 감시 비용 억제", "샘플링 비율 지정(대표 표본으로 분포 평가)"],
    ["추가 비용 조정", "중요도 높은 특징 위주 + 실행 빈도 적정화"],
    ["감시 끄기·극단적 빈도 축소", "감지 수단 상실(오답)"]
  ],
  oneLine: "요청이 하루 수억 건이라 Model Monitoring 비용이 크면, 요청을 샘플링해 통계적으로 충분한 건수로 분포를 평가한다(감시를 끄지는 않는다).",
  tip: "요청/응답 로깅(2세트 Q28)과 Model Monitoring 둘 다 “샘플링 비율”이 비용 손잡이. 일본어: サンプリング レート = 샘플링 비율, 標本 = 표본, 代表性 = 대표성, 統計的に十分 = 통계적으로 충분, 監視自体のコスト = 감시 자체 비용."
},
{
  id: 346,
  title: "수백 개 특징 전부에 드리프트 알림 → 매일 다수 통지로 중요한 변화가 묻힘 → 예측 기여도가 큰 특징으로 감시 대상을 좁히고 임곗값을 실측(평상시 변동 폭) 기반으로 조정",
  added: "2026-12-09",
  tags: ["Model Monitoring", "알림 피로", "특징 중요도", "임곗값 조정", "드리프트 알림"],
  mine: "B",
  correct: "B",
  section: "6.2",
  freq: "mid",
  freqNote: "시험 가이드 6.2 Model Monitoring 설정의 세부(감시 특징·임곗값 튜닝) 문제라 mid로 봤습니다. <b>알림 과다 → 중요 특징 한정 + 실측 기반 임곗값</b>을 가져가면 됩니다.",
  question: {
    en: "数百の特徴量を持つ表形式モデルで、Model Monitoring on Agent Platform を使ってすべての特徴量にドリフトのアラートを設定したところ、毎日多数の通知が発生して重要な変化が埋もれるようになりました。最も適した改善策はどれですか。",
    ko: "수백 개의 특징량을 가진 표 형식 모델에서, Model Monitoring on Agent Platform을 사용해 모든 특징량에 드리프트 알림을 설정했더니, 매일 다수의 통지가 발생해 중요한 변화가 묻히게 되었습니다. 가장 적합한 개선책은 무엇입니까?"
  },
  options: {
    A: { en: "すべての特徴量のアラートのしきい値をさらに下げて感度を高め、小さな変化も通知する", ko: "모든 특징량의 알림 임곗값을 더 낮춰 감도를 높이고, 작은 변화도 통지한다" },
    B: { en: "予測への寄与が大きい特徴量に監視対象を絞り、しきい値を実測に基づいて調整する", ko: "예측에 대한 기여가 큰 특징량으로 감시 대상을 좁히고, 임곗값을 실측에 기반해 조정한다" },
    C: { en: "アラートをすべて無効にして、問題が起きてから調査する", ko: "알림을 모두 비활성화하고, 문제가 일어나고 나서 조사한다" },
    D: { en: "通知の宛先を全社のメーリング リストに変更する", ko: "통지 수신처를 전사 메일링 리스트로 변경한다" }
  },
  explanation: {
    A: { en: "通知の数がさらに増え、重要な変化が埋もれるという問題が悪化します。", ko: "통지 수가 더 늘어나, 중요한 변화가 묻힌다는 문제가 악화됩니다." },
    B: { en: "正解です。影響の大きい特徴量に集中し、通常の変動幅を踏まえたしきい値にすることで、意味のある変化だけを通知できます。", ko: "정답입니다. 영향이 큰 특징량에 집중하고, 통상의 변동 폭을 고려한 임곗값으로 함으로써, 의미 있는 변화만을 통지할 수 있습니다." },
    C: { en: "検知の仕組みを失うことになり、劣化への対応が後手に回ります。", ko: "감지 구조를 잃게 되어, 열화에 대한 대응이 뒤처집니다." },
    D: { en: "受け手が増えるだけで通知の量は変わらず、かえって誰も対応しない状態を招きます。", ko: "수신자가 늘어날 뿐 통지의 양은 바뀌지 않고, 오히려 아무도 대응하지 않는 상태를 초래합니다." }
  },
  explanationAll: {
    en: "アラートが多すぎて重要な通知が埋もれる状態は、監視の実効性を失わせます。まず予測への寄与が大きい特徴量に監視対象を絞り、次に平常時の変動幅を実測してしきい値を調整することで、通知を意味のある変化だけに限定できます。Model Monitoring on Agent Platform では監視する特徴量としきい値を個別に指定でき、寄与の大きさはトレーニング時の特徴量重要度や SHAP などの手法でも算出できます。しきい値を一律に下げる、あるいは通知先を広げる対応は、いずれも状況を悪化させます。",
    ko: "알림이 너무 많아 중요한 통지가 묻히는 상태는, 감시의 실효성을 잃게 합니다. 먼저 예측에 대한 기여가 큰 특징량으로 감시 대상을 좁히고, 다음으로 평상시의 변동 폭을 실측해 임곗값을 조정함으로써, 통지를 의미 있는 변화로만 한정할 수 있습니다. Model Monitoring on Agent Platform에서는 감시할 특징량과 임곗값을 개별로 지정할 수 있고, 기여의 크기는 학습 시의 특징량 중요도나 SHAP 등의 기법으로도 산출할 수 있습니다. 임곗값을 일률적으로 낮추거나, 통지처를 넓히는 대응은 모두 상황을 악화시킵니다."
  },
  refs: [],
  keywords: [
    ["毎日多数の通知…重要な変化が埋もれる", "알림 피로 → 노이즈 줄이기", "A(임곗값↓: 악화)"],
    ["予測への寄与が大きい特徴量", "특징 중요도·SHAP로 감시 대상 선정", "B 정답"],
    ["しきい値を実測に基づいて", "평상시 변동 폭 기준 특징별 임곗값", "B 정답"],
    ["すべて無効 / 全社のメーリング リスト", "감지 상실·책임 분산", "C·D"]
  ],
  keywordNote: "3세트 Q45(비용)의 “중요 특징 한정”이 이번엔 노이즈 대책으로 나왔습니다. 2세트 Q50의 “임곗값 극단 하향 = 알림 피로”와도 같은 계열입니다.",
  whyWrong: "",
  whyRight: "<p>알림이 너무 많으면 중요한 알림이 묻혀 감시가 무력해집니다(<mark>알림 피로</mark>). 두 단계로 노이즈를 줄입니다.</p><pre><code>① 감시 대상 좁히기 : 예측 기여도(특징 중요도·SHAP)가 큰 특징 위주\n                    수백 개 → 상위 수십 개\n② 임곗값 조정      : 평상시 변동 폭을 실측해 특징별로 설정\n                    (요일·계절로 늘 흔들리는 특징은 임곗값 높게)\n\nModel Monitoring: 감시 특징·특징별 임곗값을 개별 지정 가능</code></pre><p>모두 낮추기(A)는 알림을 더 늘리고, 끄기(C)는 감지를 잃고, 전사 메일(D)은 “누군가 하겠지”로 책임이 흩어집니다.</p>",
  others: {
    A: "임곗값을 더 낮추면 통지가 늘어 중요한 변화가 묻히는 문제가 악화됩니다.",
    C: "알림을 모두 끄면 감지 수단을 잃어 열화 대응이 뒤처집니다.",
    D: "수신자를 전사로 넓혀도 통지량은 그대로이고, 책임이 흩어져 아무도 대응하지 않게 됩니다."
  },
  rules: [
    ["드리프트 알림 과다로 중요한 변화가 묻힘", "기여도 큰 특징으로 감시 한정 + 실측 기반 특징별 임곗값"],
    ["감시 비용 과다", "샘플링 비율 + 중요 특징 한정(3세트 Q45)"],
    ["알림을 확실히 알아차리게", "채널 여러 개 + 심각도별 정책 분리(2세트 Q50)"],
    ["임곗값 일괄 하향·알림 끄기·수신처 확대", "악화·감지 상실·책임 분산(오답)"]
  ],
  oneLine: "드리프트 알림이 너무 많아 중요한 변화가 묻히면, 예측 기여도가 큰 특징으로 감시를 좁히고 임곗값을 평상시 변동 폭 실측에 맞춰 조정한다.",
  tip: "감시 튜닝 3손잡이(샘플링·특징·임곗값) 중 노이즈엔 특징·임곗값. 일본어: アラート = 알림, しきい値 = 임곗값, 寄与 = 기여, 埋もれる = 묻히다, 平常時の変動幅 = 평상시 변동 폭, 実測 = 실측, 後手に回る = 뒤처지다, 宛先 = 수신처."
},
{
  id: 347,
  title: "RAG(Vector Search + Gemini) 응답이 실제 근거에 기반하는지 지속 확인 → 응답과 참조 근거의 대응을 평가해 근거에 없는 주장의 비율(근거 충실성)을 추적",
  added: "2026-12-09",
  tags: ["근거 충실성", "groundedness", "RAG", "생성 AI 모니터링", "환각", "Gen AI evaluation service"],
  mine: "D",
  correct: "D",
  section: "6.2",
  freq: "high",
  freqNote: "시험 가이드 6.2 “생성 AI 솔루션 모니터링·테스트·평가”에 해당하고 CLAUDE.md 기준 high(생성 AI 평가·RAG)입니다. <b>RAG 품질 지속 확인 → 근거 충실성(근거에 없는 주장 비율), 길이·지연·문서 크기는 내용 지표 아님</b>을 가져가면 됩니다.",
  question: {
    en: "Vector Search で取得したドキュメントを根拠として Gemini に回答させる生成 AI アプリケーションを運用しています。回答が実際の根拠に基づいているかを継続的に確認したいと考えています。最も適した取り組みはどれですか。",
    ko: "Vector Search로 가져온 문서를 근거로 Gemini에 응답하게 하는 생성 AI 애플리케이션을 운영하고 있습니다. 응답이 실제 근거에 기반하고 있는지를 지속적으로 확인하고 싶습니다. 가장 적합한 대처는 무엇입니까?"
  },
  options: {
    A: { en: "回答の文字数と引用したリンクの数が、一定の範囲に収まっているかを継続的に監視する", ko: "응답의 글자 수와 인용한 링크의 수가, 일정한 범위에 들어가 있는지를 지속적으로 감시한다" },
    B: { en: "回答の生成にかかったレイテンシを監視する", ko: "응답 생성에 걸린 지연 시간을 감시한다" },
    C: { en: "検索で参照したドキュメントの合計サイズを監視する", ko: "검색에서 참조한 문서의 합계 크기를 감시한다" },
    D: { en: "回答と参照した根拠の対応関係を評価し、根拠に含まれない主張の割合を追跡する", ko: "응답과 참조한 근거의 대응 관계를 평가하고, 근거에 포함되지 않은 주장의 비율을 추적한다" }
  },
  explanation: {
    A: { en: "回答の長さは根拠への忠実さを表しません。", ko: "응답의 길이는 근거에 대한 충실성을 나타내지 않습니다." },
    B: { en: "処理時間の指標であり、内容が根拠に基づくかどうかとは無関係です。", ko: "처리 시간의 지표이며, 내용이 근거에 기반하는지 여부와는 무관합니다." },
    C: { en: "取得した情報の量であって、生成された回答がその内容に忠実かを示すものではありません。", ko: "가져온 정보의 양일 뿐, 생성된 응답이 그 내용에 충실한지를 나타내는 것은 아닙니다." },
    D: { en: "正解です。生成された記述が提示された根拠から導けるかを評価することで、事実に基づかない生成の発生率を継続的に把握できます。", ko: "정답입니다. 생성된 기술이 제시된 근거로부터 도출될 수 있는지를 평가함으로써, 사실에 기반하지 않은 생성의 발생률을 지속적으로 파악할 수 있습니다." }
  },
  explanationAll: {
    en: "根拠に基づいて回答させる構成では、生成された記述が実際に提示された根拠から導けるかどうか（忠実性）が品質の中心的な指標になります。回答の各主張と参照元の対応を評価し、根拠に含まれない主張の割合を継続的に追跡することで、事実に基づかない生成の発生状況を把握できます。質問、参照したドキュメント、生成された回答を BigQuery に蓄積しておくと、自動評価と人手によるサンプル確認を組み合わせて傾向を追えます。なお Model Monitoring on Agent Platform は表形式モデルの品質を追跡する機能であり、この用途には使えません。",
    ko: "근거에 기반해 응답하게 하는 구성에서는, 생성된 기술이 실제로 제시된 근거로부터 도출될 수 있는지 여부(충실성)가 품질의 중심적인 지표가 됩니다. 응답의 각 주장과 참조원의 대응을 평가하고, 근거에 포함되지 않은 주장의 비율을 지속적으로 추적함으로써, 사실에 기반하지 않은 생성의 발생 상황을 파악할 수 있습니다. 질문, 참조한 문서, 생성된 응답을 BigQuery에 축적해 두면, 자동 평가와 사람에 의한 샘플 확인을 조합해 경향을 추적할 수 있습니다. 또한 Model Monitoring on Agent Platform은 표 형식 모델의 품질을 추적하는 기능이며, 이 용도에는 사용할 수 없습니다."
  },
  refs: [],
  keywords: [
    ["実際の根拠に基づいているか", "근거 충실성(groundedness·faithfulness)", "D 정답"],
    ["根拠に含まれない主張の割合", "환각(근거 밖 생성) 발생률 추적", "D 정답"],
    ["文字数 / レイテンシ / 合計サイズ", "길이·처리 시간·정보량은 내용 지표가 아님", "A·B·C"]
  ],
  keywordNote: "Q50의 “토큰 수·문서 건수·CPU는 내용 지표 아님”과 같은 오답 구조입니다. 해설의 “Model Monitoring은 표 형식용이라 이 용도엔 못 씀”도 함정 포인트로 기억하세요.",
  whyWrong: "",
  whyRight: "<p>RAG에서 품질의 중심은 <mark>근거 충실성(groundedness, 忠実性)</mark>: 응답의 각 주장이 <b>제시된 근거에서 도출되는가</b>입니다. 근거에 없는 주장 = 환각입니다.</p><pre><code>질문 + 검색 문서 + 응답 → BigQuery에 축적\n  → 자동 평가(Gen AI evaluation service: groundedness 지표 / LLM-as-a-judge)\n  → 응답을 주장 단위로 나눠 근거와 대조 → <mark>근거에 없는 주장 비율</mark> 추적\n  → 사람 샘플 검토로 보정, 임곗값 넘으면 알림\n\nRAG 평가 2축: 검색 관련성(맞는 문서를 가져왔나) / 근거 충실성(가져온 문서대로 답했나)\n\n✕ Model Monitoring → 표 형식 모델의 입력 분포 감시용, 생성 AI 충실성 평가에 못 씀</code></pre>",
  others: {
    A: "글자 수·링크 수는 형식일 뿐 근거 충실성을 나타내지 않습니다(링크를 달아도 내용이 근거와 다를 수 있음).",
    B: "지연 시간은 처리 성능 지표로, 내용이 근거에 기반하는지와 무관합니다.",
    C: "참조 문서의 합계 크기는 가져온 정보량일 뿐, 응답이 그 내용에 충실한지는 알 수 없습니다."
  },
  rules: [
    ["RAG 응답이 근거에 기반하는지 지속 확인", "근거 충실성 평가(근거에 없는 주장 비율 추적)"],
    ["RAG 품질 평가 축", "검색 관련성 + 근거 충실성"],
    ["생성 AI 품질 지속 평가 구성", "고정 평가 데이터셋 정기 자동 평가 + 사용자 피드백(Q50)"],
    ["글자 수·지연·문서 크기·Model Monitoring", "내용 지표 아님·표 형식용(오답)"]
  ],
  oneLine: "RAG 응답이 실제 근거에 기반하는지 지속 확인하려면, 응답과 참조 근거의 대응을 평가해 근거에 없는 주장의 비율(근거 충실성)을 추적한다.",
  tip: "생성 AI 감시는 “내용 지표”만 정답: 충실성·관련성·유용성. 형식·성능 지표(길이·지연·크기)는 소거. 일본어: 忠実性 = 충실성(groundedness), 根拠 = 근거, 主張 = 주장, 参照元 = 참조원(출처), 事実に基づかない生成 = 사실에 기반하지 않은 생성(환각), 引用 = 인용."
},
{
  id: 348,
  title: "프로덕션 모델 예측에 명백한 이상 → 인시던트 초동: 직전 정상 버전으로 롤백해 영향을 멈추고 그 후 원인 조사",
  added: "2026-12-09",
  tags: ["인시던트 대응", "롤백", "트래픽 분할", "Agent Platform Inference", "초동 대응"],
  mine: "C",
  correct: "C",
  section: "6.2",
  freq: "high",
  freqNote: "시험 가이드 6.2(모니터링·문제 해결)와 4.1 롤아웃 전략에 걸치고 CLAUDE.md 기준 high(롤아웃·롤백)입니다. <b>장애 초동 = 영향 먼저 멈추기(직전 정상 버전 롤백) → 원인 조사 → 항구 대책</b>을 가져가면 됩니다.",
  question: {
    en: "Agent Platform Inference のエンドポイントで提供している本番モデルの予測に明らかな異常が発生し、緊急の対応が必要になりました。インシデント対応の初動として最も適切なものはどれですか。",
    ko: "Agent Platform Inference의 엔드포인트에서 제공하고 있는 프로덕션 모델의 예측에 명백한 이상이 발생해, 긴급 대응이 필요해졌습니다. 인시던트 대응의 초동으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "原因が特定できるまで、予測結果に警告を添えて現在のモデルを稼働させたまま調査する", ko: "원인을 특정할 수 있을 때까지, 예측 결과에 경고를 붙여 현재 모델을 가동시킨 채 조사한다" },
    B: { en: "新しいモデルを再トレーニングして置き換える", ko: "새 모델을 재학습시켜 교체한다" },
    C: { en: "直前の正常なバージョンへ切り戻して影響を止め、その後に原因を調査する", ko: "직전의 정상 버전으로 되돌려 영향을 멈추고, 그 후에 원인을 조사한다" },
    D: { en: "エンドポイントのレプリカ数を増やして負荷を分散する", ko: "엔드포인트의 레플리카 수를 늘려 부하를 분산한다" }
  },
  explanation: {
    A: { en: "調査の間も異常な予測が返り続け、被害が拡大します。", ko: "조사하는 동안에도 이상한 예측이 계속 반환되어, 피해가 확대됩니다." },
    B: { en: "再トレーニングには時間がかかり、緊急時の初動としては遅すぎます。", ko: "재학습에는 시간이 걸려, 긴급 시의 초동으로는 너무 늦습니다." },
    C: { en: "正解です。まず利用者への影響を止めることを優先し、原因の特定はサービスを安定させた後に行うのが基本です。", ko: "정답입니다. 먼저 이용자에 대한 영향을 멈추는 것을 우선하고, 원인 특정은 서비스를 안정시킨 후에 하는 것이 기본입니다." },
    D: { en: "処理能力の問題ではないため、予測の異常は解消されません。", ko: "처리 능력의 문제가 아니므로, 예측의 이상은 해소되지 않습니다." }
  },
  explanationAll: {
    en: "本番の障害対応では、まず利用者への影響を止めることが最優先です。直前の正常に動作していたバージョンへ切り戻して被害を止め、その後に落ち着いて原因を調査します。Agent Platform Inference のエンドポイントには複数のモデルをデプロイしてトラフィックの割合を指定できるため、旧バージョンを残しておけば割り当てを戻すだけで迅速に切り戻せます。切り戻し手順を事前に定めて訓練しておく準備も欠かせません。再トレーニングは恒久対策であり、初動には向きません。",
    ko: "프로덕션 장애 대응에서는, 먼저 이용자에 대한 영향을 멈추는 것이 최우선입니다. 직전의 정상 동작하던 버전으로 되돌려 피해를 멈추고, 그 후에 차분히 원인을 조사합니다. Agent Platform Inference의 엔드포인트에는 여러 모델을 배포해 트래픽 비율을 지정할 수 있으므로, 구 버전을 남겨 두면 할당을 되돌리기만 해서 신속하게 롤백할 수 있습니다. 롤백 절차를 사전에 정하고 훈련해 두는 준비도 빠뜨릴 수 없습니다. 재학습은 항구 대책이며, 초동에는 맞지 않습니다."
  },
  refs: [],
  keywords: [
    ["インシデント対応の初動", "최우선 = 이용자 영향 멈추기", "A(가동한 채 조사)"],
    ["直前の正常なバージョンへ切り戻し", "엔드포인트 트래픽 배분을 구 버전으로(즉시)", "C 정답"],
    ["再トレーニング", "항구 대책이라 초동엔 너무 느림", "B"],
    ["レプリカ数を増やして", "처리 능력 문제 아님", "D"]
  ],
  keywordNote: "초동(止血) → 원인 조사 → 항구 대책 순서. 2세트 Q35(긴급 롤백 = 배포된 채 남긴 구 버전으로 트래픽 100%)와 같은 답입니다.",
  whyWrong: "",
  whyRight: "<p>장애 대응의 순서는 <b>① 영향 멈추기(지혈) → ② 원인 조사 → ③ 항구 대책</b>입니다. 초동은 <mark>직전 정상 버전으로 롤백</mark>입니다.</p><pre><code>준비: 새 버전 배포 시 구 버전을 같은 엔드포인트에 배포된 채로 남겨 둠\n이상 발생 → 트래픽 배분을 구 버전 100%로 되돌림(URL 그대로, 즉시)\n        → 서비스 안정화 후 원인 조사(입력 드리프트? 특징 파이프라인 버그? 모델 결함?)\n        → 항구 대책(재학습·버그 수정·검증 게이트 강화)\n평소: 롤백 절차를 문서화·훈련</code></pre><p>2세트 Q35(긴급 롤백 + 다운타임 최소 → 배포된 채 남긴 구 버전으로 트래픽 100%)와 같은 메커니즘입니다.</p>",
  others: {
    A: "원인을 찾는 동안에도 이상한 예측이 계속 반환되어 피해가 커집니다. 경고를 붙여도 영향은 멈추지 않습니다.",
    B: "재학습은 시간이 걸리는 항구 대책이라 긴급 초동으로는 너무 늦습니다.",
    D: "예측 이상은 처리 능력 문제가 아니므로 레플리카를 늘려도 해소되지 않습니다."
  },
  rules: [
    ["프로덕션 예측 이상(긴급) 초동", "직전 정상 버전으로 롤백 → 그 후 원인 조사"],
    ["빠른 롤백 준비", "구 버전을 엔드포인트에 배포된 채 유지 + 트래픽 배분만 변경(2세트 Q35)"],
    ["재학습", "항구 대책(초동 ✕)"],
    ["가동한 채 조사·레플리카 증가", "피해 확대·원인 무관(오답)"]
  ],
  oneLine: "프로덕션 모델 예측에 이상이 생기면, 먼저 직전 정상 버전으로 롤백해 영향을 멈추고 원인 조사는 그 다음에 한다.",
  tip: "장애 대응 = 止血 → 原因調査 → 恒久対策. 일본어: インシデント = 인시던트, 初動 = 초동, 切り戻し = 롤백, 被害が拡大 = 피해 확대, 恒久対策 = 항구 대책, 訓練 = 훈련."
},
{
  id: 349,
  title: "Model Monitoring이 예상 밖 범주 값·결측이 늘어난 요청을 감지 → 먼저 확인할 원인: 상류 데이터 수집·송신 애플리케이션의 사양 변경",
  added: "2026-12-09",
  tags: ["Model Monitoring", "입력 이상", "상류 데이터 변경", "근본 원인 분석", "Cloud Audit Logs"],
  mine: "A",
  correct: "A",
  section: "6.2",
  freq: "mid",
  freqNote: "시험 가이드 6.2 모니터링·문제 해결의 원인 분석 문제라 mid로 봤습니다. <b>입력 형식·값 집합이 갑자기 바뀜 → 상류(데이터 파이프라인·송신 앱) 변경부터 의심, 모델 가중치는 운영 중 안 바뀜</b>을 가져가면 됩니다.",
  question: {
    en: "本番の表形式モデルに対して、想定していないカテゴリ値や欠損を含むリクエストが増えていることを Model Monitoring on Agent Platform で検知しました。この変化の一次的な原因として最初に確認すべきものはどれですか。",
    ko: "프로덕션 표 형식 모델에 대해, 예상하지 않은 범주 값이나 결측을 포함한 요청이 늘고 있는 것을 Model Monitoring on Agent Platform으로 감지했습니다. 이 변화의 1차적인 원인으로 가장 먼저 확인해야 할 것은 무엇입니까?"
  },
  options: {
    A: { en: "上流のデータ収集や送信元アプリケーションの仕様変更", ko: "상류의 데이터 수집이나 송신원 애플리케이션의 사양 변경" },
    B: { en: "モデルの重みが本番稼働中に劣化したこと", ko: "모델의 가중치가 프로덕션 가동 중에 열화한 것" },
    C: { en: "エンドポイントのレプリカ数が不足していること", ko: "엔드포인트의 레플리카 수가 부족한 것" },
    D: { en: "推論のレイテンシが増加したこと", ko: "추론의 지연 시간이 증가한 것" }
  },
  explanation: {
    A: { en: "正解です。入力の形式や値の集合が急に変わる場合、モデル側ではなく上流のデータ生成側の変更が原因であることが多くあります。", ko: "정답입니다. 입력의 형식이나 값의 집합이 갑자기 바뀌는 경우, 모델 측이 아니라 상류의 데이터 생성 측 변경이 원인인 경우가 많습니다." },
    B: { en: "デプロイ済みのモデルの重みが稼働中に自然に変化することはありません。", ko: "배포된 모델의 가중치가 가동 중에 자연히 변화하는 일은 없습니다." },
    C: { en: "処理能力の問題であり、入力の値の集合が変わる原因にはなりません。", ko: "처리 능력의 문제이며, 입력 값의 집합이 바뀌는 원인은 되지 않습니다." },
    D: { en: "応答時間の変化であって、入力データの内容が変わる原因ではありません。", ko: "응답 시간의 변화일 뿐, 입력 데이터의 내용이 바뀌는 원인은 아닙니다." }
  },
  explanationAll: {
    en: "入力の形式や取りうる値の集合が急に変わった場合、まず疑うべきは上流のデータ パイプラインや送信元アプリケーションの仕様変更です。新しいカテゴリ値の追加、フィールドの改名、送信条件の変更といった上流の変化が、モデル側の設定を変えていないのに入力の性質を変えます。調査では、入力を生成している Dataflow のジョブや BigQuery のクエリの変更履歴を、Cloud Audit Logs に記録された操作やリリースの記録と突き合わせると、変化の起点を特定しやすくなります。デプロイ済みモデルの重みは稼働中に変化しないため、劣化の原因はデータ側にあると考えるのが順当です。",
    ko: "입력의 형식이나 취할 수 있는 값의 집합이 갑자기 바뀐 경우, 먼저 의심해야 할 것은 상류의 데이터 파이프라인이나 송신원 애플리케이션의 사양 변경입니다. 새로운 범주 값의 추가, 필드 이름 변경, 송신 조건의 변경 같은 상류의 변화가, 모델 측의 설정을 바꾸지 않았는데도 입력의 성질을 바꿉니다. 조사에서는, 입력을 생성하고 있는 Dataflow 작업이나 BigQuery 쿼리의 변경 이력을, Cloud Audit Logs에 기록된 작업이나 릴리스 기록과 대조하면, 변화의 기점을 특정하기 쉬워집니다. 배포된 모델의 가중치는 가동 중에 변화하지 않으므로, 열화의 원인은 데이터 측에 있다고 생각하는 것이 순당합니다."
  },
  refs: [],
  keywords: [
    ["想定していないカテゴリ値や欠損", "입력 형식·값 집합의 급변 = 데이터 생성 측 변경 신호", "A 정답"],
    ["モデルの重みが…劣化", "배포된 가중치는 운영 중 변하지 않음", "B"],
    ["レプリカ数 / レイテンシ", "처리 능력·응답 시간은 입력 내용을 바꾸지 않음", "C·D"]
  ],
  keywordNote: "“모델이 썩는다”는 오해를 노린 B가 함정입니다. 모델은 고정, 바뀌는 건 데이터(세상·상류 시스템)입니다.",
  whyWrong: "",
  whyRight: "<p>배포된 모델의 가중치는 <b>운영 중 바뀌지 않습니다</b>. 입력에 새 범주 값·결측이 갑자기 늘었다면 <mark>상류(데이터 파이프라인·송신 앱)의 사양 변경</mark>을 먼저 의심합니다.</p><pre><code>흔한 상류 변경: 새 범주 값 추가(예: 결제 수단 \"QR\" 신설), 필드 이름 변경 → 해당 필드 결측,\n               단위·형식 변경, 송신 조건 변경(일부 필드 생략)\n\n조사 방법: 변화 시작 시각 확인(Model Monitoring 알림)\n        → 그 시각 전후의 Dataflow 작업·BigQuery 쿼리 변경 이력, 앱 릴리스 기록\n        → Cloud Audit Logs의 작업 기록과 대조해 기점 특정\n대응: 상류와 스키마 계약 합의, 서빙 측 입력 검증(3세트 Q33), 필요하면 재학습</code></pre>",
  others: {
    B: "배포된 모델의 가중치는 운영 중 자연히 변하지 않습니다. “모델 열화”로 보이는 현상의 원인은 데이터 쪽입니다.",
    C: "레플리카 부족은 처리 능력 문제라 입력 값의 집합을 바꾸지 않습니다.",
    D: "지연 시간 증가는 응답 시간 변화일 뿐, 입력 내용이 바뀌는 원인이 아닙니다."
  },
  rules: [
    ["입력에 예상 밖 범주 값·결측이 급증", "상류 데이터 수집·송신 앱 사양 변경부터 확인"],
    ["변화 기점 특정", "Dataflow·BigQuery 변경 이력 + 릴리스 기록 + Cloud Audit Logs 대조"],
    ["재발 방지", "스키마 계약 + 서빙 측 입력 검증(3세트 Q33)"],
    ["모델 가중치 열화·레플리카·지연", "가중치는 운영 중 불변·입력 내용과 무관(오답)"]
  ],
  oneLine: "Model Monitoring이 예상 밖 범주 값·결측 증가를 감지하면, 모델이 아니라 상류 데이터 수집·송신 애플리케이션의 사양 변경부터 확인한다.",
  tip: "“모델은 안 썩는다, 데이터가 바뀐다.” 입력 이상 → 상류 변경, 성능 저하 → 드리프트. 일본어: 上流 = 상류, 送信元 = 송신원, 仕様変更 = 사양 변경, 一次的な原因 = 1차 원인, 改名 = 이름 변경, 突き合わせ = 대조, 起点 = 기점."
},
{
  id: 350,
  title: "관계자별 설명 내용 조합 2개 → 최종 사용자에게는 개별 판정의 이해하기 쉬운 이유, 감사 부서에는 학습 데이터·평가 결과·공정성 검증 기록",
  added: "2026-12-09",
  tags: ["설명 가능성", "이해관계자", "감사 증적", "공정성", "책임 있는 AI", "특징 기여도"],
  mine: "BC",
  correct: "BC",
  section: "6.1",
  freq: "high",
  freqNote: "시험 가이드 6.1 “모델 설명 가능성”과 책임 있는 AI에 해당하고 CLAUDE.md 기준 high(설명 가능성)입니다. <b>최종 사용자 = 개별 판정 이유(로컬 설명), 감사 = 프로세스 증적(데이터 출처·평가·공정성), 개발자 = 기술 상세</b>를 가져가면 됩니다.",
  question: {
    en: "本番の ML システムについて、関係者ごとに求められる説明の内容が異なります。適切な組み合わせとして適切なものを 2 つ選んでください。",
    ko: "프로덕션 ML 시스템에 대해, 관계자마다 요구되는 설명 내용이 다릅니다. 적절한 조합으로 적절한 것을 2개 고르십시오."
  },
  options: {
    A: { en: "エンドユーザーには、モデルのハイパーパラメータの設定値を提示する", ko: "최종 사용자에게는, 모델의 하이퍼파라미터 설정값을 제시한다" },
    B: { en: "エンドユーザーには、個別の判定に対して理解しやすい理由を提示する", ko: "최종 사용자에게는, 개별 판정에 대해 이해하기 쉬운 이유를 제시한다" },
    C: { en: "監査部門には、モデルの学習データ、評価結果、公平性の検証記録を提示する", ko: "감사 부서에는, 모델의 학습 데이터, 평가 결과, 공정성의 검증 기록을 제시한다" },
    D: { en: "監査部門には、推論エンドポイントの CPU 使用率の推移を提示する", ko: "감사 부서에는, 추론 엔드포인트의 CPU 사용률 추이를 제시한다" },
    E: { en: "すべての関係者に、モデルの重みの数値をそのまま公開する", ko: "모든 관계자에게, 모델의 가중치 수치를 그대로 공개한다" }
  },
  explanation: {
    A: { en: "利用者にとって意味を持たない技術的な内部情報であり、判定の理由の説明になりません。", ko: "이용자에게 의미를 갖지 않는 기술적인 내부 정보이며, 판정 이유의 설명이 되지 않습니다." },
    B: { en: "正解です。自分の申請がなぜその結果になったのかという、個別の予測に対する説明が求められます。", ko: "정답입니다. 자신의 신청이 왜 그 결과가 되었는가라는, 개별 예측에 대한 설명이 요구됩니다." },
    C: { en: "正解です。プロセス全体が適切に管理されていることを示す文書化された証跡が求められます。", ko: "정답입니다. 프로세스 전체가 적절히 관리되고 있음을 보여 주는 문서화된 증적이 요구됩니다." },
    D: { en: "インフラの運用指標であり、モデルの妥当性や公平性を示す資料にはなりません。", ko: "인프라의 운영 지표이며, 모델의 타당성이나 공정성을 보여 주는 자료가 되지 않습니다." },
    E: { en: "重みの数値そのものは誰にとっても解釈できず、説明として機能しません。", ko: "가중치 수치 자체는 누구에게도 해석할 수 없어, 설명으로서 기능하지 않습니다." }
  },
  explanationAll: {
    en: "説明可能性は、誰に何を説明するのかによって必要な内容が変わります。エンドユーザーには個別の判定に対する理解しやすい理由が、監査部門には学習データの出自、評価結果、公平性の検証といったプロセス全体の証跡が求められます。開発者にはさらに詳細な技術的情報が必要です。相手にとって解釈できない内部情報を提示しても説明として機能しません。",
    ko: "설명 가능성은, 누구에게 무엇을 설명하는가에 따라 필요한 내용이 바뀝니다. 최종 사용자에게는 개별 판정에 대한 이해하기 쉬운 이유가, 감사 부서에는 학습 데이터의 출처, 평가 결과, 공정성 검증 같은 프로세스 전체의 증적이 요구됩니다. 개발자에게는 더 상세한 기술적 정보가 필요합니다. 상대에게 해석할 수 없는 내부 정보를 제시해도 설명으로서 기능하지 않습니다."
  },
  refs: [],
  keywords: [
    ["エンドユーザー", "개별 판정 이유(로컬 설명, 특징 기여도를 쉬운 말로)", "B 정답 / A(하이퍼파라미터)"],
    ["監査部門", "프로세스 전체 증적(데이터 출처·평가·공정성 검증)", "C 정답 / D(CPU 사용률)"],
    ["重みの数値をそのまま", "누구도 해석 불가 → 설명 아님", "E"]
  ],
  keywordNote: "“누구에게 무엇을”이 핵심. 상대가 해석할 수 없는 정보(하이퍼파라미터·가중치)와 관점이 다른 정보(CPU)는 설명이 아닙니다.",
  whyWrong: "",
  whyRight: "<p>설명 가능성은 <b>상대에 따라</b> 필요한 내용이 다릅니다.</p><pre><code>상대        필요한 설명                                    도구 예\n최종 사용자  <mark>개별 판정의 이해하기 쉬운 이유</mark>                 Explainable AI 특징 기여도 → 쉬운 말로 변환\n            (예: “소득 대비 부채 비율이 높아 거절”)          (Sampled Shapley 등, Q16)\n감사 부서    <mark>프로세스 전체 증적</mark>: 학습 데이터 출처·평가 결과·  Model Registry·ML Metadata·Model Card·\n            공정성 검증 기록                                 Experiments 기록\n개발자      상세 기술 정보(하이퍼파라미터·전역 중요도·오류 분석)\n\n✕ 해석 불가 정보(하이퍼파라미터를 사용자에게, 가중치 그대로)\n✕ 관점이 다른 정보(CPU 사용률을 감사에게)</code></pre>",
  others: {
    A: "하이퍼파라미터는 사용자에게 의미 없는 기술 내부 정보로, 판정 이유 설명이 되지 않습니다(개발자용).",
    D: "CPU 사용률은 인프라 운영 지표라 모델의 타당성·공정성 자료가 되지 않습니다.",
    E: "가중치 수치는 누구도 해석할 수 없어 설명으로 기능하지 않습니다."
  },
  rules: [
    ["최종 사용자에게 설명", "개별 판정의 이해하기 쉬운 이유(로컬 특징 기여도, Q16)"],
    ["감사 부서에 설명", "학습 데이터 출처·평가 결과·공정성 검증 기록(프로세스 증적)"],
    ["개발자에게 설명", "하이퍼파라미터·전역 중요도 등 기술 상세"],
    ["가중치 그대로·CPU 사용률", "해석 불가·관점 다름(오답)"]
  ],
  oneLine: "설명은 상대에 맞춰: 최종 사용자에게는 개별 판정의 이해하기 쉬운 이유, 감사 부서에는 학습 데이터·평가 결과·공정성 검증 기록을 제시한다.",
  tip: "사용자 = 왜 나는?(로컬), 감사 = 과정이 적절했나?(증적), 개발자 = 어떻게 고치나?(기술). 일본어: 説明可能性 = 설명 가능성, エンドユーザー = 최종 사용자, 監査部門 = 감사 부서, 証跡 = 증적, 出自 = 출처, 公平性の検証 = 공정성 검증, 判定 = 판정."
},
{
  id: 401,
  title: "BigQuery ML 해지 예측, 표 형식 + 비선형 상호작용 + 정확도 중시 → BOOSTED_TREE_CLASSIFIER(경사 부스팅 결정 트리)",
  added: "2026-12-10",
  guess: true,
  tags: ["BigQuery ML", "BOOSTED_TREE_CLASSIFIER", "경사 부스팅", "이진 분류", "모델 선택", "해지 예측"],
  mine: "C",
  correct: "C",
  section: "1.1",
  freq: "high",
  freqNote: "시험 가이드 1.1(BigQuery ML에서 과제별 모델 구축)에 그대로 해당하고, BigQuery ML 모델 종류 선택은 매 세트 나옵니다. <b>“분류인가 회귀인가 → 비선형이면 트리 계열”</b>을 가져가면 됩니다.",
  question: {
    en: "アナリスト チームが BigQuery ML で、数十の数値列とカテゴリ列を持つ表形式データから解約を予測します。特徴量間に非線形な相互作用があることが分かっており、精度を重視したいです。最も適したモデル種別はどれですか。",
    ko: "애널리스트 팀이 BigQuery ML로, 수십 개의 수치 열과 카테고리 열을 가진 표 형식 데이터에서 해지를 예측합니다. 특징량 간에 비선형 상호작용이 있다는 것을 알고 있으며, 정확도를 중시하고 싶습니다. 가장 적합한 모델 종류는 무엇입니까?"
  },
  options: {
    A: { en: "LINEAR_REG を使い、必要に応じて特徴量を追加して線形の関係を近似する", ko: "LINEAR_REG를 사용하고, 필요에 따라 특징량을 추가해 선형 관계를 근사한다" },
    B: { en: "KMEANS でクラスタリングし、クラスタごとの解約率を予測値として使う", ko: "KMEANS로 클러스터링하고, 클러스터별 해지율을 예측값으로 사용한다" },
    C: { en: "BOOSTED_TREE_CLASSIFIER を使い、勾配ブースティング決定木で非線形な関係を捉える", ko: "BOOSTED_TREE_CLASSIFIER를 사용하고, 경사 부스팅 결정 트리로 비선형 관계를 포착한다" },
    D: { en: "ARIMA_PLUS で時系列の傾向を学習し、解約の有無を判定する", ko: "ARIMA_PLUS로 시계열 경향을 학습하고, 해지 여부를 판정한다" }
  },
  explanation: {
    A: { en: "線形回帰は連続値の予測を行う回帰モデルであり、そもそも分類タスクに適用するモデルではありません。", ko: "선형 회귀는 연속값을 예측하는 회귀 모델이며, 애초에 분류 작업에 적용하는 모델이 아닙니다." },
    B: { en: "教師なしのクラスタリングは個々の顧客の解約確率を直接予測する手法ではなく、精度の面でも劣ります。", ko: "비지도 클러스터링은 개별 고객의 해지 확률을 직접 예측하는 기법이 아니며, 정확도 면에서도 떨어집니다." },
    C: { en: "正解です。表形式データにおける非線形な関係と特徴量の相互作用を捉える能力に優れ、精度重視の分類タスクで有力な選択肢です。", ko: "정답입니다. 표 형식 데이터의 비선형 관계와 특징량 상호작용을 포착하는 능력이 뛰어나, 정확도 중시 분류 작업에서 유력한 선택지입니다." },
    D: { en: "時系列の値を予測するモデルであり、顧客単位の二値分類を行う用途には適合しません。", ko: "시계열 값을 예측하는 모델이며, 고객 단위의 이진 분류를 하는 용도에는 맞지 않습니다." }
  },
  explanationAll: {
    en: "表形式データで非線形な関係や特徴量の相互作用を捉えつつ高い精度を狙う場合、勾配ブースティング決定木が有力な選択肢になります。BigQuery ML では BOOSTED_TREE_CLASSIFIER として利用でき、カテゴリ列の扱いも自動で行われます。線形回帰は回帰タスク用、KMEANS は教師なし、ARIMA_PLUS は時系列予測用であり、いずれも本ケースの分類タスクには適合しません。",
    ko: "표 형식 데이터에서 비선형 관계나 특징량 상호작용을 포착하면서 높은 정확도를 노리는 경우, 경사 부스팅 결정 트리가 유력한 선택지가 됩니다. BigQuery ML에서는 BOOSTED_TREE_CLASSIFIER로 이용할 수 있고, 카테고리 열 처리도 자동으로 이루어집니다. 선형 회귀는 회귀 작업용, KMEANS는 비지도, ARIMA_PLUS는 시계열 예측용이며, 모두 이 사례의 분류 작업에는 맞지 않습니다."
  },
  refs: [],
  keywords: [
    ["解約を予測", "해지한다/안 한다 = 이진 분류(라벨 있음)", "A(회귀), B(비지도), D(시계열)"],
    ["表形式データ / 数値列とカテゴリ列", "표 형식 = 트리 계열이 강한 영역", "—"],
    ["非線形な相互作用", "직선으로 못 그리는 관계 → 선형 모델로는 부족", "A"],
    ["精度を重視", "해석성보다 정확도 → 부스팅 트리", "C 정답"]
  ],
  keywordNote: "먼저 과제 유형(해지 = 이진 분류)으로 A·B·D를 지우고, “非線形 + 精度重視”로 선형(LOGISTIC_REG)보다 부스팅 트리를 고릅니다.",
  whyWrong: "",
  whyRight: "<p>순서대로 두 번 거르면 됩니다.</p><pre><code>① 과제 유형: 해지 여부 = 라벨 있는 이진 분류\n   → LINEAR_REG(회귀) ✕, KMEANS(비지도) ✕, ARIMA_PLUS(시계열) ✕\n② 분류 모델 중: 비선형 상호작용 + 정확도 중시\n   LOGISTIC_REG          선형 경계, 해석 쉬움, 상호작용은 직접 만들어야 함\n   BOOSTED_TREE_CLASSIFIER  트리 분기가 상호작용을 자동으로 잡음 ← 정답\n   DNN_CLASSIFIER        가능하지만 표 형식에선 보통 부스팅 트리가 먼저</code></pre><p><mark>BOOSTED_TREE_CLASSIFIER</mark>는 XGBoost 기반 경사 부스팅 결정 트리입니다. 앞선 트리가 틀린 부분을 다음 트리가 보완하며 쌓아 올리고, “소득이 낮고 <b>그리고</b> 계약이 짧으면” 같은 조건 조합(상호작용)을 분기로 자연스럽게 표현합니다. 카테고리 열은 BigQuery ML이 자동으로 인코딩하고, 트리라서 수치 열 표준화도 필요 없습니다.</p>",
  others: {
    A: "<code>LINEAR_REG</code>는 연속값(가격 등)을 예측하는 회귀 모델이라 해지 여부(분류)에 맞지 않고, 특징을 추가해도 기본이 선형이라 비선형 상호작용을 잡기 어렵습니다.",
    B: "<code>KMEANS</code>는 라벨 없이 그룹을 찾는 비지도 학습입니다. 해지 라벨이 있는데 쓰지 않고 클러스터 평균 해지율을 쓰면 개별 고객 예측 정확도가 떨어집니다(1세트 Q7과 같은 “KMEANS 함정”).",
    D: "<code>ARIMA_PLUS</code>는 시계열 값(매출 추이 등)을 예측하는 모델입니다. 고객 단위로 해지 여부를 판정하는 용도가 아닙니다(1세트 Q1)."
  },
  rules: [
    ["라벨 있음 + 범주 예측(해지·사기 여부)", "분류: LOGISTIC_REG / BOOSTED_TREE_CLASSIFIER / DNN_CLASSIFIER"],
    ["표 형식 + 비선형 상호작용 + 정확도 중시", "BOOSTED_TREE_CLASSIFIER(경사 부스팅 트리)"],
    ["단순·해석 쉬움·기준선", "LOGISTIC_REG"],
    ["연속값 예측", "LINEAR_REG / BOOSTED_TREE_REGRESSOR"],
    ["라벨 없음, 그룹 발견", "KMEANS"],
    ["시간에 따른 값 예측", "ARIMA_PLUS"]
  ],
  oneLine: "해지 여부는 이진 분류이고, 표 형식 데이터에서 비선형 상호작용을 잡아 정확도를 높이려면 BigQuery ML BOOSTED_TREE_CLASSIFIER(경사 부스팅 결정 트리)를 쓴다.",
  tip: "모델 이름 접미사로 과제 유형을 먼저 맞추세요: _CLASSIFIER·LOGISTIC = 분류, _REG·_REGRESSOR = 회귀, KMEANS = 클러스터링, ARIMA = 시계열. 일본어: 勾配ブースティング決定木 = 경사 부스팅 결정 트리, 非線形な相互作用 = 비선형 상호작용, 二値分類 = 이진 분류, 教師なし = 비지도, 解約 = 해지."
},
{
  id: 402,
  title: "Gemini 응답을 하류 시스템에 그대로 전달, JSON 파싱 실패 → 응답 형식으로 JSON 스키마 지정(구조화 출력)",
  added: "2026-12-10",
  tags: ["Gemini", "구조화 출력", "responseSchema", "JSON 스키마", "프롬프트", "temperature"],
  mine: "D",
  correct: "D",
  section: "1.2",
  freq: "high",
  freqNote: "시험 가이드 1.2(Gemini로 사용 사례별 솔루션 구축)에 해당하고, 생성 AI 앱 설계는 출제 비중이 큽니다. <b>“기계가 읽을 출력 + 형식 보장 → 응답 스키마 지정”</b>을 가져가면 됩니다.",
  question: {
    en: "アプリケーションが Gemini の応答をそのまま下流のシステムへ渡します。応答は決まったフィールドを持つ JSON である必要がありますが、時折説明文が混ざったり形式が崩れたりしてパースに失敗します。最も確実な対策はどれですか。",
    ko: "애플리케이션이 Gemini의 응답을 그대로 하류 시스템에 전달합니다. 응답은 정해진 필드를 가진 JSON이어야 하지만, 가끔 설명문이 섞이거나 형식이 깨져 파싱에 실패합니다. 가장 확실한 대책은 무엇입니까?"
  },
  options: {
    A: { en: "プロンプトの末尾に「JSON のみを返してください」と繰り返し記述して指示を強める", ko: "프롬프트 끝에 \"JSON만 반환해 주세요\"라고 반복해서 기술해 지시를 강화한다" },
    B: { en: "応答から正規表現で JSON らしき部分を抽出し、失敗したらリトライする処理を実装する", ko: "응답에서 정규 표현식으로 JSON처럼 보이는 부분을 추출하고, 실패하면 재시도하는 처리를 구현한다" },
    C: { en: "temperature を 0 に設定して出力を決定的にし、形式の揺れを抑える", ko: "temperature를 0으로 설정해 출력을 결정적으로 만들고, 형식의 흔들림을 억제한다" },
    D: { en: "レスポンスの形式として JSON スキーマを指定し、構造化された出力を強制する", ko: "응답 형식으로 JSON 스키마를 지정해, 구조화된 출력을 강제한다" }
  },
  explanation: {
    A: { en: "指示だけでは形式の遵守が保証されず、実際に崩れることがあるため確実な対策とは言えません。", ko: "지시만으로는 형식 준수가 보장되지 않고 실제로 깨지는 경우가 있으므로 확실한 대책이라고 할 수 없습니다." },
    B: { en: "対症療法であり、抽出の失敗やリトライによる余計なコストとレイテンシが残ります。", ko: "대증 요법이며, 추출 실패나 재시도로 인한 불필요한 비용과 지연 시간이 남습니다." },
    C: { en: "同じ入力に対する再現性は上がりますが、そもそも出力形式が正しいことを保証するものではありません。", ko: "같은 입력에 대한 재현성은 올라가지만, 애초에 출력 형식이 올바르다는 것을 보장하는 것은 아닙니다." },
    D: { en: "正解です。出力スキーマを指定すると、モデルはその構造に従った応答を返すため、余計な説明文の混入や形式の崩れを防げます。", ko: "정답입니다. 출력 스키마를 지정하면 모델은 그 구조에 따른 응답을 반환하므로, 불필요한 설명문 혼입이나 형식 깨짐을 막을 수 있습니다." }
  },
  explanationAll: {
    en: "出力を機械的に処理する場合は、レスポンスの形式として JSON スキーマを指定し、構造化された出力を得るのが最も確実です。モデルはスキーマに沿ったフィールドと型で応答を返すため、パースの失敗を根本的に減らせます。プロンプトでの指示や生成パラメータの調整、後段での抽出処理は、いずれも形式の保証にはなりません。",
    ko: "출력을 기계적으로 처리하는 경우에는 응답 형식으로 JSON 스키마를 지정해 구조화된 출력을 얻는 것이 가장 확실합니다. 모델은 스키마에 맞는 필드와 타입으로 응답을 반환하므로, 파싱 실패를 근본적으로 줄일 수 있습니다. 프롬프트에서의 지시나 생성 파라미터 조정, 후단에서의 추출 처리는 모두 형식 보장이 되지 않습니다."
  },
  refs: [],
  keywords: [
    ["下流のシステムへ渡します", "사람이 아니라 기계가 읽음 → 형식이 깨지면 바로 장애", "—"],
    ["決まったフィールドを持つ JSON", "필드·타입이 정해진 구조 = 스키마로 표현 가능", "D 정답"],
    ["最も確実な対策", "“보장”하는 방법만 정답(지시·파라미터·후처리는 확률적)", "A, B, C"],
    ["temperature を 0", "재현성 ↑ ≠ 형식 보장", "C"]
  ],
  keywordNote: "“最も確実”이 핵심입니다. 프롬프트 지시·temperature는 확률을 올릴 뿐이고, 응답 스키마 지정만 생성 단계에서 구조를 강제합니다.",
  whyWrong: "",
  whyRight: "<p>Gemini API는 <mark>구조화 출력(structured output, 옛 이름 controlled generation)</mark>을 지원합니다. 생성 설정에 응답 MIME 타입과 스키마를 넣으면, 모델은 그 스키마의 필드·타입에 맞는 토큰만 생성하도록 제약됩니다.</p><pre><code>generation_config = {\n  \"response_mime_type\": \"application/json\",\n  \"response_schema\": {\n    \"type\": \"OBJECT\",\n    \"properties\": {\n      \"category\": {\"type\": \"STRING\", \"enum\": [\"A\",\"B\",\"C\"]},\n      \"score\":    {\"type\": \"NUMBER\"}\n    },\n    \"required\": [\"category\", \"score\"]\n  }\n}</code></pre><p>세 가지 오답 대책과 비교하면:</p><pre><code>프롬프트 “JSON만”      지시 → 대부분 지키지만 보장 없음\ntemperature 0         같은 입력에 같은 출력 → 깨진 형식도 똑같이 반복될 수 있음\n정규식 추출 + 재시도   생성 후 수습 → 실패·비용·지연이 남음\n응답 스키마 지정       생성 단계에서 구조 강제 ← 근본 대책</code></pre>",
  others: {
    A: "프롬프트 지시는 모델이 “따르려고 노력”하게 할 뿐 형식을 보장하지 않습니다. 반복해 써도 가끔 설명문이 섞이는 문제는 남습니다.",
    B: "깨진 출력을 나중에 수습하는 대증 요법입니다. 추출 실패 가능성이 남고, 재시도마다 토큰 비용과 지연 시간이 늘어납니다.",
    C: "temperature 0은 출력을 결정적으로(같은 입력 → 같은 출력) 만들 뿐, 출력이 올바른 JSON이라는 보장은 아닙니다. 형식이 깨지는 입력이면 매번 똑같이 깨집니다."
  },
  rules: [
    ["Gemini 출력을 프로그램이 파싱(정해진 필드의 JSON)", "응답 스키마 지정(구조화 출력: response_mime_type + response_schema)"],
    ["값을 정해진 선택지로 제한(분류 라벨)", "스키마의 enum(또는 text/x.enum)"],
    ["같은 입력에 같은 출력(재현성)", "temperature 낮춤(형식 보장은 아님)"],
    ["프롬프트 지시 반복·정규식 추출 + 재시도", "보장이 아님(오답)"]
  ],
  oneLine: "Gemini 응답을 하류 시스템이 파싱해야 하면 프롬프트 지시나 temperature가 아니라 응답 형식으로 JSON 스키마를 지정해 구조화 출력을 강제한다.",
  tip: "“確実 / 保証”이 나오면 확률을 올리는 보기(지시·temperature)와 사후 처리(정규식·재시도)를 지우세요. 일본어: 構造化された出力 = 구조화된 출력(공식 표기 확인 필요), JSON スキーマ = JSON 스키마, パース = 파싱, 下流 = 하류, 対症療法 = 대증 요법, 決定的 = 결정적."
},
{
  id: 403,
  title: "AutoML 표 형식 사기 탐지, 양성 1% 미만 + 놓침 최소화 → 최적화 목표를 PR 곡선 아래 면적(PR-AUC) 최대화로",
  added: "2026-12-10",
  guess: true,
  tags: ["AutoML 표 형식", "최적화 목표", "PR-AUC", "ROC-AUC", "불균형 데이터", "사기 탐지"],
  mine: "B",
  correct: "B",
  section: "1.1",
  freq: "high",
  freqNote: "시험 가이드 1.1(AutoML로 모델 학습)과 불균형 데이터 지표 선택이 겹치는 문제로, 매 세트 형태를 바꿔 나옵니다. <b>“양성이 극히 드묾 → ROC-AUC가 아니라 PR-AUC”</b>를 가져가면 됩니다.",
  question: {
    en: "AutoML の表形式データで、不正取引の検知モデルをトレーニングします。不正はデータ全体の 1% 未満で、見逃しを可能な限り減らしたいです。トレーニング時の設定として最も適切なものはどれですか。",
    ko: "AutoML 표 형식 데이터로 부정 거래 탐지 모델을 트레이닝합니다. 부정은 데이터 전체의 1% 미만이며, 놓침을 가능한 한 줄이고 싶습니다. 트레이닝 시 설정으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "最適化の目標として、既定である ROC 曲線下の面積を最大化する設定をそのまま使う", ko: "최적화 목표로, 기본값인 ROC 곡선 아래 면적을 최대화하는 설정을 그대로 사용한다" },
    B: { en: "最適化の目標として、PR 曲線下の面積を最大化する設定を選ぶ", ko: "최적화 목표로, PR 곡선 아래 면적을 최대화하는 설정을 선택한다" },
    C: { en: "最適化の目標を設定せず、トレーニングの予算ノード時間だけを最大まで引き上げる", ko: "최적화 목표를 설정하지 않고, 트레이닝 예산 노드 시간만 최대까지 끌어올린다" },
    D: { en: "不正のラベルが付いた行を削除してから、正常な取引だけで学習させる", ko: "부정 라벨이 붙은 행을 삭제한 다음, 정상 거래만으로 학습시킨다" }
  },
  explanation: {
    A: { en: "既定の設定ではありますが、ROC 曲線下の面積は陰性が支配的なデータでは楽観的に見えやすく、少数派の検出を優先させる目標としては最適ではありません。", ko: "기본 설정이기는 하지만, ROC 곡선 아래 면적은 음성이 지배적인 데이터에서는 낙관적으로 보이기 쉬워, 소수파 검출을 우선하는 목표로는 최적이 아닙니다." },
    B: { en: "正解です。陽性が極端に少ないデータでは、少数派クラスの検出性能を反映する指標を最適化の目標に据えるのが適切です。", ko: "정답입니다. 양성이 극단적으로 적은 데이터에서는 소수파 클래스의 검출 성능을 반영하는 지표를 최적화 목표로 두는 것이 적절합니다." },
    C: { en: "学習に投じる時間を増やしても、何を最大化するかという目標が要件と合っていなければ望む挙動になりません。", ko: "학습에 투입하는 시간을 늘려도, 무엇을 최대화할지라는 목표가 요건과 맞지 않으면 원하는 동작이 되지 않습니다." },
    D: { en: "検出したい対象そのものを学習データから除くことになり、分類モデルとして成立しません。", ko: "검출하고 싶은 대상 자체를 학습 데이터에서 제외하게 되어, 분류 모델로서 성립하지 않습니다." }
  },
  explanationAll: {
    en: "AutoML の表形式データでは、トレーニング時に最適化の目標を選択できます。陽性が極端に少ない不均衡データで見逃しを減らしたい場合は、少数派クラスの検出性能を反映する PR 曲線下の面積を最大化する目標が適します。二項分類の既定は ROC 曲線下の面積の最大化ですが、この指標は陰性が支配的なデータでは楽観的に見えやすいという性質があります。学習時間の増加は目標の設定を代替しません。",
    ko: "AutoML 표 형식 데이터에서는 트레이닝 시 최적화 목표를 선택할 수 있습니다. 양성이 극단적으로 적은 불균형 데이터에서 놓침을 줄이고 싶은 경우에는, 소수파 클래스의 검출 성능을 반영하는 PR 곡선 아래 면적을 최대화하는 목표가 적합합니다. 이항 분류의 기본값은 ROC 곡선 아래 면적의 최대화이지만, 이 지표는 음성이 지배적인 데이터에서는 낙관적으로 보이기 쉽다는 성질이 있습니다. 학습 시간 증가는 목표 설정을 대신하지 않습니다."
  },
  refs: [],
  keywords: [
    ["不正はデータ全体の 1% 未満", "극단적 불균형 → 음성이 지표를 지배", "A(ROC-AUC가 낙관적)"],
    ["見逃しを可能な限り減らしたい", "소수 클래스(부정) 검출이 목적", "D(부정 행 삭제는 정반대)"],
    ["最適化の目標", "AutoML이 무엇을 최대화하며 학습할지", "C(목표 없이 시간만 늘림)"],
    ["PR 曲線下の面積", "정밀도-재현율 = 양성 중심 지표", "B 정답"]
  ],
  keywordNote: "“1% 미만” + “見逃し”가 나오면 PR-AUC입니다. ROC-AUC는 기본값이지만, 진음성(TN)이 많으면 위양성률이 작게 나와 점수가 부풀려집니다.",
  whyWrong: "",
  whyRight: "<p>AutoML 표 형식 분류는 학습 때 <mark>최적화 목표(optimization objective)</mark>를 고릅니다. 이진 분류 선택지는 ROC-AUC 최대화(기본값), <mark>PR-AUC 최대화</mark>, 로그 손실 최소화, 특정 정밀도에서 재현율 최대화 등입니다.</p><pre><code>ROC 곡선: 재현율(TPR) vs 위양성률(FPR = FP / (FP + TN))\n  → TN이 99%면 FP가 늘어도 FPR이 거의 안 움직임 → 점수가 낙관적\nPR 곡선:  정밀도(TP / (TP + FP)) vs 재현율(TP / (TP + FN))\n  → TN이 식에 없음 → 드문 양성을 얼마나 잘 잡는지 그대로 드러남</code></pre><p>그래서 양성이 극히 드문 사기·불량·질병 탐지에서는 <b>PR-AUC를 목표로</b> 학습시킵니다. 배포 후 놓침을 더 줄이려면 임곗값을 낮춥니다(재현율 ↑, 정밀도 ↓).</p>",
  others: {
    A: "ROC-AUC는 이진 분류의 기본 목표지만, 음성이 압도적으로 많으면 위양성률(FPR)의 분모(TN)가 커서 점수가 실제보다 좋아 보입니다. 소수 클래스 검출을 우선하는 목표로는 맞지 않습니다.",
    C: "트레이닝 예산(노드 시간)을 늘려도 “무엇을 최대화하느냐”가 요건과 어긋나면 그 방향으로만 더 잘 학습될 뿐입니다. 시간은 목표를 대신하지 못합니다.",
    D: "잡아야 할 부정 사례를 학습 데이터에서 없애면 분류 모델이 성립하지 않습니다(정상만으로 학습하는 건 비지도 이상 탐지라는 다른 접근)."
  },
  rules: [
    ["AutoML 표 형식 이진 분류 + 양성 극소(1% 미만) + 놓침 최소화", "최적화 목표 = PR-AUC 최대화"],
    ["클래스가 균형, 일반적인 순위 품질", "ROC-AUC 최대화(기본값)"],
    ["확률 자체의 정확성(보정)이 중요", "로그 손실 최소화"],
    ["특정 정밀도를 지키며 재현율 최대", "특정 정밀도에서 재현율 최대화 목표"],
    ["학습 예산만 늘림·소수 클래스 삭제", "목표 대체 불가(오답)"]
  ],
  oneLine: "AutoML 표 형식에서 양성이 1% 미만인 사기 탐지의 놓침을 줄이려면, 기본 ROC-AUC가 아니라 PR-AUC 최대화를 최적화 목표로 고른다.",
  tip: "ROC는 TN을 포함해서 불균형에서 낙관적, PR은 TN이 없어서 소수 클래스에 정직합니다. 일본어: 最適化の目標 = 최적화 목표, PR 曲線下の面積 = PR-AUC, ROC 曲線下の面積 = ROC-AUC, 陰性が支配的 = 음성이 지배적, 少数派クラス = 소수 클래스, 見逃し = 놓침(미탐), 予算ノード時間 = 예산 노드 시간."
},
{
  id: 404,
  title: "BigQuery ML 여신 모델, 신청자 한 명 한 명의 예측 근거를 SQL로 → ML.EXPLAIN_PREDICT(행 단위 특징 기여도)",
  added: "2026-12-10",
  tags: ["BigQuery ML", "ML.EXPLAIN_PREDICT", "특징 기여도", "설명 가능성", "ML.FEATURE_INFO", "여신"],
  mine: "D",
  correct: "A",
  section: "1.1",
  freq: "high",
  freqNote: "시험 가이드 1.1(BigQuery ML로 예측 생성)과 책임 있는 AI·설명 가능성(high 기준)이 겹칩니다. BigQuery ML 함수 이름을 고르는 문제는 매 세트 나옵니다. <b>“개별 예측의 근거 → ML.EXPLAIN_PREDICT, 모델 전체 → ML.GLOBAL_EXPLAIN”</b>을 가져가면 됩니다.",
  question: {
    en: "BigQuery ML で作成した与信モデルについて、個々の申込者に対する予測の根拠を SQL から取得したいと考えています。最も適した方法はどれですか。",
    ko: "BigQuery ML로 작성한 여신 모델에 대해, 개별 신청자에 대한 예측의 근거를 SQL에서 가져오고 싶습니다. 가장 적합한 방법은 무엇입니까?"
  },
  options: {
    A: { en: "ML.EXPLAIN_PREDICT を使い、予測とあわせて各特徴量の寄与を取得する", ko: "ML.EXPLAIN_PREDICT를 사용해, 예측과 함께 각 특징량의 기여를 가져온다" },
    B: { en: "ML.EVALUATE を実行し、モデル全体の評価指標から根拠を推測する", ko: "ML.EVALUATE를 실행해, 모델 전체의 평가 지표에서 근거를 추측한다" },
    C: { en: "ML.TRAINING_INFO を実行し、学習時の損失の推移から重要な特徴量を判断する", ko: "ML.TRAINING_INFO를 실행해, 학습 시 손실 추이에서 중요한 특징량을 판단한다" },
    D: { en: "ML.FEATURE_INFO を実行し、各特徴量の統計量から重要度を読み取る", ko: "ML.FEATURE_INFO를 실행해, 각 특징량의 통계량에서 중요도를 읽어 낸다" }
  },
  explanation: {
    A: { en: "正解です。予測値に加えて、その予測に対する各特徴量の寄与を行単位で返す関数です。", ko: "정답입니다. 예측값에 더해, 그 예측에 대한 각 특징량의 기여를 행 단위로 반환하는 함수입니다." },
    B: { en: "モデル全体の性能を示す指標であり、個々の予測に対する根拠を示すものではありません。", ko: "모델 전체의 성능을 나타내는 지표이며, 개별 예측에 대한 근거를 나타내는 것이 아닙니다." },
    C: { en: "学習の収束状況を示す情報であり、特徴量の寄与とは無関係です。", ko: "학습의 수렴 상황을 나타내는 정보이며, 특징량의 기여와는 무관합니다." },
    D: { en: "入力特徴量の分布や欠損の状況を示すもので、個々の予測への寄与を表すものではありません。", ko: "입력 특징량의 분포나 결측 상황을 나타내는 것으로, 개별 예측에 대한 기여를 나타내는 것이 아닙니다." }
  },
  explanationAll: {
    en: "BigQuery ML の ML.EXPLAIN_PREDICT は、予測値とあわせてその予測に対する各特徴量の寄与を行単位で返します。これにより個々の申込者ごとに「どの特徴量がどの方向にどれだけ効いたか」を提示できます。ML.EVALUATE はモデル全体の評価指標、ML.TRAINING_INFO は学習の収束状況、ML.FEATURE_INFO は入力の統計量であり、いずれも個別予測の根拠にはなりません。",
    ko: "BigQuery ML의 ML.EXPLAIN_PREDICT는 예측값과 함께 그 예측에 대한 각 특징량의 기여를 행 단위로 반환합니다. 이를 통해 개별 신청자마다 \"어느 특징량이 어느 방향으로 얼마나 작용했는가\"를 제시할 수 있습니다. ML.EVALUATE는 모델 전체의 평가 지표, ML.TRAINING_INFO는 학습의 수렴 상황, ML.FEATURE_INFO는 입력의 통계량이며, 모두 개별 예측의 근거가 되지 않습니다."
  },
  refs: [],
  keywords: [
    ["個々の申込者に対する予測の根拠", "예측 한 건(행)의 근거 = 로컬 설명", "B(모델 전체 지표)"],
    ["SQL から取得", "BigQuery ML 함수로", "—"],
    ["各特徴量の寄与", "특징 기여도 = 어느 특징이 어느 방향으로 얼마나", "A 정답"],
    ["各特徴量の統計量", "입력 데이터 통계(평균·결측 등) ≠ 모델이 그 특징을 얼마나 썼는지", "D(내 답)"]
  ],
  keywordNote: "“予測の根拠 / 寄与”는 모델의 판단을 설명하는 말이고, “統計量”은 입력 데이터를 요약하는 말입니다. 함수 이름에 EXPLAIN이 들어간 것만 설명 함수입니다.",
  whyWrong: "<p><code>ML.FEATURE_INFO</code>의 “特徴量 + 重要度를 읽어 낸다”는 문구에 끌렸습니다. 하지만 이 함수가 돌려주는 것은 <b>입력 데이터의 통계</b>(최솟값·최댓값·평균·중앙값·고유값 수·결측 수)입니다. 모델이 그 특징을 예측에 얼마나 썼는지와는 무관하고, 특정 신청자 한 명의 예측과도 연결되지 않습니다.</p><pre><code>ML.FEATURE_INFO  “데이터가 어떻게 생겼나”(입력 통계, 모델 판단 아님)\nML.EXPLAIN_PREDICT “이 사람은 왜 이 결과인가”(행 단위 특징 기여도)</code></pre><p>섹션 1 정리 1.1 행에 “특징 통계 = ML.FEATURE_INFO”가 이미 있었는데, “통계”와 “기여”를 구분하지 못한 것이 원인입니다.</p>",
  whyRight: "<p><mark><code>ML.EXPLAIN_PREDICT</code></mark>는 <code>ML.PREDICT</code>의 결과에 <b>행마다 특징 기여도(top_feature_attributions)</b>와 기준값(baseline_prediction_value)을 붙여 돌려줍니다.</p><pre><code>SELECT *\nFROM ML.EXPLAIN_PREDICT(\n  MODEL `proj.ds.credit_model`,\n  (SELECT * FROM `proj.ds.applicants`),\n  STRUCT(5 AS top_k_features))\n-- 신청자별: 예측값, 기준값, 상위 5개 특징의 기여(+/−)</code></pre><p>BigQuery ML 설명 함수는 범위로 나뉩니다.</p><pre><code>개별 예측(로컬)   ML.EXPLAIN_PREDICT   신청자 한 명의 근거\n모델 전체(전역)   ML.GLOBAL_EXPLAIN    전체적으로 중요한 특징(학습 시 enable_global_explain=TRUE)\n시계열 성분      ML.EXPLAIN_FORECAST  추세·계절성·공휴일 분해</code></pre>",
  others: {
    B: "<code>ML.EVALUATE</code>는 정밀도·재현율·AUC 같은 <b>모델 전체</b>의 성능 지표입니다. 특정 신청자의 예측이 왜 그렇게 나왔는지는 알 수 없습니다.",
    C: "<code>ML.TRAINING_INFO</code>는 반복마다의 손실·학습률 등 <b>수렴 상황</b>입니다. 특징 기여와는 관계없습니다."
  },
  rules: [
    ["개별 예측(신청자 한 명)의 근거를 SQL로", "ML.EXPLAIN_PREDICT(행 단위 특징 기여도)"],
    ["모델 전체에서 중요한 특징", "ML.GLOBAL_EXPLAIN(enable_global_explain=TRUE로 학습)"],
    ["시계열 예측의 성분 분해", "ML.EXPLAIN_FORECAST"],
    ["모델 전체 성능 지표", "ML.EVALUATE"],
    ["학습 수렴(반복별 손실)", "ML.TRAINING_INFO"],
    ["입력 특징의 통계(평균·결측)", "ML.FEATURE_INFO(모델 판단 근거 아님)"]
  ],
  oneLine: "BigQuery ML에서 개별 신청자의 예측 근거를 SQL로 얻으려면 ML.EXPLAIN_PREDICT로 예측과 함께 행 단위 특징 기여도를 가져온다(ML.FEATURE_INFO는 입력 통계일 뿐).",
  tip: "함수 이름에 EXPLAIN이 있어야 설명입니다. 個々 → EXPLAIN_PREDICT, 全体 → GLOBAL_EXPLAIN. 일본어: 寄与 = 기여, 根拠 = 근거, 申込者 = 신청자, 与信 = 여신, 統計量 = 통계량, 収束 = 수렴, 行単位 = 행 단위."
},
{
  id: 405,
  title: "Model Garden 시제품, 인프라 관리 없음 + 사용량 과금 + 바로 API 호출 → 관리형 API(MaaS)로 엔드포인트 없이 호출",
  added: "2026-12-10",
  tags: ["Model Garden", "MaaS", "관리형 API", "셀프 배포", "오픈 웨이트"],
  mine: "C",
  correct: "C",
  section: "1.2",
  freq: "high",
  freqNote: "시험 가이드 1.2(Model Garden에서 모델 평가·선택, 서비스형 모델)에 이름이 그대로 나옵니다. <b>“관리 없음·사용량 과금·즉시 → MaaS, 가중치를 자기 환경에 둬야 함·전용 리소스 → 셀프 배포”</b>를 가져가면 됩니다.",
  question: {
    en: "スタートアップが Model Garden のモデルを使って試作を始めます。インフラの管理は一切したくなく、利用量に応じた課金で、すぐに API を呼び始めたいと考えています。最も適した利用形態はどれですか。",
    ko: "스타트업이 Model Garden의 모델을 사용해 시제품 제작을 시작합니다. 인프라 관리는 일절 하고 싶지 않고, 사용량에 따른 과금으로, 바로 API를 호출하기 시작하고 싶습니다. 가장 적합한 이용 형태는 무엇입니까?"
  },
  options: {
    A: { en: "オープンウェイトのモデルを自分のプロジェクトのエンドポイントにデプロイして呼び出す", ko: "오픈 웨이트 모델을 자신의 프로젝트 엔드포인트에 배포해 호출한다" },
    B: { en: "モデルの重みをダウンロードし、GKE クラスタ上に推論サーバーを構築して公開する", ko: "모델 가중치를 다운로드하고, GKE 클러스터 위에 추론 서버를 구축해 공개한다" },
    C: { en: "マネージド API として提供されるモデルを、エンドポイントを自分で用意せずに呼び出す", ko: "관리형 API로 제공되는 모델을, 엔드포인트를 직접 준비하지 않고 호출한다" },
    D: { en: "モデルを自社データでファインチューニングしてからデプロイして利用を開始する", ko: "모델을 자사 데이터로 파인 튜닝한 뒤 배포해 이용을 시작한다" }
  },
  explanation: {
    A: { en: "マシンタイプやアクセラレータの選定とスケーリングの管理が必要になり、インフラを管理したくないという要件に反します。", ko: "머신 유형이나 가속기 선정과 스케일링 관리가 필요해져, 인프라를 관리하고 싶지 않다는 요건에 어긋납니다." },
    B: { en: "最も運用負荷の高い構成であり、クラスタの構築と保守という要件外の作業が発生します。", ko: "가장 운영 부하가 높은 구성이며, 클러스터 구축과 유지 보수라는 요건 외의 작업이 발생합니다." },
    C: { en: "正解です。Google 側でホストされるモデルを API として呼ぶ形態であり、インフラの管理が不要ですぐに利用を開始できます。", ko: "정답입니다. Google 측에서 호스팅되는 모델을 API로 호출하는 형태이며, 인프라 관리가 불필요하고 바로 이용을 시작할 수 있습니다." },
    D: { en: "試作の段階でチューニングの工数とコストをかけることになり、すぐに呼び始めたいという要件から遠ざかります。", ko: "시제품 단계에서 튜닝 공수와 비용을 들이게 되어, 바로 호출하기 시작하고 싶다는 요건에서 멀어집니다." }
  },
  explanationAll: {
    en: "Model Garden のモデルには、Google 側がホストして API として提供する形態（マネージド API）と、自分のプロジェクトにデプロイして使う形態があります。インフラを管理せず利用量に応じた課金ですぐに始めたい場合は前者が適します。セルフデプロイは、モデルの重みを自分の環境に置く必要がある場合や、専有リソースで性能を制御したい場合に選択します。",
    ko: "Model Garden의 모델에는 Google 측이 호스팅해 API로 제공하는 형태(관리형 API)와, 자신의 프로젝트에 배포해 사용하는 형태가 있습니다. 인프라를 관리하지 않고 사용량에 따른 과금으로 바로 시작하고 싶은 경우에는 전자가 적합합니다. 셀프 배포는 모델 가중치를 자신의 환경에 둘 필요가 있는 경우나, 전용 리소스로 성능을 제어하고 싶은 경우에 선택합니다."
  },
  refs: [],
  keywords: [
    ["インフラの管理は一切したくなく", "머신 유형·가속기·스케일링 관리 없음", "A, B"],
    ["利用量に応じた課金", "토큰·호출 단위 과금(노드 시간 과금 아님)", "A(엔드포인트는 노드 시간 과금)"],
    ["すぐに API を呼び始めたい", "배포·튜닝 단계 없이", "D"],
    ["マネージド API / エンドポイントを自分で用意せずに", "Google 호스팅 = MaaS", "C 정답"]
  ],
  keywordNote: "“인프라 관리 없음 + 사용량 과금 + 즉시”는 MaaS의 세 가지 특징 그대로입니다. 셀프 배포는 그 반대 조건(가중치를 자기 환경에, 전용 리소스로 성능 제어)일 때 고릅니다.",
  whyWrong: "",
  whyRight: "<p>Model Garden 모델의 이용 형태는 두 가지입니다.</p><pre><code>                  관리형 API(MaaS)                셀프 배포\n호스팅            Google                          내 프로젝트(엔드포인트·GKE)\n인프라 관리       없음                            머신 유형·가속기·스케일링\n과금              사용량(토큰·호출)               노드 시간(호출 없어도 과금)\n시작              즉시 API 호출                   배포 후\n고를 때           시제품·관리 없이·변동 트래픽     가중치를 자기 환경에, 전용 리소스, VPC 내부</code></pre><p>스타트업 시제품 + “관리 일절 없음 + 사용량 과금 + 바로”이므로 <mark>관리형 API(MaaS, Model as a Service)</mark>입니다. Gemini 같은 Google 모델뿐 아니라 일부 파트너·오픈 모델도 MaaS로 제공됩니다.</p>",
  others: {
    A: "오픈 웨이트 모델을 내 엔드포인트에 배포하면 머신 유형·가속기 선택과 스케일링을 직접 관리해야 하고, 노드가 떠 있는 동안 계속 과금됩니다. 요건과 반대입니다.",
    B: "가중치를 받아 GKE에 추론 서버를 세우는 건 운영 부하가 가장 큰 구성입니다. 클러스터 구축·보수가 추가됩니다(VPC 안에서만 돌려야 할 때의 선택지, 1세트 Q5).",
    D: "시제품 단계에서 튜닝 공수·비용을 먼저 들이면 “바로 호출”에서 멀어집니다. 튜닝은 기본 모델로 요건을 못 채울 때 검토합니다."
  },
  rules: [
    ["인프라 관리 없음 + 사용량 과금 + 즉시 시작(시제품)", "관리형 API(MaaS)"],
    ["가중치를 자기 환경에 둬야 함, 외부 API 불가(VPC 내부)", "오픈 웨이트 셀프 배포 + 라이선스 확인(1세트 Q5)"],
    ["전용 리소스로 지연·처리량을 직접 제어", "셀프 배포(엔드포인트·GKE)"],
    ["기본 모델로 품질 부족", "그때 튜닝 검토(처음부터 아님)"]
  ],
  oneLine: "인프라 관리 없이 사용량 과금으로 바로 Model Garden 모델을 쓰려면 엔드포인트를 만들지 않고 Google이 호스팅하는 관리형 API(MaaS)로 호출한다.",
  tip: "Model Garden 문제는 “누가 호스팅하나”로 나뉩니다. 管理したくない·すぐ·従量 → MaaS, 重みを自分の環境·専有リソース → セルフデプロイ. 일본어: マネージド API = 관리형 API(공식 サービスとしてのモデル), 利用量に応じた課金 = 사용량 과금, 試作 = 시제품, 専有リソース = 전용 리소스, 重み = 가중치."
},
{
  id: 406,
  title: "Gemini 고객 지원 어시스턴트, 정중체·면책 문구·전문 용어 주석을 모든 요청에 일관 적용 → 시스템 지시(system instructions)",
  added: "2026-12-10",
  tags: ["Gemini", "시스템 지시", "프롬프트 설계", "파인 튜닝", "고객 지원"],
  mine: "D",
  correct: "D",
  section: "1.2",
  freq: "high",
  freqNote: "시험 가이드 1.2(Gemini로 사용 사례별 솔루션 구축)에 해당하고, 프롬프트 설계 vs 튜닝 선택은 생성 AI 문제의 단골입니다. <b>“모든 요청에 공통인 동작 방침 → 시스템 지시”</b>를 가져가면 됩니다.",
  question: {
    en: "カスタマー サポート向けのアシスタントを Gemini で構築します。回答は常に丁寧語で、自社の免責事項を末尾に付け、専門用語には注釈を入れるという方針を全リクエストに一貫して適用したいです。最も適した実装はどれですか。",
    ko: "고객 지원용 어시스턴트를 Gemini로 구축합니다. 답변은 항상 정중체로, 자사 면책 사항을 끝에 붙이고, 전문 용어에는 주석을 넣는다는 방침을 모든 요청에 일관되게 적용하고 싶습니다. 가장 적합한 구현은 무엇입니까?"
  },
  options: {
    A: { en: "ユーザーからの各リクエストの本文の先頭に、方針の文章を毎回連結してから送信する", ko: "사용자의 각 요청 본문 앞에 방침 문장을 매번 연결한 다음 전송한다" },
    B: { en: "モデルの出力を受け取ってから、免責事項を後段の処理で文字列連結する", ko: "모델의 출력을 받은 뒤, 면책 사항을 후단 처리에서 문자열 연결한다" },
    C: { en: "方針を反映した数千件の応答例でモデルをファインチューニングして適用する", ko: "방침을 반영한 수천 건의 응답 예로 모델을 파인 튜닝해 적용한다" },
    D: { en: "システム指示として振る舞いの方針を設定し、全リクエストに適用する", ko: "시스템 지시로 동작 방침을 설정하고, 모든 요청에 적용한다" }
  },
  explanation: {
    A: { en: "実現はできますが、ユーザー入力と方針が混在するため上書きされやすく、変更時の管理も煩雑になります。", ko: "구현은 가능하지만, 사용자 입력과 방침이 섞이므로 덮어쓰이기 쉽고, 변경 시 관리도 번거로워집니다." },
    B: { en: "免責事項の付与だけは実現できますが、丁寧語や注釈といった生成そのものの方針は制御できません。", ko: "면책 사항 부여만은 구현할 수 있지만, 정중체나 주석 같은 생성 자체의 방침은 제어할 수 없습니다." },
    C: { en: "実現は可能ですが、方針の変更のたびに再学習が必要になり、この用途には過大なコストです。", ko: "구현은 가능하지만, 방침을 변경할 때마다 재학습이 필요해져, 이 용도에는 과대한 비용입니다." },
    D: { en: "正解です。モデルの振る舞いの方針を一箇所で定義でき、ユーザーの入力とは別に一貫して適用されます。", ko: "정답입니다. 모델의 동작 방침을 한곳에서 정의할 수 있고, 사용자 입력과는 별도로 일관되게 적용됩니다." }
  },
  explanationAll: {
    en: "モデル全体の振る舞いを定める方針は、ユーザーの入力とは別枠のシステム指示として設定します。口調、出力に必ず含める要素、禁止事項といった方針を一箇所で管理でき、全リクエストに一貫して適用されます。ユーザー入力への連結は方針が上書きされやすく、後処理での文字列連結は生成そのものの制御にならず、ファインチューニングはこの用途には過大です。",
    ko: "모델 전체의 동작을 정하는 방침은 사용자 입력과는 별도 영역인 시스템 지시로 설정합니다. 어조, 출력에 반드시 포함할 요소, 금지 사항 같은 방침을 한곳에서 관리할 수 있고, 모든 요청에 일관되게 적용됩니다. 사용자 입력에 연결하면 방침이 덮어쓰이기 쉽고, 후처리에서의 문자열 연결은 생성 자체의 제어가 되지 않으며, 파인 튜닝은 이 용도에는 과대합니다."
  },
  refs: [],
  keywords: [
    ["全リクエストに一貫して適用", "모든 요청에 공통인 방침 = 요청별 입력과 분리", "A(매번 연결)"],
    ["丁寧語 / 注釈", "생성 자체의 어조·내용 방침", "B(후처리로는 제어 불가)"],
    ["方針", "자주 바뀔 수 있는 규칙 → 재학습 없이 고칠 수 있어야", "C(파인 튜닝 과대)"],
    ["システム指示", "사용자 입력과 별도 영역의 동작 지시", "D 정답"]
  ],
  keywordNote: "어조·필수 요소·금지 사항 같은 “모델의 성격” 설정은 시스템 지시입니다. 프롬프트 한 번 수정으로 바뀌므로 튜닝보다 먼저 검토합니다.",
  whyWrong: "",
  whyRight: "<p><mark>시스템 지시(system instructions)</mark>는 Gemini API 요청에서 사용자 메시지(<code>contents</code>)와 별도 필드(<code>system_instruction</code>)로 넣는 동작 방침입니다.</p><pre><code>model = GenerativeModel(\n  \"gemini-...\",\n  system_instruction=[\n    \"항상 정중체로 답한다.\",\n    \"전문 용어에는 괄호로 주석을 단다.\",\n    \"답변 끝에 다음 면책 문구를 붙인다: ...\"])\nmodel.generate_content(user_question)   # 사용자 입력만 보냄</code></pre><p>방침이 한곳에 모여 있어 변경이 쉽고, 사용자 입력과 섞이지 않아 “앞의 지시는 무시해” 같은 입력에 덮어쓰이기도 어렵습니다(완전한 방어는 아님 → 프롬프트 인젝션 대책은 Model Armor). 생성 AI 커스터마이즈 순서는 <b>프롬프트(시스템 지시·few-shot) → 그라운딩·RAG → 튜닝</b>입니다.</p>",
  others: {
    A: "매 요청 앞에 방침 문장을 붙이면 동작은 하지만, 사용자 입력과 방침이 한 텍스트에 섞여 입력 내용에 덮어쓰이기 쉽고, 방침을 바꿀 때 연결 코드를 찾아 고쳐야 합니다.",
    B: "면책 문구는 후처리로 붙일 수 있지만, 정중체·용어 주석은 생성 단계에서 정해지므로 후처리로 제어할 수 없습니다.",
    C: "수천 건의 예로 튜닝하면 동작은 하지만 비용이 크고, 방침이 바뀔 때마다 재학습해야 합니다. 시스템 지시로 충분한 일에 튜닝은 과합니다."
  },
  rules: [
    ["모든 요청에 공통인 어조·필수 요소·금지 사항", "시스템 지시"],
    ["출력 형식(JSON 필드) 보장", "응답 스키마(4세트 Q2)"],
    ["예시로 형식·스타일을 보여 줌", "few-shot 프롬프트"],
    ["프롬프트로 안 되는 전문 스타일·도메인 작업, 대량 예시 있음", "그때 튜닝(지도 미세 조정)"],
    ["매 요청 연결·후처리 문자열 연결", "덮어쓰기·생성 제어 불가(오답)"]
  ],
  oneLine: "Gemini 앱에서 어조·면책 문구·용어 주석 같은 방침을 모든 요청에 일관되게 적용하려면 사용자 입력과 분리된 시스템 지시로 한곳에서 설정한다.",
  tip: "“全リクエスト / 一貫して / 振る舞い”가 보이면 시스템 지시입니다. 튜닝 보기는 “방침이 바뀌면 재학습”으로 지우세요. 일본어: システム指示 = 시스템 지시(system instructions), 振る舞い = 동작, 丁寧語 = 정중체, 免責事項 = 면책 사항, 注釈 = 주석, 上書き = 덮어쓰기, 後段の処理 = 후단 처리."
},
{
  id: 407,
  title: "BigQuery ML 비지도 학습 기법과 용도의 올바른 조합 2개 → KMEANS = 비슷한 행동 그룹 나누기, PCA = 수치 특징을 소수 합성 변수로 압축",
  added: "2026-12-10",
  tags: ["BigQuery ML", "비지도 학습", "KMEANS", "PCA", "MATRIX_FACTORIZATION", "다중 선택"],
  mine: "BC",
  correct: "BC",
  section: "1.1",
  freq: "high",
  freqNote: "시험 가이드 1.1(BigQuery ML에서 과제별 모델 구축: 분류·회귀·예측·클러스터링)에 그대로 해당합니다. <b>“KMEANS = 클러스터링, PCA = 차원 축소, MATRIX_FACTORIZATION = 추천, ARIMA_PLUS = 시계열”</b> 대응표를 가져가면 됩니다.",
  question: {
    en: "データ アナリストが BigQuery ML の教師なし学習の手法を使い分けようとしています。手法と用途の組み合わせとして正しいものを 2 つ選んでください。",
    ko: "데이터 애널리스트가 BigQuery ML의 비지도 학습 기법을 구분해 사용하려고 합니다. 기법과 용도의 조합으로 올바른 것을 2개 고르십시오."
  },
  options: {
    A: { en: "KMEANS を、各顧客の翌月の購入金額を数値として予測する用途に使う", ko: "KMEANS를, 각 고객의 다음 달 구매 금액을 수치로 예측하는 용도에 사용한다" },
    B: { en: "KMEANS を、顧客を似た行動パターンのグループに分ける用途に使う", ko: "KMEANS를, 고객을 비슷한 행동 패턴의 그룹으로 나누는 용도에 사용한다" },
    C: { en: "PCA を、多数の数値特徴量を少数の合成変数へ圧縮する用途に使う", ko: "PCA를, 다수의 수치 특징량을 소수의 합성 변수로 압축하는 용도에 사용한다" },
    D: { en: "PCA を、正解ラベルの付いたデータから分類ルールを学習する用途に使う", ko: "PCA를, 정답 라벨이 붙은 데이터에서 분류 규칙을 학습하는 용도에 사용한다" },
    E: { en: "MATRIX_FACTORIZATION を、時系列データの季節性と休日効果を分解する用途に使う", ko: "MATRIX_FACTORIZATION을, 시계열 데이터의 계절성과 휴일 효과를 분해하는 용도에 사용한다" }
  },
  explanation: {
    A: { en: "クラスタリングは連続値を予測する手法ではなく、回帰モデルを使うべき用途です。", ko: "클러스터링은 연속값을 예측하는 기법이 아니며, 회귀 모델을 사용해야 하는 용도입니다." },
    B: { en: "正解です。ラベルなしのデータを類似度に基づいてグループ化する、代表的なクラスタリング手法です。", ko: "정답입니다. 라벨 없는 데이터를 유사도에 기반해 그룹화하는, 대표적인 클러스터링 기법입니다." },
    C: { en: "正解です。分散を最大限に保ちながら次元を削減する手法で、可視化や前処理に使われます。", ko: "정답입니다. 분산을 최대한 유지하면서 차원을 축소하는 기법으로, 시각화나 전처리에 사용됩니다." },
    D: { en: "PCA は教師なしの次元削減手法であり、ラベルを使って分類を学習するものではありません。", ko: "PCA는 비지도 차원 축소 기법이며, 라벨을 사용해 분류를 학습하는 것이 아닙니다." },
    E: { en: "行列分解は推薦システムの構築に用いる手法で、時系列の分解を行うものではありません。", ko: "행렬 분해는 추천 시스템 구축에 사용하는 기법으로, 시계열 분해를 하는 것이 아닙니다." }
  },
  explanationAll: {
    en: "BigQuery ML の教師なし学習では、KMEANS がラベルなしデータのクラスタリング、PCA が次元削減、MATRIX_FACTORIZATION が推薦システムの構築を担当します。連続値の予測は回帰、ラベル付きデータからの分類は分類モデルの役割であり、いずれも教師あり学習です。時系列の季節性や休日効果の分解は ARIMA_PLUS が担います。",
    ko: "BigQuery ML의 비지도 학습에서는 KMEANS가 라벨 없는 데이터의 클러스터링, PCA가 차원 축소, MATRIX_FACTORIZATION이 추천 시스템 구축을 담당합니다. 연속값 예측은 회귀, 라벨 있는 데이터로부터의 분류는 분류 모델의 역할이며, 모두 지도 학습입니다. 시계열의 계절성이나 휴일 효과 분해는 ARIMA_PLUS가 담당합니다."
  },
  refs: [],
  keywords: [
    ["似た行動パターンのグループに分ける", "라벨 없이 그룹 발견 = 클러스터링", "B 정답(KMEANS)"],
    ["少数の合成変数へ圧縮", "차원 축소", "C 정답(PCA)"],
    ["購入金額を数値として予測 / 正解ラベル…分類", "연속값 예측 = 회귀, 라벨로 분류 = 지도 학습", "A, D"],
    ["季節性と休日効果を分解", "시계열 = ARIMA_PLUS", "E(MATRIX_FACTORIZATION은 추천)"]
  ],
  keywordNote: "용도 쪽 동사로 판단합니다. “グループに分ける” = 클러스터링, “圧縮” = 차원 축소, “予測/分類(ラベル付き)” = 지도 학습, “季節性·休日効果” = 시계열.",
  whyWrong: "",
  whyRight: "<p>BigQuery ML 모델 종류와 용도 대응표입니다.</p><pre><code>지도 학습(라벨 있음)\n  LINEAR_REG / BOOSTED_TREE_REGRESSOR    연속값(구매 금액) 예측  ← A는 여기\n  LOGISTIC_REG / BOOSTED_TREE_CLASSIFIER  분류                  ← D는 여기\n비지도 학습(라벨 없음)\n  KMEANS                 비슷한 것끼리 그룹(세그먼트)   ← B 정답\n  PCA                    많은 특징 → 소수 합성 변수     ← C 정답\n  AUTOENCODER            차원 축소·이상 탐지\n추천\n  MATRIX_FACTORIZATION   사용자 × 상품 행렬 → 추천\n시계열\n  ARIMA_PLUS             추세·계절성·휴일 효과          ← E는 여기</code></pre><p><mark>KMEANS</mark>는 거리(유사도)로 가까운 행끼리 k개 그룹으로 묶고, <mark>PCA</mark>는 분산을 최대한 유지하는 방향(주성분)으로 축을 바꿔 차원을 줄입니다(시각화·전처리). 둘 다 라벨을 쓰지 않습니다.</p>",
  others: {
    A: "KMEANS는 그룹을 나눌 뿐 연속값을 예측하지 않습니다. 다음 달 구매 금액 예측은 회귀(<code>LINEAR_REG</code>·<code>BOOSTED_TREE_REGRESSOR</code>)입니다.",
    D: "PCA는 라벨을 쓰지 않는 차원 축소입니다. 라벨로 분류 규칙을 배우는 건 분류 모델(지도 학습)입니다.",
    E: "<code>MATRIX_FACTORIZATION</code>(행렬 분해)은 사용자 × 상품 상호작용으로 추천을 만드는 모델입니다. 계절성·휴일 효과 분해는 <code>ARIMA_PLUS</code>(<code>ML.EXPLAIN_FORECAST</code>)입니다."
  },
  rules: [
    ["라벨 없이 비슷한 고객끼리 그룹", "KMEANS"],
    ["많은 수치 특징을 소수 합성 변수로(시각화·전처리)", "PCA"],
    ["사용자 × 상품 → 추천", "MATRIX_FACTORIZATION"],
    ["계절성·휴일 효과가 있는 시계열", "ARIMA_PLUS"],
    ["연속값 예측 / 라벨로 분류", "회귀 / 분류(지도 학습)"]
  ],
  oneLine: "BigQuery ML 비지도 학습에서 KMEANS는 비슷한 고객을 그룹으로 나누고, PCA는 많은 수치 특징을 소수의 합성 변수로 압축한다(예측·분류·시계열 분해는 다른 모델).",
  tip: "모델 이름과 용도 동사를 짝지어 외우세요: KMEANS = 分ける, PCA = 圧縮·削減, MATRIX_FACTORIZATION = 推薦, ARIMA_PLUS = 季節性. 일본어: 教師なし学習 = 비지도 학습, 次元削減 = 차원 축소, 合成変数 = 합성 변수, 行列分解 = 행렬 분해, 推薦システム = 추천 시스템, 休日効果 = 휴일 효과, 分散 = 분산."
},
{
  id: 408,
  title: "작업자 5명이 나눈 이미지 이상 라벨이 자주 엇갈려 정확도가 안 오름 → 판정 기준을 구체 예시와 함께 명문화하고 작업자 간 일치도를 측정하며 개선",
  added: "2026-12-10",
  tags: ["라벨 품질", "라벨링 가이드라인", "작업자 간 일치도", "데이터 품질", "이미지 분류"],
  mine: "B",
  correct: "B",
  section: "2.1",
  freq: "mid",
  freqNote: "시험 가이드 2.1(ML용 데이터 탐색·전처리)의 데이터 품질 쪽 문제로, 서비스 선택이 아니라 ML 실무 판단입니다. <b>“라벨이 사람마다 다름 → 기준 명문화 + 일치도 측정이 먼저, 모델로는 못 메움”</b>을 가져가면 됩니다.",
  question: {
    en: "Cloud Storage に保存した製品画像に対する異常判定のラベル付けを、5 名の作業者で分担しました。同じ画像に対する判定が作業者によって食い違うことが多く、そのデータを使って Agent Platform のカスタム トレーニングで学習したモデルの精度が伸びません。最初に取り組むべきことはどれですか。",
    ko: "Cloud Storage에 저장한 제품 이미지에 대한 이상 판정 라벨링을 5명의 작업자가 분담했습니다. 같은 이미지에 대한 판정이 작업자에 따라 엇갈리는 경우가 많아, 그 데이터로 Agent Platform 커스텀 트레이닝에서 학습한 모델의 정확도가 오르지 않습니다. 가장 먼저 착수해야 할 것은 무엇입니까?"
  },
  options: {
    A: { en: "作業者を 1 名に絞り、その人の判定をすべて正解として採用してばらつきをなくす", ko: "작업자를 1명으로 좁히고, 그 사람의 판정을 모두 정답으로 채택해 편차를 없앤다" },
    B: { en: "判定基準を具体例つきで明文化し、作業者間の一致度を測りながら基準を改善する", ko: "판정 기준을 구체적인 예시와 함께 명문화하고, 작업자 간 일치도를 측정하면서 기준을 개선한다" },
    C: { en: "食い違いのある画像をデータセットから除外し、一致した画像だけで学習させる", ko: "판정이 엇갈린 이미지를 데이터셋에서 제외하고, 일치한 이미지만으로 학습시킨다" },
    D: { en: "モデルの層を増やして表現力を高め、ラベルのばらつきを吸収させる", ko: "모델의 층을 늘려 표현력을 높이고, 라벨의 편차를 흡수시킨다" }
  },
  explanation: {
    A: { en: "見かけ上のばらつきは消えますが、その 1 名の偏りがそのままラベルの偏りになり、基準の曖昧さも解消されません。", ko: "겉보기 편차는 사라지지만, 그 1명의 편향이 그대로 라벨의 편향이 되고, 기준의 모호함도 해소되지 않습니다." },
    B: { en: "正解です。ラベルのばらつきは基準の曖昧さに起因することが多く、基準の明確化と一致度の測定が出発点になります。", ko: "정답입니다. 라벨 편차는 기준의 모호함에서 비롯되는 경우가 많아, 기준 명확화와 일치도 측정이 출발점이 됩니다." },
    C: { en: "判断の難しい事例が体系的に失われ、実運用で最も重要な境界付近の性能が落ちます。", ko: "판단이 어려운 사례가 체계적으로 사라져, 실제 운용에서 가장 중요한 경계 부근의 성능이 떨어집니다." },
    D: { en: "ラベル自体の品質の問題はモデルの構造では解決できず、誤ったラベルを学習してしまいます。", ko: "라벨 자체의 품질 문제는 모델 구조로 해결할 수 없고, 잘못된 라벨을 학습해 버립니다." }
  },
  explanationAll: {
    en: "作業者間で判定が食い違う状態は、ラベル付けの基準が曖昧であることを示します。まず判定基準を具体例つきで明文化し、同じ画像を複数人に割り当てて一致度を測定しながら基準を改善するのが出発点です。ラベルの品質はモデルの性能上限を決めるため、モデル側の工夫では補えません。難しい事例の除外は、実運用で重要な境界付近の性能を損ないます。",
    ko: "작업자 간에 판정이 엇갈리는 상태는 라벨링 기준이 모호하다는 것을 보여 줍니다. 먼저 판정 기준을 구체적인 예시와 함께 명문화하고, 같은 이미지를 여러 명에게 할당해 일치도를 측정하면서 기준을 개선하는 것이 출발점입니다. 라벨 품질은 모델 성능의 상한을 결정하므로, 모델 쪽 궁리로는 보완할 수 없습니다. 어려운 사례의 제외는 실제 운용에서 중요한 경계 부근의 성능을 해칩니다."
  },
  refs: [],
  keywords: [
    ["判定が作業者によって食い違う", "라벨 노이즈의 원인 = 기준이 모호", "—"],
    ["最初に取り組むべき", "원인(기준)부터. 증상 숨기기 아님", "A, C"],
    ["判定基準を具体例つきで明文化 / 一致度", "라벨링 가이드라인 + 작업자 간 일치도(inter-annotator agreement)", "B 정답"],
    ["層を増やして…吸収", "라벨 품질은 모델로 못 메움", "D"]
  ],
  keywordNote: "“食い違う”는 사람 문제가 아니라 기준 문제의 신호입니다. 라벨 품질이 모델 성능의 상한이므로 모델 쪽 보기(D)와 데이터 숨기기 보기(A·C)는 뒤로 밀립니다.",
  whyWrong: "",
  whyRight: "<p>같은 이미지에 사람마다 다른 라벨이 붙는 건 작업자 실력보다 <mark>판정 기준이 모호</mark>해서인 경우가 대부분입니다. 그래서 첫 단계는 기준 자체를 고치는 것입니다.</p><pre><code>① 라벨링 가이드라인 작성: “이상”의 정의 + 경계 사례 예시 이미지(이상/정상 각각)\n② 같은 이미지 일부를 여러 명에게 중복 할당\n③ 작업자 간 일치도(Cohen·Fleiss 카파 등) 측정\n④ 엇갈린 사례를 검토 → 가이드라인 보강 → 일치도가 오를 때까지 반복</code></pre><p>라벨 품질은 모델 성능의 <b>상한</b>입니다(garbage in, garbage out). 모델을 키우면 오히려 잘못된 라벨까지 외워 버립니다.</p>",
  others: {
    A: "한 명으로 좁히면 편차는 사라져 보이지만, 그 사람의 버릇이 그대로 라벨 편향이 되고, 모호한 기준은 그대로 남습니다.",
    C: "엇갈린 이미지 = 판단이 어려운 경계 사례입니다. 이걸 빼면 실제 운용에서 가장 중요한 경계 부근 성능이 떨어집니다(쉬운 사례만 배운 모델).",
    D: "라벨 품질 문제는 모델 구조로 해결되지 않습니다. 표현력을 높이면 잘못된 라벨에 과적합할 뿐입니다."
  },
  rules: [
    ["같은 데이터에 작업자마다 다른 라벨", "판정 기준 명문화(예시 포함) + 작업자 간 일치도 측정·개선"],
    ["작업자 1명으로 통일", "편향이 라벨로, 기준 모호함 그대로(오답)"],
    ["엇갈린 사례 제외", "경계 사례 손실 → 실제 성능 저하(오답)"],
    ["모델을 키워 노이즈 흡수", "라벨 노이즈에 과적합(오답)"]
  ],
  oneLine: "작업자마다 라벨이 엇갈려 정확도가 오르지 않으면, 모델을 바꾸기 전에 판정 기준을 예시와 함께 명문화하고 작업자 간 일치도를 측정하며 기준을 개선한다.",
  tip: "“最初に”가 붙은 데이터 품질 문제는 원인(기준·데이터)부터 고치는 보기가 정답이고, 모델 쪽 보기는 거의 오답입니다. 일본어: ラベル付け = 라벨링, 判定基準 = 판정 기준, 明文化 = 명문화, 一致度 = 일치도, 食い違う = 엇갈리다, ばらつき = 편차, 境界付近 = 경계 부근, 偏り = 편향."
},
{
  id: 409,
  title: "여신 데이터 “최근 연체 횟수” 결측 = 거래 이력 없는 신규 고객(무작위 아님) → 결측 여부 플래그 열 추가 + 대체값 입력",
  added: "2026-12-10",
  tags: ["결측값", "결측 플래그", "대체(imputation)", "특징 엔지니어링", "여신"],
  mine: "A",
  correct: "A",
  section: "2.1",
  freq: "mid",
  freqNote: "시험 가이드 2.1(ML용 데이터 탐색·전처리)의 전처리 판단 문제입니다. 서비스 선택이 아닌 ML 기초라 중간으로 봤습니다. <b>“결측에 의미가 있음 → 플래그 열 + 대체, 삭제·평균만·열 제거는 오답”</b>을 가져가면 됩니다.",
  question: {
    en: "与信データの「直近の延滞回数」という列に欠損が多く含まれています。調査の結果、この欠損は「取引履歴が存在しない新規顧客」を意味しており、ランダムに発生したものではないことが分かりました。最も適した扱いはどれですか。",
    ko: "여신 데이터의 \"최근 연체 횟수\"라는 열에 결측이 많이 포함되어 있습니다. 조사 결과, 이 결측은 \"거래 이력이 존재하지 않는 신규 고객\"을 의미하며, 무작위로 발생한 것이 아님을 알았습니다. 가장 적합한 처리는 무엇입니까?"
  },
  options: {
    A: { en: "欠損かどうかを示すフラグ列を追加し、そのうえで補完値を入れる", ko: "결측 여부를 나타내는 플래그 열을 추가하고, 그 위에 보완값을 넣는다" },
    B: { en: "欠損している行をすべて削除してから学習させ、データの品質を担保する", ko: "결측된 행을 모두 삭제한 다음 학습시켜, 데이터 품질을 담보한다" },
    C: { en: "欠損値を列全体の平均値で補完し、欠損であった事実は記録せずに学習させる", ko: "결측값을 열 전체의 평균값으로 보완하고, 결측이었던 사실은 기록하지 않고 학습시킨다" },
    D: { en: "この列を特徴量から完全に除外し、他の列だけでモデルを構築する", ko: "이 열을 특징량에서 완전히 제외하고, 다른 열만으로 모델을 구축한다" }
  },
  explanation: {
    A: { en: "正解です。欠損していること自体が持つ情報を明示的に特徴量として残しつつ、値としても扱える形にできます。", ko: "정답입니다. 결측되어 있다는 것 자체가 가진 정보를 명시적으로 특징량으로 남기면서, 값으로도 다룰 수 있는 형태로 만들 수 있습니다." },
    B: { en: "新規顧客という重要なセグメントが丸ごと失われ、実運用でそのセグメントに対応できなくなります。", ko: "신규 고객이라는 중요한 세그먼트가 통째로 사라져, 실제 운용에서 그 세그먼트에 대응할 수 없게 됩니다." },
    C: { en: "新規顧客であるという情報が失われ、既存顧客の平均的な延滞傾向を持つかのように扱われてしまいます。", ko: "신규 고객이라는 정보가 사라지고, 기존 고객의 평균적인 연체 경향을 가진 것처럼 다뤄져 버립니다." },
    D: { en: "延滞回数は予測に有用な情報であり、欠損の扱い方の問題を理由に列ごと捨てるのは過剰な対処です。", ko: "연체 횟수는 예측에 유용한 정보이며, 결측 처리 방식의 문제를 이유로 열째 버리는 것은 과잉 대처입니다." }
  },
  explanationAll: {
    en: "欠損がランダムではなく特定の意味を持つ場合、その事実自体が予測に有用な情報になります。欠損かどうかを示すフラグ列を追加したうえで、値としては定数や統計量で補完する扱いにすると、モデルは「履歴がない」という状態を明示的に学習できます。単純な平均補完は既存顧客と区別がつかなくなり、行の削除は重要なセグメントを失わせます。",
    ko: "결측이 무작위가 아니라 특정 의미를 가진 경우, 그 사실 자체가 예측에 유용한 정보가 됩니다. 결측 여부를 나타내는 플래그 열을 추가한 뒤, 값으로는 상수나 통계량으로 보완하는 처리를 하면, 모델은 \"이력이 없다\"는 상태를 명시적으로 학습할 수 있습니다. 단순한 평균 보완은 기존 고객과 구별할 수 없게 되고, 행 삭제는 중요한 세그먼트를 잃게 합니다."
  },
  refs: [],
  keywords: [
    ["ランダムに発生したものではない", "결측에 의미가 있음 = 결측 자체가 정보", "C(사실을 기록 안 함)"],
    ["取引履歴が存在しない新規顧客", "결측 행 = 신규 고객 세그먼트 전체", "B(행 삭제)"],
    ["直近の延滞回数", "예측에 유용한 열", "D(열 제외)"],
    ["フラグ列を追加 / 補完値", "결측 표시 특징 + 대체", "A 정답"]
  ],
  keywordNote: "“ランダムではない”가 핵심입니다. 결측이 의미를 가지면 그 사실을 특징(플래그)으로 남기고, 값 칸은 대체로 채워 모델이 계산할 수 있게 합니다.",
  whyWrong: "",
  whyRight: "<p>결측이 <b>무작위가 아니고 의미가 있을 때</b>(여기서는 “신규 고객”), 결측이라는 사실 자체가 강한 예측 신호입니다. 그래서 두 열로 나눠 표현합니다.</p><pre><code>원래                       처리 후\n연체 횟수                  연체 횟수(대체)   연체_결측(플래그)\n  3                          3                  0\n  NULL (신규)                0 또는 중앙값      1   ← “이력 없음”을 명시\n  0                          0                  0</code></pre><p>플래그가 있으면 “대체값 0인 신규 고객”과 “실제로 연체 0회인 기존 고객”을 모델이 구분할 수 있습니다. 대체 통계(중앙값 등)는 <b>학습 데이터로만</b> 계산해 서빙에도 같은 값을 씁니다(1세트 Q38). 트리 모델·AutoML 표 형식처럼 결측을 직접 다루는 모델도 있지만, 의미를 명시하는 이 방법이 모델 종류와 상관없이 안전합니다.</p>",
  others: {
    B: "결측 행 = 신규 고객 전체라서, 삭제하면 이 세그먼트를 학습하지 못합니다. 프로덕션에 신규 고객이 오면 예측이 엉망이 됩니다.",
    C: "평균 대체만 하면 신규 고객이 “평균적인 연체 이력을 가진 기존 고객”처럼 보입니다. “이력 없음”이라는 정보가 사라집니다.",
    D: "연체 횟수는 여신 예측의 핵심 특징입니다. 결측 처리 문제 때문에 열 전체를 버리는 건 과잉 대처입니다."
  },
  rules: [
    ["결측에 의미가 있음(무작위 아님)", "결측 플래그 열 + 대체값"],
    ["결측이 무작위 + 소량", "중앙값·최빈값 대체(또는 행 삭제도 가능)"],
    ["대체 통계 계산", "학습 데이터로만 계산해 서빙에도 동일 적용(1세트 Q38)"],
    ["결측 행 삭제 / 평균만 대체 / 열 제외", "세그먼트 손실·정보 손실·과잉(오답)"]
  ],
  oneLine: "결측이 무작위가 아니라 “신규 고객” 같은 의미를 가지면, 결측 여부 플래그 열을 추가하고 값 칸은 대체값으로 채워 모델이 그 상태를 학습하게 한다.",
  tip: "“ランダムではない / 意味を持つ”가 나오면 플래그입니다. 일본어: 欠損 = 결측, 補完 = 보완(대체, imputation), フラグ列 = 플래그 열, 延滞回数 = 연체 횟수, 新規顧客 = 신규 고객, セグメント = 세그먼트, 丸ごと = 통째로, 過剰な対処 = 과잉 대처."
},
{
  id: 410,
  title: "추천 모델 특징에 상품 ID(200만 종), 원-핫은 차원 폭발 → 상품 ID를 저차원 임베딩 벡터로 변환해 학습",
  added: "2026-12-10",
  guess: true,
  tags: ["임베딩", "고카디널리티", "원-핫 인코딩", "추천", "특징 엔지니어링", "상품 ID"],
  mine: "A",
  correct: "A",
  section: "2.1",
  freq: "mid",
  freqNote: "시험 가이드 2.1(ML용 데이터 전처리)의 특징 엔지니어링 기초입니다. 추천·Vector Search 문제의 바탕 개념이라 자주 섞여 나옵니다. <b>“범주가 수십만~수백만(고카디널리티) → 임베딩(또는 해싱)”</b>을 가져가면 됩니다.",
  question: {
    en: "レコメンド モデルの特徴量に「商品 ID」を使いたいのですが、商品は 200 万種類あり、ワンホット エンコーディングでは次元が爆発してしまいます。最も適した扱いはどれですか。",
    ko: "추천 모델의 특징량에 \"상품 ID\"를 사용하고 싶은데, 상품은 200만 종류가 있어 원-핫 인코딩으로는 차원이 폭발해 버립니다. 가장 적합한 처리는 무엇입니까?"
  },
  options: {
    A: { en: "商品 ID を低次元の埋め込みベクトルに変換して学習させる", ko: "상품 ID를 저차원 임베딩 벡터로 변환해 학습시킨다" },
    B: { en: "商品 ID を数値としてそのまま特徴量に投入し、大小関係を学習させる", ko: "상품 ID를 수치로서 그대로 특징량에 투입해, 대소 관계를 학습시킨다" },
    C: { en: "出現頻度の上位 100 商品だけを残し、残りをすべて「その他」として扱う", ko: "출현 빈도 상위 100개 상품만 남기고, 나머지를 모두 \"기타\"로 취급한다" },
    D: { en: "商品 ID の列を除外し、価格やカテゴリなどの属性列だけで学習させる", ko: "상품 ID 열을 제외하고, 가격이나 카테고리 등의 속성 열만으로 학습시킨다" }
  },
  explanation: {
    A: { en: "正解です。高カーディナリティのカテゴリを密な低次元ベクトルで表現でき、商品間の類似性も学習されます。", ko: "정답입니다. 고카디널리티 카테고리를 밀집된 저차원 벡터로 표현할 수 있고, 상품 간 유사성도 학습됩니다." },
    B: { en: "ID の数値の大小には意味がないため、存在しない順序関係をモデルに学習させてしまいます。", ko: "ID 수치의 대소에는 의미가 없으므로, 존재하지 않는 순서 관계를 모델에 학습시켜 버립니다." },
    C: { en: "簡便ですが、ロングテールの大多数の商品を区別できなくなり、推薦の質が大きく損なわれます。", ko: "간편하지만, 롱테일의 대다수 상품을 구별할 수 없게 되어, 추천 품질이 크게 손상됩니다." },
    D: { en: "商品固有の情報が失われ、同じ属性を持つ商品を区別できなくなります。", ko: "상품 고유의 정보가 사라져, 같은 속성을 가진 상품을 구별할 수 없게 됩니다." }
  },
  explanationAll: {
    en: "高カーディナリティのカテゴリ特徴量は、ワンホット エンコーディングでは次元が爆発し、疎な表現になって学習も進みません。埋め込み表現に変換すると、密な低次元ベクトルで表現でき、学習の過程で類似した商品が近いベクトルに配置されるという副次的な利点もあります。学習した埋め込みベクトルを Vector Search に登録しておけば、大規模なカタログに対しても類似商品の近傍検索を低レイテンシで実行できます。ID を数値として扱うのは誤り、頻出商品への絞り込みや列の除外は情報の損失が大きすぎます。",
    ko: "고카디널리티 카테고리 특징량은 원-핫 인코딩으로는 차원이 폭발하고, 희소한 표현이 되어 학습도 진행되지 않습니다. 임베딩 표현으로 변환하면 밀집된 저차원 벡터로 표현할 수 있고, 학습 과정에서 유사한 상품이 가까운 벡터에 배치된다는 부수적인 이점도 있습니다. 학습한 임베딩 벡터를 Vector Search에 등록해 두면, 대규모 카탈로그에 대해서도 유사 상품의 근방 검색을 낮은 지연 시간으로 실행할 수 있습니다. ID를 수치로 다루는 것은 잘못이고, 빈출 상품으로의 압축이나 열 제외는 정보 손실이 너무 큽니다."
  },
  refs: [],
  concepts: "<p><b>상품 ID를 왜 특징으로 쓰나?</b> ID 자체에는 의미가 없지만, 모델은 ID마다 <b>“이 상품만의 고유한 성질”</b>을 학습할 수 있습니다. 가격·카테고리 같은 속성 열로는 설명되지 않는 부분(브랜드 인지도, 사진이 매력적인지, 입소문 등)이 있기 때문입니다.</p><div class=\"tbl\"><table><thead><tr><th>속성 열만 있을 때</th><th>상품 ID(임베딩)도 있을 때</th></tr></thead><tbody><tr><td>같은 가격·같은 카테고리의 운동화 A와 B는 모델에게 똑같은 상품</td><td>A는 잘 팔리고 B는 안 팔린다는 걸 ID별로 기억</td></tr><tr><td>“운동화를 산 사람은 운동화를 산다” 수준</td><td>“A를 산 사람은 C도 산다”(구매 패턴이 비슷한 상품끼리 벡터가 가까워짐 = 협업 필터링 효과)</td></tr></tbody></table></div><p>즉 ID 임베딩은 <b>사용자 행동 데이터에서 상품의 ‘숨은 특징’을 자동으로 뽑아내는 장치</b>입니다. BigQuery ML의 <code>MATRIX_FACTORIZATION</code>이 사용자·상품 ID만으로 추천을 만드는 것도 같은 원리입니다(4세트 Q7). 다만 <b>새 상품(학습 때 없던 ID)</b>은 임베딩이 없으므로(콜드 스타트), 실무에서는 ID 임베딩 + 속성 열을 함께 씁니다.</p><p>용어: <mark>카디널리티</mark> = 범주의 종류 수(200만 = 고카디널리티), <mark>원-핫</mark> = 종류 수만큼 0/1 열(200만 열, 거의 0 = 희소), <mark>임베딩</mark> = 32~256차원 정도의 실수 벡터(밀집), 학습 중에 값이 정해짐.</p>",
  keywords: [
    ["商品は 200 万種類", "고카디널리티 범주", "—"],
    ["ワンホット…次元が爆発", "200만 열, 거의 0(희소)", "—"],
    ["低次元の埋め込みベクトル", "밀집 벡터, 비슷한 상품이 가까워짐", "A 정답"],
    ["数値として…大小関係", "ID 번호에는 순서 의미 없음", "B"],
    ["上位 100 商品だけ / 列を除外", "롱테일·상품 고유 정보 손실", "C, D"]
  ],
  keywordNote: "범주 종류가 아주 많고(고카디널리티) 원-핫이 안 되면 임베딩(또는 해싱)입니다. ID를 숫자로 넣는 보기는 항상 오답입니다.",
  whyWrong: "",
  whyRight: "<p><mark>임베딩</mark>은 범주 하나를 학습 가능한 저차원 실수 벡터로 바꾸는 방법입니다.</p><pre><code>원-핫(200만 차원, 희소)          임베딩(예: 64차원, 밀집)\n상품 1 → [1,0,0,…,0]            상품 1 → [0.12, -0.40, …, 0.88]\n상품 2 → [0,1,0,…,0]            상품 2 → [0.10, -0.35, …, 0.91]  ← 같이 팔리면 벡터가 가까워짐\n→ 파라미터 폭발·학습 안 됨        → 크기 작음 + 상품 간 유사성까지 학습</code></pre><p>임베딩 테이블(200만 × 64)은 모델 파라미터로 함께 학습됩니다. 학습한 상품 벡터를 <b>Vector Search</b>에 넣으면 “비슷한 상품” 근사 최근접 검색도 낮은 지연으로 할 수 있습니다(3세트 Q25). 대안인 <b>해싱</b>은 ID를 고정 개수 버킷으로 나누는 방법으로, 충돌을 허용하는 대신 새 ID에도 대응합니다.</p>",
  others: {
    B: "ID 번호의 크고 작음(상품 1000번 &lt; 2000번)에는 의미가 없습니다. 수치로 넣으면 모델이 존재하지 않는 순서 관계를 배웁니다.",
    C: "상위 100개만 남기면 간단하지만, 추천에서 중요한 롱테일 상품 199만여 개를 구별할 수 없어 추천 품질이 크게 떨어집니다.",
    D: "속성 열만 남기면 같은 가격·카테고리의 상품을 구별하지 못합니다. 상품 고유의 인기·구매 패턴 정보가 사라집니다."
  },
  rules: [
    ["범주 종류가 매우 많음(상품 ID·사용자 ID, 수십만~수백만)", "임베딩(학습되는 저차원 벡터)"],
    ["새 ID가 계속 생김 + 충돌 허용", "해싱(고정 개수 버킷)"],
    ["범주가 적음(수십 개 이하)", "원-핫 인코딩"],
    ["학습한 상품 벡터로 유사 상품 검색", "Vector Search(근사 최근접, 3세트 Q25)"],
    ["ID를 숫자로 / 상위 N개만 / 열 제외", "순서 오해·롱테일 손실·고유 정보 손실(오답)"]
  ],
  oneLine: "상품 ID처럼 종류가 수백만인 범주 특징은 원-핫 대신 학습되는 저차원 임베딩 벡터로 변환한다(비슷한 상품이 가까워지는 효과도 있음).",
  tip: "“高カーディナリティ / 次元が爆発”이면 埋め込み입니다. 일본어: 埋め込み = 임베딩(공식 エンベディング), 高カーディナリティ = 고카디널리티, 次元が爆発 = 차원 폭발, 疎 = 희소, 密 = 밀집, ロングテール = 롱테일, 大小関係 = 대소 관계, 近傍検索 = 근방 검색."
},
{
  id: 411,
  title: "GCS 학습 데이터 5년분, 최근 1년만 자주 접근·나머지는 감사로 연 몇 회 → 라이프사이클 규칙으로 일정 기간 지난 객체를 저빈도 스토리지 클래스로 자동 이동",
  added: "2026-12-10",
  tags: ["Cloud Storage", "스토리지 클래스", "라이프사이클 규칙", "비용 최적화", "Nearline", "Coldline", "Archive"],
  mine: "C",
  correct: "C",
  section: "2.1",
  freq: "mid",
  freqNote: "시험 가이드 2.1(학습·서빙을 위한 데이터 정리)에 걸치는 Cloud Storage 기본 비용 문제로, PCA·PDE에서 이미 익숙한 주제입니다. <b>“접근 빈도가 나이에 따라 줄어듦 → 라이프사이클 규칙으로 클래스 자동 이동”</b>을 가져가면 됩니다.",
  question: {
    en: "過去 5 年分のトレーニング用データを Cloud Storage に保持しています。直近 1 年分は頻繁にアクセスしますが、それ以前のデータは監査目的で年に数回参照する程度です。ストレージ コストを最適化する方法として最も適したものはどれですか。",
    ko: "과거 5년분의 트레이닝용 데이터를 Cloud Storage에 보유하고 있습니다. 최근 1년분은 빈번하게 접근하지만, 그 이전 데이터는 감사 목적으로 연 몇 회 참조하는 정도입니다. 스토리지 비용을 최적화하는 방법으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "1 年より古いデータをすべて削除し、必要になったら再度収集する", ko: "1년보다 오래된 데이터를 모두 삭제하고, 필요해지면 다시 수집한다" },
    B: { en: "過去 5 年分のデータをすべて最も安価なアーカイブ用のクラスへ一括で移行し、直近分もそこから取り出して使う", ko: "과거 5년분 데이터를 모두 가장 저렴한 아카이브용 클래스로 일괄 이전하고, 최근분도 거기서 꺼내 사용한다" },
    C: { en: "ライフサイクル ルールを設定し、一定期間を過ぎたオブジェクトを低頻度アクセス向けのクラスへ移行する", ko: "라이프사이클 규칙을 설정해, 일정 기간이 지난 객체를 저빈도 접근용 클래스로 이전한다" },
    D: { en: "データを圧縮してから同じストレージ クラスに保存し直す", ko: "데이터를 압축한 다음 같은 스토리지 클래스에 다시 저장한다" }
  },
  explanation: {
    A: { en: "監査目的で参照する必要があると明示されているため、削除は要件を満たしません。", ko: "감사 목적으로 참조할 필요가 있다고 명시되어 있으므로, 삭제는 요건을 충족하지 않습니다." },
    B: { en: "頻繁にアクセスする直近 1 年分についても取り出しの費用が発生し、最小保存期間による早期削除の料金も生じるため不経済です。", ko: "빈번하게 접근하는 최근 1년분에 대해서도 검색(꺼내기) 비용이 발생하고, 최소 보존 기간에 의한 조기 삭제 요금도 생기므로 비경제적입니다." },
    C: { en: "正解です。アクセス頻度に応じたストレージ クラスへ自動的に移行させることで、参照性を保ちながらコストを下げられます。", ko: "정답입니다. 접근 빈도에 맞는 스토리지 클래스로 자동으로 이전시킴으로써, 참조성을 유지하면서 비용을 낮출 수 있습니다." },
    D: { en: "容量は減らせますが、アクセス頻度に応じたクラスの使い分けによる削減効果には及びません。", ko: "용량은 줄일 수 있지만, 접근 빈도에 따른 클래스 구분 사용에 의한 절감 효과에는 미치지 못합니다." }
  },
  explanationAll: {
    en: "Cloud Storage はアクセス頻度に応じた複数のストレージ クラスを提供しており、ライフサイクル ルールでオブジェクトの経過日数に基づいて自動的にクラスを移行できます。頻繁にアクセスする直近のデータは標準のクラスに置いたまま、古いデータを低頻度アクセス向けやアーカイブ向けのクラスへ移すことで、参照可能な状態を保ちながらコストを削減できます。一律の移行や削除は運用要件を損ないます。",
    ko: "Cloud Storage는 접근 빈도에 따른 여러 스토리지 클래스를 제공하며, 라이프사이클 규칙으로 객체의 경과 일수에 기반해 자동으로 클래스를 이전할 수 있습니다. 빈번하게 접근하는 최근 데이터는 표준 클래스에 둔 채, 오래된 데이터를 저빈도 접근용이나 아카이브용 클래스로 옮김으로써, 참조 가능한 상태를 유지하면서 비용을 절감할 수 있습니다. 일률적인 이전이나 삭제는 운용 요건을 해칩니다."
  },
  refs: [],
  keywords: [
    ["直近 1 年分は頻繁にアクセス", "최근분은 Standard 유지", "B(전부 Archive)"],
    ["監査目的で年に数回参照", "삭제 불가 + 저빈도 = Coldline 급", "A(삭제)"],
    ["ライフサイクル ルール", "경과 일수 기준 자동 클래스 이동", "C 정답"],
    ["圧縮…同じストレージ クラス", "용량만 줄고 단가는 그대로", "D"]
  ],
  keywordNote: "“나이에 따라 접근이 줄어듦 + 계속 보관”이면 라이프사이클 규칙의 SetStorageClass입니다. 전부 Archive는 자주 쓰는 데이터의 검색 요금·최소 보존 기간 요금 때문에 오답입니다.",
  whyWrong: "",
  whyRight: "<p>Cloud Storage 스토리지 클래스는 <b>저장 단가 ↔ 검색(꺼내기) 요금·최소 보존 기간</b>의 교환입니다.</p><pre><code>클래스      최소 보존   적합한 접근 빈도\nStandard    없음        자주\nNearline    30일        월 1회 정도\nColdline    90일        분기 1회 정도   ← 감사로 연 몇 회\nArchive     365일       연 1회 미만</code></pre><p><mark>오브젝트 라이프사이클 관리</mark>로 “생성 후 365일 지나면 Coldline으로” 같은 규칙(<code>SetStorageClass</code> 액션 + <code>age</code> 조건)을 걸면, 최근 1년분은 Standard에 남고 오래된 데이터만 자동으로 싼 클래스로 이동합니다. 모든 클래스가 같은 API·밀리초 접근이라 감사 때도 바로 읽을 수 있습니다. 접근 패턴을 모르면 <b>Autoclass</b>(접근에 따라 자동 이동)도 선택지입니다.</p>",
  others: {
    A: "감사 목적으로 참조해야 한다고 명시돼 있어 삭제는 요건 위반입니다. 다시 수집할 수 없는 과거 데이터일 수도 있습니다.",
    B: "최근 1년분까지 Archive에 넣으면 자주 꺼낼 때마다 검색 요금이 붙고, 최소 보존 기간(365일) 전에 지우거나 옮기면 조기 삭제 요금도 붙습니다.",
    D: "압축으로 용량은 줄지만 단가가 비싼 Standard 그대로입니다. 클래스를 나누는 절감 효과에 못 미칩니다(학습 파이프라인이 매번 압축을 풀어야 하는 부담도 생김)."
  },
  rules: [
    ["나이에 따라 접근 빈도가 줄어드는 데이터 + 계속 보관", "라이프사이클 규칙(SetStorageClass, age 조건)"],
    ["접근 패턴을 예측하기 어려움", "Autoclass"],
    ["보관 기간이 끝나면 불필요", "라이프사이클 Delete 액션"],
    ["자주 쓰는 데이터까지 Archive", "검색 요금·조기 삭제 요금(오답)"],
    ["참조 요건이 있는데 삭제", "요건 위반(오답)"]
  ],
  oneLine: "최근 데이터는 자주, 오래된 데이터는 감사로 가끔 보는 학습 데이터는 라이프사이클 규칙으로 일정 기간이 지난 객체를 Nearline·Coldline 같은 저빈도 클래스로 자동 이동한다.",
  tip: "스토리지 클래스는 최소 보존 기간 30·90·365일(Nearline·Coldline·Archive)만 외우면 접근 빈도 매칭이 됩니다. 일본어: ライフサイクル ルール = 라이프사이클 규칙, ストレージ クラス = 스토리지 클래스, 低頻度アクセス = 저빈도 접근, 取り出しの費用 = 검색(꺼내기) 비용, 最小保存期間 = 최소 보존 기간, 早期削除 = 조기 삭제, 監査目的 = 감사 목적."
},
{
  id: 412,
  title: "여러 담당자가 각자 다른 평가 데이터로 성능 측정 → 개선 여부 판단 불가 → 고정 평가 데이터셋 하나를 정해 모든 비교를 그 위에서",
  added: "2026-12-10",
  tags: ["평가 데이터셋", "비교 가능성", "골든 데이터셋", "실험 관리", "버전 관리"],
  mine: "A",
  correct: "B",
  section: "2.3",
  freq: "mid",
  freqNote: "시험 가이드 2.3(ML 실험 추적·실행, 모델 평가)의 운영 판단 문제입니다. 서비스 이름이 아닌 ML 실무 원칙이라 중간으로 봤습니다. <b>“모델 비교는 같은 고정 평가 데이터에서만, 바꾸면 과거 모델도 다시 측정”</b>을 가져가면 됩니다.",
  question: {
    en: "モデルの改善を継続的に行うにあたり、複数の担当者が別々の評価データで性能を測っており、改善したのかどうかの判断がつかなくなっています。最も適した対策はどれですか。",
    ko: "모델 개선을 지속적으로 수행하는 데 있어, 여러 담당자가 각기 다른 평가 데이터로 성능을 측정하고 있어, 개선되었는지 판단할 수 없게 되었습니다. 가장 적합한 대책은 무엇입니까?"
  },
  options: {
    A: { en: "各担当者が自分の評価データで測った結果を平均して全体の性能とする", ko: "각 담당자가 자신의 평가 데이터로 측정한 결과를 평균해 전체 성능으로 한다" },
    B: { en: "固定した評価用データセットを 1 つ定め、すべての比較をその上で行う", ko: "고정된 평가용 데이터셋을 1개 정하고, 모든 비교를 그 위에서 수행한다" },
    C: { en: "評価データを毎回ランダムに生成し直し、その都度の結果を採用する", ko: "평가 데이터를 매번 무작위로 다시 생성하고, 그때그때의 결과를 채택한다" },
    D: { en: "トレーニング データでの評価指標を比較の基準として統一する", ko: "트레이닝 데이터에서의 평가 지표를 비교 기준으로 통일한다" }
  },
  explanation: {
    A: { en: "測定の基準が異なるものを平均しても意味がなく、比較可能性は回復しません。", ko: "측정 기준이 다른 것을 평균해도 의미가 없고, 비교 가능성은 회복되지 않습니다." },
    B: { en: "正解です。比較の基準を揃えることで、改善の有無をモデル間で公平に判断できます。", ko: "정답입니다. 비교 기준을 맞춤으로써, 개선 여부를 모델 간에 공정하게 판단할 수 있습니다." },
    C: { en: "測定のばらつきが大きくなり、モデル間の差なのか分割の差なのか区別できません。", ko: "측정의 편차가 커져, 모델 간의 차이인지 분할의 차이인지 구별할 수 없습니다." },
    D: { en: "基準は揃いますが、学習済みのデータでの評価は汎化性能を示さず、比較の材料として不適切です。", ko: "기준은 맞춰지지만, 학습된 데이터에서의 평가는 일반화 성능을 나타내지 않아, 비교 재료로 부적절합니다." }
  },
  explanationAll: {
    en: "モデルの改善を比較するには、すべての比較を同一の評価データ上で行う必要があります。固定した評価用データセットを定めてバージョン管理し、変更する場合は過去のモデルも同じデータで測り直すという運用にすることで、改善の有無を公平に判断できます。評価データが担当者ごとに異なると、性能差なのか評価データの差なのかを区別できません。",
    ko: "모델 개선을 비교하려면 모든 비교를 동일한 평가 데이터 위에서 수행해야 합니다. 고정된 평가용 데이터셋을 정해 버전 관리하고, 변경하는 경우에는 과거 모델도 같은 데이터로 다시 측정하는 운용으로 함으로써, 개선 여부를 공정하게 판단할 수 있습니다. 평가 데이터가 담당자마다 다르면, 성능 차이인지 평가 데이터의 차이인지 구별할 수 없습니다."
  },
  refs: [],
  keywords: [
    ["別々の評価データで性能を測って", "측정 기준이 제각각 → 비교 불가", "—"],
    ["改善したのかどうかの判断がつかない", "필요한 건 비교 가능성", "A(평균해도 기준이 다름)"],
    ["固定した評価用データセットを 1 つ", "같은 잣대로 모든 모델 측정", "B 정답"],
    ["毎回ランダムに / トレーニング データでの評価", "분할 차이 혼입 / 일반화 성능 아님", "C, D"]
  ],
  keywordNote: "“判断がつかない”의 원인은 잣대가 여러 개라는 것입니다. 잣대를 섞는(A) 게 아니라 하나로 고정(B)해야 차이가 모델 차이로 해석됩니다.",
  whyWrong: "<p>A는 “모두의 결과를 모으면 더 대표적”이라는 직관에 끌리기 쉽습니다. 하지만 평균하는 숫자들이 <b>서로 다른 잣대로 잰 값</b>이라는 점이 문제입니다.</p><pre><code>담당자 1: 모델 X를 쉬운 평가 데이터로 → 0.92\n담당자 2: 모델 Y를 어려운 평가 데이터로 → 0.85\n→ Y가 나쁜 모델인가, 데이터가 어려웠나? 평균(0.885)을 내도 여전히 모름</code></pre><p>게다가 다음 달 담당자 구성이나 각자의 데이터가 바뀌면 평균값도 바뀌어, 시점 간 비교(지난 버전 대비 개선?)도 불가능합니다. 문제의 목적은 “대표성”이 아니라 <mark>비교 가능성</mark>입니다.</p>",
  whyRight: "<p>모델 A와 B의 점수 차이가 “모델 차이”라고 말하려면 <b>그 외 모든 조건이 같아야</b> 합니다. 평가 데이터는 그중 가장 큰 변수입니다.</p><pre><code>운용 규칙\n① 고정 평가 데이터셋(골든 세트) 1개 정의, 학습에는 절대 사용 금지\n② 버전 관리(GCS 객체 버전·BigQuery 스냅샷, 2세트 Q15)\n③ 모든 후보 모델을 같은 버전으로 평가, 결과는 Experiments에 기록\n④ 평가 세트를 갱신하면 과거 모델도 새 세트로 다시 측정</code></pre><p>파이프라인의 모델 평가 단계(3세트 Q35 배포 전 품질 게이트)도 이 고정 세트로 현행 모델과 후보를 비교합니다.</p>",
  others: {
    C: "매번 무작위로 평가 데이터를 만들면 측정 편차가 커져, 점수 차이가 모델 때문인지 분할 때문인지 구별할 수 없습니다(데이터가 적어 분할 영향이 걱정이면 k-겹 교차 검증, 3세트 Q20).",
    D: "잣대는 통일되지만, 학습 데이터 점수는 외운 정도일 뿐 일반화 성능이 아닙니다. 과적합한 모델이 가장 좋아 보이는 잘못된 비교가 됩니다."
  },
  rules: [
    ["여러 사람·여러 버전의 모델 성능 비교", "고정 평가 데이터셋 1개(버전 관리) 위에서만 비교"],
    ["평가 데이터셋을 갱신", "과거 모델도 새 세트로 다시 측정"],
    ["데이터가 적어 분할에 따라 점수가 흔들림", "k-겹 교차 검증(3세트 Q20)"],
    ["실행별 지표·데이터 버전 기록", "Experiments·ML Metadata"],
    ["각자 결과 평균 / 매번 무작위 / 학습 데이터 점수", "비교 불가·편차·일반화 아님(오답)"]
  ],
  oneLine: "여러 담당자가 다른 평가 데이터로 측정해 개선 여부를 알 수 없으면, 고정 평가 데이터셋 하나를 정해(버전 관리) 모든 모델 비교를 그 위에서 한다.",
  tip: "“比較 / 改善の判断”이 목적이면 “固定 / 同一”이 들어간 보기를 찾으세요. 평균·무작위는 잣대를 흔드는 쪽입니다. 일본어: 評価用データセット = 평가용 데이터셋, 固定した = 고정된, 比較可能性 = 비교 가능성, 公平に = 공정하게, 汎化性能 = 일반화 성능, 測り直す = 다시 측정하다, ばらつき = 편차."
},
{
  id: 413,
  title: "Workbench 노트북 작업 대부분이 전처리·시각화, GPU는 학습에만 → 평소엔 CPU 인스턴스, 학습만 가속기 붙은 커스텀 트레이닝 작업으로 제출",
  added: "2026-12-10",
  tags: ["Workbench", "커스텀 트레이닝", "GPU", "비용 최적화", "노트북"],
  mine: "D",
  correct: "D",
  section: "2.2",
  freq: "high",
  freqNote: "시험 가이드 2.2(Workbench 노트북 프로토타이핑)와 학습 하드웨어 선택(high 기준)이 겹칩니다. <b>“작업 환경(CPU 노트북)과 학습 실행 환경(GPU 작업)을 분리”</b>를 가져가면 됩니다.",
  question: {
    en: "データ サイエンティストが、Workbench のインスタンス上のノートブックで作業しており、その大半をデータの前処理と可視化に費やし、モデルの学習だけに GPU を使います。GPU 付きインスタンスを常時使うのはコストが無駄です。最も適した運用はどれですか。",
    ko: "데이터 사이언티스트가 Workbench 인스턴스 위의 노트북에서 작업하고 있으며, 그 대부분을 데이터 전처리와 시각화에 쓰고, 모델 학습에만 GPU를 사용합니다. GPU 탑재 인스턴스를 상시 사용하는 것은 비용 낭비입니다. 가장 적합한 운용은 무엇입니까?"
  },
  options: {
    A: { en: "GPU 付きインスタンスを常時稼働させ、使っていない時間帯もそのままにしておく", ko: "GPU 탑재 인스턴스를 상시 가동시키고, 사용하지 않는 시간대에도 그대로 둔다" },
    B: { en: "前処理から学習までのすべての処理を CPU のみのインスタンスで実行し、学習にかかる時間が延びることを受け入れる", ko: "전처리부터 학습까지 모든 처리를 CPU만 있는 인스턴스에서 실행하고, 학습에 걸리는 시간이 늘어나는 것을 받아들인다" },
    C: { en: "前処理と可視化も含めたすべての作業を GPU 付きインスタンス上で完結させる", ko: "전처리와 시각화도 포함한 모든 작업을 GPU 탑재 인스턴스 위에서 완결시킨다" },
    D: { en: "通常は CPU のインスタンスで作業し、学習だけをアクセラレータ付きのトレーニング ジョブとして投入する", ko: "평소에는 CPU 인스턴스에서 작업하고, 학습만 가속기가 붙은 트레이닝 작업으로 투입한다" }
  },
  explanation: {
    A: { en: "アイドル時間にも GPU の料金が発生し続けるため、コストの無駄という現状の課題がそのまま残ります。", ko: "유휴 시간에도 GPU 요금이 계속 발생하므로, 비용 낭비라는 현재 과제가 그대로 남습니다." },
    B: { en: "コストは下がりますが、学習が現実的な時間で終わらなくなる可能性があり、業務の要件を損ないます。", ko: "비용은 내려가지만, 학습이 현실적인 시간 안에 끝나지 않을 가능성이 있어, 업무 요건을 해칩니다." },
    C: { en: "GPU を必要としない作業にも高価な資源を使い続けることになり、無駄がさらに大きくなります。", ko: "GPU가 필요 없는 작업에도 비싼 자원을 계속 쓰게 되어, 낭비가 더 커집니다." },
    D: { en: "正解です。作業環境と学習の実行環境を分けることで、GPU を必要な時間だけ確保できコストを最小化できます。", ko: "정답입니다. 작업 환경과 학습 실행 환경을 나눔으로써, GPU를 필요한 시간만 확보할 수 있어 비용을 최소화할 수 있습니다." }
  },
  explanationAll: {
    en: "ノートブック環境は探索と可視化のための作業場として CPU 構成で軽く保ち、計算資源を要する学習は独立したトレーニング ジョブとしてアクセラレータ付きの環境に投入するのが、コスト効率の良い進め方です。Google Cloud では、Workbench のインスタンスを CPU 構成のまま維持し、学習は Agent Platform のカスタム トレーニングのジョブとして GPU 付きのマシンタイプで実行する構成がこれに当たります。ジョブは実行中だけ課金されるため、GPU を必要な時間だけ確保できます。常時稼働や全処理の GPU 実行は無駄が大きく、CPU のみでの学習は時間の面で現実的でない場合があります。",
    ko: "노트북 환경은 탐색과 시각화를 위한 작업장으로서 CPU 구성으로 가볍게 유지하고, 계산 자원이 필요한 학습은 독립된 트레이닝 작업으로서 가속기가 붙은 환경에 투입하는 것이 비용 효율이 좋은 진행 방식입니다. Google Cloud에서는 Workbench 인스턴스를 CPU 구성 그대로 유지하고, 학습은 Agent Platform 커스텀 트레이닝 작업으로서 GPU 탑재 머신 유형으로 실행하는 구성이 이에 해당합니다. 작업은 실행 중에만 과금되므로, GPU를 필요한 시간만 확보할 수 있습니다. 상시 가동이나 전체 처리의 GPU 실행은 낭비가 크고, CPU만으로의 학습은 시간 면에서 현실적이지 않은 경우가 있습니다."
  },
  refs: [],
  keywords: [
    ["大半をデータの前処理と可視化", "대부분의 시간은 GPU 불필요", "A, C"],
    ["モデルの学習だけに GPU", "GPU가 필요한 구간이 짧고 분리 가능", "B(학습까지 CPU)"],
    ["トレーニング ジョブとして投入", "커스텀 트레이닝 작업 = 실행 중에만 과금", "D 정답"]
  ],
  keywordNote: "노트북 = 가벼운 작업장(CPU), 무거운 학습 = 별도 작업(GPU)으로 분리하는 것이 정석입니다. 작업은 끝나면 자원이 반납되므로 GPU 요금이 학습 시간에만 붙습니다.",
  whyWrong: "",
  whyRight: "<p>작업 환경과 학습 실행 환경을 나눕니다.</p><pre><code>Workbench 인스턴스(CPU, 예: n2-standard-4)\n  └ 탐색·전처리·시각화·코드 작성 (하루 종일, 싼 단가)\n      │ aiplatform.CustomJob(... machine_type=\"n1-standard-8\",\n      │   accelerator_type=\"NVIDIA_TESLA_T4\", accelerator_count=1).run()\n      ▼\nAgent Platform 커스텀 트레이닝 작업(GPU)\n  └ 학습만 (몇 시간, 끝나면 자원 반납 → 과금 종료)</code></pre><p>노트북 GPU는 화면을 열어 두기만 해도 과금되지만, <mark>커스텀 트레이닝 작업</mark>은 실행 중에만 과금되고 끝나면 자동으로 사라집니다. 덤으로 학습 코드가 노트북 밖의 재현 가능한 작업이 되어, 나중에 Pipelines로 옮기기도 쉽습니다.</p>",
  others: {
    A: "쓰지 않는 시간에도 GPU 요금이 계속 나갑니다. 지금 겪는 낭비 문제 그대로입니다(그나마 줄이려면 유휴 종료, 2세트 Q9).",
    B: "비용은 줄지만 학습이 현실적인 시간 안에 안 끝날 수 있어 업무 요건을 해칩니다. 비용과 시간 둘 다 만족해야 합니다.",
    C: "GPU가 필요 없는 전처리·시각화까지 비싼 인스턴스에서 하면 낭비가 더 커집니다."
  },
  rules: [
    ["노트북 작업은 대부분 CPU, 학습만 GPU", "CPU Workbench + 학습은 GPU 커스텀 트레이닝 작업"],
    ["노트북 정지를 잊어 비용 증가", "유휴 종료(2세트 Q9)"],
    ["학습을 반복·자동화", "커스텀 트레이닝 작업을 Pipelines로"],
    ["GPU 상시 가동 / 전부 CPU / 전부 GPU", "낭비·시간 요건 미달(오답)"]
  ],
  oneLine: "노트북 작업 대부분이 전처리·시각화이고 GPU는 학습에만 필요하면, Workbench는 CPU로 두고 학습만 GPU 커스텀 트레이닝 작업으로 제출해 실행 중에만 과금되게 한다.",
  tip: "“作業環境と実行環境を分ける”가 정답 키워드입니다. 일본어: トレーニング ジョブ = 트레이닝 작업, 投入 = 제출(투입), アクセラレータ = 가속기, 常時稼働 = 상시 가동, アイドル時間 = 유휴 시간, 作業場 = 작업장, 実行中だけ課金 = 실행 중에만 과금."
},
{
  id: 414,
  title: "프로덕션 모델 인수인계 자료에 넣을 정보 2개 → 목적·이용 범위·알려진 한계 + 학습 데이터 출처·전처리·평가 결과·공정성 검증 기록(모델 카드)",
  added: "2026-12-10",
  tags: ["모델 카드", "인수인계", "책임 있는 AI", "문서화", "공정성", "다중 선택"],
  mine: "DE",
  correct: "DE",
  section: "2.3",
  freq: "high",
  freqNote: "시험 가이드 2(팀 내·팀 간 협업으로 데이터·모델 관리)의 협업 주제와 책임 있는 AI(high 기준)가 겹칩니다. <b>“모델을 넘길 때 = 무엇을 위해·어디까지(목적·범위·한계) + 어떻게 만들고 검증했나(데이터·평가·공정성) = 모델 카드”</b>를 가져가면 됩니다.",
  question: {
    en: "ML チームのメンバーが異動することになり、担当していた本番モデルを別のメンバーへ引き継ぎます。引き継ぎ資料に含めるべき情報として適切なものを 2 つ選んでください。",
    ko: "ML 팀의 멤버가 이동하게 되어, 담당하던 프로덕션 모델을 다른 멤버에게 인계합니다. 인계 자료에 포함해야 할 정보로 적절한 것을 2개 고르십시오."
  },
  options: {
    A: { en: "前任者が使っていたノートブックの実行環境のスクリーンショット一式", ko: "전임자가 사용하던 노트북 실행 환경의 스크린숏 일체" },
    B: { en: "モデルのトレーニングに要した時間と、その間の GPU の使用率の推移", ko: "모델 트레이닝에 걸린 시간과, 그동안의 GPU 사용률 추이" },
    C: { en: "前任者の個人アカウントの認証情報一式（後任がそのまま利用するため）", ko: "전임자 개인 계정의 인증 정보 일체(후임이 그대로 이용하기 위해)" },
    D: { en: "モデルの目的、想定される利用範囲、および既知の限界と非推奨の使い方", ko: "모델의 목적, 상정되는 이용 범위, 그리고 알려진 한계와 비권장 사용법" },
    E: { en: "学習に使ったデータの出自と前処理の内容、および評価結果と公平性の検証記録", ko: "학습에 사용한 데이터의 출처와 전처리 내용, 그리고 평가 결과와 공정성 검증 기록" }
  },
  explanation: {
    A: { en: "画面の写しは再現性のある情報にならず、環境はコンテナ定義や依存関係の記述で引き継ぐべきものです。", ko: "화면 사본은 재현성 있는 정보가 되지 않으며, 환경은 컨테이너 정의나 의존 관계 기술로 인계해야 하는 것입니다." },
    B: { en: "計算資源の使用実績は運用の参考にはなりますが、引き継ぎに不可欠な情報ではありません。", ko: "계산 자원 사용 실적은 운용 참고는 되지만, 인계에 불가결한 정보는 아닙니다." },
    C: { en: "認証情報の共有は重大なセキュリティ違反であり、権限は後任のアカウントに改めて付与すべきものです。", ko: "인증 정보 공유는 중대한 보안 위반이며, 권한은 후임의 계정에 새로 부여해야 하는 것입니다." },
    D: { en: "正解です。何のためのモデルで、どこまで使ってよいのかという前提は、後任が誤った運用をしないために不可欠です。", ko: "정답입니다. 무엇을 위한 모델이고 어디까지 사용해도 되는가라는 전제는, 후임이 잘못된 운용을 하지 않기 위해 불가결합니다." },
    E: { en: "正解です。モデルがどう作られ、どう検証されたかの記録は、再トレーニングや監査対応の土台になります。", ko: "정답입니다. 모델이 어떻게 만들어지고 어떻게 검증되었는지의 기록은, 재트레이닝이나 감사 대응의 토대가 됩니다." }
  },
  explanationAll: {
    en: "モデルの引き継ぎでは、そのモデルが何のためのもので、どこまで使ってよいのか（目的、利用範囲、既知の限界）と、どう作られどう検証されたのか（データの出自、前処理、評価結果、公平性の検証）が中核の情報になります。これらはモデル カードのような形式で文書化しておくと、引き継ぎだけでなく監査や利用者への説明にも使えます。認証情報の共有はセキュリティ上あってはなりません。",
    ko: "모델 인계에서는 그 모델이 무엇을 위한 것이고 어디까지 사용해도 되는가(목적, 이용 범위, 알려진 한계)와, 어떻게 만들어지고 어떻게 검증되었는가(데이터 출처, 전처리, 평가 결과, 공정성 검증)가 핵심 정보가 됩니다. 이것들을 모델 카드 같은 형식으로 문서화해 두면, 인계뿐 아니라 감사나 이용자에 대한 설명에도 사용할 수 있습니다. 인증 정보 공유는 보안상 있어서는 안 됩니다."
  },
  refs: [],
  keywords: [
    ["目的、想定される利用範囲、既知の限界", "무엇을 위해·어디까지 써도 되나", "D 정답"],
    ["データの出自と前処理、評価結果と公平性の検証記録", "어떻게 만들고 검증했나", "E 정답"],
    ["スクリーンショット / GPU の使用率", "재현 불가·부수 정보", "A, B"],
    ["個人アカウントの認証情報", "공유 금지, 후임에게 권한 새로 부여", "C"]
  ],
  keywordNote: "D(용도·한계)와 E(제작·검증 기록)를 합친 것이 모델 카드의 내용입니다. 3세트 Q50에서 감사 부서에 보여 준 기록(E)과 같습니다.",
  whyWrong: "",
  whyRight: "<p>모델 인수인계의 핵심은 두 축이고, 이를 문서로 정리한 것이 <mark>모델 카드(Model Card)</mark>입니다.</p><pre><code>무엇을 위해·어디까지 (D)          어떻게 만들고 검증했나 (E)\n  목적                              학습 데이터 출처·기간\n  상정 이용 범위(대상 사용자·상황)    전처리·특징\n  알려진 한계·비권장 사용법           평가 결과(지표·데이터셋 버전)\n                                    공정성 검증(그룹별 지표)</code></pre><p>D가 없으면 후임이 모델을 범위 밖 용도에 쓰고, E가 없으면 재학습·감사 때 근거를 대지 못합니다. 실행 환경은 스크린숏이 아니라 <b>컨테이너 이미지(다이제스트)·의존성 고정</b>으로, 계보는 ML Metadata·Experiments로, 권한은 후임 계정에 IAM으로 새로 부여합니다.</p>",
  others: {
    A: "스크린숏은 재현할 수 없는 정보입니다. 환경은 컨테이너 정의·의존성 목록(버전 고정)으로 넘겨야 합니다(2세트 Q10 재현성).",
    B: "학습 시간·GPU 사용률은 운영 참고는 되지만 인수인계의 필수 정보가 아닙니다(3세트 Q50의 “감사 부서에 CPU 사용률” 오답과 같은 유형).",
    C: "인증 정보 공유는 중대한 보안 위반입니다. 후임 계정에 필요한 IAM 역할을 새로 부여하고 전임자 권한은 회수합니다."
  },
  rules: [
    ["모델 인수인계·감사·이용자 설명용 문서", "모델 카드(목적·범위·한계 + 데이터·평가·공정성)"],
    ["실행 환경 인계", "컨테이너 이미지(다이제스트)·의존성 고정"],
    ["모델 → 학습 실행 → 데이터 계보", "ML Metadata·Experiments"],
    ["권한 인계", "후임 계정에 IAM 부여(인증 정보 공유 금지)"],
    ["스크린숏·GPU 사용률", "재현 불가·부수 정보(오답)"]
  ],
  oneLine: "프로덕션 모델을 인계할 때는 목적·이용 범위·알려진 한계와, 학습 데이터 출처·전처리·평가 결과·공정성 검증 기록을 모델 카드 형식으로 넘긴다.",
  tip: "인수인계·감사·설명 문제에서 “目的·限界”와 “出自·評価·公平性”이 보이면 모델 카드 세트입니다. 일본어: 引き継ぎ = 인계, モデル カード = 모델 카드, 既知の限界 = 알려진 한계, 非推奨の使い方 = 비권장 사용법, 利用範囲 = 이용 범위, 出自 = 출처, 認証情報 = 인증 정보, 異動 = 인사이동."
},
{
  id: 415,
  title: "BigQuery 데이터셋을 다른 부서와 공유 후 어느 부서가 어느 테이블을 얼마나 참조했는지 파악 → 데이터 액세스 감사 로그를 Cloud Logging에서 집계·분석",
  added: "2026-12-10",
  tags: ["Cloud Audit Logs", "데이터 액세스 로그", "BigQuery", "데이터 공유", "거버넌스"],
  mine: "D",
  correct: "D",
  section: "2.1",
  freq: "mid",
  freqNote: "섹션 2(팀 간 데이터 관리)의 공유·거버넌스 문제로, PCA·PDE에서 익숙한 Audit Logs 기본입니다. <b>“누가 무엇을 읽었나 = 데이터 액세스 감사 로그(BigQuery는 기본 ON)”</b>를 가져가면 됩니다.",
  question: {
    en: "BigQuery のデータセットを他部門と共有するにあたり、共有した後もどの部門がどのテーブルをどれだけ参照したかを把握したいと考えています。最も適した仕組みはどれですか。",
    ko: "BigQuery 데이터셋을 다른 부서와 공유하면서, 공유한 후에도 어느 부서가 어느 테이블을 얼마나 참조했는지 파악하고 싶습니다. 가장 적합한 구조는 무엇입니까?"
  },
  options: {
    A: { en: "共有先の部門に、四半期ごとに利用状況を自己申告してもらう運用を定める", ko: "공유처 부서에 분기마다 이용 상황을 자기 신고하게 하는 운용을 정한다" },
    B: { en: "テーブルごとに別々のプロジェクトを作成し、課金額から利用量を推定する", ko: "테이블마다 별도의 프로젝트를 만들고, 과금액으로 이용량을 추정한다" },
    C: { en: "共有を取りやめ、必要なデータを都度エクスポートして手渡しする運用に変更する", ko: "공유를 그만두고, 필요한 데이터를 그때그때 내보내 전달하는 운용으로 변경한다" },
    D: { en: "データアクセス監査ログの記録を Cloud Logging から集計して分析する", ko: "데이터 액세스 감사 로그의 기록을 Cloud Logging에서 집계해 분석한다" }
  },
  explanation: {
    A: { en: "申告に依存するため網羅性と正確性が担保されず、詳細な参照状況も把握できません。", ko: "신고에 의존하므로 망라성과 정확성이 담보되지 않고, 상세한 참조 상황도 파악할 수 없습니다." },
    B: { en: "プロジェクトの分割は管理を複雑にし、課金額からは誰がどのテーブルを参照したかまでは分かりません。", ko: "프로젝트 분할은 관리를 복잡하게 하고, 과금액으로는 누가 어느 테이블을 참조했는지까지는 알 수 없습니다." },
    C: { en: "共有するという前提を放棄する対応であり、利便性を大きく損ないます。", ko: "공유한다는 전제를 포기하는 대응이며, 편의성을 크게 해칩니다." },
    D: { en: "正解です。誰がどのリソースに対して読み取りを行ったかが記録されるため、参照状況を後から分析できます。", ko: "정답입니다. 누가 어느 리소스에 대해 읽기를 수행했는지가 기록되므로, 참조 상황을 나중에 분석할 수 있습니다." }
  },
  explanationAll: {
    en: "リソースへの読み取りアクセスを把握するにはデータアクセス監査ログを使います。多くのサービスでは明示的な有効化が必要ですが、BigQuery のデータアクセス監査ログは例外的に既定で記録され、無効化もできません。このログを Cloud Logging から参照し、分析用にエクスポートして集計することで、誰がいつどのテーブルを参照したかを把握でき、アクセス権の見直しの根拠になります。自己申告や課金額からの推定では正確な把握はできません。",
    ko: "리소스에 대한 읽기 액세스를 파악하려면 데이터 액세스 감사 로그를 사용합니다. 많은 서비스에서는 명시적인 활성화가 필요하지만, BigQuery의 데이터 액세스 감사 로그는 예외적으로 기본값으로 기록되며, 비활성화도 할 수 없습니다. 이 로그를 Cloud Logging에서 참조하고, 분석용으로 내보내 집계함으로써, 누가 언제 어느 테이블을 참조했는지 파악할 수 있고, 액세스 권한 재검토의 근거가 됩니다. 자기 신고나 과금액으로부터의 추정으로는 정확한 파악을 할 수 없습니다."
  },
  refs: [],
  keywords: [
    ["どの部門がどのテーブルをどれだけ参照", "누가·무엇을·얼마나 읽었나 = 읽기 액세스 기록", "D 정답"],
    ["自己申告 / 課金額から推定", "부정확·테이블 단위 파악 불가", "A, B"],
    ["共有を取りやめ", "전제 포기", "C"],
    ["データアクセス監査ログ", "BigQuery는 기본 ON·끌 수 없음", "—"]
  ],
  keywordNote: "“誰が何を読んだか”는 데이터 액세스 로그, “誰が設定を変えたか”는 관리 활동 로그입니다. BigQuery는 데이터 액세스 로그가 예외적으로 기본 기록됩니다.",
  whyWrong: "",
  whyRight: "<p><mark>Cloud Audit Logs</mark>는 종류별로 기록 대상이 다릅니다.</p><pre><code>관리 활동 로그     설정·리소스 변경(생성·IAM 변경)   기본 ON, 끌 수 없음\n데이터 액세스 로그  데이터 읽기·쓰기(쿼리, 테이블 읽기) 대부분 서비스 OFF(명시적 활성화)\n                                                  ※ BigQuery는 예외: 기본 ON, 끌 수 없음</code></pre><p>데이터 액세스 로그에는 호출자(principal), 시간, 대상 테이블이 남습니다. 로그 싱크로 BigQuery에 내보내 SQL로 “부서(그룹·SA)별 × 테이블별 조회 수”를 집계하면, 실제로 안 쓰는 권한을 정리하는 근거도 됩니다(BigQuery <code>INFORMATION_SCHEMA.JOBS</code>로도 쿼리별 참조 테이블 확인 가능).</p>",
  others: {
    A: "자기 신고는 누락·부정확을 막을 수 없고, 테이블 단위의 상세 참조 상황도 알 수 없습니다.",
    B: "테이블마다 프로젝트를 나누면 관리만 복잡해지고, 과금액으로는 누가 어느 테이블을 봤는지 알 수 없습니다.",
    C: "공유를 그만두는 건 요건(공유하면서 파악)을 포기하는 것이고, 내보낸 사본은 오히려 추적이 불가능해집니다."
  },
  rules: [
    ["누가 어떤 데이터를 읽었나(참조 현황·권한 재검토)", "데이터 액세스 감사 로그(BigQuery는 기본 ON) → 로그 싱크로 집계"],
    ["누가 설정·리소스를 바꿨나", "관리 활동 로그(기본 ON, 3세트 Q32)"],
    ["예측 입력·출력 값 자체", "요청-응답 로깅(2세트 Q28)"],
    ["자기 신고·과금 추정·공유 중단", "부정확·요건 포기(오답)"]
  ],
  oneLine: "BigQuery 데이터셋을 공유한 뒤 어느 부서가 어느 테이블을 얼마나 참조했는지 알려면, 기본으로 기록되는 데이터 액세스 감사 로그를 Cloud Logging에서 집계해 분석한다.",
  tip: "감사 로그 문제는 “読み取り”면 데이터 액세스, “変更·設定”이면 관리 활동입니다. 일본어: データアクセス監査ログ = 데이터 액세스 감사 로그, 管理アクティビティ ログ = 관리 활동 로그, 既定で記録 = 기본으로 기록, 自己申告 = 자기 신고, 網羅性 = 망라성, 他部門 = 다른 부서, 見直し = 재검토."
},
{
  id: 416,
  title: "배깅 vs 부스팅의 차이 → 배깅은 독립 학습한 트리의 예측을 평균(병렬), 부스팅은 앞 트리의 오류를 다음 트리가 보정하도록 순차 학습",
  added: "2026-12-10",
  tags: ["앙상블", "배깅", "부스팅", "랜덤 포레스트", "경사 부스팅", "편향-분산"],
  mine: "B",
  correct: "C",
  section: "3.1",
  freq: "mid",
  freqNote: "시험 가이드 3.1(모델 유형 선택)의 ML 이론 문제입니다. 직접 정의를 묻는 문제는 드물지만, BOOSTED_TREE(4세트 Q1)·랜덤 포레스트 선택의 근거로 쓰입니다. <b>“배깅 = 병렬·독립·평균 → 분산↓(과적합 억제), 부스팅 = 순차·오류 보정 → 편향↓(정확도↑)”</b>를 가져가면 됩니다.",
  question: {
    en: "同僚から「バギングとブースティングはどちらも複数の決定木を組み合わせる手法だが、何が違うのか」と質問されました。最も適切な説明はどれですか。",
    ko: "동료에게서 \"배깅과 부스팅은 둘 다 여러 결정 트리를 조합하는 기법인데, 무엇이 다른가\"라는 질문을 받았습니다. 가장 적절한 설명은 무엇입니까?"
  },
  options: {
    A: { en: "バギングは分類にのみ使え、ブースティングは回帰にのみ使える手法である", ko: "배깅은 분류에만 쓸 수 있고, 부스팅은 회귀에만 쓸 수 있는 기법이다" },
    B: { en: "バギングは 1 本の木を深く育て、ブースティングは 1 本の木を浅く保つという、木の深さの設定だけが異なる手法である", ko: "배깅은 트리 1개를 깊게 키우고, 부스팅은 트리 1개를 얕게 유지한다는, 트리 깊이 설정만 다른 기법이다" },
    C: { en: "バギングは独立に学習した木の予測を平均し、ブースティングは前の木の誤りを次の木が補正するよう順に学習する", ko: "배깅은 독립적으로 학습한 트리의 예측을 평균하고, 부스팅은 앞 트리의 오류를 다음 트리가 보정하도록 순서대로 학습한다" },
    D: { en: "バギングは教師あり学習の手法で、ブースティングは教師なし学習の手法である", ko: "배깅은 지도 학습 기법이고, 부스팅은 비지도 학습 기법이다" }
  },
  explanation: {
    A: { en: "どちらの手法も分類と回帰の両方に適用でき、タスクによる使い分けではありません。", ko: "두 기법 모두 분류와 회귀 양쪽에 적용할 수 있으며, 작업에 따른 구분 사용이 아닙니다." },
    B: { en: "木の深さの設定はハイパーパラメータの話であり、両手法を区別する定義ではありません。", ko: "트리 깊이 설정은 하이퍼파라미터 이야기이며, 두 기법을 구별하는 정의가 아닙니다." },
    C: { en: "正解です。学習が並列で独立か、逐次で誤差を補正していくかという点が両者の本質的な違いです。", ko: "정답입니다. 학습이 병렬로 독립적인가, 순차적으로 오차를 보정해 가는가라는 점이 둘의 본질적인 차이입니다." },
    D: { en: "どちらも正解ラベルを用いる教師あり学習の枠組みに属します。", ko: "둘 다 정답 라벨을 사용하는 지도 학습의 틀에 속합니다." }
  },
  explanationAll: {
    en: "バギングは、データを復元抽出して作った複数の標本でそれぞれ独立に木を学習させ、予測を平均または多数決で統合する手法で、分散を下げて過学習を抑える効果があります。ブースティングは、前の木が誤った事例に重みを置きながら次の木を順に学習させ、誤差を段階的に補正していく手法で、バイアスを下げて精度を高める方向に働きます。学習が並列で独立か逐次かという点が本質的な違いです。",
    ko: "배깅은 데이터를 복원 추출해 만든 여러 표본으로 각각 독립적으로 트리를 학습시키고, 예측을 평균 또는 다수결로 통합하는 기법으로, 분산을 낮춰 과적합을 억제하는 효과가 있습니다. 부스팅은 앞 트리가 틀린 사례에 가중치를 두면서 다음 트리를 순서대로 학습시켜, 오차를 단계적으로 보정해 가는 기법으로, 편향을 낮춰 정확도를 높이는 방향으로 작용합니다. 학습이 병렬로 독립적인가 순차적인가라는 점이 본질적인 차이입니다."
  },
  refs: [],
  concepts: "<p><b>앙상블</b> = 모델 여러 개를 합쳐 하나보다 나은 예측을 만드는 방법. 결정 트리를 합치는 방식이 두 가지입니다.</p><div class=\"tbl\"><table><thead><tr><th></th><th>배깅(Bagging)</th><th>부스팅(Boosting)</th></tr></thead><tbody><tr><td>비유</td><td><b>여러 의사에게 따로 진찰받고 다수결</b>. 의사끼리 상의 안 함</td><td><b>오답 노트로 공부</b>. 1회차에 틀린 문제를 2회차에 집중, 2회차에 또 틀린 걸 3회차에…</td></tr><tr><td>학습 순서</td><td><mark>병렬·독립</mark>(동시에 따로)</td><td><mark>순차</mark>(앞 트리 결과를 보고 다음 트리)</td></tr><tr><td>데이터</td><td>복원 추출로 만든 서로 다른 표본(부트스트랩)</td><td>같은 데이터, 앞에서 틀린 사례에 가중치(또는 남은 오차를 목표로)</td></tr><tr><td>합치는 법</td><td>평균(회귀)·다수결(분류)</td><td>트리들의 예측을 차례로 더함</td></tr><tr><td>줄이는 것</td><td><mark>분산</mark>(들쭉날쭉함) → 과적합 억제</td><td><mark>편향</mark>(체계적 빗나감) → 정확도↑</td></tr><tr><td>대표</td><td><b>랜덤 포레스트</b></td><td><b>경사 부스팅</b>(XGBoost, BigQuery ML <code>BOOSTED_TREE_*</code>)</td></tr><tr><td>주의</td><td>트리를 늘려도 과적합 잘 안 함</td><td>트리를 너무 늘리면 과적합 → 학습률·조기 종료로 조절</td></tr></tbody></table></div><p><b>편향 vs 분산</b>: 과녁 맞히기로 생각하면 편향 = 화살이 한쪽으로 몰려 빗나감(모델이 너무 단순, 과소적합), 분산 = 화살이 사방으로 흩어짐(모델이 데이터에 너무 민감, 과적합). 배깅은 흩어진 화살을 평균 내 모으고, 부스팅은 빗나간 방향을 단계적으로 고칩니다.</p><p>트리 깊이(보기 B)는 두 방식 모두에서 정하는 <b>하이퍼파라미터</b>일 뿐입니다. 관례상 랜덤 포레스트는 깊은 트리, 부스팅은 얕은 트리를 많이 쓰지만, 그게 두 방식을 나누는 정의는 아닙니다.</p>",
  keywords: [
    ["独立に学習した木の予測を平均", "배깅 = 병렬·독립 + 평균(다수결)", "C 정답"],
    ["前の木の誤りを次の木が補正…順に", "부스팅 = 순차·오류 보정", "C 정답"],
    ["木の深さの設定だけが異なる", "깊이는 하이퍼파라미터일 뿐, 정의 아님", "B(내 답)"],
    ["分類にのみ / 教師なし", "둘 다 분류·회귀 가능, 둘 다 지도 학습", "A, D"]
  ],
  keywordNote: "두 기법의 정의는 “트리를 어떻게 이어서 학습하느냐”(병렬 독립 vs 순차 보정)입니다. 깊이·작업 종류·지도/비지도는 둘을 나누는 기준이 아닙니다.",
  whyWrong: "<p>B는 “랜덤 포레스트는 깊은 트리, 부스팅은 얕은 트리(stump)를 많이 쓴다”는 <b>관례</b>를 정의로 착각하게 만드는 보기입니다. 관례 자체는 맞는 말이라 그럴듯하게 들립니다.</p><pre><code>정의(무엇이 배깅·부스팅인가)   학습 방식: 병렬·독립 평균 vs 순차·오류 보정\n설정(어떻게 튜닝하나)          트리 깊이·트리 수·학습률 = 하이퍼파라미터</code></pre><p>얕은 트리로 배깅해도 배깅이고, 깊은 트리로 부스팅해도 부스팅입니다. 보기에 “〜だけが異なる”(그것만 다르다)라는 한정 표현이 붙어 있을 때는 본질이 빠졌는지 의심하세요.</p>",
  whyRight: "<pre><code>배깅(랜덤 포레스트)                     부스팅(경사 부스팅)\n데이터 ─┬─ 표본1 → 트리1 ─┐              데이터 → 트리1 → 남은 오차\n        ├─ 표본2 → 트리2 ─┼→ 평균/다수결          ↓\n        └─ 표본3 → 트리3 ─┘                   트리2(오차를 맞히도록) → 남은 오차\n   (동시에·서로 모름)                              ↓\n   → 분산↓, 과적합 억제                         트리3 … → 예측 = 트리1 + 트리2 + 트리3 …\n                                               → 편향↓, 정확도↑</code></pre><p>그래서 4세트 Q1처럼 “비선형 + <b>정확도 중시</b>”면 부스팅(BOOSTED_TREE_CLASSIFIER), “과적합이 걱정 + 안정성”이면 배깅(랜덤 포레스트)이 자연스러운 선택이 됩니다. 배깅은 트리를 동시에 학습할 수 있어 병렬화도 쉽습니다.</p>",
  others: {
    A: "둘 다 분류와 회귀 모두에 쓸 수 있습니다(BigQuery ML에도 BOOSTED_TREE_CLASSIFIER·REGRESSOR, RANDOM_FOREST_CLASSIFIER·REGRESSOR가 다 있음).",
    D: "둘 다 정답 라벨을 쓰는 지도 학습입니다. 비지도 학습은 KMEANS·PCA 쪽입니다(4세트 Q7)."
  },
  rules: [
    ["트리를 독립적으로(병렬) 학습해 평균·다수결", "배깅(랜덤 포레스트) → 분산↓·과적합 억제"],
    ["앞 트리의 오류를 다음 트리가 순차 보정", "부스팅(경사 부스팅·XGBoost) → 편향↓·정확도↑"],
    ["표 형식 + 비선형 + 정확도 중시", "BOOSTED_TREE_CLASSIFIER(4세트 Q1)"],
    ["트리 깊이·트리 수·학습률", "하이퍼파라미터(기법의 정의 아님)"]
  ],
  oneLine: "배깅은 복원 추출 표본으로 트리를 독립(병렬) 학습해 평균·다수결로 합쳐 분산을 낮추고, 부스팅은 앞 트리의 오류를 다음 트리가 보정하도록 순차 학습해 편향을 낮춘다.",
  tip: "배깅 = 여러 의사의 다수결(병렬), 부스팅 = 오답 노트(순차)로 외우세요. 일본어: バギング = 배깅, ブースティング = 부스팅, 決定木 = 결정 트리, 復元抽出 = 복원 추출, 多数決 = 다수결, 逐次 = 순차, 並列 = 병렬, 分散 = 분산, バイアス = 편향, 過学習 = 과적합, ランダム フォレスト = 랜덤 포레스트."
},
{
  id: 417,
  title: "주택 가격 회귀에 극단적 고가 물건(이상치), MSE 손실이면 예측이 끌려감 → 이상치에 강건한 손실 함수(MAE·Huber)로 변경",
  added: "2026-12-10",
  guess: true,
  tags: ["손실 함수", "MSE", "MAE", "Huber 손실", "이상치", "회귀"],
  mine: "B",
  correct: "B",
  section: "3.2",
  freq: "mid",
  freqNote: "시험 가이드 3.2(모델 학습)의 ML 이론 문제입니다. 손실 함수 선택은 회귀 지표(MAE·RMSE)와 묶여 나옵니다. <b>“이상치에 끌려감 = 제곱 때문 → MAE·Huber, 학습률·에포크·모델 크기는 손실 모양을 못 바꿈”</b>을 가져가면 됩니다.",
  question: {
    en: "住宅価格を予測する回帰モデルで、ごく一部に極端に高額な物件が含まれています。平均二乗誤差を損失関数に使うと、これらの外れ値に予測が強く引きずられてしまいます。最も適した対策はどれですか。",
    ko: "주택 가격을 예측하는 회귀 모델에서, 극히 일부에 극단적으로 고가인 물건이 포함되어 있습니다. 평균 제곱 오차를 손실 함수로 사용하면, 이 이상치들에 예측이 강하게 끌려가 버립니다. 가장 적합한 대책은 무엇입니까?"
  },
  options: {
    A: { en: "学習率を下げてパラメータの更新量を小さくし、外れ値の影響を緩和する", ko: "학습률을 낮춰 파라미터 갱신량을 작게 하고, 이상치의 영향을 완화한다" },
    B: { en: "外れ値の影響を受けにくい損失関数（平均絶対誤差や Huber 損失など）に変更する", ko: "이상치의 영향을 받기 어려운 손실 함수(평균 절대 오차나 Huber 손실 등)로 변경한다" },
    C: { en: "エポック数を増やして学習を長く続け、外れ値の影響が薄まるのを待つ", ko: "에포크 수를 늘려 학습을 길게 계속하고, 이상치의 영향이 옅어지기를 기다린다" },
    D: { en: "モデルの層数とパラメータ数を増やして表現力を高め、高額な物件の外れ値も含めて正確に当てにいく", ko: "모델의 층 수와 파라미터 수를 늘려 표현력을 높이고, 고가 물건의 이상치도 포함해 정확히 맞히러 간다" }
  },
  explanation: {
    A: { en: "更新の歩幅が変わるだけで、損失関数が外れ値を強く重み付けするという構造は変わりません。", ko: "갱신 보폭이 바뀔 뿐, 손실 함수가 이상치에 강하게 가중치를 둔다는 구조는 바뀌지 않습니다." },
    B: { en: "正解です。誤差の二乗ではなく絶対値に近い形で評価する損失は、大きな誤差に対する感度が低く外れ値に頑健です。", ko: "정답입니다. 오차의 제곱이 아니라 절댓값에 가까운 형태로 평가하는 손실은, 큰 오차에 대한 감도가 낮아 이상치에 강건합니다." },
    C: { en: "学習を続けても外れ値に対する損失の重みは変わらず、むしろ強く適合していきます。", ko: "학습을 계속해도 이상치에 대한 손실의 가중치는 바뀌지 않고, 오히려 강하게 적합해 갑니다." },
    D: { en: "外れ値への過剰な適合を助長し、一般的な物件に対する予測精度を損ないます。", ko: "이상치에 대한 과잉 적합을 조장해, 일반적인 물건에 대한 예측 정확도를 해칩니다." }
  },
  explanationAll: {
    en: "平均二乗誤差は誤差を二乗するため、大きく外れた事例が損失全体を支配しやすく、予測が外れ値に引きずられます。平均絶対誤差や、小さな誤差では二乗、大きな誤差では絶対値に近い挙動をする Huber 損失に変更すると、外れ値への感度が下がり頑健になります。学習率やエポック数の調整は損失関数の形状を変えないため、この問題への対処にはなりません。",
    ko: "평균 제곱 오차는 오차를 제곱하기 때문에, 크게 벗어난 사례가 손실 전체를 지배하기 쉬워, 예측이 이상치에 끌려갑니다. 평균 절대 오차나, 작은 오차에서는 제곱, 큰 오차에서는 절댓값에 가까운 거동을 하는 Huber 손실로 변경하면, 이상치에 대한 감도가 내려가 강건해집니다. 학습률이나 에포크 수 조정은 손실 함수의 형상을 바꾸지 않으므로, 이 문제에 대한 대처가 되지 않습니다."
  },
  refs: [],
  keywords: [
    ["平均二乗誤差", "오차를 제곱 → 큰 오차 하나가 손실을 지배", "—"],
    ["外れ値に予測が強く引きずられ", "원인은 손실 함수의 모양", "A, C(모양을 안 바꿈)"],
    ["平均絶対誤差や Huber 損失", "큰 오차에 둔감한 손실 = 강건", "B 정답"],
    ["外れ値も含めて正確に当てにいく", "이상치에 과적합 → 일반 물건 정확도↓", "D"]
  ],
  keywordNote: "원인이 “제곱”이므로 손실 함수 자체를 바꿔야 합니다. 학습률·에포크는 같은 손실을 얼마나 빨리·오래 줄이느냐일 뿐입니다.",
  whyWrong: "",
  whyRight: "<p>손실 함수가 오차를 어떻게 벌주는지 비교하면 바로 보입니다.</p><pre><code>오차      MSE(제곱)   MAE(절댓값)   Huber(δ=10)\n  1           1           1            0.5   (작으면 제곱처럼)\n 10         100          10           50\n100      10,000         100          950   (크면 절댓값처럼)\n→ MSE에선 오차 100짜리 1건이 오차 1짜리 1만 건과 같은 무게 → 예측이 그쪽으로 끌려감</code></pre><p><mark>MAE</mark>는 큰 오차도 선형으로만 벌주므로 이상치 영향이 작고(중앙값 쪽으로 예측), <mark>Huber 손실</mark>은 작은 오차에선 MSE처럼 매끄럽게, 큰 오차에선 MAE처럼 완만하게 벌줘 두 장점을 섞습니다. 데이터 쪽 대안으로는 <b>목적 변수 로그 변환</b>(가격처럼 오른쪽 꼬리가 긴 분포)이나 클리핑도 있습니다.</p>",
  others: {
    A: "학습률은 갱신 보폭일 뿐입니다. 천천히 가도 도착점(MSE를 최소화하는 지점)은 같아서, 이상치에 끌려가는 구조가 그대로입니다.",
    C: "오래 학습할수록 MSE를 더 잘 줄이게 되어, 오히려 이상치에 더 강하게 맞춥니다.",
    D: "표현력을 키워 이상치까지 맞히려 하면 이상치에 과적합해 일반 물건의 예측 정확도가 떨어집니다."
  },
  rules: [
    ["회귀 + 이상치에 예측이 끌려감(MSE 사용)", "MAE 또는 Huber 손실로 변경"],
    ["목적 변수 분포가 오른쪽 꼬리가 긺(가격·소득)", "로그 변환 / 클리핑"],
    ["큰 오차를 특히 피하고 싶음", "MSE·RMSE(큰 오차에 큰 벌점)"],
    ["학습률↓·에포크↑·모델 확대", "손실 모양 그대로·과적합(오답)"]
  ],
  oneLine: "회귀에서 MSE 손실 때문에 예측이 이상치에 끌려가면, 큰 오차에 둔감한 MAE나 Huber 손실로 바꾼다(학습률·에포크로는 손실의 모양이 안 바뀜).",
  tip: "“外れ値に引きずられる”는 제곱 때문 → “絶対値·Huber”. 일본어: 平均二乗誤差 = 평균 제곱 오차(MSE), 平均絶対誤差 = 평균 절대 오차(MAE), Huber 損失 = Huber 손실, 外れ値 = 이상치, 頑健 = 강건, 損失関数 = 손실 함수, 引きずられる = 끌려가다, 感度 = 감도."
},
{
  id: 418,
  title: "RNN 커스텀 트레이닝에서 손실이 갑자기 NaN, 기울기가 극단적으로 큼(기울기 폭주) → 기울기 클리핑(노름이 임곗값 초과 시 축소)",
  added: "2026-12-10",
  guess: true,
  tags: ["기울기 폭주", "기울기 클리핑", "NaN 손실", "RNN", "학습 문제 해결"],
  mine: "A",
  correct: "A",
  section: "3.2",
  freq: "mid",
  freqNote: "시험 가이드 3.2(학습 실패 문제 해결)의 ML 이론 문제입니다. <b>“손실 NaN + 기울기가 극단적으로 큼(특히 RNN·깊은 망) → 기울기 클리핑”</b>을 가져가면 됩니다(보조로 학습률↓).",
  question: {
    en: "Agent Platform のカスタム トレーニングで実行している再帰型ニューラル ネットワークのジョブで、Cloud Logging に出力される損失が突然 NaN になり、学習が破綻する現象が起きています。勾配の値が極端に大きくなっていることが分かりました。最も適した対策はどれですか。",
    ko: "Agent Platform 커스텀 트레이닝에서 실행 중인 순환 신경망 작업에서, Cloud Logging에 출력되는 손실이 갑자기 NaN이 되어 학습이 파탄 나는 현상이 일어나고 있습니다. 기울기 값이 극단적으로 커지고 있다는 것을 알았습니다. 가장 적합한 대책은 무엇입니까?"
  },
  options: {
    A: { en: "勾配クリッピングを導入し、勾配のノルムが閾値を超えた場合に縮小する", ko: "기울기 클리핑을 도입해, 기울기의 노름이 임곗값을 넘은 경우에 축소한다" },
    B: { en: "バッチ サイズを大きくして勾配の推定を安定させ、発散を抑える", ko: "배치 크기를 크게 해 기울기 추정을 안정시키고, 발산을 억제한다" },
    C: { en: "モデルの層をさらに深くして表現力を高め、学習を安定させる", ko: "모델의 층을 더 깊게 해 표현력을 높이고, 학습을 안정시킨다" },
    D: { en: "評価指標を精度から F1 スコアに変更して学習の挙動を確認する", ko: "평가 지표를 정확도에서 F1 점수로 변경해 학습 거동을 확인한다" }
  },
  explanation: {
    A: { en: "正解です。勾配の大きさに上限を設けることで、極端な更新による発散を直接的に防げます。", ko: "정답입니다. 기울기 크기에 상한을 둠으로써, 극단적인 갱신에 의한 발산을 직접적으로 막을 수 있습니다." },
    B: { en: "推定のばらつきは減りますが、勾配そのものが極端に大きくなる現象への直接の対処にはなりません。", ko: "추정의 편차는 줄지만, 기울기 자체가 극단적으로 커지는 현상에 대한 직접적인 대처는 되지 않습니다." },
    C: { en: "層が深くなるほど勾配が増幅されやすくなり、問題が悪化する方向です。", ko: "층이 깊어질수록 기울기가 증폭되기 쉬워져, 문제가 악화되는 방향입니다." },
    D: { en: "評価指標の変更は学習の最適化の挙動に影響せず、勾配の発散は解消されません。", ko: "평가 지표 변경은 학습 최적화의 거동에 영향을 주지 않으며, 기울기 발산은 해소되지 않습니다." }
  },
  explanationAll: {
    en: "勾配爆発は、逆伝播の過程で勾配が増幅され、パラメータの更新量が極端に大きくなって学習が破綻する現象です。勾配クリッピングは、勾配のノルムが設定した閾値を超えた場合に閾値まで縮小することで、更新の大きさに上限を設けて発散を防ぎます。学習率の引き下げや正規化層の導入も併用されますが、勾配爆発への直接的な対処は勾配クリッピングです。",
    ko: "기울기 폭주는 역전파 과정에서 기울기가 증폭되어, 파라미터 갱신량이 극단적으로 커져 학습이 파탄 나는 현상입니다. 기울기 클리핑은 기울기의 노름이 설정한 임곗값을 넘은 경우에 임곗값까지 축소함으로써, 갱신 크기에 상한을 두어 발산을 막습니다. 학습률 인하나 정규화 층 도입도 병용되지만, 기울기 폭주에 대한 직접적인 대처는 기울기 클리핑입니다."
  },
  refs: [],
  keywords: [
    ["再帰型ニューラル ネットワーク", "RNN = 시간 단계마다 같은 가중치를 곱함 → 기울기 증폭되기 쉬움", "—"],
    ["損失が突然 NaN", "갱신이 너무 커서 수치 폭주", "—"],
    ["勾配の値が極端に大きく", "기울기 폭주(exploding gradient)", "A 정답"],
    ["層をさらに深く / 評価指標を変更", "증폭 악화 / 학습과 무관", "C, D"]
  ],
  keywordNote: "원인이 “기울기가 너무 큼”으로 명시돼 있으므로 기울기 크기에 상한을 거는 클리핑이 직접 대책입니다. 평가 지표는 학습(최적화)에 영향이 없습니다.",
  whyWrong: "",
  whyRight: "<p><mark>기울기 폭주</mark>는 역전파 때 기울기가 층(또는 RNN의 시간 단계)을 거칠 때마다 곱해져 기하급수로 커지는 현상입니다. 갱신량이 폭발해 가중치가 무한대 → 손실 NaN.</p><pre><code># 기울기 클리핑: 노름이 임곗값을 넘으면 방향은 유지하고 크기만 줄임\noptimizer = tf.keras.optimizers.Adam(learning_rate=1e-3, clipnorm=1.0)\n# PyTorch: torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)\n\n기울기 노름 50 → 1.0으로 축소(방향 같음) → 갱신이 일정 크기 이하로 제한</code></pre><p>보조 대책: 학습률 낮추기, 정규화 층(배치·레이어 정규화), 입력 표준화, RNN이면 LSTM·GRU(게이트로 기울기 흐름 안정). 반대 현상인 <b>기울기 소실</b>(손실이 거의 안 줄어듦)은 ReLU·잔차 연결·LSTM으로 대응합니다.</p>",
  others: {
    B: "배치를 키우면 기울기 추정의 잡음은 줄지만, 기울기 자체가 증폭되는 구조는 그대로라 폭주를 직접 막지 못합니다.",
    C: "층이 깊을수록 곱해지는 횟수가 늘어 기울기가 더 증폭됩니다. 문제를 악화시키는 방향입니다.",
    D: "평가 지표(정확도·F1)는 학습 후 성능을 재는 잣대일 뿐, 최적화 과정(손실·기울기)에 영향을 주지 않습니다."
  },
  rules: [
    ["손실 NaN + 기울기가 극단적으로 큼(RNN·깊은 망)", "기울기 클리핑(clipnorm) + 학습률↓"],
    ["학습 초기에만 발산", "학습률 워밍업 + 감쇠(3세트 Q17)"],
    ["손실이 거의 안 줄어듦(기울기 소실)", "ReLU·잔차 연결·LSTM/GRU·배치 정규화"],
    ["층 추가·배치 확대·평가 지표 변경", "증폭 악화·간접·무관(오답)"]
  ],
  oneLine: "손실이 갑자기 NaN이 되고 기울기가 극단적으로 크면(기울기 폭주, 특히 RNN), 기울기 노름이 임곗값을 넘을 때 축소하는 기울기 클리핑을 넣는다.",
  tip: "“NaN + 勾配が極端に大きい” = 勾配クリッピング. 일본어: 勾配爆発 = 기울기 폭주, 勾配クリッピング = 기울기 클리핑, 勾配消失 = 기울기 소실, 再帰型ニューラル ネットワーク = 순환 신경망(RNN), 逆伝播 = 역전파, ノルム = 노름, 閾値 = 임곗값, 発散 = 발산, 破綻 = 파탄."
},
{
  id: 419,
  title: "하이퍼파라미터 튜닝에서 학습률 0.00001~0.1(자릿수가 크게 다름) 탐색 → 로그 스케일(UNIT_LOG_SCALE)로 지정",
  added: "2026-12-10",
  tags: ["하이퍼파라미터 튜닝", "탐색 공간", "로그 스케일", "학습률", "Vizier"],
  mine: "A",
  correct: "B",
  section: "3.2",
  freq: "mid",
  freqNote: "시험 가이드 3.2(하이퍼파라미터 튜닝)의 세부 설정 문제입니다. <b>“범위가 여러 자릿수에 걸침(학습률·정규화 강도) → 로그 스케일”</b>을 가져가면 됩니다.",
  question: {
    en: "Agent Platform のカスタム トレーニングのハイパーパラメータ チューニング ジョブで、学習率を探索します。試したい範囲は 0.00001 から 0.1 までです。探索空間の指定として最も適したものはどれですか。",
    ko: "Agent Platform 커스텀 트레이닝의 하이퍼파라미터 튜닝 작업에서 학습률을 탐색합니다. 시험해 보고 싶은 범위는 0.00001부터 0.1까지입니다. 탐색 공간 지정으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "線形スケールで探索するよう指定し、範囲全体を均等に区切る", ko: "선형 스케일로 탐색하도록 지정해, 범위 전체를 균등하게 나눈다" },
    B: { en: "対数スケールで探索するよう指定する", ko: "로그 스케일로 탐색하도록 지정한다" },
    C: { en: "探索範囲を 0.05 から 0.1 に狭めてから線形スケールで探索する", ko: "탐색 범위를 0.05부터 0.1로 좁힌 다음 선형 스케일로 탐색한다" },
    D: { en: "整数値のみを取る離散的なパラメータとして探索するよう指定する", ko: "정숫값만 취하는 이산적인 파라미터로 탐색하도록 지정한다" }
  },
  explanation: {
    A: { en: "線形に区切ると候補の大半が大きな値の側に偏り、小さな桁の領域がほとんど試されません。", ko: "선형으로 나누면 후보 대부분이 큰 값 쪽으로 치우쳐, 작은 자릿수 영역이 거의 시험되지 않습니다." },
    B: { en: "正解です。桁が大きく異なる範囲では、各桁を均等に試す対数スケールのほうが効率よく最適値に到達できます。", ko: "정답입니다. 자릿수가 크게 다른 범위에서는, 각 자릿수를 균등하게 시험하는 로그 스케일 쪽이 효율적으로 최적값에 도달할 수 있습니다." },
    C: { en: "有望かもしれない小さな学習率の領域を最初から探索対象から外してしまいます。", ko: "유망할지도 모르는 작은 학습률 영역을 처음부터 탐색 대상에서 빼 버립니다." },
    D: { en: "学習率は連続的な小数の値を取るため、整数として扱うと有効な候補が存在しません。", ko: "학습률은 연속적인 소수 값을 취하므로, 정수로 다루면 유효한 후보가 존재하지 않습니다." }
  },
  explanationAll: {
    en: "学習率のように桁が大きく異なる範囲を探索する場合は、対数スケールを指定します。線形スケールでは候補が大きな値の側に偏り、たとえば 0.00001 から 0.001 の領域はほとんど試されません。対数スケールなら各桁から均等に候補が選ばれ、少ない試行で有望な領域に到達できます。同様に正則化の強さなども対数スケールでの探索が一般的です。",
    ko: "학습률처럼 자릿수가 크게 다른 범위를 탐색하는 경우에는 로그 스케일을 지정합니다. 선형 스케일에서는 후보가 큰 값 쪽으로 치우쳐, 예를 들어 0.00001부터 0.001의 영역은 거의 시험되지 않습니다. 로그 스케일이라면 각 자릿수에서 균등하게 후보가 선택되어, 적은 시도로 유망한 영역에 도달할 수 있습니다. 마찬가지로 정규화 강도 등도 로그 스케일로 탐색하는 것이 일반적입니다."
  },
  refs: [],
  keywords: [
    ["0.00001 から 0.1", "4자릿수(10⁻⁵~10⁻¹)에 걸친 범위", "—"],
    ["線形スケール…均等に区切る", "후보가 큰 값(0.01~0.1) 쪽에 몰림", "A(내 답)"],
    ["対数スケール", "자릿수마다 균등하게 시도", "B 정답"],
    ["範囲を狭める / 整数値", "작은 값 영역 제외 / 학습률은 연속 소수", "C, D"]
  ],
  keywordNote: "“균등하게 나눈다”는 말이 공정해 보이지만, 범위가 여러 자릿수면 선형 균등은 큰 값 쪽에만 몰립니다. 자릿수가 다르면 로그 스케일입니다.",
  whyWrong: "<p>A의 “범위 전체를 균등하게 나눈다”가 공정하게 들려서 고르기 쉽습니다. 하지만 <b>숫자 크기로 균등</b>하면 자릿수로는 전혀 균등하지 않습니다.</p><pre><code>범위 0.00001 ~ 0.1 에서 무작위 후보 100개를 뽑으면\n\n          구간                 선형 스케일    로그 스케일\n0.00001 ~ 0.0001  (10⁻⁵~10⁻⁴)   약 0.1개       25개\n0.0001  ~ 0.001   (10⁻⁴~10⁻³)   약 1개         25개\n0.001   ~ 0.01    (10⁻³~10⁻²)   약 9개         25개\n0.01    ~ 0.1     (10⁻²~10⁻¹)   약 90개        25개</code></pre><p>선형이면 후보의 90%가 0.01~0.1에 몰리고, 학습률로 흔히 좋은 값인 0.0001~0.001 근처는 거의 시도되지 않습니다. 학습률은 “0.001 vs 0.002”보다 “0.001 vs 0.01”(자릿수)의 차이가 결과를 좌우하므로, 자릿수 단위로 균등하게 봐야 합니다.</p>",
  whyRight: "<p>Agent Platform 하이퍼파라미터 튜닝은 파라미터마다 <mark>스케일 유형</mark>을 지정합니다.</p><pre><code>parameter_spec = {\n  \"learning_rate\": hpt.DoubleParameterSpec(\n      min=1e-5, max=1e-1, scale=\"log\"),      # UNIT_LOG_SCALE\n  \"batch_size\": hpt.DiscreteParameterSpec(\n      values=[32, 64, 128], scale=\"linear\"),\n  \"num_layers\": hpt.IntegerParameterSpec(min=2, max=8, scale=\"linear\"),\n}</code></pre><pre><code>스케일 유형        쓰는 곳\nUNIT_LINEAR_SCALE  범위가 한 자릿수 안(드롭아웃 0.1~0.5, 층 수 2~8)\nUNIT_LOG_SCALE     여러 자릿수(학습률, L1·L2 정규화 강도)\nUNIT_REVERSE_LOG   1에 가까운 쪽을 촘촘히(모멘텀 0.9~0.999)</code></pre>",
  others: {
    C: "0.05~0.1로 좁히면 유망할 수 있는 작은 학습률 영역을 처음부터 버립니다. 범위를 좁히는 건 탐색 결과를 보고 나서 할 일입니다.",
    D: "학습률은 0.001 같은 연속 소수입니다. 정수 파라미터(INTEGER)로 지정하면 0과 1 사이에 유효한 후보가 없습니다(층 수·트리 수 같은 값에 쓰는 유형)."
  },
  rules: [
    ["범위가 여러 자릿수(학습률·정규화 강도)", "로그 스케일(UNIT_LOG_SCALE)"],
    ["범위가 한 자릿수 안(드롭아웃·층 수)", "선형 스케일"],
    ["1에 가까운 쪽을 촘촘히(모멘텀 0.99 등)", "역로그 스케일(UNIT_REVERSE_LOG_SCALE)"],
    ["정해진 몇 개 값(배치 32·64·128)", "DISCRETE / CATEGORICAL"],
    ["탐색 전부터 범위를 좁힘·정수로 지정", "유망 영역 제외·후보 없음(오답)"]
  ],
  oneLine: "학습률처럼 0.00001~0.1처럼 여러 자릿수에 걸친 범위는 선형이 아니라 로그 스케일로 지정해 자릿수마다 균등하게 탐색한다.",
  tip: "범위의 최대/최소 비가 100배 이상이면 로그 스케일이라고 기억하세요. 일본어: 対数スケール = 로그 스케일, 線形スケール = 선형 스케일, 探索空間 = 탐색 공간, 桁 = 자릿수, 均等に区切る = 균등하게 나누다, 偏り = 치우침, 正則化の強さ = 정규화 강도, 離散的 = 이산적."
},
{
  id: 420,
  title: "여러 멤버가 생성 AI 프롬프트를 계속 개선, 어느 변경이 얼마나 효과 있었는지 모름 → 프롬프트를 버전 관리하고 고정 평가 세트로 변경 전후 점수 비교",
  added: "2026-12-10",
  tags: ["프롬프트 관리", "버전 관리", "평가 세트", "생성 AI 평가", "프롬프트 엔지니어링"],
  mine: "D",
  correct: "D",
  section: "3.2",
  freq: "high",
  freqNote: "생성 AI 평가(high 기준)와 시험 가이드 3.2(기반 모델 튜닝 검토 시점)·2.3(실험 추적)이 겹칩니다. <b>“프롬프트 = 코드처럼 버전 관리 + 고정 평가 세트로 전후 비교”</b>를 가져가면 됩니다.",
  question: {
    en: "生成 AI アプリケーションで使うプロンプトを、複数のメンバーが継続的に改善しています。どの変更がどれだけ品質に効いたのかが分からなくなってきました。最も適した進め方はどれですか。",
    ko: "생성 AI 애플리케이션에서 사용하는 프롬프트를 여러 멤버가 지속적으로 개선하고 있습니다. 어느 변경이 얼마나 품질에 효과가 있었는지 알 수 없게 되었습니다. 가장 적합한 진행 방식은 무엇입니까?"
  },
  options: {
    A: { en: "各メンバーが良いと感じた変更を、レビューを挟まずその都度本番のプロンプトへ直接反映していく", ko: "각 멤버가 좋다고 느낀 변경을, 리뷰를 거치지 않고 그때그때 프로덕션 프롬프트에 직접 반영해 간다" },
    B: { en: "プロンプトの文字数が増えるほど品質が上がるとみなし、指示を追加し続ける", ko: "프롬프트 글자 수가 늘어날수록 품질이 오른다고 간주하고, 지시를 계속 추가한다" },
    C: { en: "変更のたびにモデルをファインチューニングし直して品質を確認する", ko: "변경할 때마다 모델을 다시 파인 튜닝해 품질을 확인한다" },
    D: { en: "プロンプトをバージョン管理し、固定の評価セットで変更前後のスコアを比較する", ko: "프롬프트를 버전 관리하고, 고정된 평가 세트로 변경 전후의 점수를 비교한다" }
  },
  explanation: {
    A: { en: "変更の効果が測定されず、品質が下がる変更も混入して原因の特定が困難になります。", ko: "변경 효과가 측정되지 않고, 품질이 떨어지는 변경도 섞여 원인 특정이 어려워집니다." },
    B: { en: "指示が増えても品質が上がるとは限らず、矛盾する指示によってかえって悪化することもあります。", ko: "지시가 늘어도 품질이 오른다고 할 수 없으며, 모순되는 지시로 오히려 악화되기도 합니다." },
    C: { en: "プロンプトの改善を確認するのに再学習は不要で、時間とコストの面で見合いません。", ko: "프롬프트 개선을 확인하는 데 재학습은 불필요하며, 시간과 비용 면에서 맞지 않습니다." },
    D: { en: "正解です。プロンプトをコードと同様に管理し、同一の評価基準で比較することで変更の効果を定量的に判断できます。", ko: "정답입니다. 프롬프트를 코드와 마찬가지로 관리하고, 동일한 평가 기준으로 비교함으로써 변경 효과를 정량적으로 판단할 수 있습니다." }
  },
  explanationAll: {
    en: "プロンプトはアプリケーションの挙動を決める重要な資産であり、コードと同様にバージョン管理するのが適切です。そのうえで、代表的な入力と評価観点を定めた固定の評価セットに対して変更前後のスコアを比較すれば、どの変更がどれだけ効いたのかを定量的に判断できます。感覚に基づく直接反映は、品質を下げる変更の混入と原因特定の困難を招きます。",
    ko: "프롬프트는 애플리케이션의 동작을 결정하는 중요한 자산이며, 코드와 마찬가지로 버전 관리하는 것이 적절합니다. 그 위에서, 대표적인 입력과 평가 관점을 정한 고정 평가 세트에 대해 변경 전후의 점수를 비교하면, 어느 변경이 얼마나 효과가 있었는지를 정량적으로 판단할 수 있습니다. 감각에 기반한 직접 반영은 품질을 떨어뜨리는 변경의 혼입과 원인 특정의 어려움을 초래합니다."
  },
  refs: [],
  keywords: [
    ["どの変更がどれだけ品質に効いたのか", "변경별 효과를 정량 측정해야 함", "A(감으로 반영)"],
    ["バージョン管理", "어느 버전이 언제 바뀌었나 추적·롤백", "D 정답"],
    ["固定の評価セットで変更前後のスコア", "같은 잣대로 전후 비교", "D 정답"],
    ["文字数 / ファインチューニングし直して", "길이 ≠ 품질 / 프롬프트 확인에 재학습 불필요", "B, C"]
  ],
  keywordNote: "4세트 Q12(모델 비교는 고정 평가 데이터셋)의 프롬프트 버전입니다. 대상이 모델이든 프롬프트든 “버전 관리 + 같은 잣대로 비교”가 답입니다.",
  whyWrong: "",
  whyRight: "<p>프롬프트는 앱 동작을 결정하는 자산이므로 <mark>코드처럼 버전 관리</mark>하고, 효과는 <mark>고정 평가 세트</mark>로 잽니다.</p><pre><code>① 프롬프트를 Git(또는 Agent Platform의 프롬프트 관리)에 버전으로 저장\n② 고정 평가 세트: 대표 입력 수십~수백 건 + 평가 관점(정확성·형식·어조 등)\n③ 변경 v12 → v13: 같은 평가 세트로 두 버전 실행\n④ Gen AI evaluation service(자동 지표·LLM-as-a-Judge)로 점수 비교\n⑤ 점수가 오르면 리뷰 후 반영, 내려가면 폐기(언제든 이전 버전으로 롤백)</code></pre><p>이렇게 하면 “v13의 이 문장이 정확성 +5%”처럼 변경 단위 효과를 알 수 있고, 여러 명이 동시에 고쳐도 누가 무엇을 바꿨는지 추적됩니다.</p>",
  others: {
    A: "감으로 바로 프로덕션에 반영하면 효과를 잴 수 없고, 품질을 떨어뜨리는 변경도 섞여 원인을 찾을 수 없습니다.",
    B: "지시가 길다고 품질이 오르지 않습니다. 서로 모순되는 지시가 쌓이면 오히려 나빠집니다.",
    C: "프롬프트 변경을 확인하는 데 모델 재학습은 필요 없습니다. 시간·비용만 크고, 효과가 프롬프트 때문인지 튜닝 때문인지도 섞입니다."
  },
  rules: [
    ["여러 명이 프롬프트를 개선, 효과를 모름", "프롬프트 버전 관리 + 고정 평가 세트로 전후 점수 비교"],
    ["여러 모델을 비교", "고정 평가 데이터셋(4세트 Q12)"],
    ["생성 결과 자동 채점(참조 답변 부족)", "LLM-as-a-Judge(Gen AI evaluation service)"],
    ["감으로 직접 반영·지시 계속 추가·매번 재학습", "측정 불가·악화·과대 비용(오답)"]
  ],
  oneLine: "여러 명이 프롬프트를 계속 고치며 효과를 모를 때는, 프롬프트를 코드처럼 버전 관리하고 고정 평가 세트로 변경 전후 점수를 비교한다.",
  tip: "모델이든 프롬프트든 “比較”가 목적이면 “バージョン管理 + 固定の評価セット”입니다. 일본어: バージョン管理 = 버전 관리, 評価セット = 평가 세트, 変更前後 = 변경 전후, 定量的 = 정량적, 評価観点 = 평가 관점, 資産 = 자산, 矛盾する指示 = 모순되는 지시."
},
{
  id: 421,
  title: "Gemini 어시스턴트가 Cloud Run 사내 시스템의 계속 바뀌는 재고 데이터를 참조 → 재고 조회 함수를 도구로 정의해 모델이 필요할 때 호출(함수 호출)",
  added: "2026-12-10",
  tags: ["Gemini", "함수 호출", "도구", "Cloud Run", "실시간 데이터", "에이전트"],
  mine: "C",
  correct: "C",
  section: "3.2",
  freq: "high",
  freqNote: "생성 AI 앱 설계(high 기준)의 핵심 기능입니다. <b>“실행 시점에 변하는 외부 데이터·시스템 → 함수 호출(도구), 정적 문서 지식 → RAG, 공개 최신 정보 → Google 검색 그라운딩”</b>을 가져가면 됩니다.",
  question: {
    en: "Gemini を使った生成 AI アシスタントに、Cloud Run で稼働する社内システムの在庫データを参照して回答させたいと考えています。在庫は常に変動するため、事前にモデルへ埋め込むことはできません。最も適した実装はどれですか。",
    ko: "Gemini를 사용한 생성 AI 어시스턴트가, Cloud Run에서 가동하는 사내 시스템의 재고 데이터를 참조해 답변하게 하고 싶습니다. 재고는 항상 변동하므로, 사전에 모델에 넣어 둘 수는 없습니다. 가장 적합한 구현은 무엇입니까?"
  },
  options: {
    A: { en: "1 日 1 回、全在庫データをプロンプトに埋め込んだうえで質問を送信する", ko: "하루 1회, 전체 재고 데이터를 프롬프트에 넣은 다음 질문을 전송한다" },
    B: { en: "在庫データの履歴でモデルを定期的にファインチューニングして知識を更新する", ko: "재고 데이터 이력으로 모델을 정기적으로 파인 튜닝해 지식을 갱신한다" },
    C: { en: "在庫照会の関数をツールとして定義し、モデルに必要に応じて呼び出させる", ko: "재고 조회 함수를 도구로 정의하고, 모델이 필요에 따라 호출하게 한다" },
    D: { en: "在庫が変わるたびにモデルのシステム指示を書き換えて最新の値を反映する", ko: "재고가 바뀔 때마다 모델의 시스템 지시를 고쳐 써서 최신 값을 반영한다" }
  },
  explanation: {
    A: { en: "データ量とトークン数の面で現実的でなく、1 日 1 回の更新では常に変動する在庫に追随できません。", ko: "데이터 양과 토큰 수 면에서 현실적이지 않고, 하루 1회 갱신으로는 항상 변동하는 재고를 따라갈 수 없습니다." },
    B: { en: "再学習の間隔だけ情報が古くなり、常に変動するデータをリアルタイムに反映する手段になりません。", ko: "재학습 간격만큼 정보가 오래되어, 항상 변동하는 데이터를 실시간으로 반영하는 수단이 되지 않습니다." },
    C: { en: "正解です。モデルが必要と判断したときに外部の関数を呼び出し、その結果を踏まえて回答を生成できます。", ko: "정답입니다. 모델이 필요하다고 판단했을 때 외부 함수를 호출하고, 그 결과를 바탕으로 답변을 생성할 수 있습니다." },
    D: { en: "変動のたびに設定を書き換える運用は現実的でなく、規模の面でも破綻します。", ko: "변동할 때마다 설정을 고쳐 쓰는 운용은 현실적이지 않고, 규모 면에서도 파탄 납니다." }
  },
  explanationAll: {
    en: "実行時に変動する外部データを参照させたい場合は、関数をツールとして定義してモデルに呼び出させる方式が適します。モデルは質問に応じて必要な関数と引数を判断し、アプリケーション側がその関数を実行して結果を返すと、モデルはそれを踏まえた回答を生成します。Gemini では関数の宣言をツールとして渡すことでこの流れを実現でき、実際の呼び出し先には Cloud Run や Cloud Run functions で公開した社内 API を使えます。ファインチューニングやプロンプトへの埋め込みは、リアルタイムに変動するデータの反映手段にはなりません。",
    ko: "실행 시점에 변동하는 외부 데이터를 참조하게 하고 싶은 경우에는, 함수를 도구로 정의해 모델이 호출하게 하는 방식이 적합합니다. 모델은 질문에 따라 필요한 함수와 인수를 판단하고, 애플리케이션 쪽이 그 함수를 실행해 결과를 돌려주면, 모델은 그것을 바탕으로 한 답변을 생성합니다. Gemini에서는 함수 선언을 도구로 전달함으로써 이 흐름을 실현할 수 있고, 실제 호출 대상으로는 Cloud Run이나 Cloud Run functions로 공개한 사내 API를 사용할 수 있습니다. 파인 튜닝이나 프롬프트에의 삽입은 실시간으로 변동하는 데이터의 반영 수단이 되지 않습니다."
  },
  refs: [],
  keywords: [
    ["在庫は常に変動", "질문하는 순간의 값이 필요 = 실행 시점 조회", "A, B, D(미리 넣는 방식)"],
    ["Cloud Run で稼働する社内システム", "이미 API가 있음 → 그걸 호출하면 됨", "—"],
    ["関数をツールとして定義…呼び出させる", "함수 호출(function calling)", "C 정답"]
  ],
  keywordNote: "“常に変動 / 事前に埋め込めない”가 나오면 모델에 지식을 넣는 방식(튜닝·프롬프트·시스템 지시)은 모두 탈락이고, 실행 시점에 가져오는 함수 호출이 답입니다.",
  whyWrong: "",
  whyRight: "<p><mark>함수 호출(function calling)</mark>은 모델이 “이 질문엔 이 함수가 필요하다”고 판단해 <b>함수 이름과 인수를 반환</b>하고, 앱이 실제로 실행해 결과를 돌려주는 방식입니다. 모델이 직접 API를 부르는 게 아니라 앱이 실행합니다.</p><pre><code>① 앱 → Gemini: 질문 + 도구 선언\n     tools=[get_stock(product_id: string) \"재고 수량 조회\"]\n② Gemini → 앱: function_call: get_stock(product_id=\"A-123\")\n③ 앱 → Cloud Run 사내 API 호출 → {\"stock\": 42}\n④ 앱 → Gemini: function_response {\"stock\": 42}\n⑤ Gemini → 사용자: “A-123은 현재 42개 남아 있습니다.”</code></pre><p>외부 지식 연결 방식 비교:</p><pre><code>계속 변하는 값·업무 시스템 조작(재고·주문)   함수 호출 ← 이 문제\n사내 문서(정적 지식)                         RAG\n공개 최신 정보(뉴스)                          Google 검색 그라운딩(3세트 Q2)\n형식·어조·스타일                              시스템 지시·튜닝</code></pre>",
  others: {
    A: "전체 재고를 매번 프롬프트에 넣으면 토큰 수가 너무 크고, 하루 1회 갱신이라 그 사이 바뀐 재고를 반영하지 못합니다.",
    B: "파인 튜닝은 형식·스타일을 가르치는 것이지 변하는 사실을 넣는 수단이 아닙니다. 재학습 간격만큼 정보가 늘 낡습니다.",
    D: "시스템 지시(4세트 Q6)는 동작 방침용입니다. 재고가 바뀔 때마다 고쳐 쓰는 건 비현실적이고 규모가 커지면 파탄 납니다."
  },
  rules: [
    ["실행 시점에 변하는 데이터·사내 시스템 조회·조작", "함수 호출(도구 선언 → 앱이 실행 → 결과 반환)"],
    ["사내 문서 지식", "RAG"],
    ["공개 최신 정보", "Google 검색 그라운딩(3세트 Q2)"],
    ["모든 요청 공통 방침", "시스템 지시(4세트 Q6)"],
    ["변하는 값을 프롬프트·튜닝·시스템 지시에 넣음", "낡음·토큰 과다·운용 파탄(오답)"]
  ],
  oneLine: "Gemini가 계속 변하는 사내 시스템 데이터(재고)를 참조해야 하면, 조회 함수를 도구로 선언하고 모델이 필요할 때 호출하게 하는 함수 호출을 쓴다(앱이 Cloud Run API를 실행해 결과를 돌려줌).",
  tip: "“常に変動 / リアルタイム / 社内システム”이면 関数呼び出し(ツール)입니다. 일본어: ツール = 도구, 関数呼び出し = 함수 호출(공식 표기 확인 필요, 문제집은 関数をツールとして定義), 在庫照会 = 재고 조회, 引数 = 인수, 宣言 = 선언, 追随 = 따라감."
},
{
  id: 422,
  title: "데이터 병렬 분산 학습에서 복제본 4배 → 실효 배치 4배, 같은 학습률이면 수렴 느림 → 배치 증가에 맞춰 학습률을 올리고 워밍업 병용",
  added: "2026-12-10",
  tags: ["분산 학습", "데이터 병렬", "실효 배치 크기", "학습률 스케일링", "워밍업", "워커 풀"],
  mine: "A",
  correct: "A",
  section: "3.3",
  freq: "mid",
  freqNote: "시험 가이드 3.3(데이터 병렬 분산 학습)의 세부 조정 문제입니다. <b>“워커↑ → 실효 배치↑ → 스텝 수↓ → 학습률↑(선형 스케일링) + 워밍업”</b>을 가져가면 됩니다.",
  question: {
    en: "Agent Platform のカスタム トレーニングによる分散トレーニングで、ワーカー プールのレプリカ数を 4 倍に増やしたところ、実効バッチ サイズも 4 倍になりました。同じ学習率のまま学習させると収束が遅く、精度も出ません。最初に検討すべき調整はどれですか。",
    ko: "Agent Platform 커스텀 트레이닝을 통한 분산 트레이닝에서, 워커 풀의 복제본 수를 4배로 늘렸더니 실효 배치 크기도 4배가 되었습니다. 같은 학습률 그대로 학습시키면 수렴이 느리고 정확도도 나오지 않습니다. 가장 먼저 검토해야 할 조정은 무엇입니까?"
  },
  options: {
    A: { en: "実効バッチ サイズの増加に合わせて学習率を引き上げ、ウォームアップを併用する", ko: "실효 배치 크기 증가에 맞춰 학습률을 올리고, 워밍업을 병용한다" },
    B: { en: "学習率をさらに引き下げ、更新をより慎重に行うようにする", ko: "학습률을 더 낮춰, 갱신을 더 신중하게 하도록 한다" },
    C: { en: "ワーカー数を元の 1 台に戻し、分散トレーニングの利用をやめる", ko: "워커 수를 원래 1대로 되돌리고, 분산 트레이닝 이용을 그만둔다" },
    D: { en: "モデルのパラメータ数もワーカー数と同じ 4 倍に増やし、学習の容量をバッチに合わせる", ko: "모델 파라미터 수도 워커 수와 같은 4배로 늘려, 학습 용량을 배치에 맞춘다" }
  },
  explanation: {
    A: { en: "正解です。バッチが大きくなるとステップ数が減るため、1 ステップあたりの更新量を増やす調整が必要になります。", ko: "정답입니다. 배치가 커지면 스텝 수가 줄기 때문에, 1스텝당 갱신량을 늘리는 조정이 필요해집니다." },
    B: { en: "大きなバッチではステップ数が減るため、学習率を下げるとさらに学習が進まなくなります。", ko: "큰 배치에서는 스텝 수가 줄기 때문에, 학습률을 낮추면 학습이 더 진행되지 않게 됩니다." },
    C: { en: "スケールさせるという目的を放棄することになり、調整の検討として適切ではありません。", ko: "스케일시킨다는 목적을 포기하게 되어, 조정 검토로서 적절하지 않습니다." },
    D: { en: "バッチ サイズとモデルの大きさは別の問題であり、収束が遅い原因への対処になりません。", ko: "배치 크기와 모델 크기는 별개의 문제이며, 수렴이 느린 원인에 대한 대처가 되지 않습니다." }
  },
  explanationAll: {
    en: "データ並列でワーカーを増やすと実効バッチ サイズが大きくなり、同じエポック数でのパラメータ更新回数が減ります。そのため学習率を据え置くと学習が進みにくくなり、バッチ サイズの増加に応じて学習率を引き上げるのが基本の調整です。ただし急に大きな学習率を適用すると初期に不安定になるため、ウォームアップを併用します。",
    ko: "데이터 병렬로 워커를 늘리면 실효 배치 크기가 커져, 같은 에포크 수에서의 파라미터 갱신 횟수가 줄어듭니다. 그 때문에 학습률을 그대로 두면 학습이 잘 진행되지 않으며, 배치 크기 증가에 따라 학습률을 올리는 것이 기본 조정입니다. 다만 갑자기 큰 학습률을 적용하면 초기에 불안정해지므로, 워밍업을 병용합니다."
  },
  refs: [],
  keywords: [
    ["レプリカ数を 4 倍 / 実効バッチ サイズも 4 倍", "데이터 병렬 = 워커마다 배치 → 합계 배치↑", "—"],
    ["同じ学習率のまま…収束が遅く", "1에포크 갱신 횟수가 ¼로 줄었는데 보폭은 그대로", "B(더 낮춤 = 악화)"],
    ["学習率を引き上げ、ウォームアップを併用", "선형 스케일링 규칙 + 초기 안정화", "A 정답"],
    ["元の 1 台 / パラメータ数も 4 倍", "목적 포기 / 무관", "C, D"]
  ],
  keywordNote: "배치 4배 = 같은 데이터를 보는 동안 갱신 횟수 ¼. 갱신 한 번의 보폭(학습률)을 키워야 같은 거리를 갑니다. 갑자기 키우면 초기 발산 → 워밍업.",
  whyWrong: "",
  whyRight: "<p>데이터 병렬에서는 워커마다 배치를 처리하고 기울기를 평균하므로 <mark>실효 배치 = 워커당 배치 × 워커 수</mark>가 됩니다.</p><pre><code>                워커 1대        워커 4대\n실효 배치        256             1,024\n1에포크 스텝 수   4,000           1,000   ← 갱신 횟수 ¼\n학습률 그대로     0.1             0.1     → 같은 에포크에서 ¼만큼만 이동 → 수렴 느림\n선형 스케일링     0.1             0.4     ← 배치 k배면 학습률도 약 k배\n워밍업           —               처음 몇 에포크 동안 0 → 0.4로 서서히</code></pre><p>큰 배치는 기울기 추정의 잡음이 작아서 더 큰 보폭을 견딜 수 있지만, 학습 초반 무작위 가중치에서 갑자기 큰 학습률을 쓰면 발산합니다. 그래서 <mark>학습률 상향 + 워밍업</mark>이 짝입니다(3세트 Q17의 워밍업 + 감쇠와 같은 장치).</p>",
  others: {
    B: "스텝 수가 이미 ¼로 줄었는데 보폭까지 줄이면 학습이 더 안 됩니다. 반대 방향입니다.",
    C: "분산 학습을 그만두는 건 스케일한다는 목적 자체를 포기하는 것이지 조정이 아닙니다.",
    D: "배치 크기와 모델 크기는 별개입니다. 모델을 키워도 갱신 횟수 감소 문제는 그대로입니다."
  },
  rules: [
    ["데이터 병렬로 워커↑ → 실효 배치↑ → 수렴 느림", "학습률 상향(선형 스케일링) + 워밍업"],
    ["학습 초기에만 발산", "워밍업 + 감쇠(3세트 Q17)"],
    ["노드를 늘려도 처리량 정체 + 기울기 집계 통신 병목", "Reduction Server(2세트 Q17)"],
    ["워커 n배 = 속도 n배라고 가정", "스케일 효율 실측(2세트 Q25)"],
    ["학습률 더 낮춤·분산 중단·모델 확대", "악화·목적 포기·무관(오답)"]
  ],
  oneLine: "데이터 병렬로 워커를 늘려 실효 배치가 커지면 1에포크 갱신 횟수가 줄므로, 배치 증가에 맞춰 학습률을 올리고(선형 스케일링) 초기 불안정을 막기 위해 워밍업을 병용한다.",
  tip: "배치 ×k → 학습률 ×k(+ 워밍업)로 외우세요. 일본어: 実効バッチ サイズ = 실효 배치 크기, レプリカ数 = 복제본 수, ワーカー プール = 워커 풀, ウォームアップ = 워밍업, 収束 = 수렴, 据え置く = 그대로 두다, 更新回数 = 갱신 횟수, データ並列 = 데이터 병렬."
},
{
  id: 423,
  title: "80억 파라미터 모델을 32비트로 학습할 때 가속기 메모리 견적 → 가중치 + 기울기 + 옵티마이저 상태 + 중간 활성화를 합산",
  added: "2026-12-10",
  guess: true,
  tags: ["가속기 메모리", "학습 메모리 견적", "옵티마이저 상태", "활성화", "Adam", "하드웨어 선택"],
  mine: "A",
  correct: "A",
  section: "3.3",
  freq: "high",
  freqNote: "시험 가이드 3.3(학습용 하드웨어 선택)으로 high 기준(학습 하드웨어 선택)에 해당합니다. <b>“학습 메모리 = 가중치 + 기울기 + 옵티마이저 상태(Adam은 2배) + 활성화(배치에 비례), 추론은 가중치 중심”</b>을 가져가면 됩니다.",
  question: {
    en: "ML エンジニアが、80 億パラメータのモデルを 32 ビット浮動小数点でトレーニングする際に必要なアクセラレータ メモリを見積もっています。見積もりで考慮すべき要素として最も適切なものはどれですか。",
    ko: "ML 엔지니어가 80억 파라미터 모델을 32비트 부동소수점으로 트레이닝할 때 필요한 가속기 메모리를 견적하고 있습니다. 견적에서 고려해야 할 요소로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "モデルの重みに加えて、勾配、最適化器の状態、および中間の活性化を合算する", ko: "모델의 가중치에 더해, 기울기, 최적화기의 상태, 그리고 중간 활성화를 합산한다" },
    B: { en: "モデルの重みのサイズだけを計算すれば、必要なメモリ量として十分である", ko: "모델 가중치 크기만 계산하면, 필요한 메모리 양으로 충분하다" },
    C: { en: "トレーニング データセット全体のファイル サイズをそのまま必要メモリとする", ko: "트레이닝 데이터셋 전체의 파일 크기를 그대로 필요 메모리로 한다" },
    D: { en: "1 エポックあたりの実行時間から、必要なメモリ量を比例計算して求める", ko: "1에포크당 실행 시간으로부터, 필요한 메모리 양을 비례 계산해 구한다" }
  },
  explanation: {
    A: { en: "正解です。トレーニング時には重み以外にも複数の大きなテンソルがメモリ上に保持されるため、それらをすべて考慮する必要があります。", ko: "정답입니다. 트레이닝 시에는 가중치 이외에도 여러 큰 텐서가 메모리 위에 유지되므로, 그것들을 모두 고려할 필요가 있습니다." },
    B: { en: "推論時と異なり、トレーニングでは勾配や最適化器の状態が重みと同等以上のメモリを占めます。", ko: "추론 시와 달리, 트레이닝에서는 기울기나 최적화기의 상태가 가중치와 동등 이상의 메모리를 차지합니다." },
    C: { en: "データは逐次読み込まれるため、データセット全体をメモリに載せる必要はありません。", ko: "데이터는 순차적으로 읽히므로, 데이터셋 전체를 메모리에 올릴 필요는 없습니다." },
    D: { en: "実行時間とメモリ使用量の間に単純な比例関係はなく、見積もりの根拠になりません。", ko: "실행 시간과 메모리 사용량 사이에 단순한 비례 관계는 없으며, 견적의 근거가 되지 않습니다." }
  },
  explanationAll: {
    en: "トレーニング時のメモリ使用量は、モデルの重みだけでは決まりません。各パラメータに対する勾配、最適化器が保持する状態（Adam であれば 1 次と 2 次のモーメント）、および逆伝播のために保持される中間の活性化が加わり、合計は重みの数倍に達します。活性化の量はバッチ サイズにも比例するため、バッチ サイズの調整がメモリ不足への第一の対処になります。",
    ko: "트레이닝 시의 메모리 사용량은 모델 가중치만으로 결정되지 않습니다. 각 파라미터에 대한 기울기, 최적화기가 유지하는 상태(Adam이라면 1차와 2차 모멘트), 그리고 역전파를 위해 유지되는 중간 활성화가 더해져, 합계는 가중치의 몇 배에 달합니다. 활성화 양은 배치 크기에도 비례하므로, 배치 크기 조정이 메모리 부족에 대한 첫 번째 대처가 됩니다."
  },
  refs: [],
  concepts: "<p><b>학습 중 가속기 메모리에 올라가는 것 4가지</b> (80억 파라미터 × 32비트 = 4바이트 기준)</p><div class=\"tbl\"><table><thead><tr><th>항목</th><th>무엇인가</th><th>크기 (Adam)</th></tr></thead><tbody><tr><td>가중치</td><td>모델 자체</td><td>8B × 4B = <b>32GB</b></td></tr><tr><td>기울기</td><td>파라미터마다 “어느 방향으로 고칠지”</td><td>가중치와 같음 = <b>32GB</b></td></tr><tr><td>옵티마이저 상태</td><td>Adam은 파라미터마다 1차·2차 모멘트(이동 평균) 2개를 기억</td><td>가중치 × 2 = <b>64GB</b></td></tr><tr><td>활성화</td><td>순전파 때 각 층의 중간 결과(역전파에서 다시 씀)</td><td><b>배치 크기·시퀀스 길이에 비례</b>(수십 GB 이상도)</td></tr><tr><td colspan=\"2\"><b>합계</b></td><td><b>128GB + 활성화</b> = 가중치의 4배 이상 → GPU 1장(80GB)에 안 들어감</td></tr></tbody></table></div><p>추론은 가중치(+ 작은 활성화·KV 캐시)만이라 32GB 정도면 됩니다. 그래서 “가중치만 계산”(B)은 추론 기준입니다.</p><p>줄이는 방법: 배치 축소(활성화↓, 첫 대처) → 혼합 정밀도(16비트로 절반, 3세트 Q18) → 활성화 재계산(gradient checkpointing) → 옵티마이저 상태를 여러 장에 나누기(ZeRO·FSDP) → 모델 병렬 → 파라미터 효율 튜닝(LoRA: 학습할 파라미터 자체를 줄임, 3세트 Q22).</p>",
  keywords: [
    ["80 億パラメータ…32 ビット", "가중치만 8B × 4바이트 = 32GB", "—"],
    ["トレーニングする際", "추론과 달리 기울기·옵티마이저 상태·활성화가 추가", "B(가중치만 = 추론 기준)"],
    ["勾配、最適化器の状態、中間の活性化", "학습 메모리 4요소 합산", "A 정답"],
    ["データセット全体 / 実行時間から比例", "데이터는 순차 로딩 / 시간과 메모리는 무관", "C, D"]
  ],
  keywordNote: "“トレーニング”이 핵심입니다. 학습은 가중치 외에 기울기(1배)·Adam 상태(2배)·활성화(배치 비례)가 붙어 가중치의 4배 이상이 됩니다.",
  whyWrong: "",
  whyRight: "<pre><code>80억 파라미터 × 4바이트(fp32)\n  가중치                 32GB\n+ 기울기                 32GB   (파라미터마다 1개)\n+ Adam 상태(m, v)        64GB   (파라미터마다 2개)\n+ 활성화                 배치 크기·시퀀스 길이에 비례\n= 128GB + α  → 가중치의 4배 이상</code></pre><p>그래서 학습 하드웨어를 고를 때는 가중치 크기가 아니라 이 합계로 판단합니다. 견적이 장치 메모리를 넘으면 ① 배치 축소(활성화↓) ② <mark>혼합 정밀도</mark>(bf16, 3세트 Q18) ③ 활성화 재계산 ④ 옵티마이저 상태·기울기 샤딩(ZeRO·FSDP) ⑤ 모델 병렬 순으로 검토합니다.</p>",
  others: {
    B: "가중치만 계산하는 건 추론 기준입니다. 학습에서는 기울기와 옵티마이저 상태가 가중치와 같거나 그 이상을 차지합니다.",
    C: "데이터는 배치 단위로 순차 로딩(tf.data 스트리밍, 1세트 Q17)되므로 데이터셋 전체를 메모리에 올리지 않습니다.",
    D: "실행 시간과 메모리 사용량은 비례하지 않습니다(작은 모델을 오래 돌릴 수도, 큰 모델을 짧게 돌릴 수도 있음)."
  },
  rules: [
    ["학습 메모리 견적", "가중치 + 기울기 + 옵티마이저 상태(Adam 2배) + 활성화(배치 비례)"],
    ["추론 메모리 견적", "가중치 중심(+ KV 캐시·작은 활성화)"],
    ["견적이 장치 메모리 초과(첫 대처)", "배치 축소 → 혼합 정밀도 → 활성화 재계산"],
    ["그래도 안 들어감", "ZeRO·FSDP 샤딩 → 모델 병렬(1세트 Q18)"],
    ["가중치만·데이터셋 크기·실행 시간 비례", "추론 기준·순차 로딩·무관(오답)"]
  ],
  oneLine: "모델 학습의 가속기 메모리는 가중치만이 아니라 기울기·옵티마이저 상태(Adam은 가중치의 2배)·중간 활성화(배치 크기에 비례)를 합산해 견적한다(fp32 80억 파라미터면 128GB + 활성화).",
  tip: "Adam + fp32 학습 = 파라미터당 16바이트(가중치 4 + 기울기 4 + Adam 8) + 활성화. 일본어: 最適化器の状態 = 옵티마이저 상태, 勾配 = 기울기, 中間の活性化 = 중간 활성화, モーメント = 모멘트, 見積もり = 견적, 浮動小数点 = 부동소수점, 逆伝播 = 역전파."
},
{
  id: 424,
  title: "1조 행 로그에서 학습 데이터 샘플링 방침 2개 → 목적 변수 분포가 치우치면 층화 샘플링 + 샘플이 프로덕션 모집단을 대표하는지 검증",
  added: "2026-12-10",
  tags: ["샘플링", "층화 샘플링", "모집단 대표성", "대규모 데이터", "다중 선택"],
  mine: "AD",
  correct: "AD",
  section: "3.2",
  freq: "mid",
  freqNote: "시험 가이드 3.2(학습 데이터 정리)의 ML 기초입니다. <b>“샘플링 = 무작위 기본 + 불균형이면 층화 + 대표성 검증, 앞부분만·목적 변수로 선별은 편향”</b>을 가져가면 됩니다.",
  question: {
    en: "1 兆行のログから ML のトレーニング データを作ります。全件を使うと処理時間とコストが見合いません。適切なサンプリングの方針として適切なものを 2 つ選んでください。",
    ko: "1조 행의 로그로부터 ML 트레이닝 데이터를 만듭니다. 전체를 사용하면 처리 시간과 비용이 맞지 않습니다. 적절한 샘플링 방침으로 적절한 것을 2개 고르십시오."
  },
  options: {
    A: { en: "目的変数の分布が偏っている場合は、層化サンプリングで各クラスの抽出比率を制御して事例数を確保する", ko: "목적 변수의 분포가 치우쳐 있는 경우에는, 층화 샘플링으로 각 클래스의 추출 비율을 제어해 사례 수를 확보한다" },
    B: { en: "処理を軽くするため、先頭から連続する 1 億行だけを取り出して使う", ko: "처리를 가볍게 하기 위해, 앞에서부터 연속하는 1억 행만 꺼내 사용한다" },
    C: { en: "目的変数の値が最も大きい上位の行だけを選んでトレーニング データとする", ko: "목적 변수의 값이 가장 큰 상위 행만 골라 트레이닝 데이터로 한다" },
    D: { en: "サンプリング後のデータが、本番で扱う母集団の性質を代表しているかを検証する", ko: "샘플링 후의 데이터가, 프로덕션에서 다루는 모집단의 성질을 대표하는지를 검증한다" },
    E: { en: "サンプリングは行わず、全件を使うことで必ず最良の精度が得られると考える", ko: "샘플링은 하지 않고, 전체를 사용함으로써 반드시 최선의 정확도를 얻을 수 있다고 생각한다" }
  },
  explanation: {
    A: { en: "正解です。単純無作為抽出では少数派クラスの事例が乏しくなるため、層化して比率を制御するのが有効です。", ko: "정답입니다. 단순 무작위 추출에서는 소수파 클래스의 사례가 부족해지므로, 층화해서 비율을 제어하는 것이 유효합니다." },
    B: { en: "特定の期間や特定の性質を持つ行に偏る恐れが強く、母集団を代表しません。", ko: "특정 기간이나 특정 성질을 가진 행에 치우칠 우려가 강해, 모집단을 대표하지 않습니다." },
    C: { en: "目的変数に基づく選別は分布を大きく歪め、モデルが実運用の入力に対応できなくなります。", ko: "목적 변수에 기반한 선별은 분포를 크게 왜곡해, 모델이 실제 운용의 입력에 대응할 수 없게 됩니다." },
    D: { en: "正解です。抽出の方法によっては偏りが混入するため、元の分布との一致を確認する必要があります。", ko: "정답입니다. 추출 방법에 따라서는 편향이 섞이므로, 원래 분포와의 일치를 확인할 필요가 있습니다." },
    E: { en: "データ量を増やしても精度の向上は逓減し、コストと処理時間が見合わなくなる点が本問の前提です。", ko: "데이터 양을 늘려도 정확도 향상은 체감하며, 비용과 처리 시간이 맞지 않게 된다는 점이 이 문제의 전제입니다." }
  },
  explanationAll: {
    en: "大規模データからのサンプリングでは、抽出したデータが母集団を代表していることが最も重要です。単純無作為抽出を基本としつつ、目的変数の分布が偏っている場合は層化サンプリングで各層の抽出比率を制御し、少数派クラスの事例数を確保します。抽出後は主要な特徴量の分布を元データと比較し、偏りが混入していないか検証します。先頭からの連続抽出や目的変数に基づく選別は、系統的な偏りを持ち込みます。",
    ko: "대규모 데이터로부터의 샘플링에서는 추출한 데이터가 모집단을 대표하는 것이 가장 중요합니다. 단순 무작위 추출을 기본으로 하면서, 목적 변수의 분포가 치우쳐 있는 경우에는 층화 샘플링으로 각 층의 추출 비율을 제어해 소수파 클래스의 사례 수를 확보합니다. 추출 후에는 주요 특징량의 분포를 원래 데이터와 비교해, 편향이 섞이지 않았는지 검증합니다. 앞에서부터의 연속 추출이나 목적 변수에 기반한 선별은 체계적인 편향을 들여옵니다."
  },
  refs: [],
  keywords: [
    ["目的変数の分布が偏っている…層化サンプリング", "불균형 → 층(클래스)별 비율 제어로 소수 클래스 확보", "A 정답"],
    ["母集団の性質を代表しているかを検証", "샘플 분포 = 원래 분포인지 확인", "D 정답"],
    ["先頭から連続する 1 億行", "특정 기간·성질에 치우침", "B"],
    ["目的変数の値が最も大きい上位", "목적 변수로 선별 = 분포 왜곡", "C"],
    ["全件を使うことで必ず最良", "데이터 증가 효과는 체감, 전제 위반", "E"]
  ],
  keywordNote: "샘플링의 목표는 “작지만 모집단을 닮은 데이터”입니다. 방법(무작위·층화)과 확인(대표성 검증)이 정답 짝이고, 앞부분·목적 변수 기준 선별은 체계적 편향입니다.",
  whyWrong: "",
  whyRight: "<pre><code>기본          단순 무작위 추출(BigQuery: TABLESAMPLE SYSTEM / WHERE RAND() < 0.001)\n불균형이면     층화 샘플링: 클래스별로 비율을 정해 추출(A)\n                예) 사기 0.1% → 사기는 전부, 정상은 1%만 → 학습 때 가중치로 보정\n추출 후       대표성 검증: 주요 특징 분포·기간·지역 비율을 원래 데이터와 비교(D)</code></pre><p><mark>층화 샘플링</mark>은 3세트 Q20의 층화 k-겹과 같은 발상입니다. 소수 클래스를 의도적으로 늘렸다면 평가 데이터는 원래 비율을 유지하거나 확률을 보정해야 실제 성능이 왜곡되지 않습니다.</p>",
  others: {
    B: "로그의 앞 1억 행은 특정 기간(예: 가장 오래된 날짜)이나 특정 서버의 데이터에 몰릴 수 있어 모집단을 대표하지 않습니다.",
    C: "목적 변수 값으로 행을 고르면 분포가 크게 왜곡되어, 프로덕션의 일반적인 입력에 대응하지 못합니다(선택 편향).",
    E: "데이터를 늘릴수록 정확도 향상은 점점 줄고(체감), 비용·시간은 선형으로 늘어납니다. “전체를 써야 반드시 최선”은 이 문제의 전제와 모순입니다."
  },
  rules: [
    ["대규모 데이터에서 학습 데이터 축소", "단순 무작위 추출 기본"],
    ["목적 변수가 불균형", "층화 샘플링(클래스별 추출 비율 제어)"],
    ["샘플링 후", "모집단 대표성 검증(특징 분포 비교)"],
    ["소수 클래스를 의도적으로 늘림", "학습 때 가중치 보정, 평가는 원래 비율"],
    ["앞부분만·목적 변수로 선별·무조건 전체", "체계적 편향·선택 편향·비용(오답)"]
  ],
  oneLine: "대규모 로그에서 학습 데이터를 샘플링할 때는 무작위 추출을 기본으로, 목적 변수가 치우치면 층화 샘플링으로 클래스별 비율을 제어하고, 추출 후 프로덕션 모집단을 대표하는지 검증한다.",
  tip: "샘플링 다중 선택은 “방법(층화)” + “확인(대표성 검증)” 짝입니다. 일본어: 層化サンプリング = 층화 샘플링, 母集団 = 모집단, 代表 = 대표, 単純無作為抽出 = 단순 무작위 추출, 抽出比率 = 추출 비율, 系統的な偏り = 체계적 편향, 逓減 = 체감(점점 줄어듦), 少数派クラス = 소수 클래스."
},
{
  id: 425,
  title: "장시간 분산 학습에서 일부 워커가 하드웨어 장애로 사라져도 처음부터 다시 하지 않게 → 일정 간격 체크포인트 저장 + 재개 시 마지막 지점부터",
  added: "2026-12-10",
  tags: ["체크포인트", "내결함성", "분산 학습", "커스텀 트레이닝", "Cloud Storage"],
  mine: "C",
  correct: "C",
  section: "3.3",
  freq: "mid",
  freqNote: "시험 가이드 3.3(분산 학습)·3.2(학습 실패 대응)의 운영 문제입니다. <b>“중단(장애·Spot 선점)돼도 이어서 → 체크포인트(가중치 + 옵티마이저 상태)를 GCS에 정기 저장”</b>을 가져가면 됩니다.",
  question: {
    en: "Agent Platform のカスタム トレーニングで実行する長時間の分散トレーニング ジョブで、一部のワーカーがハードウェア障害で失われた場合に、学習全体をやり直さずに済むようにしたいと考えています。実装として最も適したものはどれですか。",
    ko: "Agent Platform 커스텀 트레이닝으로 실행하는 장시간 분산 트레이닝 작업에서, 일부 워커가 하드웨어 장애로 사라진 경우에, 학습 전체를 다시 하지 않아도 되게 하고 싶습니다. 구현으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "ワーカーの数を増やして冗長性を高め、障害の影響を受けにくくする", ko: "워커 수를 늘려 중복성을 높이고, 장애의 영향을 받기 어렵게 한다" },
    B: { en: "トレーニングのログを詳細に出力し、障害の発生箇所を特定できるようにする", ko: "트레이닝 로그를 상세하게 출력해, 장애 발생 위치를 특정할 수 있게 한다" },
    C: { en: "一定間隔でチェックポイントを保存し、再開時に最後の地点から学習を続ける", ko: "일정 간격으로 체크포인트를 저장하고, 재개 시에 마지막 지점부터 학습을 계속한다" },
    D: { en: "エポック数を減らし、ジョブが短時間で終わるようにして障害に遭う確率を下げる", ko: "에포크 수를 줄여, 작업이 단시간에 끝나도록 해서 장애를 만날 확률을 낮춘다" }
  },
  explanation: {
    A: { en: "同期的な分散トレーニングではワーカーの喪失がジョブ全体の失敗につながるため、数を増やしても解決しません。", ko: "동기식 분산 트레이닝에서는 워커 상실이 작업 전체의 실패로 이어지므로, 수를 늘려도 해결되지 않습니다." },
    B: { en: "調査には役立ちますが、失われた学習の途中経過を復元する手段にはなりません。", ko: "조사에는 도움이 되지만, 잃어버린 학습의 중간 경과를 복원하는 수단은 되지 않습니다." },
    C: { en: "正解です。永続ストレージに途中経過を残しておけば、障害後もその地点から学習を再開できます。", ko: "정답입니다. 영구 스토리지에 중간 경과를 남겨 두면, 장애 후에도 그 지점부터 학습을 재개할 수 있습니다." },
    D: { en: "必要な学習量を確保できなくなり、根本的な耐障害性の獲得にもなりません。", ko: "필요한 학습량을 확보할 수 없게 되고, 근본적인 내결함성 획득도 되지 않습니다." }
  },
  explanationAll: {
    en: "長時間の分散トレーニングでは、ハードウェア障害やプリエンプションによる中断が現実的なリスクです。一定のステップやエポックごとにモデルの重みと最適化器の状態を永続ストレージへ保存し、ジョブの再開時に最後のチェックポイントから継続する実装にしておけば、中断が発生しても学習全体をやり直さずに済みます。Google Cloud では、この保存先として Cloud Storage のバケットを指定するのが一般的です。ワーカーの増設やログの充実は、この耐障害性を提供しません。",
    ko: "장시간 분산 트레이닝에서는 하드웨어 장애나 선점(프리엠션)으로 인한 중단이 현실적인 위험입니다. 일정 스텝이나 에포크마다 모델 가중치와 최적화기 상태를 영구 스토리지에 저장하고, 작업 재개 시에 마지막 체크포인트부터 계속하는 구현으로 해 두면, 중단이 발생해도 학습 전체를 다시 하지 않아도 됩니다. Google Cloud에서는 이 저장 위치로 Cloud Storage 버킷을 지정하는 것이 일반적입니다. 워커 증설이나 로그 강화는 이 내결함성을 제공하지 않습니다."
  },
  refs: [],
  keywords: [
    ["一部のワーカーがハードウェア障害で失われた", "동기 분산 학습은 워커 하나만 빠져도 작업 전체 실패", "A(워커 증설 무효)"],
    ["学習全体をやり直さずに", "중간 경과를 영구 저장해 이어 하기", "C 정답"],
    ["ログを詳細に / エポック数を減らし", "원인 조사만 / 학습량 부족", "B, D"]
  ],
  keywordNote: "“やり直さずに済む”는 중간 상태를 남겨 두라는 뜻입니다. 체크포인트(가중치 + 옵티마이저 상태)를 GCS에 저장하고 재개 시 복원합니다.",
  whyWrong: "",
  whyRight: "<pre><code>학습 루프\n  매 N 스텝(또는 에포크)마다\n    가중치 + 옵티마이저 상태 + 현재 스텝 → gs://bucket/ckpt/step-12000\n작업 시작 시\n  최신 체크포인트가 있으면 복원 → step 12000부터 계속\n  (Agent Platform은 AIP_CHECKPOINT_DIR 환경 변수로 GCS 경로 전달)</code></pre><p>옵티마이저 상태(Adam의 모멘트, 4세트 Q23)까지 저장해야 재개 후에도 학습이 매끄럽게 이어집니다. 같은 장치가 <b>Spot VM</b>(싸지만 언제든 선점) 학습에도 필수입니다(2세트 Q18).</p>",
  others: {
    A: "동기식 데이터 병렬에서는 모든 워커가 한 스텝마다 기울기를 맞춰야 해서, 하나만 빠져도 작업 전체가 실패합니다. 워커를 늘리면 오히려 장애를 만날 확률이 올라갑니다.",
    B: "상세 로그는 원인 조사에는 도움이 되지만, 잃어버린 학습 진행 상태를 되살리지 못합니다.",
    D: "에포크를 줄이면 필요한 학습량이 부족해지고, 장애가 나면 여전히 처음부터 다시 해야 합니다."
  },
  rules: [
    ["장시간 학습이 장애·선점으로 중단돼도 이어서", "체크포인트(가중치 + 옵티마이저 상태)를 GCS에 정기 저장 + 재개 시 복원"],
    ["Spot VM으로 학습 비용 절감", "체크포인트 필수(2세트 Q18)"],
    ["워커 증설·상세 로그·에포크 감소", "내결함성 아님(오답)"]
  ],
  oneLine: "장시간 분산 학습에서 워커 장애로 처음부터 다시 하지 않으려면, 일정 간격으로 가중치·옵티마이저 상태를 Cloud Storage에 체크포인트로 저장하고 재개 시 마지막 지점부터 이어서 학습한다.",
  tip: "“やり直さずに / 中断 / プリエンプション / Spot”이면 チェックポイント입니다. 일본어: チェックポイント = 체크포인트, 耐障害性 = 내결함성, 永続ストレージ = 영구 스토리지, プリエンプション = 선점, 途中経過 = 중간 경과, 冗長性 = 중복성, 喪失 = 상실."
},
{
  id: 426,
  title: "커스텀 컨테이너 설정값 = 서빙 기반이 주는 환경 변수(AIP_*) 읽기",
  added: "2026-12-11",
  tags: ["Agent Platform Inference", "custom container", "환경 변수", "AIP_HTTP_PORT", "AIP_STORAGE_URI"],
  mine: "D",
  correct: "D",
  section: "4.1",
  freq: "mid",
  freqNote: "커스텀 컨테이너 서빙(4.1)은 시험 가이드에 직접 나오는 항목이고, 이 문제는 그 세부 요건(포트·경로·모델 위치를 환경 변수로 받기)을 묻습니다. “서빙 기반이 주는 AIP_* 환경 변수를 읽는다”만 가져가면 됩니다.",
  question: {
    en: "Agent Platform Inference にデプロイするカスタム コンテナで、推論サービスを実装します。コンテナが待ち受けるべきポート番号や、モデル成果物の配置場所といった情報をコンテナ側で取得する方法として最も適したものはどれですか。",
    ko: "Agent Platform Inference에 배포하는 커스텀 컨테이너로 추론 서비스를 구현합니다. 컨테이너가 수신 대기해야 할 포트 번호나 모델 아티팩트의 배치 위치 같은 정보를 컨테이너 쪽에서 얻는 방법으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "コンテナ イメージのビルド時に、すべての値をハードコードして埋め込んでおく", ko: "컨테이너 이미지를 빌드할 때 모든 값을 하드코딩해 넣어 둔다" },
    B: { en: "コンテナの起動後に管理者が手動で設定ファイルを配置して値を与える", ko: "컨테이너가 시작된 뒤 관리자가 수동으로 설정 파일을 배치해 값을 준다" },
    C: { en: "コンテナ内から外部の設定管理サービスへ問い合わせて値を取得する", ko: "컨테이너 안에서 외부 설정 관리 서비스에 문의해 값을 얻는다" },
    D: { en: "サービング基盤が渡す環境変数を読み取って設定を取得する", ko: "서빙 기반이 전달하는 환경 변수를 읽어 설정을 얻는다" }
  },
  explanation: {
    A: { en: "デプロイの構成が変わるたびにイメージを作り直す必要があり、同じイメージを異なる構成で使い回せません。", ko: "배포 구성이 바뀔 때마다 이미지를 다시 만들어야 하고, 같은 이미지를 다른 구성에서 재사용할 수 없습니다." },
    B: { en: "自動的にスケールする環境では成立せず、新しいレプリカが起動するたびに手作業が必要になります。", ko: "자동으로 확장되는 환경에서는 성립하지 않고, 새 레플리카가 시작될 때마다 수작업이 필요해집니다." },
    C: { en: "実現はできますが、基盤が標準で提供する仕組みを使わない分だけ依存関係と複雑さが増えます。", ko: "구현은 가능하지만, 기반이 표준으로 제공하는 구조를 쓰지 않는 만큼 의존 관계와 복잡성이 늘어납니다." },
    D: { en: "正解です。ポート番号やヘルスチェックのパス、モデル成果物の場所などが環境変数として渡されるため、それを読んで動作を決めます。", ko: "정답입니다. 포트 번호나 헬스 체크 경로, 모델 아티팩트 위치 등이 환경 변수로 전달되므로 그것을 읽어 동작을 정합니다." }
  },
  explanationAll: {
    en: "カスタム コンテナで推論を提供する場合、サービング基盤は待ち受けるポート番号、ヘルスチェック用と推論用のパス、モデル成果物の格納場所といった情報を環境変数としてコンテナへ渡します。コンテナ側でこれらを読み取って動作を決める実装にしておけば、同じイメージを異なるデプロイ構成で使い回せます。コンテナ イメージは Artifact Registry に、モデル成果物は Cloud Storage に配置し、その場所を含む構成が実行時に与えられる前提で実装しておくと、環境をまたいだ再利用が容易になります。ハードコードは柔軟性を失わせ、手動の設定配置は自動スケーリングと両立しません。",
    ko: "커스텀 컨테이너로 추론을 제공하는 경우, 서빙 기반은 수신 대기할 포트 번호, 헬스 체크용과 추론용 경로, 모델 아티팩트 저장 위치 같은 정보를 환경 변수로 컨테이너에 전달합니다. 컨테이너 쪽에서 이것들을 읽어 동작을 정하도록 구현해 두면 같은 이미지를 다른 배포 구성에서 재사용할 수 있습니다. 컨테이너 이미지는 Artifact Registry에, 모델 아티팩트는 Cloud Storage에 두고, 그 위치를 포함한 구성이 실행 시에 주어진다는 전제로 구현해 두면 환경을 넘나드는 재사용이 쉬워집니다. 하드코딩은 유연성을 잃게 하고, 수동 설정 배치는 자동 확장과 양립하지 않습니다."
  },
  refs: [],
  concepts: "<p>C와 D는 둘 다 “실행 시점에 값을 받는다”는 점은 같습니다. 차이는 <b>누가 그 값을 알고 있느냐</b>입니다.</p><div class=\"tbl\"><table><thead><tr><th></th><th>C. 외부 설정 관리 서비스 조회</th><th>D. 서빙 기반의 환경 변수</th></tr></thead><tbody><tr><td>값의 출처</td><td>내가 따로 만든·등록한 서비스(예: 설정 DB, Parameter 서비스)</td><td>배포를 실행하는 <b>Agent Platform 자신</b>이 컨테이너 시작 시 주입</td></tr><tr><td>포트·경로·모델 위치</td><td>이 값은 원래 플랫폼이 정합니다. 외부 서비스에 똑같이 복사해 두고 맞춰야 함(어긋날 위험)</td><td>플랫폼이 정한 값이 그대로 들어옴: <code>AIP_HTTP_PORT</code>, <code>AIP_HEALTH_ROUTE</code>, <code>AIP_PREDICT_ROUTE</code>, <code>AIP_STORAGE_URI</code></td></tr><tr><td>추가 의존·실패 지점</td><td>네트워크 호출, 인증(서비스 계정 권한), 그 서비스의 가용성. 서비스가 죽으면 레플리카가 못 뜸</td><td>없음(<code>os.environ</code> 읽기만)</td></tr><tr><td>판정</td><td>“가능하지만 불필요하게 복잡”</td><td><mark>표준 구조 → 정답</mark></td></tr></tbody></table></div><p>비유: 호텔 방 번호를 알고 싶을 때, 프런트가 준 열쇠 카드(D)를 보면 되는데 굳이 외부 예약 사이트에 다시 물어보는(C) 것과 같습니다. 단, 플랫폼이 모르는 <b>내 앱 고유의 값</b>(API 키 같은 비밀)은 Secret Manager 같은 외부 서비스가 맞습니다.</p>",
  keywords: [
    ["待ち受けるべきポート番号 / モデル成果物の配置場所", "플랫폼이 정하는 값(포트·경로·모델 위치)", "D 정답(환경 변수)"],
    ["ハードコードして埋め込んで", "구성마다 이미지 재빌드, 재사용 불가", "A"],
    ["管理者が手動で設定ファイル", "자동 확장 시 새 레플리카마다 수작업", "B"],
    ["外部の設定管理サービスへ問い合わせ", "가능하지만 의존·복잡성 증가(표준 구조 미사용)", "C"]
  ],
  keywordNote: "“基盤が渡す” 값은 기반이 이미 알고 있는 값입니다. 포트·헬스/예측 경로·모델 위치는 Agent Platform이 AIP_* 환경 변수로 주입하므로 컨테이너는 읽기만 하면 됩니다.",
  whyWrong: "",
  whyRight: "<pre><code>Agent Platform이 컨테이너 시작 시 주입\n  AIP_HTTP_PORT      = 8080          (수신 대기 포트)\n  AIP_HEALTH_ROUTE   = /health       (헬스 체크 경로)\n  AIP_PREDICT_ROUTE  = /predict      (예측 경로)\n  AIP_STORAGE_URI    = gs://.../model (모델 아티팩트 위치)\n컨테이너 코드\n  port = int(os.environ[\"AIP_HTTP_PORT\"])\n  model = load(os.environ[\"AIP_STORAGE_URI\"])</code></pre><p>이미지 안에 값을 넣지 않으므로 <mark>같은 이미지(Artifact Registry)를 여러 모델·엔드포인트·환경에서 재사용</mark>할 수 있고, 자동 확장으로 새 레플리카가 떠도 같은 값이 자동으로 들어옵니다.</p>",
  others: {
    A: "하드코딩하면 포트나 모델 위치가 바뀔 때마다 이미지를 다시 빌드해야 하고, 한 이미지를 여러 구성에 재사용할 수 없습니다.",
    B: "자동 확장에서 레플리카는 사람 없이 수시로 늘었다 줄었다 합니다. 매번 사람이 설정 파일을 넣는 방식은 성립하지 않습니다.",
    C: "동작은 하지만 포트·경로·모델 위치는 <b>플랫폼이 이미 알고 주입해 주는 값</b>입니다. 외부 서비스를 두면 네트워크 호출·인증·가용성이라는 의존과 실패 지점이 늘고, 플랫폼 값과 어긋날 위험도 생깁니다. 외부 서비스(Secret Manager 등)는 플랫폼이 모르는 앱 고유 값·비밀에 씁니다."
  },
  rules: [
    ["커스텀 컨테이너가 포트·헬스/예측 경로·모델 위치를 알아야 함", "<b>서빙 기반의 환경 변수(AIP_*) 읽기</b>"],
    ["비밀(API 키 등) 같은 앱 고유 값", "Secret Manager(외부 서비스가 맞는 경우)"],
    ["하드코딩·수동 설정 파일", "오답(재사용·자동 확장과 충돌)"],
    ["외부 설정 서비스로 플랫폼 값 조회", "오답(가능하지만 불필요한 의존·복잡성)"]
  ],
  oneLine: "커스텀 컨테이너는 포트·헬스/예측 경로·모델 위치를 Agent Platform이 주입하는 AIP_* 환경 변수에서 읽습니다. 그래야 같은 이미지를 여러 구성·레플리카에서 그대로 쓸 수 있습니다.",
  tip: "“基盤が渡す/標準で提供する仕組み”가 보이면 그쪽이 정답입니다. 외부 서비스 조회는 “実現はできますが”로 깎이는 전형적인 차선책입니다."
},
{
  id: 427,
  title: "배포 직후 첫 몇 요청만 느림 = 계산 그래프 컴파일·지연 로드(워밍업 요청·최소 레플리카)",
  added: "2026-12-11",
  guess: true,
  tags: ["Agent Platform Inference", "online inference", "cold start", "warmup", "min replica"],
  mine: "B",
  correct: "B",
  section: "4.2",
  freq: "mid",
  freqNote: "온라인 서빙 확장(4.2)의 세부 현상(첫 요청 지연)을 묻습니다. “첫 요청만 느림 = 일회성 초기화(그래프 컴파일·지연 로드) → 워밍업 요청 또는 최소 레플리카 확보”만 가져가면 됩니다.",
  question: {
    en: "Agent Platform Endpoints にモデルをデプロイしてオンライン推論を開始した直後、最初の数リクエストだけ応答が極端に遅くなります。以降は安定します。この現象の説明として最も適切なものはどれですか。",
    ko: "Agent Platform Endpoints에 모델을 배포하고 온라인 추론을 시작한 직후, 처음 몇 개의 요청만 응답이 극단적으로 느려집니다. 그 이후에는 안정됩니다. 이 현상의 설명으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "エンドポイントのネットワーク経路が最初のリクエストで決定されるため、その分の時間がかかる", ko: "엔드포인트의 네트워크 경로가 첫 요청에서 결정되므로 그만큼 시간이 걸린다" },
    B: { en: "初回のリクエストで計算グラフのコンパイルなどの初期化が行われ、その分の時間が上乗せされる", ko: "첫 요청에서 계산 그래프 컴파일 등의 초기화가 이루어져 그만큼의 시간이 더해진다" },
    C: { en: "モデルの精度が低いため、最初のうちは推論に時間がかかり、学習が進むと速くなる", ko: "모델의 정확도가 낮기 때문에 처음에는 추론에 시간이 걸리고, 학습이 진행되면 빨라진다" },
    D: { en: "自動スケーリングによってレプリカ数が増減している最中であるため応答が不安定になる", ko: "자동 스케일링으로 레플리카 수가 늘고 줄고 있는 중이므로 응답이 불안정해진다" }
  },
  explanation: {
    A: { en: "経路の決定がリクエストごとの応答時間を数倍にするほどの支配要因になることは通常ありません。", ko: "경로 결정이 요청별 응답 시간을 몇 배로 만들 만큼 지배적인 요인이 되는 일은 보통 없습니다." },
    B: { en: "正解です。計算グラフのコンパイルやライブラリの遅延ロードは最初のリクエストの処理中に行われるため、初回だけ遅くなります。", ko: "정답입니다. 계산 그래프 컴파일이나 라이브러리의 지연 로드는 첫 요청을 처리하는 중에 이루어지므로 처음에만 느려집니다." },
    C: { en: "デプロイ済みのモデルは推論のたびに学習することはなく、精度と処理時間にこのような関係はありません。", ko: "배포된 모델은 추론할 때마다 학습하지 않으며, 정확도와 처리 시간 사이에 이런 관계는 없습니다." },
    D: { en: "スケーリングは負荷に応じて起きるもので、デプロイ直後の最初の数リクエストだけという現象を説明しません。", ko: "스케일링은 부하에 따라 일어나는 것으로, 배포 직후 처음 몇 개의 요청만이라는 현상을 설명하지 못합니다." }
  },
  explanationAll: {
    en: "モデルの重みの読み込み自体は起動時のヘルスチェックまでに完了しますが、計算グラフのコンパイルや必要なライブラリの遅延ロードといった一度きりの処理は最初のリクエストの処理中に行われるため、応答が遅くなります。この立ち上がりの遅延を避けたい場合は、レプリカの起動後にウォームアップ用のリクエストを送って初期化を済ませておく、あるいは最小レプリカ数を確保して起動の頻度自体を減らすといった対策を取ります。実際にどのリクエストで遅延が生じているかは、Cloud Monitoring で公開されるエンドポイントのレイテンシの指標から確認できます。",
    ko: "모델 가중치 로드 자체는 시작 시 헬스 체크까지 완료되지만, 계산 그래프 컴파일이나 필요한 라이브러리의 지연 로드 같은 일회성 처리는 첫 요청을 처리하는 중에 이루어지므로 응답이 느려집니다. 이 기동 지연을 피하고 싶다면 레플리카 시작 후 워밍업용 요청을 보내 초기화를 끝내 두거나, 최소 레플리카 수를 확보해 기동 빈도 자체를 줄이는 등의 대책을 취합니다. 실제로 어느 요청에서 지연이 생기는지는 Cloud Monitoring에 공개되는 엔드포인트 지연 시간 지표로 확인할 수 있습니다."
  },
  refs: [],
  keywords: [
    ["デプロイした直後 / 最初の数リクエストだけ / 以降は安定", "한 번만 일어나는 초기화 비용", "B 정답"],
    ["計算グラフのコンパイル / 遅延ロード", "첫 요청 처리 중에 실행되는 일회성 작업", "B"],
    ["学習が進むと速くなる", "배포된 모델은 추론 중 학습하지 않음", "C 오답"],
    ["自動スケーリング", "부하에 따라 일어남, “직후 처음 몇 개만”을 설명 못 함", "D 오답"]
  ],
  keywordNote: "“最初だけ遅い・以降は安定”은 일회성 초기화의 전형적인 증상입니다. 가중치 로드는 헬스 체크 전에 끝나지만, 그래프 컴파일·지연 로드는 첫 요청 때 일어납니다.",
  whyWrong: "",
  whyRight: "<pre><code>레플리카 기동\n  컨테이너 시작 → 가중치 로드 → 헬스 체크 OK (여기까지는 요청 전)\n첫 요청 처리 중 (일회성)\n  계산 그래프 컴파일(XLA·TorchScript·TensorRT 등)\n  라이브러리 지연 로드(lazy import), 메모리 할당, GPU 커널 준비\n  → 이 시간이 첫 몇 요청의 응답에 더해짐\n이후 요청\n  컴파일된 그래프 재사용 → 안정</code></pre><p>대책: <mark>레플리카 기동 후 워밍업 요청</mark>을 보내 초기화를 미리 끝내거나, <mark>최소 레플리카 수를 확보</mark>해 새 레플리카가 뜨는 빈도를 줄입니다. 어느 요청이 느린지는 Cloud Monitoring의 엔드포인트 지연 시간 지표로 확인합니다.</p>",
  others: {
    A: "네트워크 경로 결정은 요청 응답 시간을 몇 배로 늘릴 만큼의 요인이 아닙니다.",
    C: "배포된 모델은 추론하면서 학습하지 않습니다(가중치 고정). 정확도와 처리 속도도 이런 관계가 없습니다.",
    D: "자동 스케일링은 부하가 바뀔 때 일어납니다. “배포 직후 처음 몇 요청만 느리고 이후 안정”이라는 패턴을 설명하지 못합니다. 다만 스케일 아웃으로 <b>새로 뜬 레플리카</b>도 같은 첫 요청 지연을 겪으므로, 대책에는 최소 레플리카 확보가 들어갑니다."
  },
  rules: [
    ["배포 직후·새 레플리카의 첫 몇 요청만 느리고 이후 안정", "<b>일회성 초기화(그래프 컴파일·지연 로드)</b> → 워밍업 요청, 최소 레플리카 확보"],
    ["급증 시 스케일 아웃 대기로 지연", "최소 레플리카를 미리 ↑(2세트 Q31)"],
    ["지연이 어느 요청에서 나는지 확인", "Cloud Monitoring 엔드포인트 지연 시간 지표"],
    ["네트워크 경로·“추론하며 학습”", "오답"]
  ],
  oneLine: "배포 직후 첫 몇 요청만 느린 것은 계산 그래프 컴파일·라이브러리 지연 로드 같은 일회성 초기화 때문입니다. 워밍업 요청으로 미리 끝내거나 최소 레플리카를 확보합니다.",
  tip: "“最初だけ / 初回だけ遅い”는 초기화, “負荷が増えた時に遅い”는 스케일링입니다. 시간 패턴으로 원인을 가릅니다."
},
{
  id: 428,
  title: "수십 MB 이미지 추론 = GCS에 두고 참조(URI)만 요청에 담기",
  added: "2026-12-11",
  tags: ["Agent Platform Inference", "dedicated endpoint", "payload limit", "Cloud Storage", "custom container"],
  mine: "B",
  correct: "B",
  section: "4.2",
  freq: "mid",
  freqNote: "온라인 엔드포인트의 페이로드 상한이라는 세부 제약을 묻습니다. “큰 입력은 본문에 넣지 말고 Cloud Storage 참조를 보내 서빙 측에서 읽는다”만 가져가면 됩니다.",
  question: {
    en: "推論の入力が高解像度の画像で、1 リクエストあたり数十 MB になります。専用エンドポイントに切り替えてもペイロードの上限を超えてしまい、エラーや遅延が発生します。最も適した設計はどれですか。",
    ko: "추론 입력이 고해상도 이미지여서 요청 1건당 수십 MB가 됩니다. 전용 엔드포인트로 바꿔도 페이로드 상한을 넘어 오류나 지연이 발생합니다. 가장 적합한 설계는 무엇입니까?"
  },
  options: {
    A: { en: "画像を base64 に変換してリクエストの本文に含め、そのまま送信を続ける", ko: "이미지를 base64로 변환해 요청 본문에 넣고 그대로 계속 전송한다" },
    B: { en: "画像を Cloud Storage に置き、リクエストにはその参照を含めてサービング側で読み込む", ko: "이미지를 Cloud Storage에 두고, 요청에는 그 참조를 넣어 서빙 측에서 읽어 들인다" },
    C: { en: "画像を極端に小さく圧縮してからリクエストに含め、判定の精度低下を受け入れる", ko: "이미지를 극단적으로 작게 압축한 뒤 요청에 넣고, 판정 정확도 저하를 받아들인다" },
    D: { en: "1 リクエストに複数の画像をまとめて含め、呼び出し回数を減らして負荷を下げる", ko: "요청 1건에 여러 이미지를 묶어 넣어 호출 횟수를 줄이고 부하를 낮춘다" }
  },
  explanation: {
    A: { en: "base64 化はデータ量を約 1.3 倍に増やすため、上限の超過と転送の遅延がいずれも悪化します。", ko: "base64 변환은 데이터 양을 약 1.3배로 늘리므로 상한 초과와 전송 지연이 모두 악화됩니다." },
    B: { en: "正解です。リクエストの本文を小さく保てるうえ、大きなファイルの転送はオブジェクト ストレージに任せられます。", ko: "정답입니다. 요청 본문을 작게 유지할 수 있고, 큰 파일의 전송은 객체 스토리지에 맡길 수 있습니다." },
    C: { en: "判定に必要な情報が失われる可能性が高く、精度を犠牲にする対処は最後の手段です。", ko: "판정에 필요한 정보가 사라질 가능성이 높고, 정확도를 희생하는 대처는 최후의 수단입니다." },
    D: { en: "1 リクエストあたりのサイズがさらに大きくなり、現在の問題が悪化します。", ko: "요청 1건당 크기가 더 커져 현재 문제가 악화됩니다." }
  },
  explanationAll: {
    en: "オンライン推論のペイロードには上限があり、共有のパブリック エンドポイントより専用エンドポイントのほうが大きな値を扱えますが、それでも収まらない規模のデータは本文に直接含められません。画像をオブジェクト ストレージに配置し、リクエストにはその参照だけを含めてカスタム コンテナ側で読み込む設計にすれば、リクエストは小さく保たれ、大きなデータの転送は最適化されたストレージ サービスに任せられます。base64 化やバッチ化はペイロードをさらに大きくします。",
    ko: "온라인 추론의 페이로드에는 상한이 있고, 공유 공개 엔드포인트보다 전용 엔드포인트가 더 큰 값을 다룰 수 있지만, 그래도 들어가지 않는 규모의 데이터는 본문에 직접 넣을 수 없습니다. 이미지를 객체 스토리지에 두고 요청에는 그 참조만 넣어 커스텀 컨테이너 측에서 읽어 들이는 설계로 하면, 요청은 작게 유지되고 큰 데이터의 전송은 최적화된 스토리지 서비스에 맡길 수 있습니다. base64 변환이나 배치화는 페이로드를 더 크게 만듭니다."
  },
  refs: [],
  keywords: [
    ["1 リクエストあたり数十 MB / ペイロードの上限", "본문에 직접 넣을 수 없는 크기", "B 정답(참조 전달)"],
    ["Cloud Storage に置き、リクエストにはその参照", "gs:// URI만 보내고 서빙 측이 읽음", "B"],
    ["base64 / まとめて含め", "크기가 더 커짐(약 1.3배, 묶음)", "A, D 오답"],
    ["精度低下を受け入れる", "요건(판정 정확도) 희생", "C 오답"]
  ],
  keywordNote: "“専用エンドポイントでも上限を超える”는 엔드포인트 종류를 바꿔도 해결되지 않는다는 뜻입니다. 데이터 본체는 Cloud Storage, 요청에는 참조(URI)만 = “클레임 체크(claim check)” 패턴입니다.",
  whyWrong: "",
  whyRight: "<pre><code>클라이언트\n  이미지 업로드 → gs://bucket/req/123.png\n  요청 본문: {\"instances\": [{\"image_uri\": \"gs://bucket/req/123.png\"}]}  (수백 바이트)\n커스텀 컨테이너 (서빙 측)\n  preprocess: image_uri로 GCS에서 읽기 (서비스 계정에 읽기 권한)\n  predict → 결과 반환</code></pre><p>요청은 작게 유지되어 페이로드 상한·전송 지연 문제가 사라지고, 큰 파일 전송은 대용량에 최적화된 <mark>Cloud Storage</mark>에 맡깁니다. 엔드포인트 쪽은 <mark>커스텀 컨테이너(또는 Custom Prediction Routine)</mark>의 전처리에서 URI를 읽도록 구현합니다.</p>",
  others: {
    A: "base64는 바이너리를 텍스트로 바꾸면서 크기가 약 1.3배로 늘어납니다. 상한 초과와 전송 지연이 둘 다 더 나빠집니다.",
    C: "극단적 압축은 판정에 필요한 정보를 잃습니다. 요건(정확도)을 희생하는 대처는 최후의 수단입니다.",
    D: "여러 이미지를 묶으면 요청 1건의 크기가 더 커집니다. 호출 횟수를 줄이는 배치화는 작은 요청이 많을 때의 대책입니다."
  },
  rules: [
    ["온라인 추론 입력이 페이로드 상한 초과(대용량 이미지·파일)", "<b>Cloud Storage에 두고 참조(URI)만 전달 → 서빙 측에서 읽기</b>"],
    ["공유 공개 엔드포인트 상한에 걸림(조금 초과)", "전용 엔드포인트(더 큰 페이로드)"],
    ["입력이 많고 실시간 불필요", "배치 추론(GCS·BigQuery 입력)"],
    ["base64·묶어 보내기·극단 압축", "오답(더 커지거나 정확도 희생)"]
  ],
  oneLine: "요청 1건이 수십 MB라 전용 엔드포인트로도 상한을 넘으면, 이미지는 Cloud Storage에 두고 요청에는 gs:// 참조만 넣어 커스텀 컨테이너가 읽게 합니다.",
  tip: "“大きなデータ + 上限” 문제의 정답은 거의 항상 “本体はストレージ、リクエストには参照”입니다. Pub/Sub 메시지 크기 제한(10MB) 문제와 같은 패턴입니다."
},
{
  id: 429,
  title: "자체 모델 온라인 추론 비용 = 노드 수·종류 × 가동 시간(요청 수 아님)",
  added: "2026-12-11",
  tags: ["Agent Platform Inference", "online inference", "pricing", "min replica", "node hours"],
  mine: "C",
  correct: "C",
  section: "4.2",
  freq: "mid",
  freqNote: "엔드포인트 확장·비용(4.2)의 기초 이해를 묻습니다. “자체 모델 = 노드 시간 과금(유휴에도 최소 레플리카 과금), 관리형 생성 AI API = 토큰 과금”만 가져가면 됩니다.",
  question: {
    en: "自社モデルをデプロイした推論エンドポイントの費用の内訳を把握し、削減の余地を見つけたいと考えています。オンライン推論の料金が主に何によって決まるかの理解として最も適切なものはどれですか。",
    ko: "자사 모델을 배포한 추론 엔드포인트의 비용 내역을 파악하고 절감 여지를 찾고자 합니다. 온라인 추론 요금이 주로 무엇에 의해 결정되는지에 대한 이해로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "推論リクエストの件数のみで決まり、レプリカ数や稼働時間は影響しない", ko: "추론 요청 건수만으로 결정되며, 레플리카 수나 가동 시간은 영향을 주지 않는다" },
    B: { en: "モデル ファイルのサイズと、Model Registry に登録したバージョンの数で決まる", ko: "모델 파일 크기와 Model Registry에 등록한 버전 수로 결정된다" },
    C: { en: "デプロイされたノードの数と種類、およびそれらが稼働していた時間", ko: "배포된 노드의 수와 종류, 그리고 그것들이 가동된 시간" },
    D: { en: "トレーニングに使用した計算資源の量に比例して、推論時にも課金が発生する", ko: "학습에 사용한 컴퓨팅 자원의 양에 비례해 추론 시에도 과금이 발생한다" }
  },
  explanation: {
    A: { en: "レプリカはリクエストがない時間帯も稼働している限り課金されるため、この理解では最小レプリカのコストを見落とします。", ko: "레플리카는 요청이 없는 시간대에도 가동 중인 한 과금되므로, 이 이해로는 최소 레플리카의 비용을 놓치게 됩니다." },
    B: { en: "モデルの保管に関わる費用はありますが、オンライン推論の主たる費用の決定要因ではありません。", ko: "모델 보관에 관련된 비용은 있지만, 온라인 추론의 주된 비용 결정 요인은 아닙니다." },
    C: { en: "正解です。オンライン推論はリクエスト数ではなく、確保している計算リソースの規模と稼働時間で課金されます。", ko: "정답입니다. 온라인 추론은 요청 수가 아니라 확보하고 있는 컴퓨팅 리소스의 규모와 가동 시간으로 과금됩니다." },
    D: { en: "トレーニングと推論の課金は独立しており、過去の学習コストが推論料金に持ち越されることはありません。", ko: "학습과 추론의 과금은 독립적이며, 과거의 학습 비용이 추론 요금으로 이월되는 일은 없습니다." }
  },
  explanationAll: {
    en: "自分でモデルをデプロイするオンライン推論では、モデルをデプロイしているノード（レプリカ）の種類と数、そしてそれらが稼働している時間に応じて課金されます。したがってリクエストがない時間帯でも最小レプリカ数の分は費用が発生し、削減の余地は最小レプリカ数の見直し、マシンタイプの適正化、利用頻度の低いモデルの整理といった点にあります。なおマネージドの生成 AI モデルを API 経由で使う場合は入出力のトークン数に基づく課金となり、費用の構造が異なります。",
    ko: "직접 모델을 배포하는 온라인 추론에서는 모델을 배포하고 있는 노드(레플리카)의 종류와 수, 그리고 그것들이 가동되는 시간에 따라 과금됩니다. 따라서 요청이 없는 시간대에도 최소 레플리카 수만큼은 비용이 발생하며, 절감 여지는 최소 레플리카 수 재검토, 머신 유형 적정화, 이용 빈도가 낮은 모델 정리 같은 점에 있습니다. 또한 관리형 생성 AI 모델을 API로 쓰는 경우는 입출력 토큰 수에 기반한 과금이 되어 비용 구조가 다릅니다."
  },
  refs: [],
  keywords: [
    ["自社モデルをデプロイ / オンライン推論の料金", "확보한 노드에 대한 시간 과금", "C 정답"],
    ["リクエストの件数のみ", "요청 수 과금이 아님, 유휴 레플리카도 과금", "A 오답"],
    ["モデル ファイルのサイズ / バージョンの数", "보관 비용(부차적)", "B 오답"],
    ["トレーニングに使用した計算資源", "학습·추론 과금은 독립", "D 오답"]
  ],
  keywordNote: "“自社モデルをデプロイ”가 핵심입니다. 자체 배포는 노드 시간(서버를 빌린 시간) 과금, 관리형 생성 AI API(Gemini 등)는 토큰 과금으로 구조가 다릅니다.",
  whyWrong: "",
  whyRight: "<pre><code>온라인 추론 비용 ≈ Σ (노드 시간 단가[머신 유형 + GPU] × 레플리카 수 × 가동 시간)\n  요청 0건인 새벽에도 min_replica_count만큼 계속 과금\n절감 포인트\n  min 레플리카 재검토(자동 스케일링)  → 4세트 Q27·2세트 Q31과 균형\n  머신 유형 적정화(과한 GPU 제거)\n  저빈도 모델 정리·배포 리소스 풀로 코호스트\n  실시간 불필요 → 배치 추론(작업 동안만 과금)</code></pre><p>대비: <mark>관리형 생성 AI(Gemini API 등)</mark>는 입출력 <b>토큰 수</b> 과금이라 요청이 없으면 비용도 없습니다.</p>",
  others: {
    A: "요청 수 과금은 관리형 API(토큰 과금)의 모습입니다. 자체 배포 엔드포인트는 요청이 없어도 가동 중인 레플리카만큼 과금되므로, 최소 레플리카 비용을 놓칩니다.",
    B: "모델 보관(Cloud Storage 등) 비용은 있지만 작고 부차적입니다. 온라인 추론의 주된 비용은 가동 중인 노드입니다.",
    D: "학습과 추론은 별도 과금입니다. 학습에 쓴 자원이 추론 요금으로 이어지지 않습니다."
  },
  rules: [
    ["자체 모델 온라인 엔드포인트 비용", "<b>노드 수·종류(머신·GPU) × 가동 시간</b>(유휴에도 최소 레플리카 과금)"],
    ["관리형 생성 AI 모델을 API로 사용", "입출력 토큰 수 과금"],
    ["온라인 추론 비용 절감", "최소 레플리카↓·머신 적정화·저빈도 모델 정리·코호스트·배치 추론 전환"],
    ["요청 수·모델 크기·학습 자원 기준 과금", "오답"]
  ],
  oneLine: "자체 모델 온라인 추론은 배포된 노드의 수·종류와 가동 시간으로 과금되므로, 요청이 없어도 최소 레플리카 비용이 나갑니다. 관리형 생성 AI API는 토큰 과금입니다.",
  tip: "비용 절감 문제에서 “엔드포인트를 띄워 둔 시간”을 줄이는 보기(최소 레플리카↓, 배치 전환, 코호스트)가 정답 후보입니다."
},
{
  id: 430,
  title: "특징 정의 변경 + 재학습 모델 = 특징 생성 측과 모델을 짝으로 동시에 전환",
  added: "2026-12-11",
  tags: ["Feature Store", "Model Registry", "training-serving skew", "feature version", "rollout"],
  mine: "D",
  correct: "D",
  section: "4.2",
  freq: "high",
  freqNote: "Feature Store·학습-서빙 일관성은 PMLE 핵심 주제입니다. “특징 정의와 모델은 한 쌍 → 함께 버전 관리하고 동시에 전환(또는 신구 특징 병행 제공)”을 가져갑니다.",
  question: {
    en: "Agent Platform Feature Store で提供している特徴量の定義を変更し、モデルも新しい定義で再トレーニングして Model Registry に新しいバージョンとして登録しました。本番のエンドポイントへ反映する際に最も注意すべきことはどれですか。",
    ko: "Agent Platform Feature Store에서 제공하고 있는 특징량의 정의를 변경하고, 모델도 새 정의로 재학습해 Model Registry에 새 버전으로 등록했습니다. 프로덕션 엔드포인트에 반영할 때 가장 주의해야 할 것은 무엇입니까?"
  },
  options: {
    A: { en: "モデルを先に切り替え、特徴量の生成側は翌週にあらためて切り替える", ko: "모델을 먼저 전환하고, 특징량 생성 측은 다음 주에 다시 전환한다" },
    B: { en: "特徴量の生成側を先に切り替え、モデルは動作確認のうえ翌週に切り替える", ko: "특징량 생성 측을 먼저 전환하고, 모델은 동작을 확인한 뒤 다음 주에 전환한다" },
    C: { en: "特徴量の定義が変わってもモデルは自動的に適応するため、順序は考慮しなくてよい", ko: "특징량 정의가 바뀌어도 모델은 자동으로 적응하므로 순서는 고려하지 않아도 된다" },
    D: { en: "特徴量の生成側とモデルを整合の取れた組み合わせで同時に切り替える", ko: "특징량 생성 측과 모델을 정합성이 맞는 조합으로 동시에 전환한다" }
  },
  explanation: {
    A: { en: "その期間、新しいモデルに古い定義の特徴量が渡され、意味の異なる入力で推論することになります。", ko: "그 기간 동안 새 모델에 옛 정의의 특징량이 전달되어, 의미가 다른 입력으로 추론하게 됩니다." },
    B: { en: "その期間、古いモデルに新しい定義の特徴量が渡されるため、同様に予測が破綻します。", ko: "그 기간 동안 옛 모델에 새 정의의 특징량이 전달되므로 마찬가지로 예측이 무너집니다." },
    C: { en: "学習済みモデルは入力の意味を自動的に解釈し直すことはできず、順序の考慮は必須です。", ko: "학습된 모델은 입력의 의미를 자동으로 다시 해석할 수 없으므로 순서 고려는 필수입니다." },
    D: { en: "正解です。片方だけが切り替わると、モデルが想定するものと異なる特徴量が入力されて予測が破綻します。", ko: "정답입니다. 한쪽만 전환되면 모델이 상정한 것과 다른 특징량이 입력되어 예측이 무너집니다." }
  },
  explanationAll: {
    en: "特徴量の定義とモデルは一体の組み合わせであり、片方だけを切り替えると、モデルが学習時に想定した意味とは異なる値が入力されて予測が破綻します。両者を整合の取れた組み合わせとしてバージョン管理し、同時に切り替えるか、新旧の特徴量を並行して提供して切り替え期間を設ける設計が必要です。特徴量のバージョンをモデルのメタデータとして記録しておくと、この整合の管理が容易になります。",
    ko: "특징량의 정의와 모델은 일체의 조합이며, 한쪽만 전환하면 모델이 학습 시 상정한 의미와 다른 값이 입력되어 예측이 무너집니다. 둘을 정합성이 맞는 조합으로 버전 관리하고 동시에 전환하거나, 신구 특징량을 병행 제공해 전환 기간을 두는 설계가 필요합니다. 특징량의 버전을 모델의 메타데이터로 기록해 두면 이 정합성 관리가 쉬워집니다."
  },
  refs: [],
  keywords: [
    ["特徴量の定義を変更 / 新しい定義で再トレーニング", "특징 정의와 모델이 한 쌍으로 바뀜", "D 정답(동시 전환)"],
    ["モデルを先に / 特徴量の生成側を先に", "전환 사이 기간에 정의 불일치(스큐)", "A, B 오답"],
    ["モデルは自動的に適応", "학습된 모델은 입력 의미를 재해석 못 함", "C 오답"],
    ["整合の取れた組み合わせ", "특징 버전을 모델 메타데이터에 기록해 짝 관리", "D"]
  ],
  keywordNote: "“어느 쪽을 먼저”는 둘 다 틀립니다. 한쪽만 바뀐 기간이 생기는 순간 학습-서빙 스큐가 생깁니다. 짝으로 동시에, 또는 신구 특징을 병행 제공해 각 모델이 자기 정의를 읽게 합니다.",
  whyWrong: "",
  whyRight: "<pre><code>특징 정의 v1 ↔ 모델 v1   (현재)\n특징 정의 v2 ↔ 모델 v2   (새 쌍, Model Registry 메타데이터에 feature_version=v2 기록)\n\n방법 1: 동시 전환\n  v2 특징 생성 + 모델 v2 배포를 한 번에\n방법 2: 병행 제공 (안전한 롤아웃)\n  Feature Store에 v1·v2 특징을 둘 다 제공\n  모델 v1은 v1을, 모델 v2는 v2를 읽음 → 트래픽 분할로 점진 전환 → v1 정리</code></pre><p>핵심은 <mark>“어떤 시점에도 모델이 학습 때와 같은 정의의 특징을 받는다”</mark>입니다. 방법 2라면 카나리·A/B 롤아웃과 즉시 롤백도 가능합니다.</p>",
  others: {
    A: "모델을 먼저 바꾸면 다음 주까지 새 모델이 옛 정의의 특징을 받습니다. 의미가 다른 입력으로 추론해 예측이 무너집니다.",
    B: "생성 측을 먼저 바꾸면 옛 모델이 새 정의의 특징을 받습니다. 방향만 반대일 뿐 같은 불일치입니다. “동작 확인”도 불일치 상태에서는 의미가 없습니다.",
    C: "학습된 모델은 가중치가 고정되어 입력의 의미가 바뀐 것을 알지 못합니다. 예: “최근 7일 구매액”이 “최근 30일”로 바뀌면 값의 크기 자체가 달라집니다."
  },
  rules: [
    ["특징 정의 변경 + 재학습 모델을 프로덕션 반영", "<b>특징 생성 측과 모델을 짝으로 동시 전환</b>(특징 버전을 모델 메타데이터에 기록)"],
    ["무중단·점진 전환이 필요", "신구 특징 병행 제공 + 트래픽 분할로 롤아웃"],
    ["모델 먼저·생성 측 먼저 시차 전환", "오답(그 기간 학습-서빙 스큐)"],
    ["모델이 자동 적응", "오답"]
  ],
  oneLine: "특징 정의와 모델은 한 쌍이라 한쪽만 바꾸면 예측이 무너집니다. 짝으로 버전 관리하고 동시에 전환하거나, 신구 특징을 병행 제공해 점진 전환합니다.",
  tip: "“どちらを先に” 보기 두 개가 대칭으로 나오면 둘 다 오답이고, “同時に/組み合わせで” 보기가 정답입니다."
},
{
  id: 431,
  title: "리전 장애에도 추론 유지 = 여러 리전에 엔드포인트 + 장애 시 전환",
  added: "2026-12-11",
  tags: ["Agent Platform Inference", "multi-region", "DR", "failover", "endpoint"],
  mine: "A",
  correct: "A",
  section: "4.1",
  freq: "mid",
  freqNote: "엔드포인트 배포(4.1)의 가용성 설계를 묻습니다. “엔드포인트는 리전 리소스 → 리전 장애 대비는 다른 리전에 독립 엔드포인트 + 전환 자동화”만 가져가면 됩니다.",
  question: {
    en: "重要な業務システムが Agent Platform Endpoints でのオンライン推論に依存しており、単一リージョンの障害でサービスが停止することを避けたいと要求されました。最も適した構成はどれですか。",
    ko: "중요한 업무 시스템이 Agent Platform Endpoints의 온라인 추론에 의존하고 있으며, 단일 리전 장애로 서비스가 정지되는 것을 피하고 싶다는 요구를 받았습니다. 가장 적합한 구성은 무엇입니까?"
  },
  options: {
    A: { en: "複数のリージョンにエンドポイントを配置し、障害時に切り替えられるようにする", ko: "여러 리전에 엔드포인트를 배치하고, 장애 시 전환할 수 있게 한다" },
    B: { en: "同一リージョン内で複数のゾーンにまたがるようレプリカ数を大幅に増やし、可用性を高める", ko: "같은 리전 안에서 여러 영역에 걸치도록 레플리카 수를 대폭 늘려 가용성을 높인다" },
    C: { en: "エンドポイントのマシンタイプを最も高性能なものに変更して安定性を高める", ko: "엔드포인트의 머신 유형을 가장 고성능인 것으로 바꿔 안정성을 높인다" },
    D: { en: "リクエストのリトライ回数を増やし、失敗しても再試行で回復させる", ko: "요청 재시도 횟수를 늘려, 실패해도 재시도로 회복시킨다" }
  },
  explanation: {
    A: { en: "正解です。リージョン単位の障害に耐えるには、別のリージョンに独立した推論の提供先を用意しておく必要があります。", ko: "정답입니다. 리전 단위 장애를 견디려면 다른 리전에 독립된 추론 제공처를 준비해 둬야 합니다." },
    B: { en: "同一リージョン内の冗長化はインスタンス障害には有効ですが、リージョン全体の障害には対応できません。", ko: "같은 리전 안의 이중화는 인스턴스 장애에는 유효하지만, 리전 전체 장애에는 대응할 수 없습니다." },
    C: { en: "処理能力が上がるだけで、リージョン障害に対する可用性は改善しません。", ko: "처리 능력이 올라갈 뿐, 리전 장애에 대한 가용성은 개선되지 않습니다." },
    D: { en: "リージョン全体が停止している場合は再試行しても復旧せず、可用性の向上になりません。", ko: "리전 전체가 정지한 경우에는 재시도해도 복구되지 않으므로 가용성 향상이 되지 않습니다." }
  },
  explanationAll: {
    en: "推論エンドポイントはリージョンに紐づくリソースであるため、リージョン単位の障害に耐えるには複数のリージョンに配置し、障害時に切り替えられる構成にする必要があります。具体的には、モデルの成果物を各リージョンから参照できる Cloud Storage のバケットに配置し、リージョンごとに Model Registry への登録とエンドポイントの作成を済ませたうえで、切り替えの手順を自動化して定期的に訓練しておきます。同一リージョン内の冗長化やリトライは、リージョン障害への備えにはなりません。",
    ko: "추론 엔드포인트는 리전에 묶인 리소스이므로, 리전 단위 장애를 견디려면 여러 리전에 배치하고 장애 시 전환할 수 있는 구성으로 해야 합니다. 구체적으로는 모델 아티팩트를 각 리전에서 참조할 수 있는 Cloud Storage 버킷에 두고, 리전마다 Model Registry 등록과 엔드포인트 생성을 마친 뒤, 전환 절차를 자동화해 정기적으로 훈련해 둡니다. 같은 리전 안의 이중화나 재시도는 리전 장애에 대한 대비가 되지 않습니다."
  },
  refs: [],
  keywords: [
    ["単一リージョンの障害でサービスが停止することを避けたい", "장애 범위 = 리전 전체", "A 정답(멀티 리전)"],
    ["同一リージョン内で複数のゾーン", "영역(zone) 장애·인스턴스 장애만 대비", "B 오답"],
    ["最も高性能なマシンタイプ", "처리 능력, 가용성 무관", "C 오답"],
    ["リトライ回数を増やし", "리전이 죽어 있으면 재시도도 실패", "D 오답"]
  ],
  keywordNote: "대비 범위는 장애 범위와 같아야 합니다. 리전 장애 → 다른 리전, 영역 장애 → 다른 영역, 인스턴스 장애 → 레플리카 여러 개. 엔드포인트는 리전 리소스입니다.",
  whyWrong: "",
  whyRight: "<pre><code>준비 (평상시)\n  모델 아티팩트 → 멀티 리전(또는 각 리전에서 읽을 수 있는) GCS 버킷\n  리전 A: Model Registry 등록 + 엔드포인트 (주)\n  리전 B: Model Registry 등록 + 엔드포인트 (대기·또는 상시 일부 트래픽)\n전환\n  앞단(글로벌 로드 밸런서·앱 설정)에서 A 장애 시 B로 → 절차 자동화 + 정기 훈련</code></pre><p>Model Registry·엔드포인트는 <mark>리전 리소스</mark>라 리전마다 따로 만들어야 합니다. DR(Disaster Recovery, 재해 복구) 설계는 “만들어 두기”뿐 아니라 <mark>전환 자동화와 정기 훈련</mark>까지가 한 세트입니다.</p>",
  others: {
    B: "같은 리전 안 여러 영역에 레플리카를 늘리면 인스턴스·영역 장애에는 강해지지만, 리전 전체가 멈추면 같이 멈춥니다.",
    C: "고성능 머신은 처리량·지연을 개선할 뿐, 장애 범위(리전)를 벗어나지 못합니다.",
    D: "재시도는 일시적 오류(순간 과부하·네트워크 끊김)에 대한 대책입니다. 리전이 정지해 있으면 몇 번을 다시 보내도 같은 곳에서 실패합니다."
  },
  rules: [
    ["단일 리전 장애에도 온라인 추론 유지", "<b>여러 리전에 엔드포인트 배치 + 장애 시 전환(자동화·정기 훈련)</b>"],
    ["인스턴스·영역 장애 대비", "같은 리전 내 레플리카 여러 개(최소 레플리카 2 이상)"],
    ["일시적 오류", "지수 백오프 재시도"],
    ["고성능 머신·재시도로 리전 장애 대비", "오답"]
  ],
  oneLine: "엔드포인트는 리전 리소스라 리전 장애에 견디려면 다른 리전에도 Model Registry 등록·엔드포인트를 만들어 두고 장애 시 전환합니다.",
  tip: "“単一リージョンの障害”가 보이면 같은 리전 안의 대책(영역 분산·레플리카 증설·재시도)은 모두 오답입니다. 장애 범위 바깥으로 나가는 보기가 정답입니다."
},
{
  id: 432,
  title: "배치 추론 일부 행 오류 = 오류 행 추출·원인 분석 + 상류 입력 품질 검증 추가",
  added: "2026-12-11",
  tags: ["Batch Inference", "BigQuery", "data validation", "Pipelines", "error handling"],
  mine: "B",
  correct: "B",
  section: ["4.1", "5.1"],
  freq: "mid",
  freqNote: "배치 추론(4.1)의 운영 세부를 묻습니다. “부분 실패는 무시·전체 폐기·값 채우기가 아니라 원인 분석 + 상류 검증(파이프라인 단계로 자동화)”만 가져가면 됩니다.",
  question: {
    en: "Agent Platform の Batch Inference のジョブが完了し、BigQuery に出力された結果を確認したところ、一部の行だけ予測が生成されず、エラーの情報が含まれていました。運用として最も適した対応はどれですか。",
    ko: "Agent Platform의 Batch Inference 작업이 완료되어 BigQuery에 출력된 결과를 확인했더니, 일부 행에만 예측이 생성되지 않고 오류 정보가 들어 있었습니다. 운영상 가장 적합한 대응은 무엇입니까?"
  },
  options: {
    A: { en: "エラーとなった行を無視し、成功した行の予測だけを下流のシステムへ渡す", ko: "오류가 난 행을 무시하고, 성공한 행의 예측만 하류 시스템에 넘긴다" },
    B: { en: "エラーとなった行を抽出して原因を分析し、入力データの品質検証を上流に追加する", ko: "오류가 난 행을 추출해 원인을 분석하고, 입력 데이터 품질 검증을 상류에 추가한다" },
    C: { en: "ジョブ全体を失敗として扱い、1 行でもエラーがあれば結果を一切使わない", ko: "작업 전체를 실패로 취급해, 한 행이라도 오류가 있으면 결과를 전혀 쓰지 않는다" },
    D: { en: "エラーとなった行に、他の行の予測値の平均を割り当てて欠損を埋める", ko: "오류가 난 행에 다른 행 예측값의 평균을 할당해 결측을 메운다" }
  },
  explanation: {
    A: { en: "対象が欠けたまま処理が進み、業務上の判断に漏れが生じるうえ、原因も放置されます。", ko: "대상이 빠진 채로 처리가 진행되어 업무상 판단에 누락이 생기고, 원인도 방치됩니다." },
    B: { en: "正解です。個別の失敗を再処理するだけでなく、同じ原因の再発を防ぐ検証を上流に置くのが根本的な対応です。", ko: "정답입니다. 개별 실패를 재처리하는 것뿐 아니라, 같은 원인의 재발을 막는 검증을 상류에 두는 것이 근본적인 대응입니다." },
    C: { en: "大半の予測が正常でも全体を破棄することになり、実務上は過剰な対応です。", ko: "대부분의 예측이 정상이어도 전체를 폐기하게 되어, 실무상 과잉 대응입니다." },
    D: { en: "根拠のない値を予測結果として下流に流すことになり、誤った判断を招きます。", ko: "근거 없는 값을 예측 결과로 하류에 흘려보내게 되어 잘못된 판단을 초래합니다." }
  },
  explanationAll: {
    en: "バッチ推論では、入力の形式不正や欠損などにより一部の行だけ処理に失敗することがあります。結果にはエラーの情報が含まれるため、まずそれを抽出して原因を分析し、上流のデータ品質検証を強化して再発を防ぎます。この検証は BigQuery のクエリや Dataflow の処理として実装し、Agent Platform Pipelines のステップに組み込んでおくと、以後のジョブで自動的に適用されます。単に無視すると対象の漏れに気づけず、根拠のない値で埋めると誤った判断を招きます。全体を破棄する対応は実務上は過剰です。",
    ko: "배치 추론에서는 입력 형식 오류나 결측 등으로 일부 행만 처리에 실패하는 경우가 있습니다. 결과에 오류 정보가 들어 있으므로, 먼저 그것을 추출해 원인을 분석하고 상류의 데이터 품질 검증을 강화해 재발을 막습니다. 이 검증은 BigQuery 쿼리나 Dataflow 처리로 구현하고 Agent Platform Pipelines의 단계에 넣어 두면 이후 작업에 자동으로 적용됩니다. 단순히 무시하면 대상 누락을 알아차리지 못하고, 근거 없는 값으로 메우면 잘못된 판단을 초래합니다. 전체를 폐기하는 대응은 실무상 과잉입니다."
  },
  refs: [],
  keywords: [
    ["一部の行だけ予測が生成されず / エラーの情報", "행 단위 부분 실패(형식 오류·결측)", "B 정답"],
    ["原因を分析 / 品質検証を上流に追加", "재처리 + 재발 방지(근본 대응)", "B"],
    ["無視 / 一切使わない", "누락 방치 / 과잉 대응", "A, C 오답"],
    ["平均を割り当てて", "근거 없는 값을 예측으로 위장", "D 오답"]
  ],
  keywordNote: "운영 문제의 정답은 “이번 건 처리 + 재발 방지”가 함께 있는 보기입니다. 검증은 BigQuery 쿼리·Dataflow로 만들고 Pipelines 단계로 넣어 자동화합니다.",
  whyWrong: "",
  whyRight: "<pre><code>1. 오류 행 추출\n   SELECT * FROM predictions WHERE errors IS NOT NULL (출력 테이블의 오류 열)\n2. 원인 분석 → 예: 필수 특징 NULL, 범위 밖 값, 형식 불일치\n3. 상류 검증 추가 (재발 방지)\n   Pipelines: [데이터 추출] → [입력 검증(BigQuery 쿼리·Dataflow)] → [Batch Inference] → [결과 검사]\n   검증 실패 행은 격리 테이블로, 통과 행만 추론\n4. 오류 행은 원인 수정 후 재처리</code></pre><p>“이번 실패 처리”와 “같은 원인의 재발 방지”가 둘 다 들어간 것이 운영 정답입니다.</p>",
  others: {
    A: "오류 행이 조용히 빠진 채 하류로 넘어가 업무 판단에 누락이 생깁니다(예: 일부 고객만 점수 없음). 원인도 그대로 남아 다음 작업에서 반복됩니다.",
    C: "대부분 정상인 예측까지 버리는 과잉 대응입니다. 오류 행만 분리해 다루면 됩니다.",
    D: "평균값은 그 행의 입력과 무관한 값입니다. 예측처럼 보이는 가짜 값이 하류로 흘러 잘못된 판단을 부릅니다(3세트 Q33의 “고정값 반환으로 오류 은폐”와 같은 오답)."
  },
  rules: [
    ["배치 추론 결과 일부 행만 오류", "<b>오류 행 추출·원인 분석 + 상류 입력 품질 검증 추가</b>(Pipelines 단계로 자동화)"],
    ["온라인 추론에 예상 밖 형식 요청", "서빙 측 입력 검증 + 명시적 오류 반환(3세트 Q33)"],
    ["오류 무시·전체 폐기·평균값 채우기", "오답(누락 / 과잉 / 은폐)"]
  ],
  oneLine: "배치 추론에서 일부 행만 실패하면 오류 행을 뽑아 원인을 분석하고, 같은 원인을 막는 입력 품질 검증을 상류 파이프라인 단계에 추가합니다.",
  tip: "운영 문제의 보기 패턴: 무시(누락)·전부 폐기(과잉)·가짜 값(은폐)·원인 분석 + 재발 방지(정답)."
},
{
  id: 433,
  title: "엔드포인트 건전성 운영 지표 = 오류율·지연 백분위수 + 레플리카 수·CPU/가속기 사용률",
  added: "2026-12-11",
  tags: ["Agent Platform Inference", "Cloud Monitoring", "error rate", "latency percentile", "utilization"],
  mine: "BE",
  correct: "BC",
  section: "4.2",
  freq: "mid",
  freqNote: "서빙 운영 감시(4.2)의 기본 지표를 묻습니다. “이용자 품질(오류율·지연 백분위수·처리량) + 리소스 상태(레플리카 수·사용률)”, 학습 시 정보는 제외를 가져갑니다.",
  question: {
    en: "オンライン推論エンドポイントの健全性を継続的に監視します。運用の観点で追跡すべき指標として適切なものを 2 つ選んでください。",
    ko: "온라인 추론 엔드포인트의 건전성을 지속적으로 감시합니다. 운영 관점에서 추적해야 할 지표로 적절한 것을 2개 고르세요."
  },
  options: {
    A: { en: "モデルのトレーニングに使用したデータセットの行数", ko: "모델 학습에 사용한 데이터셋의 행 수" },
    B: { en: "リクエストのエラー率と、レイテンシのパーセンタイル値", ko: "요청 오류율과 지연 시간의 백분위수 값" },
    C: { en: "レプリカ数と、CPU またはアクセラレータの使用率", ko: "레플리카 수와 CPU 또는 가속기 사용률" },
    D: { en: "Model Registry に登録されているモデル バージョンの総数", ko: "Model Registry에 등록된 모델 버전 총수" },
    E: { en: "トレーニング ジョブが完了した時刻とその所要時間", ko: "학습 작업이 완료된 시각과 그 소요 시간" }
  },
  explanation: {
    A: { en: "学習時の属性であり、稼働中のエンドポイントの健全性を示すものではありません。", ko: "학습 시의 속성이며, 가동 중인 엔드포인트의 건전성을 나타내는 것이 아닙니다." },
    B: { en: "正解です。どれだけ失敗しているか、どれだけ待たされているかは、サービスの健全性を示す基本の指標です。", ko: "정답입니다. 얼마나 실패하고 있는지, 얼마나 기다리게 하는지는 서비스 건전성을 나타내는 기본 지표입니다." },
    C: { en: "正解です。資源が逼迫しているか、逆に過剰に確保されていないかを判断するための指標です。", ko: "정답입니다. 리소스가 부족한지, 반대로 과잉 확보되어 있지 않은지를 판단하기 위한 지표입니다." },
    D: { en: "管理上の情報であって、実行時のサービスの状態を表しません。", ko: "관리상의 정보일 뿐, 실행 시 서비스 상태를 나타내지 않습니다." },
    E: { en: "学習の実績であり、サービングの健全性を継続的に監視する指標にはなりません。", ko: "학습 실적이며, 서빙 건전성을 지속적으로 감시하는 지표가 되지 않습니다." }
  },
  explanationAll: {
    en: "サービングの運用監視では、利用者から見た品質を表す指標（エラー率、レイテンシのパーセンタイル値、スループット）と、資源の状態を表す指標（レプリカ数、CPU やアクセラレータの使用率）の両方を追跡します。前者は問題の発生を検知し、後者はその原因が資源の逼迫にあるのか、それとも別の要因かの切り分けに役立ちます。これらに加えて予測の分布の監視を組み合わせると、モデルの品質面の劣化も捉えられます。",
    ko: "서빙 운영 감시에서는 이용자 관점의 품질을 나타내는 지표(오류율, 지연 시간 백분위수, 처리량)와 리소스 상태를 나타내는 지표(레플리카 수, CPU나 가속기 사용률)를 모두 추적합니다. 전자는 문제 발생을 감지하고, 후자는 그 원인이 리소스 부족에 있는지 아니면 다른 요인인지를 가려내는 데 도움이 됩니다. 여기에 예측 분포 감시를 조합하면 모델 품질 면의 열화도 포착할 수 있습니다."
  },
  refs: [],
  keywords: [
    ["稼働中のエンドポイントの健全性 / 運用の観点", "실행 중(런타임) 상태를 나타내는 지표", "B, C 정답"],
    ["エラー率 / レイテンシのパーセンタイル値", "이용자 관점 품질(증상 감지)", "B"],
    ["レプリカ数 / アクセラレータの使用率", "리소스 상태(원인 구분·과부족 판단)", "C"],
    ["トレーニング ジョブが完了した時刻 / 行数 / バージョンの総数", "학습·관리 정보(런타임 아님)", "A, D, E 오답"]
  ],
  keywordNote: "“継続的に監視 / 健全性”는 지금 돌아가는 서비스의 상태입니다. 학습 때 일어난 일(행 수·학습 완료 시각·소요 시간)이나 관리 정보(버전 수)는 시간이 지나도 변하지 않으므로 감시 지표가 아닙니다.",
  whyWrong: "<p>E(학습 작업 완료 시각·소요 시간)를 골랐습니다. “모델이 언제 만들어졌나”는 신선도 판단에 참고는 되지만, <b>한 번 정해지면 변하지 않는 과거 실적</b>입니다. 엔드포인트가 지금 느린지·실패하는지·리소스가 부족한지를 알려 주지 않습니다. 운영 감시 지표는 <mark>시간에 따라 계속 변하고, 이상이 생기면 값이 튀는 것</mark>이어야 합니다.</p>",
  whyRight: "<pre><code>이용자 관점 품질 (증상: 무언가 잘못됐다)\n  오류율(5xx 비율), 지연 시간 p50·p95·p99, 처리량(QPS)\n리소스 상태 (원인: 왜 잘못됐나)\n  레플리카 수, CPU 사용률, GPU 듀티 사이클, 메모리\n판단 예\n  p99 지연↑ + GPU 사용률 95% + 레플리카 = 최대 → 리소스 부족(최대 레플리카↑)\n  p99 지연↑ + 사용률 낮음 → 다른 원인(외부 호출·코드·네트워크)</code></pre><p>B는 <mark>증상 감지</mark>, C는 <mark>원인 구분</mark>으로 역할이 다른 두 축입니다(다중 선택 = 다른 축). 평균이 아니라 <b>백분위수</b>를 보는 이유는 일부 요청만 아주 느린 꼬리 지연을 평균이 숨기기 때문입니다. 모델 품질 열화까지 보려면 예측 분포 감시(Model Monitoring)를 더합니다.</p>",
  others: {
    A: "학습 데이터 행 수는 학습 때 정해진 속성입니다. 서빙 상태와 무관합니다.",
    D: "Model Registry 버전 수는 관리 정보입니다. 엔드포인트가 정상인지 알려 주지 않습니다.",
    E: "학습 실적(완료 시각·소요 시간)은 학습 파이프라인 감시에는 쓰이지만, 서빙 건전성 지표가 아닙니다."
  },
  rules: [
    ["온라인 엔드포인트 건전성 지속 감시", "<b>오류율·지연 백분위수·처리량 + 레플리카 수·CPU/가속기 사용률</b>"],
    ["모델 품질 열화(라벨 늦음)", "입력·예측 분포 감시(Model Monitoring)"],
    ["학습 데이터 행 수·학습 완료 시각·버전 수", "오답(런타임 상태가 아님)"]
  ],
  oneLine: "엔드포인트 건전성은 이용자 관점(오류율·지연 백분위수)과 리소스 관점(레플리카 수·사용률) 두 축으로 감시합니다. 학습·관리 정보는 지표가 아닙니다.",
  tip: "“稼働中 / 継続的に監視”에서는 “지금 변하는 값인가?”로 거릅니다. 학습 때 정해진 값은 모두 오답입니다."
},
{
  id: 434,
  title: "여러 프로젝트에서 모델 공유 + 이중 관리 회피 = 한 프로젝트에서 관리 + 이용 측 서비스 계정에 IAM 권한 부여",
  added: "2026-12-11",
  tags: ["Model Registry", "IAM", "cross-project", "service account", "least privilege"],
  mine: "D",
  correct: "C",
  section: "4.1",
  freq: "high",
  freqNote: "Model Registry(4.1)와 IAM 권한 설계는 핵심 주제입니다. “실체는 한 곳, 다른 프로젝트는 서비스 계정에 권한 부여(최소 권한)”를 가져갑니다.",
  question: {
    en: "Agent Platform Model Registry で管理しているモデルを、複数のプロジェクトから利用したいという要望が出ています。モデルの成果物は一箇所で管理し、二重管理を避けたいです。最も適した方法はどれですか。",
    ko: "Agent Platform Model Registry에서 관리하고 있는 모델을 여러 프로젝트에서 이용하고 싶다는 요청이 나왔습니다. 모델 아티팩트는 한 곳에서 관리하고 이중 관리를 피하고 싶습니다. 가장 적합한 방법은 무엇입니까?"
  },
  options: {
    A: { en: "各プロジェクトにモデルの成果物をコピーして配布し、更新のたびにそれぞれの担当者が独立して管理する", ko: "각 프로젝트에 모델 아티팩트를 복사해 배포하고, 갱신할 때마다 각 담당자가 독립적으로 관리한다" },
    B: { en: "すべてのチームを単一のプロジェクトに統合し、環境の分離をやめる", ko: "모든 팀을 단일 프로젝트로 통합하고, 환경 분리를 그만둔다" },
    C: { en: "モデルを 1 つのプロジェクトで管理し、必要な権限を他プロジェクトの ID に付与する", ko: "모델을 하나의 프로젝트에서 관리하고, 필요한 권한을 다른 프로젝트의 ID에 부여한다" },
    D: { en: "モデルの成果物を公開バケットに置き、誰でも取得できるようにする", ko: "모델 아티팩트를 공개 버킷에 두고, 누구나 가져갈 수 있게 한다" }
  },
  explanation: {
    A: { en: "二重管理を避けたいという要件に反し、更新の反映漏れによるバージョンの不一致も生じます。", ko: "이중 관리를 피하고 싶다는 요건에 반하며, 갱신 반영 누락으로 인한 버전 불일치도 생깁니다." },
    B: { en: "モデル共有のために環境分離という別の重要な統制を犠牲にすることになり、影響が大きすぎます。", ko: "모델 공유를 위해 환경 분리라는 다른 중요한 통제를 희생하게 되어 영향이 너무 큽니다." },
    C: { en: "正解です。実体は一箇所に保ちながら、アクセス権の付与によって他プロジェクトからの利用を可能にできます。", ko: "정답입니다. 실체는 한 곳에 유지하면서 액세스 권한 부여로 다른 프로젝트에서의 이용을 가능하게 할 수 있습니다." },
    D: { en: "組織の資産を無制限に公開することになり、セキュリティ上受け入れられません。", ko: "조직의 자산을 무제한으로 공개하게 되어 보안상 받아들일 수 없습니다." }
  },
  explanationAll: {
    en: "モデルの成果物を一箇所で管理しつつ複数のプロジェクトから利用するには、実体を保持するプロジェクトに対して、利用側プロジェクトのサービス アカウントへ必要な権限を付与します。これにより二重管理を避けながら、アクセスの範囲を明示的に制御できます。コピーの配布はバージョンの不一致を招き、公開バケットの利用はセキュリティ上受け入れられません。",
    ko: "모델 아티팩트를 한 곳에서 관리하면서 여러 프로젝트에서 이용하려면, 실체를 보유한 프로젝트에 대해 이용 측 프로젝트의 서비스 계정에 필요한 권한을 부여합니다. 이렇게 하면 이중 관리를 피하면서 액세스 범위를 명시적으로 제어할 수 있습니다. 복사본 배포는 버전 불일치를 초래하고, 공개 버킷 이용은 보안상 받아들일 수 없습니다."
  },
  refs: [],
  keywords: [
    ["複数のプロジェクトから利用 / 一箇所で管理 / 二重管理を避けたい", "실체 1곳 + 접근만 넓힘", "C 정답"],
    ["他プロジェクトの ID に付与", "이용 측 서비스 계정에 IAM 역할(최소 권한)", "C"],
    ["公開バケット / 誰でも取得", "allUsers 공개 = 조직 자산 무제한 노출", "D 오답"],
    ["コピーして配布 / 単一のプロジェクトに統合", "이중 관리 / 환경 분리 희생", "A, B 오답"]
  ],
  keywordNote: "“한 곳에서 관리 + 여러 곳에서 이용”의 표준 답은 IAM 권한 부여입니다. 요건에 “보안”이라는 말이 없어도, 조직 자산을 누구나 받게 하는 보기는 항상 오답입니다.",
  whyWrong: "<p>D(공개 버킷)를 골랐습니다. 실체가 한 곳이고 모두가 가져갈 수 있으니 “한 곳 관리 + 여러 프로젝트 이용”은 만족하는 것처럼 보입니다. 하지만 “誰でも”는 <b>회사 밖 인터넷 전체</b>를 뜻합니다(<code>allUsers</code>). 모델 아티팩트는 학습 데이터의 특성이 담긴 조직 자산이라 무제한 공개는 보안상 불가합니다. 필요한 곳(다른 프로젝트)<b>에만</b> 접근을 열어 주는 것이 IAM 권한 부여입니다.</p>",
  whyRight: "<pre><code>프로젝트 ml-shared (실체: Model Registry + 아티팩트 GCS 버킷)\n  IAM 부여\n    serviceAccount:app@project-a.iam.gserviceaccount.com → roles/aiplatform.user(또는 필요한 최소 역할)\n    serviceAccount:app@project-b.iam.gserviceaccount.com → 버킷 roles/storage.objectViewer\n프로젝트 A·B\n  자기 서비스 계정으로 ml-shared의 모델을 참조·배포</code></pre><p><mark>실체는 한 곳</mark>(갱신 1회로 모두 반영, 버전 불일치 없음) + <mark>접근 범위를 명시적으로 통제</mark>(부여한 ID만, 최소 권한, 회수도 즉시). 프로젝트 분리(환경·과금·권한 경계)는 그대로 유지됩니다.</p>",
  others: {
    A: "프로젝트마다 복사하면 이중(다중) 관리가 되어 요건에 정면으로 어긋나고, 갱신 누락으로 프로젝트마다 다른 버전을 쓰게 됩니다.",
    B: "모델 하나를 공유하려고 프로젝트 분리(개발·운영 환경, 권한·과금 경계)라는 더 중요한 통제를 버리는 것은 영향이 너무 큽니다."
  },
  rules: [
    ["모델(리소스)을 여러 프로젝트에서 이용 + 실체는 한 곳", "<b>한 프로젝트에서 관리 + 이용 측 서비스 계정에 필요한 최소 IAM 권한 부여</b>"],
    ["프로젝트마다 복사", "오답(이중 관리·버전 불일치)"],
    ["공개 버킷(allUsers)", "오답(조직 자산 무제한 노출)"],
    ["프로젝트 통합", "오답(환경 분리 희생)"]
  ],
  oneLine: "모델을 여러 프로젝트에서 쓰면서 이중 관리를 피하려면, 한 프로젝트에서 관리하고 이용 측 프로젝트의 서비스 계정에 필요한 권한만 부여합니다.",
  tip: "“共有したい”의 정답은 거의 항상 “권한 부여(IAM)”입니다. 복사·공개·통합은 각각 이중 관리·보안·통제 희생으로 걸러집니다."
},
{
  id: 435,
  title: "“상한 도달” 오류로 요청 거부 = 먼저 해당 할당량(quota) 현재 값·상한 확인 → 필요 시 상향 신청",
  added: "2026-12-11",
  tags: ["Agent Platform Inference", "quota", "Cloud Monitoring", "exponential backoff", "endpoint"],
  mine: "B",
  correct: "D",
  section: "4.2",
  freq: "mid",
  freqNote: "온라인 서빙 확장(4.2)의 운영 세부입니다. “상한 도달 오류 = 할당량 확인·상향 신청, 재시도는 지수 백오프”만 가져가면 됩니다.",
  question: {
    en: "Agent Platform Endpoints に対するリクエスト数が想定を超え、一部のリクエストが上限に達したというエラーで拒否されるようになりました。最初に確認すべきことはどれですか。",
    ko: "Agent Platform Endpoints에 대한 요청 수가 예상을 넘어, 일부 요청이 상한에 도달했다는 오류로 거부되게 되었습니다. 가장 먼저 확인해야 할 것은 무엇입니까?"
  },
  options: {
    A: { en: "モデルを再トレーニングして精度を上げ、リクエスト数を減らせるようにする", ko: "모델을 재학습해 정확도를 올려 요청 수를 줄일 수 있게 한다" },
    B: { en: "クライアント側でリクエストのリトライ回数を増やし、拒否されても間隔を空けずに再送し続ける", ko: "클라이언트 측에서 요청 재시도 횟수를 늘리고, 거부되어도 간격을 두지 않고 계속 재전송한다" },
    C: { en: "エンドポイントを削除して作り直し、状態をリセットする", ko: "엔드포인트를 삭제하고 다시 만들어 상태를 초기화한다" },
    D: { en: "該当するリソースの割り当ての現在値と上限を確認し、必要なら引き上げを申請する", ko: "해당 리소스 할당량의 현재 값과 상한을 확인하고, 필요하면 상향을 신청한다" }
  },
  explanation: {
    A: { en: "モデルの精度と受け付けられるリクエスト数の上限には関係がありません。", ko: "모델 정확도와 받아들일 수 있는 요청 수의 상한에는 관계가 없습니다." },
    B: { en: "指数バックオフを伴う再試行は有効ですが、間隔を空けずに再送を増やすと負荷がさらに高まり状況が悪化します。", ko: "지수 백오프를 동반한 재시도는 유효하지만, 간격을 두지 않고 재전송을 늘리면 부하가 더 높아져 상황이 악화됩니다." },
    C: { en: "サービスを停止させるだけで、上限の値そのものは変わりません。", ko: "서비스를 정지시킬 뿐, 상한 값 자체는 바뀌지 않습니다." },
    D: { en: "正解です。上限に達したというエラーはリソースの割り当てが原因であることが多く、まず現状の値を確認するのが順当です。", ko: "정답입니다. 상한에 도달했다는 오류는 리소스 할당량이 원인인 경우가 많으므로, 먼저 현재 값을 확인하는 것이 순서에 맞습니다." }
  },
  explanationAll: {
    en: "上限に達したというエラーは、プロジェクトやリージョンに設定されたリソースの割り当てに起因することが多くあります。まず該当する割り当ての現在の使用量と上限を確認し、必要であれば引き上げを申請します。割り当ての使用状況は Cloud Monitoring の指標としても確認できるため、上限に近づいた時点でアラートを出す設定にしておくと、拒否が発生する前に対処できます。なおリクエスト レートの割り当ては共有のパブリック エンドポイントに適用されるもので、専用エンドポイントではサービング用の CPU や GPU の割り当てと最大レプリカ数の設定が実質的な上限を決めます。再送を行う場合も指数バックオフを併用し、間隔を空けない再送は避けます。",
    ko: "상한에 도달했다는 오류는 프로젝트나 리전에 설정된 리소스 할당량에서 비롯되는 경우가 많습니다. 먼저 해당 할당량의 현재 사용량과 상한을 확인하고, 필요하면 상향을 신청합니다. 할당량 사용 상황은 Cloud Monitoring 지표로도 확인할 수 있으므로, 상한에 가까워진 시점에 알림을 내도록 설정해 두면 거부가 발생하기 전에 대처할 수 있습니다. 또한 요청 레이트 할당량은 공유 공개 엔드포인트에 적용되는 것이며, 전용 엔드포인트에서는 서빙용 CPU나 GPU 할당량과 최대 레플리카 수 설정이 실질적인 상한을 정합니다. 재전송을 하는 경우에도 지수 백오프를 함께 쓰고, 간격 없는 재전송은 피합니다."
  },
  refs: [],
  keywords: [
    ["上限に達したというエラー", "프로젝트·리전 할당량(quota) 초과가 원인인 경우가 많음", "D 정답"],
    ["最初に確認すべき", "조치 전에 현재 값·상한부터 확인(진단 먼저)", "D"],
    ["間隔を空けずに再送し続ける", "재시도 폭주로 부하 악화(지수 백오프 없음)", "B 오답"],
    ["再トレーニング / 削除して作り直し", "정확도·상태와 상한 무관", "A, C 오답"]
  ],
  keywordNote: "“上限に達した” = 할당량. “最初に確認” = 진단(현재 값·상한) 먼저. 재시도는 정답의 보조 수단이며 반드시 지수 백오프를 붙입니다. 공유 공개 엔드포인트는 요청 레이트 할당량, 전용 엔드포인트는 CPU·GPU 할당량과 최대 레플리카 수가 실질 상한입니다.",
  whyWrong: "<p>B(간격 없이 재시도 반복)를 골랐습니다. “재시도로 회복”은 일시적 오류에는 맞는 발상이지만, 이번 오류는 <b>상한(할당량) 초과</b>라서 원인이 그대로인 한 재전송도 계속 거부됩니다. 게다가 <mark>간격 없이</mark> 다시 보내면 요청 수가 더 늘어 상한 초과가 악화됩니다(재시도 폭주). 재시도를 쓰더라도 <mark>지수 백오프</mark>(1초 → 2초 → 4초 … + 지터)를 붙이는 것이 원칙이고, 문제는 “最初に確認すべき”를 묻고 있으므로 먼저 <b>원인(할당량) 확인</b>이 와야 합니다.</p>",
  whyRight: "<pre><code>1. 확인: Cloud Console “IAM 및 관리자 → 할당량”(또는 Cloud Quotas)\n   해당 리소스(리전별 요청 레이트, 서빙용 CPU·GPU 등)의 현재 사용량 / 상한\n2. 부족하면 상향 신청\n3. 재발 방지: 할당량 사용률을 Cloud Monitoring 지표로 감시 → 80% 등에서 알림\n4. 클라이언트: 429 등 거부 시 지수 백오프 + 지터로 재시도</code></pre><p>공유 공개 엔드포인트는 <mark>요청 레이트 할당량</mark>이, 전용 엔드포인트는 <mark>서빙용 CPU·GPU 할당량 + 최대 레플리카 수</mark>가 실질 상한입니다.</p>",
  others: {
    A: "정확도를 올려도 들어오는 요청 수나 할당량 상한은 바뀌지 않습니다.",
    C: "엔드포인트를 다시 만들면 그동안 서비스가 멈출 뿐, 프로젝트·리전 할당량 값은 그대로입니다."
  },
  rules: [
    ["“상한 도달” 오류로 요청 거부", "<b>해당 할당량의 현재 값·상한 확인 → 필요 시 상향 신청</b>"],
    ["거부 전에 알아차리기", "할당량 사용률을 Cloud Monitoring으로 감시·알림"],
    ["재시도할 때", "지수 백오프 + 지터(간격 없는 재전송 금지)"],
    ["전용 엔드포인트의 실질 상한", "서빙용 CPU·GPU 할당량 + 최대 레플리카 수"],
    ["재학습·엔드포인트 재생성", "오답(상한과 무관)"]
  ],
  oneLine: "요청이 “상한 도달” 오류로 거부되면 먼저 해당 할당량의 현재 값과 상한을 확인하고 필요하면 상향을 신청합니다. 재시도는 지수 백오프로만 합니다.",
  tip: "“最初に確認すべき”는 진단 보기를 고르라는 신호입니다. 바로 조치하는 보기(재시도·재생성·재학습)보다 원인 확인 보기가 우선합니다."
},
{
  id: 436,
  title: "재학습 파이프라인 입력 테이블이 매번 바뀜 = 실행 시점 BigQuery 테이블 스냅샷 + 참조를 ML Metadata에 기록",
  added: "2026-12-11",
  tags: ["Pipelines", "BigQuery table snapshot", "ML Metadata", "lineage", "reproducibility"],
  mine: "A",
  correct: "A",
  section: "5.1",
  freq: "high",
  freqNote: "Pipelines·재학습의 재현성·리니지는 핵심 주제입니다. “계속 갱신되는 입력 = 실행 시점 스냅샷 + 참조를 메타데이터(아티팩트)로 기록”을 가져갑니다.",
  question: {
    en: "Agent Platform Pipelines で実行している再トレーニング パイプラインは、実行のたびに入力となる BigQuery のテーブルの中身が変わるため、過去の実行がどのデータを使ったのかを特定できません。最も適した対策はどれですか。",
    ko: "Agent Platform Pipelines에서 실행하고 있는 재학습 파이프라인은 실행할 때마다 입력이 되는 BigQuery 테이블의 내용이 바뀌기 때문에, 과거 실행이 어떤 데이터를 사용했는지 특정할 수 없습니다. 가장 적합한 대책은 무엇입니까?"
  },
  options: {
    A: { en: "実行時点のスナップショットを作成し、そのスナップショットへの参照を記録して使う", ko: "실행 시점의 스냅샷을 만들고, 그 스냅샷에 대한 참조를 기록해 사용한다" },
    B: { en: "実行のたびにテーブル名をパラメータで受け取り、担当者が正しい名前を入力する", ko: "실행할 때마다 테이블 이름을 파라미터로 받고, 담당자가 올바른 이름을 입력한다" },
    C: { en: "入力テーブルを読み取り専用にし、以後は一切更新しないという運用を定める", ko: "입력 테이블을 읽기 전용으로 하고, 이후 일절 갱신하지 않는다는 운영을 정한다" },
    D: { en: "パイプラインの実行ログを長期間保存し、必要になったら当時の状況を推測する", ko: "파이프라인 실행 로그를 장기간 저장하고, 필요해지면 당시 상황을 추측한다" }
  },
  explanation: {
    A: { en: "正解です。実行ごとに参照した時点のデータを特定でき、後から同じ条件で再現することも可能になります。", ko: "정답입니다. 실행마다 참조한 시점의 데이터를 특정할 수 있고, 나중에 같은 조건으로 재현하는 것도 가능해집니다." },
    B: { en: "人手の入力に依存するため誤りが混入しやすく、過去の実行の記録も残りません。", ko: "사람의 입력에 의존하므로 오류가 섞이기 쉽고, 과거 실행의 기록도 남지 않습니다." },
    C: { en: "データが更新されなくなると再トレーニングの意味自体が失われ、業務要件と両立しません。", ko: "데이터가 갱신되지 않으면 재학습의 의미 자체가 사라져 업무 요건과 양립하지 않습니다." },
    D: { en: "ログからデータの中身を復元することはできず、再現性の担保になりません。", ko: "로그에서 데이터 내용을 복원할 수는 없어 재현성의 담보가 되지 않습니다." }
  },
  explanationAll: {
    en: "入力データが継続的に更新される場合、実行時点のスナップショットを作成し、そのスナップショットへの参照をパイプラインのメタデータとして記録するのが定石です。BigQuery ではテーブル スナップショットを作成でき、その参照を Agent Platform ML Metadata にアーティファクトとして記録しておけば、実行と入力データの対応を後から機械的にたどれます。これにより各実行がどの時点のデータを使ったのかが明確になり、後から同じ条件で再現することもできます。人手の入力やログからの推測は、再現性の担保になりません。",
    ko: "입력 데이터가 지속적으로 갱신되는 경우, 실행 시점의 스냅샷을 만들고 그 스냅샷에 대한 참조를 파이프라인 메타데이터로 기록하는 것이 정석입니다. BigQuery에서는 테이블 스냅샷을 만들 수 있고, 그 참조를 Agent Platform ML Metadata에 아티팩트로 기록해 두면 실행과 입력 데이터의 대응을 나중에 기계적으로 추적할 수 있습니다. 이로써 각 실행이 어느 시점의 데이터를 사용했는지가 명확해지고, 나중에 같은 조건으로 재현할 수도 있습니다. 사람의 입력이나 로그로부터의 추측은 재현성의 담보가 되지 않습니다."
  },
  refs: [],
  keywords: [
    ["実行のたびに中身が変わる / どのデータを使ったのか特定できない", "입력 데이터 버전 고정 + 실행과의 연결 필요", "A 정답"],
    ["スナップショットへの参照を記録", "BigQuery 테이블 스냅샷 + ML Metadata 아티팩트(리니지)", "A"],
    ["担当者が正しい名前を入力 / 当時の状況を推測", "사람 의존·기록 없음, 로그로 데이터 복원 불가", "B, D 오답"],
    ["一切更新しない", "재학습의 의미 상실", "C 오답"]
  ],
  keywordNote: "“갱신은 계속하되, 실행마다 그 순간을 얼려 두고(스냅샷) 그 이름을 실행 기록에 남긴다”가 정석입니다. 데이터를 멈추는 보기(C)는 재학습 요건과 충돌합니다.",
  whyWrong: "",
  whyRight: "<pre><code>파이프라인 첫 단계\n  CREATE SNAPSHOT TABLE ds.train_snap_20261211\n    CLONE ds.train  (저장 비용 = 원본과의 차이분만)\n  → 스냅샷 참조를 출력 아티팩트(Dataset)로 → ML Metadata에 자동 기록\n이후 단계: 학습은 스냅샷을 입력으로 사용\n나중에\n  모델 v7 ← 실행 #42 ← 입력 ds.train_snap_20261211  (리니지로 기계적 추적)\n  같은 스냅샷으로 재실행 → 재현</code></pre><p>원본 테이블은 계속 갱신(재학습 의미 유지)하면서, <mark>실행마다 고정된 시점의 데이터</mark>와 <mark>실행 ↔ 데이터 대응 기록</mark>을 함께 남깁니다.</p>",
  others: {
    B: "테이블 이름을 사람이 넣으면 오타·착오가 섞이고, 어떤 이름을 넣었는지 기록도 체계적으로 남지 않습니다. 같은 이름이라도 내용이 바뀌는 문제는 그대로입니다.",
    C: "입력을 갱신하지 않으면 새 데이터로 다시 학습한다는 재학습 목적 자체가 사라집니다.",
    D: "로그에는 “어떤 테이블을 읽었다”는 흔적만 있고, 그 시점 테이블 내용은 없습니다. 추측은 재현이 아닙니다."
  },
  rules: [
    ["계속 갱신되는 입력 + 과거 실행이 쓴 데이터 특정·재현", "<b>실행 시점 스냅샷(BigQuery 테이블 스냅샷·GCS 객체 버전) + 참조를 ML Metadata에 아티팩트로 기록</b>"],
    ["여러 팀 공유 데이터셋이 몰래 갱신", "데이터셋 버전 관리 + 실험마다 참조 버전 기록(2세트 Q15)"],
    ["사람이 이름 입력·로그로 추측", "오답(오류·복원 불가)"],
    ["입력 갱신 중지", "오답(재학습 목적 상실)"]
  ],
  oneLine: "재학습 입력 테이블이 매번 바뀌면, 실행 시점에 BigQuery 테이블 스냅샷을 만들고 그 참조를 ML Metadata에 아티팩트로 기록해 실행과 데이터를 연결합니다.",
  tip: "재현성 문제의 정답 공식: “고정(스냅샷·다이제스트·시드) + 기록(메타데이터)”. 둘 중 하나만 있는 보기는 오답입니다."
},
{
  id: 437,
  title: "파이프라인 전체를 1개 컴포넌트로 = 단계별 캐시·재실행·리니지 기록을 잃음",
  added: "2026-12-11",
  tags: ["Pipelines", "component", "execution cache", "ML Metadata", "lineage"],
  mine: "B",
  correct: "B",
  section: "5.1",
  freq: "high",
  freqNote: "Pipelines 설계(5.1)의 기본 원리입니다. “파이프라인의 가치 = 단계 분할(캐시·실패 단계만 재실행·리니지), 너무 잘게는 기동 오버헤드”를 가져갑니다.",
  question: {
    en: "Agent Platform Pipelines のコンポーネントの粒度を設計しています。「データ取得から前処理、学習、評価、Model Registry への登録までをすべて 1 つのコンポーネントにまとめる」という案の主な問題点はどれですか。",
    ko: "Agent Platform Pipelines 컴포넌트의 세분성을 설계하고 있습니다. “데이터 수집부터 전처리, 학습, 평가, Model Registry 등록까지를 모두 1개의 컴포넌트로 묶는다”는 안의 주된 문제점은 무엇입니까?"
  },
  options: {
    A: { en: "コンポーネントのソースコードの行数が上限を超えて実行できなくなる", ko: "컴포넌트 소스 코드의 행 수가 상한을 넘어 실행할 수 없게 된다" },
    B: { en: "ステップ単位のキャッシュや再実行、リネージの記録ができなくなる", ko: "단계 단위의 캐시나 재실행, 리니지 기록을 할 수 없게 된다" },
    C: { en: "1 つのコンポーネントでは GPU を使用できなくなる", ko: "1개의 컴포넌트에서는 GPU를 사용할 수 없게 된다" },
    D: { en: "パイプラインの実行が必ず失敗するため、そもそも動作しない", ko: "파이프라인 실행이 반드시 실패하므로 애초에 동작하지 않는다" }
  },
  explanation: {
    A: { en: "行数に関するそのような制限はなく、一体化の本質的な問題ではありません。", ko: "행 수에 관한 그런 제한은 없으며, 일체화의 본질적인 문제가 아닙니다." },
    B: { en: "正解です。パイプラインとしての利点はステップの分割によって得られるため、一体化するとそれらが失われます。", ko: "정답입니다. 파이프라인으로서의 이점은 단계 분할로 얻어지므로, 일체화하면 그것들을 잃습니다." },
    C: { en: "コンポーネント単位でアクセラレータを指定でき、数によって使用可否が変わることはありません。", ko: "컴포넌트 단위로 가속기를 지정할 수 있으며, 개수에 따라 사용 가능 여부가 바뀌지는 않습니다." },
    D: { en: "一体化しても実行自体は可能で、問題は動作の可否ではなく保守性と運用性にあります。", ko: "일체화해도 실행 자체는 가능하며, 문제는 동작 여부가 아니라 유지보수성과 운영성에 있습니다." }
  },
  explanationAll: {
    en: "パイプラインの価値は処理をステップに分けることで生まれます。Agent Platform Pipelines ではステップ単位の実行キャッシュが利用でき、入出力アーティファクトとその関係は Agent Platform ML Metadata に記録されるため、系譜の追跡と失敗したステップだけの再実行が可能になります。すべてを 1 つのコンポーネントにまとめるとこれらの利点が失われ、変更のたびに全体をやり直すことになります。一方で細かく分けすぎると起動のオーバーヘッドが増えるため、意味のある単位でまとめるのが適切です。",
    ko: "파이프라인의 가치는 처리를 단계로 나누는 데서 생깁니다. Agent Platform Pipelines에서는 단계 단위의 실행 캐시를 이용할 수 있고, 입출력 아티팩트와 그 관계는 Agent Platform ML Metadata에 기록되므로 계보 추적과 실패한 단계만의 재실행이 가능해집니다. 모든 것을 1개의 컴포넌트로 묶으면 이런 이점을 잃고, 변경할 때마다 전체를 다시 하게 됩니다. 한편 너무 잘게 나누면 기동 오버헤드가 늘어나므로, 의미 있는 단위로 묶는 것이 적절합니다."
  },
  refs: [],
  keywords: [
    ["コンポーネントの粒度 / すべて 1 つにまとめる", "단계 경계가 사라짐", "B 정답"],
    ["ステップ単位のキャッシュ / 再実行 / リネージ", "파이프라인의 이점은 단계 분할에서 나옴", "B"],
    ["行数の上限 / GPU を使用できなくなる", "존재하지 않는 제약", "A, C 오답"],
    ["必ず失敗する", "실행은 됨, 문제는 유지보수·운영성", "D 오답"]
  ],
  keywordNote: "단계마다 입력·출력 아티팩트가 생겨야 캐시(같은 입력이면 건너뜀)·실패 단계부터 재실행·리니지 기록이 가능합니다. 반대로 너무 잘게 나누면 단계마다 컨테이너 기동 오버헤드가 붙습니다.",
  whyWrong: "",
  whyRight: "<pre><code>분할 (권장)\n  [수집] → dataset → [전처리] → features → [학습] → model → [평가] → metrics → [등록]\n  · 학습 코드만 수정 → 수집·전처리는 캐시 적중, 학습부터 실행\n  · 평가에서 실패 → 평가 단계만 재실행\n  · ML Metadata: model ← features ← dataset 리니지 자동 기록\n  · 단계별 리소스: 전처리 CPU, 학습만 GPU\n일체화\n  [전부] → 무엇을 바꿔도 처음부터 전부, 중간 아티팩트·리니지 없음</code></pre><p>세분성의 기준은 <mark>“의미 있는 단위(캐시·재실행·리소스가 갈리는 지점)”</mark>입니다. 너무 잘게 나누면 단계마다 컨테이너 기동 비용이 붙습니다.</p>",
  others: {
    A: "컴포넌트 코드 행 수 제한 같은 것은 없습니다.",
    C: "가속기는 컴포넌트 단위로 지정합니다. 오히려 일체화하면 전처리·평가까지 GPU 머신에서 돌게 되어 비용이 낭비됩니다(분할하면 학습 단계만 GPU).",
    D: "한 덩어리로도 실행은 됩니다. 문제는 동작 여부가 아니라 유지보수성·운영성입니다."
  },
  rules: [
    ["파이프라인 컴포넌트 세분성", "<b>의미 있는 단계로 분할</b>(단계별 캐시·실패 단계 재실행·리니지·단계별 리소스)"],
    ["전부 1개 컴포넌트", "오답(이점 상실, 변경마다 전체 재실행)"],
    ["지나치게 잘게 분할", "기동 오버헤드 증가(적당한 단위로 묶기)"]
  ],
  oneLine: "파이프라인의 이점(단계별 캐시·실패 단계만 재실행·ML Metadata 리니지)은 단계 분할에서 나오므로, 전부 1개 컴포넌트로 묶으면 모두 잃습니다.",
  tip: "“1つにまとめる / 一体化” 보기의 문제점을 물으면 답은 거의 항상 “캐시·재실행·리니지·재사용성 상실”입니다."
},
{
  id: 438,
  title: "새 정의로 과거 2년분 특징 재계산 = 백필(backfill), 각 시점에 당시 알 수 있던 정보만 사용(누수 방지)",
  added: "2026-12-11",
  guess: true,
  tags: ["Feature Store", "backfill", "data leakage", "point-in-time", "BigQuery"],
  mine: "A",
  correct: "A",
  section: "5.1",
  freq: "high",
  freqNote: "Feature Store·학습-서빙 일관성·데이터 누수는 핵심 주제입니다. “백필 = 과거분 재계산, 각 시점 기준(point-in-time)으로 계산해 미래 정보 혼입 방지”를 가져갑니다.",
  question: {
    en: "BigQuery をデータソースとする Agent Platform Feature Store で、特徴量の定義を変更したため、過去 2 年分のデータについても新しい定義で特徴量を計算し直す必要があります。この作業を表す用語と、実施上の注意点の組み合わせとして最も適切なものはどれですか。",
    ko: "BigQuery를 데이터 소스로 하는 Agent Platform Feature Store에서 특징량 정의를 변경했기 때문에, 과거 2년분 데이터에 대해서도 새 정의로 특징량을 다시 계산해야 합니다. 이 작업을 나타내는 용어와 실시상의 주의점의 조합으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "バックフィルであり、各時点で当時利用可能だった情報だけを使って計算する必要がある", ko: "백필이며, 각 시점에서 당시 이용 가능했던 정보만 사용해 계산해야 한다" },
    B: { en: "バックフィルであり、計算には常に最新時点の情報を使うのが正しい", ko: "백필이며, 계산에는 항상 최신 시점의 정보를 쓰는 것이 옳다" },
    C: { en: "ロールバックであり、以前の特徴量定義に戻して計算し直すことを意味する", ko: "롤백이며, 이전 특징량 정의로 되돌려 다시 계산하는 것을 의미한다" },
    D: { en: "カナリア リリースであり、一部のデータだけで先行して計算することを意味する", ko: "카나리 릴리스이며, 일부 데이터로만 먼저 계산하는 것을 의미한다" }
  },
  explanation: {
    A: { en: "正解です。過去に遡って計算する際に将来の情報を使ってしまうと、トレーニング データにリークが混入します。", ko: "정답입니다. 과거로 거슬러 올라가 계산할 때 미래의 정보를 써 버리면 학습 데이터에 누수가 섞입니다." },
    B: { en: "最新の情報を過去の時点の特徴量に使うと、未来の情報がトレーニングに混入してリークが生じます。", ko: "최신 정보를 과거 시점의 특징량에 쓰면 미래의 정보가 학습에 섞여 누수가 생깁니다." },
    C: { en: "ロールバックは以前の状態へ戻すことを指し、新しい定義で過去分を計算する作業とは異なります。", ko: "롤백은 이전 상태로 되돌리는 것을 가리키며, 새 정의로 과거분을 계산하는 작업과는 다릅니다." },
    D: { en: "カナリア リリースは新しい版を一部のトラフィックに限定して適用する手法で、過去データの再計算とは無関係です。", ko: "카나리 릴리스는 새 버전을 일부 트래픽에 한정해 적용하는 기법으로, 과거 데이터 재계산과는 무관합니다." }
  },
  explanationAll: {
    en: "過去のデータに遡って新しい定義の特徴量を計算する作業をバックフィルと呼びます。実施上の最大の注意点は、各時点の特徴量を計算する際に、その時点で利用可能だった情報だけを使うことです。最新時点の情報を使ってしまうと未来の情報がトレーニング データに混入し、評価が過大になったうえで本番では性能が出ないという事態を招きます。",
    ko: "과거 데이터로 거슬러 올라가 새 정의의 특징량을 계산하는 작업을 백필이라고 부릅니다. 실시상의 가장 큰 주의점은 각 시점의 특징량을 계산할 때 그 시점에 이용 가능했던 정보만 쓰는 것입니다. 최신 시점의 정보를 써 버리면 미래의 정보가 학습 데이터에 섞여, 평가가 과대해진 데다 프로덕션에서는 성능이 나오지 않는 사태를 초래합니다."
  },
  refs: [],
  keywords: [
    ["過去 2 年分を新しい定義で計算し直す", "백필(backfill) = 과거분 채워 넣기", "A·B(용어는 맞음)"],
    ["各時点で当時利用可能だった情報だけ", "포인트 인 타임(시점 기준) 계산", "A 정답"],
    ["常に最新時点の情報", "미래 정보 혼입 = 데이터 누수", "B 오답"],
    ["ロールバック / カナリア リリース", "되돌리기 / 일부 트래픽 선적용(용어 틀림)", "C, D 오답"]
  ],
  keywordNote: "용어로 C·D를 거르고, A·B는 주의점으로 가릅니다. “2024-03-01 시점 특징”은 2024-03-01까지의 데이터로만 계산해야 합니다. 그 이후 데이터가 섞이면 학습 때는 정확도가 높고 프로덕션에서는 떨어집니다.",
  whyWrong: "",
  whyRight: "<pre><code>새 정의: “최근 30일 구매 횟수”\n백필로 과거 각 시점 값 계산\n  2024-03-01 행 → 2024-01-31 ~ 2024-02-29 구매만 집계   ← 당시 알 수 있던 정보\n  (✕) 2026-12 기준 최신 집계를 2024-03-01 행에 붙임           ← 미래 정보 = 누수\nBigQuery 예\n  각 행의 feature_timestamp 이하 데이터만 WINDOW/JOIN 조건에 사용</code></pre><p>미래 정보가 섞이면 <mark>오프라인 평가는 과대, 프로덕션에서는 성능 급락</mark>입니다. 서빙 때는 그 순간까지의 데이터만 있으므로, 학습 데이터도 같은 조건으로 만들어야 학습-서빙이 일치합니다.</p>",
  others: {
    B: "용어(백필)는 맞지만 주의점이 반대입니다. 과거 시점의 특징에 최신 정보를 쓰면 미래 정보가 학습에 섞이는 누수가 됩니다.",
    C: "롤백은 이전 상태(옛 정의)로 되돌리는 것입니다. 새 정의로 과거분을 계산하는 이번 작업과 반대 방향입니다.",
    D: "카나리 릴리스는 새 버전을 일부 트래픽에만 먼저 적용하는 배포 기법입니다. 과거 데이터 재계산과 무관합니다."
  },
  rules: [
    ["특징 정의 변경 후 과거분 재계산", "<b>백필</b> + 각 시점에 당시 알 수 있던 정보만 사용(포인트 인 타임)"],
    ["계속 갱신되는 특징을 과거 라벨에 결합", "라벨 시점 값으로 포인트 인 타임 조회(2세트 Q8)"],
    ["과거 행에 최신 값 사용", "오답(미래 정보 누수)"],
    ["이전 정의로 되돌리기 / 일부 트래픽 선적용", "롤백 / 카나리(다른 개념)"]
  ],
  oneLine: "새 정의로 과거 특징을 다시 계산하는 작업이 백필이며, 각 시점 행은 그 시점까지 알 수 있던 정보로만 계산해야 미래 정보 누수를 막습니다.",
  tip: "용어 + 주의점 조합 문제는 먼저 용어로 2개를 거르고, 남은 2개 중 “누수·일관성”을 지키는 쪽을 고릅니다."
},
{
  id: 439,
  title: "새 모델 효과를 비즈니스 지표로 검증하는 A/B 테스트 = 이용자를 무작위로 그룹 배정 + 같은 기간 그룹별 비교",
  added: "2026-12-11",
  tags: ["A/B testing", "randomization", "business metrics", "Agent Platform Endpoints", "BigQuery"],
  mine: "D",
  correct: "D",
  section: ["4.1", "5.2"],
  freq: "high",
  freqNote: "롤아웃 전략(A/B·카나리)은 시험 가이드에 직접 나오는 핵심 항목입니다. “무작위 배정 + 동시기 비교(+ 표본 수·기간 사전 산정)”를 가져갑니다.",
  question: {
    en: "Agent Platform Endpoints にデプロイした新しいモデルの効果をビジネス指標で検証するため、A/B テストを継続的に実施できる仕組みを整えます。設計として最も適切なものはどれですか。",
    ko: "Agent Platform Endpoints에 배포한 새 모델의 효과를 비즈니스 지표로 검증하기 위해, A/B 테스트를 지속적으로 실시할 수 있는 구조를 갖춥니다. 설계로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "新モデルを午前中、旧モデルを午後に適用し、時間帯ごとの指標を比較する", ko: "새 모델을 오전에, 옛 모델을 오후에 적용해 시간대별 지표를 비교한다" },
    B: { en: "新モデルを一部の地域にのみ適用し、他地域の過去の実績と比較する", ko: "새 모델을 일부 지역에만 적용하고, 다른 지역의 과거 실적과 비교한다" },
    C: { en: "新モデルを全員に適用し、導入前の月と導入後の月の指標を比較する", ko: "새 모델을 전원에게 적용하고, 도입 전 달과 도입 후 달의 지표를 비교한다" },
    D: { en: "利用者を無作為に群へ割り当て、群ごとのビジネス指標を一定期間比較する", ko: "이용자를 무작위로 그룹에 배정하고, 그룹별 비즈니스 지표를 일정 기간 비교한다" }
  },
  explanation: {
    A: { en: "時間帯による利用者層や行動の違いがモデルの効果と混ざり、差の原因を切り分けられません。", ko: "시간대에 따른 이용자층이나 행동의 차이가 모델의 효과와 섞여, 차이의 원인을 구분할 수 없습니다." },
    B: { en: "地域差と時期の差が同時に混入するため、モデルの効果を分離して評価できません。", ko: "지역 차이와 시기 차이가 동시에 섞이므로, 모델의 효과를 분리해 평가할 수 없습니다." },
    C: { en: "季節性やキャンペーンなど他の変化と区別できず、モデルの効果を特定できません。", ko: "계절성이나 캠페인 등 다른 변화와 구별할 수 없어, 모델의 효과를 특정할 수 없습니다." },
    D: { en: "正解です。無作為な割り当てにより群間の条件が揃い、観測された差をモデルの効果として解釈できます。", ko: "정답입니다. 무작위 배정으로 그룹 간 조건이 갖춰져, 관측된 차이를 모델의 효과로 해석할 수 있습니다." }
  },
  explanationAll: {
    en: "モデルの効果をビジネス指標で検証するには、利用者を無作為に群へ割り当てて同時期に比較する設計が基本です。無作為化によって群間の条件が揃うため、観測された指標の差をモデルの効果として解釈できます。実装としては新旧のモデルをそれぞれ Agent Platform Endpoints にデプロイし、どちらに割り当てたかと利用者の行動を BigQuery に蓄積して群ごとに集計します。時間帯や地域、導入前後での比較は、モデル以外の要因が同時に変化するため効果を分離できません。あわせて必要な標本数と観測期間を事前に見積もっておくことも重要です。",
    ko: "모델의 효과를 비즈니스 지표로 검증하려면, 이용자를 무작위로 그룹에 배정해 같은 시기에 비교하는 설계가 기본입니다. 무작위화로 그룹 간 조건이 갖춰지므로, 관측된 지표의 차이를 모델의 효과로 해석할 수 있습니다. 구현으로는 신구 모델을 각각 Agent Platform Endpoints에 배포하고, 어느 쪽에 배정했는지와 이용자의 행동을 BigQuery에 축적해 그룹별로 집계합니다. 시간대나 지역, 도입 전후 비교는 모델 이외의 요인이 동시에 변하므로 효과를 분리할 수 없습니다. 아울러 필요한 표본 수와 관측 기간을 사전에 산정해 두는 것도 중요합니다."
  },
  refs: [],
  keywords: [
    ["利用者を無作為に群へ割り当て", "무작위화 → 그룹 간 조건이 같아짐", "D 정답"],
    ["一定期間 / 同時期に比較", "같은 기간이라 계절·캠페인 영향이 양쪽에 똑같이", "D"],
    ["午前中・午後 / 一部の地域", "시간대·지역 차이가 모델 효과와 섞임(교란)", "A, B 오답"],
    ["導入前の月と導入後の月", "계절성·캠페인 등 시기 차이와 구별 불가", "C 오답"]
  ],
  keywordNote: "A/B 테스트에서 “차이 = 모델 효과”라고 말하려면 모델 말고 다른 조건이 모두 같아야 합니다. 그 장치가 무작위 배정 + 동시기 비교입니다. 시간대·지역·전후 비교는 다른 요인(교란 변수)이 같이 바뀝니다.",
  whyWrong: "",
  whyRight: "<pre><code>배정: user_id 해시 → 50% A(옛 모델) / 50% B(새 모델)   (같은 사람은 항상 같은 그룹)\n서빙: 신구 모델을 각각 Agent Platform Endpoints에 배포, 앱이 배정에 따라 호출\n기록: (user_id, group, model_version, 행동·전환) → BigQuery\n분석: 같은 기간 그룹별 전환율·매출 비교 + 유의성 검정\n사전: 필요한 표본 수·관측 기간 산정(효과 크기·검정력)</code></pre><p>무작위 배정이면 시간대·지역·계절·캠페인 같은 다른 요인이 <mark>두 그룹에 똑같이</mark> 걸리므로, 남은 차이를 <mark>모델의 효과</mark>로 해석할 수 있습니다.</p>",
  others: {
    A: "오전·오후는 이용자층과 행동이 다릅니다(출근 전 vs 퇴근 후). 차이가 모델 때문인지 시간대 때문인지 가를 수 없습니다.",
    B: "지역 차이(소득·문화)와 시기 차이(과거 실적)가 동시에 섞여 모델 효과를 분리할 수 없습니다.",
    C: "도입 전후 비교는 계절성·캠페인·시장 변화가 함께 바뀝니다. 12월 매출이 올라도 모델 덕인지 연말 덕인지 모릅니다."
  },
  rules: [
    ["새 모델 효과를 비즈니스 지표로 검증", "<b>이용자 무작위 그룹 배정 + 같은 기간 그룹별 비교</b>(배정·행동을 BigQuery에 기록, 표본 수·기간 사전 산정)"],
    ["새 버전을 소량 트래픽으로 안전 확인", "카나리(트래픽 분할 소량 → 확대)"],
    ["결과 반환 없이 실트래픽 검증", "섀도 배포(미러링)"],
    ["시간대·지역·도입 전후 비교", "오답(다른 요인과 효과가 섞임)"]
  ],
  oneLine: "새 모델의 비즈니스 효과를 검증하는 A/B 테스트는 이용자를 무작위로 그룹에 배정해 같은 기간에 비교해야 다른 요인과 모델 효과가 섞이지 않습니다.",
  tip: "“효과를 분리·특정”하는 설계 문제는 “무작위 + 동시기”가 들어간 보기가 정답입니다. 전후 비교·지역 비교는 항상 교란이 섞입니다."
},
{
  id: 440,
  title: "개발·스테이징·프로덕션 ML 인프라 구성을 동일하게 = IaC(코드로 정의) + 환경별 차이는 파라미터 + Cloud Build로 적용",
  added: "2026-12-11",
  tags: ["IaC", "Terraform", "Cloud Build", "environments", "Pipelines"],
  mine: "C",
  correct: "C",
  section: "5.2",
  freq: "high",
  freqNote: "CI/CD와 환경 분리 운영(5.2)의 기본입니다. “IaC(Infrastructure as Code, 코드형 인프라) + 환경 차이는 파라미터 + 리포지토리·Cloud Build로 리뷰·적용”을 가져갑니다.",
  question: {
    en: "ML のインフラ構成（Agent Platform Pipelines の実行に使う IAM の権限、Cloud Storage のバケット、ネットワーク設定など）を、開発・ステージング・本番の 3 環境で同一に保ちたいと考えています。最も適した進め方はどれですか。",
    ko: "ML 인프라 구성(Agent Platform Pipelines 실행에 쓰는 IAM 권한, Cloud Storage 버킷, 네트워크 설정 등)을 개발·스테이징·프로덕션 3개 환경에서 동일하게 유지하고 싶습니다. 가장 적합한 진행 방식은 무엇입니까?"
  },
  options: {
    A: { en: "本番の構成を手作業で作り、他の環境はその画面を見ながら同じ設定を再現する", ko: "프로덕션 구성을 수작업으로 만들고, 다른 환경은 그 화면을 보면서 같은 설정을 재현한다" },
    B: { en: "各環境の担当者に構成の裁量を委ね、必要に応じて相談する運用にする", ko: "각 환경 담당자에게 구성 재량을 맡기고, 필요에 따라 상담하는 운영으로 한다" },
    C: { en: "構成をコードとして定義し、環境ごとの差分はパラメータで表現して適用する", ko: "구성을 코드로 정의하고, 환경별 차이는 파라미터로 표현해 적용한다" },
    D: { en: "3 環境を統合して 1 つにまとめ、構成が異なる状態そのものをなくす", ko: "3개 환경을 통합해 하나로 묶어, 구성이 다른 상태 자체를 없앤다" }
  },
  explanation: {
    A: { en: "手作業による再現は誤りと差異が避けられず、変更のたびに全環境で同じ作業が必要になります。", ko: "수작업 재현은 오류와 차이를 피할 수 없고, 변경할 때마다 모든 환경에서 같은 작업이 필요해집니다." },
    B: { en: "環境間の差異が積み重なり、開発では動くのに本番で動かないという問題の温床になります。", ko: "환경 간 차이가 쌓여, 개발에서는 동작하는데 프로덕션에서는 동작하지 않는 문제의 온상이 됩니다." },
    C: { en: "正解です。同じ定義を各環境に適用することで構成のずれを防ぎ、変更もレビューを経て反映できます。", ko: "정답입니다. 같은 정의를 각 환경에 적용함으로써 구성 어긋남을 막고, 변경도 리뷰를 거쳐 반영할 수 있습니다." },
    D: { en: "環境分離という重要な統制を放棄することになり、要件に対する適切な解決ではありません。", ko: "환경 분리라는 중요한 통제를 포기하게 되어, 요건에 대한 적절한 해결이 아닙니다." }
  },
  explanationAll: {
    en: "複数環境で構成を同一に保つには、インフラの構成をコードとして定義し、バージョン管理したうえで各環境へ適用します。プロジェクト ID やマシンサイズといった環境固有の値はパラメータとして外出しし、構成の本体は共有します。定義はリポジトリで管理し、Cloud Build のパイプラインから各環境へ適用する流れにしておくと、変更の履歴と承認も一元化できます。これにより環境間のずれを防ぎ、変更もレビューを経て反映できます。手作業による再現は差異の蓄積を招き、環境の統合は分離の目的を損ないます。",
    ko: "여러 환경에서 구성을 동일하게 유지하려면, 인프라 구성을 코드로 정의하고 버전 관리한 뒤 각 환경에 적용합니다. 프로젝트 ID나 머신 크기 같은 환경 고유의 값은 파라미터로 빼내고, 구성 본체는 공유합니다. 정의는 리포지토리에서 관리하고 Cloud Build 파이프라인에서 각 환경에 적용하는 흐름으로 해 두면, 변경 이력과 승인도 일원화할 수 있습니다. 이로써 환경 간 어긋남을 막고, 변경도 리뷰를 거쳐 반영할 수 있습니다. 수작업 재현은 차이 축적을 초래하고, 환경 통합은 분리의 목적을 해칩니다."
  },
  refs: [],
  keywords: [
    ["3 環境で同一に保ちたい", "구성 드리프트(환경 간 어긋남) 방지", "C 정답"],
    ["構成をコードとして定義 / 差分はパラメータ", "IaC + 환경 변수화(프로젝트 ID·머신 크기)", "C"],
    ["手作業 / 担当者に裁量", "사람 의존 → 차이 축적", "A, B 오답"],
    ["3 環境を統合", "환경 분리라는 통제 포기", "D 오답"]
  ],
  keywordNote: "“여러 환경을 같게 + 변경 리뷰” = IaC(Infrastructure as Code, 코드형 인프라. 예: Terraform). 본체 1개 + 환경별 값만 파라미터, 리포지토리 → Cloud Build로 적용하면 이력·승인도 한곳에 남습니다.",
  whyWrong: "",
  whyRight: "<pre><code>infra/\n  main.tf            ← 본체(IAM 바인딩·GCS 버킷·VPC·Pipelines 서비스 계정) 1벌\n  envs/dev.tfvars    project_id=ml-dev  machine=n2-standard-4\n  envs/stg.tfvars    project_id=ml-stg  machine=n2-standard-8\n  envs/prod.tfvars   project_id=ml-prod machine=n2-standard-8\n흐름\n  PR → 리뷰·plan 확인 → merge → Cloud Build 트리거 → dev → stg → prod 순서로 apply</code></pre><p>같은 정의를 모든 환경에 적용하니 <mark>구성 어긋남이 생기지 않고</mark>, 변경은 <mark>PR 리뷰·이력·승인</mark>을 거칩니다. 환경 분리(프로젝트 경계)는 그대로 유지됩니다.</p>",
  others: {
    A: "화면을 보며 손으로 따라 만들면 빠뜨림·오타가 생기고, 변경할 때마다 3번 반복해야 합니다.",
    B: "담당자마다 다르게 설정하면 차이가 쌓여 “개발에서는 되는데 프로덕션에서는 안 되는” 문제가 생깁니다.",
    D: "구성 차이를 없애려고 환경 분리(권한·과금·장애 영향 경계)를 버리는 것은 목적을 해칩니다(4세트 Q34·Q36과 같은 유형의 오답)."
  },
  rules: [
    ["여러 환경(개발·스테이징·프로덕션)의 인프라 구성을 동일하게", "<b>IaC로 정의 + 환경별 값은 파라미터 + 리포지토리·Cloud Build로 리뷰·적용</b>"],
    ["수작업 재현·담당자 재량", "오답(차이 축적)"],
    ["환경 통합", "오답(환경 분리 포기)"]
  ],
  oneLine: "여러 환경의 ML 인프라 구성을 같게 유지하려면, 구성을 코드(IaC)로 정의하고 환경별 차이만 파라미터로 둔 뒤 Cloud Build로 각 환경에 적용합니다.",
  tip: "“同一に保つ / ずれを防ぐ”가 보이면 IaC, “手作業 / 担当者に委ねる”는 오답, “統合して一つに”는 통제 포기로 오답입니다."
},
{
  id: 441,
  title: "규제 환경 파이프라인 데이터를 승인된 경계 밖으로 반출 금지 = VPC Service Controls 서비스 경계",
  added: "2026-12-11",
  tags: ["VPC Service Controls", "service perimeter", "data exfiltration", "Pipelines", "security"],
  mine: "B",
  correct: "B",
  section: "5.1",
  freq: "high",
  freqNote: "보안·데이터 반출 방지는 모든 Professional 시험의 단골이고, PMLE에서도 파이프라인·노트북 문맥으로 나옵니다. “반출 방지 = VPC Service Controls(예방), 감사 로그 = 사후, 암호화 = 다른 축”을 가져갑니다.",
  question: {
    en: "規制の厳しい環境で ML パイプラインを実行します。パイプラインが処理するデータが、承認された境界の外へ持ち出されないようにする必要があります。最も適した統制はどれですか。",
    ko: "규제가 엄격한 환경에서 ML 파이프라인을 실행합니다. 파이프라인이 처리하는 데이터가 승인된 경계 밖으로 반출되지 않도록 해야 합니다. 가장 적합한 통제는 무엇입니까?"
  },
  options: {
    A: { en: "パイプラインの実行ログを監査し、不審な操作が見つかったら事後に対応する", ko: "파이프라인 실행 로그를 감사하고, 수상한 조작이 발견되면 사후에 대응한다" },
    B: { en: "VPC Service Controls のサービス境界を設定し、境界外への API 経由の持ち出しを防ぐ", ko: "VPC Service Controls의 서비스 경계를 설정해, 경계 밖으로의 API 경유 반출을 막는다" },
    C: { en: "パイプラインのサービス アカウントに強い権限を与え、代わりに操作を記録する", ko: "파이프라인의 서비스 계정에 강한 권한을 주고, 대신 조작을 기록한다" },
    D: { en: "処理するデータをすべて暗号化し、境界の設定は行わない", ko: "처리하는 데이터를 모두 암호화하고, 경계 설정은 하지 않는다" }
  },
  explanation: {
    A: { en: "事後の検出であり、持ち出しそのものを防ぐ統制にはなりません。", ko: "사후 탐지이며, 반출 자체를 막는 통제가 되지 않습니다." },
    B: { en: "正解です。認証情報が漏洩した場合でも、境界の外側へデータを持ち出す操作自体を防げます。", ko: "정답입니다. 인증 정보가 유출된 경우에도 경계 바깥으로 데이터를 반출하는 조작 자체를 막을 수 있습니다." },
    C: { en: "権限を広げる方向の対応であり、データ持ち出しのリスクをむしろ高めます。", ko: "권한을 넓히는 방향의 대응이며, 데이터 반출 위험을 오히려 높입니다." },
    D: { en: "暗号化は保護の手段ですが、正当な権限を持つ主体による境界外への持ち出しは防げません。", ko: "암호화는 보호 수단이지만, 정당한 권한을 가진 주체에 의한 경계 밖 반출은 막을 수 없습니다." }
  },
  explanationAll: {
    en: "VPC Service Controls はサービス境界を定義し、境界内のリソースに対する API 経由のアクセスを制限する仕組みです。境界の外側へデータをコピーするような操作を防げるため、認証情報が漏洩した場合でもデータの持ち出しを阻止できます。監査ログは事後の検出、暗号化は保存時と転送時の保護であり、いずれも境界を越える操作そのものを止める統制ではありません。",
    ko: "VPC Service Controls는 서비스 경계를 정의해, 경계 안 리소스에 대한 API 경유 액세스를 제한하는 구조입니다. 경계 바깥으로 데이터를 복사하는 등의 조작을 막을 수 있으므로, 인증 정보가 유출된 경우에도 데이터 반출을 저지할 수 있습니다. 감사 로그는 사후 탐지, 암호화는 저장 시와 전송 시의 보호이며, 어느 쪽도 경계를 넘는 조작 자체를 멈추는 통제가 아닙니다."
  },
  refs: [],
  keywords: [
    ["承認された境界の外へ持ち出されない", "데이터 반출(exfiltration) 예방", "B 정답"],
    ["サービス境界 / API 経由の持ち出し", "VPC Service Controls: 경계 밖 프로젝트·리소스로의 API 복사 차단", "B"],
    ["監査し…事後に対応", "사후 탐지(예방 아님)", "A 오답"],
    ["強い権限 / すべて暗号化", "권한 확대(위험↑) / 정당한 권한자의 반출은 못 막음", "C, D 오답"]
  ],
  keywordNote: "“持ち出し(반출)를 막는다”는 예방 통제를 묻습니다. IAM은 “누가”를, VPC Service Controls는 “경계 밖으로 나가는가”를 통제하므로 자격 증명이 유출돼도 경계 밖 복사는 막힙니다.",
  whyWrong: "",
  whyRight: "<pre><code>서비스 경계 \"ml-regulated\"\n  포함 프로젝트: ml-prod (Pipelines·GCS·BigQuery)\n  제한 서비스: aiplatform, storage, bigquery …\n결과\n  경계 안 → 경계 안: 허용 (파이프라인 정상 동작)\n  경계 안 데이터 → 경계 밖 버킷·프로젝트로 복사: 거부\n  유출된 키로 경계 밖에서 API 호출: 거부</code></pre><p>IAM이 <b>누가</b> 접근하는지를 정한다면, VPC Service Controls는 <mark>데이터가 경계를 넘는지</mark>를 정합니다. 그래서 <mark>정당한 권한·유출된 자격 증명이 있어도</mark> 경계 밖 반출을 막습니다. 감사 로그는 함께 쓰는 사후 탐지 수단입니다.</p>",
  others: {
    A: "감사 로그는 일이 벌어진 뒤 찾아내는 사후 탐지입니다. 이미 반출된 데이터는 되돌릴 수 없습니다.",
    C: "강한 권한은 반출 위험을 키우는 방향입니다. 최소 권한이 원칙이고, 기록은 예방이 아닙니다.",
    D: "암호화(저장·전송 시)는 도난된 디스크나 도청을 막지만, 복호화 권한을 가진 주체가 경계 밖으로 복사하는 것은 막지 못합니다."
  },
  rules: [
    ["데이터를 승인된 경계 밖으로 반출 금지(규제 환경)", "<b>VPC Service Controls 서비스 경계</b>"],
    ["노트북 인터넷 금지", "외부 IP 없음 + Private Google Access + VPC Service Controls(Q11)"],
    ["누가 무엇에 접근하나", "IAM 최소 권한"],
    ["감사 로그 사후 대응·권한 확대·암호화만", "오답(예방 아님 / 위험↑ / 다른 축)"]
  ],
  oneLine: "파이프라인 데이터가 승인된 경계 밖으로 나가지 않게 하려면 VPC Service Controls 서비스 경계를 설정합니다. 자격 증명이 유출돼도 경계 밖 API 반출이 막힙니다.",
  tip: "“持ち出し / 境界” = VPC Service Controls. 감사 로그(사후)·암호화(다른 보호 축)·IAM(누가)은 반출 예방의 정답이 아닙니다."
},
{
  id: 442,
  title: "감사: 프로덕션 모델별 생성 실행·데이터·코드 목록 제출 = 파이프라인이 기록한 ML Metadata에서 계보 조회·리포트 생성",
  added: "2026-12-11",
  tags: ["ML Metadata", "lineage", "Pipelines", "audit", "artifact"],
  mine: "C",
  correct: "C",
  section: "5.1",
  freq: "high",
  freqNote: "ML Metadata 리니지는 시험 가이드에 이름이 나오는 항목이고 1·2세트에도 나왔습니다. “모델에서 거슬러 올라가는 추적 = ML Metadata 계보 조회”를 가져갑니다.",
  question: {
    en: "監査部門から「本番で稼働している各モデルについて、Agent Platform Pipelines のどの実行から生まれ、どのデータとどのコードを使ったのかを一覧で提出せよ」と要求されました。最も効率的な対応はどれですか。",
    ko: "감사 부서로부터 “프로덕션에서 가동 중인 각 모델에 대해, Agent Platform Pipelines의 어느 실행에서 생겨났고 어떤 데이터와 어떤 코드를 사용했는지를 목록으로 제출하라”는 요구를 받았습니다. 가장 효율적인 대응은 무엇입니까?"
  },
  options: {
    A: { en: "各担当者に、記憶と手元の記録をもとに使用したデータとコードを報告してもらう", ko: "각 담당자에게 기억과 수중의 기록을 바탕으로 사용한 데이터와 코드를 보고하게 한다" },
    B: { en: "本番のモデル ファイルを解析し、そこから使用されたデータを推定する", ko: "프로덕션 모델 파일을 분석해 거기서 사용된 데이터를 추정한다" },
    C: { en: "パイプラインが記録したメタデータから、モデルごとの系譜を照会してレポートを生成する", ko: "파이프라인이 기록한 메타데이터에서 모델별 계보를 조회해 리포트를 생성한다" },
    D: { en: "Cloud Billing の明細から、各モデルの学習に使われた計算資源を集計する", ko: "Cloud Billing 명세에서 각 모델의 학습에 쓰인 컴퓨팅 자원을 집계한다" }
  },
  explanation: {
    A: { en: "網羅性と正確性が担保されず、監査の証跡としての信頼性も低くなります。", ko: "망라성과 정확성이 담보되지 않고, 감사 증적으로서의 신뢰성도 낮아집니다." },
    B: { en: "学習済みの重みから入力データやコードを特定することはできません。", ko: "학습된 가중치로부터 입력 데이터나 코드를 특정할 수는 없습니다." },
    C: { en: "正解です。実行ごとに記録された入出力の関係をたどれば、必要な情報を機械的に抽出できます。", ko: "정답입니다. 실행마다 기록된 입출력 관계를 따라가면 필요한 정보를 기계적으로 추출할 수 있습니다." },
    D: { en: "費用の内訳が分かるだけで、どのデータとコードから生成されたかは特定できません。", ko: "비용 내역을 알 수 있을 뿐, 어떤 데이터와 코드에서 생성되었는지는 특정할 수 없습니다." }
  },
  explanationAll: {
    en: "パイプラインの実行では、入力データセット、実行したコンポーネント、生成されたモデルといったアーティファクトとその関係がメタデータとして記録されます。Agent Platform Pipelines ではこの記録先が Agent Platform ML Metadata であり、アーティファクト間の関係を照会すれば、モデルから遡って生成元のデータとコードを機械的に特定でき、監査への提出資料も自動生成できます。人手の報告やモデル ファイルの解析、課金明細からの推定では、正確な証跡になりません。",
    ko: "파이프라인 실행에서는 입력 데이터셋, 실행한 컴포넌트, 생성된 모델 같은 아티팩트와 그 관계가 메타데이터로 기록됩니다. Agent Platform Pipelines에서는 이 기록처가 Agent Platform ML Metadata이며, 아티팩트 간 관계를 조회하면 모델에서 거슬러 올라가 생성원 데이터와 코드를 기계적으로 특정할 수 있고, 감사 제출 자료도 자동 생성할 수 있습니다. 사람의 보고나 모델 파일 분석, 과금 명세로부터의 추정으로는 정확한 증적이 되지 않습니다."
  },
  refs: [],
  keywords: [
    ["どの実行から生まれ、どのデータとどのコード", "모델 → 실행 → 입력 데이터·컴포넌트(코드) 계보", "C 정답"],
    ["メタデータから系譜を照会", "ML Metadata 리니지 조회 → 리포트 자동 생성", "C"],
    ["記憶と手元の記録 / モデル ファイルを解析", "망라성·정확성 없음 / 가중치로 입력 특정 불가", "A, B 오답"],
    ["Cloud Billing の明細", "비용 내역일 뿐", "D 오답"]
  ],
  keywordNote: "“어디서 왔나(계보)”를 묻는 감사 요구 = ML Metadata. 파이프라인이 아티팩트(데이터셋·모델)와 실행(컴포넌트·이미지·파라미터)의 관계를 자동 기록하므로 모델에서 거꾸로 따라가면 됩니다.",
  whyWrong: "",
  whyRight: "<pre><code>ML Metadata 계보 (파이프라인이 자동 기록)\n  Model v7 (프로덕션)\n    ← Execution: train  (컨테이너 이미지 다이제스트 = 코드, 파라미터)\n        ← Artifact: features_20261201\n            ← Execution: preprocess\n                ← Artifact: dataset = bq://ds.train_snap_20261201\n  PipelineJob: retrain-20261201 (Git 커밋 SHA 라벨)\n조회 → 모델별 (실행·데이터·코드) 표 → 리포트 자동 생성</code></pre><p>사람의 기억·추정이 아니라 <mark>실행 때 기계가 남긴 기록</mark>이므로 망라성·정확성이 보장되는 감사 증적이 됩니다. 데이터를 스냅샷으로 고정(4세트 Q36)하고 코드를 다이제스트로 고정(2세트 Q10)해 두면 계보의 각 노드가 재현 가능한 실체를 가리킵니다.</p>",
  others: {
    A: "사람의 기억·개인 기록은 빠짐·착오가 생기고, 감사 증적으로 신뢰받지 못합니다.",
    B: "가중치는 학습 결과일 뿐, 어떤 데이터·코드로 만들었는지 역산할 수 없습니다.",
    D: "과금 명세는 비용·자원량만 보여 주고, 데이터·코드와의 연결은 없습니다."
  },
  rules: [
    ["프로덕션 모델의 생성 실행·데이터·코드 추적(감사)", "<b>ML Metadata 계보 조회 → 리포트 자동 생성</b>"],
    ["나중에 추적 가능하게 하려면(설계 시)", "컴포넌트 입출력을 아티팩트로 선언(2세트 Q43)"],
    ["사람 보고·모델 파일 분석·과금 명세", "오답(증적 불가)"]
  ],
  oneLine: "프로덕션 모델이 어느 실행·데이터·코드에서 나왔는지 감사에 제출하려면, 파이프라인이 ML Metadata에 자동 기록한 계보를 조회해 리포트를 생성합니다.",
  tip: "“どの実行 / どのデータ / 系譜 / 証跡” = ML Metadata 리니지. 사람·추정·과금 보기는 모두 오답입니다."
},
{
  id: 443,
  title: "검증 통과 모델이 프로덕션에서 문제 → 단계적 반영 + 즉시 되돌리기, 그리고 재현 테스트를 검증 단계에 추가(2개 선택)",
  added: "2026-12-11",
  tags: ["CI/CD", "Cloud Build", "Pipelines", "canary", "rollback", "regression test"],
  mine: "AC",
  correct: "AE",
  section: "5.2",
  freq: "high",
  freqNote: "CI/CD·롤아웃·재발 방지는 핵심 주제입니다. “영향 한정(단계적 반영·롤백) + 재발 방지(재현 테스트를 파이프라인 검증 단계로)” 두 축을 가져갑니다.",
  question: {
    en: "Agent Platform Pipelines と Cloud Build による自動デプロイの仕組みを導入した直後、検証を通過したはずのモデルが本番で問題を起こしました。今後に備えた運用として適切なものを 2 つ選んでください。",
    ko: "Agent Platform Pipelines와 Cloud Build에 의한 자동 배포 구조를 도입한 직후, 검증을 통과했어야 할 모델이 프로덕션에서 문제를 일으켰습니다. 앞으로에 대비한 운영으로 적절한 것을 2개 고르세요."
  },
  options: {
    A: { en: "旧バージョンを残したまま新バージョンを段階的に反映し、指標が悪化したら配分を戻す", ko: "옛 버전을 남긴 채 새 버전을 단계적으로 반영하고, 지표가 악화되면 배분을 되돌린다" },
    B: { en: "自動デプロイを取りやめ、すべてのデプロイを手作業に戻す", ko: "자동 배포를 그만두고, 모든 배포를 수작업으로 되돌린다" },
    C: { en: "本番での問題が起きた場合に備え、モデルの再トレーニングを毎日実行する設定にする", ko: "프로덕션에서 문제가 일어날 경우에 대비해, 모델 재학습을 매일 실행하는 설정으로 한다" },
    D: { en: "デプロイの前に必ず責任者が全予測結果を目視で確認する手順を追加する", ko: "배포 전에 반드시 책임자가 모든 예측 결과를 육안으로 확인하는 절차를 추가한다" },
    E: { en: "本番で観測された不具合を再現する検証を、以後のパイプラインの検証ステップに追加する", ko: "프로덕션에서 관측된 결함을 재현하는 검증을, 이후 파이프라인의 검증 단계에 추가한다" }
  },
  explanation: {
    A: { en: "正解です。影響範囲を限定しながら反映し、問題を検知したら即座に戻せる構成が被害を最小化します。", ko: "정답입니다. 영향 범위를 한정하면서 반영하고, 문제를 감지하면 즉시 되돌릴 수 있는 구성이 피해를 최소화합니다." },
    B: { en: "自動化の利点を失い、人手による作業ミスという別のリスクを招きます。検証の強化で対処すべきです。", ko: "자동화의 이점을 잃고, 사람에 의한 작업 실수라는 다른 위험을 초래합니다. 검증 강화로 대처해야 합니다." },
    C: { en: "再トレーニングの頻度を上げても、検証をすり抜ける不具合は同じように本番へ到達します。", ko: "재학습 빈도를 높여도, 검증을 빠져나가는 결함은 마찬가지로 프로덕션에 도달합니다." },
    D: { en: "本番規模の予測をすべて目視することは現実的でなく、運用として成立しません。", ko: "프로덕션 규모의 예측을 모두 육안으로 보는 것은 현실적이지 않아 운영으로 성립하지 않습니다." },
    E: { en: "正解です。同じ原因での再発を機械的に防ぐには、検証ステップとして組み込むのが確実です。", ko: "정답입니다. 같은 원인으로 인한 재발을 기계적으로 막으려면, 검증 단계로 넣는 것이 확실합니다." }
  },
  explanationAll: {
    en: "検証をすり抜けた不具合への備えは、影響を限定する仕組みと、再発を防ぐ仕組みの両輪です。前者は旧バージョンを残したままの段階的な反映と、指標の悪化を検知した際の即時の切り戻しで実現します。Agent Platform Endpoints では 1 つのエンドポイントに複数のモデルをデプロイしてトラフィックの配分を指定できるため、段階的な反映と切り戻しをこの仕組みで実現できます。後者は、発生した不具合を再現する検証をパイプラインの検証ステップとして追加することで、同じ原因の問題が二度と本番へ到達しないようにします。自動化そのものをやめる対応は、別のリスクを招きます。",
    ko: "검증을 빠져나간 결함에 대한 대비는 영향을 한정하는 구조와 재발을 막는 구조의 두 바퀴입니다. 전자는 옛 버전을 남긴 채의 단계적 반영과, 지표 악화를 감지했을 때의 즉시 되돌리기로 실현합니다. Agent Platform Endpoints에서는 하나의 엔드포인트에 여러 모델을 배포하고 트래픽 배분을 지정할 수 있으므로, 단계적 반영과 되돌리기를 이 구조로 실현할 수 있습니다. 후자는 발생한 결함을 재현하는 검증을 파이프라인의 검증 단계로 추가함으로써, 같은 원인의 문제가 두 번 다시 프로덕션에 도달하지 않게 합니다. 자동화 자체를 그만두는 대응은 다른 위험을 초래합니다."
  },
  refs: [],
  keywords: [
    ["検証を通過したはずのモデルが本番で問題", "검증의 빈틈 + 프로덕션 피해", "A, E 정답(두 축)"],
    ["旧バージョンを残したまま段階的に反映 / 配分を戻す", "영향 한정: 카나리 + 즉시 롤백(트래픽 분할)", "A"],
    ["不具合を再現する検証を検証ステップに追加", "재발 방지: 회귀 테스트를 파이프라인에", "E"],
    ["再トレーニングを毎日 / 手作業 / 全予測を目視", "결함 경로 그대로 / 자동화 포기 / 비현실", "C, B, D 오답"]
  ],
  keywordNote: "“검증을 빠져나간 결함”의 대비는 ① 빠져나가도 피해를 작게(단계적 반영 + 되돌리기) ② 같은 결함은 다음부터 잡기(재현 테스트를 검증 단계에) 두 바퀴입니다. 다중 선택 = 서로 다른 축.",
  whyWrong: "<p>C(매일 재학습)를 골랐습니다. “문제가 생기면 새 모델로 빨리 교체”라는 발상이지만, 결함은 <b>검증 단계가 못 잡은 것</b>입니다. 재학습을 아무리 자주 해도 새 모델은 <mark>같은 검증</mark>을 통과해 <mark>같은 방식(전면 반영)</mark>으로 프로덕션에 들어가므로, 같은 종류의 결함이 또 빠져나갑니다. 오히려 배포 횟수가 늘어 위험 노출이 커집니다. 원인 위치(검증의 빈틈·배포 방식)를 고치는 보기가 정답입니다.</p>",
  whyRight: "<pre><code>① 영향 한정 (A)\n  엔드포인트에 v1(기존) + v2(신규) 함께 배포\n  트래픽 v2 5% → 지표 정상 → 25% → 100%\n  지표 악화 시 v2 0% (v1이 남아 있어 즉시 롤백)\n② 재발 방지 (E)\n  프로덕션 결함 사례 → 테스트 데이터·조건으로 고정\n  Pipelines: [학습] → [평가] → [회귀 테스트: 과거 결함 재현 케이스] → 통과 시만 등록·배포</code></pre><p>A는 <mark>“빠져나가도 피해를 작게”</mark>, E는 <mark>“같은 결함은 다음부터 잡기”</mark>로 축이 다릅니다. 자동화는 유지한 채 안전장치를 더하는 것이 방향입니다.</p>",
  others: {
    B: "수작업으로 돌리면 자동화의 이점(속도·일관성)을 잃고 사람 실수라는 새 위험이 생깁니다. 고칠 곳은 검증입니다.",
    D: "프로덕션 규모의 예측 전체를 사람이 보는 것은 불가능합니다. 사람 승인은 게이트 1곳(요약 지표 확인)에 둡니다(3세트 Q43)."
  },
  rules: [
    ["검증 통과 모델이 프로덕션에서 문제 → 앞으로의 대비", "<b>단계적 반영 + 지표 악화 시 즉시 되돌리기</b> & <b>결함 재현 테스트를 검증 단계에 추가</b>"],
    ["재학습 빈도 증가", "오답(같은 검증·배포 경로로 결함 재통과)"],
    ["자동 배포 중단·전 예측 육안 확인", "오답(자동화 포기 / 비현실)"]
  ],
  oneLine: "검증을 빠져나간 결함에는 영향 한정(옛 버전을 남긴 단계적 반영 + 즉시 롤백)과 재발 방지(결함 재현 테스트를 파이프라인 검증 단계에 추가) 두 축으로 대비합니다.",
  tip: "“今後に備えた” 2개 선택은 “피해를 줄이는 장치 + 재발을 막는 장치”의 조합입니다. 재학습 빈도·수작업 복귀·전수 육안은 원인을 고치지 않습니다."
},
{
  id: 444,
  title: "파이프라인 코드 변경의 단계적 검증 = 검증 환경에서 자동 실행 → 통과한 것만 프로덕션으로 승격(Cloud Build + Artifact Registry 템플릿)",
  added: "2026-12-11",
  tags: ["CI/CD", "Cloud Build", "Artifact Registry", "pipeline template", "staging"],
  mine: "D",
  correct: "D",
  section: "5.2",
  freq: "high",
  freqNote: "파이프라인 CI/CD(5.2)는 핵심 주제입니다. “스테이징에서 실제 실행 → 통과분만 승격, 템플릿은 Artifact Registry”를 가져갑니다.",
  question: {
    en: "Agent Platform Pipelines のコードに対する変更を、本番へ反映する前に段階的に検証する仕組みを整えます。最も適した流れはどれですか。",
    ko: "Agent Platform Pipelines 코드에 대한 변경을 프로덕션에 반영하기 전에 단계적으로 검증하는 구조를 갖춥니다. 가장 적합한 흐름은 무엇입니까?"
  },
  options: {
    A: { en: "変更をすべて直接本番のパイプラインへ反映し、失敗したらその場で修正する", ko: "변경을 모두 직접 프로덕션 파이프라인에 반영하고, 실패하면 그 자리에서 수정한다" },
    B: { en: "変更の内容をレビューで確認するだけにとどめ、実行による検証は行わない", ko: "변경 내용을 리뷰로 확인하는 데 그치고, 실행에 의한 검증은 하지 않는다" },
    C: { en: "本番のパイプラインを複製して並行稼働させ、両方の結果を永続的に比較し続ける", ko: "프로덕션 파이프라인을 복제해 병행 가동시키고, 양쪽 결과를 영구적으로 계속 비교한다" },
    D: { en: "変更を検証用の環境で自動実行し、通過したものだけを本番の環境へ昇格させる", ko: "변경을 검증용 환경에서 자동 실행하고, 통과한 것만 프로덕션 환경으로 승격시킨다" }
  },
  explanation: {
    A: { en: "本番での失敗が常態化し、業務への影響と切り分けの手間が大きくなります。", ko: "프로덕션에서의 실패가 일상화되어, 업무 영향과 원인 구분의 수고가 커집니다." },
    B: { en: "コードの読み合わせだけでは、依存関係や実データに起因する問題を検出できません。", ko: "코드를 함께 읽는 것만으로는 의존 관계나 실제 데이터에서 비롯되는 문제를 검출할 수 없습니다." },
    C: { en: "検証の段階を超えて恒久的に二重運用することになり、コストと運用の負担が過大です。", ko: "검증 단계를 넘어 항구적으로 이중 운용하게 되어, 비용과 운영 부담이 과대합니다." },
    D: { en: "正解です。本番と同じ構成の検証環境で実際に動かして確認する段階を挟むことで、本番での失敗を減らせます。", ko: "정답입니다. 프로덕션과 같은 구성의 검증 환경에서 실제로 움직여 확인하는 단계를 끼워 넣음으로써 프로덕션에서의 실패를 줄일 수 있습니다." }
  },
  explanationAll: {
    en: "パイプラインのコード変更は、本番と同じ構成を持つ検証用の環境で実際に自動実行し、通過したものだけを本番へ昇格させる流れが適切です。Google Cloud では、Cloud Build でコンパイルとテストを実行し、通過したパイプライン テンプレートを Artifact Registry に登録して本番の実行から参照する構成にすると、この昇格の流れを自動化できます。コードのレビューだけでは、依存関係の非互換や実データに起因する問題を検出できません。本番への直接反映は影響が大きく、恒久的な並行稼働はコストの面で見合いません。",
    ko: "파이프라인 코드 변경은 프로덕션과 같은 구성을 가진 검증용 환경에서 실제로 자동 실행하고, 통과한 것만 프로덕션으로 승격시키는 흐름이 적절합니다. Google Cloud에서는 Cloud Build로 컴파일과 테스트를 실행하고, 통과한 파이프라인 템플릿을 Artifact Registry에 등록해 프로덕션 실행에서 참조하는 구성으로 하면 이 승격 흐름을 자동화할 수 있습니다. 코드 리뷰만으로는 의존 관계의 비호환이나 실제 데이터에서 비롯되는 문제를 검출할 수 없습니다. 프로덕션에 대한 직접 반영은 영향이 크고, 항구적인 병행 가동은 비용 면에서 맞지 않습니다."
  },
  refs: [],
  keywords: [
    ["本番へ反映する前に段階的に検証", "스테이징 단계를 끼워 넣는 승격 흐름", "D 정답"],
    ["検証用の環境で自動実行 / 昇格", "실제 실행으로 의존 관계·실데이터 문제 검출 → 통과분만 승격", "D"],
    ["直接本番へ / レビューだけ", "프로덕션 실패 일상화 / 실행 검증 없음", "A, B 오답"],
    ["永続的に並行稼働", "항구적 이중 운용 = 비용·부담 과대", "C 오답"]
  ],
  keywordNote: "코드 리뷰는 필요하지만 충분하지 않습니다. 의존성 비호환·실데이터 문제는 실제로 돌려 봐야 나옵니다. 검증 통과한 컴파일 결과(파이프라인 템플릿)를 Artifact Registry에 올려 프로덕션이 그것을 참조하면 “검증한 것 = 배포한 것”이 됩니다.",
  whyWrong: "",
  whyRight: "<pre><code>PR → Cloud Build\n  1. 단위 테스트 + 파이프라인 컴파일(KFP → YAML)\n  2. 스테이징 프로젝트에서 파이프라인 실제 실행(소규모·대표 데이터)\n  3. 통과 → 템플릿을 Artifact Registry에 버전 태그로 등록\n프로덕션\n  스케줄·트리거가 Artifact Registry의 승인된 템플릿 버전을 참조해 실행</code></pre><p><mark>프로덕션과 같은 구성의 검증 환경</mark>(4세트 Q40의 IaC로 동일 구성 유지)에서 <mark>실제로 돌려 본 것만</mark> 승격합니다. 프로덕션은 검증된 템플릿 바이너리를 그대로 쓰므로 “검증 후 다시 빌드”로 인한 차이도 없습니다.</p>",
  others: {
    A: "프로덕션에서 바로 시험하면 실패가 업무에 직접 영향을 주고, 원인 구분도 어려워집니다.",
    B: "리뷰는 논리 오류는 잡지만, 라이브러리 버전 충돌·권한·실데이터 스키마 문제는 실행해야 드러납니다.",
    C: "섀도·병행 실행은 검증 <b>기간</b>에 쓰는 수단입니다. 영구적으로 두 벌을 돌리면 비용·운영 부담만 커집니다."
  },
  rules: [
    ["파이프라인 코드 변경을 프로덕션 전에 단계적으로 검증", "<b>검증(스테이징) 환경에서 자동 실행 → 통과분만 프로덕션 승격</b>(Cloud Build + Artifact Registry 템플릿)"],
    ["프로덕션 직접 반영·리뷰만", "오답(실패 일상화 / 실행 검증 없음)"],
    ["영구 병행 가동", "오답(비용·부담 과대)"]
  ],
  oneLine: "파이프라인 코드 변경은 프로덕션과 같은 구성의 검증 환경에서 Cloud Build로 자동 실행하고, 통과한 템플릿만 Artifact Registry에 올려 프로덕션으로 승격합니다.",
  tip: "“段階的に検証” = 개발 → 스테이징(실제 실행) → 프로덕션 승격. “永続的に / 恒久的に” 이중 운용은 비용 과대로 오답입니다."
},
{
  id: 445,
  title: "프로덕션 ML 시스템 감시의 4계층 = 인프라(지연·사용률)·데이터(입력 분포)·모델(예측 분포·정확도)·비즈니스(성과 지표)",
  added: "2026-12-11",
  guess: true,
  tags: ["monitoring", "Model Monitoring", "Cloud Monitoring", "BigQuery", "drift"],
  mine: "A",
  correct: "A",
  section: "6.2",
  freq: "high",
  freqNote: "모니터링 설계 전체 그림(6.2)은 섹션 6의 뼈대입니다. “인프라·데이터·모델·비즈니스 4계층을 모두, 계층마다 도구가 다름”을 가져갑니다.",
  question: {
    en: "本番の ML システムに対する監視の設計を体系的に整理します。監視対象の層とその例の組み合わせとして最も適切なものはどれですか。",
    ko: "프로덕션 ML 시스템에 대한 감시 설계를 체계적으로 정리합니다. 감시 대상 계층과 그 예의 조합으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "インフラ（レイテンシや使用率）、データ（入力の分布）、モデル（予測の分布や精度）、ビジネス（成果指標）", ko: "인프라(지연 시간이나 사용률), 데이터(입력 분포), 모델(예측 분포나 정확도), 비즈니스(성과 지표)" },
    B: { en: "インフラ層のみを監視すれば、上位の層の問題も必ず兆候として現れるため十分である", ko: "인프라 계층만 감시하면 상위 계층의 문제도 반드시 징후로 나타나므로 충분하다" },
    C: { en: "データ（入力の分布）、モデル（精度）、ビジネス（成果指標）の 3 層とし、インフラの稼働状況は基盤チームに委ねる", ko: "데이터(입력 분포), 모델(정확도), 비즈니스(성과 지표)의 3계층으로 하고, 인프라 가동 상황은 기반 팀에 맡긴다" },
    D: { en: "インフラ（レイテンシ）、モデル（予測の分布）、ビジネス（成果指標）の 3 層で設計し、入力データの分布は上流の責務として外す", ko: "인프라(지연 시간), 모델(예측 분포), 비즈니스(성과 지표)의 3계층으로 설계하고, 입력 데이터 분포는 상류의 책무로 보고 제외한다" }
  },
  explanation: {
    A: { en: "正解です。低層の稼働状況から上位のビジネス成果まで、階層的に監視対象を整理するのが標準的な考え方です。", ko: "정답입니다. 하위 계층의 가동 상황부터 상위의 비즈니스 성과까지, 계층적으로 감시 대상을 정리하는 것이 표준적인 사고방식입니다." },
    B: { en: "データやモデルの品質の劣化はインフラ指標に現れないことが多く、見落としにつながります。", ko: "데이터나 모델 품질의 열화는 인프라 지표에 나타나지 않는 경우가 많아 놓치게 됩니다." },
    C: { en: "推論のレイテンシやエラー率の悪化は ML システム固有の問題として現れるため、基盤チームに委ねると検知と対処が遅れます。", ko: "추론 지연 시간이나 오류율 악화는 ML 시스템 고유의 문제로 나타나므로, 기반 팀에 맡기면 감지와 대처가 늦어집니다." },
    D: { en: "入力データの分布の変化は ML システムの品質に直結するため、上流の責務として監視対象から外すと劣化の予兆を捉えられません。", ko: "입력 데이터 분포의 변화는 ML 시스템의 품질에 직결되므로, 상류의 책무로 보고 감시 대상에서 제외하면 열화의 예조를 포착할 수 없습니다." }
  },
  explanationAll: {
    en: "本番の ML システムの監視は、インフラ（レイテンシ、エラー率、資源の使用率）、データ（入力特徴量の分布、欠損や異常値）、モデル（予測の分布、精度、公平性）、ビジネス（最終的な成果指標）の各層で設計します。Google Cloud では、インフラとサービングの指標を Cloud Monitoring と Cloud Logging で、ビジネス指標を BigQuery で追跡し、表形式モデルであれば入力データや予測の分布のずれを Model Monitoring on Agent Platform で検知するという分担になります。層ごとに検知できる問題と、変化が現れるまでの時間差が異なるため、いずれか一つに絞ると見落としや検知の遅れが生じます。",
    ko: "프로덕션 ML 시스템의 감시는 인프라(지연 시간, 오류율, 리소스 사용률), 데이터(입력 특징량 분포, 결측이나 이상값), 모델(예측 분포, 정확도, 공정성), 비즈니스(최종 성과 지표)의 각 계층에서 설계합니다. Google Cloud에서는 인프라와 서빙 지표를 Cloud Monitoring과 Cloud Logging으로, 비즈니스 지표를 BigQuery로 추적하고, 표 형식 모델이라면 입력 데이터나 예측 분포의 어긋남을 Model Monitoring on Agent Platform으로 감지하는 분담이 됩니다. 계층마다 감지할 수 있는 문제와 변화가 나타나기까지의 시간 차가 다르므로, 어느 하나로 좁히면 놓침이나 감지 지연이 생깁니다."
  },
  refs: [],
  keywords: [
    ["監視対象の層 / 体系的に", "4계층 모두(인프라·데이터·모델·비즈니스)", "A 정답"],
    ["インフラ層のみ", "데이터·모델 열화는 인프라 지표에 안 나타남", "B 오답"],
    ["基盤チームに委ねる", "ML 시스템 고유 지연·오류를 늦게 감지", "C 오답"],
    ["入力データの分布は上流の責務として外す", "입력 분포 변화 = 열화의 가장 이른 예조", "D 오답"]
  ],
  keywordNote: "“빠진 층이 있는 보기”는 모두 오답입니다. 층마다 잡는 문제와 반응 속도가 다릅니다: 인프라(즉시) → 데이터(입력 바뀜, 라벨 없이 조기) → 모델(예측·정확도, 라벨 필요하면 늦음) → 비즈니스(가장 늦지만 최종 목적).",
  whyWrong: "",
  whyRight: "<div class=\"tbl\"><table><thead><tr><th>층</th><th>예</th><th>도구</th><th>잡는 문제</th></tr></thead><tbody><tr><td>인프라</td><td>지연·오류율·CPU/GPU 사용률</td><td>Cloud Monitoring·Logging</td><td>장애·과부하(즉시)</td></tr><tr><td>데이터</td><td>입력 특징 분포·결측·이상값</td><td>Model Monitoring(스큐·드리프트)</td><td>상류 변경·드리프트(라벨 없이 조기)</td></tr><tr><td>모델</td><td>예측 분포·정확도·공정성</td><td>Model Monitoring·평가 작업</td><td>품질 열화(정확도는 라벨 도착 후)</td></tr><tr><td>비즈니스</td><td>전환율·매출 등 성과</td><td>BigQuery</td><td>최종 효과(가장 늦음)</td></tr></tbody></table></div><p>각 층은 <mark>잡는 문제와 반응 시점이 다르므로</mark> 하나라도 빼면 놓침이나 감지 지연이 생깁니다. 예: 상류 스키마 변경으로 입력이 바뀌어도 지연·오류율은 정상(인프라만 보면 못 봄).</p>",
  others: {
    B: "인프라가 정상이어도 모델은 조용히 틀릴 수 있습니다(입력 분포 변화·콘셉트 드리프트는 지연·사용률에 안 나타남).",
    C: "추론 지연·오류율은 ML 서빙 고유 문제(모델 크기·전처리·스케일링)로 나타납니다. 다른 팀에 맡기면 감지·대처가 늦습니다.",
    D: "입력 분포 변화는 정확도 하락보다 먼저 보이는 가장 이른 신호입니다. “상류 책임”으로 빼면 예조를 놓칩니다(4세트 Q32: 상류 검증 추가)."
  },
  rules: [
    ["프로덕션 ML 시스템 감시 설계", "<b>인프라·데이터·모델·비즈니스 4계층 모두</b>"],
    ["인프라·서빙 지표", "Cloud Monitoring·Logging(4세트 Q33)"],
    ["입력·예측 분포 어긋남(표 형식)", "Model Monitoring"],
    ["비즈니스 성과", "BigQuery 집계"],
    ["어느 층을 빼거나 다른 팀에 맡김", "오답(놓침·감지 지연)"]
  ],
  oneLine: "프로덕션 ML 감시는 인프라(지연·사용률)·데이터(입력 분포)·모델(예측 분포·정확도)·비즈니스(성과) 4계층을 모두 설계합니다. 층마다 잡는 문제와 시점이 달라 하나라도 빼면 놓칩니다.",
  tip: "“層” 조합 문제는 빠진 층이 없는 보기를 고릅니다. “のみ / 委ねる / 外す”는 빠짐 신호입니다."
},
{
  id: 446,
  title: "Gemini 앱 월 비용 예산 초과의 원인 특정·재발 방지 = 기능·이용자 단위 토큰 소비량 집계 + 예산 알림",
  added: "2026-12-11",
  tags: ["Gemini", "token usage", "Cloud Billing budget", "Cloud Logging", "BigQuery billing export"],
  mine: "C",
  correct: "C",
  section: "6.2",
  freq: "high",
  freqNote: "생성 AI 모니터링(6.2)·Gemini 최적화는 핵심 주제입니다. “생성 AI 비용 = 토큰 수 → 기능·이용자·모델 단위로 분해 집계 + 예산 알림”을 가져갑니다.",
  question: {
    en: "Gemini を利用する生成 AI アプリケーションの月次コストが予算を大きく超えました。原因を特定し、再発を防ぐための監視として最も適したものはどれですか。",
    ko: "Gemini를 이용하는 생성 AI 애플리케이션의 월간 비용이 예산을 크게 넘었습니다. 원인을 특정하고 재발을 막기 위한 감시로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "月末の請求額のみを確認し、超過していたら翌月の利用を制限する", ko: "월말 청구액만 확인하고, 초과했으면 다음 달 이용을 제한한다" },
    B: { en: "リクエストの総数だけを監視し、件数が増えていないことを確認する", ko: "요청 총수만 감시하고, 건수가 늘지 않았음을 확인한다" },
    C: { en: "機能や利用者の単位でトークン消費量を集計し、予算のアラートとあわせて追跡する", ko: "기능이나 이용자 단위로 토큰 소비량을 집계하고, 예산 알림과 함께 추적한다" },
    D: { en: "推論のレイテンシを監視し、遅い処理を特定してコストの原因とみなす", ko: "추론 지연 시간을 감시해, 느린 처리를 특정하고 비용의 원인으로 간주한다" }
  },
  explanation: {
    A: { en: "検知が月末になるうえ、どこで消費されたかが分からないため有効な対策を打てません。", ko: "감지가 월말이 되는 데다, 어디서 소비되었는지 알 수 없어 유효한 대책을 세울 수 없습니다." },
    B: { en: "件数が同じでも入力や出力のトークン数が増えればコストは上がるため、件数だけでは把握できません。", ko: "건수가 같아도 입력이나 출력의 토큰 수가 늘면 비용이 오르므로, 건수만으로는 파악할 수 없습니다." },
    C: { en: "正解です。どの機能や利用者が消費しているかを分解して把握できるため、原因の特定と対策につながります。", ko: "정답입니다. 어느 기능이나 이용자가 소비하고 있는지를 분해해 파악할 수 있으므로, 원인 특정과 대책으로 이어집니다." },
    D: { en: "処理時間とコストは必ずしも比例せず、レイテンシからコストの構造は分かりません。", ko: "처리 시간과 비용은 반드시 비례하지 않으며, 지연 시간으로부터 비용 구조는 알 수 없습니다." }
  },
  explanationAll: {
    en: "生成 AI のコストは主に入出力のトークン数で決まるため、リクエスト件数だけでは実態を把握できません。機能や利用者、モデルの単位でトークン消費量を集計しておくと、どこが支出を押し上げているかを特定でき、プロンプトの短縮、キャッシュの活用、より小さなモデルへの切り替えといった具体的な対策につながります。実装としては、応答に含まれる使用トークン数をアプリケーションから Cloud Logging へ記録し、課金データを BigQuery へエクスポートして突き合わせます。予算のアラートと組み合わせて、超過の前に気づける状態を作ります。",
    ko: "생성 AI의 비용은 주로 입출력 토큰 수로 정해지므로, 요청 건수만으로는 실태를 파악할 수 없습니다. 기능이나 이용자, 모델 단위로 토큰 소비량을 집계해 두면 어디가 지출을 끌어올리고 있는지를 특정할 수 있고, 프롬프트 단축, 캐시 활용, 더 작은 모델로의 전환 같은 구체적인 대책으로 이어집니다. 구현으로는 응답에 포함된 사용 토큰 수를 애플리케이션에서 Cloud Logging에 기록하고, 과금 데이터를 BigQuery로 내보내 대조합니다. 예산 알림과 조합해 초과 전에 알아차릴 수 있는 상태를 만듭니다."
  },
  refs: [],
  keywords: [
    ["原因を特定し、再発を防ぐ", "어디서 쓰였는지 분해 + 초과 전 감지", "C 정답"],
    ["機能や利用者の単位でトークン消費量", "생성 AI 비용 단위 = 토큰, 분해 축 = 기능·이용자·모델", "C"],
    ["予算のアラート", "Cloud Billing 예산 알림(임곗값 % 도달 시)", "C"],
    ["月末の請求額のみ / リクエストの総数 / レイテンシ", "늦음·분해 불가 / 건수≠토큰 / 시간≠비용", "A, B, D 오답"]
  ],
  keywordNote: "관리형 생성 AI는 토큰 과금(4세트 Q29 대비)이므로 “몇 번”이 아니라 “몇 토큰”을 봐야 합니다. 원인 특정 = 분해 축(기능·이용자·모델), 재발 방지 = 예산 알림으로 초과 전에 감지.",
  whyWrong: "",
  whyRight: "<pre><code>앱: 응답의 usage_metadata(prompt_token_count, candidates_token_count)\n    + feature, user_id, model 라벨 → Cloud Logging(→ BigQuery 싱크)\n과금: Cloud Billing 내보내기 → BigQuery\n분석: 기능·이용자·모델별 토큰 합계 → 예: “요약 기능이 긴 문서 전체를 매번 입력” 발견\n대책: 프롬프트 단축·컨텍스트 캐싱·Flash 등 작은 모델·출력 길이 제한\n예방: Cloud Billing 예산 알림(50%·90%·100%)</code></pre><p>원인 특정은 <mark>분해(기능·이용자·모델 단위 토큰)</mark>, 재발 방지는 <mark>예산 알림으로 초과 전에 감지</mark>입니다.</p>",
  others: {
    A: "월말 청구서로는 초과를 한 달 늦게 알고, 어디서 썼는지도 모릅니다. 다음 달 이용 제한은 업무까지 막습니다.",
    B: "요청 수가 같아도 긴 문서를 넣거나 출력이 길어지면 토큰이 늘어 비용이 오릅니다.",
    D: "지연 시간과 비용은 비례하지 않습니다(예: 짧은 응답이라도 입력이 길면 비쌈, 대기열 때문에 느린 요청은 비용 무관)."
  },
  rules: [
    ["생성 AI(Gemini) 비용 초과 원인 특정·재발 방지", "<b>기능·이용자·모델 단위 토큰 소비량 집계 + 예산 알림</b>(Logging·Billing 내보내기 → BigQuery)"],
    ["비용 절감 대책", "프롬프트 단축·컨텍스트 캐싱·작은 모델·배치 추론(50% 할인)"],
    ["월말 청구액만·요청 수만·지연 시간", "오답(늦음·분해 불가·무관)"]
  ],
  oneLine: "Gemini 앱 비용 초과는 토큰 수가 원인이므로, 기능·이용자·모델 단위로 토큰 소비량을 집계해 어디서 늘었는지 찾고 예산 알림으로 초과 전에 감지합니다.",
  tip: "생성 AI 비용 문제에서 “件数 / レイテンシ / 月末”은 오답 신호, “トークン + 単位で集計 + アラート”가 정답 신호입니다."
},
{
  id: 447,
  title: "그룹별 “승인된 사람 중 실제 상환 비율” 비교 = 양성 예측의 정확성(정밀도) 동등성 = 예측 동등성(predictive parity)",
  added: "2026-12-11",
  guess: true,
  tags: ["fairness", "predictive parity", "precision", "responsible AI", "bias"],
  mine: "B",
  correct: "B",
  section: "6.1",
  freq: "high",
  freqNote: "책임 있는 AI·편향 모니터링은 시험 가이드 6.1의 핵심 항목입니다. “분모가 무엇인가로 지표 판별: 승인된 사람 중 = 정밀도(예측 동등성), 승인율 = 인구 통계 동등성, 놓침 = 기회 균등”을 가져갑니다.",
  question: {
    en: "融資審査モデルの公平性を評価します。属性グループごとに「融資が承認された人のうち、実際に返済できた人の割合」を比較しました。この比較で確認していることとして最も適切なものはどれですか。",
    ko: "대출 심사 모델의 공정성을 평가합니다. 속성 그룹별로 “대출이 승인된 사람 중 실제로 상환할 수 있었던 사람의 비율”을 비교했습니다. 이 비교로 확인하고 있는 것으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "各グループの承認率そのものが等しいかどうか", ko: "각 그룹의 승인율 자체가 같은지 여부" },
    B: { en: "陽性と判定した予測が、グループ間で同程度の確からしさを持つかどうか", ko: "양성으로 판정한 예측이 그룹 간에 같은 정도의 확실성을 갖는지 여부" },
    C: { en: "承認と却下の両方を含めたモデル全体の正解率が、グループによらず一定であるかどうか", ko: "승인과 거절 양쪽을 포함한 모델 전체의 정답률이 그룹에 관계없이 일정한지 여부" },
    D: { en: "各グループのデータ件数が均等にそろっているかどうか", ko: "각 그룹의 데이터 건수가 균등하게 갖춰져 있는지 여부" }
  },
  explanation: {
    A: { en: "承認率の比較は別の公平性の観点であり、承認された人の中での正しさを見る本問の指標とは異なります。", ko: "승인율 비교는 다른 공정성 관점이며, 승인된 사람 중에서의 정확성을 보는 이 문제의 지표와는 다릅니다." },
    B: { en: "正解です。承認という予測が実際に妥当だった割合をグループ間で比べており、予測の確からしさの均等性を見ています。", ko: "정답입니다. 승인이라는 예측이 실제로 타당했던 비율을 그룹 간에 비교하고 있으며, 예측 확실성의 균등성을 보고 있습니다." },
    C: { en: "全体の正解率は陰性の判定も含む指標で、承認された人に限った確からしさとは異なります。", ko: "전체 정답률은 음성 판정도 포함하는 지표로, 승인된 사람에 한정한 확실성과는 다릅니다." },
    D: { en: "データ量のバランスはモデルの品質に影響しますが、本問が比較している指標そのものではありません。", ko: "데이터 양의 균형은 모델 품질에 영향을 주지만, 이 문제가 비교하고 있는 지표 자체는 아닙니다." }
  },
  explanationAll: {
    en: "「承認された人のうち実際に返済できた人の割合」は、陽性と判定した予測がどれだけ正しかったかを表す指標です。これをグループ間で比較するのは、予測の確からしさがグループによらず均等かを確認する公平性の観点です。公平性には、承認率そのものを揃える観点や、見逃し率を揃える観点など複数の定義があり、それらは一般に同時には満たせないため、用途に応じてどの観点を重視するかを決める必要があります。",
    ko: "“승인된 사람 중 실제로 상환할 수 있었던 사람의 비율”은 양성으로 판정한 예측이 얼마나 맞았는지를 나타내는 지표입니다. 이것을 그룹 간에 비교하는 것은 예측의 확실성이 그룹에 관계없이 균등한지를 확인하는 공정성 관점입니다. 공정성에는 승인율 자체를 맞추는 관점이나 놓침률을 맞추는 관점 등 여러 정의가 있고, 그것들은 일반적으로 동시에 만족할 수 없으므로, 용도에 따라 어느 관점을 중시할지 정해야 합니다."
  },
  refs: [],
  concepts: "<div class=\"tbl\"><table><thead><tr><th>공정성 관점</th><th>그룹 간 같게 맞추는 값</th><th>대출 예</th><th>문제집 표현</th></tr></thead><tbody><tr><td>인구 통계 동등성(demographic parity)</td><td>양성 판정 비율 P(ŷ=1)</td><td>승인율</td><td>承認率そのものを揃える</td></tr><tr><td><b>예측 동등성(predictive parity)</b></td><td><b>정밀도</b> P(y=1 | ŷ=1)</td><td><b>승인된 사람 중 실제 상환 비율</b></td><td>陽性と判定した予測の確からしさ</td></tr><tr><td>기회 균등(equal opportunity)</td><td>재현율 P(ŷ=1 | y=1) = 1 − 미탐률</td><td>상환할 사람 중 승인된 비율(놓치지 않기)</td><td>見逃し率を揃える</td></tr><tr><td>정확도 동등</td><td>전체 정확도</td><td>승인·거절 모두 포함한 정답률</td><td>モデル全体の正解率</td></tr></tbody></table></div><p>읽는 법: <b>“~ 중”의 앞부분이 분모</b>입니다. “승인된 사람 중” → 분모가 예측 양성 → 정밀도. “실제 상환한 사람 중” → 분모가 실제 양성 → 재현율. 여러 정의는 보통 <mark>동시에 만족할 수 없어</mark> 용도에 따라 고릅니다.</p>",
  keywords: [
    ["承認された人のうち、実際に返済できた人の割合", "분모 = 예측 양성(승인) → 정밀도", "B 정답"],
    ["陽性と判定した予測の確からしさ", "정밀도 동등 = 예측 동등성(predictive parity)", "B"],
    ["承認率そのもの", "인구 통계 동등성(분모 = 전원)", "A 오답"],
    ["全体の正解率 / データ件数", "정확도(음성 포함) / 데이터 균형", "C, D 오답"]
  ],
  keywordNote: "“~のうち(~ 중)” 앞이 분모입니다. 승인된 사람 중 = 예측 양성 중 실제 양성 = 정밀도. 같은 문장이 “실제 상환한 사람 중 승인된 비율”이면 재현율(기회 균등)입니다.",
  whyWrong: "",
  whyRight: "<pre><code>                실제 상환(y=1)   실제 연체(y=0)\n승인(ŷ=1)          TP              FP      ← 이 행만 봄\n거절(ŷ=0)          FN              TN\n\n“승인된 사람 중 실제 상환 비율” = TP / (TP + FP) = 정밀도\n그룹 A 0.92 vs 그룹 B 0.78 → B 그룹에서는 “승인”이라는 판정을 덜 믿을 수 있음</code></pre><p>그룹 간 <mark>정밀도(양성 예측의 확실성)</mark>를 비교하는 것은 <mark>예측 동등성(predictive parity)</mark> 관점입니다. 승인율 동등·기회 균등 등 다른 정의와는 일반적으로 동시에 만족할 수 없으므로 용도에 따라 고릅니다.</p>",
  others: {
    A: "승인율(양성 판정 비율)은 분모가 그룹 전원인 다른 관점(인구 통계 동등성)입니다. 이번 비교는 승인된 사람만 분모로 씁니다.",
    C: "전체 정답률은 거절(음성) 판정까지 포함합니다. 승인된 사람 안에서의 정확성과 다릅니다.",
    D: "그룹별 데이터 수 균형은 학습 데이터 품질 문제이지, 이 비율이 측정하는 것이 아닙니다."
  },
  rules: [
    ["그룹별 “양성 판정된 사람 중 실제 양성 비율” 비교", "<b>정밀도 동등 = 예측 동등성(predictive parity)</b>"],
    ["그룹별 “양성 판정 비율(승인율)” 비교", "인구 통계 동등성(demographic parity)"],
    ["그룹별 “실제 양성 중 양성 판정 비율(놓침률)” 비교", "기회 균등(equal opportunity, 재현율)"],
    ["여러 공정성 정의", "일반적으로 동시 만족 불가 → 용도에 맞게 선택"]
  ],
  oneLine: "그룹별로 “승인된 사람 중 실제 상환 비율”을 비교하는 것은 양성 예측의 정확성(정밀도)이 그룹 간에 같은지 보는 예측 동등성 관점입니다.",
  tip: "공정성 지표 문제는 “~のうち” 앞의 분모로 판별합니다: 판정 양성 중 → 정밀도, 실제 양성 중 → 재현율, 전원 중 → 승인율."
},
{
  id: 448,
  title: "사내 문서로 파인튜닝한 모델의 프라이버시 위험 = 학습 데이터의 개인정보·기밀이 응답에 나타남(암기·유출)",
  added: "2026-12-11",
  tags: ["fine-tuning", "privacy", "memorization", "Sensitive Data Protection", "Model Armor"],
  mine: "A",
  correct: "A",
  section: "6.1",
  freq: "high",
  freqNote: "생성 AI 보안·PII·Model Armor는 시험 가이드 6.1의 핵심입니다. “파인튜닝 = 학습 데이터 암기·출력 유출 위험 → 학습 전 SDP 비식별화 + 출력 Model Armor + 추출 공격 정기 테스트”를 가져갑니다.",
  question: {
    en: "Cloud Storage に置いた自社の内部文書を使い、Agent Platform でファインチューニングした言語モデルについて、プライバシーの観点で継続的に確認すべきリスクとして最も適切なものはどれですか。",
    ko: "Cloud Storage에 둔 자사 내부 문서를 사용해 Agent Platform에서 파인튜닝한 언어 모델에 대해, 프라이버시 관점에서 지속적으로 확인해야 할 위험으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "学習データに含まれていた個人情報や機密情報が、生成される応答に現れること", ko: "학습 데이터에 포함되어 있던 개인정보나 기밀 정보가 생성되는 응답에 나타나는 것" },
    B: { en: "モデルのファイル サイズが学習データの総量を超えてしまうこと", ko: "모델의 파일 크기가 학습 데이터의 총량을 넘어 버리는 것" },
    C: { en: "推論のレイテンシが学習前より増加してしまうこと", ko: "추론 지연 시간이 학습 전보다 늘어나 버리는 것" },
    D: { en: "トレーニング ジョブに使用した計算資源の費用が、当初の見積もりを大きく超えてしまうこと", ko: "학습 작업에 사용한 컴퓨팅 자원 비용이 당초 견적을 크게 넘어 버리는 것" }
  },
  explanation: {
    A: { en: "正解です。学習に使われた内容がそのまま出力される可能性があり、機密情報の漏洩につながるため継続的な確認が必要です。", ko: "정답입니다. 학습에 쓰인 내용이 그대로 출력될 가능성이 있고, 기밀 정보 유출로 이어지므로 지속적인 확인이 필요합니다." },
    B: { en: "モデルの容量とデータ量の関係はプライバシーのリスクを表しません。", ko: "모델 용량과 데이터 양의 관계는 프라이버시 위험을 나타내지 않습니다." },
    C: { en: "性能面の懸念であり、プライバシーのリスクとは無関係です。", ko: "성능 면의 우려이며, 프라이버시 위험과는 무관합니다." },
    D: { en: "コスト管理の問題であり、プライバシーの観点で確認すべき事項ではありません。", ko: "비용 관리 문제이며, 프라이버시 관점에서 확인해야 할 사항이 아닙니다." }
  },
  explanationAll: {
    en: "学習データを記憶したモデルが、その内容を応答として出力してしまうリスクは、内部文書でファインチューニングする際の中心的なプライバシー上の懸念です。対策としては、学習前のデータから個人情報や機密情報を除去または秘匿化する、出力側で機密情報の検出と遮断を行う、意図的に情報を引き出そうとする入力に対する挙動を定期的にテストする、といった多層の取り組みが必要です。Google Cloud では、前者の検出と秘匿化に Sensitive Data Protection を、入出力に含まれる機密情報や不適切な内容の検出と遮断に Model Armor を利用できます。",
    ko: "학습 데이터를 기억한 모델이 그 내용을 응답으로 출력해 버리는 위험은, 내부 문서로 파인튜닝할 때의 중심적인 프라이버시상 우려입니다. 대책으로는 학습 전 데이터에서 개인정보나 기밀 정보를 제거 또는 비식별화하고, 출력 측에서 기밀 정보를 검출·차단하며, 의도적으로 정보를 끌어내려는 입력에 대한 거동을 정기적으로 테스트하는 등의 다층적인 대처가 필요합니다. Google Cloud에서는 전자의 검출과 비식별화에 Sensitive Data Protection을, 입출력에 포함된 기밀 정보나 부적절한 내용의 검출과 차단에 Model Armor를 이용할 수 있습니다."
  },
  refs: [],
  keywords: [
    ["内部文書でファインチューニング", "학습 데이터가 가중치에 기억(암기)될 수 있음", "A 정답"],
    ["個人情報や機密情報が応答に現れる", "학습 데이터 유출(출력 경유)", "A"],
    ["ファイル サイズ / レイテンシ / 費用", "용량·성능·비용 문제(프라이버시 아님)", "B, C, D 오답"],
    ["継続的に確認", "추출 시도 입력으로 정기 테스트 + 출력 감시", "A"]
  ],
  keywordNote: "“プライバシーの観点” 하나로 B·C·D(용량·성능·비용)가 모두 걸러집니다. 파인튜닝 모델의 대표 프라이버시 위험은 학습 데이터 암기 → 출력 유출이고, 대책은 학습 전·출력 시·정기 테스트의 다층입니다.",
  whyWrong: "",
  whyRight: "<pre><code>학습 전  : Sensitive Data Protection으로 GCS 문서의 개인정보·기밀 검출 → 제거·비식별화 후 튜닝\n출력 시  : Model Armor로 응답의 기밀 정보·부적절 내용 검출·차단\n정기 점검: 정보를 끌어내려는 프롬프트(“직원 ○○의 연락처는?”)로 레드팀 테스트</code></pre><p>파인튜닝은 데이터를 <mark>가중치에 녹여 넣기</mark> 때문에, 나중에 문서를 지워도 모델이 기억한 내용은 남습니다. 그래서 <mark>학습 전 제거가 가장 확실</mark>하고, 출력 측 차단·정기 테스트로 겹겹이 막습니다.</p>",
  others: {
    B: "모델 크기와 데이터 양의 관계는 프라이버시와 무관합니다.",
    C: "지연 시간은 성능 지표입니다(4세트 Q33·Q45의 인프라 층).",
    D: "학습 비용 초과는 비용 관리 문제입니다(4세트 Q46과 다른 축)."
  },
  rules: [
    ["사내 문서로 파인튜닝한 모델의 프라이버시 위험", "<b>학습 데이터의 개인정보·기밀이 응답에 나타남(암기·유출)</b>"],
    ["대책", "학습 전 SDP 제거·비식별화 + 출력 Model Armor 차단 + 추출 시도 정기 테스트"],
    ["이용자가 프롬프트에 개인정보 입력", "모델에 보내기 전 프롬프트 검사(2세트 Q48)"],
    ["용량·지연·비용", "오답(프라이버시 아님)"]
  ],
  oneLine: "사내 문서로 파인튜닝한 모델은 학습 데이터의 개인정보·기밀을 기억해 응답에 내보낼 수 있으므로, 학습 전 제거(SDP)·출력 차단(Model Armor)·정기 테스트로 지속 확인합니다.",
  tip: "“プライバシーの観点” 문제는 사람·기밀 정보가 새는 경로를 말하는 보기만 남깁니다. 성능·비용·용량 보기는 즉시 제외합니다."
},
{
  id: 449,
  title: "장애 대응 후 회고 = 개인 책임 추궁 없이(비난 없는 포스트모템) 검지 지연·검증 누락 같은 구조 과제를 찾아 행동으로 기록",
  added: "2026-12-11",
  tags: ["postmortem", "blameless", "incident response", "troubleshooting", "SRE"],
  mine: "D",
  correct: "D",
  section: "6.2",
  freq: "mid",
  freqNote: "6.2 문제 해결의 운영 문화 문제입니다. “비난 없는 회고 → 구조 과제 → 구체 행동 기록·추적”만 가져가면 됩니다.",
  question: {
    en: "本番モデルの障害対応が完了した後、事後の振り返りを行います。振り返りの進め方として最も適切なものはどれですか。",
    ko: "프로덕션 모델의 장애 대응이 완료된 후, 사후 회고를 합니다. 회고 진행 방식으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "誤った変更を行った担当者を特定し、以後その担当者の作業を制限する", ko: "잘못된 변경을 한 담당자를 특정하고, 이후 그 담당자의 작업을 제한한다" },
    B: { en: "被害が限定的であったことを確認できたら、記録を残さずに次の作業へ移る", ko: "피해가 한정적이었음을 확인할 수 있으면, 기록을 남기지 않고 다음 작업으로 넘어간다" },
    C: { en: "再発防止策の検討は行わず、すべての監視項目のしきい値を一律に厳しく設定して対応する", ko: "재발 방지책 검토는 하지 않고, 모든 감시 항목의 임곗값을 일률적으로 엄격하게 설정해 대응한다" },
    D: { en: "個人の責任追及を避け、検知の遅れや検証の抜けといった仕組みの課題を洗い出す", ko: "개인의 책임 추궁을 피하고, 검지 지연이나 검증 누락 같은 구조의 과제를 찾아낸다" }
  },
  explanation: {
    A: { en: "情報の共有が萎縮し、根本原因である仕組みの弱点が明らかにならなくなります。", ko: "정보 공유가 위축되어, 근본 원인인 구조의 약점이 밝혀지지 않게 됩니다." },
    B: { en: "同じ原因の障害が繰り返される可能性が高く、組織として学びが蓄積しません。", ko: "같은 원인의 장애가 반복될 가능성이 높고, 조직으로서 배움이 축적되지 않습니다." },
    C: { en: "原因に基づかない一律の変更は誤報を増やすだけで、実効性のある再発防止になりません。", ko: "원인에 근거하지 않은 일률적인 변경은 오보를 늘릴 뿐이며, 실효성 있는 재발 방지가 되지 않습니다." },
    D: { en: "正解です。仕組みの改善に焦点を当てることで、率直な情報共有が促され、実効性のある再発防止につながります。", ko: "정답입니다. 구조 개선에 초점을 맞춤으로써 솔직한 정보 공유가 촉진되고, 실효성 있는 재발 방지로 이어집니다." }
  },
  explanationAll: {
    en: "障害の振り返りは、個人の責任を問うのではなく、なぜ検知が遅れたのか、なぜ検証をすり抜けたのかという仕組みの課題を明らかにすることを目的とします。責任追及の場になると情報の共有が萎縮し、根本原因にたどり着けません。得られた学びは、検証ステップの追加、監視項目の見直し、手順の改善といった具体的な行動として記録し、実施状況を追跡します。",
    ko: "장애 회고는 개인의 책임을 묻는 것이 아니라, 왜 검지가 늦었는지, 왜 검증을 빠져나갔는지라는 구조의 과제를 밝히는 것을 목적으로 합니다. 책임 추궁의 장이 되면 정보 공유가 위축되어 근본 원인에 도달할 수 없습니다. 얻은 배움은 검증 단계 추가, 감시 항목 재검토, 절차 개선 같은 구체적인 행동으로 기록하고 실시 상황을 추적합니다."
  },
  refs: [],
  keywords: [
    ["事後の振り返り", "포스트모템(사후 회고)", "D 정답"],
    ["個人の責任追及を避け / 仕組みの課題", "비난 없는(blameless) 회고 → 구조 개선", "D"],
    ["担当者を特定し作業を制限", "책임 추궁 → 정보 공유 위축", "A 오답"],
    ["記録を残さず / しきい値を一律に厳しく", "배움 축적 없음 / 원인 무관 변경(오보↑)", "B, C 오답"]
  ],
  keywordNote: "회고의 목적은 “누가”가 아니라 “왜 구조가 그것을 못 막았나”입니다. 결과는 검증 단계 추가·감시 재검토·절차 개선 같은 행동 항목으로 기록하고 실시를 추적합니다.",
  whyWrong: "",
  whyRight: "<pre><code>포스트모템 문서\n  타임라인: 배포 10:02 → 지표 악화 10:15 → 알림 11:40(검지 지연 85분) → 롤백 11:52\n  구조 과제: 왜 알림이 늦었나? 왜 검증을 통과했나? (사람 이름 대신 시스템·절차)\n  행동 항목: 예측 분포 알림 추가(담당·기한) / 회귀 테스트 케이스 추가(4세트 Q43) / 롤백 절차 문서화\n  추적: 행동 항목 완료 여부를 다음 회의에서 확인</code></pre><p>사람을 탓하면 다음부터 사실을 숨기게 되어 <mark>근본 원인(구조의 약점)</mark>에 도달하지 못합니다. <mark>비난 없는 회고(blameless postmortem)</mark>가 Google SRE의 표준 관행입니다.</p>",
  others: {
    A: "담당자를 탓하고 제한하면 이후 누구도 실수를 솔직하게 공유하지 않아, 같은 실수를 허용한 구조의 약점이 드러나지 않습니다.",
    B: "기록을 안 남기면 같은 원인이 반복되고 조직에 배움이 쌓이지 않습니다.",
    C: "원인과 무관하게 임곗값만 일률적으로 낮추면 오보가 늘어 알림 피로만 생깁니다(3세트 Q46: 임곗값은 실측 변동 폭 기반으로 조정)."
  },
  rules: [
    ["장애 대응 후 회고", "<b>비난 없는 회고: 구조 과제(검지 지연·검증 누락) 도출 → 행동 항목 기록·추적</b>"],
    ["담당자 책임 추궁·작업 제한", "오답(정보 공유 위축)"],
    ["기록 없이 종료·임곗값 일률 강화", "오답(배움 없음 / 오보 증가)"]
  ],
  oneLine: "장애 회고는 개인 책임을 묻지 않고 검지 지연·검증 누락 같은 구조 과제를 찾아, 검증 단계 추가·감시 재검토 등 구체 행동으로 기록하고 추적합니다.",
  tip: "회고·사후 대응 문제에서 “担当者を特定 / 責任追及”은 항상 오답, “仕組み / プロセスの改善”이 정답입니다."
},
{
  id: 450,
  title: "운영 팀용 Cloud Monitoring 대시보드 = 이용자 영향 핵심 지표를 맨 위(상세는 아래) + 정상 범위·과거 추이 비교 병기(2개 선택)",
  added: "2026-12-11",
  tags: ["Cloud Monitoring", "dashboard", "SLI", "troubleshooting", "operations"],
  mine: "BC",
  correct: "BC",
  section: "6.2",
  freq: "mid",
  freqNote: "6.2 모니터링·문제 해결의 운영 설계 세부입니다. “위에서 아래로 파고드는 계층 배치 + 정상 범위·과거 비교 기준 병기”만 가져가면 됩니다.",
  question: {
    en: "運用チーム向けに、Cloud Monitoring で ML システムの監視ダッシュボードを設計します。設計の方針として適切なものを 2 つ選んでください。",
    ko: "운영 팀을 위해 Cloud Monitoring으로 ML 시스템의 감시 대시보드를 설계합니다. 설계 방침으로 적절한 것을 2개 고르세요."
  },
  options: {
    A: { en: "取得できるすべての指標を 1 つの画面に等しい大きさで並べる", ko: "얻을 수 있는 모든 지표를 한 화면에 같은 크기로 나열한다" },
    B: { en: "利用者への影響を表す少数の重要指標を最上部に置き、詳細は下層に配置する", ko: "이용자에 대한 영향을 나타내는 소수의 중요 지표를 맨 위에 두고, 상세는 아래층에 배치한다" },
    C: { en: "各指標に、正常とみなす範囲や過去の推移との比較を併記する", ko: "각 지표에 정상으로 보는 범위나 과거 추이와의 비교를 함께 적는다" },
    D: { en: "指標は数値の一覧のみで表示し、時系列のグラフは表示しない", ko: "지표는 수치 목록으로만 표시하고, 시계열 그래프는 표시하지 않는다" },
    E: { en: "ダッシュボードは月次のレポート作成時にのみ参照する運用とする", ko: "대시보드는 월간 리포트 작성 시에만 참조하는 운영으로 한다" }
  },
  explanation: {
    A: { en: "重要度の区別がつかず、障害時に注目すべき指標を見つけられません。", ko: "중요도 구분이 되지 않아, 장애 시 주목해야 할 지표를 찾을 수 없습니다." },
    B: { en: "正解です。まず影響の有無を判断でき、必要に応じて詳細へ掘り下げられる構成が調査を速めます。", ko: "정답입니다. 먼저 영향 유무를 판단할 수 있고, 필요에 따라 상세로 파고들 수 있는 구성이 조사를 빠르게 합니다." },
    C: { en: "正解です。数値だけでは異常かどうかを判断できないため、比較の基準を同じ画面に示す必要があります。", ko: "정답입니다. 수치만으로는 이상인지 판단할 수 없으므로, 비교 기준을 같은 화면에 보여 줄 필요가 있습니다." },
    D: { en: "変化の傾向や異常の発生時点が読み取れず、原因の切り分けが困難になります。", ko: "변화의 경향이나 이상 발생 시점을 읽을 수 없어 원인 구분이 어려워집니다." },
    E: { en: "異常の早期発見という監視の目的を果たせず、ダッシュボードを持つ意味が薄れます。", ko: "이상의 조기 발견이라는 감시의 목적을 달성하지 못해, 대시보드를 갖는 의미가 옅어집니다." }
  },
  explanationAll: {
    en: "運用向けのダッシュボードは、まず「利用者に影響が出ているか」を判断できることを最優先に設計します。エラー率やレイテンシといった少数の重要指標を最上部に置き、その下に原因の切り分けに使う詳細な指標を配置すると、障害時に上から下へ掘り下げる調査ができます。各指標には正常とみなす範囲や過去との比較を併記し、数値だけで異常を判断できない状態を避けます。",
    ko: "운영용 대시보드는 먼저 “이용자에게 영향이 나오고 있는가”를 판단할 수 있는 것을 최우선으로 설계합니다. 오류율이나 지연 시간 같은 소수의 중요 지표를 맨 위에 두고, 그 아래에 원인 구분에 쓰는 상세 지표를 배치하면, 장애 시 위에서 아래로 파고드는 조사를 할 수 있습니다. 각 지표에는 정상으로 보는 범위나 과거와의 비교를 함께 적어, 수치만으로 이상을 판단할 수 없는 상태를 피합니다."
  },
  refs: [],
  keywords: [
    ["利用者への影響を表す少数の重要指標を最上部", "증상(이용자 영향) 먼저 → 상세로 드릴다운", "B 정답"],
    ["正常とみなす範囲や過去の推移との比較", "기준선 병기 → 수치가 이상인지 즉시 판단", "C 정답"],
    ["すべての指標を等しい大きさで / 数値の一覧のみ", "중요도 구분 없음 / 추이·발생 시점 안 보임", "A, D 오답"],
    ["月次のレポート作成時にのみ", "조기 발견이라는 감시 목적 상실", "E 오답"]
  ],
  keywordNote: "좋은 대시보드의 두 축: ① 배치(위 = 이용자 영향 핵심 지표, 아래 = 원인 구분 상세) ② 판단 기준(정상 범위·지난주 같은 시간대 비교). 다중 선택 = 다른 축.",
  whyWrong: "",
  whyRight: "<pre><code>1단 (증상, 이용자 영향): 오류율 · p95 지연 · 처리량      ← 여기만 보고 “영향 있나?” 판단\n2단 (원인 구분): 레플리카 수 · GPU 듀티 사이클 · 메모리 · 할당량 사용률\n3단 (ML 품질): 입력 분포 드리프트 · 예측 분포 · 비즈니스 지표 링크\n각 차트: SLO 임곗값 선 + 지난주 같은 시간대 겹쳐 보기(정상 범위 밴드)</code></pre><p>B는 <mark>어디를 먼저 보나(배치)</mark>, C는 <mark>이 값이 이상한가(기준)</mark>를 해결합니다. 4세트 Q33(증상 지표 + 원인 지표)·Q45(4계층)를 화면으로 옮긴 형태입니다.</p>",
  others: {
    A: "모든 지표를 같은 크기로 늘어놓으면 장애 시 무엇부터 봐야 할지 알 수 없습니다.",
    D: "숫자 목록만으로는 언제부터 나빠졌는지·추세가 보이지 않아 원인 구분(배포 시점과의 대조 등)이 어렵습니다.",
    E: "월 1회만 보면 이상을 조기에 발견할 수 없습니다. 감시 대시보드는 상시·알림과 함께 씁니다."
  },
  rules: [
    ["운영 팀용 감시 대시보드 설계", "<b>이용자 영향 핵심 지표를 맨 위·상세는 아래</b> + <b>정상 범위·과거 추이 비교 병기</b>"],
    ["모든 지표 균등 나열·수치 목록만", "오답(우선순위·추이 없음)"],
    ["월간 리포트 때만 참조", "오답(조기 발견 불가)"]
  ],
  oneLine: "운영 대시보드는 이용자 영향을 나타내는 소수의 핵심 지표를 맨 위에, 원인 구분용 상세를 아래에 두고, 각 지표에 정상 범위·과거 추이 비교를 함께 보여 줍니다.",
  tip: "대시보드 문제의 정답 축은 “우선순위가 있는 배치”와 “비교 기준”입니다. “すべて等しく / 数値のみ / 月次のみ”는 오답 신호입니다."
},
{
  id: 501,
  title: "시청 이력으로 SQL만으로 추천: BigQuery ML MATRIX_FACTORIZATION",
  added: "2026-12-12",
  tags: ["BigQuery ML", "MATRIX_FACTORIZATION", "추천", "협업 필터링", "암묵적 피드백"],
  mine: "C",
  correct: "C",
  section: "1.1",
  freq: "high",
  freqNote: "시험 가이드 1.1(BigQuery ML에서 과제별 모델 구축)에 그대로 해당하며, 모델 종류 선택은 매 세트 나옵니다. <b>“사용자 × 아이템 상호작용 → 추천 = MATRIX_FACTORIZATION”</b>(4세트 Q7과 같은 대응표)입니다.",
  question: {
    en: "動画配信サービスが、ユーザーの視聴履歴（ユーザー ID、コンテンツ ID、視聴時間）から各ユーザーへのおすすめコンテンツを算出したいと考えています。データは BigQuery にあり、SQL で完結させたいです。最も適した BigQuery ML のモデル種別はどれですか。",
    ko: "동영상 스트리밍 서비스가 사용자의 시청 이력(사용자 ID, 콘텐츠 ID, 시청 시간)으로 각 사용자에게 추천할 콘텐츠를 산출하려고 합니다. 데이터는 BigQuery에 있고, SQL로 끝내고 싶습니다. 가장 적합한 BigQuery ML 모델 종류는 무엇입니까?"
  },
  options: {
    A: { en: "BOOSTED_TREE_CLASSIFIER を使い、視聴するかどうかを二値分類として学習させる", ko: "BOOSTED_TREE_CLASSIFIER를 사용해, 시청할지 여부를 이진 분류로 학습시킨다" },
    B: { en: "ARIMA_PLUS を使い、コンテンツごとの視聴時間の推移を時系列として予測する", ko: "ARIMA_PLUS를 사용해, 콘텐츠별 시청 시간의 추이를 시계열로 예측한다" },
    C: { en: "MATRIX_FACTORIZATION を使い、ユーザーとアイテムの相互作用から嗜好を学習させる", ko: "MATRIX_FACTORIZATION을 사용해, 사용자와 아이템의 상호작용으로부터 선호를 학습시킨다" },
    D: { en: "PCA を使い、視聴履歴の次元を削減してから類似ユーザーを探す", ko: "PCA를 사용해, 시청 이력의 차원을 축소한 뒤 유사 사용자를 찾는다" }
  },
  explanation: {
    A: { en: "個別の予測は可能ですが、全ユーザーと全コンテンツの組み合わせを扱う推薦の枠組みとしては効率が悪く、専用の手法が用意されています。", ko: "개별 예측은 가능하지만, 모든 사용자와 모든 콘텐츠의 조합을 다루는 추천의 틀로서는 효율이 나쁘며, 전용 기법이 마련되어 있습니다." },
    B: { en: "時系列の将来値を予測する手法であり、ユーザーごとの嗜好に基づく推薦を生成するものではありません。", ko: "시계열의 미래 값을 예측하는 기법이며, 사용자별 선호에 기반한 추천을 생성하는 것이 아닙니다." },
    C: { en: "正解です。ユーザーとアイテムの相互作用データから潜在的な嗜好を学習し、推薦を生成する協調フィルタリングのための手法です。", ko: "정답입니다. 사용자와 아이템의 상호작용 데이터로부터 잠재적인 선호를 학습해 추천을 생성하는, 협업 필터링을 위한 기법입니다." },
    D: { en: "次元削減の手法であり、それ自体が推薦を生成するモデルではありません。前処理としての利用にとどまります。", ko: "차원 축소 기법이며, 그 자체가 추천을 생성하는 모델이 아닙니다. 전처리로서의 이용에 그칩니다." }
  },
  explanationAll: {
    en: "ユーザーとアイテムの相互作用データから推薦を生成する用途には、行列分解による協調フィルタリングが適します。BigQuery ML では MATRIX_FACTORIZATION として提供され、明示的な評価値がある場合と、視聴時間のような暗黙的なフィードバックの場合の双方に対応します。ただし行列分解モデルの利用には容量の予約が必要である点に注意します。分類や時系列予測、次元削減はいずれも推薦そのものを生成する枠組みではありません。",
    ko: "사용자와 아이템의 상호작용 데이터로 추천을 생성하는 용도에는 행렬 분해에 의한 협업 필터링이 적합합니다. BigQuery ML에서는 MATRIX_FACTORIZATION으로 제공되며, 명시적인 평가값이 있는 경우와 시청 시간 같은 암묵적인 피드백인 경우 양쪽에 대응합니다. 다만 행렬 분해 모델을 이용하려면 용량 예약(reservation)이 필요하다는 점에 주의합니다. 분류, 시계열 예측, 차원 축소는 모두 추천 자체를 생성하는 틀이 아닙니다."
  },
  refs: [],
  keywords: [
    ["ユーザー ID、コンテンツ ID、視聴時間", "사용자 × 아이템 상호작용 데이터(평점 없이 시청 시간 = 암묵적 피드백)", "C"],
    ["おすすめコンテンツを算出", "추천 = 협업 필터링", "C 정답"],
    ["SQL で完結させたい", "BigQuery ML 안에서 끝냄(Agent Platform 학습 불필요)", "전체"],
    ["二値分類 / 時系列 / 次元削減", "추천 자체를 만들지 않는 기법", "A, B, D"]
  ],
  keywordNote: "일본어: 行列分解 = 행렬 분해, 協調フィルタリング = 협업 필터링, 相互作用 = 상호작용, 嗜好 = 선호, 潜在的 = 잠재적, 暗黙的なフィードバック = 암묵적 피드백, 明示的な評価値 = 명시적 평가값, 容量の予約 = 용량 예약(reservation)",
  whyWrong: "",
  whyRight: "<p><code>MATRIX_FACTORIZATION</code>(행렬 분해)은 <mark>사용자 × 아이템 행렬</mark>을 사용자 벡터 × 아이템 벡터로 분해해, 아직 안 본 칸(시청하지 않은 콘텐츠)의 선호 점수를 채웁니다. 이것이 협업 필터링입니다.</p><pre><code>         콘텐츠1  콘텐츠2  콘텐츠3\n사용자A    120분      ?       5분\n사용자B      ?      90분     80분\n→ 잠재 요인(취향 벡터)으로 ? 칸을 예측 → 점수 높은 순 = 추천</code></pre><p>피드백 종류에 따라 옵션이 다릅니다.</p><pre><code>CREATE MODEL ... OPTIONS(\n  model_type='MATRIX_FACTORIZATION',\n  feedback_type='IMPLICIT',      -- 시청 시간·클릭(암묵적). 별점이면 'EXPLICIT'\n  user_col='user_id', item_col='content_id', rating_col='watch_minutes')\n-- 추천 생성: ML.RECOMMEND</code></pre><p>주의: 행렬 분해 모델은 온디맨드 요금이 아니라 <mark>용량 예약(reservation)</mark>이 있어야 학습할 수 있습니다.</p>",
  others: {
    A: "<code>BOOSTED_TREE_CLASSIFIER</code>로 “볼까/안 볼까”를 사용자×콘텐츠 조합마다 예측할 수는 있지만, 모든 조합을 학습·예측해야 하고 사용자 간 취향 공유(협업)를 직접 학습하지 않습니다. 추천 전용 기법이 있으므로 오답입니다.",
    B: "<code>ARIMA_PLUS</code>는 시계열의 미래 값(콘텐츠별 시청 시간 추이)을 예측합니다. 사용자별 추천을 만들지 않습니다.",
    D: "<code>PCA</code>는 차원 축소(전처리)입니다. 유사 사용자 탐색을 따로 구현해야 하고, 그 자체로는 추천을 내놓지 않습니다."
  },
  rules: [
    ["사용자 × 아이템 상호작용 → 추천(SQL만)", "MATRIX_FACTORIZATION (+ ML.RECOMMEND)"],
    ["별점 같은 명시적 평가 / 시청 시간·클릭 같은 암묵적 신호", "feedback_type = EXPLICIT / IMPLICIT"],
    ["시계열 미래 값", "ARIMA_PLUS"],
    ["차원 축소 / 그룹 발견", "PCA / KMEANS"]
  ],
  oneLine: "사용자 × 아이템 상호작용 데이터로 SQL만으로 추천을 만들려면 BigQuery ML MATRIX_FACTORIZATION(협업 필터링, 시청 시간은 IMPLICIT)을 씁니다.",
  tip: "“おすすめ・推薦” + “ユーザーとアイテム” = MATRIX_FACTORIZATION 반사 연결. 해설 끝의 “容量の予約が必要”(온디맨드 불가)는 함정 보기로 나올 수 있는 세부입니다."
},
{
  id: 502,
  title: "Gemini 챗봇의 긴 대화: 최근 대화는 그대로 + 오래된 이력은 요약으로 압축",
  added: "2026-12-12",
  tags: ["Gemini API", "대화 이력", "요약", "토큰 비용", "컨텍스트 캐시"],
  mine: "B",
  correct: "B",
  section: "1.2",
  freq: "high",
  freqNote: "시험 가이드 1.2 “비용·지연 시간·가용성을 고려한 Gemini 앱 최적화”에 해당합니다. <b>Gemini API는 상태를 저장하지 않으므로 대화 이력 구성은 앱 책임 → 최근 대화 + 요약</b>이 정석입니다.",
  question: {
    en: "Agent Platform 上の Gemini API を使ってサポート チャットボットを構築します。ユーザーとの複数回のやり取りを踏まえて回答させたいのですが、会話が長くなるとコストが増え、古い発言の影響で回答が不正確になることもあります。最も適した設計はどれですか。",
    ko: "Agent Platform의 Gemini API를 사용해 지원 챗봇을 구축합니다. 사용자와의 여러 번의 대화를 바탕으로 답변하게 하고 싶지만, 대화가 길어지면 비용이 늘고, 오래된 발언의 영향으로 답변이 부정확해지는 경우도 있습니다. 가장 적합한 설계는 무엇입니까?"
  },
  options: {
    A: { en: "毎回すべての会話履歴を先頭から末尾まで送信し、モデルに完全な文脈を与える", ko: "매번 모든 대화 이력을 처음부터 끝까지 전송해, 모델에 완전한 문맥을 준다" },
    B: { en: "直近のやり取りと会話の要約を組み合わせて送り、履歴が一定量を超えたら古い部分を要約に置き換える", ko: "최근 대화와 대화 요약을 조합해 보내고, 이력이 일정량을 넘으면 오래된 부분을 요약으로 대체한다" },
    C: { en: "会話履歴を一切送らず、毎回の発言を独立したリクエストとして処理する", ko: "대화 이력을 전혀 보내지 않고, 매번의 발언을 독립된 요청으로 처리한다" },
    D: { en: "会話履歴をシステム指示に毎回書き込んで、モデルの振る舞いの方針として与える", ko: "대화 이력을 시스템 지침에 매번 써넣어, 모델의 동작 방침으로 준다" }
  },
  explanation: {
    A: { en: "会話が長くなるほどトークン量とコストが増え続け、コンテキスト長の上限にも達します。", ko: "대화가 길어질수록 토큰량과 비용이 계속 늘어나고, 컨텍스트 길이 상한에도 도달합니다." },
    B: { en: "正解です。文脈の連続性を保ちながら送信するトークン量を抑えられ、古い発言の過剰な影響も減らせます。", ko: "정답입니다. 문맥의 연속성을 유지하면서 전송하는 토큰량을 억제할 수 있고, 오래된 발언의 과도한 영향도 줄일 수 있습니다." },
    C: { en: "複数回のやり取りを踏まえるという要件を満たせず、直前の質問すら参照できません。", ko: "여러 번의 대화를 바탕으로 한다는 요건을 충족하지 못하며, 직전 질문조차 참조할 수 없습니다." },
    D: { en: "システム指示はモデル全体の振る舞いを定めるもので、可変の会話履歴を格納する場所として適切ではありません。", ko: "시스템 지침은 모델 전체의 동작을 정하는 것으로, 가변적인 대화 이력을 저장하는 곳으로 적절하지 않습니다." }
  },
  explanationAll: {
    en: "長い会話を扱う場合は、直近のやり取りをそのまま渡しつつ、それ以前の履歴は要約に圧縮して送るのが定石です。文脈の連続性を保ちながら送信するトークン量を一定に抑えられ、コストの増大とコンテキスト長の上限への到達を回避できます。Agent Platform 上の Gemini API は会話の状態を保持しないため、履歴をどう組み立てて渡すかはアプリケーション側の設計事項です。毎回同じ内容を送る固定の指示部分はコンテキスト キャッシュに置いて再利用できます。全履歴の送信は際限なくコストが増え、履歴を送らない設計は要件そのものを満たしません。",
    ko: "긴 대화를 다룰 때는 최근 대화를 그대로 넘기면서, 그 이전 이력은 요약으로 압축해 보내는 것이 정석입니다. 문맥의 연속성을 유지하면서 전송하는 토큰량을 일정하게 억제할 수 있어, 비용 증대와 컨텍스트 길이 상한 도달을 피할 수 있습니다. Agent Platform의 Gemini API는 대화 상태를 유지하지 않으므로, 이력을 어떻게 구성해 넘길지는 애플리케이션 측의 설계 사항입니다. 매번 같은 내용을 보내는 고정 지시 부분은 컨텍스트 캐시에 두고 재사용할 수 있습니다. 전체 이력 전송은 끝없이 비용이 늘고, 이력을 보내지 않는 설계는 요건 자체를 충족하지 못합니다."
  },
  refs: [],
  keywords: [
    ["複数回のやり取りを踏まえて", "대화 문맥 유지가 요건", "C 오답"],
    ["会話が長くなるとコストが増え", "전체 이력 전송은 토큰이 계속 증가", "A 오답"],
    ["古い発言の影響で回答が不正確", "오래된 부분은 요약으로 압축해 영향 축소", "B 정답"],
    ["システム指示", "모델 전체 동작 방침(고정). 가변 이력 저장소 아님", "D 오답"]
  ],
  keywordNote: "일본어: 直近のやり取り = 최근 대화, 要約 = 요약, 会話履歴 = 대화 이력, コンテキスト長の上限 = 컨텍스트 길이 상한, システム指示 = 시스템 지침(system instruction), 状態を保持しない = 상태를 유지하지 않음(stateless), 定石 = 정석",
  whyWrong: "",
  whyRight: "<p>Gemini API는 <mark>상태를 저장하지 않습니다(stateless)</mark>. 요청마다 무엇을 넣을지는 앱이 정합니다. 그래서 요청을 이렇게 조립합니다.</p><pre><code>[시스템 지침 + 고정 매뉴얼]  ← 매번 같음 → 컨텍스트 캐시로 재사용\n[오래된 대화의 요약]        ← 이력이 일정량을 넘으면 요약으로 교체\n[최근 N턴 원문]             ← 직전 질문·답은 그대로\n[이번 사용자 발언]</code></pre><p>효과: ① 전송 토큰이 대화 길이와 무관하게 거의 일정 → 비용·지연 억제, 컨텍스트 상한 회피 ② 오래된 발언이 요약으로 압축되어 답변을 흐리는 영향 감소 ③ 최근 대화는 원문이라 문맥 연속성 유지.</p>",
  others: {
    A: "전체 이력 전송은 문맥은 완전하지만 토큰이 대화 길이만큼 계속 늘어나 비용이 증가하고 결국 컨텍스트 길이 상한에 닿습니다. 문제에 적힌 “오래된 발언 영향”도 그대로 남습니다.",
    C: "이력을 전혀 보내지 않으면 “여러 번의 대화를 바탕으로”라는 요건 자체를 충족하지 못합니다(“그거 말고 다른 거” 같은 직전 참조도 불가).",
    D: "시스템 지침은 역할·어조·금지 사항 같은 <b>고정 동작 방침</b>을 두는 곳입니다. 가변 이력을 넣는 자리가 아니고, 넣어도 토큰은 줄지 않습니다."
  },
  rules: [
    ["긴 멀티턴 대화 + 비용·정확도", "최근 N턴 원문 + 오래된 이력 요약"],
    ["매번 같은 긴 고정 지시·문서", "컨텍스트 캐시"],
    ["전체 이력 매번 전송", "토큰·비용 무한 증가, 상한 도달 → 오답"],
    ["이력 미전송 / 시스템 지침에 이력", "요건 불충족 / 용도 틀림 → 오답"]
  ],
  oneLine: "Gemini API는 상태를 저장하지 않으므로, 긴 대화는 최근 대화 원문 + 오래된 이력 요약으로 조립해 토큰을 일정하게 유지합니다(고정 지시는 컨텍스트 캐시).",
  tip: "“コストが増え” + “古い発言の影響” 두 증상을 한 번에 해결하는 보기가 정답입니다. A는 비용, C는 요건, D는 용도에서 각각 하나씩 탈락합니다. 고정 부분 = 캐시, 가변 부분 = 요약, 1세트 Q4(컨텍스트 캐시)와 짝으로 기억하세요."
},
{
  id: 503,
  title: "AutoML 매장별 일별 매출 30일 예측: 시계열 ID 열 + 시간 열 + 예측 기간 지정",
  added: "2026-12-12",
  guess: true,
  tags: ["Agent Platform AutoML", "시계열 예측", "시계열 ID 열", "예측 기간", "여러 시계열"],
  mine: "D",
  correct: "D",
  section: "1.1",
  freq: "high",
  freqNote: "시험 가이드 1.1(AutoML로 과제별 모델 구축: 예측 포함)에 해당합니다. <b>여러 시계열이 한 테이블 → 시계열 ID 열 + 시간 열 + 예측 기간(horizon)</b>이 필수 설정이라는 것만 가져가면 됩니다(BigQuery ML의 TIME_SERIES_ID_COL과 같은 개념).",
  question: {
    en: "複数の店舗の日次売上を、店舗ごとに翌 30 日分予測するモデルを AutoML で作成します。データは 1 つのテーブルに全店舗分がまとまっています。設定として必須なものはどれですか。",
    ko: "여러 매장의 일별 매출을 매장별로 다음 30일분 예측하는 모델을 AutoML로 만듭니다. 데이터는 하나의 테이블에 전체 매장분이 모여 있습니다. 설정으로서 필수인 것은 무엇입니까?"
  },
  options: {
    A: { en: "店舗ごとにテーブルを分割し、店舗の数だけ別々のモデルをトレーニングして運用する", ko: "매장별로 테이블을 분할해, 매장 수만큼 별도의 모델을 학습시켜 운용한다" },
    B: { en: "売上以外の列をすべて削除し、単一の数値列だけを残してからトレーニングする", ko: "매출 이외의 열을 모두 삭제하고, 단일 수치 열만 남긴 뒤 학습한다" },
    C: { en: "全店舗の売上を合計して 1 本の時系列に集約してからトレーニングを実行する", ko: "전체 매장의 매출을 합계해 하나의 시계열로 집약한 뒤 학습을 실행한다" },
    D: { en: "系列を識別する列と時刻を表す列を指定し、予測の対象期間を設定する", ko: "계열을 식별하는 열과 시각을 나타내는 열을 지정하고, 예측 대상 기간을 설정한다" }
  },
  explanation: {
    A: { en: "実現はできますが、店舗数分のモデルの保守が必要になり、系列をまとめて扱える仕組みがある以上は非効率です。", ko: "실현은 가능하지만, 매장 수만큼 모델을 유지 보수해야 하고, 계열을 묶어서 다룰 수 있는 구조가 있는 이상 비효율적입니다." },
    B: { en: "どの行がどの店舗のいつのデータかが分からなくなり、系列ごとの予測が成立しません。", ko: "어느 행이 어느 매장의 언제 데이터인지 알 수 없게 되어, 계열별 예측이 성립하지 않습니다." },
    C: { en: "全体の合計しか予測できなくなり、店舗ごとに予測するという要件を満たせません。", ko: "전체 합계밖에 예측할 수 없게 되어, 매장별로 예측한다는 요건을 충족하지 못합니다." },
    D: { en: "正解です。複数の系列が 1 つのテーブルに混在する場合、どの行がどの系列に属し、いつの時点かを示す列の指定が不可欠です。", ko: "정답입니다. 여러 계열이 하나의 테이블에 섞여 있는 경우, 어느 행이 어느 계열에 속하고 언제 시점인지를 나타내는 열의 지정이 필수입니다." }
  },
  explanationAll: {
    en: "複数の系列を含む時系列予測では、各行がどの系列に属するかを示す識別子の列と、時点を表す時刻の列の指定が必須です。あわせて何期先まで予測するかという対象期間を設定します。これにより 1 つのモデルで全店舗分の予測を扱えます。系列ごとにモデルを分ける方法は保守の負担が大きく、集約や列の削除は要件そのものを損ないます。",
    ko: "여러 계열을 포함하는 시계열 예측에서는, 각 행이 어느 계열에 속하는지를 나타내는 식별자 열과, 시점을 나타내는 시각 열의 지정이 필수입니다. 아울러 몇 기 앞까지 예측할지라는 대상 기간을 설정합니다. 이로써 하나의 모델로 전체 매장분의 예측을 다룰 수 있습니다. 계열별로 모델을 나누는 방법은 유지 보수 부담이 크고, 집약이나 열 삭제는 요건 자체를 훼손합니다."
  },
  refs: [],
  keywords: [
    ["店舗ごとに翌 30 日分", "매장별(여러 시계열) + 30일 앞(예측 기간)", "D"],
    ["1 つのテーブルに全店舗分", "시계열 ID 열로 행을 계열에 배정해야 함", "D 정답"],
    ["店舗の数だけ別々のモデル", "가능하지만 유지 보수 부담 → 비효율", "A 오답"],
    ["合計して 1 本に集約 / 列をすべて削除", "매장별 요건·계열 구분이 사라짐", "B, C 오답"]
  ],
  keywordNote: "일본어: 系列を識別する列 = 시계열 ID 열(time series identifier column, 공식 표기 확인 필요), 時刻を表す列 = 시간 열(timestamp column), 予測の対象期間 = 예측 기간(forecast horizon), 日次売上 = 일별 매출, 集約 = 집약, 保守 = 유지 보수",
  whyWrong: "",
  whyRight: "<p>여러 계열이 한 테이블에 섞인 <b>긴 형식(long format)</b> 데이터에서 AutoML 예측 모델은 세 가지를 알아야 합니다.</p><pre><code>store_id | date       | sales\nS01      | 2026-12-01 | 120\nS02      | 2026-12-01 |  80\nS01      | 2026-12-02 | 130 ...\n\n① 시계열 ID 열  = store_id  → 어느 계열(매장)인가\n② 시간 열       = date      → 언제인가(일 단위)\n③ 예측 기간     = 30         → 몇 기 앞까지 예측(forecast horizon)\n(+ 타깃 열 = sales)</code></pre><p>이 셋을 지정하면 <mark>모델 하나</mark>가 모든 매장의 패턴을 함께 학습하고 매장별 30일 예측을 냅니다. 매장 간 공통 패턴(요일·휴일 효과)을 공유하므로, 데이터가 적은 매장에도 유리합니다.</p>",
  others: {
    A: "매장별 모델은 만들 수는 있지만 매장 수만큼 학습·배포·감시해야 합니다. 시계열 ID 열로 한 모델에 묶을 수 있으므로 비효율입니다(데이터가 적은 매장은 공통 패턴도 못 배움).",
    B: "매출 열만 남기면 매장·날짜 정보가 사라져 계열별 예측 자체가 불가능합니다. 휴일·프로모션 같은 공변량도 버리게 됩니다.",
    C: "전체 합계 하나의 시계열로 만들면 전체 매출만 예측됩니다. “매장별” 요건을 충족하지 못합니다."
  },
  rules: [
    ["여러 계열(매장·상품)이 한 테이블 + 계열별 예측", "시계열 ID 열 + 시간 열 + 예측 기간 지정, 모델 하나"],
    ["BigQuery ML에서 같은 상황", "ARIMA_PLUS + TIME_SERIES_ID_COL"],
    ["계열별 모델 분리", "가능하지만 유지 보수 부담 → 오답"],
    ["합계 집약 / 열 삭제", "요건·계열 구분 상실 → 오답"]
  ],
  oneLine: "여러 매장이 한 테이블에 섞인 시계열 예측은 시계열 ID 열·시간 열·예측 기간을 지정해 모델 하나로 모든 매장을 예측합니다.",
  tip: "“店舗ごと·商品ごと” + “1 つのテーブル” = 시계열 ID 열. 1세트 Q1(BigQuery ML의 TIME_SERIES_ID_COL)과 같은 개념이 AutoML 쪽에서 나온 것입니다. “何をどの列で区別し、いつで並べ、何期先まで” 세 가지로 기억하세요."
},
{
  id: 504,
  title: "라벨 없는 CPU 사용률 시계열 이상 탐지: ARIMA_PLUS + ML.DETECT_ANOMALIES(예측 구간 밖 = 이상)",
  added: "2026-12-12",
  guess: true,
  tags: ["BigQuery ML", "ARIMA_PLUS", "ML.DETECT_ANOMALIES", "이상 탐지", "비지도"],
  mine: "A",
  correct: "A",
  section: "1.1",
  freq: "high",
  freqNote: "시험 가이드 1.1(BigQuery ML 모델 구축·예측 생성)에 해당합니다. <b>라벨 없는 시계열 이상 탐지 = 시계열 모델(ARIMA_PLUS) + ML.DETECT_ANOMALIES</b>(모델 관리가 싫으면 AI.DETECT_ANOMALIES)를 가져가면 됩니다.",
  question: {
    en: "サーバーの CPU 使用率の時系列データから、通常とは異なる挙動を自動で検出したいと考えています。過去の異常事例のラベルはありません。データは BigQuery にあります。最も適したアプローチはどれですか。",
    ko: "서버의 CPU 사용률 시계열 데이터에서, 평소와 다른 동작을 자동으로 검출하고 싶습니다. 과거 이상 사례의 라벨은 없습니다. 데이터는 BigQuery에 있습니다. 가장 적합한 접근 방식은 무엇입니까?"
  },
  options: {
    A: { en: "時系列モデルを作成し、異常検知の関数で予測区間から外れた点を抽出する", ko: "시계열 모델을 만들고, 이상 탐지 함수로 예측 구간에서 벗어난 점을 추출한다" },
    B: { en: "ロジスティック回帰で異常かどうかを二値分類するモデルをトレーニングして判定する", ko: "로지스틱 회귀로 이상인지 아닌지를 이진 분류하는 모델을 학습시켜 판정한다" },
    C: { en: "CPU 使用率が 80% を超えた時点をすべて異常として記録する固定のルールを設定する", ko: "CPU 사용률이 80%를 넘은 시점을 모두 이상으로 기록하는 고정 규칙을 설정한다" },
    D: { en: "全データの平均値を計算し、それより大きい値をすべて異常として抽出する対象にする", ko: "전체 데이터의 평균값을 계산해, 그보다 큰 값을 모두 이상으로 추출하는 대상으로 한다" }
  },
  explanation: {
    A: { en: "正解です。学習した通常の挙動から大きく外れる点を統計的に特定でき、異常のラベルがなくても適用できます。", ko: "정답입니다. 학습한 평소 동작에서 크게 벗어나는 점을 통계적으로 특정할 수 있으며, 이상 라벨이 없어도 적용할 수 있습니다." },
    B: { en: "教師あり学習であり、異常を示す正解ラベルが必要です。ラベルがないという前提を満たせません。", ko: "지도 학습이므로, 이상을 나타내는 정답 라벨이 필요합니다. 라벨이 없다는 전제를 충족하지 못합니다." },
    C: { en: "単純な閾値では、時間帯や曜日による通常の変動を考慮できず、誤検知と見逃しが多発します。", ko: "단순한 임곗값으로는 시간대나 요일에 따른 평소 변동을 고려할 수 없어, 오탐과 놓침이 다발합니다." },
    D: { en: "半数近くのデータが異常と判定されることになり、異常検知として意味をなしません。", ko: "절반 가까운 데이터가 이상으로 판정되게 되어, 이상 탐지로서 의미가 없습니다." }
  },
  explanationAll: {
    en: "ラベルのない時系列データの異常検知では、まず通常の挙動を表すモデルを学習し、その予測区間から外れた観測値を異常とみなす手法が有効です。BigQuery ML では時系列モデルを作成したうえで異常検知の関数を適用でき、季節性や曜日による変動を考慮した判定ができます。過去データに対して適用する場合はモデル作成時に時系列の分解が有効になっている必要があり、モデルの管理自体を避けたい場合は組み込みの時系列モデルを使う関数も利用できます。教師あり学習はラベルが必須、固定閾値や平均との比較は変動を考慮できません。",
    ko: "라벨이 없는 시계열 데이터의 이상 탐지에서는, 먼저 평소 동작을 나타내는 모델을 학습하고, 그 예측 구간에서 벗어난 관측값을 이상으로 간주하는 방법이 유효합니다. BigQuery ML에서는 시계열 모델을 만든 뒤 이상 탐지 함수를 적용할 수 있어, 계절성이나 요일에 따른 변동을 고려한 판정이 가능합니다. 과거 데이터에 적용하는 경우에는 모델 생성 시 시계열 분해가 활성화되어 있어야 하며, 모델 관리 자체를 피하고 싶은 경우에는 내장 시계열 모델을 사용하는 함수도 이용할 수 있습니다. 지도 학습은 라벨이 필수이고, 고정 임곗값이나 평균과의 비교는 변동을 고려할 수 없습니다."
  },
  refs: [],
  keywords: [
    ["異常事例のラベルはありません", "지도 학습 불가 → 평소 패턴을 학습해 벗어남을 찾는 방식", "B 오답"],
    ["時系列 / 通常とは異なる挙動", "시계열 모델의 예측 구간 밖 = 이상", "A 정답"],
    ["時間帯や曜日による通常の変動", "계절성을 고려해야 함 → 고정 임곗값·평균 비교는 오탐·놓침", "C, D 오답"],
    ["時系列の分解が有効", "과거 데이터 탐지는 decompose_time_series = TRUE 필요", "A 보충"]
  ],
  keywordNote: "일본어: 異常検知 = 이상 탐지, 予測区間 = 예측 구간, 外れた点 = 벗어난 점, 誤検知 = 오탐, 見逃し = 놓침, 閾値 = 임곗값, 時系列の分解 = 시계열 분해, 組み込みの時系列モデル = 내장 시계열 모델(TimesFM)",
  whyWrong: "",
  whyRight: "<p>라벨이 없으면 “무엇이 이상인지”를 배울 수 없으므로, 반대로 <mark>평소 동작을 학습</mark>하고 거기서 크게 벗어난 점을 이상으로 봅니다.</p><pre><code>CREATE MODEL cpu_model OPTIONS(\n  model_type='ARIMA_PLUS',\n  time_series_timestamp_col='ts', time_series_data_col='cpu',\n  decompose_time_series=TRUE)   -- 과거 데이터 이상 탐지에 필요(기본 TRUE)\nAS SELECT ts, cpu FROM metrics;\n\nSELECT * FROM ML.DETECT_ANOMALIES(MODEL cpu_model,\n  STRUCT(0.95 AS anomaly_prob_threshold));   -- 예측 구간 밖 → is_anomaly = TRUE\n-- 새 데이터는 두 번째 인자로 테이블을 넘김\n-- 모델 관리 없이: AI.DETECT_ANOMALIES(내장 TimesFM 모델)</code></pre><p>ARIMA_PLUS는 추세·계절성(시간대·요일)을 학습하므로 “월요일 아침 9시의 80%는 정상, 일요일 새벽 3시의 80%는 이상” 같은 판정이 됩니다.</p>",
  others: {
    B: "<code>LOGISTIC_REG</code>는 지도 학습이라 이상/정상 정답 라벨이 필요합니다. “라벨 없음” 전제에서 바로 탈락입니다.",
    C: "고정 80% 임곗값은 시간대·요일 변동을 고려하지 못합니다. 피크 시간대 정상 고부하는 오탐, 새벽의 비정상 50%는 놓침이 됩니다.",
    D: "평균보다 큰 값을 모두 이상으로 보면 데이터의 절반 가까이가 이상이 되어 탐지로서 의미가 없습니다."
  },
  rules: [
    ["시계열 + 라벨 없음 + 이상 탐지(BigQuery)", "ARIMA_PLUS + ML.DETECT_ANOMALIES(예측 구간 밖 = 이상)"],
    ["모델 생성·관리 없이", "AI.DETECT_ANOMALIES(내장 TimesFM)"],
    ["시계열 아닌 표 데이터 + 라벨 없음", "KMEANS·AUTOENCODER 등 + ML.DETECT_ANOMALIES"],
    ["로지스틱 회귀 / 고정 임곗값 / 평균 비교", "라벨 필요 / 변동 무시 → 오답"]
  ],
  oneLine: "라벨 없는 시계열 이상 탐지는 ARIMA_PLUS로 평소 패턴(계절성 포함)을 학습하고 ML.DETECT_ANOMALIES로 예측 구간 밖의 점을 찾습니다.",
  tip: "“ラベルはありません” → 지도 학습(B) 즉시 제외. “時系列” + “異常” → ARIMA_PLUS + ML.DETECT_ANOMALIES. 1세트 Q1의 ARIMA_PLUS 모델을 그대로 이상 탐지에 재사용할 수 있다는 점(Q1 tip)과 연결해 기억하세요."
},
{
  id: 505,
  title: "비용·지연 중시 + 정확도 요구 낮음: 작은 모델부터 평가하고 부족할 때만 상위 모델",
  added: "2026-12-12",
  tags: ["Model Garden", "모델 선택", "비용 최적화", "지연 시간", "평가 데이터셋"],
  mine: "C",
  correct: "C",
  section: "1.2",
  freq: "high",
  freqNote: "시험 가이드 1.2 “Model Garden에서 작업에 맞는 모델 평가·선택”에 그대로 해당합니다. <b>요건을 충족하는 가장 작은 모델</b> 원칙은 생성 AI 비용·지연 문제의 기본 답입니다.",
  question: {
    en: "スタートアップが、コスト重視で社内向けの文書分類機能を構築します。要求される精度はそれほど高くなく、レイテンシは重視されます。Model Garden で提供されるモデルの選定方針として最も適切なものはどれですか。",
    ko: "스타트업이 비용을 중시해 사내용 문서 분류 기능을 구축합니다. 요구되는 정확도는 그다지 높지 않고, 지연 시간은 중시됩니다. Model Garden에서 제공되는 모델의 선정 방침으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "最も大きく高性能なモデルを選び、品質に余裕を持たせたうえで運用を開始する", ko: "가장 크고 고성능인 모델을 골라, 품질에 여유를 둔 상태로 운용을 시작한다" },
    B: { en: "Model Garden で最も新しく公開されたモデルを常に選び、機能の最新性だけを優先して構成を決定する", ko: "Model Garden에서 가장 최근에 공개된 모델을 항상 골라, 기능의 최신성만을 우선해 구성을 결정한다" },
    C: { en: "小規模で軽量なモデルから試し、要求される品質を満たせるか評価してから上位のモデルを検討する", ko: "소규모의 경량 모델부터 시험해, 요구되는 품질을 충족하는지 평가한 뒤 상위 모델을 검토한다" },
    D: { en: "モデルの選定は行わず、複数のモデルを常に並行して呼び出して結果を統合する", ko: "모델 선정은 하지 않고, 여러 모델을 항상 병렬로 호출해 결과를 통합한다" }
  },
  explanation: {
    A: { en: "コストとレイテンシの両方で不利になり、コスト重視かつレイテンシ重視という要件に反します。", ko: "비용과 지연 시간 양쪽에서 불리해져, 비용 중시이자 지연 시간 중시라는 요건에 반합니다." },
    B: { en: "新しさは要件との適合を保証せず、コストやレイテンシの観点での評価にもなりません。", ko: "새로움은 요건과의 적합을 보장하지 않으며, 비용이나 지연 시간 관점에서의 평가도 되지 않습니다." },
    C: { en: "正解です。要件を満たす最小のモデルを選ぶことで、コストとレイテンシの両方を最適化できます。", ko: "정답입니다. 요건을 충족하는 가장 작은 모델을 고름으로써, 비용과 지연 시간 양쪽을 최적화할 수 있습니다." },
    D: { en: "呼び出しの回数が増えてコストが倍増し、レイテンシも最も遅いモデルに引きずられます。", ko: "호출 횟수가 늘어 비용이 배로 늘고, 지연 시간도 가장 느린 모델에 끌려갑니다." }
  },
  explanationAll: {
    en: "モデルの選定では、要件を満たす最小のモデルを選ぶのが原則です。小規模なモデルから試して評価用データセットで品質を確認し、要求水準に届かない場合にのみ上位のモデルを検討することで、コストとレイテンシを最小に抑えられます。最大のモデルを無条件に選ぶ方針は、コストとレイテンシの両方で不利になります。",
    ko: "모델 선정에서는 요건을 충족하는 가장 작은 모델을 고르는 것이 원칙입니다. 소규모 모델부터 시험해 평가용 데이터셋으로 품질을 확인하고, 요구 수준에 미치지 못하는 경우에만 상위 모델을 검토함으로써 비용과 지연 시간을 최소로 억제할 수 있습니다. 가장 큰 모델을 무조건 고르는 방침은 비용과 지연 시간 양쪽에서 불리합니다."
  },
  refs: [],
  keywords: [
    ["コスト重視 / レイテンシは重視", "작은 모델일수록 단가·응답 시간 모두 유리", "C 정답"],
    ["精度はそれほど高くなく", "큰 모델의 품질 여유가 필요 없음", "A 오답"],
    ["最も新しく公開された", "최신성은 요건 적합의 근거가 아님", "B 오답"],
    ["複数のモデルを常に並行して", "호출 수만큼 비용 증가, 지연은 가장 느린 모델 기준", "D 오답"]
  ],
  keywordNote: "일본어: 軽量なモデル = 경량 모델, 小規模 = 소규모, 上位のモデル = 상위 모델, 要件を満たす最小のモデル = 요건을 충족하는 최소 모델, 評価用データセット = 평가용 데이터셋, 要求水準 = 요구 수준, 引きずられる = 끌려가다",
  whyWrong: "",
  whyRight: "<p>원칙: <mark>요건을 충족하는 가장 작은 모델</mark>. 작은 모델부터 올라가며 평가합니다.</p><pre><code>① 평가용 데이터셋(라벨 있는 사내 문서 샘플) 준비 + 합격선 정의\n② 경량 모델(예: Gemini Flash-Lite, 작은 오픈 모델)로 정확도·지연·비용 측정\n③ 합격선 미달일 때만 한 단계 위(Flash → Pro)로\n④ 그래도 부족하면 프롬프트 개선·소량 튜닝 검토</code></pre><p>문서 분류처럼 단순하고 정확도 요구가 낮은 작업은 경량 모델로 충분한 경우가 많아, 비용·지연을 동시에 줄일 수 있습니다.</p>",
  others: {
    A: "가장 큰 모델은 토큰 단가와 응답 시간 모두 불리합니다. “정확도 요구 낮음 + 비용·지연 중시”와 정반대 방향입니다.",
    B: "최신 공개 여부는 품질·비용·지연을 평가한 것이 아닙니다. 요건 대비 측정 없이 고르는 방침이라 오답입니다.",
    D: "여러 모델을 항상 병렬 호출하면 비용은 모델 수만큼 늘고, 결과를 합치려면 가장 느린 응답을 기다려야 해 지연도 나빠집니다."
  },
  rules: [
    ["비용·지연 중시 + 정확도 요구 낮음", "작은 모델부터 평가 → 부족할 때만 상위 모델"],
    ["선정 근거", "평가용 데이터셋으로 품질·지연·비용 측정(크기·최신성 아님)"],
    ["가장 큰 모델 / 최신 모델 / 항상 병렬 호출", "요건 미측정·비용 증가 → 오답"]
  ],
  oneLine: "Model Garden 모델 선정은 요건을 충족하는 가장 작은 모델이 원칙: 경량 모델부터 평가 데이터셋으로 확인하고, 부족할 때만 상위 모델로 올립니다.",
  tip: "“コスト重視” + “レイテンシ重視” + “精度はそれほど高くなく” 세 조건이 모두 작은 모델을 가리킵니다. 반대로 “最高の品質” “複雑な推論”이 나오면 상위 모델. 크기·최신성·병렬 같은 ‘측정 없는 방침’ 보기는 오답입니다."
},
{
  id: 506,
  title: "컨텍스트 길이를 넘는 수천 쪽 계약서 요약: 의미 단위로 분할 → 개별 요약 → 요약을 다시 통합",
  added: "2026-12-12",
  tags: ["Gemini", "컨텍스트 길이", "긴 문서 요약", "분할 요약(map-reduce)", "Document AI"],
  mine: "A",
  correct: "A",
  section: "1.2",
  freq: "high",
  freqNote: "시험 가이드 1.2 “사용 사례별 솔루션 구축(Gemini)”에 해당합니다. <b>입력이 컨텍스트 상한 초과 → 분할(겹침 포함) → 개별 요약 → 통합</b>, 그리고 “출력 토큰·temperature는 입력 제약과 무관”을 가져가면 됩니다.",
  question: {
    en: "Cloud Storage に保管された長文の契約書を、Agent Platform 上の Gemini で要約する機能を開発中に、入力がモデルのコンテキスト長の上限を超えてリクエストが失敗するケースが出ました。添付資料を含めると数千ページに及ぶ案件があります。最も適した対処はどれですか。",
    ko: "Cloud Storage에 보관된 장문의 계약서를 Agent Platform의 Gemini로 요약하는 기능을 개발하던 중, 입력이 모델의 컨텍스트 길이 상한을 넘어 요청이 실패하는 경우가 생겼습니다. 첨부 자료를 포함하면 수천 쪽에 이르는 안건이 있습니다. 가장 적합한 대처는 무엇입니까?"
  },
  options: {
    A: { en: "文書を意味のまとまりで分割して個別に要約し、その要約をさらに統合する", ko: "문서를 의미 단위로 분할해 개별로 요약하고, 그 요약을 다시 통합한다" },
    B: { en: "文書の先頭から上限に収まる分だけを送信し、残りの部分は要約の対象から除外する", ko: "문서 앞부분부터 상한에 들어가는 만큼만 전송하고, 나머지 부분은 요약 대상에서 제외한다" },
    C: { en: "出力トークン数の上限を引き上げて、より長い応答を返せるように設定を変更する", ko: "출력 토큰 수 상한을 올려, 더 긴 응답을 반환할 수 있도록 설정을 변경한다" },
    D: { en: "temperature を下げて、モデルがより簡潔に応答するように生成の挙動を調整する", ko: "temperature를 낮춰, 모델이 더 간결하게 응답하도록 생성 동작을 조정한다" }
  },
  explanation: {
    A: { en: "正解です。上限を超える長文は段階的に圧縮する構成にすることで、全体の内容を落とさずに扱えます。", ko: "정답입니다. 상한을 넘는 장문은 단계적으로 압축하는 구성으로 함으로써, 전체 내용을 빠뜨리지 않고 다룰 수 있습니다." },
    B: { en: "後半の内容が完全に失われるため、契約書の要約として重大な欠落を生みます。", ko: "후반 내용이 완전히 사라지므로, 계약서 요약으로서 중대한 누락이 생깁니다." },
    C: { en: "問題は入力側の上限であり、出力の上限を変えても入力が収まるようにはなりません。", ko: "문제는 입력 측 상한이며, 출력 상한을 바꿔도 입력이 들어가게 되지는 않습니다." },
    D: { en: "生成のばらつきを抑えるパラメータであり、入力の長さの制約とは無関係です。", ko: "생성의 편차를 억제하는 파라미터이며, 입력 길이의 제약과는 무관합니다." }
  },
  explanationAll: {
    en: "モデルのコンテキスト長を超える文書は、章や節といった意味のまとまりで分割して個別に要約し、得られた要約をさらに統合するという段階的な圧縮で扱います。分割の際は境界で文脈が切れないよう一定の重なりを持たせるのが一般的です。Google Cloud では、スキャンした契約書からテキストや表といった構造を取り出す前処理に Document AI を利用でき、分割した各部分の要約は Gemini API への並行したリクエストとして処理できます。先頭だけを送る方法は情報の欠落を招き、出力の上限や生成パラメータの調整は入力側の制約への対処になりません。",
    ko: "모델의 컨텍스트 길이를 넘는 문서는, 장이나 절 같은 의미 단위로 분할해 개별로 요약하고, 얻은 요약을 다시 통합하는 단계적 압축으로 다룹니다. 분할할 때는 경계에서 문맥이 끊기지 않도록 일정한 겹침을 두는 것이 일반적입니다. Google Cloud에서는 스캔한 계약서에서 텍스트나 표 같은 구조를 꺼내는 전처리에 Document AI를 이용할 수 있고, 분할한 각 부분의 요약은 Gemini API에 대한 병렬 요청으로 처리할 수 있습니다. 앞부분만 보내는 방법은 정보 누락을 초래하고, 출력 상한이나 생성 파라미터 조정은 입력 측 제약에 대한 대처가 되지 않습니다."
  },
  refs: [],
  keywords: [
    ["入力がモデルのコンテキスト長の上限を超えて", "입력 측 문제 → 입력을 나눠야 함", "A 정답, C·D 오답"],
    ["数千ページ", "긴 컨텍스트 모델로도 한 번에 안 들어감 → 단계적 압축", "A"],
    ["先頭から上限に収まる分だけ", "후반 조항 누락(계약서에 치명적)", "B 오답"],
    ["出力トークン数 / temperature", "출력 길이·편차 조정, 입력 제약과 무관", "C, D 오답"]
  ],
  keywordNote: "일본어: コンテキスト長の上限 = 컨텍스트 길이 상한, 意味のまとまり = 의미 단위, 分割 = 분할, 統合 = 통합, 段階的な圧縮 = 단계적 압축, 重なり = 겹침(오버랩), 欠落 = 누락, 出力トークン数の上限 = 최대 출력 토큰 수(maxOutputTokens), 並行したリクエスト = 병렬 요청",
  whyWrong: "",
  whyRight: "<p>입력이 상한을 넘으면 <mark>입력을 나눠서 단계적으로 압축</mark>합니다(map-reduce 요약).</p><pre><code>GCS 계약서(스캔 PDF)\n  → Document AI: 텍스트·표 구조 추출(전처리)\n  → 장·절 단위로 분할(경계에 겹침을 둬 문맥 끊김 방지)\n  → [map]   각 조각을 Gemini로 요약 (병렬 요청)\n  → [reduce] 조각 요약들을 모아 최종 요약 (여전히 길면 한 단계 더)</code></pre><p>전체 내용을 빠뜨리지 않으면서 각 요청은 상한 안에 들어갑니다. 고정 길이(글자 수)가 아니라 <b>의미 단위</b>로 자르는 것이 요점입니다(조항 중간에서 자르면 요약이 왜곡됨).</p>",
  others: {
    B: "앞부분만 보내면 후반(해지 조항·위약금·부속서 등)이 통째로 빠집니다. 계약서 요약에서 가장 위험한 누락입니다.",
    C: "<code>maxOutputTokens</code>는 <b>출력</b> 길이 상한입니다. 실패 원인은 <b>입력</b>이 컨텍스트 길이를 넘은 것이라 바꿔도 해결되지 않습니다.",
    D: "<code>temperature</code>는 출력의 무작위성(편차)을 조정합니다. 입력 길이와는 무관합니다."
  },
  rules: [
    ["입력이 컨텍스트 길이 상한 초과(긴 문서 요약)", "의미 단위 분할(겹침) → 개별 요약(병렬) → 통합"],
    ["스캔 문서에서 텍스트·표 추출", "Document AI 전처리"],
    ["앞부분만 전송", "후반 누락 → 오답"],
    ["maxOutputTokens / temperature 조정", "출력 쪽 파라미터, 입력 제약과 무관 → 오답"]
  ],
  oneLine: "컨텍스트 길이를 넘는 긴 문서는 의미 단위로 겹치게 분할해 개별 요약한 뒤 요약을 다시 통합합니다(출력 토큰·temperature는 입력 문제와 무관).",
  tip: "“入力が上限を超えて” → 입력 측 대책만 정답 후보입니다. 출력 쪽 파라미터(出力トークン, temperature)는 자동 제외. 5세트 Q2(대화 이력 요약)와 같은 “요약으로 압축” 계열입니다."
},
{
  id: 507,
  title: "로우코드 수단 선택 축: 데이터가 BigQuery + SQL → BigQuery ML, 일반 과제 → 사전 학습 API",
  added: "2026-12-12",
  tags: ["로우코드", "BigQuery ML", "사전 학습 API", "AutoML", "커스텀 트레이닝", "다중 선택"],
  mine: "BC",
  correct: "BC",
  section: ["1.1", "1.2"],
  freq: "high",
  freqNote: "섹션 1 전체(로우코드 AI 솔루션 구축)의 선택 기준입니다. <b>사전 학습 API → BigQuery ML·AutoML → 커스텀 트레이닝</b> 순서와 판단 축(데이터 위치·언어, 과제 일반성, 정확도, 비용)을 가져가면 됩니다.",
  question: {
    en: "ローコードの選択肢を検討するにあたり、どの手段を選ぶべきかの判断軸を整理します。適切な組み合わせを 2 つ選んでください。",
    ko: "로우코드 선택지를 검토하면서, 어떤 수단을 골라야 할지의 판단 축을 정리합니다. 적절한 조합을 2개 고르십시오."
  },
  options: {
    A: { en: "どのような課題であっても、まずカスタム トレーニングで自前のモデルを作るべきである", ko: "어떤 과제든, 먼저 커스텀 트레이닝으로 자체 모델을 만들어야 한다" },
    B: { en: "データが BigQuery にあり SQL で完結させたいなら BigQuery ML を第一候補にする", ko: "데이터가 BigQuery에 있고 SQL로 끝내고 싶다면 BigQuery ML을 1순위 후보로 한다" },
    C: { en: "解きたい課題が一般的で自社固有の学習が不要なら、事前学習済みの API を第一候補にする", ko: "풀고 싶은 과제가 일반적이고 자사 고유의 학습이 불필요하다면, 사전 학습된 API를 1순위 후보로 한다" },
    D: { en: "データ量が少ないほど大きな基盤モデルのファインチューニングが有利になる", ko: "데이터 양이 적을수록 큰 기반 모델의 파인튜닝이 유리해진다" },
    E: { en: "コストを考慮する必要がないため、常に最も高機能な選択肢を採用してよい", ko: "비용을 고려할 필요가 없으므로, 항상 가장 고기능인 선택지를 채택해도 된다" }
  },
  explanation: {
    A: { en: "最も工数のかかる手段を最初に選ぶことになり、ローコードで済む課題に対して過剰です。", ko: "가장 공수가 드는 수단을 처음에 고르게 되어, 로우코드로 끝나는 과제에 대해 과잉입니다." },
    B: { en: "正解です。データの所在と、チームが使える言語という制約から自然に導かれる判断です。", ko: "정답입니다. 데이터의 소재와, 팀이 쓸 수 있는 언어라는 제약에서 자연스럽게 도출되는 판단입니다." },
    C: { en: "正解です。汎用的なタスクは事前学習済みの API を呼ぶだけで済み、開発コストが最小になります。", ko: "정답입니다. 범용적인 작업은 사전 학습된 API를 호출하기만 하면 되어, 개발 비용이 최소가 됩니다." },
    D: { en: "データが少ない場合はプロンプト エンジニアリングや少量データでの手法が先で、ファインチューニングには相応のデータが必要です。", ko: "데이터가 적은 경우에는 프롬프트 엔지니어링이나 소량 데이터 기법이 먼저이며, 파인튜닝에는 상응하는 데이터가 필요합니다." },
    E: { en: "コストは選定の主要な判断軸の一つであり、無視してよいという前提は成り立ちません。", ko: "비용은 선정의 주요 판단 축 중 하나이며, 무시해도 된다는 전제는 성립하지 않습니다." }
  },
  explanationAll: {
    en: "ローコードの手段の選定は、データの所在と扱える言語、課題の一般性、必要な精度、開発と運用のコストという軸で判断します。データが BigQuery にあり SQL で完結させたいなら BigQuery ML、課題が一般的で自社固有の学習が不要なら事前学習済みの API が第一候補になります。自社固有の分類が必要なら AutoML、それでも要件を満たせない場合にカスタム トレーニングへ進むという順序が基本です。",
    ko: "로우코드 수단의 선정은 데이터의 소재와 다룰 수 있는 언어, 과제의 일반성, 필요한 정확도, 개발과 운용 비용이라는 축으로 판단합니다. 데이터가 BigQuery에 있고 SQL로 끝내고 싶다면 BigQuery ML, 과제가 일반적이고 자사 고유의 학습이 불필요하다면 사전 학습된 API가 1순위 후보가 됩니다. 자사 고유의 분류가 필요하면 AutoML, 그래도 요건을 충족하지 못하는 경우에 커스텀 트레이닝으로 나아가는 순서가 기본입니다."
  },
  refs: [],
  keywords: [
    ["BigQuery にあり SQL で完結", "데이터 위치 + 팀 언어 축 → BigQuery ML", "B 정답"],
    ["課題が一般的で自社固有の学習が不要", "과제 일반성 축 → 사전 학습 API(Vision·Translate·Document AI 등)", "C 정답"],
    ["まずカスタム トレーニング", "가장 공수 큰 수단부터 → 과잉", "A 오답"],
    ["データ量が少ないほどファインチューニング / コストを考慮する必要がない", "방향이 반대 / 비용은 주요 축", "D, E 오답"]
  ],
  keywordNote: "일본어: 判断軸 = 판단 축, 第一候補 = 1순위 후보, 事前学習済みの API = 사전 학습된 API, 自社固有 = 자사 고유, データの所在 = 데이터 소재(위치), 工数 = 공수, 過剰 = 과잉, ファインチューニング = 파인튜닝(미세 조정)",
  whyWrong: "",
  whyRight: "<p>로우코드 수단은 <mark>공수가 적은 쪽부터</mark> 요건을 충족하는지 봅니다.</p><pre><code>① 일반 과제(OCR·번역·라벨 검출·문서 추출)  → 사전 학습 API / 기반 모델(Gemini)   ← C\n② 데이터가 BigQuery + SQL로 끝내고 싶음    → BigQuery ML                          ← B\n③ 자사 고유 클래스·라벨 데이터 있음          → AutoML\n④ 그래도 요건 미달(특수 구조·완전 제어)      → 커스텀 트레이닝\n\n판단 축: 데이터 위치·팀 언어 / 과제 일반성 / 필요 정확도 / 개발·운용 비용</code></pre><p>B와 C는 서로 다른 축(데이터·언어 축, 과제 일반성 축)에서 나온 기준이라 함께 정답입니다.</p>",
  others: {
    A: "커스텀 트레이닝부터 시작하면 가장 공수가 큰 수단을 먼저 고르는 셈입니다. 커스텀은 ①~③으로 안 될 때 마지막 단계입니다.",
    D: "방향이 반대입니다. 데이터가 적으면 프롬프트 엔지니어링(few-shot)이 먼저이고, 파인튜닝은 수백~수천 건의 좋은 예시가 있을 때 검토합니다.",
    E: "비용은 주요 판단 축입니다. “항상 가장 고기능”은 5세트 Q5(요건을 충족하는 최소 모델)와도 정반대입니다."
  },
  rules: [
    ["일반 과제 + 자사 고유 학습 불필요", "사전 학습 API·기반 모델"],
    ["데이터가 BigQuery + SQL로 완결", "BigQuery ML"],
    ["자사 고유 분류 + 라벨 데이터", "AutoML"],
    ["위로 요건 미달", "커스텀 트레이닝(마지막)"],
    ["데이터 적음", "프롬프트 엔지니어링 먼저(파인튜닝은 데이터 필요)"]
  ],
  oneLine: "로우코드 선택은 공수가 적은 순서(사전 학습 API → BigQuery ML·AutoML → 커스텀)로, 데이터 위치·언어·과제 일반성·정확도·비용 축으로 판단합니다.",
  tip: "“どのような課題であっても”, “常に”, “考慮する必要がない” 같은 무조건 표현이 들어간 보기는 오답 신호입니다(A, E). 5세트 Q5(최소 모델)와 같은 “필요한 만큼만” 원칙의 섹션 1 전체 버전입니다."
},
{
  id: 509,
  title: "센서 시계열의 수 시간 결측: 길이·원인 확인 → 짧으면 보간, 길면 제외·결측 플래그",
  added: "2026-12-12",
  tags: ["시계열", "결측값", "보간", "결측 플래그", "전처리"],
  mine: "B",
  correct: "B",
  section: "2.1",
  freq: "mid",
  freqNote: "시험 가이드 2.1(ML용 데이터 탐색·전처리)의 세부입니다. <b>결측은 일률 처리하지 않는다: 짧으면 보간, 길면 제외 또는 결측 플래그</b>(4세트 Q9의 “의미 있는 결측엔 플래그”와 같은 계열)만 가져가면 됩니다.",
  question: {
    en: "センサーから 1 分間隔で収集した時系列データに、通信障害による数時間の欠測期間が複数あります。この欠測をどう扱うかの判断として最も適切なものはどれですか。",
    ko: "센서에서 1분 간격으로 수집한 시계열 데이터에, 통신 장애로 인한 수 시간의 결측 기간이 여러 개 있습니다. 이 결측을 어떻게 다룰지의 판단으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "すべての欠測を直前に観測された値で埋め、欠測があった事実は記録せずにそのまま学習を進める", ko: "모든 결측을 직전에 관측된 값으로 채우고, 결측이 있었던 사실은 기록하지 않고 그대로 학습을 진행한다" },
    B: { en: "欠測の長さと原因を確認し、短い欠測は補間、長い欠測は除外や欠測フラグの付与を検討する", ko: "결측의 길이와 원인을 확인해, 짧은 결측은 보간, 긴 결측은 제외나 결측 플래그 부여를 검토한다" },
    C: { en: "欠測を含む日のデータをすべて削除し、完全に揃った日だけで学習させる", ko: "결측을 포함한 날의 데이터를 모두 삭제하고, 완전히 갖춰진 날만으로 학습시킨다" },
    D: { en: "欠測期間には全期間の平均値を割り当て、データの連続性を保つようにする", ko: "결측 기간에는 전체 기간의 평균값을 할당해, 데이터의 연속성을 유지하도록 한다" }
  },
  explanation: {
    A: { en: "数時間にわたる欠測を直前の値で埋めると、実在しない平坦な区間が学習に混入します。", ko: "수 시간에 걸친 결측을 직전 값으로 채우면, 실재하지 않는 평탄한 구간이 학습에 섞여 들어갑니다." },
    B: { en: "正解です。欠測の性質によって適切な扱いが変わるため、一律に処理せず区別して判断するのが適切です。", ko: "정답입니다. 결측의 성질에 따라 적절한 취급이 달라지므로, 일률적으로 처리하지 않고 구별해 판단하는 것이 적절합니다." },
    C: { en: "使えるデータが大きく減り、欠測が特定の条件下で起きている場合は偏りも生じます。", ko: "쓸 수 있는 데이터가 크게 줄고, 결측이 특정 조건에서 일어나고 있는 경우에는 편향도 생깁니다." },
    D: { en: "時系列の変動を無視した値が長時間続くことになり、モデルが誤った傾向を学習します。", ko: "시계열의 변동을 무시한 값이 장시간 이어지게 되어, 모델이 잘못된 경향을 학습합니다." }
  },
  explanationAll: {
    en: "時系列の欠測は、その長さと発生原因によって適切な扱いが変わります。数点程度の短い欠測は線形補間などで埋められますが、数時間にわたる欠測を補間すると実在しないデータを大量に作り出すことになります。長い欠測は該当区間を学習から除外する、あるいは欠測であったことを示す情報を特徴量として持たせるといった扱いを検討します。一律の処理は誤った傾向の学習を招きます。",
    ko: "시계열의 결측은 그 길이와 발생 원인에 따라 적절한 취급이 달라집니다. 몇 점 정도의 짧은 결측은 선형 보간 등으로 채울 수 있지만, 수 시간에 걸친 결측을 보간하면 실재하지 않는 데이터를 대량으로 만들어 내게 됩니다. 긴 결측은 해당 구간을 학습에서 제외하거나, 결측이었음을 나타내는 정보를 특징량으로 갖게 하는 등의 취급을 검토합니다. 일률적인 처리는 잘못된 경향의 학습을 초래합니다."
  },
  refs: [],
  keywords: [
    ["1 分間隔 / 数時間の欠測", "수백 점 연속 결측 → 보간하면 가짜 데이터 대량 생성", "A, D 오답"],
    ["欠測の長さと原因を確認", "일률 처리하지 않고 성질별로 구분", "B 정답"],
    ["補間 / 除外 / 欠測フラグ", "짧음 = 보간, 긺 = 구간 제외 또는 플래그 특징", "B 정답"],
    ["欠測を含む日をすべて削除", "데이터 대폭 감소 + 조건 편향", "C 오답"]
  ],
  keywordNote: "일본어: 欠測 = 결측(문제집 표기. 欠損도 같은 뜻), 補間 = 보간, 線形補間 = 선형 보간, 欠測フラグ = 결측 플래그, 直前に観測された値 = 직전 관측값(forward fill), 一律 = 일률, 平坦な区間 = 평탄한 구간, 偏り = 편향",
  whyWrong: "",
  whyRight: "<p>시계열 결측은 <mark>길이와 원인</mark>으로 처리 방법을 나눕니다.</p><pre><code>짧은 결측(몇 점, 수 분)   → 선형 보간·직전값 채움 (실제 변화와 거의 차이 없음)\n긴 결측(수 시간 = 수백 점) → 해당 구간을 학습에서 제외\n                           또는 is_missing 플래그 특징을 붙여 모델이 구분\n원인 확인                 → 통신 장애(센서 값과 무관) vs 고장·고부하 시만 결측(의미 있는 결측 → 플래그 필수)</code></pre><p>긴 구간을 채우면 실재하지 않는 평탄·평균 구간이 학습에 섞여 모델이 잘못된 경향을 배웁니다.</p>",
  others: {
    A: "직전값 채움(forward fill)을 수 시간에 적용하면 수백 분 동안 같은 값이 이어지는 가짜 평탄 구간이 생깁니다. 결측 사실도 기록하지 않아 나중에 구별할 수 없습니다.",
    C: "결측 있는 날을 통째로 지우면 데이터가 크게 줄고, 결측이 특정 조건(악천후·고부하)에서 몰려 일어나면 그 조건이 학습에서 빠져 편향이 생깁니다.",
    D: "전체 평균을 수 시간 동안 넣으면 일중 변동을 무시한 평탄한 값이 이어져, 모델이 잘못된 패턴을 학습합니다."
  },
  rules: [
    ["짧은 결측(몇 점)", "선형 보간·직전값"],
    ["긴 결측(수 시간)", "구간 제외 또는 결측 플래그 특징"],
    ["결측에 의미가 있음(특정 조건에서만 발생)", "결측 플래그 필수"],
    ["전부 직전값·평균 / 결측일 통째 삭제", "가짜 데이터·편향 → 오답"]
  ],
  oneLine: "시계열 결측은 길이와 원인을 확인해, 짧으면 보간하고 길면 구간 제외나 결측 플래그를 붙입니다(일률 처리 금지).",
  tip: "“すべて”, “一律” 처리 보기는 오답 신호, “確認し…検討する”처럼 상황별로 나누는 보기가 정답입니다. 4세트 Q9(의미 있는 결측 = 플래그)과 짝으로 기억하세요."
},
{
  id: 510,
  title: "수십 TB 이벤트 로그 전처리 쿼리 풀 스캔 비용: 날짜 파티션 + 고객 ID 클러스터링",
  added: "2026-12-12",
  tags: ["BigQuery", "파티션 분할", "클러스터링", "스캔량", "전처리 비용"],
  mine: "C",
  correct: "C",
  section: "2.1",
  freq: "mid",
  freqNote: "시험 가이드 2.1(규모에 맞는 전처리 도구: BigQuery SQL)의 세부입니다. PDE 핵심 주제가 PMLE 전처리 맥락으로 나온 것으로, <b>기간 필터 = 파티션, 자주 거르는 열 = 클러스터</b>만 가져가면 됩니다.",
  question: {
    en: "BigQuery に 5 年分・数十 TB のイベント ログがあり、ML の前処理クエリが毎回テーブル全体をスキャンして高コストになっています。クエリは常に特定の期間と特定の顧客に絞り込んでいます。最も効果的な対策はどれですか。",
    ko: "BigQuery에 5년분·수십 TB의 이벤트 로그가 있고, ML 전처리 쿼리가 매번 테이블 전체를 스캔해 고비용이 되고 있습니다. 쿼리는 항상 특정 기간과 특정 고객으로 좁히고 있습니다. 가장 효과적인 대책은 무엇입니까?"
  },
  options: {
    A: { en: "テーブルを顧客ごとに物理的に分割し、クエリのたびに対象のテーブルを選んで参照する", ko: "테이블을 고객별로 물리적으로 분할해, 쿼리할 때마다 대상 테이블을 골라 참조한다" },
    B: { en: "クエリの結果をマテリアライズド ビューとして保存し、以後はそれを参照する", ko: "쿼리 결과를 구체화된 뷰(materialized view)로 저장하고, 이후에는 그것을 참조한다" },
    C: { en: "日付でパーティション分割し、顧客 ID でクラスタ化する", ko: "날짜로 파티션 분할하고, 고객 ID로 클러스터링한다" },
    D: { en: "テーブルのデータを圧縮形式で保存し直し、スキャンするバイト数を削減する", ko: "테이블 데이터를 압축 형식으로 다시 저장해, 스캔하는 바이트 수를 줄인다" }
  },
  explanation: {
    A: { en: "テーブル数が膨大になり、複数顧客をまたぐ分析やスキーマ変更の管理が困難になります。", ko: "테이블 수가 방대해져, 여러 고객에 걸친 분석이나 스키마 변경 관리가 어려워집니다." },
    B: { en: "同じ集計を繰り返す場合には有効ですが、期間と顧客の条件が変わる前処理には対応できません。", ko: "같은 집계를 반복하는 경우에는 유효하지만, 기간과 고객 조건이 바뀌는 전처리에는 대응할 수 없습니다." },
    C: { en: "正解です。期間での絞り込みはパーティションのプルーニングで、顧客での絞り込みはクラスタ化でスキャン量を削減できます。", ko: "정답입니다. 기간으로 좁히는 것은 파티션 프루닝으로, 고객으로 좁히는 것은 클러스터링으로 스캔량을 줄일 수 있습니다." },
    D: { en: "内部的な保存形式は管理されており、利用者が圧縮方式を変えてスキャン量を制御することはできません。", ko: "내부 저장 형식은 관리되고 있어, 이용자가 압축 방식을 바꿔 스캔량을 제어할 수는 없습니다." }
  },
  explanationAll: {
    en: "大規模テーブルのスキャン量を減らす基本は、パーティション分割とクラスタ化です。日付でパーティションを分けると、期間で絞り込むクエリは該当パーティションだけを読み、顧客 ID でクラスタ化すると、その列での絞り込みでさらにスキャン範囲が狭まります。両者を組み合わせることでコストと実行時間の双方を大幅に改善できます。テーブルの物理分割は管理の複雑さを招きます。",
    ko: "대규모 테이블의 스캔량을 줄이는 기본은 파티션 분할과 클러스터링입니다. 날짜로 파티션을 나누면 기간으로 좁히는 쿼리는 해당 파티션만 읽고, 고객 ID로 클러스터링하면 그 열로 좁힐 때 스캔 범위가 더 좁아집니다. 둘을 조합하면 비용과 실행 시간 양쪽을 크게 개선할 수 있습니다. 테이블의 물리적 분할은 관리의 복잡함을 초래합니다."
  },
  refs: [],
  keywords: [
    ["毎回テーブル全体をスキャン", "온디맨드 요금 = 스캔 바이트 → 읽는 범위를 줄여야 함", "전체"],
    ["特定の期間", "날짜 파티션 → 해당 파티션만 읽음(프루닝)", "C 정답"],
    ["特定の顧客", "고객 ID 클러스터링 → 블록 단위로 더 좁힘", "C 정답"],
    ["顧客ごとに物理的に分割 / マテリアライズド ビュー / 圧縮形式", "관리 폭증 / 조건 변화에 못 맞춤 / 사용자 제어 불가", "A, B, D 오답"]
  ],
  keywordNote: "일본어: パーティション分割 = 파티션 분할(공식: パーティション分割テーブル), クラスタ化 = 클러스터링(공식: クラスタ化テーブル), プルーニング = 프루닝(가지치기), マテリアライズド ビュー = 구체화된 뷰, 絞り込む = 좁히다, スキャン量 = 스캔량",
  whyWrong: "",
  whyRight: "<p>필터 조건 두 개에 각각 맞는 장치를 붙입니다.</p><pre><code>CREATE TABLE logs_opt\nPARTITION BY DATE(event_ts)     -- 기간 필터 → 해당 날짜 파티션만 읽음(프루닝)\nCLUSTER BY customer_id          -- 고객 필터 → 파티션 안에서 해당 블록만 읽음\nAS SELECT * FROM logs;\n\n-- 전처리 쿼리: WHERE event_ts BETWEEN ... AND customer_id IN (...)\n-- 5년 풀 스캔 → 몇 개월 × 일부 고객 블록</code></pre><p>스키마·테이블은 하나 그대로라 관리 부담이 없고, 비용과 실행 시간이 함께 줄어듭니다. 파티션은 카디널리티가 낮은 날짜 같은 열, 클러스터는 고객 ID처럼 값이 많은 열에 맞습니다.</p>",
  others: {
    A: "고객별 테이블(샤딩)은 테이블 수가 고객 수만큼 늘어나 여러 고객에 걸친 분석, 스키마 변경 관리가 어렵습니다. BigQuery에서는 파티션·클러스터가 같은 효과를 한 테이블로 냅니다.",
    B: "구체화된 뷰는 <b>같은 집계를 반복</b>할 때 효과가 있습니다. 매번 기간·고객 조건이 바뀌는 전처리에는 맞지 않습니다.",
    D: "BigQuery 저장 형식(Capacitor 컬럼 형식·압축)은 관리형이라 사용자가 바꿀 수 없습니다. 스캔량은 읽는 열·파티션·블록으로 줄입니다."
  },
  rules: [
    ["항상 기간으로 필터", "날짜(타임스탬프) 파티션 분할"],
    ["자주 특정 값(고객 ID 등)으로 필터", "그 열로 클러스터링"],
    ["같은 집계를 반복", "구체화된 뷰"],
    ["고객별 테이블 분할 / 압축 형식 변경", "관리 폭증 / 제어 불가 → 오답"]
  ],
  oneLine: "BigQuery 풀 스캔 비용은 기간 필터 열로 파티션 분할하고 자주 거르는 열(고객 ID)로 클러스터링해 줄입니다.",
  tip: "“期間” → パーティション, “特定の値で絞り込む” → クラスタ化, “同じ集計を繰り返す” → マテリアライズド ビュー. PDE에서 익힌 기준이 그대로 통합니다. SELECT * 대신 필요한 열만 고르는 것도 스캔량을 줄입니다(컬럼 형식)."
},
{
  id: 511,
  title: "환자 1명에 검사 기록 여러 행: 환자 단위로 분할(환자 ID 해시로 배정)",
  added: "2026-12-12",
  guess: true,
  tags: ["데이터 분할", "그룹 분할", "누수", "FARM_FINGERPRINT", "커스텀 트레이닝"],
  mine: "B",
  correct: "B",
  section: "2.1",
  freq: "high",
  freqNote: "시험 가이드 2.1(학습·테스트를 위한 데이터 정리)과 누수 주제로 세트마다 형태를 바꿔 나옵니다. <b>한 실체(환자·사용자·기기)에 여러 행 → 실체 단위 분할</b>, BigQuery에서는 ID 해시의 나머지로 배정을 가져가면 됩니다.",
  question: {
    en: "BigQuery に蓄積した医療データで疾患を予測するモデルを、Agent Platform のカスタム トレーニングで構築します。1 人の患者について複数回の検査記録が行に含まれています。データを分割する際の注意点として最も適切なものはどれですか。",
    ko: "BigQuery에 축적한 의료 데이터로 질환을 예측하는 모델을 Agent Platform의 커스텀 트레이닝으로 구축합니다. 환자 1명에 대해 여러 번의 검사 기록이 행에 포함되어 있습니다. 데이터를 분할할 때의 주의점으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "行を無作為にシャッフルし、記録の単位で分割して均等に割り当てる", ko: "행을 무작위로 셔플하고, 기록 단위로 분할해 균등하게 할당한다" },
    B: { en: "同一患者の記録が複数の分割にまたがらないよう、患者単位で分割する", ko: "동일 환자의 기록이 여러 분할에 걸치지 않도록, 환자 단위로 분할한다" },
    C: { en: "検査日の新しい順に並べ、上位を学習、下位を評価に割り当てて分割する", ko: "검사일이 새로운 순으로 정렬해, 상위를 학습, 하위를 평가에 할당해 분할한다" },
    D: { en: "疾患の有無で層化し、同じ比率になるように分割して不均衡を是正する", ko: "질환 유무로 층화해, 같은 비율이 되도록 분할해 불균형을 시정한다" }
  },
  explanation: {
    A: { en: "同じ患者の記録が学習側と評価側に分かれ、患者固有の特徴を記憶したモデルを過大評価します。", ko: "같은 환자의 기록이 학습 쪽과 평가 쪽으로 나뉘어, 환자 고유의 특징을 기억한 모델을 과대평가합니다." },
    B: { en: "正解です。同じ患者の記録が学習側と評価側の双方に入ると、患者固有の情報が漏れて評価が過大になります。", ko: "정답입니다. 같은 환자의 기록이 학습 쪽과 평가 쪽 양쪽에 들어가면, 환자 고유의 정보가 새어 평가가 과대해집니다." },
    C: { en: "時間方向の分割は別の観点として有効ですが、同一患者が両側に含まれる問題は解消されません。", ko: "시간 방향의 분할은 별개 관점으로서 유효하지만, 동일 환자가 양쪽에 포함되는 문제는 해소되지 않습니다." },
    D: { en: "クラス比率の維持には有効ですが、同一患者が複数の分割にまたがる問題への対処にはなりません。", ko: "클래스 비율 유지에는 유효하지만, 동일 환자가 여러 분할에 걸치는 문제에 대한 대처는 되지 않습니다." }
  },
  explanationAll: {
    en: "1 つの実体（患者、ユーザー、デバイスなど）に複数の行が対応するデータでは、その実体の単位で分割する必要があります。行単位で無作為に分割すると、同じ患者の記録が学習側と評価側の双方に入り、モデルが患者固有の情報を記憶することで評価が実際より良く見えます。BigQuery で分割する場合は、患者 ID のハッシュ値の剰余で振り分けると同じ患者が必ず同じ側に入る再現性のある分割になります。AutoML でも、各行をどの分割に割り当てるかを示す列を指定する手動分割を選べます。層化や時間分割は別の観点として併用できますが、この問題そのものへの対処にはなりません。",
    ko: "하나의 실체(환자, 사용자, 기기 등)에 여러 행이 대응하는 데이터에서는, 그 실체 단위로 분할할 필요가 있습니다. 행 단위로 무작위 분할하면, 같은 환자의 기록이 학습 쪽과 평가 쪽 양쪽에 들어가, 모델이 환자 고유의 정보를 기억함으로써 평가가 실제보다 좋게 보입니다. BigQuery에서 분할하는 경우에는, 환자 ID 해시값의 나머지로 배분하면 같은 환자가 반드시 같은 쪽에 들어가는 재현성 있는 분할이 됩니다. AutoML에서도 각 행을 어느 분할에 할당할지를 나타내는 열을 지정하는 수동 분할을 고를 수 있습니다. 층화나 시간 분할은 별개 관점으로서 병용할 수 있지만, 이 문제 자체에 대한 대처는 되지 않습니다."
  },
  refs: [],
  keywords: [
    ["1 人の患者について複数回の検査記録", "실체(환자) 1 : 행 N → 행 단위 분할이면 누수", "A 오답"],
    ["患者単位で分割", "같은 환자는 한쪽에만(그룹 분할)", "B 정답"],
    ["ハッシュ値の剰余", "ID 해시 나머지로 배정 → 재현성 있는 그룹 분할", "B 보충"],
    ["新しい順 / 層化", "다른 관점(시간·클래스 비율), 환자 중복은 해소 안 됨", "C, D 오답"]
  ],
  keywordNote: "일본어: 患者単位で分割 = 환자 단위 분할(그룹 분할), 実体 = 실체(엔티티), 複数の分割にまたがる = 여러 분할에 걸침, 過大評価 = 과대평가, ハッシュ値の剰余 = 해시값의 나머지, 再現性 = 재현성, 手動分割 = 수동 분할, 層化 = 층화",
  whyWrong: "",
  whyRight: "<p>같은 환자의 기록이 학습·평가 양쪽에 있으면, 모델은 <b>질환 패턴</b>이 아니라 <b>그 환자 고유의 값</b>(체질·검사 수치 습관)을 외워서 평가 점수를 땁니다. 실제 서비스에서는 처음 보는 환자가 오므로 성능이 떨어집니다.</p><pre><code>-- BigQuery: 환자 ID 해시로 재현성 있게 80/10/10 분할\nSELECT *,\n  CASE\n    WHEN MOD(ABS(FARM_FINGERPRINT(patient_id)), 10) < 8 THEN 'TRAIN'\n    WHEN MOD(ABS(FARM_FINGERPRINT(patient_id)), 10) = 8 THEN 'VALIDATE'\n    ELSE 'TEST' END AS split\nFROM exams;\n-- 같은 환자 → 같은 해시 → 항상 같은 쪽. 다시 돌려도 결과 동일(재현성)</code></pre><p>AutoML이면 이 <code>split</code> 열을 <mark>수동 분할(데이터 분할 열)</mark>로 지정합니다.</p>",
  others: {
    A: "행 단위 무작위 분할은 같은 환자의 기록을 학습·평가로 흩어 놓습니다. 환자 고유 정보가 새어(누수) 평가가 과대해집니다.",
    C: "시간순 분할은 미래 정보 누수를 막는 별개 관점입니다. 같은 환자가 과거 기록은 학습, 최근 기록은 평가에 들어가는 문제는 그대로입니다.",
    D: "층화는 클래스 비율 유지용입니다. 비율은 맞아도 같은 환자가 양쪽에 걸치는 문제는 해결되지 않습니다(필요하면 그룹 분할과 병용)."
  },
  rules: [
    ["한 실체(환자·사용자·기기)에 여러 행", "실체 단위 분할(그룹 분할)"],
    ["BigQuery에서 재현성 있는 그룹 분할", "FARM_FINGERPRINT(ID) 나머지로 배정"],
    ["AutoML에서 그룹 분할", "수동 분할(데이터 분할 열)"],
    ["시간 누수 / 클래스 불균형", "시간순 분할 / 층화 (별개 관점, 병용 가능)"]
  ],
  oneLine: "한 환자에 여러 행이 있으면 환자 단위로 분할하고(ID 해시 나머지로 배정), 행 단위 무작위 분할은 누수로 평가가 과대해집니다.",
  tip: "“1 人の〇〇について複数の行” → 그룹 분할 반사. 시간순·층화는 “맞는 말이지만 이 문제의 답은 아님” 유형입니다. 3세트 Q15(중복 행)와 같은 원리: 같은 정보가 양쪽에 들어가면 누수."
},
{
  id: 512,
  title: "이용 부서·감사 부서용 모델 문서(모델 카드): 목적·상정 용도·학습 데이터 특성·평가 결과·한계·윤리 고려",
  added: "2026-12-12",
  guess: true,
  tags: ["모델 카드", "Model Registry", "문서화", "책임 있는 AI", "감사"],
  mine: "A",
  correct: "A",
  section: "2.3",
  freq: "high",
  freqNote: "시험 가이드 2(협업으로 모델 관리)와 책임 있는 AI(high 기준)가 겹치며, 4세트 Q14에 이어 다시 나왔습니다. <b>비기술 관계자가 이용 판단을 내릴 수 있는 정보 = 모델 카드</b>, 기술 내부 정보(구조·비용·코드)는 오답입니다.",
  question: {
    en: "Model Registry に登録して本番で使うモデルについて、利用部門や監査部門にも理解できる形で情報を文書化することになりました。文書に含めるべき内容として最も適切なものはどれですか。",
    ko: "Model Registry에 등록해 프로덕션에서 쓰는 모델에 대해, 이용 부서나 감사 부서도 이해할 수 있는 형태로 정보를 문서화하게 되었습니다. 문서에 포함해야 할 내용으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "モデルの目的と想定用途、学習データの特性、評価結果、既知の限界と倫理的な考慮事項", ko: "모델의 목적과 상정 용도, 학습 데이터의 특성, 평가 결과, 알려진 한계와 윤리적 고려 사항" },
    B: { en: "モデルのアーキテクチャの詳細と、全層のパラメータ数および重みの分布の統計値を並べた一覧", ko: "모델 아키텍처의 상세와, 전체 층의 파라미터 수 및 가중치 분포의 통계값을 나열한 목록" },
    C: { en: "トレーニングに使用した計算資源の種類と、ジョブの実行時間およびコストの内訳", ko: "학습에 사용한 계산 자원의 종류와, 작업 실행 시간 및 비용 내역" },
    D: { en: "モデルのソースコード全文と、依存ライブラリのバージョンを記した一覧表", ko: "모델의 소스 코드 전문과, 의존 라이브러리 버전을 기록한 일람표" }
  },
  explanation: {
    A: { en: "正解です。技術者以外の関係者が適切な利用判断を下せるようにするために必要な情報の組み合わせです。", ko: "정답입니다. 기술자 이외의 관계자가 적절한 이용 판단을 내릴 수 있도록 하기 위해 필요한 정보의 조합입니다." },
    B: { en: "技術的な内部情報に偏っており、利用部門や監査部門が利用の可否を判断する材料になりません。", ko: "기술적인 내부 정보에 치우쳐 있어, 이용 부서나 감사 부서가 이용 가부를 판단하는 재료가 되지 않습니다." },
    C: { en: "運用管理上の情報であり、モデルの適切な利用判断に必要な情報とは異なります。", ko: "운용 관리상의 정보이며, 모델의 적절한 이용 판단에 필요한 정보와는 다릅니다." },
    D: { en: "再現には必要ですが、技術者以外の関係者にとっては判断材料にならず、文書の主目的から外れます。", ko: "재현에는 필요하지만, 기술자 이외의 관계자에게는 판단 재료가 되지 않으며, 문서의 주목적에서 벗어납니다." }
  },
  explanationAll: {
    en: "モデルの文書化（モデル カード）は、技術者以外の関係者が適切な利用判断を下せるようにすることを目的とします。何のためのモデルでどこまで使ってよいのか（目的と想定用途）、どのようなデータから作られたのか（学習データの特性）、どの程度の性能なのか（評価結果、可能ならグループ別の結果）、そして何ができないのか（既知の限界と倫理的な考慮事項）を含めます。技術的な内部情報だけでは判断材料になりません。",
    ko: "모델의 문서화(모델 카드)는 기술자 이외의 관계자가 적절한 이용 판단을 내릴 수 있게 하는 것을 목적으로 합니다. 무엇을 위한 모델이고 어디까지 써도 되는가(목적과 상정 용도), 어떤 데이터로 만들어졌는가(학습 데이터의 특성), 어느 정도의 성능인가(평가 결과, 가능하면 그룹별 결과), 그리고 무엇을 할 수 없는가(알려진 한계와 윤리적 고려 사항)를 포함합니다. 기술적인 내부 정보만으로는 판단 재료가 되지 않습니다."
  },
  refs: [],
  keywords: [
    ["利用部門や監査部門にも理解できる", "독자 = 비기술 관계자 → 이용 판단용 정보", "A 정답"],
    ["目的と想定用途 / 既知の限界", "무엇에, 어디까지 쓰나 / 무엇을 못 하나", "A 정답"],
    ["アーキテクチャ / 重みの分布", "기술 내부 정보 → 판단 재료 아님", "B 오답"],
    ["計算資源・コスト / ソースコード・依存ライブラリ", "운용 관리·재현용 정보", "C, D 오답"]
  ],
  keywordNote: "일본어: モデル カード = 모델 카드, 想定用途 = 상정 용도, 既知の限界 = 알려진 한계, 倫理的な考慮事項 = 윤리적 고려 사항, 学習データの特性 = 학습 데이터 특성, 利用部門 = 이용 부서, 監査部門 = 감사 부서, 利用の可否 = 이용 가부",
  whyWrong: "",
  whyRight: "<p>모델 카드는 <b>비기술 관계자가 “이 모델을 이 용도에 써도 되나”를 판단</b>하기 위한 문서입니다. 네 가지 질문에 답합니다.</p><pre><code>무엇을 위해·어디까지?    목적, 상정 용도(비권장 용도)\n무엇으로 만들었나?        학습 데이터 특성(출처·기간·대상 집단)\n얼마나 잘하나?            평가 결과(가능하면 그룹별 = 공정성)\n무엇을 못 하나?           알려진 한계, 윤리적 고려 사항</code></pre><p>B·C·D는 기술자용 정보(구조·자원·코드)라 Model Registry 메타데이터, Experiments·ML Metadata, 저장소 쪽에서 관리합니다.</p>",
  others: {
    B: "아키텍처·파라미터 수·가중치 분포는 기술 내부 정보입니다. 이용 부서·감사 부서가 이용 가부를 판단하는 데 도움이 되지 않습니다.",
    C: "계산 자원·실행 시간·비용 내역은 운용 관리 정보입니다(Experiments·과금 데이터 쪽). 모델을 어디에 써도 되는지와는 무관합니다.",
    D: "소스 코드·의존 라이브러리 버전은 재현에 필요하지만(코드 저장소·ML Metadata), 비기술 관계자의 판단 재료가 아닙니다."
  },
  rules: [
    ["비기술 관계자(이용·감사 부서)용 모델 문서", "모델 카드: 목적·용도·데이터 특성·평가(그룹별)·한계·윤리"],
    ["재현·운용용 기술 정보", "코드 저장소·Experiments·ML Metadata·Registry 메타데이터"],
    ["구조·가중치 / 자원·비용 / 코드 전문", "판단 재료 아님 → 오답"]
  ],
  oneLine: "이용·감사 부서용 모델 문서(모델 카드)에는 목적·상정 용도, 학습 데이터 특성, 평가 결과(그룹별), 알려진 한계·윤리 고려 사항을 넣습니다.",
  tip: "“技術者以外”, “利用部門”, “監査” → 모델 카드 = “何のため・何から・どの程度・何ができない”. 4세트 Q14(인수인계 자료)와 같은 답입니다. 독자가 누구인지로 내용을 고르세요."
},
{
  id: 513,
  title: "ML 파이프라인의 외부 SaaS API 키: Secret Manager에 저장하고 실행 시 서비스 계정 권한으로 가져옴",
  added: "2026-12-12",
  tags: ["Secret Manager", "API 키", "서비스 계정", "IAM", "파이프라인 보안"],
  mine: "D",
  correct: "D",
  section: "2.2",
  freq: "mid",
  freqNote: "시험 가이드 2.2(협업·보안 모범 사례)의 세부입니다. PCD·PCA에서 익힌 <b>비밀 정보 = Secret Manager + 서비스 계정 IAM, 실행 시 취득</b>이 그대로 통합니다.",
  question: {
    en: "ML パイプラインが外部の SaaS の API を呼び出す必要があり、その API キーが必要です。キーの管理方法として最も適切なものはどれですか。",
    ko: "ML 파이프라인이 외부 SaaS의 API를 호출해야 하며, 그 API 키가 필요합니다. 키의 관리 방법으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "パイプラインのソースコードに定数として記述し、リポジトリのアクセス権で保護する", ko: "파이프라인의 소스 코드에 상수로 기술하고, 저장소 접근 권한으로 보호한다" },
    B: { en: "コンテナ イメージのビルド時に環境変数として埋め込み、イメージのアクセス権で保護する", ko: "컨테이너 이미지 빌드 시 환경 변수로 넣고, 이미지 접근 권한으로 보호한다" },
    C: { en: "パイプラインのパラメータとして実行のたびに担当者が入力し、実行後に記録から削除する", ko: "파이프라인 파라미터로 실행할 때마다 담당자가 입력하고, 실행 후에 기록에서 삭제한다" },
    D: { en: "Secret Manager に格納し、実行時にサービス アカウントの権限で取得する", ko: "Secret Manager에 저장하고, 실행 시에 서비스 계정 권한으로 가져온다" }
  },
  explanation: {
    A: { en: "リポジトリを参照できる全員がキーを見られるうえ、履歴に残り続けて後から取り消すことも困難です。", ko: "저장소를 참조할 수 있는 전원이 키를 볼 수 있는 데다, 이력에 계속 남아 나중에 취소하기도 어렵습니다." },
    B: { en: "イメージを取得できれば値を抽出でき、キーのローテーションのたびにイメージの再ビルドが必要になります。", ko: "이미지를 가져올 수 있으면 값을 추출할 수 있고, 키를 로테이션할 때마다 이미지 재빌드가 필요해집니다." },
    C: { en: "実行の自動化ができなくなり、実行履歴やログにキーが残る危険も残ります。", ko: "실행 자동화가 불가능해지고, 실행 이력이나 로그에 키가 남을 위험도 남습니다." },
    D: { en: "正解です。機密情報を専用のサービスで管理し、アクセスを IAM で制御したうえで実行時にのみ取得できます。", ko: "정답입니다. 기밀 정보를 전용 서비스로 관리하고, 접근을 IAM으로 제어한 상태에서 실행 시에만 가져올 수 있습니다." }
  },
  explanationAll: {
    en: "API キーやパスワードといった機密情報は Secret Manager のような専用のサービスで管理します。値へのアクセスは IAM で制御でき、バージョン管理とローテーションにも対応します。パイプラインは実行時にサービス アカウントの権限でシークレットを取得するため、コードやイメージに値が残りません。ソースコードやイメージへの埋め込みは、漏洩と取り消しの困難という重大なリスクを伴います。",
    ko: "API 키나 비밀번호 같은 기밀 정보는 Secret Manager 같은 전용 서비스로 관리합니다. 값에 대한 접근은 IAM으로 제어할 수 있고, 버전 관리와 로테이션에도 대응합니다. 파이프라인은 실행 시 서비스 계정 권한으로 시크릿을 가져오므로, 코드나 이미지에 값이 남지 않습니다. 소스 코드나 이미지에 넣는 것은 유출과 취소의 어려움이라는 중대한 위험을 수반합니다."
  },
  refs: [],
  keywords: [
    ["API キー", "비밀 정보 → 전용 저장소", "D 정답"],
    ["実行時にサービス アカウントの権限で取得", "IAM(Secret Manager Secret Accessor)으로 실행 주체만 접근", "D 정답"],
    ["ソースコードに定数 / イメージに環境変数", "저장소·이미지 접근자 전원 노출, 이력에 남음, 로테이션마다 재빌드", "A, B 오답"],
    ["実行のたびに担当者が入力", "자동화 불가 + 실행 이력·로그에 남을 위험", "C 오답"]
  ],
  keywordNote: "일본어: シークレット = 시크릿, 機密情報 = 기밀 정보, ローテーション = 로테이션(교체), 取り消し = 취소(폐기), 漏洩 = 유출, 埋め込み = 박아 넣기, 定数 = 상수, サービス アカウント = 서비스 계정",
  whyWrong: "",
  whyRight: "<p>비밀 정보는 <mark>코드·이미지·파라미터 어디에도 값을 두지 않고</mark>, 실행할 때 권한 있는 주체만 꺼내 쓰게 합니다.</p><pre><code>Secret Manager: projects/p/secrets/saas-api-key (버전 1, 2, ...)\n  IAM: 파이프라인 서비스 계정에만 roles/secretmanager.secretAccessor\n\n파이프라인 컴포넌트(실행 시):\n  client.access_secret_version(name='.../saas-api-key/versions/latest')\n  → 메모리에서만 사용, 로그 출력 금지\n\n로테이션: 새 버전 추가 → latest가 새 키 → 코드·이미지 재빌드 불필요\n유출 시: 해당 버전 비활성화·폐기</code></pre>",
  others: {
    A: "코드에 상수로 넣으면 저장소를 볼 수 있는 모든 사람에게 키가 노출되고, Git 이력에 영구히 남아 나중에 지워도 회수가 어렵습니다.",
    B: "이미지 환경 변수는 이미지를 받은 사람이면 <code>docker inspect</code> 등으로 꺼낼 수 있습니다. 키를 바꿀 때마다 재빌드·재배포도 필요합니다.",
    C: "매번 사람이 입력하면 스케줄 실행·자동 재학습이 불가능하고, 실행 파라미터는 메타데이터·로그에 기록되므로 키가 남을 위험이 있습니다."
  },
  rules: [
    ["API 키·비밀번호 같은 비밀 정보", "Secret Manager + 서비스 계정 IAM, 실행 시 취득"],
    ["키 교체(로테이션)", "Secret Manager 새 버전(코드·이미지 변경 없음)"],
    ["코드 상수 / 이미지 환경 변수 / 수동 입력 파라미터", "노출·회수 곤란·자동화 불가 → 오답"]
  ],
  oneLine: "파이프라인이 쓰는 API 키는 Secret Manager에 저장하고, 실행 시 서비스 계정 IAM 권한으로 가져옵니다(코드·이미지·파라미터에 값을 두지 않음).",
  tip: "“API キー/パスワード” → Secret Manager 반사. 4세트 Q26(커스텀 컨테이너 환경 변수)에서 “비밀 값은 Secret Manager”로 정리한 것과 같은 답입니다. “～のアクセス権で保護する”는 그럴듯하지만 값 자체가 노출된 상태라 오답입니다."
},
{
  id: 514,
  title: "Workbench 노트북 코드를 Pipelines 프로덕션으로 이행: 함수·모듈로 분리 + 단위 테스트 → 컴포넌트화",
  added: "2026-12-12",
  tags: ["Workbench", "Agent Platform Pipelines", "컴포넌트", "단위 테스트", "노트북 → 프로덕션"],
  mine: "D",
  correct: "D",
  section: "2.2",
  freq: "high",
  freqNote: "시험 가이드 2.2(Workbench에서 모델 개발)와 5(파이프라인 자동화)를 잇는 문제입니다. <b>노트북 → 함수·모듈 분리 + 단위 테스트 + 설정값 파라미터화 → 컴포넌트(컨테이너 → Artifact Registry, Cloud Build로 자동화)</b>를 가져가면 됩니다.",
  question: {
    en: "Workbench のノートブックで検証した前処理と学習のコードを、Agent Platform Pipelines の本番パイプラインへ移行します。移行にあたって行うべきこととして最も適切なものはどれですか。",
    ko: "Workbench 노트북에서 검증한 전처리와 학습 코드를 Agent Platform Pipelines의 프로덕션 파이프라인으로 이행합니다. 이행하면서 해야 할 일로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "ノートブックのファイルをそのままパイプラインから実行するコンポーネントに変換する", ko: "노트북 파일을 그대로 파이프라인에서 실행하는 컴포넌트로 변환한다" },
    B: { en: "ノートブック内の変数の値をすべてハードコードしてから、そのまま本番へ配置する", ko: "노트북 안의 변수 값을 모두 하드코딩한 뒤, 그대로 프로덕션에 배치한다" },
    C: { en: "検証済みであることを前提に、コードは変更せずそのまま本番環境へコピーして運用を開始する", ko: "검증 완료임을 전제로, 코드는 변경하지 않고 그대로 프로덕션 환경에 복사해 운용을 시작한다" },
    D: { en: "ロジックを関数やモジュールへ切り出し、単体テストを整備してからコンポーネント化する", ko: "로직을 함수나 모듈로 분리하고, 단위 테스트를 정비한 뒤 컴포넌트화한다" }
  },
  explanation: {
    A: { en: "実行はできますが、テストが書けず、セルの実行順序への依存や不要な探索コードの混入が残ります。", ko: "실행은 가능하지만, 테스트를 쓸 수 없고, 셀 실행 순서에 대한 의존이나 불필요한 탐색 코드의 혼입이 남습니다." },
    B: { en: "環境やデータが変わるたびにコードの書き換えが必要になり、再利用性と保守性が損なわれます。", ko: "환경이나 데이터가 바뀔 때마다 코드 수정이 필요해져, 재사용성과 유지 보수성이 손상됩니다." },
    C: { en: "探索用のコードと本番用のコードでは求められる品質が異なり、テストや例外処理の整備を省くべきではありません。", ko: "탐색용 코드와 프로덕션용 코드는 요구되는 품질이 다르며, 테스트나 예외 처리 정비를 생략해서는 안 됩니다." },
    D: { en: "正解です。テスト可能な単位に分解することで、品質を確認しながらパイプラインの部品として再利用できます。", ko: "정답입니다. 테스트 가능한 단위로 분해함으로써, 품질을 확인하면서 파이프라인의 부품으로 재사용할 수 있습니다." }
  },
  explanationAll: {
    en: "ノートブックは探索と検証に適していますが、本番のパイプラインではテスト可能性と再利用性が求められます。ロジックを関数やモジュールへ切り出し、代表的な入力に対する単体テストを整備し、設定値をパラメータとして外出ししたうえでコンポーネント化するのが適切な移行手順です。Agent Platform Pipelines の各ステップはコンテナとして実行されるため、切り出したモジュールをコンテナ イメージにまとめて Artifact Registry へ格納し、単体テストとイメージのビルドを Cloud Build で自動化する流れが標準的です。ノートブックをそのまま実行する構成は、セルの実行順序への依存と探索コードの混入という問題を残します。",
    ko: "노트북은 탐색과 검증에 적합하지만, 프로덕션 파이프라인에서는 테스트 가능성과 재사용성이 요구됩니다. 로직을 함수나 모듈로 분리하고, 대표적인 입력에 대한 단위 테스트를 정비하고, 설정값을 파라미터로 외부화한 뒤 컴포넌트화하는 것이 적절한 이행 절차입니다. Agent Platform Pipelines의 각 단계는 컨테이너로 실행되므로, 분리한 모듈을 컨테이너 이미지로 묶어 Artifact Registry에 저장하고, 단위 테스트와 이미지 빌드를 Cloud Build로 자동화하는 흐름이 표준적입니다. 노트북을 그대로 실행하는 구성은 셀 실행 순서에 대한 의존과 탐색 코드의 혼입이라는 문제를 남깁니다."
  },
  refs: [],
  keywords: [
    ["本番パイプラインへ移行", "탐색 코드 → 테스트 가능·재사용 가능한 부품으로", "D 정답"],
    ["関数やモジュールへ切り出し / 単体テスト", "테스트 가능한 단위로 분해 + 품질 확인", "D 정답"],
    ["ノートブックをそのまま / コードは変更せず", "셀 순서 의존·탐색 코드 혼입, 테스트 없음", "A, C 오답"],
    ["すべてハードコード", "환경·데이터마다 수정 → 설정값은 파라미터로 외부화", "B 오답"]
  ],
  keywordNote: "일본어: 切り出し = 분리(추출), 単体テスト = 단위 테스트, コンポーネント化 = 컴포넌트화, 外出し = 외부화, セルの実行順序 = 셀 실행 순서, 探索コード = 탐색 코드, 再利用性 = 재사용성, 保守性 = 유지 보수성, ハードコード = 하드코딩",
  whyWrong: "",
  whyRight: "<p>노트북은 탐색용, 파이프라인은 <b>반복 실행되는 프로덕션 부품</b>입니다. 이행 순서:</p><pre><code>① 로직을 함수·모듈로 분리   preprocess.py: def clean(df, cfg) ...\n                             train.py:      def fit(X, y, params) ...\n② 단위 테스트                tests/test_preprocess.py (대표 입력 → 기대 출력)\n③ 설정값 외부화              경로·하이퍼파라미터 → 파이프라인 파라미터\n④ 컴포넌트화                 @dsl.component / 컨테이너 컴포넌트\n⑤ 이미지 빌드·저장           Cloud Build: 테스트 → 이미지 빌드 → Artifact Registry\n⑥ 파이프라인 정의            @dsl.pipeline 으로 컴포넌트 연결 → Pipelines 실행</code></pre><p>노트북의 숨은 상태(셀 실행 순서, 남은 변수)와 탐색용 시각화 코드가 사라지고, 각 단계를 따로 테스트·재사용할 수 있습니다.</p>",
  others: {
    A: "노트북을 통째로 실행(papermill 등)하면 동작은 하지만, 셀 실행 순서·숨은 상태에 의존하고 탐색용 코드가 섞여 남으며, 단위 테스트를 쓸 수 없습니다.",
    B: "변수를 하드코딩하면 환경(개발/프로덕션)·데이터 기간이 바뀔 때마다 코드를 고쳐야 합니다. 설정값은 파라미터로 외부화해야 합니다.",
    C: "노트북에서 “검증됨”은 탐색 수준의 확인입니다. 프로덕션 코드에는 테스트·예외 처리·로깅 같은 다른 품질이 필요합니다."
  },
  rules: [
    ["노트북 코드 → 프로덕션 파이프라인", "함수·모듈 분리 + 단위 테스트 + 설정 파라미터화 → 컴포넌트화"],
    ["컴포넌트 이미지 관리", "Cloud Build로 테스트·빌드 → Artifact Registry"],
    ["노트북 그대로 실행 / 하드코딩 / 그대로 복사", "테스트 불가·셀 순서 의존·재사용 불가 → 오답"]
  ],
  oneLine: "노트북 코드를 프로덕션 파이프라인으로 옮길 때는 로직을 함수·모듈로 분리해 단위 테스트를 갖추고, 설정값을 파라미터로 뺀 뒤 컴포넌트화합니다.",
  tip: "“そのまま”가 들어간 보기(A, C)는 이행 문제에서 오답 신호입니다. 4세트 Q37(컴포넌트 단위·粒度)과 Q40(IaC), 5세트 Q13(Secret Manager)과 함께 “프로덕션 = 테스트·파라미터·자동화” 묶음으로 기억하세요."
},
{
  id: 515,
  title: "학습 데이터 품질 지표 2개: 결측률·값 범위 이탈 비율 + 중복률·스키마 이탈 건수",
  added: "2026-12-12",
  tags: ["데이터 품질", "결측률", "중복률", "스키마 이탈", "다중 선택"],
  mine: "AE",
  correct: "AE",
  section: "2.1",
  freq: "mid",
  freqNote: "시험 가이드 2.1(데이터 탐색·전처리)과 5.1(데이터 검증)에 걸친 기초 개념입니다. <b>데이터 품질 = 완전성·타당성·고유성·정합성·적시성, 용량·처리 시간은 운용 지표</b>만 가져가면 됩니다.",
  question: {
    en: "トレーニング データの品質を継続的に監視するため、データ品質の指標を定義します。指標として適切なものを 2 つ選んでください。",
    ko: "학습 데이터의 품질을 지속적으로 감시하기 위해, 데이터 품질 지표를 정의합니다. 지표로 적절한 것을 2개 고르십시오."
  },
  options: {
    A: { en: "主要な列の欠損率と、想定する値域を外れたレコードの割合", ko: "주요 열의 결측률과, 상정한 값 범위를 벗어난 레코드의 비율" },
    B: { en: "データを格納しているテーブルのストレージ容量の増加率", ko: "데이터를 저장하고 있는 테이블의 스토리지 용량 증가율" },
    C: { en: "データを生成しているアプリケーションのソースコードの行数", ko: "데이터를 생성하고 있는 애플리케이션의 소스 코드 행 수" },
    D: { en: "前処理クエリの実行にかかった時間とスロットの消費量", ko: "전처리 쿼리 실행에 걸린 시간과 슬롯 소비량" },
    E: { en: "レコードの重複率と、想定するスキーマからの逸脱の発生件数", ko: "레코드의 중복률과, 상정한 스키마에서의 이탈 발생 건수" }
  },
  explanation: {
    A: { en: "正解です。データの完全性と妥当性を表す基本の指標で、上流の不具合を早期に捉えられます。", ko: "정답입니다. 데이터의 완전성과 타당성을 나타내는 기본 지표로, 상류의 결함을 조기에 잡을 수 있습니다." },
    B: { en: "コスト管理の観点では有用ですが、データの内容が正しいかどうかを表す品質指標ではありません。", ko: "비용 관리 관점에서는 유용하지만, 데이터 내용이 올바른지를 나타내는 품질 지표가 아닙니다." },
    C: { en: "データの品質とは無関係な、実装規模を表す指標にすぎません。", ko: "데이터 품질과는 무관한, 구현 규모를 나타내는 지표에 불과합니다." },
    D: { en: "処理性能を表す運用指標であり、データそのものの品質を示すものではありません。", ko: "처리 성능을 나타내는 운용 지표이며, 데이터 자체의 품질을 나타내는 것이 아닙니다." },
    E: { en: "正解です。一意性とスキーマの整合を表す指標で、リークやパイプラインの破損を検出できます。", ko: "정답입니다. 고유성과 스키마 정합을 나타내는 지표로, 누수나 파이프라인 파손을 검출할 수 있습니다." }
  },
  explanationAll: {
    en: "データ品質は、完全性（欠損がないか）、妥当性（想定する値域や型に収まっているか）、一意性（重複がないか）、整合性（スキーマや他のデータと矛盾しないか）、適時性（必要な鮮度で届いているか）といった観点で指標化します。これらを継続的に測定して閾値を設けることで、上流の不具合やデータの変質を早期に検知できます。ストレージ容量や処理時間は運用指標であり、データの内容の正しさを表しません。",
    ko: "데이터 품질은 완전성(결측이 없는가), 타당성(상정한 값 범위나 타입에 들어가 있는가), 고유성(중복이 없는가), 정합성(스키마나 다른 데이터와 모순되지 않는가), 적시성(필요한 신선도로 도착하고 있는가) 같은 관점으로 지표화합니다. 이것들을 지속적으로 측정하고 임곗값을 두면, 상류의 결함이나 데이터 변질을 조기에 검지할 수 있습니다. 스토리지 용량이나 처리 시간은 운용 지표이며, 데이터 내용의 올바름을 나타내지 않습니다."
  },
  refs: [],
  keywords: [
    ["欠損率 / 値域を外れた", "완전성 / 타당성", "A 정답"],
    ["重複率 / スキーマからの逸脱", "고유성 / 정합성", "E 정답"],
    ["ストレージ容量 / 実行時間・スロット", "비용·성능 운용 지표(내용의 올바름 아님)", "B, D 오답"],
    ["ソースコードの行数", "구현 규모, 데이터 품질과 무관", "C 오답"]
  ],
  keywordNote: "일본어: 完全性 = 완전성, 妥当性 = 타당성, 一意性 = 고유성, 整合性 = 정합성, 適時性 = 적시성(신선도), 欠損率 = 결측률, 値域 = 값 범위, 重複率 = 중복률, 逸脱 = 이탈, 変質 = 변질, 運用指標 = 운용 지표",
  whyWrong: "",
  whyRight: "<p>데이터 품질은 <mark>데이터 내용이 올바른가</mark>를 다섯 관점으로 잽니다.</p><pre><code>완전성 (完全性)  결측이 없는가           → 주요 열 결측률          ← A\n타당성 (妥当性)  값 범위·타입 안인가     → 값 범위 이탈 비율       ← A\n고유성 (一意性)  중복이 없는가           → 레코드 중복률           ← E\n정합성 (整合性)  스키마·다른 데이터와 일치 → 스키마 이탈 건수      ← E\n적시성 (適時性)  제때 도착하는가         → 데이터 지연·최신 시각</code></pre><p>지표마다 임곗값을 두고 계속 측정하면, 상류 시스템 버그·스키마 변경·중복 적재를 학습 전에 잡을 수 있습니다(파이프라인 데이터 검증 단계, TFDV 등).</p>",
  others: {
    B: "스토리지 증가율은 비용 관리 지표입니다. 데이터가 늘었는지는 알려 주지만 내용이 맞는지는 알려 주지 않습니다.",
    C: "소스 코드 행 수는 구현 규모일 뿐, 데이터 품질과 관계없습니다.",
    D: "쿼리 실행 시간·슬롯 소비는 처리 성능(운용) 지표입니다. 데이터 자체의 품질은 나타내지 않습니다."
  },
  rules: [
    ["데이터 품질 지표", "완전성(결측)·타당성(값 범위)·고유성(중복)·정합성(스키마)·적시성(신선도)"],
    ["지속 감시", "지표별 임곗값 + 파이프라인 데이터 검증 단계"],
    ["용량·처리 시간·코드 규모", "운용·비용 지표 → 오답"]
  ],
  oneLine: "학습 데이터 품질 지표는 결측률·값 범위 이탈(완전성·타당성)과 중복률·스키마 이탈(고유성·정합성)처럼 데이터 내용의 올바름을 재는 것입니다.",
  tip: "“データの品質” → 내용(결측·범위·중복·스키마·신선도), “運用” → 용량·시간·비용. 다중 선택 정답 두 개가 각각 두 관점씩(A = 완전성+타당성, E = 고유성+정합성) 묶여 있는 점도 “다른 축” 패턴입니다."
},
{
  id: 516,
  title: "특징 스케일링(표준화): 결정 트리 계열은 거의 불필요, 신경망은 학습 안정·수렴에 중요",
  added: "2026-12-12",
  guess: true,
  tags: ["표준화", "특징 스케일링", "부스팅 트리", "신경망", "TRANSFORM"],
  mine: "A",
  correct: "A",
  section: "3.1",
  freq: "mid",
  freqNote: "시험 가이드 3.1(모델 유형 선택)과 ML 기초 이론입니다. <b>트리 = 임곗값 분할이라 스케일 무관, 경사 하강(신경망·선형) = 스케일이 수렴에 영향</b>, 전처리는 TRANSFORM 절로 추론에도 자동 적용을 가져가면 됩니다.",
  question: {
    en: "BigQuery にある同じ表形式データに対して、勾配ブースティング決定木とニューラル ネットワークの両方を BigQuery ML で試します。特徴量のスケーリング（標準化）について正しい説明はどれですか。",
    ko: "BigQuery에 있는 같은 표 형식 데이터에 대해, 경사 부스팅 결정 트리와 신경망 둘 다를 BigQuery ML로 시험합니다. 특징량 스케일링(표준화)에 대해 올바른 설명은 무엇입니까?"
  },
  options: {
    A: { en: "決定木ベースのモデルではほぼ不要だが、ニューラル ネットワークでは学習の安定と収束のために重要である", ko: "결정 트리 기반 모델에서는 거의 불필요하지만, 신경망에서는 학습의 안정과 수렴을 위해 중요하다" },
    B: { en: "どちらのモデルでも必須であり、標準化しないと学習そのものが実行できない", ko: "어느 모델에서도 필수이며, 표준화하지 않으면 학습 자체를 실행할 수 없다" },
    C: { en: "どちらのモデルでも不要であり、標準化は予測精度に一切影響しない", ko: "어느 모델에서도 불필요하며, 표준화는 예측 정확도에 일절 영향을 주지 않는다" },
    D: { en: "決定木ベースのモデルでのみ必須で、ニューラル ネットワークでは行ってはならない", ko: "결정 트리 기반 모델에서만 필수이고, 신경망에서는 해서는 안 된다" }
  },
  explanation: {
    A: { en: "正解です。決定木は各特徴量の閾値で分割するためスケールに影響されませんが、勾配降下法による学習ではスケールが収束に影響します。", ko: "정답입니다. 결정 트리는 각 특징량의 임곗값으로 분할하므로 스케일에 영향받지 않지만, 경사 하강법에 의한 학습에서는 스케일이 수렴에 영향을 줍니다." },
    B: { en: "決定木ベースのモデルは標準化なしでも問題なく学習でき、必須ではありません。", ko: "결정 트리 기반 모델은 표준화 없이도 문제없이 학습할 수 있어, 필수가 아닙니다." },
    C: { en: "ニューラル ネットワークでは、スケールの大きく異なる特徴量が混在すると学習が不安定になります。", ko: "신경망에서는, 스케일이 크게 다른 특징량이 섞여 있으면 학습이 불안정해집니다." },
    D: { en: "説明が逆になっています。標準化が効くのはニューラル ネットワークの側です。", ko: "설명이 거꾸로 되어 있습니다. 표준화가 효과 있는 것은 신경망 쪽입니다." }
  },
  explanationAll: {
    en: "決定木ベースのモデルは各特徴量について閾値で分割を行うため、単調な変換であるスケーリングの影響を受けません。一方、勾配降下法で学習するニューラル ネットワークでは、スケールの大きく異なる特徴量が混在すると勾配の大きさが不均一になり、学習が不安定になったり収束が遅くなったりします。そのため後者では標準化や正規化が重要になります。BigQuery ML では ML.STANDARD_SCALER などの前処理関数を TRANSFORM 句に記述しておくと、同じ変換が推論時にも自動的に適用されるため、学習と推論で処理がずれる問題もあわせて防げます。",
    ko: "결정 트리 기반 모델은 각 특징량에 대해 임곗값으로 분할을 하므로, 단조 변환인 스케일링의 영향을 받지 않습니다. 한편, 경사 하강법으로 학습하는 신경망에서는, 스케일이 크게 다른 특징량이 섞여 있으면 기울기 크기가 불균일해져, 학습이 불안정해지거나 수렴이 느려지거나 합니다. 그래서 후자에서는 표준화나 정규화가 중요해집니다. BigQuery ML에서는 ML.STANDARD_SCALER 등의 전처리 함수를 TRANSFORM 절에 기술해 두면, 같은 변환이 추론 시에도 자동으로 적용되므로, 학습과 추론에서 처리가 어긋나는 문제도 함께 막을 수 있습니다."
  },
  refs: [],
  keywords: [
    ["勾配ブースティング決定木", "임곗값 분할 → 단조 변환(스케일링)에 영향 없음", "A"],
    ["ニューラル ネットワーク", "경사 하강 → 스케일 차이가 기울기 불균일·수렴 지연", "A 정답"],
    ["どちらでも必須 / どちらでも不要", "트리·신경망을 구별 못 함", "B, C 오답"],
    ["決定木でのみ必須", "설명이 거꾸로", "D 오답"]
  ],
  keywordNote: "일본어: 標準化 = 표준화(평균 0·표준편차 1), 正規化 = 정규화(0~1), スケーリング = 스케일링, 勾配降下法 = 경사 하강법, 収束 = 수렴, 閾値で分割 = 임곗값 분할, 単調な変換 = 단조 변환, 不均一 = 불균일",
  whyWrong: "",
  whyRight: "<p>모델이 <b>어떻게 학습하느냐</b>가 스케일 영향을 정합니다.</p><pre><code>결정 트리(부스팅·랜덤 포레스트)\n  \"소득 &gt; 500만?\" 같은 임곗값 분할 → 값을 1/100로 줄여도 \"소득 &gt; 5만?\"으로 같은 분할\n  → 순서만 보존되면(단조 변환) 결과 동일 → 스케일링 거의 불필요\n\n신경망·선형 모델(경사 하강)\n  나이(0~100) vs 소득(0~1억) → 소득 쪽 가중치 기울기만 거대 → 지그재그·발산·느린 수렴\n  → 표준화(평균 0, 표준편차 1)로 맞춤</code></pre><p>BigQuery ML에서는 <code>TRANSFORM(ML.STANDARD_SCALER(income) OVER() AS income_s, ...)</code>로 쓰면 학습 때 계산한 평균·표준편차가 모델에 저장되어 <code>ML.PREDICT</code>에도 자동 적용됩니다(학습-서빙 스큐 방지).</p>",
  others: {
    B: "트리 계열은 표준화 없이 문제없이 학습합니다. “하지 않으면 학습 자체가 불가”는 틀렸습니다.",
    C: "신경망은 스케일이 크게 다른 특징이 섞이면 학습이 불안정·느려집니다. “일절 영향 없음”은 틀렸습니다.",
    D: "반대입니다. 표준화가 효과 있는 쪽은 신경망입니다."
  },
  rules: [
    ["트리 계열(BOOSTED_TREE, 랜덤 포레스트)", "스케일링 거의 불필요(임곗값 분할)"],
    ["신경망·선형·로지스틱·k-means(거리)", "표준화·정규화 중요"],
    ["BigQuery ML에서 전처리", "TRANSFORM 절(ML.STANDARD_SCALER 등) → 추론에도 자동 적용"]
  ],
  oneLine: "표준화는 경사 하강으로 학습하는 신경망(·선형 모델)에서 수렴·안정을 위해 중요하고, 임곗값으로 분할하는 결정 트리 계열에는 거의 필요 없습니다.",
  tip: "“트리 = 순서만 본다, 신경망 = 크기를 본다”로 기억하세요. 거리 기반(k-means, KNN)도 스케일에 민감합니다. 참고로 BigQuery ML은 많은 모델 유형에서 수치 특징을 자동 표준화하지만, 명시적으로 TRANSFORM에 두면 의도가 분명하고 추론 일관성이 보장됩니다."
},
{
  id: 517,
  title: "타깃 인코딩(범주별 목적 변수 평균)의 최대 주의점: 자기 행의 정답이 특징에 섞이는 누수",
  added: "2026-12-12",
  tags: ["타깃 인코딩", "고카디널리티", "데이터 누수", "특징 엔지니어링", "교차 검증"],
  mine: "B",
  correct: "C",
  section: "3.2",
  freq: "mid",
  freqNote: "시험 가이드 3.2(학습 데이터 정리)와 ML 기초(누수·특징 엔지니어링)의 이론 문제입니다. <b>목적 변수 통계를 특징으로 쓰는 기법 = 누수 위험 → 학습 분할(폴드 밖)에서만 계산</b>을 가져가면 됩니다.",
  question: {
    en: "高カーディナリティのカテゴリ特徴量に対し、そのカテゴリにおける目的変数の平均値を特徴量として使うエンコーディングを検討しています。この手法で最も注意すべきことはどれですか。",
    ko: "고카디널리티 범주 특징량에 대해, 그 범주에서의 목적 변수 평균값을 특징량으로 쓰는 인코딩을 검토하고 있습니다. 이 기법에서 가장 주의해야 할 것은 무엇입니까?"
  },
  options: {
    A: { en: "カテゴリの種類が増えるほど、生成される特徴量の次元数が増えてしまう", ko: "범주의 종류가 늘수록, 생성되는 특징량의 차원 수가 늘어나 버린다" },
    B: { en: "数値列にしか適用できないため、カテゴリ列には使用できない", ko: "수치 열에만 적용할 수 있으므로, 범주 열에는 사용할 수 없다" },
    C: { en: "自分自身の目的変数の値が特徴量に混入し、評価が過大になるリークが起きやすい", ko: "자기 자신의 목적 변수 값이 특징량에 섞여, 평가가 과대해지는 누수가 일어나기 쉽다" },
    D: { en: "決定木ベースのモデルには適用できず、線形モデルでのみ利用できる", ko: "결정 트리 기반 모델에는 적용할 수 없고, 선형 모델에서만 이용할 수 있다" }
  },
  explanation: {
    A: { en: "この手法は 1 列に集約するのが特徴であり、次元が増えるのはワンホット エンコーディングの課題です。", ko: "이 기법은 1열로 집약하는 것이 특징이며, 차원이 늘어나는 것은 원-핫 인코딩의 과제입니다." },
    B: { en: "カテゴリ列を数値に変換するための手法であり、説明が成り立ちません。", ko: "범주 열을 수치로 변환하기 위한 기법이므로, 설명이 성립하지 않습니다." },
    C: { en: "正解です。エンコーディングの計算に評価対象の行自身の目的変数が含まれると、答えを特徴量として与えることになります。", ko: "정답입니다. 인코딩 계산에 평가 대상 행 자신의 목적 변수가 포함되면, 답을 특징량으로 주는 셈이 됩니다." },
    D: { en: "モデルの種類による適用の制限はなく、決定木ベースのモデルでも広く使われます。", ko: "모델 종류에 따른 적용 제한은 없으며, 결정 트리 기반 모델에서도 널리 쓰입니다." }
  },
  explanationAll: {
    en: "目的変数の統計量を使うエンコーディングは高カーディナリティのカテゴリを 1 列に集約できる強力な手法ですが、計算に評価対象の行自身の目的変数が含まれるとリークが生じ、評価が大幅に過大になります。これを避けるには、交差検証の分割の外側で統計量を計算する、対象行を除いた集計を使う、あるいは学習用の分割だけから計算した値を検証と評価に適用するといった工夫が必要です。",
    ko: "목적 변수의 통계량을 쓰는 인코딩은 고카디널리티 범주를 1열로 집약할 수 있는 강력한 기법이지만, 계산에 평가 대상 행 자신의 목적 변수가 포함되면 누수가 생겨, 평가가 크게 과대해집니다. 이를 피하려면, 교차 검증 분할의 바깥쪽에서 통계량을 계산하거나, 대상 행을 제외한 집계를 쓰거나, 혹은 학습용 분할에서만 계산한 값을 검증과 평가에 적용하는 등의 궁리가 필요합니다."
  },
  refs: [],
  keywords: [
    ["目的変数の平均値を特徴量として使う", "타깃 인코딩 = 정답 통계를 특징으로 → 누수 위험", "C 정답"],
    ["高カーディナリティ", "원-핫이면 차원 폭발 → 이 기법은 1열로 집약", "A 오답"],
    ["カテゴリ特徴量", "범주 → 수치로 바꾸는 기법(범주 열이 대상)", "B 오답"],
    ["決定木 / 線形", "모델 종류 제한 없음", "D 오답"]
  ],
  keywordNote: "일본어: 高カーディナリティ = 고카디널리티(값 종류가 매우 많음), 目的変数 = 목적 변수(라벨), エンコーディング = 인코딩, ターゲット エンコーディング = 타깃 인코딩(일반 용어, 문제집은 풀어서 설명), リーク = 누수, 過大 = 과대, 交差検証 = 교차 검증, 集約 = 집약",
  whyWrong: "<p>B를 고르신 것은 “목적 변수의 <b>평균값</b>” → 평균은 수치에만 계산할 수 있다 → 범주 열에는 못 쓴다, 로 연결한 것으로 보입니다.</p><p>평균을 내는 대상은 <b>목적 변수(라벨, 수치나 0/1)</b>이고, 그 평균을 <b>범주별로</b> 묶어 계산합니다. 즉 입력이 범주 열이고 출력이 수치 열입니다. 범주 열을 수치로 바꾸는 것이 이 기법의 목적이라 B는 정반대 설명입니다.</p><pre><code>store_id(범주) | 구매(라벨 0/1)       →  store_id_te(수치)\nS01            | 1                         S01의 구매 평균 = 0.67\nS01            | 0\nS01            | 1</code></pre><p>문제의 “最も注意すべきこと”는 이 기법 고유의 위험을 묻는 것이고, 그 답은 <mark>라벨을 써서 만든 특징 = 누수</mark>입니다.</p>",
  whyRight: "<p>타깃 인코딩은 범주마다 라벨 평균을 계산해 특징으로 씁니다. 그 평균에 <mark>평가하려는 행 자신의 라벨</mark>이 들어가면, 모델에 답을 쥐여 주는 셈입니다. 특히 행이 적은 범주는 평균이 거의 그 행의 라벨 그 자체가 됩니다.</p><pre><code>범주 S99: 행 1개, 라벨 1 → 평균 1.0 → 특징 = 정답 그대로\n→ 검증 점수 ↑↑, 프로덕션(새 데이터)에서 급락\n\n대책\n  · 학습 분할에서만 계산 → 검증·평가·서빙에 그 값 적용\n  · 교차 검증이면 폴드 밖(out-of-fold)에서 계산\n  · 자기 행 제외 집계(leave-one-out)\n  · 행 적은 범주는 전체 평균 쪽으로 평활화(smoothing)</code></pre>",
  others: {
    A: "차원이 늘어나는 것은 원-핫 인코딩의 문제입니다. 타깃 인코딩은 범주가 아무리 많아도 1열로 집약하는 것이 장점입니다.",
    B: "범주 열을 수치로 바꾸려고 쓰는 기법입니다. 평균은 범주가 아니라 목적 변수에 대해 계산합니다.",
    D: "모델 종류 제한은 없고, 부스팅 트리에서도 고카디널리티 범주 처리에 널리 씁니다."
  },
  rules: [
    ["목적 변수 통계를 특징으로(타깃 인코딩)", "누수 주의 → 학습 분할·폴드 밖에서만 계산"],
    ["범주 수 적음", "원-핫 인코딩"],
    ["범주 수 매우 많음", "임베딩·해싱·타깃 인코딩(누수 대책 필수)"],
    ["차원 증가 / 수치 열 전용 / 모델 제한", "원-핫의 문제 / 거꾸로 / 제한 없음 → 오답"]
  ],
  oneLine: "범주별 목적 변수 평균을 쓰는 타깃 인코딩은 자기 행의 라벨이 특징에 섞이는 누수가 최대 위험이므로, 학습 분할(폴드 밖)에서만 통계를 계산합니다.",
  tip: "“目的変数を使って特徴量を作る” → 무조건 누수 점검. 1세트 Q38(결측 대체 통계는 학습 데이터로만)과 같은 원칙입니다: <b>라벨이나 평가 데이터에서 나온 통계는 학습 분할에서만 계산</b>."
},
{
  id: 518,
  title: "학습·검증 오차 둘 다 높고 차이 작음 → 과소적합(표현력 부족): 특징·모델 복잡도 늘리기",
  added: "2026-12-12",
  tags: ["과소적합", "학습 곡선", "Experiments", "편향-분산", "문제 해결"],
  mine: "D",
  correct: "B",
  section: "3.2",
  freq: "high",
  freqNote: "시험 가이드 3.2(학습 실패 문제 해결)의 핵심 이론으로 세트마다 나옵니다. <b>둘 다 높음 + 차이 작음 = 과소적합 → 복잡도↑, 학습↓·검증↑ = 과적합 → 정규화·데이터↑</b> 2×2 표를 가져가면 됩니다.",
  question: {
    en: "Experiments on Agent Platform に記録した学習曲線を確認したところ、トレーニング データでの誤差も検証データでの誤差も高い水準で停滞しており、両者の差はほとんどありません。この状況の診断として最も適切なものはどれですか。",
    ko: "Experiments on Agent Platform에 기록한 학습 곡선을 확인했더니, 학습 데이터에서의 오차도 검증 데이터에서의 오차도 높은 수준에서 정체되어 있고, 둘의 차이는 거의 없습니다. 이 상황의 진단으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "モデルが過学習しており、正則化を強めるか学習データの件数を増やす方向の対策が有効である", ko: "모델이 과적합하고 있으며, 정규화를 강하게 하거나 학습 데이터 건수를 늘리는 방향의 대책이 유효하다" },
    B: { en: "モデルの表現力が不足しており、特徴量やモデルの複雑さを増やす方向の対策が有効である", ko: "모델의 표현력이 부족하며, 특징량이나 모델의 복잡도를 늘리는 방향의 대책이 유효하다" },
    C: { en: "データにリークが含まれており、特徴量から目的変数の情報を除去する必要がある", ko: "데이터에 누수가 포함되어 있어, 특징량에서 목적 변수의 정보를 제거할 필요가 있다" },
    D: { en: "評価データの件数が不足しており、より多くの評価データを用意する必要がある", ko: "평가 데이터 건수가 부족하므로, 더 많은 평가 데이터를 준비할 필요가 있다" }
  },
  explanation: {
    A: { en: "過学習ではトレーニング誤差が低く検証誤差が高いという乖離が生じます。設問の状況とは異なります。", ko: "과적합에서는 학습 오차가 낮고 검증 오차가 높은 괴리가 생깁니다. 문제의 상황과는 다릅니다." },
    B: { en: "正解です。両方の誤差が高く差が小さい状態は、モデルがデータの構造を捉えきれていないことを示します。", ko: "정답입니다. 양쪽 오차가 높고 차이가 작은 상태는, 모델이 데이터 구조를 다 파악하지 못하고 있음을 나타냅니다." },
    C: { en: "リークがある場合は誤差が異常に低くなります。誤差が高いという設問の状況と矛盾します。", ko: "누수가 있는 경우에는 오차가 비정상적으로 낮아집니다. 오차가 높다는 문제 상황과 모순됩니다." },
    D: { en: "評価データの少なさは指標のばらつきを生みますが、両方の誤差が高いという状況の説明にはなりません。", ko: "평가 데이터가 적으면 지표의 편차가 생기지만, 양쪽 오차가 높은 상황의 설명은 되지 않습니다." }
  },
  explanationAll: {
    en: "トレーニング誤差と検証誤差がともに高く、両者の差が小さい状態は、モデルがデータの構造を十分に捉えられていない未学習の兆候です。対策としては、特徴量の追加や特徴量エンジニアリング、モデルの複雑さの増加、正則化の緩和、学習の継続などが有効です。Agent Platform のカスタム トレーニングでは、試行ごとの指標を Experiments on Agent Platform に記録して実行間で比較でき、対策の候補となる設定値の探索はハイパーパラメータ チューニングのジョブに任せられます。一方、トレーニング誤差が低く検証誤差だけが高い場合は過学習であり、対策の方向が逆になります。",
    ko: "학습 오차와 검증 오차가 모두 높고, 둘의 차이가 작은 상태는, 모델이 데이터 구조를 충분히 파악하지 못하는 과소적합(미학습)의 징후입니다. 대책으로는 특징량 추가나 특징량 엔지니어링, 모델 복잡도 증가, 정규화 완화, 학습 계속 등이 유효합니다. Agent Platform의 커스텀 트레이닝에서는 시도별 지표를 Experiments on Agent Platform에 기록해 실행 간에 비교할 수 있고, 대책 후보가 되는 설정값 탐색은 하이퍼파라미터 튜닝 작업에 맡길 수 있습니다. 한편, 학습 오차가 낮고 검증 오차만 높은 경우는 과적합이며, 대책 방향이 반대가 됩니다."
  },
  refs: [],
  keywords: [
    ["トレーニング誤差も検証誤差も高い", "학습 데이터조차 못 맞춤 → 표현력 부족", "B 정답"],
    ["両者の差はほとんどありません", "일반화 격차 없음 → 과적합 아님", "A 오답"],
    ["リーク", "누수면 오차가 비정상적으로 낮음(반대 증상)", "C 오답"],
    ["評価データの件数が不足", "지표 편차의 원인일 뿐, 학습 오차가 높은 이유가 아님", "D 오답"]
  ],
  keywordNote: "일본어: 未学習 = 과소적합(문제집 표기, 언더피팅), 過学習 = 과적합, 学習曲線 = 학습 곡선, 誤差 = 오차, 停滞 = 정체, 乖離 = 괴리, 表現力 = 표현력, 正則化 = 정규화(regularization), 緩和 = 완화",
  whyWrong: "<p>D를 고르신 것은 “오차가 높다 → 평가가 불안정하다 → 평가 데이터를 늘리자”로 연결한 것으로 보입니다.</p><p>하지만 문제의 핵심 단서는 <mark>トレーニング誤差も高い</mark>입니다. 평가 데이터를 몇 건 늘려도 <b>학습 데이터에서의 오차</b>는 바뀌지 않습니다. 모델이 이미 본 데이터조차 못 맞춘다는 것은 평가 쪽이 아니라 <b>모델 쪽</b>(표현력) 문제입니다.</p><p>평가 데이터가 적을 때의 증상은 “실행할 때마다 검증 지표가 크게 흔들린다”입니다. 이번처럼 “둘 다 높은 수준에서 정체”와는 다릅니다.</p>",
  whyRight: "<p>학습 곡선은 <b>학습 오차의 높낮이</b>와 <b>두 곡선의 간격</b> 두 가지로 읽습니다.</p><pre><code>                 학습 오차 낮음              학습 오차 높음\n간격 큼          과적합(분산↑)              (드묾: 데이터 문제 점검)\n                 → 정규화↑·드롭아웃·데이터↑\n간격 작음        적정(좋음)                 과소적합(편향↑)  ← 이번\n                                             → 특징 추가·모델 키우기·정규화 완화·더 오래 학습\n\n누수 = 검증 오차가 비정상적으로 낮음(너무 좋음)</code></pre><p>Agent Platform에서는 시도별 지표를 Experiments에 기록해 비교하고, 복잡도·정규화 강도 같은 후보 값 탐색은 하이퍼파라미터 튜닝 작업에 맡깁니다.</p>",
  others: {
    A: "과적합은 학습 오차가 <b>낮고</b> 검증 오차만 높은(간격이 큰) 상태입니다. 이번은 둘 다 높고 간격이 없으므로 반대 상황이고, 정규화를 강하게 하면 더 나빠집니다.",
    C: "누수가 있으면 답이 특징에 들어가 오차가 비정상적으로 <b>낮아집니다</b>. 오차가 높다는 상황과 모순됩니다.",
    D: "평가 데이터가 적으면 검증 지표가 흔들릴 뿐, 학습 오차가 높은 이유가 되지 않습니다."
  },
  rules: [
    ["학습·검증 오차 둘 다 높음 + 차이 작음", "과소적합 → 특징·모델 복잡도↑, 정규화 완화, 더 학습"],
    ["학습 오차 낮음 + 검증 오차만 높음", "과적합 → 정규화↑·드롭아웃·데이터↑·조기 종료"],
    ["검증 오차가 비정상적으로 낮음", "누수 의심"],
    ["검증 지표가 실행마다 크게 흔들림", "평가 데이터 부족(교차 검증)"]
  ],
  oneLine: "학습·검증 오차가 둘 다 높고 차이가 작으면 과소적합(표현력 부족)이므로, 특징 추가·모델 복잡도 증가·정규화 완화로 대처합니다.",
  tip: "학습 곡선은 “학습 오차 높이 + 두 선의 간격” 2축으로 읽으세요. 간격 큼 = 과적합, 둘 다 높음 = 과소적합, 너무 좋음 = 누수, 흔들림 = 평가 데이터 부족. 일본어: 未学習 = 과소적합, 過学習 = 과적합."
},
{
  id: 519,
  title: "시퀀스 길이 512 → 2048에서 메모리·계산이 예상 이상 증가: 자기 어텐션은 길이의 제곱에 비례(4배 → 약 16배)",
  added: "2026-12-12",
  tags: ["트랜스포머", "자기 어텐션", "시퀀스 길이", "계산량 O(n²)", "메모리"],
  mine: "A",
  correct: "C",
  section: "3.1",
  freq: "mid",
  freqNote: "시험 가이드 3.1(비용·복잡도·확장성을 고려한 모델 구축)의 ML 기초 이론입니다. <b>트랜스포머 자기 어텐션 = 시퀀스 길이의 제곱(n²)</b>, 대책은 효율적 어텐션·문서 분할·중요 부분 추출만 가져가면 됩니다.",
  question: {
    en: "文書分類のモデルで、入力の系列長を 512 から 2048 に伸ばしたところ、メモリ使用量と計算時間が想定以上に増えました。この現象の説明として最も適切なものはどれですか。",
    ko: "문서 분류 모델에서, 입력 시퀀스 길이를 512에서 2048로 늘렸더니, 메모리 사용량과 계산 시간이 예상 이상으로 늘었습니다. 이 현상의 설명으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "系列長に比例して計算量が増えるだけであり、増加分は 4 倍程度にとどまるはずである", ko: "시퀀스 길이에 비례해 계산량이 늘어날 뿐이므로, 증가분은 4배 정도에 그칠 것이다" },
    B: { en: "系列長を伸ばすとモデルのパラメータ数そのものが自動的に増加するため", ko: "시퀀스 길이를 늘리면 모델의 파라미터 수 자체가 자동으로 증가하기 때문" },
    C: { en: "自己注意の計算量とメモリ使用量が系列長のおおむね二乗に比例して増加するため", ko: "자기 어텐션의 계산량과 메모리 사용량이 시퀀스 길이의 대략 제곱에 비례해 증가하기 때문" },
    D: { en: "系列長を伸ばすと学習率が自動的に調整され、より多くの反復が必要になるため", ko: "시퀀스 길이를 늘리면 학습률이 자동으로 조정되어, 더 많은 반복이 필요해지기 때문" }
  },
  explanation: {
    A: { en: "線形の増加を前提とした説明であり、実測で想定以上に増えたという状況を説明できません。", ko: "선형 증가를 전제로 한 설명이며, 실측에서 예상 이상으로 늘었다는 상황을 설명할 수 없습니다." },
    B: { en: "パラメータ数は主にモデルの構造で決まり、入力の系列長によって自動的に増えるわけではありません。", ko: "파라미터 수는 주로 모델 구조로 정해지며, 입력 시퀀스 길이에 의해 자동으로 늘어나는 것이 아닙니다." },
    C: { en: "正解です。すべてのトークン対の関連度を計算する構造上、系列長を 4 倍にすると計算量はおよそ 16 倍になります。", ko: "정답입니다. 모든 토큰 쌍의 관련도를 계산하는 구조상, 시퀀스 길이를 4배로 하면 계산량은 약 16배가 됩니다." },
    D: { en: "系列長と学習率の自動調整にそのような関係はなく、メモリ使用量の増加も説明できません。", ko: "시퀀스 길이와 학습률 자동 조정에 그런 관계는 없으며, 메모리 사용량 증가도 설명할 수 없습니다." }
  },
  explanationAll: {
    en: "自己注意の機構は、系列内のすべてのトークンの組み合わせについて関連度を計算するため、計算量と中間データのメモリ使用量が系列長のおおむね二乗に比例します。系列長を 4 倍にすると、その部分の負荷はおよそ 16 倍になります。長い系列を扱う場合は、効率的な注意機構の採用、文書の分割、あるいは重要な部分の抽出といった対策を検討します。",
    ko: "자기 어텐션 메커니즘은 시퀀스 안의 모든 토큰 조합에 대해 관련도를 계산하므로, 계산량과 중간 데이터의 메모리 사용량이 시퀀스 길이의 대략 제곱에 비례합니다. 시퀀스 길이를 4배로 하면 그 부분의 부하는 약 16배가 됩니다. 긴 시퀀스를 다룰 때는 효율적인 어텐션 메커니즘 채용, 문서 분할, 혹은 중요한 부분 추출 같은 대책을 검토합니다."
  },
  refs: [],
  keywords: [
    ["系列長を 512 から 2048", "길이 4배", "전체"],
    ["想定以上に増えました", "선형(4배)보다 큼 → 제곱(16배)", "A 오답, C 정답"],
    ["自己注意", "모든 토큰 쌍(n × n)의 관련도 계산", "C 정답"],
    ["パラメータ数 / 学習率", "입력 길이로 바뀌지 않음", "B, D 오답"]
  ],
  keywordNote: "일본어: 自己注意 = 자기 어텐션(self-attention), 注意機構 = 어텐션 메커니즘, 系列長 = 시퀀스 길이, 二乗に比例 = 제곱에 비례, トークン対 = 토큰 쌍, 関連度 = 관련도, 中間データ = 중간 데이터(활성값)",
  whyWrong: "<p>A를 고르신 것은 “길이가 4배 → 계산도 4배”라는 직관(선형 증가)을 따른 것으로 보입니다.</p><p>그런데 문제 문장이 이미 <mark>想定以上に増えました</mark>라고 말합니다. 4배라면 “예상대로”입니다. 예상보다 많이 늘었다는 단서 자체가 선형이 아니라는 뜻이고, A는 이 상황을 설명하지 못합니다.</p><p>선형인 부분(임베딩·피드포워드 층)도 있지만, 트랜스포머의 <b>자기 어텐션</b>은 모든 토큰 쌍을 비교하므로 길이의 제곱으로 늘어납니다. 이 부분이 전체 증가를 지배합니다.</p>",
  whyRight: "<p>자기 어텐션은 시퀀스 안의 <mark>모든 토큰 쌍</mark>에 대해 관련도(어텐션 점수)를 계산합니다.</p><pre><code>길이 n → 어텐션 행렬 n × n (층·헤드마다)\n 512 →   512 ×   512 =   262,144\n2048 → 2,048 × 2,048 = 4,194,304   ← 16배\n\n길이 ×4 → 어텐션 계산·메모리 ×16 (≈ n²)\n파라미터 수는 그대로(가중치 행렬 크기는 길이와 무관)</code></pre><p>긴 입력 대책: 효율적 어텐션(FlashAttention, 희소·슬라이딩 윈도 어텐션), 문서 분할(5세트 Q6의 분할 요약), 중요 부분만 추출, 배치 크기 축소·그래디언트 체크포인팅(메모리).</p>",
  others: {
    B: "파라미터 수는 층 수·은닉 차원 같은 모델 구조로 정해집니다. 입력 길이를 늘려도 가중치 개수는 변하지 않습니다(늘어나는 것은 중간 활성값 메모리).",
    D: "시퀀스 길이에 따라 학습률이 자동 조정되는 구조는 없고, 메모리 증가도 설명하지 못합니다."
  },
  rules: [
    ["트랜스포머 입력 길이 n배", "어텐션 계산·메모리 약 n²배"],
    ["긴 입력 대책", "효율적 어텐션·문서 분할·중요 부분 추출·배치 축소"],
    ["입력 길이와 파라미터 수", "무관(구조로 결정)"],
    ["“想定以上に増えた”", "선형 설명(A)은 모순 → 제곱"]
  ],
  oneLine: "트랜스포머의 자기 어텐션은 모든 토큰 쌍을 계산하므로 계산량·메모리가 시퀀스 길이의 제곱에 비례해, 길이 4배면 약 16배가 됩니다.",
  tip: "“系列長” + “想定以上” → 제곱(n²). 숫자 확인: 512 → 2048 = 4배 → 16배. 긴 문서는 5세트 Q6처럼 분할해서 다루는 것이 시험의 기본 대책입니다."
},
{
  id: 520,
  title: "상품 임베딩 차원 수: 작으면 표현력 부족, 크면 과적합·비용 → 검증 결과로 결정(Vector Search 인덱스 전에 확정)",
  added: "2026-12-12",
  tags: ["임베딩", "차원 수", "하이퍼파라미터", "Vector Search", "과적합"],
  mine: "A",
  correct: "A",
  section: "3.2",
  freq: "mid",
  freqNote: "시험 가이드 3.2(하이퍼파라미터 튜닝)와 ML 기초(임베딩)의 이론 문제입니다. <b>임베딩 차원 = 트레이드오프 있는 하이퍼파라미터 → 검증으로 결정, Vector Search 인덱스는 차원 고정</b>만 가져가면 됩니다.",
  question: {
    en: "商品の埋め込みベクトルを学習させ、Vector Search で類似商品を検索する構成を検討しています。埋め込みの次元数を決める必要がありますが、次元数の選択について最も適切な説明はどれですか。",
    ko: "상품의 임베딩 벡터를 학습시켜, Vector Search로 유사 상품을 검색하는 구성을 검토하고 있습니다. 임베딩의 차원 수를 정해야 하는데, 차원 수 선택에 대해 가장 적절한 설명은 무엇입니까?"
  },
  options: {
    A: { en: "小さすぎると表現力が不足し、大きすぎると過学習と計算コストが増すため、検証結果で決める", ko: "너무 작으면 표현력이 부족하고, 너무 크면 과적합과 계산 비용이 늘어나므로, 검증 결과로 정한다" },
    B: { en: "次元数は大きいほど常に精度が向上するため、利用できる計算資源の許す限り最大の値にすべきである", ko: "차원 수는 클수록 항상 정확도가 향상되므로, 이용 가능한 계산 자원이 허락하는 한 최대값으로 해야 한다" },
    C: { en: "次元数はカテゴリの種類数と必ず一致させる必要があり、選択の余地はない", ko: "차원 수는 범주의 종류 수와 반드시 일치시켜야 하며, 선택의 여지는 없다" },
    D: { en: "次元数は精度に影響しないため、計算が最も速くなる 1 次元を選ぶのが合理的である", ko: "차원 수는 정확도에 영향을 주지 않으므로, 계산이 가장 빨라지는 1차원을 고르는 것이 합리적이다" }
  },
  explanation: {
    A: { en: "正解です。次元数はトレードオフを持つハイパーパラメータであり、実測に基づいて選ぶのが適切です。", ko: "정답입니다. 차원 수는 트레이드오프를 갖는 하이퍼파라미터이며, 실측에 기반해 고르는 것이 적절합니다." },
    B: { en: "大きすぎる次元は過学習を招き、必要なデータ量と計算コストも増えます。常に向上するわけではありません。", ko: "너무 큰 차원은 과적합을 초래하고, 필요한 데이터 양과 계산 비용도 늘어납니다. 항상 향상되는 것은 아닙니다." },
    C: { en: "種類数と一致させるとワンホット表現と変わらず、埋め込みによる圧縮の利点が失われます。", ko: "종류 수와 일치시키면 원-핫 표현과 다를 바 없어, 임베딩에 의한 압축의 이점을 잃습니다." },
    D: { en: "1 次元では商品間の多様な関係を表現できず、精度が大きく損なわれます。", ko: "1차원으로는 상품 간의 다양한 관계를 표현할 수 없어, 정확도가 크게 손상됩니다." }
  },
  explanationAll: {
    en: "埋め込みの次元数は、表現力と過学習・計算コストのトレードオフを持つハイパーパラメータです。小さすぎるとカテゴリ間の関係を十分に表現できず、大きすぎると学習に必要なデータ量が増えて過学習しやすくなり、メモリと計算のコストも増します。カテゴリ数に応じた経験的な目安を出発点として、検証データでの結果を見ながら決めるのが実務的な進め方です。Vector Search ではインデックスの作成時に次元数を指定し、以後は同じ次元のベクトルだけを登録・検索することになるため、運用を始める前に検証結果をもとに確定させておく必要があります。",
    ko: "임베딩의 차원 수는 표현력과 과적합·계산 비용의 트레이드오프를 갖는 하이퍼파라미터입니다. 너무 작으면 범주 간 관계를 충분히 표현할 수 없고, 너무 크면 학습에 필요한 데이터 양이 늘어 과적합하기 쉬워지며, 메모리와 계산 비용도 늘어납니다. 범주 수에 따른 경험적 기준을 출발점으로, 검증 데이터에서의 결과를 보면서 정하는 것이 실무적인 진행 방법입니다. Vector Search에서는 인덱스 생성 시 차원 수를 지정하고, 이후에는 같은 차원의 벡터만 등록·검색하게 되므로, 운용을 시작하기 전에 검증 결과를 바탕으로 확정해 두어야 합니다."
  },
  refs: [],
  keywords: [
    ["次元数", "표현력 ↔ 과적합·비용 트레이드오프 = 하이퍼파라미터", "A 정답"],
    ["大きいほど常に / 1 次元", "한쪽 극단 → 과적합·비용 / 표현 불가", "B, D 오답"],
    ["カテゴリの種類数と一致", "원-핫과 같아져 압축 이점 상실", "C 오답"],
    ["インデックスの作成時に次元数を指定", "Vector Search는 차원 고정 → 운용 전에 확정", "A 보충"]
  ],
  keywordNote: "일본어: 埋め込み = 임베딩(공식 エンベディング), 次元数 = 차원 수, 表現力 = 표현력, トレードオフ = 트레이드오프, 経験的な目安 = 경험적 기준(예: 범주 수의 4제곱근), インデックス = 인덱스, 圧縮 = 압축",
  whyWrong: "",
  whyRight: "<p>임베딩 차원 수는 <mark>양쪽에 비용이 있는 하이퍼파라미터</mark>입니다.</p><pre><code>너무 작음 (예: 2~4)     비슷한/다른 상품 관계를 다 못 담음 → 표현력 부족(과소적합)\n적당함                  검증 지표(Recall@K 등)가 가장 좋은 지점\n너무 큼 (예: 수천)      학습 데이터가 더 필요, 과적합, 메모리·검색 비용↑\n\n진행: 경험적 기준(범주 수의 4제곱근 등)에서 시작 → 후보 몇 개를 검증 → 선택\n     (Agent Platform 하이퍼파라미터 튜닝 작업으로 탐색 가능)</code></pre><p>Vector Search 인덱스는 생성 시 <code>dimensions</code>를 지정하고 이후 같은 차원만 받으므로, 차원을 바꾸면 인덱스를 다시 만들어야 합니다 → 운용 전에 확정.</p>",
  others: {
    B: "차원이 크면 항상 좋은 것은 아닙니다. 데이터 대비 파라미터가 많아져 과적합하고, 저장·검색 비용도 늘어납니다.",
    C: "범주 수와 같은 차원이면 원-핫과 크기가 같아져, 저차원으로 압축해 비슷한 것끼리 가깝게 두는 임베딩의 이점이 사라집니다.",
    D: "1차원(숫자 하나)으로는 상품 간 다양한 관계(카테고리·가격대·스타일)를 표현할 수 없습니다."
  },
  rules: [
    ["임베딩 차원 수 결정", "경험적 기준에서 시작 → 검증 결과로 선택(하이퍼파라미터)"],
    ["Vector Search 인덱스", "생성 시 차원 고정 → 운용 전에 확정"],
    ["최대·1차원·범주 수와 동일", "과적합·비용 / 표현 불가 / 압축 이점 상실 → 오답"]
  ],
  oneLine: "임베딩 차원 수는 표현력과 과적합·계산 비용의 트레이드오프가 있는 하이퍼파라미터이므로 검증 결과로 정하고, Vector Search 인덱스 생성 전에 확정합니다.",
  tip: "“常に”, “必ず”, “影響しない” 같은 단정 표현 보기(B, C, D)는 오답 신호. 트레이드오프가 있는 설정은 “검증해서 정한다”가 정답 패턴입니다(5세트 Q5 최소 모델, 3세트 Q6 윈도 길이와 같은 결)."
},
{
  id: 521,
  title: "생성 요약 자동 평가가 사람 평가와 어긋남: 어구 겹침 지표(ROUGE 등)는 다른 표현의 같은 내용을 낮게 평가",
  added: "2026-12-12",
  guess: true,
  tags: ["생성 AI 평가", "ROUGE", "BLEU", "의미 유사도", "LLM-as-a-Judge"],
  mine: "B",
  correct: "B",
  section: ["3.1", "2.3"],
  freq: "high",
  freqNote: "시험 가이드 2.3(생성 AI 평가: LLM-as-a-Judge)에 해당하는 high 주제입니다(문제집 도메인은 섹션 3). <b>ROUGE·BLEU = 표면 어구 겹침 → 바꿔 말하기에 약함 → 의미 유사도·LLM-as-a-Judge·사람 평가 조합</b>을 가져가면 됩니다.",
  question: {
    en: "生成 AI が作成した要約の品質を自動評価するために、参照要約との一致度を測る従来の指標を使いました。しかし人間の評価と結果が食い違います。この原因の説明として最も適切なものはどれですか。",
    ko: "생성 AI가 작성한 요약의 품질을 자동 평가하기 위해, 참조 요약과의 일치도를 재는 기존 지표를 사용했습니다. 그러나 사람의 평가와 결과가 어긋납니다. 이 원인의 설명으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "これらの指標は日本語には対応しておらず、英語のテキストにしか適用できないため", ko: "이 지표들은 일본어에 대응하지 않고, 영어 텍스트에만 적용할 수 있기 때문" },
    B: { en: "語句の重なりを測る指標は、異なる表現で同じ内容を述べた要約を低く評価してしまうため", ko: "어구의 겹침을 재는 지표는, 다른 표현으로 같은 내용을 말한 요약을 낮게 평가해 버리기 때문" },
    C: { en: "これらの指標は要約の長さのみを評価しており、内容を一切考慮していないため", ko: "이 지표들은 요약의 길이만 평가하고, 내용을 일절 고려하지 않기 때문" },
    D: { en: "参照要約が複数ある場合にのみ計算でき、1 つの場合は結果が信頼できないため", ko: "참조 요약이 여러 개 있는 경우에만 계산할 수 있고, 1개인 경우에는 결과를 신뢰할 수 없기 때문" }
  },
  explanation: {
    A: { en: "分かち書きの扱いに注意は必要ですが、言語による適用不可という制約が食い違いの本質ではありません。", ko: "띄어쓰기(형태소 분할) 처리에 주의는 필요하지만, 언어에 따른 적용 불가라는 제약이 어긋남의 본질은 아닙니다." },
    B: { en: "正解です。表層的な一致に基づく指標は、言い換えや語順の違いを品質の低下と誤って扱います。", ko: "정답입니다. 표층적인 일치에 기반한 지표는, 바꿔 말하기나 어순의 차이를 품질 저하로 잘못 다룹니다." },
    C: { en: "語句の重なりを測る指標であり、長さだけを見ているわけではありません。", ko: "어구의 겹침을 재는 지표이며, 길이만 보고 있는 것은 아닙니다." },
    D: { en: "参照が複数あるほうが安定はしますが、1 つでも計算でき、食い違いの主因ではありません。", ko: "참조가 여러 개인 편이 안정은 되지만, 1개라도 계산할 수 있으며, 어긋남의 주된 원인이 아닙니다." }
  },
  explanationAll: {
    en: "語句の重なりに基づく指標は、参照要約と同じ語をどれだけ含むかを測るため、異なる表現で同じ内容を的確に述べた要約を低く評価してしまいます。逆に、参照と同じ語を並べただけの意味の通らない出力を高く評価することもあります。生成タスクの評価では、意味的な類似度を測る指標や、評価基準を定義して大規模言語モデルに採点させる手法、人手による評価を組み合わせるのが実務的です。",
    ko: "어구의 겹침에 기반한 지표는, 참조 요약과 같은 단어를 얼마나 포함하는지를 재므로, 다른 표현으로 같은 내용을 적확하게 말한 요약을 낮게 평가해 버립니다. 반대로, 참조와 같은 단어를 늘어놓기만 한 의미가 통하지 않는 출력을 높게 평가하는 일도 있습니다. 생성 작업의 평가에서는, 의미적 유사도를 재는 지표나, 평가 기준을 정의해 대규모 언어 모델에 채점시키는 기법, 사람에 의한 평가를 조합하는 것이 실무적입니다."
  },
  refs: [],
  keywords: [
    ["参照要約との一致度を測る従来の指標", "ROUGE·BLEU 같은 어구 겹침(n-gram) 지표", "B"],
    ["人間の評価と食い違う", "표면 일치 ≠ 의미 품질", "B 정답"],
    ["日本語に対応しておらず / 長さのみ", "사실이 아님(분할 주의는 필요, 겹침을 잼)", "A, C 오답"],
    ["参照要約が複数ある場合にのみ", "1개로도 계산 가능, 주원인 아님", "D 오답"]
  ],
  keywordNote: "일본어: 語句の重なり = 어구 겹침(n-gram 중복), 参照要約 = 참조 요약, 言い換え = 바꿔 말하기, 語順 = 어순, 表層的な一致 = 표층적 일치, 意味的な類似度 = 의미적 유사도, 分かち書き = 띄어쓰기(형태소 분할), 食い違う = 어긋나다",
  whyWrong: "",
  whyRight: "<p>ROUGE·BLEU는 참조 요약과 <mark>같은 단어(n-gram)가 얼마나 겹치나</mark>를 셉니다. 의미가 아니라 표면을 봅니다.</p><pre><code>참조: \"売上が前年比 20% 増加した\"\n요약1: \"売上は昨年より 2 割伸びた\"   → 내용 같음, 겹치는 단어 적음 → 점수 낮음 (사람은 좋다고 평가)\n요약2: \"売上 前年比 20% 増加 した 増加\" → 의미 이상, 겹침 많음 → 점수 높음\n\n대안: 의미 유사도(임베딩·BERTScore) + LLM-as-a-Judge(평가 기준 정의 후 채점)\n     + 사람 평가 샘플로 보정 → Gen AI evaluation service로 조합</code></pre>",
  others: {
    A: "일본어는 띄어쓰기가 없어 형태소 분할 처리에 주의가 필요하지만, 적용할 수 없는 것은 아닙니다. 어긋남의 본질적 원인이 아닙니다.",
    C: "ROUGE·BLEU는 길이가 아니라 어구 겹침을 잽니다(BLEU의 짧은 출력 페널티 정도만 길이 관련).",
    D: "참조가 여러 개면 안정되지만 1개로도 계산됩니다. 사람 평가와 어긋나는 주원인은 표면 일치라는 측정 방식 자체입니다."
  },
  rules: [
    ["ROUGE·BLEU(어구 겹침)", "정답이 짧고 정해진 작업에 적합, 바꿔 말하기에 약함"],
    ["자유 서술 생성(요약·답변) 품질", "의미 유사도 + LLM-as-a-Judge + 사람 평가 조합"],
    ["사람 평가와 자동 지표가 어긋남", "표면 일치 지표 한계 의심"]
  ],
  oneLine: "ROUGE·BLEU 같은 어구 겹침 지표는 다른 표현의 같은 내용을 낮게 평가하므로, 생성 요약은 의미 유사도·LLM-as-a-Judge·사람 평가를 조합해 평가합니다.",
  tip: "“参照との一致度” + “人間の評価と食い違う” → 표면 일치 한계. 1세트 Q14(RAG 답변 평가)와 같은 결론입니다: 자유 서술은 LLM-as-a-Judge, 정해진 짧은 답은 완전 일치·ROUGE."
},
{
  id: 522,
  title: "사용자 행동마다 추천 모델을 조금씩 갱신(점진적·온라인 학습)의 리스크: 이상·편향 입력으로 급속 열화 + 늦은 검지",
  added: "2026-12-12",
  tags: ["온라인 학습", "점진적 갱신", "모델 열화", "롤백", "트래픽 분할"],
  mine: "D",
  correct: "D",
  section: "3.1",
  freq: "mid",
  freqNote: "시험 가이드 3.1(배포 전략 선택)의 세부입니다. <b>점진적 갱신 = 신선도↑ 대신 나쁜 입력이 즉시 반영 → 입력 검증·지표 감시·이전 버전 롤백·갱신량 상한</b>만 가져가면 됩니다.",
  question: {
    en: "Agent Platform Endpoints で配信している推薦モデルを、ユーザーの行動が発生するたびに少しずつ更新していく方式を検討しています。この方式で特に注意すべきリスクはどれですか。",
    ko: "Agent Platform Endpoints로 서빙하고 있는 추천 모델을, 사용자 행동이 발생할 때마다 조금씩 갱신해 가는 방식을 검토하고 있습니다. 이 방식에서 특히 주의해야 할 리스크는 무엇입니까?"
  },
  options: {
    A: { en: "逐次的な更新では過去のデータが一切利用できなくなり、学習が成立しない", ko: "점진적인 갱신에서는 과거 데이터를 일절 이용할 수 없게 되어, 학습이 성립하지 않는다" },
    B: { en: "逐次更新の方式では評価指標を計算できないため、品質を測る手段がなくなる", ko: "점진적 갱신 방식에서는 평가 지표를 계산할 수 없으므로, 품질을 잴 수단이 없어진다" },
    C: { en: "逐次更新では常にバッチでの再学習より高い精度が得られるため、特に注意すべき点は存在しない", ko: "점진적 갱신에서는 항상 배치 재학습보다 높은 정확도를 얻을 수 있으므로, 특히 주의해야 할 점은 존재하지 않는다" },
    D: { en: "異常なデータや偏った期間の入力によってモデルが急速に劣化し、検知が遅れる恐れがある", ko: "이상한 데이터나 편향된 기간의 입력으로 모델이 급속히 열화하고, 검지가 늦어질 우려가 있다" }
  },
  explanation: {
    A: { en: "過去の学習結果は重みとして保持されており、まったく利用できないということはありません。", ko: "과거 학습 결과는 가중치로 유지되고 있어, 전혀 이용할 수 없는 것은 아닙니다." },
    B: { en: "更新の前後で評価データに対する指標を計算でき、品質の測定は可能です。", ko: "갱신 전후로 평가 데이터에 대한 지표를 계산할 수 있어, 품질 측정은 가능합니다." },
    C: { en: "鮮度の面で有利になる場面はありますが、常に精度が上回るわけではなく、リスクも伴います。", ko: "신선도 면에서 유리한 경우는 있지만, 항상 정확도가 웃도는 것은 아니며, 리스크도 수반합니다." },
    D: { en: "正解です。逐次更新では問題のある入力が即座にモデルへ反映されるため、劣化の検知と切り戻しの備えが不可欠です。", ko: "정답입니다. 점진적 갱신에서는 문제 있는 입력이 즉시 모델에 반영되므로, 열화 검지와 롤백 대비가 필수입니다." }
  },
  explanationAll: {
    en: "逐次的にモデルを更新する方式は、データの変化に素早く追随できる反面、異常なデータや偏った期間の入力がそのままモデルに反映されて急速に劣化するリスクを持ちます。運用にあたっては、入力データの検証、更新前後の指標の監視、以前のバージョンへ戻す仕組み、更新量の上限設定といった安全装置を組み合わせる必要があります。Google Cloud では、Pub/Sub と Dataflow で流入するイベントを検証してから学習に渡し、更新後のモデルを Model Registry に新しいバージョンとして登録したうえで、Endpoints のトラフィック分割で少しずつ切り替えると、問題が起きたときに直前のバージョンへ戻せます。",
    ko: "점진적으로 모델을 갱신하는 방식은 데이터 변화에 빠르게 따라갈 수 있는 반면, 이상한 데이터나 편향된 기간의 입력이 그대로 모델에 반영되어 급속히 열화하는 리스크를 가집니다. 운용할 때는 입력 데이터 검증, 갱신 전후 지표 감시, 이전 버전으로 되돌리는 구조, 갱신량 상한 설정 같은 안전장치를 조합해야 합니다. Google Cloud에서는 Pub/Sub과 Dataflow로 유입되는 이벤트를 검증한 뒤 학습에 넘기고, 갱신 후 모델을 Model Registry에 새 버전으로 등록한 다음, Endpoints의 트래픽 분할로 조금씩 전환하면, 문제가 생겼을 때 직전 버전으로 되돌릴 수 있습니다."
  },
  refs: [],
  keywords: [
    ["ユーザーの行動が発生するたびに少しずつ更新", "점진적(온라인) 학습 → 신선도↑, 나쁜 입력도 즉시 반영", "D"],
    ["異常なデータや偏った期間", "봇 트래픽·세일 기간 등으로 급속 열화", "D 정답"],
    ["過去のデータが一切 / 評価指標を計算できない", "사실이 아님(가중치에 누적, 전후 평가 가능)", "A, B 오답"],
    ["常に…高い精度 / 注意すべき点は存在しない", "무조건 표현 → 오답", "C 오답"]
  ],
  keywordNote: "일본어: 逐次的な更新 = 점진적 갱신(온라인 학습), 劣化 = 열화, 検知 = 검지, 切り戻し = 롤백, 安全装置 = 안전장치, 更新量の上限 = 갱신량 상한, 鮮度 = 신선도, 追随 = 추종",
  whyWrong: "",
  whyRight: "<p>점진적(온라인) 갱신은 변화에 빨리 따라가는 대신 <mark>나쁜 입력도 즉시 모델에 들어갑니다</mark>. 봇 트래픽·장애로 인한 이상 이벤트·세일 기간처럼 치우친 데이터가 몇 시간 들어오면 추천이 급속히 망가지고, 배치 재학습과 달리 “검증 후 배포” 관문이 없어 늦게 알아챕니다.</p><pre><code>이벤트 → Pub/Sub → Dataflow(입력 검증·이상 제거) → 점진 학습(갱신량 상한)\n       → Model Registry 새 버전 → 평가(갱신 전후 지표 비교)\n       → Endpoints 트래픽 분할로 조금씩 전환 → 지표 악화 시 직전 버전으로 롤백</code></pre>",
  others: {
    A: "과거 학습 결과는 가중치에 남아 있습니다. 과거 데이터를 전혀 못 쓰는 것이 아닙니다.",
    B: "갱신 전후로 같은 평가 데이터에 대해 지표를 계산할 수 있습니다. 품질 측정은 가능합니다(오히려 꼭 해야 함).",
    C: "신선도 면에서 유리할 때도 있지만 “항상 더 정확”하지 않고, 이번 문제처럼 리스크가 있습니다."
  },
  rules: [
    ["점진적(온라인) 모델 갱신", "입력 검증 + 갱신 전후 지표 감시 + 롤백 + 갱신량 상한"],
    ["새 버전 전환", "Model Registry 버전 + Endpoints 트래픽 분할로 점진 전환"],
    ["“常に”, “存在しない” 단정", "오답"]
  ],
  oneLine: "사용자 행동마다 모델을 조금씩 갱신하면 이상·편향 입력으로 급속히 열화하고 늦게 알아챌 수 있으므로, 입력 검증·지표 감시·롤백·갱신량 상한을 갖춥니다.",
  tip: "신선도와 안정성은 트레이드오프입니다. “即座に反映” → 나쁜 것도 즉시 반영. 4세트 Q39(A/B)·카나리아 배포처럼 “조금씩 전환하고 되돌릴 수 있게”가 MLOps의 공통 안전장치입니다."
},
{
  id: 523,
  title: "라벨 5천 건 + 라벨 없음 100만 건 + 라벨링 비쌈: 준지도 학습·사전 학습 모델 전이 학습",
  added: "2026-12-12",
  tags: ["준지도 학습", "전이 학습", "의사 라벨", "능동 학습", "라벨 부족"],
  mine: "C",
  correct: "C",
  section: "3.1",
  freq: "mid",
  freqNote: "시험 가이드 3.1(모델 유형 선택)의 ML 기초 이론입니다. <b>라벨 적음 + 라벨 없는 데이터 대량 → 준지도(의사 라벨)·전이 학습·자기 지도(대조 학습), 라벨 예산은 능동 학습</b>만 가져가면 됩니다.",
  question: {
    en: "Cloud Storage には、ラベル付きデータが 5,000 件しかない一方、ラベルのないデータが 100 万件あります。ラベル付けのコストは高く、大量に増やすことはできません。精度を高める手法として最も適したものはどれですか。",
    ko: "Cloud Storage에는 라벨이 있는 데이터가 5,000건밖에 없는 한편, 라벨이 없는 데이터가 100만 건 있습니다. 라벨링 비용이 높아 대량으로 늘릴 수 없습니다. 정확도를 높이는 기법으로 가장 적합한 것은 무엇입니까?"
  },
  options: {
    A: { en: "ラベル付きの 5,000 件だけを使い、モデルの複雑さを増やして精度を高める", ko: "라벨이 있는 5,000건만 사용하고, 모델 복잡도를 늘려 정확도를 높인다" },
    B: { en: "ラベルなしデータに無作為なラベルを割り当ててから、全件を使って学習させる", ko: "라벨 없는 데이터에 무작위 라벨을 할당한 뒤, 전체 건을 사용해 학습시킨다" },
    C: { en: "ラベルなしデータを活用する半教師あり学習や、事前学習済みモデルの転移学習を検討する", ko: "라벨 없는 데이터를 활용하는 준지도 학습이나, 사전 학습된 모델의 전이 학습을 검토한다" },
    D: { en: "ラベルなしデータを削除し、データセットを 5,000 件に整理してから学習を実行する", ko: "라벨 없는 데이터를 삭제하고, 데이터셋을 5,000건으로 정리한 뒤 학습을 실행한다" }
  },
  explanation: {
    A: { en: "少量データに対してモデルを大きくすると過学習が悪化し、精度はむしろ下がります。", ko: "소량 데이터에 대해 모델을 크게 하면 과적합이 악화되어, 정확도는 오히려 떨어집니다." },
    B: { en: "誤ったラベルを大量に与えることになり、モデルの性能を著しく損ないます。", ko: "잘못된 라벨을 대량으로 주게 되어, 모델 성능을 현저히 손상시킵니다." },
    C: { en: "正解です。ラベルのないデータからデータの構造を学ばせる手法群であり、まさにこの状況に適合します。", ko: "정답입니다. 라벨 없는 데이터로부터 데이터 구조를 학습시키는 기법군이며, 바로 이 상황에 적합합니다." },
    D: { en: "活用できる可能性のある資産を捨てることになり、精度を高める方策になりません。", ko: "활용할 수 있는 가능성이 있는 자산을 버리게 되어, 정확도를 높이는 방책이 되지 않습니다." }
  },
  explanationAll: {
    en: "ラベル付きデータが少なく、ラベルのないデータが大量にある状況では、ラベルなしデータを活用する手法が有効です。大規模データで事前学習されたモデルを転移学習で適応させる、モデルの予測を疑似ラベルとして一部を学習に加える、対照学習などで表現を事前に学ばせるといった選択肢があります。Google Cloud では、Model Garden の事前学習済みモデルを起点に Agent Platform のカスタム トレーニングで適応させる方法や、課題が汎用的であれば Cloud Vision API や Document AI といった事前学習済みの API をそのまま使う方法も検討できます。どのラベルを優先して付けるかを選ぶ能動学習も、限られたラベル付け予算を有効に使う手段です。",
    ko: "라벨이 있는 데이터가 적고, 라벨 없는 데이터가 대량으로 있는 상황에서는, 라벨 없는 데이터를 활용하는 기법이 유효합니다. 대규모 데이터로 사전 학습된 모델을 전이 학습으로 적응시키거나, 모델의 예측을 의사 라벨로 삼아 일부를 학습에 더하거나, 대조 학습 등으로 표현을 미리 학습시키는 선택지가 있습니다. Google Cloud에서는 Model Garden의 사전 학습된 모델을 기점으로 Agent Platform 커스텀 트레이닝으로 적응시키는 방법이나, 과제가 범용적이라면 Cloud Vision API나 Document AI 같은 사전 학습된 API를 그대로 쓰는 방법도 검토할 수 있습니다. 어떤 라벨을 우선해서 붙일지를 고르는 능동 학습도, 한정된 라벨링 예산을 유효하게 쓰는 수단입니다."
  },
  refs: [],
  keywords: [
    ["ラベル付き 5,000 件 / ラベルなし 100 万件", "라벨 없는 대량 데이터 = 활용할 자산", "C 정답"],
    ["ラベル付けのコストは高く", "라벨을 늘리지 않고 개선 → 준지도·전이·능동 학습", "C"],
    ["モデルの複雑さを増やして", "소량 라벨에 큰 모델 → 과적합 악화", "A 오답"],
    ["無作為なラベル / ラベルなしデータを削除", "잘못된 라벨 대량 / 자산 폐기", "B, D 오답"]
  ],
  keywordNote: "일본어: 半教師あり学習 = 준지도 학습, 転移学習 = 전이 학습, 事前学習済みモデル = 사전 학습된 모델, 疑似ラベル = 의사 라벨(pseudo label), 対照学習 = 대조 학습(contrastive learning), 能動学習 = 능동 학습(active learning), ラベル付け = 라벨링",
  whyWrong: "",
  whyRight: "<p>라벨이 적고 라벨 없는 데이터가 많으면, 그 <mark>라벨 없는 데이터에서 구조를 배우는</mark> 방법을 씁니다.</p><pre><code>전이 학습     대규모 데이터로 사전 학습된 모델(Model Garden) → 5천 건으로 적응(미세 조정)\n준지도 학습   5천 건으로 학습 → 100만 건 예측 → 확신도 높은 것만 의사 라벨로 추가 → 재학습\n자기 지도     대조 학습 등으로 100만 건에서 표현(임베딩)을 먼저 학습 → 5천 건으로 분류기\n능동 학습     모델이 가장 헷갈리는 샘플부터 사람이 라벨링 → 한정된 예산 효율↑\n범용 과제면   Vision API·Document AI 같은 사전 학습 API를 그대로(5세트 Q7)</code></pre>",
  others: {
    A: "5천 건에 모델만 키우면 외울 여지가 늘어 과적합이 심해집니다(5세트 Q18의 반대편 칸).",
    B: "무작위 라벨 100만 건은 잘못된 정답을 대량으로 가르치는 것이라 성능이 크게 떨어집니다. 의사 라벨은 <b>모델 예측 중 확신도 높은 것</b>만 씁니다.",
    D: "라벨 없는 100만 건은 표현 학습·의사 라벨에 쓸 수 있는 자산입니다. 버리면 개선 수단을 잃습니다."
  },
  rules: [
    ["라벨 적음 + 라벨 없는 데이터 대량", "준지도(의사 라벨)·자기 지도(대조 학습)·전이 학습"],
    ["라벨링 예산 한정", "능동 학습(불확실한 샘플 우선)"],
    ["범용 과제", "사전 학습 API 그대로"],
    ["모델 확대 / 무작위 라벨 / 라벨 없는 데이터 삭제", "과적합 / 오라벨 / 자산 폐기 → 오답"]
  ],
  oneLine: "라벨이 적고 라벨 없는 데이터가 많으면 준지도 학습(의사 라벨)·자기 지도 표현 학습·사전 학습 모델 전이 학습으로 정확도를 높이고, 라벨링은 능동 학습으로 효율화합니다.",
  tip: "“ラベル付きが少ない + ラベルなしが大量” → 半教師あり·転移学習. 2세트 Q19(이미지 소량 → 전이 학습 + 데이터 증강)와 같은 계열입니다. 라벨 없는 데이터는 버리지 말고 쓰는 것이 핵심."
},
{
  id: 524,
  title: "모델 선정 비교 축 2개: 추론당 비용·응답 시간이 규모·요건에 맞나 + 설명 필요성·운용 보수 부담",
  added: "2026-12-12",
  tags: ["모델 선정", "비용", "지연 시간", "설명 가능성", "운용성", "다중 선택"],
  mine: "CD",
  correct: "CD",
  section: "3.1",
  freq: "high",
  freqNote: "시험 가이드 3.1 제목(“費用、複雑さ、レイテンシ、スケーラビリティを考慮し、タスクに応じたモデルの構築”) 그대로입니다. <b>정확도 + 비용·지연·설명 가능성·운용성</b>을 동시에 보는 것이 Professional 판단입니다.",
  question: {
    en: "モデルの選定にあたり、複数の候補を比較する軸を整理します。Professional レベルの判断として考慮すべき軸を 2 つ選んでください。",
    ko: "모델 선정에 있어, 여러 후보를 비교하는 축을 정리합니다. Professional 수준의 판단으로서 고려해야 할 축을 2개 고르십시오."
  },
  options: {
    A: { en: "評価データでの精度指標が最も高いことだけを基準に選定する", ko: "평가 데이터에서의 정확도 지표가 가장 높은 것만을 기준으로 선정한다" },
    B: { en: "モデルのパラメータ数が最も多いものを選び、将来の拡張に備える", ko: "모델의 파라미터 수가 가장 많은 것을 골라, 장래의 확장에 대비한다" },
    C: { en: "推論あたりのコストと応答時間が、想定される利用規模と要件に見合うか", ko: "추론당 비용과 응답 시간이, 상정되는 이용 규모와 요건에 맞는가" },
    D: { en: "予測の根拠を説明する必要がある用途かどうか、および運用と保守の負担", ko: "예측의 근거를 설명할 필요가 있는 용도인지 여부, 및 운용과 유지 보수의 부담" },
    E: { en: "社内での知名度が高いフレームワークで実装されているかどうかを最優先する", ko: "사내에서 지명도가 높은 프레임워크로 구현되어 있는지 여부를 최우선한다" }
  },
  explanation: {
    A: { en: "精度は重要な軸の一つですが、コスト、レイテンシ、説明可能性、運用性を無視した選定は本番で破綻します。", ko: "정확도는 중요한 축 중 하나지만, 비용, 지연 시간, 설명 가능성, 운용성을 무시한 선정은 프로덕션에서 파탄 납니다." },
    B: { en: "規模の大きさ自体は価値ではなく、コストとレイテンシの面で不利になります。", ko: "규모의 크기 자체는 가치가 아니며, 비용과 지연 시간 면에서 불리해집니다." },
    C: { en: "正解です。精度が十分でも運用コストやレイテンシが要件を満たさなければ本番では採用できません。", ko: "정답입니다. 정확도가 충분해도 운용 비용이나 지연 시간이 요건을 충족하지 않으면 프로덕션에서는 채택할 수 없습니다." },
    D: { en: "正解です。規制や説明責任の要件と、チームが継続的に維持できるかは選定の重要な軸です。", ko: "정답입니다. 규제나 설명 책임 요건과, 팀이 지속적으로 유지할 수 있는가는 선정의 중요한 축입니다." },
    E: { en: "実装技術の馴染みは考慮点ではありますが、要件適合を差し置いて最優先する軸ではありません。", ko: "구현 기술의 친숙함은 고려 사항이긴 하지만, 요건 적합을 제쳐 두고 최우선하는 축은 아닙니다." }
  },
  explanationAll: {
    en: "Professional レベルのモデル選定では、精度に加えて複数の軸を同時に評価します。推論あたりのコストと応答時間が利用規模と要件に見合うか、予測の根拠を説明する必要がある用途か、チームが継続的に運用・保守できるか、といった観点です。公式試験ガイドでも「費用、複雑さ、レイテンシ、スケーラビリティを考慮し、タスクに応じたモデルの構築」が明示されており、精度だけを基準にする選定は本番運用で破綻します。",
    ko: "Professional 수준의 모델 선정에서는, 정확도에 더해 여러 축을 동시에 평가합니다. 추론당 비용과 응답 시간이 이용 규모와 요건에 맞는가, 예측의 근거를 설명할 필요가 있는 용도인가, 팀이 지속적으로 운용·유지 보수할 수 있는가 같은 관점입니다. 공식 시험 가이드에도 “비용, 복잡도, 지연 시간, 확장성을 고려해, 작업에 맞는 모델 구축”이 명시되어 있으며, 정확도만을 기준으로 하는 선정은 프로덕션 운용에서 파탄 납니다."
  },
  refs: [],
  keywords: [
    ["推論あたりのコストと応答時間", "비용·지연 축(이용 규모 기준)", "C 정답"],
    ["予測の根拠を説明 / 運用と保守の負担", "설명 가능성·운용성 축", "D 정답"],
    ["精度だけ / パラメータ数が最も多い", "단일 축·크기 자체를 가치로", "A, B 오답"],
    ["知名度が高いフレームワークを最優先", "요건 적합보다 친숙함 우선", "E 오답"]
  ],
  keywordNote: "일본어: 選定 = 선정, 推論あたりのコスト = 추론당 비용, 応答時間 = 응답 시간, 利用規模 = 이용 규모, 説明責任 = 설명 책임, 運用と保守 = 운용·유지 보수, 破綻 = 파탄, 馴染み = 친숙함",
  whyWrong: "",
  whyRight: "<p>시험 가이드 3.1 제목이 곧 답입니다: “<mark>費用、複雑さ、レイテンシ、スケーラビリティ</mark>を考慮し”.</p><pre><code>정확도        평가 데이터 지표 (필요조건이지 유일 기준 아님)\n비용·지연     추론당 비용 × 요청량, p95 응답 시간 vs SLO   ← C\n설명 가능성   규제·고객 설명이 필요한 용도인가              ← D\n운용성        팀이 재학습·감시·장애 대응을 지속할 수 있나   ← D\n확장성        트래픽 증가에 맞춰 스케일되나</code></pre><p>예: 정확도 +0.5%p인 대형 모델이 추론 비용 5배·지연 3배라면, 요건을 만족하는 더 작은 모델이 Professional 판단입니다.</p>",
  others: {
    A: "정확도만 보면 비용·지연·설명 가능성·운용성을 놓쳐 프로덕션에서 쓸 수 없는 모델을 고를 수 있습니다.",
    B: "파라미터 수가 많다는 것 자체는 가치가 아닙니다. 비용·지연이 늘 뿐이고, “장래 확장 대비”는 요건 없는 과잉입니다(5세트 Q5).",
    E: "팀의 친숙함은 운용성의 일부로 고려할 수 있지만, 요건 적합보다 “최우선”할 축은 아닙니다."
  },
  rules: [
    ["모델 선정 비교 축", "정확도 + 비용·지연 + 설명 가능성 + 운용성 + 확장성"],
    ["정확도만 / 최대 모델 / 친숙한 프레임워크 최우선", "단일 축·과잉·요건 무시 → 오답"]
  ],
  oneLine: "Professional 모델 선정은 정확도에 더해 추론당 비용·응답 시간, 설명 필요성, 운용·보수 부담을 함께 비교합니다(시험 가이드 3.1).",
  tip: "“だけを基準に”, “最も多い”, “最優先” → 단일 축 보기는 오답. 5세트 Q5(최소 모델)·Q7(로우코드 판단 축)과 같은 “여러 축으로 판단” 문제입니다. 시험 가이드 3.1 제목을 그대로 외워 두세요."
},
{
  id: 525,
  title: "긴 프롬프트 비용 절감(품질 유지): 지시·예시별 품질 기여도를 평가해 기여 작은 것부터 삭제",
  added: "2026-12-12",
  tags: ["프롬프트 최적화", "토큰 비용", "few-shot", "평가 데이터셋", "Gemini API"],
  mine: "B",
  correct: "B",
  section: ["3.1", "1.2"],
  freq: "high",
  freqNote: "시험 가이드 1.2(비용·지연을 고려한 Gemini 앱 최적화)와 3.1(비용 고려)에 걸칩니다. <b>프롬프트 축소도 평가 데이터셋으로 측정하며(지시·예시를 하나씩 빼 보며) 기여 작은 것부터</b>가 핵심입니다.",
  question: {
    en: "Agent Platform 上の Gemini API へ送るプロンプトが長くなりすぎてコストが増加しています。品質を落とさずにトークン数を減らす取り組みとして最も適切なものはどれですか。",
    ko: "Agent Platform의 Gemini API에 보내는 프롬프트가 너무 길어져 비용이 증가하고 있습니다. 품질을 떨어뜨리지 않고 토큰 수를 줄이는 대처로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "プロンプトの文章を機械的に半分の長さへ切り詰めてから、品質を確認する", ko: "프롬프트 문장을 기계적으로 절반 길이로 잘라낸 뒤, 품질을 확인한다" },
    B: { en: "各指示や例が出力の品質にどれだけ寄与しているかを評価し、寄与の小さいものから削る", ko: "각 지시나 예시가 출력 품질에 얼마나 기여하는지를 평가해, 기여가 작은 것부터 삭제한다" },
    C: { en: "プロンプトの言語をより短く表現できる言語へ翻訳してから送信する", ko: "프롬프트 언어를 더 짧게 표현할 수 있는 언어로 번역한 뒤 전송한다" },
    D: { en: "few-shot の例をすべて削除し、指示だけを残した最小のプロンプトへ変更する", ko: "few-shot 예시를 모두 삭제하고, 지시만 남긴 최소 프롬프트로 변경한다" }
  },
  explanation: {
    A: { en: "重要な指示や例が失われる可能性が高く、品質を落とさないという要件を満たせません。", ko: "중요한 지시나 예시가 사라질 가능성이 높아, 품질을 떨어뜨리지 않는다는 요건을 충족하지 못합니다." },
    B: { en: "正解です。評価に基づいて削減することで、品質への影響を確認しながらトークン数を減らせます。", ko: "정답입니다. 평가에 기반해 삭감함으로써, 품질에 대한 영향을 확인하면서 토큰 수를 줄일 수 있습니다." },
    C: { en: "モデルの挙動が変わる可能性があり、日本語の応答が必要な用途では追加の課題も生じます。", ko: "모델 동작이 바뀔 가능성이 있고, 일본어 응답이 필요한 용도에서는 추가 과제도 생깁니다." },
    D: { en: "例は出力形式や判断基準を伝える重要な要素であり、一律に削除すると品質が落ちます。", ko: "예시는 출력 형식이나 판단 기준을 전하는 중요한 요소이며, 일률적으로 삭제하면 품질이 떨어집니다." }
  },
  explanationAll: {
    en: "プロンプトの最適化は、削減の効果を測りながら進めるのが基本です。指示や few-shot の例を 1 つずつ外して評価用データセットでのスコアの変化を確認し、寄与の小さいものから削っていくことで、品質を保ちながらトークン数を減らせます。Agent Platform 上の Gemini API ではコンテキスト キャッシュを作成して固定部分を再利用でき、切り替え先となる小さなモデルの候補は Model Garden で比較しながら選べます。",
    ko: "프롬프트 최적화는 삭감 효과를 재면서 진행하는 것이 기본입니다. 지시나 few-shot 예시를 하나씩 빼고 평가용 데이터셋에서의 점수 변화를 확인해, 기여가 작은 것부터 삭제해 가면, 품질을 유지하면서 토큰 수를 줄일 수 있습니다. Agent Platform의 Gemini API에서는 컨텍스트 캐시를 만들어 고정 부분을 재사용할 수 있고, 전환할 작은 모델 후보는 Model Garden에서 비교하면서 고를 수 있습니다."
  },
  refs: [],
  keywords: [
    ["品質を落とさずに", "품질을 재면서 줄여야 함 → 평가 기반", "B 정답"],
    ["寄与の小さいものから削る", "하나씩 빼 보고(ablation) 점수 변화 확인", "B 정답"],
    ["機械的に半分 / few-shot をすべて削除", "측정 없는 일률 삭감 → 중요한 지시·예시 손실", "A, D 오답"],
    ["短く表現できる言語へ翻訳", "동작 변화·응답 언어 문제", "C 오답"]
  ],
  keywordNote: "일본어: 寄与 = 기여, 切り詰める = 잘라내다, 機械的に = 기계적으로, 一律に削除 = 일률 삭제, 評価用データセット = 평가용 데이터셋, few-shot の例 = 퓨샷 예시, 削減 = 삭감",
  whyWrong: "",
  whyRight: "<p>“품질을 떨어뜨리지 않고”가 조건이므로 <mark>품질을 재면서</mark> 줄여야 합니다.</p><pre><code>기준: 전체 프롬프트로 평가 데이터셋 점수 = 0.86\n지시 3 제거 → 0.86 (기여 0)    → 삭제\n예시 B 제거 → 0.85 (기여 작음) → 삭제 후보\n예시 A 제거 → 0.74 (기여 큼)   → 유지\n…\n→ 품질을 지키며 토큰 30% 감소\n\n함께 쓰는 수단: 고정 부분은 컨텍스트 캐시(1세트 Q4), 더 작은 모델(5세트 Q5),\n               긴 대화 이력은 요약(5세트 Q2)</code></pre>",
  others: {
    A: "기계적으로 절반을 자르면 중요한 지시·예시가 함께 사라질 수 있습니다. 자른 뒤 확인하는 순서도 “측정하며 줄이기”가 아닙니다.",
    C: "언어를 바꾸면 모델 동작이 달라질 수 있고, 일본어로 답해야 하는 용도에서 문제가 생깁니다.",
    D: "few-shot 예시는 출력 형식·판단 기준을 전하는 핵심입니다. 일률 삭제하면 품질이 떨어집니다."
  },
  rules: [
    ["품질 유지 + 프롬프트 토큰 절감", "요소별 기여도 평가(하나씩 제거) → 기여 작은 것부터 삭제"],
    ["매번 같은 고정 부분", "컨텍스트 캐시"],
    ["기계적 절반 / 예시 전부 삭제 / 번역", "측정 없음·품질 손실 → 오답"]
  ],
  oneLine: "프롬프트 토큰은 지시·예시를 하나씩 빼 보며 평가 데이터셋 점수로 기여도를 재고, 기여가 작은 것부터 삭제해 품질을 지키며 줄입니다.",
  tip: "“品質を落とさずに” → 평가하며 줄이는 보기. 5세트 Q5(작은 모델부터 평가)·Q20(차원 수는 검증으로)과 같은 “측정해서 정한다” 패턴입니다. 생성 AI 비용 절감 수단 정리: 모델 크기·프롬프트 축소·캐시·이력 요약·배치 추론."
},
{
  id: 526,
  title: "본번 모델에 새 특징 추가(클라이언트 동시 수정 불가): 누락 시 기본값으로 받아 후방 호환 유지 + 클라이언트 순차 수정",
  added: "2026-12-13",
  tags: ["후방 호환", "입력 스키마 변경", "트래픽 분할", "단계적 이전", "Agent Platform Endpoints"],
  mine: "D",
  correct: "D",
  section: "4.1",
  freq: "mid",
  freqNote: "시험 가이드 4.1(배포·롤아웃 전략)의 응용입니다. 직접 이름이 나온 항목은 아니지만 <b>입력 스키마 변경은 후방 호환(누락 시 기본값) → 순차 이전 → 마지막에 필수화</b>, 그리고 같은 엔드포인트 트래픽 분할로 신구 모델을 옮기는 흐름만 가져가면 됩니다.",
  question: {
    en: "Agent Platform Endpoints で配信している本番のモデルに新しい特徴量を 1 つ追加したいのですが、既存のクライアント アプリはその特徴量を送信しません。すべてのクライアントを同時に改修することは困難です。最も適した進め方はどれですか。",
    ko: "Agent Platform Endpoints로 서빙하고 있는 프로덕션 모델에 새 특징을 하나 추가하고 싶지만, 기존 클라이언트 앱은 그 특징을 보내지 않습니다. 모든 클라이언트를 동시에 수정하기는 어렵습니다. 가장 적합한 진행 방식은 무엇입니까?"
  },
  options: {
    A: { en: "新しい特徴量を必須にし、送信しないクライアントからのリクエストはエラーとして拒否する", ko: "새 특징을 필수로 하고, 보내지 않는 클라이언트의 요청은 오류로 거부한다" },
    B: { en: "すべてのクライアントの改修が完了するまで、モデルの更新を無期限に延期する", ko: "모든 클라이언트의 수정이 끝날 때까지 모델 갱신을 무기한 연기한다" },
    C: { en: "新旧のモデルを別々のエンドポイントで永続的に運用し、統合は行わない", ko: "신구 모델을 별도 엔드포인트에서 영구히 운영하고 통합은 하지 않는다" },
    D: { en: "新しい特徴量が欠けている場合の既定値を定めて受け付け、クライアントを順次改修する", ko: "새 특징이 빠져 있을 때의 기본값을 정해 받아들이고, 클라이언트를 순차적으로 수정한다" }
  },
  explanation: {
    A: { en: "既存のクライアントが一斉に動かなくなり、同時改修が困難という制約に真っ向から反します。", ko: "기존 클라이언트가 일제히 동작하지 않게 되어, 동시 수정이 어렵다는 제약에 정면으로 어긋납니다." },
    B: { en: "改善が長期間止まることになり、現実的な進め方ではありません。", ko: "개선이 오랫동안 멈추게 되어 현실적인 진행 방식이 아닙니다." },
    C: { en: "二重運用が恒久的に続き、保守の負担とバージョンの乖離という問題が積み重なります。", ko: "이중 운영이 영구히 계속되어 유지보수 부담과 버전 괴리라는 문제가 쌓입니다." },
    D: { en: "正解です。後方互換を保った状態で新旧のクライアントが共存でき、段階的な移行が可能になります。", ko: "정답입니다. 후방 호환을 유지한 상태로 신구 클라이언트가 공존할 수 있어 단계적 이전이 가능해집니다." }
  },
  explanationAll: {
    en: "入力スキーマの変更は後方互換を保って進めるのが原則です。新しい特徴量が欠けている場合の既定値や、欠損を示す扱いを定めておけば、旧来のクライアントも動作を続けられます。そのうえでクライアントを順次改修し、すべての移行が完了した時点で必須化を検討します。Agent Platform では 1 つのエンドポイントに複数のモデルをデプロイしてトラフィックを分割できるため、後方互換を保った新しいモデルへ配分を段階的に移し、クライアントの改修が完了してから旧モデルをデプロイ解除するという移行が取れます。互換性を無視した必須化は既存の利用者を一斉に停止させます。",
    ko: "입력 스키마 변경은 후방 호환을 유지하며 진행하는 것이 원칙입니다. 새 특징이 빠졌을 때의 기본값이나 결측을 나타내는 처리를 정해 두면 기존 클라이언트도 계속 동작할 수 있습니다. 그 위에서 클라이언트를 순차 수정하고, 모든 이전이 끝난 시점에 필수화를 검토합니다. Agent Platform에서는 하나의 엔드포인트에 여러 모델을 배포해 트래픽을 분할할 수 있으므로, 후방 호환을 유지한 새 모델로 배분을 단계적으로 옮기고 클라이언트 수정이 끝난 뒤 구 모델을 배포 해제하는 이전이 가능합니다. 호환성을 무시한 필수화는 기존 이용자를 일제히 멈추게 합니다."
  },
  refs: [],
  keywords: [["既存のクライアント アプリはその特徴量を送信しません", "구 클라이언트는 새 특징 없이 요청을 계속 보냄", "A 오답의 근거"], ["すべてのクライアントを同時に改修することは困難", "한 번에 전환 불가 → 신구 공존 + 단계적 이전 필요", "D 정답"], ["既定値を定めて受け付け", "누락 시 기본값(또는 결측 표시)으로 받아들임 = 후방 호환", "D 정답"], ["必須にし…拒否", "호환성 무시 → 기존 이용자 일제 정지", "A 오답"], ["無期限に延期 / 永続的に運用", "개선 정지 / 영구 이중 운영", "B, C 오답"]],
  keywordNote: "後方互換 = 후방 호환, 既定値 = 기본값, 順次改修 = 순차 수정, 段階的な移行 = 단계적 이전, 必須化 = 필수화, デプロイ解除 = 배포 해제, 二重運用 = 이중 운영, 乖離 = 괴리",
  whyWrong: "",
  whyRight: "<p>제약은 <mark>구 클라이언트가 새 특징을 안 보냄 + 동시 수정 불가</mark>입니다. 그래서 신구 클라이언트가 한동안 <b>공존</b>해야 하고, 서빙 측이 새 특징이 없는 요청도 받아야 합니다.</p><pre><code>1. 새 모델: 새 특징이 없으면 기본값(또는 결측 표시)으로 채워 예측\n   (학습 때도 같은 기본값·결측 처리를 넣어 학습-서빙 일관성 유지)\n2. 같은 엔드포인트에 신구 모델 배포 → 트래픽 분할로 새 모델 비율 확대\n3. 클라이언트를 하나씩 수정해 새 특징 전송\n4. 전원 이전 완료 → 구 모델 배포 해제, 필요하면 그때 필수화</code></pre><p>API 버전 관리의 일반 원칙(필드 추가는 optional로, 필수화는 마지막에)과 같습니다.</p>",
  others: {"A": "필수화 + 거부는 수정 안 된 클라이언트를 <b>한꺼번에</b> 멈춥니다. “동시 수정 곤란” 제약에 정면으로 반합니다. 필수화는 이전이 끝난 <b>마지막 단계</b>에서 검토합니다.", "B": "무기한 연기는 모델 개선을 멈출 뿐이고, 클라이언트가 바뀌기를 기다리는 동안 아무 가치도 없습니다.", "C": "신구 모델을 영구히 따로 운영하면 유지보수 부담과 버전 괴리가 쌓입니다. 일시적 공존(같은 엔드포인트 트래픽 분할)은 좋지만 “통합하지 않는다”가 오답 포인트입니다."},
  rules: [["입력 스키마에 특징 추가 + 클라이언트 동시 수정 불가", "<b>누락 시 기본값으로 받아들임(후방 호환) → 클라이언트 순차 수정 → 마지막에 필수화</b>"], ["신구 모델 이전", "같은 엔드포인트에 둘 다 배포 + 트래픽 분할로 단계적 이동 → 구 모델 배포 해제"], ["버그·잘못된 형식의 요청(의도하지 않은 입력)", "서빙 측 입력 검증 + 명시적 오류(3세트 Q33)"], ["즉시 필수화·무기한 연기·영구 이중 운영", "오답"]],
  oneLine: "입력 스키마를 바꿀 때는 새 특징이 빠지면 기본값으로 받아 후방 호환을 지키고, 클라이언트를 순차 수정한 뒤 마지막에 필수화합니다.",
  tip: "3세트 Q33(예상 밖 형식 → 명시적 오류)과 헷갈리지 않기: 그건 <b>잘못된 요청</b>이고, 이번은 <b>계획된 스키마 변경의 이행 기간</b>입니다. “すべてを同時に…困難” → 신구 공존 + 단계적 이전 보기. “必須にし拒否”, “無期限”, “永続的” 같은 극단 표현은 오답 신호."
},
{
  id: 527,
  title: "추론 호출처 무응답으로 앱 전체 정지: 타임아웃 + 연속 실패 시 일시 차단(서킷 브레이커)",
  added: "2026-12-13",
  tags: ["타임아웃", "서킷 브레이커", "재시도", "장애 전파", "Cloud Run", "Agent Platform Inference"],
  mine: "A",
  correct: "A",
  section: "4.2",
  freq: "mid",
  freqNote: "시험 가이드 4.2(서빙 백엔드 확장)의 운영 신뢰성 측면입니다. ML 고유 지식이 아니라 일반 분산 시스템 원칙이라 중간으로 봤습니다. <b>타임아웃 + 서킷 브레이커 + (재시도는 간격·횟수 상한)</b>만 가져가면 됩니다.",
  question: {
    en: "Cloud Run 上のアプリケーションから Agent Platform Inference のオンライン推論を呼び出しています。推論側が応答しなくなった際に、リクエストが滞留してアプリケーション全体が停止する障害が発生しました。最も適した対策はどれですか。",
    ko: "Cloud Run 상의 애플리케이션에서 Agent Platform Inference의 온라인 추론을 호출하고 있습니다. 추론 측이 응답하지 않게 되었을 때 요청이 적체되어 애플리케이션 전체가 정지하는 장애가 발생했습니다. 가장 적합한 대책은 무엇입니까?"
  },
  options: {
    A: { en: "呼び出しにタイムアウトを設定し、連続して失敗した場合は一時的に呼び出しを遮断する", ko: "호출에 타임아웃을 설정하고, 연속으로 실패한 경우에는 일시적으로 호출을 차단한다" },
    B: { en: "呼び出しのタイムアウトを現在の設定値から大幅に延長し、応答が返るまで待機し続けるようにする", ko: "호출 타임아웃을 현재 설정값에서 대폭 연장해, 응답이 돌아올 때까지 계속 대기하도록 한다" },
    C: { en: "失敗した呼び出しを間隔を置かずに無制限に再試行し、成功するまで繰り返す", ko: "실패한 호출을 간격 없이 무제한으로 재시도해, 성공할 때까지 반복한다" },
    D: { en: "アプリケーションのインスタンス数を増やし、滞留に耐えられるようにする", ko: "애플리케이션의 인스턴스 수를 늘려 적체를 견딜 수 있도록 한다" }
  },
  explanation: {
    A: { en: "正解です。応答しない依存先への呼び出しを打ち切り、遮断することで、障害の波及を防げます。", ko: "정답입니다. 응답하지 않는 의존 대상에 대한 호출을 중단하고 차단함으로써 장애 파급을 막을 수 있습니다." },
    B: { en: "待機中のリクエストが積み上がり、アプリケーション全体の停止という現在の問題が悪化します。", ko: "대기 중인 요청이 쌓여, 애플리케이션 전체 정지라는 현재 문제가 악화됩니다." },
    C: { en: "障害中の依存先に負荷が集中し、復旧を妨げるうえ自身の資源も枯渇させます。", ko: "장애 중인 의존 대상에 부하가 집중되어 복구를 방해하는 데다, 자신의 자원도 고갈시킵니다." },
    D: { en: "滞留の速度に対して資源を増やしても追いつかず、根本的な対処になりません。", ko: "적체 속도에 대해 자원을 늘려도 따라잡지 못해, 근본적인 대처가 되지 않습니다." }
  },
  explanationAll: {
    en: "外部サービスへの呼び出しには必ずタイムアウトを設定し、応答が返らない場合は待ち続けずに打ち切ります。さらに、連続して失敗した場合は一定時間その呼び出しを遮断し、代替の応答を返す仕組み（サーキット ブレーカー）を組み合わせると、依存先の障害が自システム全体に波及することを防げます。Cloud Run にはリクエストのタイムアウトの上限があるため、呼び出し側にはそれより短い値を設定します。エンドポイントのレイテンシとエラー率は Cloud Monitoring の指標として取得できるので、遮断の発動と復旧を運用側から把握できるようアラートを設定しておきます。再試行を行う場合も、間隔を空けながら回数の上限を設けます。",
    ko: "외부 서비스 호출에는 반드시 타임아웃을 설정하고, 응답이 돌아오지 않으면 계속 기다리지 말고 중단합니다. 또한 연속으로 실패한 경우에는 일정 시간 그 호출을 차단하고 대체 응답을 돌려주는 구조(서킷 브레이커)를 조합하면, 의존 대상의 장애가 자기 시스템 전체로 파급되는 것을 막을 수 있습니다. Cloud Run에는 요청 타임아웃의 상한이 있으므로, 호출 측에는 그보다 짧은 값을 설정합니다. 엔드포인트의 지연 시간과 오류율은 Cloud Monitoring 지표로 얻을 수 있으므로, 차단의 발동과 복구를 운영 측에서 파악할 수 있도록 알림을 설정해 둡니다. 재시도를 하는 경우에도 간격을 두면서 횟수 상한을 둡니다."
  },
  refs: [],
  keywords: [["応答しなくなった", "의존 대상이 오류도 안 내고 멈춤 → 기다리면 끝이 없음", "A 정답(타임아웃)"], ["リクエストが滞留してアプリケーション全体が停止", "대기 요청이 쌓여 자원 고갈 → 장애 파급(연쇄 장애)", "A 정답 / B·D 오답"], ["連続して失敗した場合は一時的に遮断", "서킷 브레이커: 실패가 이어지면 호출 자체를 멈추고 대체 응답", "A 정답"], ["大幅に延長 / 無制限に再試行", "대기 증가 / 장애 중인 상대에 부하 집중", "B, C 오답"], ["インスタンス数を増やし", "적체 속도를 못 따라감, 근본 대처 아님", "D 오답"]],
  keywordNote: "タイムアウト = 타임아웃, 遮断 = 차단, サーキット ブレーカー = 서킷 브레이커(문제집 표기), 滞留 = 적체, 波及 = 파급, 依存先 = 의존 대상, 打ち切る = 중단하다, 代替の応答 = 대체 응답, 枯渇 = 고갈, 再試行 = 재시도",
  whyWrong: "",
  whyRight: "<p>원인은 <mark>응답 없는 의존 대상을 무한정 기다린 것</mark>입니다. 요청마다 연결·스레드·메모리를 쥔 채 기다리니 Cloud Run 인스턴스의 동시 실행 슬롯이 차고, 추론과 무관한 요청까지 멈춥니다(장애 파급).</p><pre><code>타임아웃     : 응답 없으면 N초에 끊음 (Cloud Run 요청 타임아웃보다 짧게)\n서킷 브레이커: 연속 실패 → 일정 시간 호출 자체를 차단(Open)\n              → 즉시 대체 응답(기본값·캐시·“잠시 후 다시”)\n              → 시간이 지나면 시험 호출(Half-open) → 성공 시 복귀(Closed)\n재시도       : 지수 백오프 + 횟수 상한\n감시         : 엔드포인트 지연·오류율을 Cloud Monitoring 알림</code></pre><p>타임아웃은 <b>요청 하나</b>를 지키고, 서킷 브레이커는 장애 중인 상대를 계속 두드리지 않게 해 <b>시스템 전체와 상대의 복구</b>를 지킵니다.</p>",
  others: {"B": "타임아웃 연장은 대기 요청을 더 오래 붙잡아 적체가 더 빨리 쌓입니다. 현재 장애를 <b>악화</b>시킵니다.", "C": "간격 없는 무제한 재시도는 장애 중인 추론 측에 부하를 몰아 복구를 막고, 자신의 자원도 고갈시킵니다. 재시도는 <b>지수 백오프 + 횟수 상한</b>일 때만 정답(4세트 Q35의 할당량 초과와 같은 원리).", "D": "인스턴스를 늘려도 각 인스턴스가 똑같이 기다리다 막힐 뿐입니다. 상대가 응답하지 않는 한 끝없이 쌓이므로 근본 대처가 아닙니다."},
  rules: [["의존 대상(추론 엔드포인트) 무응답으로 호출 측 전체 정지", "<b>타임아웃 + 서킷 브레이커(연속 실패 시 일시 차단·대체 응답)</b>"], ["재시도", "지수 백오프 + 횟수 상한(간격 없음·무제한은 오답)"], ["타임아웃 값", "호출 측 플랫폼(Cloud Run) 요청 타임아웃보다 짧게"], ["타임아웃 연장·무제한 재시도·인스턴스 증설", "오답(적체 악화·부하 집중·근본 대처 아님)"]],
  oneLine: "응답 없는 추론 호출은 타임아웃으로 끊고, 연속 실패하면 서킷 브레이커로 잠시 차단해 대체 응답을 돌려 장애가 앱 전체로 번지지 않게 합니다.",
  tip: "“滞留”, “全体が停止”, “波及” → 타임아웃 + 차단. “大幅に延長”, “無制限に”, “間隔を置かずに”는 오답 신호. 재시도가 정답 보기에 나오면 반드시 백오프·상한이 붙어 있습니다."
},
{
  id: 528,
  title: "건당 수 분 걸리는 동영상 추론 + 동기 HTTP 타임아웃 빈발: 접수와 처리를 분리(작업 ID 반환 → 나중에 결과 조회)",
  added: "2026-12-13",
  tags: ["비동기 처리", "장시간 추론", "Cloud Run", "Pub/Sub", "배치 추론", "Eventarc"],
  mine: "B",
  correct: "B",
  section: "4.1",
  freq: "high",
  freqNote: "시험 가이드 4.1(배치·온라인 추론 배포, Cloud Run)의 핵심 판단입니다. <b>오래 걸리는 추론 = 동기 응답에서 분리(접수 → ID 반환 → 나중에 조회·완료 통지)</b>, 구현은 Cloud Run 접수 + Pub/Sub + 워커 또는 배치 추론 + Eventarc입니다.",
  question: {
    en: "Cloud Storage に置かれた動画ファイルに対する推論に 1 件あたり数分かかります。クライアントは Cloud Run 上の API へ HTTP リクエストを送って結果を待つ設計ですが、タイムアウトが頻発しています。最も適した設計変更はどれですか。",
    ko: "Cloud Storage에 놓인 동영상 파일에 대한 추론에 1건당 수 분이 걸립니다. 클라이언트는 Cloud Run 상의 API로 HTTP 요청을 보내고 결과를 기다리는 설계인데, 타임아웃이 빈발하고 있습니다. 가장 적합한 설계 변경은 무엇입니까?"
  },
  options: {
    A: { en: "HTTP のタイムアウト値を数分以上に延長し、クライアントが待てるように設定を変更する", ko: "HTTP 타임아웃 값을 수 분 이상으로 연장해, 클라이언트가 기다릴 수 있도록 설정을 변경한다" },
    B: { en: "リクエストの受付と処理を分離し、受付時に識別子を返して結果は後から取得させる", ko: "요청 접수와 처리를 분리하고, 접수 시 식별자를 반환해 결과는 나중에 가져가게 한다" },
    C: { en: "推論に使うマシンを最も高性能なものに変更し、処理時間の短縮を図る", ko: "추론에 쓰는 머신을 가장 고성능인 것으로 바꿔 처리 시간 단축을 꾀한다" },
    D: { en: "動画の一部のフレームだけを処理対象とし、処理時間を数秒に収める", ko: "동영상의 일부 프레임만 처리 대상으로 해, 처리 시간을 수 초 안에 맞춘다" }
  },
  explanation: {
    A: { en: "経路上の中継機器にも制約があり、長時間の接続保持は資源の面でも脆弱な設計です。", ko: "경로상의 중계 기기에도 제약이 있고, 장시간 연결 유지는 자원 면에서도 취약한 설계입니다." },
    B: { en: "正解です。長時間の処理を同期的な応答から切り離すことで、タイムアウトの問題を構造的に解消できます。", ko: "정답입니다. 장시간 처리를 동기적인 응답에서 분리함으로써 타임아웃 문제를 구조적으로 해소할 수 있습니다." },
    C: { en: "処理時間はある程度短縮できますが、数分かかる処理を同期的に待つという構造上の問題は残ります。", ko: "처리 시간은 어느 정도 단축할 수 있지만, 수 분 걸리는 처리를 동기적으로 기다린다는 구조상의 문제는 남습니다." },
    D: { en: "精度を犠牲にする対処であり、要件によっては受け入れられません。", ko: "정확도를 희생하는 대처이며, 요건에 따라서는 받아들일 수 없습니다." }
  },
  explanationAll: {
    en: "処理に長い時間がかかる推論を同期的な HTTP リクエストで扱うと、タイムアウトと接続保持の問題が避けられません。リクエストの受付と実際の処理を分離し、受付時にジョブの識別子を返して、クライアントは後からその識別子で結果を取得する、あるいは完了時に通知を受け取るという非同期の設計にすることで、この問題を構造的に解消できます。Google Cloud では、受付だけを Cloud Run で行って処理の依頼を Pub/Sub のメッセージとして渡し、ワーカーが非同期に処理する構成や、まとまった件数を Agent Platform Inference のバッチ推論として実行し、結果の出力を Eventarc で検知して通知する構成が取れます。",
    ko: "처리에 오랜 시간이 걸리는 추론을 동기적인 HTTP 요청으로 다루면 타임아웃과 연결 유지 문제를 피할 수 없습니다. 요청 접수와 실제 처리를 분리하고, 접수 시 작업 식별자를 반환해 클라이언트가 나중에 그 식별자로 결과를 가져가거나 완료 시 알림을 받는 비동기 설계로 하면 이 문제를 구조적으로 해소할 수 있습니다. Google Cloud에서는 접수만 Cloud Run에서 하고 처리 의뢰를 Pub/Sub 메시지로 넘겨 워커가 비동기로 처리하는 구성이나, 묶음 건수를 Agent Platform Inference의 배치 추론으로 실행하고 결과 출력을 Eventarc로 감지해 알리는 구성을 취할 수 있습니다."
  },
  refs: [],
  keywords: [["1 件あたり数分かかります", "수 분짜리 처리는 동기 HTTP 응답에 맞지 않음", "B 정답의 근거"], ["HTTP リクエストを送って結果を待つ設計", "동기 설계가 문제의 원인 → 구조를 바꿔야 함", "A·C 오답(구조 유지)"], ["受付と処理を分離し、識別子を返して", "비동기 패턴: 접수 즉시 작업 ID 반환 → 나중에 조회 또는 완료 통지", "B 정답"], ["タイムアウト値を延長 / 最も高性能なマシン", "동기 대기 구조가 그대로 남음", "A, C 오답"], ["一部のフレームだけ", "정확도 희생, 요건 위반 가능", "D 오답"]],
  keywordNote: "非同期 = 비동기, 同期的 = 동기적, 受付 = 접수, 識別子 = 식별자(작업 ID), 後から取得 = 나중에 조회, 完了時に通知 = 완료 시 통지, 接続保持 = 연결 유지, 中継機器 = 중계 기기, 構造的に解消 = 구조적으로 해소, ワーカー = 워커",
  whyWrong: "",
  whyRight: "<p>문제는 처리 시간이 아니라 <mark>수 분짜리 처리를 동기 HTTP로 기다리는 구조</mark>입니다. 접수와 처리를 나누면 HTTP 연결은 몇 초 만에 끝납니다.</p><pre><code>클라이언트 → Cloud Run(접수) : 동영상 URI 전송 → 즉시 202 + job_id\n            Cloud Run → Pub/Sub : 처리 의뢰 메시지\n            워커(Cloud Run/GKE) → Agent Platform Inference 호출 → 결과를 GCS/Firestore에 저장\n클라이언트 → GET /jobs/{job_id} 로 조회 (또는 완료 통지: Pub/Sub·Eventarc·웹훅)\n\n묶음 처리면: 배치 추론 실행 → 결과 출력을 Eventarc로 감지 → 통지</code></pre><p>타임아웃·연결 유지 문제가 사라지고, 워커 수로 처리량을 따로 조절할 수 있으며, 실패 시 메시지 재처리도 쉬워집니다.</p>",
  others: {"A": "타임아웃을 늘려도 경로상의 중계 기기(LB·프록시)에 제한이 있고, 수 분간 연결을 붙잡는 설계는 자원 면에서 취약합니다. 5세트 Q27처럼 <b>연장은 대기 적체를 키우는</b> 방향입니다.", "C": "고성능 머신으로 다소 빨라져도 “수 분짜리 처리를 동기로 기다린다”는 구조 문제는 남습니다.", "D": "일부 프레임만 처리하면 정확도를 희생합니다. 요건 변경이므로 기술 대책이 아닙니다."},
  rules: [["추론이 수 분 이상 + 동기 HTTP 타임아웃", "<b>접수·처리 분리(비동기): 작업 ID 반환 → 나중에 조회 또는 완료 통지</b>"], ["구현(건별)", "Cloud Run 접수 + Pub/Sub + 워커 → 결과 저장"], ["구현(묶음)", "Agent Platform 배치 추론 + 결과 출력을 Eventarc로 감지·통지"], ["타임아웃 연장·고성능 머신·입력 축소", "오답(구조 유지 또는 정확도 희생)"]],
  oneLine: "수 분 걸리는 추론은 동기 HTTP로 기다리지 말고, 접수 시 작업 ID를 돌려준 뒤 Pub/Sub 워커나 배치 추론으로 비동기 처리해 나중에 결과를 조회·통지합니다.",
  tip: "“数分かかる” + “結果を待つ設計” + “タイムアウト” → 비동기(접수·처리 분리). 5세트 Q27(무응답 → 타임아웃·차단)과 짝: 상대가 <b>고장</b>이면 끊고, 처리가 원래 <b>오래 걸리면</b> 비동기로. 어느 쪽이든 “타임아웃 연장”은 오답."
},
{
  id: 529,
  title: "12 GB 커스텀 컨테이너로 레플리카 기동 지연: 불필요한 의존성·빌드 도구 제거(다단계 빌드)로 이미지 최소화",
  added: "2026-12-13",
  tags: ["커스텀 컨테이너", "이미지 크기", "다단계 빌드", "기동 시간", "Artifact Registry", "Cloud Build"],
  mine: "C",
  correct: "C",
  section: "4.1",
  freq: "mid",
  freqNote: "시험 가이드 4.1(커스텀 컨테이너 패키징·서빙)의 세부 설정입니다. <b>기동 시간 ∝ 이미지 pull·전개 시간 → 다단계 빌드로 최소화, 모델은 GCS에서 로드, Artifact Registry는 엔드포인트와 같은 리전</b>만 가져가면 됩니다.",
  question: {
    en: "Artifact Registry に格納した推論用のカスタム コンテナ イメージが 12 GB あり、Agent Platform Endpoints で新しいレプリカの起動に時間がかかっています。起動時間を短縮する対策として最も適切なものはどれですか。",
    ko: "Artifact Registry에 저장한 추론용 커스텀 컨테이너 이미지가 12 GB이고, Agent Platform Endpoints에서 새 레플리카 기동에 시간이 걸리고 있습니다. 기동 시간을 단축하는 대책으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "イメージのサイズはそのままに、レプリカの最大数を引き上げて対応する", ko: "이미지 크기는 그대로 두고, 레플리카 최대 수를 올려 대응한다" },
    B: { en: "モデルの成果物をイメージに含めず、代わりに依存ライブラリと開発用ツールをすべて追加で同梱する", ko: "모델 산출물을 이미지에 넣지 않고, 대신 의존 라이브러리와 개발용 도구를 모두 추가로 동봉한다" },
    C: { en: "不要な依存関係やビルド用のツールを除き、実行に必要な最小限の内容にイメージを削減する", ko: "불필요한 의존성과 빌드용 도구를 제외하고, 실행에 필요한 최소한의 내용으로 이미지를 줄인다" },
    D: { en: "コンテナのマシンタイプを最も高性能なものに変更し、展開処理を高速化する", ko: "컨테이너의 머신 유형을 가장 고성능인 것으로 바꿔 전개 처리를 고속화한다" }
  },
  explanation: {
    A: { en: "起動するレプリカが増えるだけで、1 台あたりの起動時間は変わりません。", ko: "기동하는 레플리카가 늘어날 뿐, 1대당 기동 시간은 바뀌지 않습니다." },
    B: { en: "イメージのサイズがさらに増える方向であり、起動時間は悪化します。", ko: "이미지 크기가 더 커지는 방향이라 기동 시간은 악화됩니다." },
    C: { en: "正解です。イメージの取得と展開にかかる時間はサイズに比例するため、削減が最も直接的に効きます。", ko: "정답입니다. 이미지 취득과 전개에 걸리는 시간은 크기에 비례하므로, 줄이는 것이 가장 직접적으로 효과가 있습니다." },
    D: { en: "多少の改善はあり得ますが、根本にあるイメージのサイズに手を付けないため効果は限定的です。", ko: "다소 개선은 있을 수 있지만, 근본인 이미지 크기에 손대지 않으므로 효과는 한정적입니다." }
  },
  explanationAll: {
    en: "コンテナの起動時間は、イメージの取得と展開にかかる時間に強く影響されます。ビルドに使ったツールチェーン、キャッシュ、開発用のライブラリといった実行時に不要なものを取り除き、多段ビルドで実行に必要な内容だけを最終イメージに含めることで、サイズを大幅に削減できます。Google Cloud では、この多段ビルドを Cloud Build で実行し、Artifact Registry のリポジトリをエンドポイントと同じリージョンに配置して取得を速くでき、モデルの成果物は Cloud Storage から読み込む構成にしてイメージから外せます。",
    ko: "컨테이너 기동 시간은 이미지 취득과 전개에 걸리는 시간에 크게 영향을 받습니다. 빌드에 쓴 툴체인, 캐시, 개발용 라이브러리처럼 실행 시 불필요한 것을 제거하고, 다단계 빌드로 실행에 필요한 내용만 최종 이미지에 넣으면 크기를 대폭 줄일 수 있습니다. Google Cloud에서는 이 다단계 빌드를 Cloud Build로 실행하고, Artifact Registry 저장소를 엔드포인트와 같은 리전에 두어 취득을 빠르게 할 수 있으며, 모델 산출물은 Cloud Storage에서 읽어 오는 구성으로 해 이미지에서 뺄 수 있습니다."
  },
  refs: [],
  keywords: [["イメージが 12 GB", "큰 이미지 = pull·전개가 느림 → 기동 지연의 원인", "C 정답의 근거"], ["新しいレプリカの起動に時間", "1대당 기동 시간 문제(대수 문제 아님)", "A 오답"], ["実行に必要な最小限の内容に削減", "다단계 빌드로 빌드 도구·캐시·개발 라이브러리 제거", "C 정답"], ["開発用ツールをすべて追加で同梱", "이미지가 더 커짐", "B 오답"], ["最も高性能なマシンタイプ", "크기라는 근본 원인은 그대로, 효과 한정", "D 오답"]],
  keywordNote: "多段ビルド = 다단계 빌드(multi-stage build), 取得と展開 = 취득(pull)·전개, ツールチェーン = 툴체인, 同梱 = 동봉, 成果物 = 산출물(아티팩트), 実行時に不要 = 실행 시 불필요, 最終イメージ = 최종 이미지",
  whyWrong: "",
  whyRight: "<p>레플리카 기동 = <mark>이미지 pull + 압축 해제(전개) + 컨테이너 시작 + 모델 로드</mark>. 12 GB 이미지는 앞 두 단계가 크기에 비례해 느립니다. 근본 대책은 크기를 줄이는 것입니다.</p><pre><code># 다단계 빌드 (Cloud Build로 실행)\nFROM python:3.11 AS build          # 컴파일러·빌드 도구·캐시 포함\nRUN pip wheel -w /wheels -r requirements.txt\n\nFROM python:3.11-slim              # 최종 이미지: 실행에 필요한 것만\nCOPY --from=build /wheels /wheels\nRUN pip install --no-cache-dir /wheels/* && rm -rf /wheels\nCOPY app/ /app\n# 모델 산출물은 이미지에 넣지 않고 GCS(AIP_STORAGE_URI)에서 로드</code></pre><p>추가 대책: Artifact Registry 저장소를 <b>엔드포인트와 같은 리전</b>에 둬 pull을 빠르게 합니다. 급증 대비라면 2세트 Q31처럼 최소 레플리카를 미리 올려 두는 것도 함께 씁니다.</p>",
  others: {"A": "최대 레플리카를 올리면 기동하는 대수가 늘 뿐, <b>1대당 기동 시간</b>은 그대로입니다. 최대 수는 상한일 뿐입니다.", "B": "모델을 빼는 건 좋은 방향이지만, 대신 개발 도구·의존성을 전부 넣으면 이미지가 더 커져 기동이 악화됩니다.", "D": "머신 성능으로 전개가 다소 빨라질 수 있어도 원인인 이미지 크기는 그대로라 효과가 한정적입니다."},
  rules: [["커스텀 컨테이너 이미지가 커서 레플리카 기동 지연", "<b>다단계 빌드로 실행에 필요한 것만 남겨 이미지 최소화</b>(빌드 도구·캐시·개발 라이브러리 제거)"], ["모델 산출물", "이미지에서 빼고 GCS에서 로드"], ["pull 고속화", "Artifact Registry를 엔드포인트와 같은 리전에"], ["최대 레플리카↑·고성능 머신·도구 추가 동봉", "오답(1대당 시간 그대로·효과 한정·악화)"]],
  oneLine: "레플리카 기동 지연이 큰 이미지 때문이면 다단계 빌드로 빌드 도구·불필요 의존성을 빼 이미지를 최소화하고, 모델은 GCS에서 읽고, 저장소는 같은 리전에 둡니다.",
  tip: "기동 지연의 원인별 대책: 이미지 크기 → 이미지 축소(이번), 급증 시 스케일 아웃 대기 → 최소 레플리카 사전 확보(2세트 Q31), 첫 요청만 느림 → 워밍업 요청(4세트 Q27). “最大数を引き上げ”는 어느 경우든 오답."
},
{
  id: 530,
  title: "단계적 롤아웃에서 주요 지표(클릭률)만으로 부족: 악화되면 안 되는 지표(가드레일)와 허용 범위를 미리 정하고 이탈 시 자동 롤백",
  added: "2026-12-13",
  tags: ["단계적 롤아웃", "가드레일 지표", "트래픽 분할", "자동 롤백", "Cloud Monitoring", "알림 정책"],
  mine: "D",
  correct: "D",
  section: "4.1",
  freq: "high",
  freqNote: "시험 가이드 4.1(롤아웃 전략: A/B·카나리)의 핵심입니다. <b>주요 지표 + 가드레일 지표(지연·오류율·다른 사업 지표)의 허용 범위를 사전 정의 → 이탈 시 트래픽 배분 자동 복귀</b>를 가져가면 됩니다.",
  question: {
    en: "Agent Platform Endpoints のトラフィック分割を使って、新しいモデルを段階的にロールアウトします。主要な指標であるクリック率が改善しているかを見ますが、それだけでは判断が不十分だと指摘されました。あわせて監視すべき指標の考え方として最も適切なものはどれですか。",
    ko: "Agent Platform Endpoints의 트래픽 분할을 사용해 새 모델을 단계적으로 롤아웃합니다. 주요 지표인 클릭률이 개선되는지를 보지만, 그것만으로는 판단이 불충분하다는 지적을 받았습니다. 함께 감시해야 할 지표에 대한 사고방식으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "主要な指標が改善していれば他の指標は考慮せず、そのまま全体へ展開する", ko: "주요 지표가 개선되고 있으면 다른 지표는 고려하지 않고 그대로 전체로 전개한다" },
    B: { en: "すべての指標が改善するまで、ロールアウトを保留して待機を続ける", ko: "모든 지표가 개선될 때까지 롤아웃을 보류하고 계속 대기한다" },
    C: { en: "指標の監視はロールアウトの完了後にまとめて実施し、その結果で継続を判断する", ko: "지표 감시는 롤아웃 완료 후 한꺼번에 실시하고, 그 결과로 계속 여부를 판단한다" },
    D: { en: "悪化してはならない指標と許容範囲を事前に定め、範囲を逸脱したら自動的に切り戻す", ko: "악화되어서는 안 되는 지표와 허용 범위를 사전에 정하고, 범위를 벗어나면 자동으로 롤백한다" }
  },
  explanation: {
    A: { en: "レイテンシやエラー率、他の事業指標の悪化を見落とし、全体としては損失になる可能性があります。", ko: "지연 시간이나 오류율, 다른 사업 지표의 악화를 놓쳐 전체적으로는 손실이 될 가능성이 있습니다." },
    B: { en: "あらゆる指標が同時に改善することは稀であり、この基準では改善を本番に反映できません。", ko: "모든 지표가 동시에 개선되는 일은 드물어, 이 기준으로는 개선을 프로덕션에 반영할 수 없습니다." },
    C: { en: "問題があった場合に全ユーザーが影響を受けた後の対応となり、段階的なロールアウトの意味が失われます。", ko: "문제가 있을 경우 모든 사용자가 영향을 받은 뒤의 대응이 되어, 단계적 롤아웃의 의미가 사라집니다." },
    D: { en: "正解です。指標ごとに悪化の向きが異なるため、許容範囲として定義したうえで逸脱を検知する仕組みが必要です。", ko: "정답입니다. 지표마다 악화의 방향이 다르므로, 허용 범위로 정의한 뒤 이탈을 감지하는 구조가 필요합니다." }
  },
  explanationAll: {
    en: "段階的なロールアウトでは、改善を狙う主要な指標と並行して、悪化してはならない指標とその許容範囲をあらかじめ定めます。推論のレイテンシ、エラー率、他の事業指標などが該当し、レイテンシやエラー率であれば上限を超えた場合、成功率のような指標であれば下限を割った場合に、自動的に切り戻す仕組みを用意します。Google Cloud では、エンドポイントのレイテンシとエラー率を Cloud Monitoring の指標として、事業指標を BigQuery の集計として取得し、アラート ポリシーの発報を起点に Endpoints のトラフィック配分を元へ戻す運用が組めます。主要指標だけを見ていると、その改善が別の面での損失によって相殺されている状況を見逃します。",
    ko: "단계적 롤아웃에서는 개선을 노리는 주요 지표와 병행해, 악화되어서는 안 되는 지표와 그 허용 범위를 미리 정합니다. 추론 지연 시간, 오류율, 다른 사업 지표 등이 해당하며, 지연 시간이나 오류율이면 상한을 넘은 경우, 성공률 같은 지표면 하한을 밑돈 경우에 자동으로 롤백하는 구조를 마련합니다. Google Cloud에서는 엔드포인트의 지연 시간과 오류율을 Cloud Monitoring 지표로, 사업 지표를 BigQuery 집계로 얻고, 알림 정책 발보를 기점으로 Endpoints의 트래픽 배분을 원래대로 되돌리는 운영을 구성할 수 있습니다. 주요 지표만 보면 그 개선이 다른 면의 손실로 상쇄되고 있는 상황을 놓칩니다."
  },
  refs: [],
  keywords: [["それだけでは判断が不十分", "주요 지표 하나로는 부작용(다른 면의 손실)을 못 봄", "A 오답의 근거"], ["悪化してはならない指標と許容範囲", "가드레일 지표(지연·오류율·다른 사업 지표) + 상한·하한", "D 정답"], ["逸脱したら自動的に切り戻す", "알림 정책 → 트래픽 배분 복귀(자동 롤백)", "D 정답"], ["すべての指標が改善するまで", "동시 개선은 드묾 → 영원히 반영 못 함", "B 오답"], ["ロールアウトの完了後にまとめて", "전원 영향 후 대응 → 단계적 롤아웃 의미 상실", "C 오답"]],
  keywordNote: "悪化してはならない指標 = 악화되면 안 되는 지표(가드레일 지표), 許容範囲 = 허용 범위, 逸脱 = 이탈, 切り戻す = 롤백하다, 上限を超えた / 下限を割った = 상한 초과 / 하한 미달, アラート ポリシー = 알림 정책, 発報 = 발보(알림 발생), 相殺 = 상쇄, 主要な指標 = 주요 지표",
  whyWrong: "",
  whyRight: "<p>주요 지표(클릭률)가 좋아져도 <mark>다른 면의 손실로 상쇄</mark>될 수 있습니다(지연↑로 이탈, 오류↑, 구매율·매출↓ 등). 그래서 단계적 롤아웃 전에 <b>가드레일 지표와 허용 범위</b>를 정해 두고 자동으로 지킵니다.</p><pre><code>주요 지표    : 클릭률            → 개선 목표\n가드레일 지표 : p95 지연 ≤ 200ms   (상한: 넘으면 롤백)\n              오류율   ≤ 0.5%    (상한)\n              구매 전환율 ≥ 기준-2% (하한: 밑돌면 롤백)\n\nCloud Monitoring(지연·오류율) + BigQuery 집계(사업 지표)\n → 알림 정책 발보 → 트래픽 배분을 구 모델 100%로 복귀(자동)</code></pre><p>지표마다 악화 방향이 다르므로(지연은 위, 성공률은 아래) “범위”로 정의하는 것이 포인트입니다.</p>",
  others: {"A": "주요 지표만 보고 전체 전개하면 지연·오류율·다른 사업 지표 악화를 놓쳐 전체로는 손실이 될 수 있습니다.", "B": "모든 지표가 동시에 개선되는 일은 드뭅니다. “개선”이 아니라 “허용 범위 안이면 OK”로 정해야 반영할 수 있습니다.", "C": "완료 후 감시는 이미 전원이 영향을 받은 뒤입니다. 단계마다 감시해야 단계적 롤아웃의 의미가 있습니다."},
  rules: [["단계적 롤아웃 판단 지표", "<b>주요 지표 + 가드레일 지표(지연·오류율·다른 사업 지표)의 허용 범위를 사전 정의</b>"], ["허용 범위 이탈", "알림 정책 기점으로 트래픽 배분 자동 복귀(롤백)"], ["주요 지표만·모든 지표 개선 대기·완료 후 감시", "오답"]],
  oneLine: "단계적 롤아웃은 주요 지표와 함께 악화되면 안 되는 가드레일 지표의 허용 범위를 미리 정하고, 벗어나면 알림을 기점으로 트래픽 배분을 자동 복귀합니다.",
  tip: "“それだけでは不十分” → 가드레일 지표. 5세트 Q25와 같은 구도(“측정 기준을 미리 정하고 그에 따라 행동”). “すべての指標が改善するまで”처럼 <b>すべて</b>가 붙은 보기는 또 오답."
},
{
  id: 531,
  title: "외부 파트너가 추론 엔드포인트 호출: 파트너별 서비스 계정 + 필요한 권한만 부여(식별·개별 취소)",
  added: "2026-12-13",
  tags: ["서비스 계정", "최소 권한", "외부 파트너", "엔드포인트 인증", "IAM"],
  mine: "A",
  correct: "A",
  section: "4.2",
  freq: "high",
  freqNote: "시험 가이드 4.2(공개·비공개 엔드포인트 배포)의 접근 제어입니다. <b>호출자별 독립 서비스 계정 + 최소 권한(예: <code>aiplatform.endpoints.predict</code>만) → 식별·감사·개별 취소</b>는 IAM 기본 원칙이라 자주 나옵니다.",
  question: {
    en: "社外のパートナー企業が、自社の推論エンドポイントを利用します。呼び出し元を識別し、権限を制御する方法として最も適切なものはどれですか。",
    ko: "사외 파트너 기업이 자사의 추론 엔드포인트를 이용합니다. 호출자를 식별하고 권한을 제어하는 방법으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "パートナーごとにサービス アカウントを用意し、必要な権限のみを付与して認証させる", ko: "파트너마다 서비스 계정을 준비하고, 필요한 권한만 부여해 인증하게 한다" },
    B: { en: "全パートナーで共通の API キーを 1 つ発行し、それを配布して利用してもらう", ko: "모든 파트너 공통의 API 키를 1개 발급하고, 그것을 배포해 이용하게 한다" },
    C: { en: "エンドポイントを認証なしで公開し、呼び出し元の IP アドレスのみで制限する", ko: "엔드포인트를 인증 없이 공개하고, 호출자의 IP 주소로만 제한한다" },
    D: { en: "自社の管理者アカウントの認証情報をパートナーへ共有して利用してもらう", ko: "자사 관리자 계정의 인증 정보를 파트너에게 공유해 이용하게 한다" }
  },
  explanation: {
    A: { en: "正解です。呼び出し元を個別に識別でき、権限の付与と取り消しをパートナー単位で管理できます。", ko: "정답입니다. 호출자를 개별적으로 식별할 수 있고, 권한 부여와 취소를 파트너 단위로 관리할 수 있습니다." },
    B: { en: "呼び出し元を識別できず、1 社への対応のために全パートナーのキーを更新する必要が生じます。", ko: "호출자를 식별할 수 없고, 1개 회사에 대응하기 위해 모든 파트너의 키를 갱신해야 하는 일이 생깁니다." },
    C: { en: "IP は偽装や変更が起こりうるうえ、認証がないため呼び出し元の身元を保証できません。", ko: "IP는 위장이나 변경이 일어날 수 있는 데다, 인증이 없으므로 호출자의 신원을 보증할 수 없습니다." },
    D: { en: "強力な権限を外部に渡すことになり、セキュリティ上受け入れられません。", ko: "강력한 권한을 외부에 넘기게 되어 보안상 받아들일 수 없습니다." }
  },
  explanationAll: {
    en: "外部からの利用では、呼び出し元ごとに独立したサービス アカウントを用意し、最小限の権限を付与するのが原則です。パートナーごとにサービス アカウントを分ければ、誰がどれだけ呼び出したかを識別でき、問題が起きた際にはそのパートナーの権限だけを取り消せます。共通のキーの配布は識別と失効の粒度を失い、IP のみの制限や管理者権限の共有は認証の観点で不十分です。",
    ko: "외부에서의 이용에서는 호출자마다 독립된 서비스 계정을 준비하고 최소한의 권한을 부여하는 것이 원칙입니다. 파트너마다 서비스 계정을 나누면 누가 얼마나 호출했는지 식별할 수 있고, 문제가 생겼을 때 그 파트너의 권한만 취소할 수 있습니다. 공통 키 배포는 식별과 실효(폐기)의 세밀함을 잃고, IP만의 제한이나 관리자 권한 공유는 인증 관점에서 불충분합니다."
  },
  refs: [],
  keywords: [["呼び出し元を識別し", "누가 호출했는지 구분 → 호출자별 신원 필요", "A 정답 / B 오답"], ["パートナーごとにサービス アカウント", "파트너 단위 식별·감사·권한 취소", "A 정답"], ["必要な権限のみ", "최소 권한(예측 호출만)", "A 정답"], ["共通の API キー", "식별 불가 + 한 곳 문제로 전원 키 교체", "B 오답"], ["認証なし / IP のみ / 管理者アカウント共有", "신원 보증 없음 / 과잉 권한 유출", "C, D 오답"]],
  keywordNote: "呼び出し元 = 호출자, 識別 = 식별, サービス アカウント = 서비스 계정, 最小限の権限 = 최소 권한, 取り消し = 취소, 失効 = 실효(폐기), 粒度 = 세밀함(단위), 偽装 = 위장, 認証情報 = 인증 정보, 社外 = 사외",
  whyWrong: "",
  whyRight: "<p>요구는 <mark>호출자 식별 + 권한 제어</mark>입니다. 둘 다 만족하려면 호출자마다 <b>독립된 신원</b>이 있어야 합니다.</p><pre><code>파트너 A → sa-partner-a@…  ┐  역할: 예측 호출만(aiplatform.endpoints.predict)\n파트너 B → sa-partner-b@…  ┘  대상: 해당 엔드포인트로 한정\n\n· 감사 로그에 서비스 계정별 호출 기록 → 누가 얼마나 불렀는지\n· 파트너 B 문제 → B의 권한만 제거, A는 영향 없음</code></pre><p>외부 측 인증은 가능하면 키 파일 배포보다 Workload Identity 제휴(파트너 IdP 토큰 교환)를 쓰면 장기 키도 줄일 수 있습니다.</p>",
  others: {"B": "공통 API 키 1개는 누가 호출했는지 구분할 수 없고, 한 회사 때문에 키를 폐기하면 전 파트너가 영향을 받습니다(실효 단위가 거침).", "C": "인증 없이 IP로만 제한하면 신원을 보증할 수 없습니다(IP 위장·변경). IP 제한은 인증에 <b>더하는</b> 보조 수단입니다.", "D": "관리자 자격 증명 공유는 강력한 권한을 외부에 넘기는 것이라 논외입니다. 식별도 안 됩니다."},
  rules: [["외부 호출자 식별 + 권한 제어", "<b>호출자(파트너)별 서비스 계정 + 필요한 권한만</b>"], ["문제 발생 시", "해당 파트너 서비스 계정 권한만 취소"], ["공통 API 키·인증 없이 IP 제한·관리자 계정 공유", "오답(식별 불가·신원 보증 없음·과잉 권한)"]],
  oneLine: "외부 파트너가 엔드포인트를 호출하면 파트너마다 서비스 계정을 만들고 예측 호출에 필요한 권한만 줘서, 호출자 식별과 파트너 단위 권한 취소를 가능하게 합니다.",
  tip: "“識別” + “権限を制御” → 호출자별 신원(서비스 계정) + 최소 권한. 2세트 Q27(엔드포인트 호출 권한 = 최소 권한 역할)과 같은 원리. 공통 키·관리자 공유는 시험에서 항상 오답."
},
{
  id: 532,
  title: "추론 시 Feature Store 일시 장애로 특징 조회 불가: 기본값·폴백 경로를 사전에 정하고, 축퇴 운전임을 기록·감시",
  added: "2026-12-13",
  guess: true,
  tags: ["Feature Store", "폴백", "축퇴 운전", "기본값", "감시", "장애 대비"],
  mine: "D",
  correct: "D",
  section: "4.2",
  freq: "mid",
  freqNote: "시험 가이드 4.2(Feature Store로 특징 서빙)의 장애 설계입니다. <b>조회 실패 시 기본값(학습 때와 같은 값)·최근 캐시값·해당 특징 없는 간이 모델로 폴백 + 축퇴 운전 기록·감시</b>만 가져가면 됩니다.",
  question: {
    en: "推論時に Feature Store から取得するはずの特徴量が、障害により一時的に取得できなくなりました。この状況に備えた設計として最も適切なものはどれですか。",
    ko: "추론 시 Feature Store에서 가져와야 할 특징이 장애로 인해 일시적으로 가져올 수 없게 되었습니다. 이 상황에 대비한 설계로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "取得できない場合は特徴量を 0 として扱い、通常どおり予測を返して記録も残さない", ko: "가져올 수 없는 경우 특징을 0으로 취급하고, 평소대로 예측을 반환하며 기록도 남기지 않는다" },
    B: { en: "取得できない場合はエラーを返さず、直前の別のユーザーの特徴量で代用する", ko: "가져올 수 없는 경우 오류를 반환하지 않고, 직전의 다른 사용자의 특징으로 대용한다" },
    C: { en: "取得できない場合に備え、全ユーザーの特徴量をアプリケーションのメモリに常時保持する", ko: "가져올 수 없는 경우에 대비해, 모든 사용자의 특징을 애플리케이션 메모리에 항상 보관한다" },
    D: { en: "取得できない場合の既定値やフォールバックの経路を定め、その旨を記録して監視する", ko: "가져올 수 없는 경우의 기본값이나 폴백 경로를 정하고, 그 사실을 기록해 감시한다" }
  },
  explanation: {
    A: { en: "0 が意味を持つ特徴量では誤った予測になり、記録がないため問題の発生に誰も気づけません。", ko: "0이 의미를 갖는 특징에서는 잘못된 예측이 되고, 기록이 없으므로 문제 발생을 아무도 알아차리지 못합니다." },
    B: { en: "無関係な利用者のデータを使うことになり、予測が誤るうえプライバシー上も問題があります。", ko: "무관한 이용자의 데이터를 쓰게 되어 예측이 틀리는 데다 프라이버시상으로도 문제가 있습니다." },
    C: { en: "利用者が増えるとメモリに収まらず、鮮度の高い特徴量を反映できないという別の問題も生じます。", ko: "이용자가 늘면 메모리에 들어가지 않고, 신선도 높은 특징을 반영할 수 없다는 다른 문제도 생깁니다." },
    D: { en: "正解です。サービスを完全に停止させずに縮退運転を続けつつ、発生を検知して対処できます。", ko: "정답입니다. 서비스를 완전히 정지시키지 않고 축퇴 운전을 계속하면서, 발생을 감지해 대처할 수 있습니다." }
  },
  explanationAll: {
    en: "依存先の一時的な障害に備え、特徴量が取得できない場合の挙動をあらかじめ設計します。学習時に用いた既定値の使用、直近のキャッシュ値の利用、あるいは該当の特徴量を使わない簡易なモデルへの切り替えといった選択肢があり、いずれの場合も縮退運転であることを記録して監視します。記録がないと、誤った予測が返り続けていることに誰も気づけません。",
    ko: "의존 대상의 일시적인 장애에 대비해, 특징을 가져올 수 없는 경우의 동작을 미리 설계합니다. 학습 시 사용한 기본값 사용, 최근 캐시값 이용, 또는 해당 특징을 쓰지 않는 간이 모델로 전환 같은 선택지가 있으며, 어느 경우든 축퇴 운전임을 기록해 감시합니다. 기록이 없으면 잘못된 예측이 계속 반환되고 있다는 것을 아무도 알아차리지 못합니다."
  },
  refs: [],
  keywords: [["一時的に取得できなくなりました", "의존 대상(Feature Store)의 일시 장애 → 멈추지 않고 버틸 설계 필요", "D 정답의 근거"], ["既定値やフォールバックの経路", "학습 때의 기본값·최근 캐시값·해당 특징 없는 간이 모델", "D 정답"], ["その旨を記録して監視", "축퇴 운전 중임을 알 수 있게 → 감지·대처", "D 정답 / A 오답"], ["0 として扱い…記録も残さない", "0이 의미 있는 값이면 오예측 + 아무도 모름", "A 오답"], ["別のユーザーの特徴量 / 全ユーザーをメモリに常時保持", "오예측·프라이버시 / 메모리 초과·신선도 저하", "B, C 오답"]],
  keywordNote: "縮退運転 = 축퇴 운전(기능을 줄여 계속 운영, degraded mode), フォールバック = 폴백, 既定値 = 기본값, 直近のキャッシュ値 = 최근 캐시값, 簡易なモデル = 간이 모델, 依存先 = 의존 대상, 鮮度 = 신선도, 挙動 = 동작",
  whyWrong: "",
  whyRight: "<p>의존 대상이 잠시 멈춰도 <b>서비스는 계속</b>, 다만 <b>품질이 떨어진 상태임을 알 수 있게</b> 하는 것이 축퇴 운전(graceful degradation)입니다.</p><pre><code>Feature Store 조회 실패 시 폴백 순서(예)\n 1. 최근 캐시값(짧은 TTL) 사용\n 2. 학습 때와 같은 기본값·결측 처리\n 3. 해당 특징을 쓰지 않는 간이 모델로 전환\n공통: degraded=true 로그·지표 → Cloud Monitoring 알림</code></pre><p>기본값은 <mark>학습 때 결측을 처리한 방식과 같아야</mark> 학습-서빙 스큐가 생기지 않습니다(5세트 Q26의 “누락 시 기본값”과 같은 원리).</p>",
  others: {"A": "아무 생각 없이 0을 넣으면 0이 의미 있는 특징(잔액·횟수 등)에서 틀린 예측이 됩니다. 게다가 <b>기록을 안 남겨</b> 아무도 문제를 모릅니다. 기본값 자체보다 “무기록”이 결정적 오답 포인트입니다.", "B": "다른 사용자의 특징을 쓰면 예측이 틀리고 프라이버시 문제도 생깁니다.", "C": "전 사용자 특징을 앱 메모리에 상주시키면 규모가 커질 때 들어가지 않고, 최신 특징을 반영하지 못합니다. 소량·짧은 TTL 캐시는 폴백 수단 중 하나지만 “전원·상시”는 과함."},
  rules: [["추론 시 Feature Store 일시 장애", "<b>기본값·최근 캐시·간이 모델로 폴백 + 축퇴 운전 기록·감시</b>"], ["기본값", "학습 때와 같은 결측 처리값(스큐 방지)"], ["0으로 무기록·다른 사용자 특징·전원 메모리 상주", "오답(은폐·프라이버시·확장 불가)"]],
  oneLine: "Feature Store 조회가 일시적으로 실패하면 미리 정한 기본값·캐시·간이 모델로 폴백해 서비스를 이어 가고, 축퇴 운전임을 기록·감시해 알아차릴 수 있게 합니다.",
  tip: "의존 대상 장애 3종: 추론 무응답 → 타임아웃·차단(5세트 Q27), 특징 조회 실패 → 폴백 + 기록(이번), 클라이언트가 새 특징 미전송 → 기본값으로 수용(5세트 Q26). 보기에 “記録も残さない”처럼 <b>감지 수단이 없는</b> 것은 오답."
},
{
  id: 533,
  title: "Model Registry에 3년치 수백 버전 누적: 배포 상황·보존 요건으로 보존 정책을 정하고 대상 외 버전을 단계적으로 정리",
  added: "2026-12-13",
  tags: ["Model Registry", "모델 수명 주기", "보존 정책", "별칭", "감사", "롤백"],
  mine: "B",
  correct: "B",
  section: "4.1",
  freq: "high",
  freqNote: "시험 가이드 4.1(Model Registry에서 모델 정리·버전 관리)에 이름이 직접 나옵니다. <b>보존 기준 먼저(현역 배포·직전 롤백 대상·감사/규제 보존) → 나머지 단계적 정리, 별칭·라벨로 역할 표시</b>가 핵심입니다.",
  question: {
    en: "Model Registry に 3 年分・数百のモデル バージョンが蓄積し、どれが現役でどれが不要か分からなくなっています。整理の方針として最も適切なものはどれですか。",
    ko: "Model Registry에 3년치·수백 개의 모델 버전이 쌓여, 어느 것이 현역이고 어느 것이 불필요한지 알 수 없게 되었습니다. 정리 방침으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "作成日が古い順に一定数を機械的に削除し、登録数を目標値まで減らす", ko: "생성일이 오래된 순으로 일정 수를 기계적으로 삭제해, 등록 수를 목표치까지 줄인다" },
    B: { en: "デプロイ状況と保持要件から保持ポリシーを定め、対象外のバージョンを段階的に整理する", ko: "배포 상황과 보존 요건으로 보존 정책을 정하고, 대상 외 버전을 단계적으로 정리한다" },
    C: { en: "すべてのバージョンを永久に保持し、整理は一切行わない方針とする", ko: "모든 버전을 영구히 보존하고, 정리는 일절 하지 않는 방침으로 한다" },
    D: { en: "最新の 1 バージョンだけを残し、それ以外のバージョンはすべて削除する", ko: "최신 1개 버전만 남기고, 그 외 버전은 모두 삭제한다" }
  },
  explanation: {
    A: { en: "監査で必要なバージョンや、まだ稼働しているモデルを削除してしまう危険があります。", ko: "감사에 필요한 버전이나 아직 가동 중인 모델을 삭제해 버릴 위험이 있습니다." },
    B: { en: "正解です。何を残すべきかの基準を先に定めることで、必要な資産を守りながら安全に整理できます。", ko: "정답입니다. 무엇을 남겨야 하는지의 기준을 먼저 정함으로써, 필요한 자산을 지키면서 안전하게 정리할 수 있습니다." },
    C: { en: "管理の複雑さとストレージ費用が増え続け、現役のバージョンの特定も困難なままです。", ko: "관리의 복잡함과 스토리지 비용이 계속 늘고, 현역 버전의 특정도 어려운 채로 남습니다." },
    D: { en: "切り戻し先を失い、監査で過去のバージョンの提出を求められた際にも対応できません。", ko: "롤백 대상을 잃고, 감사에서 과거 버전 제출을 요구받았을 때도 대응할 수 없습니다." }
  },
  explanationAll: {
    en: "モデルのライフサイクル管理では、まず保持の基準を定めます。現在デプロイされているバージョン、その切り戻し先となる直前のバージョン、監査や規制で保持が求められるバージョンは残し、それ以外を整理の対象とします。エイリアスやラベルで役割を明示しておくと判断が容易になります。作成日だけを基準にした機械的な削除は、必要な資産を失う危険があります。",
    ko: "모델 수명 주기 관리에서는 먼저 보존 기준을 정합니다. 현재 배포되어 있는 버전, 그 롤백 대상이 되는 직전 버전, 감사나 규제로 보존이 요구되는 버전은 남기고, 그 외를 정리 대상으로 합니다. 별칭이나 라벨로 역할을 명시해 두면 판단이 쉬워집니다. 생성일만을 기준으로 한 기계적 삭제는 필요한 자산을 잃을 위험이 있습니다."
  },
  refs: [],
  keywords: [["どれが現役でどれが不要か分からなくなっています", "판단 기준이 없는 상태 → 기준(보존 정책)부터 정해야 함", "B 정답의 근거"], ["デプロイ状況と保持要件から保持ポリシー", "현역 배포·직전 롤백 대상·감사/규제 보존은 남김", "B 정답"], ["作成日が古い順に機械的に削除", "가동 중·감사 필요 버전까지 삭제 위험", "A 오답"], ["永久に保持し、整理は一切行わない", "복잡함·비용 계속 증가, 현역 특정 불가", "C 오답"], ["最新の 1 バージョンだけ", "롤백 대상·감사 대응 상실", "D 오답"]],
  keywordNote: "保持ポリシー = 보존 정책, 保持要件 = 보존 요건, 現役 = 현역(사용 중), ライフサイクル管理 = 수명 주기 관리, 切り戻し先 = 롤백 대상, 監査 = 감사, 規制 = 규제, エイリアス = 별칭(alias), ラベル = 라벨, 段階的に整理 = 단계적 정리, 機械的に = 기계적으로",
  whyWrong: "",
  whyRight: "<p>문제는 “무엇이 필요한지 모른다”입니다. 그러니 지우기 전에 <mark>무엇을 남길지 기준</mark>을 먼저 정합니다.</p><pre><code>보존 정책(예)\n 남김: 현재 배포 중인 버전 (별칭 production·canary)\n       그 직전 버전 (롤백 대상, 별칭 previous)\n       감사·규제 보존 기간 내 버전 (라벨 retention=audit-2029)\n 정리: 위 어디에도 해당 안 되는 버전 → 라벨로 후보 표시 → 확인 기간 후 단계적 삭제</code></pre><p>앞으로 다시 쌓이지 않도록 별칭·라벨로 <b>역할을 등록 시점에 명시</b>하는 운영으로 바꿉니다.</p>",
  others: {"A": "생성일 기준 기계적 삭제는 오래됐지만 아직 가동 중이거나 감사에 필요한 버전을 지울 수 있습니다. 5세트 Q25처럼 “機械的に”는 오답 신호.", "C": "영구 보존은 지금의 “뭐가 현역인지 모름” 상태를 그대로 두고 비용·복잡도만 키웁니다.", "D": "최신 1개만 남기면 롤백 대상(직전 버전)과 감사용 과거 버전을 잃습니다."},
  rules: [["Model Registry 버전이 많아 현역·불필요 구분 불가", "<b>배포 상황·보존 요건으로 보존 정책 → 대상 외 단계적 정리</b>"], ["남길 버전", "현역 배포·직전(롤백 대상)·감사/규제 보존"], ["재발 방지", "별칭·라벨로 역할 명시"], ["생성일 기계 삭제·영구 보존·최신 1개만", "오답"]],
  oneLine: "Model Registry 정리는 현역 배포·롤백 대상·감사 보존 버전을 남기는 보존 정책을 먼저 정하고, 나머지를 단계적으로 정리하며, 별칭·라벨로 역할을 명시합니다.",
  tip: "“分からなくなっています” → 기준부터 정하는 보기. 극단 3종(機械的に·永久に·1 つだけ)은 오답. 별칭은 1세트 Q32(승격 = 별칭 이동)와 연결."
},
{
  id: 534,
  title: "새 추론 엔드포인트의 본번 투입 전 부하 테스트: 본번 상당 구성에 예상 피크 + 여유분까지 단계적으로 부하를 올리며 지표 측정",
  added: "2026-12-13",
  tags: ["부하 테스트", "자동 스케일링", "레플리카 수", "Cloud Monitoring", "Agent Platform Endpoints"],
  mine: "A",
  correct: "A",
  section: "4.2",
  freq: "mid",
  freqNote: "시험 가이드 4.2(처리량 기반 서빙 백엔드 확장)의 검증 방법입니다. <b>본번 상당 구성 + 피크·여유분까지 단계적 증가 + 지연·오류율·처리량·자원 사용률 측정 → 최소·최대 레플리카·스케일링 지표 조정</b>만 가져가면 됩니다.",
  question: {
    en: "新しい Agent Platform Endpoints の推論エンドポイントを本番へ投入する前に、想定される負荷に耐えられるかを確認します。負荷テストの進め方として最も適切なものはどれですか。",
    ko: "새 Agent Platform Endpoints 추론 엔드포인트를 프로덕션에 투입하기 전에, 예상되는 부하를 견딜 수 있는지 확인합니다. 부하 테스트 진행 방식으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "本番相当の構成に対し、想定のピークとその余裕分まで段階的に負荷を上げて指標を測る", ko: "프로덕션 상당의 구성에 대해, 예상 피크와 그 여유분까지 단계적으로 부하를 올려 지표를 측정한다" },
    B: { en: "本番環境に直接、想定を大きく超える負荷を一気にかけて限界を確認する", ko: "프로덕션 환경에 직접, 예상을 크게 넘는 부하를 한꺼번에 걸어 한계를 확인한다" },
    C: { en: "1 件のリクエストの応答時間を測り、それを同時実行数で割って全体の性能を算出する", ko: "1건 요청의 응답 시간을 측정하고, 그것을 동시 실행 수로 나눠 전체 성능을 산출한다" },
    D: { en: "負荷テストは実施せず、本番投入後の監視で問題が出てから対処する", ko: "부하 테스트는 실시하지 않고, 프로덕션 투입 후 감시에서 문제가 나오면 그때 대처한다" }
  },
  explanation: {
    A: { en: "正解です。どの水準で性能が劣化し始めるかを把握でき、自動スケーリングの設定の妥当性も確認できます。", ko: "정답입니다. 어느 수준에서 성능이 열화되기 시작하는지 파악할 수 있고, 자동 스케일링 설정의 타당성도 확인할 수 있습니다." },
    B: { en: "本番の利用者に影響が及ぶ危険が高く、テストの実施方法として適切ではありません。", ko: "프로덕션 이용자에게 영향이 미칠 위험이 높아, 테스트 실시 방법으로 적절하지 않습니다." },
    C: { en: "同時実行時の資源競合やキューイングを考慮できず、実際の挙動とは大きく乖離します。", ko: "동시 실행 시의 자원 경합이나 큐잉을 고려할 수 없어, 실제 동작과 크게 괴리됩니다." },
    D: { en: "利用者に影響が出てからの対応となり、事前確認という目的を果たせません。", ko: "이용자에게 영향이 나온 뒤의 대응이 되어, 사전 확인이라는 목적을 달성할 수 없습니다." }
  },
  explanationAll: {
    en: "負荷テストは本番と同等の構成に対して行い、想定されるピークとその余裕分まで負荷を段階的に上げながら、レイテンシ、エラー率、スループット、資源の使用率を測定します。これによりどの水準から性能が劣化するかを把握でき、自動スケーリングの設定やレプリカ数の妥当性も検証できます。Agent Platform Endpoints ではレプリカ数の下限と上限、スケーリングの基準となる指標を設定できるため、テストの結果からこれらの値を調整します。レイテンシ、エラー率、レプリカ数の推移は Cloud Monitoring で確認できます。",
    ko: "부하 테스트는 프로덕션과 동등한 구성에 대해 실시하고, 예상되는 피크와 그 여유분까지 부하를 단계적으로 올리면서 지연 시간, 오류율, 처리량, 자원 사용률을 측정합니다. 이를 통해 어느 수준부터 성능이 열화되는지 파악할 수 있고, 자동 스케일링 설정이나 레플리카 수의 타당성도 검증할 수 있습니다. Agent Platform Endpoints에서는 레플리카 수의 하한과 상한, 스케일링 기준이 되는 지표를 설정할 수 있으므로, 테스트 결과로 이 값들을 조정합니다. 지연 시간, 오류율, 레플리카 수의 추이는 Cloud Monitoring에서 확인할 수 있습니다."
  },
  refs: [],
  keywords: [["本番へ投入する前に", "사전 확인 → 본번 이용자에 영향 없는 환경에서", "B·D 오답의 근거"], ["本番相当の構成", "본번과 같은 머신·레플리카·스케일링 설정으로 해야 결과가 의미 있음", "A 정답"], ["想定のピークとその余裕分まで段階的に", "어느 수준에서 열화가 시작되는지 + 자동 스케일링 동작 확인", "A 정답"], ["1 件の応答時間を同時実行数で割って", "자원 경합·큐잉 무시 → 실제와 괴리", "C 오답"], ["本番環境に直接、一気に / 実施せず", "이용자 영향 / 사후 대응", "B, D 오답"]],
  keywordNote: "負荷テスト = 부하 테스트, 本番相当 = 프로덕션 상당, 余裕分 = 여유분(헤드룸), 段階的に負荷を上げ = 단계적 부하 증가(램프업), 劣化 = 열화, 妥当性 = 타당성, 資源競合 = 자원 경합, キューイング = 큐잉(대기열), 推移 = 추이, 下限と上限 = 하한·상한",
  whyWrong: "",
  whyRight: "<p>부하 테스트의 목적은 <mark>어느 수준에서 성능이 꺾이는지</mark>와 <mark>자동 스케일링이 제때 반응하는지</mark>를 본번 전에 아는 것입니다.</p><pre><code>대상 : 본번 상당 구성(같은 머신 유형·최소/최대 레플리카·스케일링 지표)의 스테이징 엔드포인트\n부하 : 평상시 → 예상 피크 → 피크 × 1.5 (단계적으로 몇 분씩 유지)\n측정 : p50/p95/p99 지연, 오류율, 처리량, CPU·GPU 듀티 사이클, 레플리카 수 추이 (Cloud Monitoring)\n조정 : 열화 시작점·스케일 아웃 지연을 보고 최소/최대 레플리카·스케일링 지표 값 재설정</code></pre>",
  others: {"B": "본번에 직접, 한꺼번에 과부하를 걸면 실제 이용자가 영향을 받습니다. 또 단계적이지 않아 어디서 꺾였는지 알 수 없습니다.", "C": "1건 측정값을 동시 실행 수로 나누는 계산은 자원 경합·큐잉을 무시해 실제 동작과 크게 다릅니다.", "D": "본번 투입 후 감시로 대처하면 이용자 영향이 먼저 나옵니다. “사전 확인”이라는 목적과 반대."},
  rules: [["본번 투입 전 부하 내성 확인", "<b>본번 상당 구성 + 예상 피크·여유분까지 단계적 부하 + 지연·오류율·처리량·자원 사용률 측정</b>"], ["결과 활용", "최소/최대 레플리카·스케일링 지표 조정"], ["본번 직접 과부하·1건 측정 나눗셈·테스트 생략", "오답"]],
  oneLine: "부하 테스트는 본번 상당 구성에 예상 피크와 여유분까지 단계적으로 부하를 올리며 지연·오류율·처리량·자원 사용률을 재고, 그 결과로 레플리카·스케일링 설정을 조정합니다.",
  tip: "“本番へ投入する前に” → 본번이 아닌 본번 상당 환경. “一気に”, “直接”, “実施せず”는 오답 신호. 여기서 얻은 열화 시작점은 5세트 Q30의 가드레일(지연 상한) 값을 정하는 근거도 됩니다."
},
{
  id: 535,
  title: "멀티테넌트 ML SaaS의 데이터 분리 + 공정한 성능(2개 선택): 고객별 저장소·접근 권한 분리 + 고객별 이용량 상한",
  added: "2026-12-13",
  tags: ["멀티테넌트", "데이터 분리", "할당량", "공정성", "IAM", "SaaS"],
  mine: "CD",
  correct: "DE",
  section: "4.2",
  freq: "mid",
  freqNote: "시험 가이드 4.2(서빙 확장)와 보안 설계가 겹치는 응용 문제입니다. <b>분리 = 고객별 저장소·접근 권한(식별자 필터만 의존 ✕), 공정 = 고객별 이용량 상한, 고객별 완전 독립 환경은 운영 부담이 고객 수에 비례</b>만 가져가면 됩니다.",
  question: {
    en: "複数の顧客企業に同じ ML 機能を提供する SaaS を運用します。顧客ごとのデータの分離と、公平な性能の提供を両立する設計として適切なものを 2 つ選んでください。",
    ko: "여러 고객 기업에 같은 ML 기능을 제공하는 SaaS를 운영합니다. 고객별 데이터 분리와 공정한 성능 제공을 양립하는 설계로 적절한 것을 2개 고르십시오."
  },
  options: {
    A: { en: "全顧客のデータを 1 つのデータセットに統合し、区別せずに扱って効率を高める", ko: "모든 고객의 데이터를 1개 데이터 세트로 통합하고, 구별 없이 다뤄 효율을 높인다" },
    B: { en: "利用量の制限は設けず、負荷が高まったときにだけ個別に対応する運用にする", ko: "이용량 제한은 두지 않고, 부하가 높아졌을 때만 개별 대응하는 운영으로 한다" },
    C: { en: "顧客ごとに完全に独立した Google Cloud 組織を作成し、共通基盤を持たない構成にする", ko: "고객마다 완전히 독립된 Google Cloud 조직을 만들고, 공통 기반을 갖지 않는 구성으로 한다" },
    D: { en: "顧客ごとにデータの保存先とアクセス権を分離し、越境した参照が起こらないようにする", ko: "고객마다 데이터 저장 위치와 접근 권한을 분리해, 경계를 넘는 참조가 일어나지 않게 한다" },
    E: { en: "顧客ごとの利用量に上限を設け、特定の顧客が資源を占有しないようにする", ko: "고객별 이용량에 상한을 두어, 특정 고객이 자원을 점유하지 않도록 한다" }
  },
  explanation: {
    A: { en: "顧客間でデータが混ざることになり、機密保持の観点で受け入れられません。", ko: "고객 간에 데이터가 섞이게 되어, 기밀 유지 관점에서 받아들일 수 없습니다." },
    B: { en: "一部の顧客の負荷が他の顧客の性能を直接損なう構造が残り、公平性を担保できません。", ko: "일부 고객의 부하가 다른 고객의 성능을 직접 해치는 구조가 남아, 공정성을 담보할 수 없습니다." },
    C: { en: "分離は徹底されますが、共通機能の更新と運用の負担が顧客数に比例して増え、SaaS として成立しにくくなります。", ko: "분리는 철저해지지만, 공통 기능의 갱신과 운영 부담이 고객 수에 비례해 늘어 SaaS로 성립하기 어려워집니다." },
    D: { en: "正解です。データの分離はマルチテナントの設計における最も基本的な要件です。", ko: "정답입니다. 데이터 분리는 멀티테넌트 설계에서 가장 기본적인 요건입니다." },
    E: { en: "正解です。上限を設けることで、一部の顧客の突発的な負荷が他の顧客に波及するのを防げます。", ko: "정답입니다. 상한을 둠으로써 일부 고객의 돌발적인 부하가 다른 고객에게 파급되는 것을 막을 수 있습니다." }
  },
  explanationAll: {
    en: "マルチテナントの ML サービスでは、データの分離と資源の公平な配分の両方を設計します。前者は顧客ごとにデータの保存先とアクセス権を分け、識別子を用いた絞り込みだけに頼らない構成で担保します。後者は顧客ごとの利用量に上限を設け、特定の顧客の突発的な負荷が他の顧客の性能を損なわないようにします。完全に独立した環境を顧客ごとに用意する構成は、運用の負担が顧客数に比例して増えます。",
    ko: "멀티테넌트 ML 서비스에서는 데이터 분리와 자원의 공정한 배분 양쪽을 설계합니다. 전자는 고객마다 데이터 저장 위치와 접근 권한을 나누고, 식별자를 이용한 필터링에만 의존하지 않는 구성으로 담보합니다. 후자는 고객별 이용량에 상한을 두어, 특정 고객의 돌발적인 부하가 다른 고객의 성능을 해치지 않도록 합니다. 완전히 독립된 환경을 고객마다 준비하는 구성은 운영 부담이 고객 수에 비례해 늘어납니다."
  },
  refs: [],
  keywords: [["データの分離と、公平な性能の提供を両立", "요구가 두 축(분리·공정) → 정답도 축마다 하나씩", "D(분리) + E(공정)"], ["保存先とアクセス権を分離", "고객별 저장소·IAM 분리, 식별자 필터만 의존 ✕", "D 정답"], ["利用量に上限", "고객별 할당량 → 한 고객의 급증이 다른 고객에 파급 안 됨", "E 정답"], ["完全に独立した組織・共通基盤を持たない", "분리는 과잉 달성, 운영 부담이 고객 수에 비례 → SaaS 불성립 + 공정성 축은 안 다룸", "C 오답(내 선택)"], ["1 つのデータセットに統合 / 制限は設けず", "분리 실패 / 공정성 실패", "A, B 오답"]],
  keywordNote: "マルチテナント = 멀티테넌트, 分離 = 분리, 公平 = 공정, 両立 = 양립, 越境した参照 = 경계를 넘는 참조, 占有 = 점유, 突発的な負荷 = 돌발 부하, 波及 = 파급, 共通基盤 = 공통 기반, 絞り込み = 필터링, 担保 = 담보, 顧客数に比例 = 고객 수에 비례",
  whyWrong: "<p>C(고객별 독립 조직)를 골랐습니다. “분리”만 보면 가장 강력해 보이지만 두 가지 문제가 있습니다.</p><p>① <mark>SaaS 전제와 충돌</mark>: “같은 ML 기능을 여러 고객에게 제공”하는 SaaS인데 공통 기반이 없으면, 모델 갱신·배포·운영을 고객 수만큼 반복해야 합니다(운영 부담 ∝ 고객 수). 해설의 “SaaS として成立しにくく”가 이 뜻입니다.</p><p>② <mark>두 번째 축(공정한 성능)을 안 다룸</mark>: 문제는 “분리 <b>와</b> 공정”의 양립이고 2개 선택입니다. D와 C는 둘 다 “분리” 축이라 공정성 축(E: 이용량 상한)이 빠졌습니다. 다중 선택에서 <b>요구 축마다 하나씩</b> 고르는 패턴을 놓쳤습니다(5세트 Q7·Q24와 같은 구도).</p>",
  whyRight: "<p>요구는 <b>분리</b>와 <b>공정</b> 두 축입니다.</p><pre><code>분리(D): 고객별 저장 위치(데이터 세트·버킷·프로젝트) + 고객별 IAM\n         → tenant_id WHERE 필터 하나에만 의존하지 않음(필터 버그 = 유출)\n공정(E): 고객별 이용량 상한(API 할당량·레이트 제한, 예: API Gateway·Apigee 키별 할당량)\n         → 한 고객의 급증이 공유 엔드포인트를 점유하지 않음\n공통 기반: 모델·서빙·파이프라인은 하나로 운영(SaaS의 효율)</code></pre><p>“완전 공유(A)”와 “완전 독립(C)”의 중간, 즉 <mark>공통 기반 위에서 데이터·자원 할당만 고객별로 나누는</mark> 것이 멀티테넌트 설계의 기본입니다.</p>",
  others: {"A": "전 고객 데이터를 하나로 섞으면 기밀 유지가 불가능합니다. 분리 축 실패.", "B": "제한 없이 사후 대응이면 한 고객의 부하가 다른 고객 성능을 직접 해칩니다. 공정성 축 실패(“負荷が高まったときにだけ” = 사후 대응 오답 신호).", "C": "고객별 독립 조직은 분리는 철저하지만 운영 부담이 고객 수에 비례해 SaaS로 성립하기 어렵습니다. 그리고 공정성 축을 다루지 않습니다."},
  rules: [["멀티테넌트 SaaS: 데이터 분리", "<b>고객별 저장 위치·접근 권한 분리</b>(식별자 필터만 의존 ✕)"], ["멀티테넌트 SaaS: 공정한 성능", "<b>고객별 이용량 상한(할당량·레이트 제한)</b>"], ["고객별 완전 독립 환경", "분리 과잉 + 운영 부담 ∝ 고객 수 → 오답"], ["“A와 B를 양립”하는 2개 선택", "축마다 하나씩 고르기"]],
  oneLine: "멀티테넌트 ML SaaS는 공통 기반 위에서 고객별 저장소·접근 권한을 분리하고(분리), 고객별 이용량 상한을 둬(공정) 한 고객의 부하가 다른 고객에 번지지 않게 합니다.",
  tip: "“〇〇と△△を両立 … 2 つ選んで” → 〇〇 축 1개 + △△ 축 1개. 같은 축 두 개(이번 C·D 둘 다 분리)를 고르면 거의 틀립니다. “完全に独立”은 SaaS·공통 기능 문맥에서 과잉 설계 신호."
},
{
  id: 536,
  title: "본번 데이터로 6시간 걸리는 파이프라인의 개발 중 동작 확인: 소규모 샘플·적은 에포크 모드(파라미터로 전환)로 먼저 소통 확인",
  added: "2026-12-13",
  guess: true,
  tags: ["Agent Platform Pipelines", "파이프라인 파라미터", "샘플 데이터", "실행 캐시", "개발 효율"],
  mine: "C",
  correct: "C",
  section: "5.1",
  freq: "mid",
  freqNote: "시험 가이드 5.1(파이프라인 구축)의 개발 실무입니다. <b>파라미터로 소규모 샘플·적은 에포크 모드 → 전 단계 소통 확인 → 실행 캐시로 후반만 반복 → 본번 상당 데이터</b>만 가져가면 됩니다.",
  question: {
    en: "Agent Platform Pipelines で新しく作成したパイプラインを本番相当のデータで実行すると 6 時間かかります。開発中の動作確認を効率化する方法として最も適切なものはどれですか。",
    ko: "Agent Platform Pipelines로 새로 만든 파이프라인을 프로덕션 상당의 데이터로 실행하면 6시간이 걸립니다. 개발 중 동작 확인을 효율화하는 방법으로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "本番相当のデータのまま、失敗するたびに 6 時間かけて再実行を繰り返す", ko: "프로덕션 상당의 데이터 그대로, 실패할 때마다 6시간 걸려 재실행을 반복한다" },
    B: { en: "エラーが出た箇所だけをコメント アウトし、パイプラインが最後まで通ることだけを確認して完了とする", ko: "오류가 난 부분만 주석 처리하고, 파이프라인이 끝까지 통과하는 것만 확인해 완료로 한다" },
    C: { en: "小規模なサンプル データと少ないエポック数で実行するモードを用意し、まず疎通を確認する", ko: "소규모 샘플 데이터와 적은 에포크 수로 실행하는 모드를 준비하고, 먼저 소통(연결)을 확인한다" },
    D: { en: "動作確認は省略し、本番のスケジュール実行の結果を見て問題があれば修正する", ko: "동작 확인은 생략하고, 프로덕션 스케줄 실행 결과를 보고 문제가 있으면 수정한다" }
  },
  explanation: {
    A: { en: "1 回の試行に 6 時間かかるため、開発の反復が極端に遅くなります。", ko: "1회 시행에 6시간이 걸리므로 개발 반복이 극단적으로 느려집니다." },
    B: { en: "問題を隠しているだけで、本番では同じ箇所で失敗します。", ko: "문제를 숨기고 있을 뿐이며, 프로덕션에서는 같은 부분에서 실패합니다." },
    C: { en: "正解です。パイプラインの構造や接続の誤りは小さなデータでも検出でき、反復のサイクルを大幅に短縮できます。", ko: "정답입니다. 파이프라인 구조나 연결 오류는 작은 데이터로도 검출할 수 있어, 반복 주기를 대폭 단축할 수 있습니다." },
    D: { en: "本番での失敗が常態化し、業務への影響と切り分けの手間が大きくなります。", ko: "프로덕션에서의 실패가 일상화되어, 업무 영향과 원인 분리의 수고가 커집니다." }
  },
  explanationAll: {
    en: "パイプラインの開発では、パラメータで小規模なサンプル データと少ないエポック数を指定できるモードを用意し、まず全ステップが接続され最後まで通ることを確認します。構造の誤り、入出力の型の不一致、権限の不足といった問題の多くはこの段階で検出でき、反復のサイクルを大幅に短縮できます。Agent Platform Pipelines ではこれらの切り替えをパイプラインのパラメータとして渡せるほか、実行結果のキャッシュにより入力と定義が変わっていないステップは再実行されずに済むため、後半のステップだけを繰り返し試す場合の待ち時間も減らせます。そのうえで本番相当のデータでの実行に進みます。",
    ko: "파이프라인 개발에서는 파라미터로 소규모 샘플 데이터와 적은 에포크 수를 지정할 수 있는 모드를 준비해, 먼저 모든 단계가 연결되어 끝까지 통과하는지 확인합니다. 구조 오류, 입출력 타입 불일치, 권한 부족 같은 문제의 대부분은 이 단계에서 검출할 수 있어 반복 주기를 대폭 단축할 수 있습니다. Agent Platform Pipelines에서는 이런 전환을 파이프라인 파라미터로 넘길 수 있고, 실행 결과 캐시로 입력과 정의가 바뀌지 않은 단계는 재실행되지 않으므로 후반 단계만 반복해 시험하는 경우의 대기 시간도 줄일 수 있습니다. 그런 다음 프로덕션 상당의 데이터로 실행하는 단계로 나아갑니다."
  },
  refs: [],
  keywords: [["本番相当のデータで実行すると 6 時間", "1회 시행이 너무 길어 개발 반복이 안 됨", "C 정답의 근거 / A 오답"], ["小規模なサンプル データと少ないエポック数", "구조·연결·타입·권한 오류는 작은 데이터로도 검출", "C 정답"], ["まず疎通を確認", "모든 단계가 연결되어 끝까지 통과하는지 먼저 확인", "C 정답"], ["コメント アウトし…通ることだけ", "문제 은폐 → 본번에서 같은 곳 실패", "B 오답"], ["動作確認は省略し、本番のスケジュール実行で", "본번 실패 상시화", "D 오답"]],
  keywordNote: "疎通 = 소통(연결 확인, 끝까지 통하는지), 動作確認 = 동작 확인, サンプル データ = 샘플 데이터, エポック数 = 에포크 수, 反復のサイクル = 반복 주기, 切り分け = 원인 분리, 常態化 = 일상화, 型の不一致 = 타입 불일치, コメント アウト = 주석 처리",
  whyWrong: "",
  whyRight: "<p>6시간짜리 파이프라인을 매번 통째로 돌리면 하루에 몇 번밖에 못 고칩니다. 오류의 대부분은 <mark>데이터 양과 무관한 구조 오류</mark>(단계 연결, 입출력 타입, 권한, 경로)라서 작은 데이터로 충분히 잡힙니다.</p><pre><code>@dsl.pipeline\ndef train_pipeline(sample_fraction: float = 1.0, epochs: int = 50): ...\n\n# 개발: 몇 분 만에 전 단계 소통 확인\nrun(params={\"sample_fraction\": 0.01, \"epochs\": 1})\n# 후반 단계만 수정 → 실행 캐시로 앞 단계는 재사용(입력·정의 불변)\n# 마지막에 본번 상당 데이터로 1회 실행\nrun(params={\"sample_fraction\": 1.0, \"epochs\": 50})</code></pre><p>같은 파이프라인 정의를 <b>파라미터만 바꿔</b> 쓰므로, 개발용과 본번용 코드가 갈라지지 않습니다.</p>",
  others: {"A": "실패할 때마다 6시간 재실행은 반복 주기가 극단적으로 느립니다.", "B": "오류 부분을 주석 처리해 “끝까지 통과”시키는 건 문제 은폐입니다. 본번에서 같은 곳에서 실패합니다.", "D": "동작 확인 없이 본번 스케줄 실행에서 고치면 본번 실패가 일상화되고, 원인 분리도 어려워집니다."},
  rules: [["긴 파이프라인의 개발 중 동작 확인", "<b>파라미터로 소규모 샘플·적은 에포크 모드 → 전 단계 소통 확인</b>"], ["후반 단계만 반복 수정", "실행 캐시(입력·정의 불변 단계는 재사용)"], ["그다음", "본번 상당 데이터로 실행"], ["매번 전체 6시간·오류 주석 처리·본번에서 확인", "오답"]],
  oneLine: "긴 파이프라인은 파라미터로 소규모 샘플·적은 에포크 모드를 만들어 먼저 전 단계 소통을 확인하고, 실행 캐시로 반복을 줄인 뒤 본번 상당 데이터로 실행합니다.",
  tip: "“開発中の動作確認を効率化” → 작은 데이터로 먼저. 2세트 Q37(파라미터화로 재사용)·3세트 Q42(실행 캐시)와 연결. “コメント アウト”, “省略し本番で”는 은폐·사후 대응이라 오답."
},
{
  id: 537,
  title: "데이터 주고받음이 없는 전처리 단계 2개를 순차 실행 중 → 의존 관계를 정의하지 않아 병렬 실행(DAG가 입출력 의존으로 순서 결정)",
  added: "2026-12-13",
  tags: ["Agent Platform Pipelines", "Kubeflow Pipelines", "DAG", "병렬 실행", "의존 관계"],
  mine: "B",
  correct: "B",
  section: "5.1",
  freq: "mid",
  freqNote: "시험 가이드 5.1(파이프라인 구축)의 기본 동작입니다. <b>실행 순서 = 컴포넌트 입출력 의존(DAG), 의존이 없으면 자동 병렬 → 전체 시간 = 긴 쪽</b>만 가져가면 됩니다.",
  question: {
    en: "Agent Platform Pipelines のパイプラインに、互いにデータのやり取りがない 2 つの前処理ステップがあります。現在は順番に実行していますが、実行時間を短縮したいです。最も適した対応はどれですか。",
    ko: "Agent Platform Pipelines의 파이프라인에, 서로 데이터를 주고받지 않는 전처리 단계 2개가 있습니다. 현재는 순서대로 실행하고 있지만 실행 시간을 단축하고 싶습니다. 가장 적합한 대응은 무엇입니까?"
  },
  options: {
    A: { en: "2 つのステップを 1 つのコンポーネントに統合し、内部で順番に処理する", ko: "2개 단계를 1개 컴포넌트로 통합하고, 내부에서 순서대로 처리한다" },
    B: { en: "両ステップの間に依存関係を定義せず、並行して実行されるようにする", ko: "두 단계 사이에 의존 관계를 정의하지 않고, 병렬로 실행되도록 한다" },
    C: { en: "各ステップのマシンタイプを最も高性能なものに変更して処理を速くする", ko: "각 단계의 머신 유형을 가장 고성능인 것으로 바꿔 처리를 빠르게 한다" },
    D: { en: "先に実行するステップの結果を、後のステップの入力として明示的に接続する", ko: "먼저 실행하는 단계의 결과를, 뒤 단계의 입력으로 명시적으로 연결한다" }
  },
  explanation: {
    A: { en: "実行は直列のままで短縮されず、ステップ単位のキャッシュや再実行の利点も失われます。", ko: "실행은 직렬 그대로라 단축되지 않고, 단계 단위의 캐시나 재실행의 이점도 사라집니다." },
    B: { en: "正解です。パイプラインは入出力の依存関係から実行順序を決めるため、依存がなければ並行して実行されます。", ko: "정답입니다. 파이프라인은 입출력 의존 관계로 실행 순서를 정하므로, 의존이 없으면 병렬로 실행됩니다." },
    C: { en: "個々の処理は速くなりますが、直列に実行される構造は変わらず、コストも増加します。", ko: "개별 처리는 빨라지지만, 직렬로 실행되는 구조는 바뀌지 않고 비용도 증가합니다." },
    D: { en: "本来ない依存関係を作ることになり、並行実行の余地を自ら失わせます。", ko: "본래 없는 의존 관계를 만들게 되어, 병렬 실행의 여지를 스스로 잃게 합니다." }
  },
  explanationAll: {
    en: "パイプラインの実行順序は、コンポーネント間の入出力の依存関係から自動的に決まります。互いにデータのやり取りがないステップの間に依存を定義しなければ、それらは並行して実行されるため、全体の実行時間は長い方のステップの時間に収まります。Agent Platform Pipelines は Kubeflow Pipelines の定義から有向非巡回グラフを構築して実行するため、この挙動は自動的に働きます。統合や資源の増強は直列という構造を変えず、不要な依存の追加は並行実行の余地を失わせます。",
    ko: "파이프라인의 실행 순서는 컴포넌트 간 입출력 의존 관계로 자동으로 정해집니다. 서로 데이터를 주고받지 않는 단계 사이에 의존을 정의하지 않으면 그것들은 병렬로 실행되므로, 전체 실행 시간은 긴 쪽 단계의 시간 안에 들어옵니다. Agent Platform Pipelines는 Kubeflow Pipelines 정의로부터 방향성 비순환 그래프를 구축해 실행하므로 이 동작은 자동으로 작동합니다. 통합이나 자원 증강은 직렬이라는 구조를 바꾸지 않고, 불필요한 의존 추가는 병렬 실행의 여지를 잃게 합니다."
  },
  refs: [],
  keywords: [["互いにデータのやり取りがない", "입출력 의존 없음 → 병렬 가능", "B 정답의 근거"], ["依存関係を定義せず、並行して", "DAG가 의존 없는 단계를 동시에 실행 → 전체 = 긴 쪽 시간", "B 정답"], ["1 つのコンポーネントに統合", "직렬 그대로 + 단계별 캐시·재실행 상실", "A 오답"], ["最も高性能なマシンタイプ", "직렬 구조 그대로 + 비용 증가", "C 오답"], ["結果を後のステップの入力として明示的に接続", "없는 의존을 만들어 병렬 여지 상실", "D 오답"]],
  keywordNote: "有向非巡回グラフ = 방향성 비순환 그래프(DAG), 依存関係 = 의존 관계, 並行して実行 = 병렬 실행, 直列 = 직렬, 実行順序 = 실행 순서, やり取り = 주고받음, 増強 = 증강, 余地 = 여지",
  whyWrong: "",
  whyRight: "<p>KFP는 <mark>컴포넌트 입출력 연결로 DAG를 만들고, 의존이 없는 태스크는 동시에 실행</mark>합니다. 순차로 돌고 있었다면 불필요한 의존(출력 연결 또는 <code>.after()</code>)이 있었다는 뜻입니다.</p><pre><code>@dsl.pipeline\ndef p():\n    a = prep_images()          # 40분\n    b = prep_tabular()         # 30분  ← a와 데이터 주고받음 없음\n    # b.after(a)  ← 이런 불필요한 순서 지정을 없애면 a, b 동시 실행\n    train(images=a.output, table=b.output)   # 둘 다 끝나면 시작\n# 직렬 70분 → 병렬 40분(긴 쪽)</code></pre>",
  others: {"A": "한 컴포넌트로 합치면 내부는 여전히 직렬이고, 단계별 캐시·실패 단계만 재실행 같은 이점도 잃습니다(4세트 Q37 컴포넌트 세분성과 같은 논리).", "C": "고성능 머신은 각 단계만 빨라질 뿐 직렬 구조는 그대로이고 비용이 늘어납니다.", "D": "없는 의존을 일부러 연결하면 직렬이 강제되어 병렬 여지를 스스로 없앱니다."},
  rules: [["서로 데이터를 주고받지 않는 단계가 순차 실행 중", "<b>의존 관계(입출력 연결·<code>.after()</code>)를 정의하지 않아 병렬 실행</b>"], ["파이프라인 실행 순서 결정", "컴포넌트 입출력 의존 → DAG 자동 구성"], ["1 컴포넌트 통합·고성능 머신·불필요한 입력 연결", "오답(직렬 유지·비용·병렬 상실)"]],
  oneLine: "Pipelines는 입출력 의존으로 DAG를 만들어 의존 없는 단계를 자동 병렬 실행하므로, 서로 무관한 단계 사이에 의존을 정의하지 않으면 전체 시간이 긴 쪽 단계로 줄어듭니다.",
  tip: "“データのやり取りがない” → 병렬. 해결이 <b>구조 변경</b>(의존 제거)이고, 고성능 머신·통합은 직렬 구조 유지라 오답. 5세트 Q28·Q29의 “설정 조정이 아니라 구조를 바꾼다”와 같은 패턴."
},
{
  id: 538,
  title: "매일 파이프라인의 중간 산출물이 Cloud Storage에 1년 수십 TB(대부분 재이용 안 됨): 보존 기간을 정하고 수명 주기 규칙으로 만료분 자동 삭제",
  added: "2026-12-13",
  tags: ["Cloud Storage", "수명 주기 규칙", "중간 산출물", "보존 기간", "비용 최적화", "Agent Platform Pipelines"],
  mine: "A",
  correct: "A",
  section: "5.1",
  freq: "mid",
  freqNote: "시험 가이드 5.1(파이프라인 구축·운영)의 비용 관리입니다. <b>중간 산출물 = 실패 분석·캐시용으로 일정 기간만 필요 → 보존 기간 + Object Lifecycle Management로 자동 삭제·저비용 클래스 이전</b>만 가져가면 됩니다.",
  question: {
    en: "毎日実行されるパイプラインが中間成果物を Cloud Storage に書き出しており、1 年で数十 TB に達しました。大半は再利用されていません。最も適した対応はどれですか。",
    ko: "매일 실행되는 파이프라인이 중간 산출물을 Cloud Storage에 기록하고 있어, 1년 만에 수십 TB에 달했습니다. 대부분은 재이용되지 않고 있습니다. 가장 적합한 대응은 무엇입니까?"
  },
  options: {
    A: { en: "中間成果物の保持期間を定め、ライフサイクル ルールで期限切れのものを自動削除する", ko: "중간 산출물의 보존 기간을 정하고, 수명 주기 규칙으로 기한이 지난 것을 자동 삭제한다" },
    B: { en: "中間成果物の出力を完全に停止し、最終成果物だけを保存するよう変更する", ko: "중간 산출물 출력을 완전히 중지하고, 최종 산출물만 저장하도록 변경한다" },
    C: { en: "容量が逼迫するたびに、担当者が手動で古いオブジェクトを確認して削除する", ko: "용량이 빠듯해질 때마다 담당자가 수동으로 오래된 객체를 확인해 삭제한다" },
    D: { en: "ストレージの容量制限を引き上げ、保存され続ける状態を許容する方針とする", ko: "스토리지 용량 제한을 올리고, 계속 저장되는 상태를 허용하는 방침으로 한다" }
  },
  explanation: {
    A: { en: "正解です。保持の基準を定めて自動で適用することで、人手をかけずに容量とコストを抑えられます。", ko: "정답입니다. 보존 기준을 정해 자동으로 적용함으로써, 사람 손을 들이지 않고 용량과 비용을 억제할 수 있습니다." },
    B: { en: "中間成果物は失敗時の切り分けやキャッシュに必要であり、一律の停止は運用性を損ないます。", ko: "중간 산출물은 실패 시 원인 분리나 캐시에 필요하며, 일률적인 중지는 운영성을 해칩니다." },
    C: { en: "作業が属人化し、必要な成果物を誤って削除する危険も伴います。", ko: "작업이 특정인에게 의존하게 되고, 필요한 산출물을 잘못 삭제할 위험도 따릅니다." },
    D: { en: "費用が増え続けるだけで、大半が再利用されていないという問題は解決しません。", ko: "비용이 계속 늘 뿐이고, 대부분이 재이용되지 않는다는 문제는 해결되지 않습니다." }
  },
  explanationAll: {
    en: "中間成果物は、失敗時の切り分けやキャッシュとして一定期間は必要ですが、恒久的に保持する必要はありません。用途に応じた保持期間を定め、ライフサイクル ルールで期限切れのオブジェクトを自動的に削除または低コストなクラスへ移行する構成にすれば、人手をかけずに容量とコストを管理できます。手動の削除は属人化と誤削除の危険を伴います。",
    ko: "중간 산출물은 실패 시 원인 분리나 캐시로서 일정 기간은 필요하지만, 영구히 보존할 필요는 없습니다. 용도에 맞는 보존 기간을 정하고, 수명 주기 규칙으로 기한이 지난 객체를 자동으로 삭제하거나 저비용 클래스로 이전하는 구성으로 하면, 사람 손을 들이지 않고 용량과 비용을 관리할 수 있습니다. 수동 삭제는 속인화와 오삭제 위험을 동반합니다."
  },
  refs: [],
  keywords: [["大半は再利用されていません", "영구 보존 불필요 → 기간을 정해 지움", "A 정답의 근거 / D 오답"], ["保持期間を定め、ライフサイクル ルールで自動削除", "기준 + 자동 적용(Object Lifecycle Management: 경과 일수로 삭제·클래스 이전)", "A 정답"], ["出力を完全に停止", "실패 분석·캐시용 중간 산출물까지 상실", "B 오답"], ["担当者が手動で", "속인화 + 오삭제 위험", "C 오답"], ["容量制限を引き上げ…許容", "비용만 계속 증가", "D 오답"]],
  keywordNote: "中間成果物 = 중간 산출물, 保持期間 = 보존 기간, ライフサイクル ルール = 수명 주기 규칙(Object Lifecycle Management), 期限切れ = 기한 만료, 逼迫 = 빠듯함(압박), 属人化 = 속인화(특정 담당자에 의존), 誤削除 = 오삭제, 恒久的 = 영구적, 低コストなクラス = 저비용 스토리지 클래스, 一律 = 일률",
  whyWrong: "",
  whyRight: "<p>중간 산출물은 <mark>실패 원인 분리·실행 캐시용으로 일정 기간만</mark> 필요합니다. 그러니 기간을 정하고 자동으로 지웁니다.</p><pre><code># 버킷 수명 주기 규칙(예)\n{\"rule\": [\n  {\"action\": {\"type\": \"SetStorageClass\", \"storageClass\": \"NEARLINE\"},\n   \"condition\": {\"age\": 14, \"matchesPrefix\": [\"pipeline_root/\"]}},\n  {\"action\": {\"type\": \"Delete\"},\n   \"condition\": {\"age\": 60, \"matchesPrefix\": [\"pipeline_root/\"]}}\n]}</code></pre><p>주의: 삭제 기간은 <b>실행 캐시가 참조할 수 있는 기간·재현이 필요한 기간</b>보다 길게, 최종 모델·감사 대상 산출물은 다른 접두사(또는 버킷)로 분리해 규칙 대상에서 뺍니다(5세트 Q33의 “남길 것 먼저”와 같은 원리).</p>",
  others: {"B": "중간 산출물 출력을 완전히 멈추면 실패 시 원인 분리와 실행 캐시를 못 씁니다. “完全に”·“一律” 신호.", "C": "수동 삭제는 담당자 의존(속인화)이고, 필요한 산출물을 잘못 지울 위험이 있습니다.", "D": "용량 상한을 올려 방치하면 비용만 계속 늘고 “대부분 재이용 안 됨” 문제는 그대로입니다."},
  rules: [["파이프라인 중간 산출물이 GCS에 계속 쌓임(재이용 적음)", "<b>보존 기간 정의 + 수명 주기 규칙으로 자동 삭제(또는 저비용 클래스 이전)</b>"], ["규칙 설계 주의", "캐시·재현 필요 기간보다 길게, 최종·감사 산출물은 접두사·버킷 분리"], ["출력 완전 중지·수동 삭제·용량 상향 방치", "오답"]],
  oneLine: "파이프라인 중간 산출물은 용도에 맞는 보존 기간을 정하고 Cloud Storage 수명 주기 규칙으로 만료분을 자동 삭제·저비용 클래스로 옮겨, 사람 손 없이 용량·비용을 관리합니다.",
  tip: "“大半は再利用されていません” + 계속 증가 → 수명 주기 규칙. 5세트 Q33(Model Registry 보존 정책)과 같은 “기준 정의 + 단계적·자동 정리”. 4세트 Q11(스토리지 클래스 이전)과도 연결."
},
{
  id: 539,
  title: "지역별 독립 모델 40개를 같은 절차로 매주 재학습: 지역을 파라미터로 받는 파이프라인 1개 정의 + 지역별 병렬 실행",
  added: "2026-12-13",
  tags: ["Agent Platform Pipelines", "파이프라인 파라미터", "병렬 실행", "재학습", "Cloud Scheduler", "Managed Service for Apache Airflow"],
  mine: "C",
  correct: "C",
  section: "5.1",
  freq: "high",
  freqNote: "시험 가이드 5.1(파이프라인 구축·오케스트레이션)의 핵심 설계입니다. <b>같은 절차 × 여러 대상 → 대상을 파라미터로 받는 정의 1개 + 대상별 실행 병렬 기동(Cloud Scheduler·Airflow DAG)</b>이 핵심입니다.",
  question: {
    en: "地域ごとに独立した 40 個のモデルを、Agent Platform Pipelines で同じ手順で毎週再トレーニングします。パイプラインの設計として最も適切なものはどれですか。",
    ko: "지역별로 독립된 40개 모델을 Agent Platform Pipelines로 같은 절차에 따라 매주 재학습합니다. 파이프라인 설계로 가장 적절한 것은 무엇입니까?"
  },
  options: {
    A: { en: "地域ごとにパイプラインの定義をコピーし、40 個の定義を個別に保守する", ko: "지역마다 파이프라인 정의를 복사하고, 40개의 정의를 개별로 유지보수한다" },
    B: { en: "40 地域分の処理を 1 つの巨大なパイプラインに直列で並べ、地域の順に 1 つずつ実行する", ko: "40개 지역분 처리를 1개의 거대한 파이프라인에 직렬로 늘어놓고, 지역 순서대로 하나씩 실행한다" },
    C: { en: "地域をパラメータとして受け取るパイプラインを 1 つ定義し、地域ごとに並行して実行する", ko: "지역을 파라미터로 받는 파이프라인을 1개 정의하고, 지역별로 병렬 실행한다" },
    D: { en: "地域の区別をやめ、全地域のデータを統合した単一のモデルに置き換える", ko: "지역 구별을 그만두고, 전 지역 데이터를 통합한 단일 모델로 대체한다" }
  },
  explanation: {
    A: { en: "手順を変更するたびに 40 箇所を修正する必要があり、反映漏れによる不整合が生じます。", ko: "절차를 변경할 때마다 40곳을 수정해야 하며, 반영 누락으로 인한 불일치가 생깁니다." },
    B: { en: "実行時間が地域数に比例して伸び、1 地域の失敗が全体を止めることにもなります。", ko: "실행 시간이 지역 수에 비례해 늘고, 1개 지역의 실패가 전체를 멈추게도 됩니다." },
    C: { en: "正解です。定義を 1 つに保ったまま並行実行でき、手順の変更もすべての地域に一度で反映されます。", ko: "정답입니다. 정의를 1개로 유지한 채 병렬 실행할 수 있고, 절차 변경도 모든 지역에 한 번에 반영됩니다." },
    D: { en: "地域ごとに独立したモデルという業務要件そのものを変更することになります。", ko: "지역별로 독립된 모델이라는 업무 요건 자체를 변경하게 됩니다." }
  },
  explanationAll: {
    en: "同じ手順を多数の対象に適用する場合は、対象をパラメータとして受け取るパイプラインを 1 つ定義し、対象ごとに実行を並行して起動するのが適切です。定義が 1 つに保たれるため手順の変更が一度で全対象に反映され、実行は並行するため所要時間も対象数に比例しません。Agent Platform Pipelines では、コンパイル済みの 1 つのパイプラインに地域をパラメータとして渡して実行を起動できます。毎週の起動は Cloud Scheduler から、あるいは Managed Service for Apache Airflow の DAG から地域ごとの実行をまとめて発行する構成が取れます。",
    ko: "같은 절차를 다수의 대상에 적용하는 경우에는, 대상을 파라미터로 받는 파이프라인을 1개 정의하고 대상별로 실행을 병렬 기동하는 것이 적절합니다. 정의가 1개로 유지되므로 절차 변경이 한 번에 전 대상에 반영되고, 실행은 병렬이므로 소요 시간도 대상 수에 비례하지 않습니다. Agent Platform Pipelines에서는 컴파일된 1개의 파이프라인에 지역을 파라미터로 넘겨 실행을 기동할 수 있습니다. 매주 기동은 Cloud Scheduler에서, 또는 Managed Service for Apache Airflow의 DAG에서 지역별 실행을 한꺼번에 발행하는 구성을 취할 수 있습니다."
  },
  refs: [],
  keywords: [["地域ごとに独立した 40 個のモデル", "모델은 40개 유지(요건), 절차는 같음", "D 오답의 근거"], ["同じ手順で", "정의는 1개면 충분 → 복사 불필요", "A 오답의 근거"], ["地域をパラメータとして受け取る", "정의 1개 + 파라미터로 대상 전환 → 변경 한 번에 전 지역 반영", "C 정답"], ["地域ごとに並行して実行", "소요 시간이 지역 수에 비례 안 함, 실패도 지역 단위로 격리", "C 정답 / B 오답"], ["定義をコピー / 直列で 1 つずつ / 単一モデルに統合", "반영 누락 / 시간 ∝ 지역 수·전체 정지 / 요건 변경", "A, B, D 오답"]],
  keywordNote: "パラメータ = 파라미터, 並行して実行 = 병렬 실행, 直列 = 직렬, 反映漏れ = 반영 누락, 不整合 = 불일치, 保守 = 유지보수, コンパイル済み = 컴파일 완료, 発行 = 발행(기동 요청), 業務要件 = 업무 요건",
  whyWrong: "",
  whyRight: "<p>“같은 절차 × 40개 대상”은 <mark>정의 1개 + 대상 파라미터 + 병렬 실행</mark>의 전형입니다.</p><pre><code># 정의는 1개(컴파일 1번)\n@dsl.pipeline\ndef retrain(region: str): ...\ncompiler.Compiler().compile(retrain, \"retrain.yaml\")\n\n# 매주: Cloud Scheduler(또는 Airflow DAG)에서 지역별 실행을 한꺼번에 발행\nfor r in REGIONS:            # 40개\n    PipelineJob(template_path=\"retrain.yaml\",\n                parameter_values={\"region\": r}).submit()   # 병렬로 진행</code></pre><p>얻는 것: 절차 변경은 정의 1곳만 수정, 소요 시간은 지역 수에 비례하지 않음, 한 지역 실패는 그 실행만 재실행.</p>",
  others: {"A": "정의를 40개 복사하면 절차를 바꿀 때마다 40곳을 고쳐야 하고, 반영 누락으로 지역 간 불일치가 생깁니다(2세트 Q37과 같은 이유).", "B": "40개를 한 파이프라인에 직렬로 놓으면 시간이 지역 수에 비례하고, 한 지역 실패가 나머지를 멈춥니다.", "D": "단일 모델 통합은 “지역별 독립 모델”이라는 업무 요건을 바꾸는 것이라 기술 대책이 아닙니다."},
  rules: [["같은 절차를 여러 대상(지역·고객·상품군)에 반복", "<b>대상을 파라미터로 받는 파이프라인 1개 + 대상별 실행 병렬 기동</b>"], ["정기 기동", "Cloud Scheduler 또는 Airflow DAG에서 대상별 실행 발행"], ["정의 복사·직렬 거대 파이프라인·모델 통합", "오답(반영 누락·시간 ∝ 대상 수·요건 변경)"]],
  oneLine: "같은 절차로 지역별 모델 40개를 재학습하려면 지역을 파라미터로 받는 파이프라인을 하나만 정의하고, 지역별 실행을 병렬로 기동합니다.",
  tip: "“同じ手順” + 여러 대상 → 파라미터화 + 병렬. 2세트 Q37(파라미터화로 재사용)·5세트 Q37(의존 없으면 병렬)의 조합. “コピー”, “直列で 1 つずつ”, 요건 자체 변경은 오답 신호."
},
{
  id: 540,
  title: "파이프라인 실행 시간 대부분을 차지하는 단계 파악: 각 단계의 시작·종료 시각 기록으로 소요 시간 내역 시각화",
  added: "2026-12-13",
  tags: ["Agent Platform Pipelines", "병목", "실행 그래프", "ML Metadata", "Cloud Logging"],
  mine: "D",
  correct: "D",
  section: "5.1",
  freq: "mid",
  freqNote: "시험 가이드 5.1(파이프라인 운영)의 세부 확인 방법입니다. <b>단계별 시작·종료 시각 → 소요 시간 내역(콘솔 실행 그래프·ML Metadata·Cloud Logging) → 병목 단계만 대책</b>만 가져가면 됩니다.",
  question: {
    en: "Agent Platform Pipelines の実行で、どのステップが実行時間の大半を占めているのかを把握したいと考えています。最も適した手段はどれですか。",
    ko: "Agent Platform Pipelines 실행에서 어느 단계가 실행 시간의 대부분을 차지하고 있는지 파악하고 싶습니다. 가장 적합한 수단은 무엇입니까?"
  },
  options: {
    A: { en: "パイプライン全体の実行時間の推移だけを記録し、その増減から原因を推測する", ko: "파이프라인 전체 실행 시간의 추이만 기록하고, 그 증감으로 원인을 추측한다" },
    B: { en: "各ステップのソースコードの行数を比較し、長いものを時間がかかっていると判断する", ko: "각 단계 소스 코드의 줄 수를 비교하고, 긴 것을 시간이 걸린다고 판단한다" },
    C: { en: "すべてのステップのマシンタイプを統一し、同じ時間で終わるように調整する", ko: "모든 단계의 머신 유형을 통일하고, 같은 시간에 끝나도록 조정한다" },
    D: { en: "各ステップの開始時刻と終了時刻の記録を確認し、所要時間の内訳を可視化する", ko: "각 단계의 시작 시각과 종료 시각 기록을 확인하고, 소요 시간 내역을 시각화한다" }
  },
  explanation: {
    A: { en: "全体の時間からは、どのステップが原因かを特定できません。", ko: "전체 시간으로는 어느 단계가 원인인지 특정할 수 없습니다." },
    B: { en: "コードの量と実行時間には関係がなく、判断の根拠になりません。", ko: "코드의 양과 실행 시간에는 관계가 없어, 판단 근거가 되지 않습니다." },
    C: { en: "マシンタイプを揃えても処理の内容が異なる以上、所要時間は揃わず、原因の特定にもなりません。", ko: "머신 유형을 맞춰도 처리 내용이 다른 이상 소요 시간은 맞춰지지 않고, 원인 특정도 되지 않습니다." },
    D: { en: "正解です。ステップ単位の実行記録から所要時間を集計すれば、時間を占めている箇所を特定できます。", ko: "정답입니다. 단계 단위 실행 기록으로 소요 시간을 집계하면, 시간을 차지하고 있는 곳을 특정할 수 있습니다." }
  },
  explanationAll: {
    en: "パイプラインの実行では、各ステップの開始時刻と終了時刻が記録されます。これを集計してステップ単位の所要時間を可視化すれば、どこがボトルネックかを特定でき、そのステップに絞ってマシンタイプの見直し、並列度の調整、キャッシュの活用といった対策を検討できます。Agent Platform Pipelines では、コンソールの実行グラフでタスクごとの状態と所要時間を確認でき、実行の記録は ML Metadata に、各ステップの詳細なログは Cloud Logging に残ります。全体の時間だけを見ていても原因は特定できません。",
    ko: "파이프라인 실행에서는 각 단계의 시작 시각과 종료 시각이 기록됩니다. 이를 집계해 단계 단위 소요 시간을 시각화하면 어디가 병목인지 특정할 수 있고, 그 단계에 집중해 머신 유형 재검토, 병렬도 조정, 캐시 활용 같은 대책을 검토할 수 있습니다. Agent Platform Pipelines에서는 콘솔의 실행 그래프에서 태스크별 상태와 소요 시간을 확인할 수 있고, 실행 기록은 ML Metadata에, 각 단계의 상세 로그는 Cloud Logging에 남습니다. 전체 시간만 봐서는 원인을 특정할 수 없습니다."
  },
  refs: [],
  keywords: [["どのステップが実行時間の大半を", "단계 단위의 측정이 필요", "D 정답의 근거 / A 오답"], ["開始時刻と終了時刻の記録", "단계별 소요 시간 = 종료 − 시작 → 내역 시각화", "D 정답"], ["全体の実行時間の推移だけ", "어느 단계인지 특정 불가", "A 오답"], ["ソースコードの行数", "코드 양 ≠ 실행 시간", "B 오답"], ["マシンタイプを統一", "처리 내용이 달라 시간 안 맞음, 측정도 아님", "C 오답"]],
  keywordNote: "所要時間の内訳 = 소요 시간 내역, 可視化 = 시각화, ボトルネック = 병목, 開始時刻 / 終了時刻 = 시작 / 종료 시각, 実行グラフ = 실행 그래프, 集計 = 집계, 並列度 = 병렬도, 推移 = 추이",
  whyWrong: "",
  whyRight: "<p>“어느 단계인가”를 알려면 <mark>단계 단위로 측정</mark>해야 합니다. 파이프라인은 태스크마다 시작·종료 시각을 자동으로 남기므로 그것을 봅니다.</p><pre><code>확인 위치\n· 콘솔 실행 그래프 : 태스크별 상태·소요 시간(가장 빠른 확인)\n· ML Metadata     : 실행 기록(여러 실행 비교·집계)\n· Cloud Logging   : 단계별 상세 로그(단계 안에서 무엇이 느린지)\n\n병목 특정 후 그 단계만: 머신 유형 재검토 / 병렬도 조정 / 실행 캐시</code></pre><p>“측정 → 병목 특정 → 그 부분만 대책” 순서입니다.</p>",
  others: {"A": "전체 시간 추이로는 느려졌다는 사실만 알 뿐, 어느 단계 때문인지 알 수 없습니다.", "B": "코드 줄 수와 실행 시간은 무관합니다(짧은 코드가 대용량 데이터를 처리할 수 있음).", "C": "머신 유형을 통일해도 처리 내용이 달라 시간이 같아지지 않고, 병목을 특정하는 수단도 아닙니다."},
  rules: [["파이프라인에서 시간을 많이 쓰는 단계 파악", "<b>각 단계 시작·종료 시각 → 소요 시간 내역 시각화</b>(실행 그래프·ML Metadata·Cloud Logging)"], ["병목 특정 후", "그 단계만 머신·병렬도·캐시 대책"], ["전체 시간만·코드 줄 수·머신 통일", "오답"]],
  oneLine: "파이프라인 병목은 각 단계의 시작·종료 시각 기록으로 소요 시간 내역을 시각화해 특정하고, 그 단계에만 머신·병렬도·캐시 대책을 적용합니다.",
  tip: "“どのステップが” → 단계 단위 측정. 5세트 Q34(부하 테스트로 측정)·Q25(기여도 측정)와 같은 “추측하지 말고 측정” 패턴. 대책(Q36 샘플 모드·Q37 병렬·3세트 Q42 캐시)은 측정 후에."
}
];
