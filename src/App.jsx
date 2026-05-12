import './App.css'
import heroImg from './assets/hero.png'

const stats = [
  { value: '2년', label: 'AI 개발 실무 경험' },
  { value: '8+', label: '모델 연동 및 자동화 프로젝트' },
  { value: '3개', label: '주요 관심 도메인' },
]

const strengths = [
  'LLM 기반 서비스 프로토타이핑',
  'RAG 파이프라인 설계와 평가',
  'Python/React를 활용한 제품화',
  '운영 로그 기반 품질 개선',
]

const projects = [
  {
    title: '문서 기반 AI 상담 챗봇',
    period: '2025',
    description:
      '사내 문서를 벡터화하고 검색 결과를 근거로 답변하는 RAG 챗봇을 구현했습니다.',
    tags: ['RAG', 'Vector DB', 'Prompting'],
  },
  {
    title: '업무 리포트 자동 요약',
    period: '2024',
    description:
      '회의록과 운영 데이터를 요약해 팀별 액션 아이템을 자동 생성하는 워크플로를 만들었습니다.',
    tags: ['LLM', 'Automation', 'Python'],
  },
  {
    title: '모델 응답 품질 대시보드',
    period: '2024',
    description:
      '사용자 피드백과 실패 케이스를 추적해 프롬프트 개선 우선순위를 시각화했습니다.',
    tags: ['Evaluation', 'Dashboard', 'React'],
  },
]

const stack = [
  'Python',
  'JavaScript',
  'React',
  'FastAPI',
  'LangChain',
  'OpenAI API',
  'Vector DB',
  'Docker',
]

function App() {
  return (
    <main className="portfolio-shell">
      <header className="topbar" aria-label="포트폴리오 상단 메뉴">
        <a className="brand" href="#home" aria-label="홈으로 이동">
          <span className="brand-mark">AI</span>
          <span>AI Developer</span>
        </a>
        <nav className="nav-links" aria-label="주요 섹션">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero-section" id="home">
        <div className="hero-copy">
          <p className="eyebrow">2년차 AI 개발자 포트폴리오</p>
          <h1>홍길동, AI Developer</h1>
          <p className="hero-description">
            LLM 서비스, RAG, 자동화 워크플로를 중심으로 문제를 제품 경험으로
            연결합니다. 빠르게 실험하고 안정적으로 운영하는 개발을 지향합니다.
          </p>
          <div className="hero-actions" aria-label="주요 행동">
            <a className="primary-action" href="#projects">
              프로젝트 보기
            </a>
            <a className="secondary-action" href="mailto:hello@example.com">
              hello@example.com
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="AI 개발 업무 요약 시각화">
          <img className="visual-asset" src={heroImg} alt="" aria-hidden="true" />
          <div className="model-panel">
            <div className="panel-header">
              <span>Production AI Flow</span>
              <span className="status-dot">Live</span>
            </div>
            <div className="flow-grid">
              <span>Collect</span>
              <span>Retrieve</span>
              <span>Generate</span>
              <span>Evaluate</span>
            </div>
            <div className="signal-chart" aria-hidden="true">
              <span style={{ height: '42%' }}></span>
              <span style={{ height: '68%' }}></span>
              <span style={{ height: '56%' }}></span>
              <span style={{ height: '82%' }}></span>
              <span style={{ height: '73%' }}></span>
              <span style={{ height: '91%' }}></span>
            </div>
            <div className="review-row">
              <span>response quality</span>
              <strong>92%</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-strip" aria-label="핵심 지표">
        {stats.map((item) => (
          <div className="stat-item" key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      <section className="content-section split-section" id="about">
        <div>
          <p className="section-kicker">About</p>
          <h2>AI를 빠르게 검증하고 실제 사용자 흐름에 녹이는 일을 좋아합니다.</h2>
        </div>
        <div className="about-copy">
          <p>
            저는 모델의 성능만큼이나 데이터 흐름, 사용자 맥락, 운영 가능한 인터페이스를
            중요하게 봅니다. 작은 실험을 빠르게 만들고, 로그와 피드백을 통해 더 나은
            제품 경험으로 개선하는 과정에 강점이 있습니다.
          </p>
          <ul className="strength-list" aria-label="핵심 강점">
            {strengths.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="content-section" id="projects">
        <div className="section-heading">
          <p className="section-kicker">Projects</p>
          <h2>최근 프로젝트</h2>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-meta">
                <span>{project.period}</span>
                <span>AI Product</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-row" aria-label={`${project.title} 기술 태그`}>
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section split-section" id="skills">
        <div>
          <p className="section-kicker">Skills</p>
          <h2>개발부터 배포 전 검증까지 이어지는 기술 스택</h2>
        </div>
        <div className="stack-cloud" aria-label="기술 스택">
          {stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <p className="section-kicker">Contact</p>
          <h2>함께 만들 AI 서비스를 이야기해요.</h2>
          <p>
            신규 AI 서비스 실험, RAG 개선, 업무 자동화 프로젝트에 관심이 있습니다.
            좋은 문제를 발견하고 빠르게 검증하는 팀과 함께하고 싶습니다.
          </p>
        </div>
        <div className="contact-actions">
          <a className="primary-action" href="mailto:hello@example.com">
            메일 보내기
          </a>
          <a
            className="secondary-action"
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </section>
    </main>
  )
}

export default App
