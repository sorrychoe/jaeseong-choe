import React, { useState } from 'react';
import styles from './About.module.css';
import { FaEnvelope } from 'react-icons/fa';
import { TabLink } from './Navbar';
import { PROFILE_LINKS } from '../data/site';

const COPY = {
  en: {
    toggle: '한국어로 보기',
    lead: (
      <>
        My research fields are <strong>computational social science</strong>, <strong>computational discourse analysis</strong>, <strong>political communication</strong>, and <strong>media representation</strong>. I use natural language processing and topic modeling to analyze media discourse in large text collections such as newspaper articles and YouTube comments, and have studied mental illness and social stigma, neo-nationalism, and public broadcasting.
      </>
    ),
    cv: 'View my CV',
    blog: 'Read my blog',
    email: 'Email',
    highlights: [
      {
        period: 'Research',
        title: 'Computational Social Science',
        items: [
          'Research on mental illness and stigma, neo-nationalism, and public broadcasting in Korean media',
          'Co-authored two articles in KCI-listed journals and four conference presentations',
          'Methods: topic modeling (STM, BERTopic), sentence embeddings (sBERT), and clustering',
        ],
        link: { href: '/#research', label: 'Research →' },
      },
      {
        period: 'Software',
        title: 'Open-Source Research Tools',
        items: [
          'Korean morphological analysis: KiwiKorean.jl (Julia)',
          'Topic modeling: topicsovertime (R) and SemanticTopics.jl (Julia)',
          'Korean news data: pyBigKinds (Python) and knewsr (R)',
        ],
        link: { href: '/#projects', label: 'Projects →' },
      },
      {
        period: 'Experience',
        title: 'Data Analytics & AI',
        items: [
          'Marketing analytics: KPI dashboards, demand forecasting, and brand visibility in LLM responses',
          'AI: retrieval-augmented (RAG) assistants and workflow automation',
        ],
      },
    ],
  },
  ko: {
    toggle: 'Show in English',
    lead: (
      <>
        제 연구 분야는 <strong>전산사회과학</strong>, <strong>Computational Discourse Analysis</strong>, <strong>정치 커뮤니케이션</strong>, <strong>미디어 재현</strong>입니다. 자연어 처리와 토픽 모델링을 활용해 신문 기사와 유튜브 댓글 같은 대규모 텍스트 속 미디어 담론을 분석하며, 지금까지 정신질환과 사회적 낙인, 신민족주의, 공영방송에 관한 담론을 연구해 왔습니다.
      </>
    ),
    cv: 'CV 보기',
    blog: '블로그 보기',
    email: '이메일',
    highlights: [
      {
        period: '연구',
        title: '전산사회과학',
        items: [
          '한국 미디어 속 정신질환과 사회적 낙인, 신민족주의, 공영방송 담론 연구',
          'KCI 등재 학술지 논문 2편, 학술대회 발표 4건 (공저)',
          '연구 방법: 토픽 모델링(STM, BERTopic), 문장 임베딩(sBERT), 군집 분석',
        ],
        link: { href: '/#research', label: '연구 보기 →' },
      },
      {
        period: '소프트웨어',
        title: '연구용 오픈소스 개발',
        items: [
          '토픽 모델링: topicsovertime(R), SemanticTopics.jl(Julia)',
          '한국어 형태소 분석: KiwiKorean.jl(Julia)',
          '한국어 뉴스 데이터: knewsr(R), pyBigKinds(Python)',
        ],
        link: { href: '/#projects', label: '프로젝트 보기 →' },
      },
      {
        period: '경험',
        title: '데이터 분석과 AI',
        items: [
          '마케팅 데이터 분석: KPI 대시보드, 수요 예측, LLM 응답 속 Brand Visibility 측정',
          'AI: 검색 증강(RAG) 어시스턴트와 업무 자동화',
        ],
      },
    ],
  },
};

function About() {
  const [lang, setLang] = useState('en');
  const t = COPY[lang];

  return (
    <section className={styles.about} lang={lang}>
      <div className="container">
        <div className={styles.hero}>
          <button
            type="button"
            className={styles.langToggle}
            aria-pressed={lang === 'ko'}
            onClick={() => setLang(lang === 'en' ? 'ko' : 'en')}
          >
            {t.toggle}
          </button>
          <h2 className={styles.greeting} lang="en">Hi, I&apos;m Jaeseong.</h2>
          <p className={styles.lead}>{t.lead}</p>
          <div className={styles.actions}>
            <TabLink href="/#cv" className={styles.primary}>
              {t.cv}
            </TabLink>
            <a
              href="https://sorrychoe.github.io/blog/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondary}
            >
              {t.blog}
            </a>
          </div>
          <ul className={styles.contacts}>
            {PROFILE_LINKS.map(({ href, label, Icon }) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={styles.contact}>
                  <Icon aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href="mailto:cjssoote@gmail.com" className={styles.contact}>
                <FaEnvelope aria-hidden="true" />
                {t.email}
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.grid}>
          {t.highlights.map(({ period, title, items, link }) => (
            <article key={title} className={styles.highlight}>
              <p className={styles.period}>{period}</p>
              <h3 className={styles.highlightTitle}>{title}</h3>
              <ul className={styles.items}>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {link && (
                <TabLink href={link.href} className={styles.more}>
                  {link.label}
                </TabLink>
              )}
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default About;
