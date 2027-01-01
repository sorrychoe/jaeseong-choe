import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { BsMortarboardFill } from 'react-icons/bs';

// Single source of truth for site-wide metadata.
// Override the domain per-environment with NEXT_PUBLIC_SITE_URL.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://jaeseongchoe.vercel.app'
).replace(/\/$/, '');

export const TITLE =
  'Jaeseong Choe | Computational Social Science & Data Analytics';

export const DESCRIPTION =
  'Jaeseong Choe (최재성) studies media discourse and public opinion with NLP and topic modeling, and builds open-source research software in R, Julia, and Python.';


// Research interests as listed on the CV, surfaced in the About section.
export const RESEARCH_INTERESTS = [
  'Computational Social Science',
  'Computational Discourse Analysis',
  'Political Communication',
  'Media Representation',
];

// Profile links shown in the About section and the footer.
export const PROFILE_LINKS = [
  { href: 'https://github.com/sorrychoe', label: 'GitHub', icon: 'github', Icon: FaGithub },
  {
    href: 'https://www.linkedin.com/in/sorrychoe/',
    label: 'LinkedIn',
    icon: 'linkedin',
    Icon: FaLinkedin,
  },
  {
    href: 'https://www.dbpia.co.kr/author/authorDetail?ancId=723491585',
    label: 'DBpia',
    icon: 'dbpia',
    Icon: BsMortarboardFill,
  },
];

const ICON_BOOKSTACK = 'https://cdn.simpleicons.org/bookstack/FFFFFF';
const ICON_GITBOOK = 'https://cdn.simpleicons.org/gitbook/FFFFFF';
const ICON_GITHUB = 'https://cdn.simpleicons.org/Github/FFFFFF';
const ICON_PYPI = 'https://cdn.simpleicons.org/pypi/FFFFFF';
const ICON_CHROME = 'https://cdn.simpleicons.org/googlechrome/FFFFFF';

export const publications = [
  {
    slug: 'media-coverage-mental-illness-social-stigma',
    title:
      'Media Coverage of Mental Illness and the Reproduction of Social Stigma',
    titleKo:
      '언론의 정신질환 보도 경향과 사회적 낙인의 재생산: 한국 주요 일간지의 양극성 장애, 우울증, 조현병 보도 분석을 중심으로',
    description:
      'An analysis of coverage of bipolar disorder, depression, and schizophrenia in major Korean newspapers.',
    authors: ['Jaewon Joo', 'Jaeseong Choe'],
    venue: 'Korean Journal of Journalism & Communication',
    year: 2026,
    volume: 'Vol. 70, No. 3',
    pages: '271-312',
    keywords: [
      'Mental illness',
      'Bipolar Disorder',
      'Schizophrenia',
      'Depression',
      'Topic modeling',
    ],
    summary: [
      'In South Korea, media coverage of incidents involving mental illness has been continuous and pervasive, raising concerns that it may foster biased public discourse about specific disorders and reinforce social stigma. This study examines how major news outlets have represented mental illnesses—and how those representations have changed over time—focusing on schizophrenia, depression, and bipolar disorder in articles published by six leading Korean newspapers (Chosun Ilbo, Dong-A Ilbo, Hankyoreh, Kyunghyang Shinmun, Hankook Ilbo, and Seoul Shinmun) from January 1, 1960 to December 31, 2024. The study period begins in 1960, when Western-style psychiatry became institutionally established in Korea and mental illness began circulating as a matter of public discourse through mass media. Using BigKinds, the NAVER News Library, and web crawling, we collected 53,051 articles (6,425 on schizophrenia; 43,719 on depression; 2,907 on bipolar disorder) and conducted TF–IDF word-frequency analysis and BERTopic-based topic modeling to identify dominant representational patterns and their temporal trajectories.',
      'Across all three disorders, high-frequency terms consistently mixed medical-context words such as ‘mental’, ‘treatment’, and ‘patient’ with negative terms including ‘crime’, ‘suicide’, and ‘incident’. Schizophrenia and bipolar disorder were especially reported through the lens of serious crimes and accidents, while depression coverage was strongly tied to suicide. Using the BERTopic model, schizophrenia coverage was classified into topics including crime-related trials, violent crime, art, and social health issues. Bipolar disorder coverage concentrated on incidents, accidents, and celebrity figures, whereas depression appeared across broader social contexts—including art, pharmaceuticals, social trauma, and sexual violence.',
      'Temporal analysis revealed that crime- and incident-centered reporting increased markedly following specific triggering events: schizophrenia coverage spiked after the 2016 Gangnam Station murder; depression coverage surged following the 2009 Jang Ja-yeon suicide case and the 2018 Gangseo PC Room murder; and bipolar disorder coverage intensified around high-profile cases involving public figures in 2013 and 2019. Analysis of media partisanship showed that conservative outlets more prominently featured crime- and incident-centered topics in coverage of bipolar disorder and depression. In schizophrenia coverage, however, crime-related topics ranked relatively high across all outlets regardless of political orientation, suggesting that stigmatizing frames around schizophrenia transcend ideological boundaries. Progressive outlets tended to contextualize mental illness within structural and social conditions, while centrist outlets displayed a more pragmatic balance between medical and incident-based framing.',
      'These reporting patterns risk reinforcing social stigma and distancing individuals with mental illness from appropriate treatment and social support. This study highlights the importance of examining how media representations of mental illness are structured over time, and urges a shift toward more balanced, rights-based, and medically informed reporting on mental health in Korea.',
    ],
    summaryKo: [
      '최근 한국사회에서는 정신질환과 관련된 사건·사고 소식이 끊이지 않고 보도된다. 이러한 언론보도는 자칫 특정 질병에 대한 편향된 담론을 형성할 수 있다는 점에서 주목할 만하다. 이에 본 연구는 현대식 정신의학 체계가 도입된 1960년부터 2024년까지 대한민국 주요 언론사 6곳(조선일보, 동아일보, 한겨레, 경향신문, 한국일보, 서울신문)에서 보도된 정신질환 특히 양극성 장애, 우울증, 조현병 관련 기사에 대한 언론의 재현 양상과 그 변화를 심층적으로 살펴보았다. 이를 위해 빅카인즈, 네이버 뉴스 라이브러리, 언론사 웹페이지 크롤링을 활용하여 총 53,051건의 기사(양극성 장애 2,907건, 우울증 43,719건, 조현병 6,425건)를 수집하였으며, 이후에는 TF-IDF 기반의 단어 빈도 분석과 딥러닝 기반의 토픽 모델링(BERTopic)을 시행하였다.',
      '분석 결과, 세 질환 모두 언론보도에서 ‘정신’, ‘치료’, ‘환자’ 등 의학적 맥락과 함께 ‘범죄’, ‘자살’, ‘사건’과 같은 부정적인 키워드가 높은 빈도를 보였다. 특히 양극성 장애와 조현병은 강력범죄 및 사건 사고 중심의 보도가 두드러졌고, 우울증은 자살과 연관된 보도가 높은 비율을 차지했다.',
      'BERTopic 모델을 통해 양극성 장애는 사건·사고 및 연예인 관련 토픽으로, 우울증은 예술, 의약물, 사회적 트라우마 및 성폭력 등 보다 다양한 사회적 맥락에서, 조현병은 범죄 관련 재판, 강력범죄, 예술 및 사회보건 이슈 등으로 보도되는 경향을 밝혀냈다. 또한, 언론의 정파성과 정신질환의 부정적 재현 간 연관 양상을 분석한 결과, 양극성 장애와 우울증 보도에서는 보수 성향 언론에서 범죄 및 사건·사고 중심 토픽이 상대적으로 두드러졌으며, 조현병 보도에서는 정파성과 무관하게 전체적으로 범죄 관련 토픽의 순위가 상대적으로 높게 나타났다.',
      '이러한 보도 행태는 정신질환에 대한 사회적 낙인을 강화하여 정신질환자들이 적절한 치료와 사회적 지원으로부터 멀어지게 할 수 있다는 점에서 사회적 문제를 내포한다. 본 연구는 언론이 정신질환을 다루는 방식이 사회적 인식과 태도 형성에 강력한 영향을 미친다는 점을 강조하며, 정신질환에 대한 균형 잡히고 책임 있는 보도의 필요성을 제언한다.',
    ],
    links: [
      {
        href: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12889989',
        icon: ICON_BOOKSTACK,
        label: 'DBpia',
      },
      {
        href: 'https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003351985',
        icon: ICON_GITBOOK,
        label: 'KCI',
      },
      {
        href: 'https://github.com/sorrychoe/media_coverage_of_mental_illness',
        icon: ICON_GITHUB,
        label: 'GitHub',
      },
    ],
  },
  {
    slug: 'neo-nationalism-gukppong-youtube-shorts',
    title:
      "Softened Neo-nationalist Public Sphere and Affective Reception of 'Gukppong' Content",
    titleKo:
      "연성화된 신(新)민족주의 공론장과 '국뽕' 콘텐츠의 정동적 수용: sBERT 임베딩과 K-Means 클러스터링을 활용한 유튜브 쇼츠 댓글 분석을 중심으로",
    description:
      'An analysis of YouTube Shorts comments using sBERT embeddings and K-means clustering.',
    authors: ['Jaewon Joo', 'Jaeseong Choe', 'Jisoo Kim'],
    venue: 'The Journal of the Korea Contents Association',
    year: 2026,
    volume: 'Vol. 26, No. 3',
    pages: '421-434',
    keywords: [
      'Nationalism',
      'YouTube Shorts',
      'Comment',
      'Gukppong',
      'sBERT',
      'K-Means clustering'
    ],
    summary: [
      'This study examines how “Gukppong content,” a form of soft nationalism prevalent on YouTube in South Korea, is amplified and reproduced through comment spaces and user participation. Using Sentence-BERT–based embeddings and K-means clustering on top comments from ten channels, the results show that Korean new nationalism is predominantly articulated through antagonism toward external “others,” particularly within culture war–oriented discourse. Moreover, higher author revisit rates in the “culture war/anti-China sentiment” and “historical/political nationalism” clusters reveal the presence of a loyal core user group that actively sustains these discourses. The findings suggest that new nationalist discourse is amplified and consolidated through affective participation in platform environments with limited critical engagement.',
    ],
    summaryKo: [
      '본 연구는 최근 한국 사회에서 유튜브를 통해 확산되는 이른바 ‘국뽕’ 콘텐츠에 내재한 연성화된 민족주의 담론이 댓글 공간에서 어떻게 확대·재생산되는지 수용자의 참여 양식을 중심으로 분석하고자 한다. 이를 위해 유튜브 쇼츠 채널 10곳에서 수집한 상위 댓글 데이터를 대상으로 Sentence-BERT(sBERT) 기반 임베딩과 K-Means 클러스터링 분석을 수행하였다. 분석 결과, ‘문화 전쟁/혐중 정서’ 군집이 가장 큰 비중을 차지하며, 오늘날 한국의 신민족주의가 긍정적 자기 정체성보다는 외부의 ‘타자’와의 대립을 통해 형성되고 있음을 확인 하였다. 특히 ‘개별 영웅 서사’ 군집은 평균 댓글 길이와 댓글 길이 KL Divergence 지표에서 극단적 특성을 보여, 짧고 반복적인 찬사를 통해 이데올로기가 효율적으로 재생산되는 숏폼 플랫폼 친화적 소통 방식임을 시사한다. 또한 ‘문화 전쟁/혐중 정서’와 ‘역사·정치적 민족주의’ 군집에서는 높은 작성자 재방문율이 관찰되어, 해당 담론을 지속적으로 주도하는 핵심 이용자층의 존재가 확인되었다. 이러한 결과는 플랫폼 환경에서 정체성의 문화정치가 감각적·정동적 참여를 중심으로 재구성되며, 비판적 사고의 개입 없이 신민족주의 담론이 확산·고착화되는 양상을 보여준다.',
    ],
    links: [
      {
        href: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12731248',
        icon: ICON_BOOKSTACK,
        label: 'DBpia',
      },
      {
        href: 'https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003321043',
        icon: ICON_GITBOOK,
        label: 'KCI',
      },
      {
        href: 'https://github.com/sorrychoe/softened_neo-nationalism_in_youtube',
        icon: ICON_GITHUB,
        label: 'GitHub',
      },
    ],
  },
];

// Conference presentations listed on the Research tab, newest first.
export const conferences = [
  {
    title:
      'Structural Changes and Politicization in Public Broadcasting Discourse after Democratization: An Analysis of Media Coverage Using Structural Topic Modeling (STM)',
    authors: ['Jaewon Joo', 'Jaeseong Choe'],
    year: 2026,
    venue: 'Autumn Conference of the Korean Association for Broadcasting & Telecommunication Studies',
    links: [
      {
        href: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE13072447',
        icon: ICON_BOOKSTACK,
        label: 'DBpia',
      },
    ],
  },
  {
    title:
      "Softened Neo-Nationalist Public Sphere and Affective Reception of 'Gukppong' Content: An Analysis of YouTube Shorts Comments Using sBERT Embeddings and K-means Clustering",
    authors: ['Jaewon Joo', 'Jaeseong Choe', 'Jisoo Kim'],
    year: 2025,
    venue: 'Autumn Conference of the Korean Association for Communication and Information Studies',
    links: [
      {
        href: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12547679',
        icon: ICON_BOOKSTACK,
        label: 'DBpia',
      },
    ],
  },
  {
    title:
      'A Study on Publicness Discourse in the Debate Over Korean Public Broadcasting: Focusing on an Analysis of News Editorials Using Structural Topic Modeling (STM)',
    authors: ['Jaewon Joo', 'Jaeseong Choe'],
    year: 2025,
    venue: 'Autumn Conference of the Korean Association for Broadcasting & Telecommunication Studies',
    links: [
      {
        href: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12480933',
        icon: ICON_BOOKSTACK,
        label: 'DBpia',
      },
    ],
  },
  {
    title:
      'Representation Patterns of Mental Illness in Korean Media: Focusing on the Cases of Bipolar Disorder, Depression, and Schizophrenia',
    authors: ['Jaewon Joo', 'Jaeseong Choe'],
    year: 2025,
    venue: 'Spring Conference of the Korean Society for Journalism & Communication Studies',
    links: [
      {
        href: 'https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE12241858',
        icon: ICON_BOOKSTACK,
        label: 'DBpia',
      },
    ],
  },
];

export const projects = [
  {
    slug: 'topicsovertime',
    group: 'topic-modeling',
    title: 'topicsovertime',
    role: 'Owner',
    description: 'An R package with a C++ (Rcpp) Gibbs sampler for the Topics over Time topic model.',
    keywords: ['R', 'C++', 'Topic modeling', 'Open source'],
    summary: [
      'An R implementation of the Topics over Time (TOT) model of Wang and McCallum (2006): an LDA-style topic model in which each topic also has a Beta distribution over continuous time, so topics are shaped by both word co-occurrence and when documents were written — without slicing time into periods or assuming Markov dynamics.',
      'Inference uses collapsed Gibbs sampling written in C++ via Rcpp. A fitted model plots topic trends over time and predicts the topic proportions and timestamps of new documents. The package accepts quanteda and tm document-term matrices, simulates synthetic corpora, and documents where it departs from a literal reading of the paper.',
      'Officially released on CRAN (current version 0.1.0).',
    ],
    summaryKo: [
      'Wang과 McCallum(2006)의 Topics over Time(TOT) 모델을 R로 구현한 패키지입니다. TOT는 각 토픽이 단어 분포와 함께 연속 시간에 대한 베타 분포를 갖는 LDA 계열 토픽 모델로, 시간을 구간으로 나누거나 마르코프 동역학을 가정하지 않고 단어 공기 관계와 문서 작성 시점을 함께 반영해 토픽을 찾습니다.',
      '추론은 Rcpp 기반 C++로 구현한 collapsed Gibbs 샘플링을 사용합니다. 학습한 모델로 시간에 따른 토픽 추이를 그리고, 새 문서의 토픽 비율과 작성 시점을 예측할 수 있습니다. quanteda와 tm의 문서-단어 행렬을 지원하고, 합성 코퍼스 시뮬레이션 기능과 함께 논문을 그대로 구현하지 않은 부분도 문서로 밝혀 두었습니다.',
      'CRAN에 정식 릴리스되었습니다(현재 버전 0.1.0).',
    ],
    links: [
      {
        href: 'https://CRAN.R-project.org/package=topicsovertime',
        icon: 'https://cdn.simpleicons.org/r/FFFFFF',
        label: 'CRAN',
      },
      {
        href: 'https://sorrychoe.github.io/topicsovertime/',
        icon: ICON_GITBOOK,
        label: 'Documentation',
      },
      {
        href: 'https://github.com/sorrychoe/topicsovertime',
        icon: ICON_GITHUB,
        label: 'GitHub',
      },
    ],
  },
  {
    slug: 'semantictopics-jl',
    group: 'topic-modeling',
    title: 'SemanticTopics.jl',
    role: 'Owner',
    description: 'A pure-Julia package for topic modeling with document embeddings, following the BERTopic approach.',
    keywords: ['Julia', 'Topic modeling', 'BERTopic', 'Document embeddings', 'Open source'],
    summary: [
      'A topic-modeling package written in pure Julia. Following BERTopic (Grootendorst, 2022), it reduces document embeddings with UMAP, clusters them with HDBSCAN or k-means, and describes each cluster by its c-TF-IDF words. Users supply the words and embeddings, so any tokenizer and embedding model works, including KiwiKorean.jl for Korean text.',
      'It also merges similar topics, reassigns outliers, finds representative documents, and tracks topics over time. Given the same embeddings and words, its results are about the same as Python’s BERTopic on 20 Newsgroups (18,846 posts) in cluster purity, topic coherence, and topic diversity.',
      'Submitted to the Julia General registry and awaiting merge.',
    ],
    summaryKo: [
      '순수 Julia로 구현한 문서 임베딩 기반 토픽 모델링 패키지입니다. BERTopic(Grootendorst, 2022)의 방식을 따라 UMAP으로 임베딩 차원을 줄이고, HDBSCAN 또는 k-means로 군집화한 뒤, c-TF-IDF로 각 군집의 주요 단어를 뽑습니다. 단어와 임베딩을 사용자가 직접 넣는 구조라 어떤 토크나이저와 임베딩 모델이든 쓸 수 있으며, 한국어에는 KiwiKorean.jl을 함께 사용할 수 있습니다.',
      '비슷한 토픽 병합, 이상치 재배정, 대표 문서 추출, 시간에 따른 토픽 추이 분석도 지원합니다. 같은 임베딩과 단어를 넣어 20 Newsgroups(18,846건)로 비교한 결과, 군집 순도, 토픽 일관성, 토픽 다양성이 Python BERTopic과 비슷한 수준이었습니다.',
      'Julia 공식 레지스트리(General)에 등록을 신청해 병합을 기다리고 있습니다.',
    ],
    links: [
      // TODO: uncomment once registered.
      // {
      //   href: 'https://platform.juliahub.com/ui/Packages/General/SemanticTopics',
      //   icon: 'https://cdn.simpleicons.org/julia/FFFFFF',
      //   label: 'JuliaHub',
      // },
      {
        href: 'https://github.com/sorrychoe/SemanticTopics.jl',
        icon: ICON_GITHUB,
        label: 'GitHub',
      },
    ],
  },
  {
    slug: 'kiwi',
    group: 'tokenizer',
    title: 'Kiwi',
    role: 'Contributor',
    description: 'An open-source Korean morphological analyzer written in C++, created by bab2min.',
    keywords: ['C++', 'Korean NLP', 'Morphological analysis', 'Open source'],
    summary: [
      'Kiwi (Korean Intelligent Word Identifier) is an open-source Korean morphological analyzer written in C++ and maintained by bab2min, designed for speed and general-purpose use. It follows the Sejong part-of-speech tag set, is trained on the Sejong and Modu corpora, and reports about 87% accuracy on web text and 94% on written text.',
      'A lightweight built-in language model resolves ambiguous morphemes, and the library also offers sentence splitting, typo correction, and multithreading for large volumes of text. Beyond C++, it can be used from C, Python, Java, C#, and Android.',
      'I am a contributor to the project.',
    ],
    summaryKo: [
      'Kiwi(지능형 한국어 형태소 분석기)는 bab2min님이 개발·관리하는 C++ 기반 오픈소스 한국어 형태소 분석기로, 빠른 속도와 범용적인 성능을 지향합니다. 세종 품사 태그 체계를 따르고 세종계획 말뭉치와 모두의 말뭉치로 학습했으며, 공식 문서 기준으로 웹 텍스트는 약 87%, 문어 텍스트는 약 94%의 정확도를 보입니다.',
      '자체 경량 언어 모델로 모호한 형태소를 구분하고, 문장 분리와 오타 교정, 대량의 텍스트를 빠르게 처리하는 멀티스레딩을 지원합니다. C++ 외에 C, Python, Java, C#, Android에서도 사용할 수 있습니다.',
      '이 프로젝트에 기여자(Contributor)로 참여하고 있습니다.',
    ],
    links: [
      {
        href: 'https://kiwi.bab2min.pe.kr',
        icon: ICON_CHROME,
        label: 'Website',
      },
      {
        href: 'https://github.com/bab2min/Kiwi',
        icon: ICON_GITHUB,
        label: 'GitHub',
      },
    ],
  },
  {
    slug: 'kiwikorean-jl',
    group: 'tokenizer',
    title: 'KiwiKorean.jl',
    role: 'Owner',
    description: 'A Julia package that calls the Kiwi C API directly for Korean morphological analysis.',
    keywords: ['Julia', 'Korean NLP', 'Morphological analysis', 'Open source'],
    summary: [
      'A Julia package for Korean morphological analysis that calls the C API of Kiwi, an open-source Korean morphological analyzer, directly through ccall, so it needs no Python or Java. The Kiwi library and model are installed automatically on Linux, macOS, Windows, and FreeBSD.',
      'It provides tokenization, part-of-speech tagging, noun extraction, sentence splitting, and spacing correction, along with dictionary-form lemmas, character positions for every token, user dictionaries, typo correction, and unsupervised extraction of new words from a corpus. It can also analyze a text column of a DataFrame or CSV file directly, and its output feeds straight into TextAnalysis.jl for document-term matrices and TF-IDF.',
      'Officially released in the Julia General registry (current version 0.2.0).',
    ],
    summaryKo: [
      '오픈소스 한국어 형태소 분석기 Kiwi의 C API를 ccall로 직접 호출하는 Julia 형태소 분석 패키지로, Python이나 Java 없이 동작합니다. Linux, macOS, Windows, FreeBSD에서 Kiwi 라이브러리와 모델이 자동으로 설치됩니다.',
      '토큰화, 품사 태깅, 명사 추출, 문장 분리, 띄어쓰기 교정을 제공하며, 기본형(lemma) 복원, 토큰별 원문 위치, 사용자 사전, 오타 교정, 코퍼스 기반 비지도 신조어 추출도 지원합니다. DataFrame이나 CSV의 텍스트 열을 바로 분석할 수 있으며, 결과는 TextAnalysis.jl에 바로 넣어 문서-단어 행렬과 TF-IDF를 계산할 수 있습니다.',
      'Julia 공식 레지스트리(General)에 정식 릴리스되었습니다(현재 버전 0.2.0).',
    ],
    links: [
      {
        href: 'https://platform.juliahub.com/ui/Packages/General/KiwiKorean',
        icon: 'https://cdn.simpleicons.org/julia/FFFFFF',
        label: 'JuliaHub',
      },
      {
        href: 'https://github.com/sorrychoe/KiwiKorean.jl',
        icon: ICON_GITHUB,
        label: 'GitHub',
      },
    ],
  },
  {
    slug: 'pybigkinds',
    group: 'news',
    title: 'pyBigKinds',
    role: 'Owner',
    description: 'A Python package for analyzing BigKinds news exports.',
    keywords: ['Python', 'Text mining', 'BigKinds', 'Streamlit', 'Open source'],
    summary: [
      'An open-source Python toolkit for analyzing exports from BigKinds — the Korea Press Foundation’s news database. Version 2.0 adds a no-code web app built on Streamlit: upload BigKinds Excel files and get outlet-level article counts, keyword frequencies and word clouds, TF-IDF, clustering and dimensionality reduction, and LDA and association rules, with every table downloadable as CSV and every chart as PNG.',
      'BigKinds exports at most 20,000 articles at a time, so read_bigkinds() merges files downloaded over separate periods and removes duplicate articles. The same analyses remain available as low-code Python functions such as press_counter() and keywords_wordcloud(). Heavier dependencies moved into optional extras ([ml], [app]); v1 code runs unchanged except that lda() and association() now need the [ml] extra.',
      'Officially released on PyPI (current version 2.0.0).',
    ],
    summaryKo: [
      '한국언론진흥재단의 뉴스 데이터베이스 BigKinds에서 내려받은 데이터를 분석하는 오픈소스 Python 툴킷입니다. 2.0 버전에서 Streamlit 기반 No-Code 웹 앱을 추가했습니다. BigKinds 엑셀 파일을 올리면 언론사별 기사 수, 키워드 빈도와 워드클라우드, TF-IDF, 군집·차원축소, LDA·연관규칙 분석을 제공하며, 모든 표는 CSV로, 그림은 PNG로 내려받을 수 있습니다.',
      'BigKinds는 한 번에 20,000건까지만 내보낼 수 있어, read_bigkinds()가 기간을 나눠 받은 여러 파일을 하나로 합치고 중복 기사를 제거합니다. 같은 분석을 press_counter(), keywords_wordcloud() 같은 로우코드 Python 함수로도 쓸 수 있습니다. 무거운 의존성은 선택 설치([ml], [app])로 분리했으며, lda()와 association()에 [ml]이 필요해진 것 외에는 v1 코드가 그대로 동작합니다.',
      'PyPI에 정식 릴리스되었습니다(현재 버전 2.0.0).',
    ],
    links: [
      {
        href: 'https://pypi.org/project/pyBigKinds/',
        icon: ICON_PYPI,
        label: 'PyPI',
      },
      {
        href: 'https://github.com/sorrychoe/pyBigKinds',
        icon: ICON_GITHUB,
        label: 'GitHub',
      },
    ],
  },
    {
    slug: 'knewsr',
    group: 'news',
    title: 'knewsr',
    role: 'Owner',
    description: 'An R package that collects, preprocesses, and text-mines Korean news from files, APIs, and RSS feeds.',
    keywords: ['R', 'Text mining', 'Korean news', 'Open source'],
    summary: [
      'An R package that automates collecting and preprocessing Korean news data and runs basic text analysis in a few lines of code. Excel, CSV, and JSON files (including BigKinds exports), any data frame with title and body columns, the Naver News Search API, and RSS/Atom feeds all go into the same pipeline.',
      'It computes term and document frequencies, TF-IDF, sparse document-term matrices, n-grams, co-occurrence, keyness between groups, and term trends over time, with a plotting function for each. It succeeds RBigKinds, which handled only BigKinds exports, and comes with a pkgdown documentation site.',
      'Submitted to CRAN and currently under review.',
    ],
    summaryKo: [
      '한국어 뉴스 데이터의 수집과 전처리를 자동화하고, 기초 텍스트 분석을 몇 줄의 R 코드로 끝내는 패키지입니다. Excel·CSV·JSON 파일(BigKinds 내보내기 포함), 제목·본문 컬럼이 있는 data.frame, 네이버 뉴스 검색 API, RSS/Atom 피드를 모두 같은 파이프라인에 넣을 수 있습니다.',
      '단어·문서 빈도, TF-IDF, 희소 문서-단어 행렬(DTM), n-gram, 공기어, 집단 간 키니스(keyness), 기간별 단어 추이를 계산하고 각각을 시각화합니다. BigKinds 데이터만 다루던 RBigKinds를 대체하며, pkgdown 문서 사이트를 함께 제공합니다.',
      'CRAN에 제출하여 현재 심사 중입니다.',
    ],
    links: [
      // {
      //   href: 'https://CRAN.R-project.org/package=knewsr',
      //   icon: 'https://cdn.simpleicons.org/r/FFFFFF',
      //   label: 'CRAN',
      // },
      {
        href: 'https://sorrychoe.github.io/knewsr/',
        icon: ICON_GITBOOK,
        label: 'Documentation',
      },
      {
        href: 'https://github.com/sorrychoe/knewsr',
        icon: ICON_GITHUB,
        label: 'GitHub',
      },
    ],
  },
  // {
  //   slug: 'versetype',
  //   group: 'ai',
  //   title: 'VerseType',
  //   description: 'A typing web app for memorizing the church’s monthly Bible verse.',
  //   keywords: ['TypeScript', 'PWA', 'Web development'],
  //   summary: [
  //     'A progressive web app for Heaven’s Voice Church members to memorize the monthly Bible verse by typing it out, highlighting mistyped characters in real time and offering a mode that hides the verse text for unassisted practice.',
  //     'It works offline after the first load, records daily attendance once a verse is typed correctly in full, and ships a new year of verses every January; it installs to the home screen directly from the browser, with no app store needed.',
  //   ],
  //   summaryKo: [
  //     '하늘소리교회 교인들이 이달의 성경 말씀을 타이핑하며 암송하도록 돕는 PWA입니다. 틀린 글자를 실시간으로 표시하고, 원문을 가리고 연습하는 모드를 지원합니다.',
  //     '처음 접속한 뒤에는 오프라인으로도 사용할 수 있으며, 말씀을 끝까지 맞게 입력하면 출석이 기록됩니다. 매년 1월에 한 해 치 말씀이 새로 배포되고, 앱스토어 없이 브라우저에서 바로 홈 화면에 설치할 수 있습니다.',
  //   ],
  //   links: [
  //     { href: 'https://www.heavensvoicechurch.com/VerseType/', icon: ICON_CHROME, label: 'Website' },
  //     { href: 'https://github.com/sorrychoe/VerseType', icon: ICON_GITHUB, label: 'GitHub' },
  //   ],
  // },
  {
    slug: 'bible-ai',
    group: 'ai',
    title: 'Bible AI',
    description: 'A retrieval-augmented chatbot that recommends Bible verses for a worry you describe.',
    keywords: ['LLM', 'Retrieval-augmented generation', 'Bible'],
    summary: [
      'A retrieval-augmented chatbot linked from the Heaven’s Voice Church website. It embeds verses from the Bible and, given a worry or concern typed in by the user, retrieves the passages that speak to it most closely before an LLM composes a response grounded in them.',
      'Due to copyright restrictions, the source code is kept private; only the deployed Streamlit app is public.',
    ],
    summaryKo: [
      '하늘소리교회 웹페이지에 연결된 검색 증강(RAG) 챗봇입니다. 성경 구절을 임베딩해 두고, 사용자가 적은 고민과 가장 가까운 구절을 검색한 뒤 그 구절에 근거해 LLM이 답변을 구성합니다.',
      '저작권 이슈로 인해 소스 코드는 비공개이며, 배포된 Streamlit 앱만 공개합니다.',
    ],
    links: [
      { href: 'https://www.heavensvoicechurch.com/bible-ai/', icon: ICON_CHROME, label: 'Website' },
    ],
  },
  {
    slug: 'creationism-chatbot',
    group: 'ai',
    title: 'Creationism Chatbot',
    description: 'A retrieval-augmented LLM chatbot for a Creation and Evolution course.',
    keywords: ['LLM', 'Retrieval-augmented generation', 'Education'],
    summary: [
      'A retrieval-augmented chatbot built on the OpenAI API for Handong Global University’s "Creation and Evolution" course, grounding its answers in course materials gathered by its own crawler and indexed in a vector store rather than the model’s general knowledge.',
      'A Makefile-driven pipeline collects and preprocesses the source material, builds the embeddings, and launches the Q&A interface.',
    ],
    summaryKo: [
      '한동대학교 교과목 "창조와 진화" Q&A를 위해 OpenAI API로 구현한 검색 증강(RAG) 챗봇입니다. 모델의 일반 지식이 아니라, 자체 크롤러로 수집해 벡터 저장소에 색인한 강의 자료에 근거해 답변합니다.',
      'Makefile 기반 파이프라인으로 자료 수집·전처리, 임베딩 생성, 질의응답 인터페이스 실행을 한 번에 처리합니다.',
    ],
    links: [
      { href: 'https://github.com/sorrychoe/Creationism_Chatbot', icon: ICON_GITHUB, label: 'GitHub' },
    ],
  },
  {
    slug: 'wordcard',
    group: 'ai',
    title: 'WordCard',
    description: 'A web service that turns church sermons into Instagram card news.',
    keywords: ['Python', 'Streamlit', 'OpenAI API', 'Instagram API', 'Automation'],
    summary: [
      'A web service that turns sermon manuscripts into card news for a church. Users type in a sermon or upload an HWP file, optionally have it summarized with the OpenAI API, and get a set of 4:5 or 1:1 card images in one of three templates. Each card can be edited, downloaded as PNG, or posted directly to the church’s Instagram account.',
      'It handles Bible book names and abbreviations, Korean line breaking, and duplicate-post prevention. Built with Streamlit and Pillow, it replaces an earlier desktop app, so users on Windows or Mac need only a browser and a shared password.',
    ],
    summaryKo: [
      '설교문을 교회 카드뉴스로 만드는 웹서비스입니다. 설교문을 직접 입력하거나 HWP 파일로 올리고, 필요하면 OpenAI API로 요약한 뒤, 세 가지 템플릿 중 하나로 4:5 또는 1:1 비율의 카드 이미지를 만듭니다. 카드는 한 장씩 편집할 수 있으며, PNG로 내려받거나 교회 인스타그램 계정에 바로 게시할 수 있습니다.',
      '성경 책명과 약칭 인식, 한글 줄바꿈, 중복 게시 방지를 지원합니다. Streamlit과 Pillow로 개발했으며, 기존 데스크톱 앱을 웹으로 전환해 Windows와 Mac 어디서나 설치 없이 브라우저와 공유 비밀번호만으로 사용할 수 있습니다.',
    ],
    links: [
      { href: 'https://github.com/sorrychoe/WordCard', icon: ICON_GITHUB, label: 'GitHub' },
    ],
  },
  {
    slug: 'youtube-seller-analysis',
    group: 'ai',
    title: 'YouTube Seller Finder',
    description: 'A web app that finds YouTube sellers for a product, ranks them with AI, and manages outreach.',
    keywords: ['Python', 'Streamlit', 'OpenAI API', 'YouTube Data API', 'Influencer marketing'],
    summary: [
      'A Streamlit web app for sourcing YouTube sellers to advertise a product. Given a product keyword, it finds channels that have actually posted videos about it, computes indicators such as average views, views per subscriber, past ads, and comments showing purchase intent, and has an OpenAI model read each channel and assign an outreach priority (A, B, C, or exclude) with its reasons. If the AI call fails, rule-based grades take over.',
      'It covers the whole workflow: shortlisting within a budget, drafting and sending proposal emails, and tracking negotiations and campaign results. Once five or more campaigns are recorded, the scoring weights are recalibrated against actual sales.',
    ],
    summaryKo: [
      '상품을 광고할 유튜브 셀러를 찾는 Streamlit 웹 앱입니다. 상품 키워드를 넣으면 관련 영상을 실제로 올린 채널을 찾아 평균 조회수, 구독자 대비 조회수, 광고 이력, 구매 의향 댓글 등의 지표를 계산하고, OpenAI 모델이 채널마다 근거를 읽어 섭외 우선순위(A/B/C/제외)와 이유를 제시합니다. AI 호출에 실패하면 규칙 기준 등급으로 대신합니다.',
      '예산에 맞춘 후보 선정, 제안 메일 작성과 발송, 협상 진행과 캠페인 결과 관리까지 한 흐름으로 처리합니다. 캠페인 결과가 5개 이상 쌓이면 실제 판매 성과에 맞춰 점수 가중치를 보정합니다.',
    ],
    links: [
      { href: 'https://github.com/sorrychoe/youtube-seller-analysis', icon: ICON_GITHUB, label: 'GitHub' },
    ],
  },
  {
    slug: 'slack-weather-bot',
    group: 'ai',
    title: 'Slack Weather Bot',
    description: 'A Go Slack bot for weather queries.',
    keywords: ['Go', 'Slack Events API', 'Cloud Run', 'Socket Mode', 'Automation'],
    summary: [
      'A Slack bot written in Go: type “{area} 날씨” (for example, “영등포구 날씨”) in a channel the bot has been invited to, and it scrapes Naver weather for that area and replies right away — inside the thread if the message was in one, or with the reason when the area cannot be found.',
      'It runs in one of two modes, picked automatically by whether SLACK_SIGNING_SECRET is set: an HTTP mode for serverless hosting such as Google Cloud Run, which scales to zero between requests and ignores Slack’s retries so each question is answered once, or Socket Mode for an always-on process that needs no public URL. The repository includes Go tests.',
    ],
    summaryKo: [
      'Go로 만든 Slack 봇입니다. 봇이 초대된 채널에 “{지역명} 날씨”(예: “영등포구 날씨”)를 입력하면 네이버 날씨를 크롤링해 바로 답합니다. 스레드에서 입력하면 해당 스레드에 답하고, 지역을 찾지 못하면 실패 사유를 알려줍니다.',
      'SLACK_SIGNING_SECRET 설정 여부에 따라 두 가지 방식 중 하나로 자동 실행됩니다. Google Cloud Run 같은 서버리스 환경에 배포하는 HTTP 방식은 요청이 없으면 0대로 축소되고, Slack의 재전송을 무시해 답이 한 번만 갑니다. Socket Mode는 공개 URL 없이 상시 실행되는 프로세스로 동작합니다. 저장소에는 Go 테스트가 포함되어 있습니다.',
    ],
    links: [
      { href: 'https://github.com/sorrychoe/slack-weather-message', icon: ICON_GITHUB, label: 'GitHub' },
    ],
  },
  {
    slug: 'topic-modeling-theory',
    group: 'study',
    title: 'Topic Modeling Theories',
    description: 'Notebooks pairing the theory of seven major topic models with runnable code.',
    keywords: ['Topic modeling', 'Python', 'R', 'Jupyter'],
    summary: [
      'A study repository pairing theoretical notes with runnable Jupyter notebooks for seven topic-modeling approaches: Latent Dirichlet Allocation, Dynamic Topic Model, Topics Over Time, Correlated Topic Model, Structural Topic Model, Biterm Topic Model, and BERTopic.',
      'Each notebook is self-contained and moves from foundational LDA concepts to neural, embedding-based methods. Most are written in Python, while the Structural Topic Model and Topics Over Time notebooks are implemented in R with the stm and topicsovertime packages, and the BERTopic notebook works on Korean text tokenized with MeCab. Every notebook is also mirrored as a plain Python or R script.',
    ],
    summaryKo: [
      '토픽 모델 이론 설명과 실행 가능한 Jupyter 노트북을 함께 정리한 학습 저장소로, 7가지 토픽 모델링 기법(LDA, DTM, ToT, CTM, STM, BTM, BERTopic)을 다룹니다.',
      '각 노트북은 독립적으로 구성되어 있으며, 기초적인 LDA 개념에서 임베딩 기반 신경망 방법까지 순서대로 다룹니다. 대부분 Python으로 작성했고, STM과 ToT 노트북은 각각 stm과 topicsovertime 패키지를 사용해 R로 구현했으며, BERTopic 노트북은 MeCab으로 형태소 분석한 한국어 텍스트를 다룹니다. 모든 노트북은 Python 또는 R 스크립트로도 함께 제공됩니다.',
    ],
    links: [
      { href: 'https://github.com/sorrychoe/topic-modeling-theory', icon: ICON_GITHUB, label: 'GitHub' },
    ],
  },
  {
    slug: 'ab-test-theory',
    group: 'study',
    title: 'A/B Testing Theories',
    description: 'Notebooks on the statistics of A/B testing and causal inference, each paired with a key paper.',
    keywords: ['A/B testing', 'Causal inference', 'Statistics', 'Python', 'Jupyter'],
    summary: [
      'A study repository on the statistics behind A/B testing (online controlled experiments) and causal inference beyond randomized experiments. Eleven notebooks follow an experiment’s life cycle — design, validate, monitor, analyze, decide — covering hypothesis testing, power analysis, experiment validity (A/A tests, sample ratio mismatch), sequential testing, multiple testing and false discovery rate, CUPED, the delta method, and Bayesian A/B testing, then turn to quasi-experiments and causal inference for when randomizing is not possible.',
      'Each notebook pairs the theory from a key paper with a from-scratch Python implementation and a “Theory meets Practice” section on how the method is used and misused in product teams. The notebooks share synthetic datasets with known ground truth — an e-commerce experiment on 40,000 users plus three non-randomized datasets — so each method can be checked against the true effect.',
    ],
    summaryKo: [
      'A/B 테스트(온라인 통제 실험)의 통계와, 무작위 실험이 어려울 때의 인과추론을 정리한 학습 저장소입니다. 11개 노트북이 실험의 생애주기(설계 → 검증 → 모니터링 → 분석 → 의사결정)를 따라 가설검정, 검정력 분석, 실험 타당성(A/A 테스트, 표본 비율 불일치), 순차 검정, 다중 검정과 FDR, CUPED, 델타 방법, 베이지안 A/B 테스트를 다루고, 이어서 준실험과 인과추론을 다룹니다.',
      '각 노트북은 핵심 논문의 이론, 직접 구현한 Python 코드, 그리고 실제 제품 조직에서 방법이 어떻게 쓰이고 오용되는지를 다루는 “Theory meets Practice” 섹션으로 구성됩니다. 실제 효과를 알고 있는 합성 데이터(4만 명 규모의 이커머스 실험과 비무작위 데이터 3종)를 공유해, 각 방법이 참값을 찾아내는지 확인할 수 있습니다.',
    ],
    links: [
      { href: 'https://github.com/sorrychoe/ab-test-theory', icon: ICON_GITHUB, label: 'GitHub' },
    ],
  },
];
