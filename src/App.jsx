const navItems = ['About', 'Skills', 'Projects', 'AI Works', 'Process', 'Contact']

const capabilityCards = [
  {
    title: 'AI Visual Direction',
    text: '영상 콘셉트, 프롬프트, 카메라 무드, 색감 방향을 웹 인터페이스와 연결합니다.',
  },
  {
    title: 'Frontend UI',
    text: 'React 기반 컴포넌트 구조와 반응형 레이아웃으로 안정적인 화면 경험을 만듭니다.',
  },
  {
    title: 'Motion Experience',
    text: '3D tilt, hover depth, smooth transition으로 사용자의 시선을 자연스럽게 안내합니다.',
  },
]

const skillGroups = [
  {
    title: 'Frontend Stack',
    description: '빠르고 유지보수하기 좋은 화면을 만드는 핵심 개발 스택',
    tags: ['React', 'JavaScript', 'Vite', 'HTML', 'CSS'],
  },
  {
    title: 'Visual UI',
    description: '입체적인 구조와 디테일한 반응성을 설계하는 인터페이스 역량',
    tags: ['Responsive Web Design', 'Glassmorphism', 'CSS 3D', 'Interactive UI Design'],
  },
  {
    title: 'AI Creative',
    description: 'AI 영상 감각을 웹 경험으로 확장하는 크리에이티브 디렉션',
    tags: ['AI Video Prompting', 'Visual Concepting', 'Mood Direction', 'Prompt Gallery'],
  },
]

const projects = [
  {
    title: 'AI Video Portfolio Website',
    description: 'AI 영상 작업물과 프론트엔드 인터랙션을 하나의 몰입형 랜딩 경험으로 연결한 포트폴리오입니다.',
    tech: 'React, Vite, CSS 3D',
    category: 'Featured Portfolio',
    image: 'https://picsum.photos/seed/ai-video-portfolio/960/680',
  },
  {
    title: 'Interview Practice Web App',
    description: '질문 카드, 답변 기록, 진행 상태를 직관적으로 다루는 면접 연습용 웹 애플리케이션입니다.',
    tech: 'React, JavaScript, UX',
    category: 'Web App',
    image: 'https://picsum.photos/seed/interview-practice/760/520',
  },
  {
    title: 'Movie Search App',
    description: '검색 결과와 상세 정보를 빠르게 탐색할 수 있도록 카드 레이아웃과 필터 흐름을 설계했습니다.',
    tech: 'React, API, CSS',
    category: 'Search',
    image: 'https://picsum.photos/seed/movie-search-app/760/520',
  },
  {
    title: 'GitHub User Finder',
    description: '프로필 데이터, 저장소 요약, 활동 정보를 정돈된 인터페이스로 보여주는 개발자 검색 도구입니다.',
    tech: 'React, Fetch, UI',
    category: 'Developer Tool',
    image: 'https://picsum.photos/seed/github-user-finder/760/520',
  },
  {
    title: 'Todo Dashboard',
    description: '일정과 작업 우선순위를 한눈에 확인할 수 있는 반응형 생산성 대시보드입니다.',
    tech: 'React, State, CSS Grid',
    category: 'Dashboard',
    image: 'https://picsum.photos/seed/todo-dashboard/760/520',
  },
  {
    title: 'AI Prompt Gallery',
    description: '영상 콘셉트, 프롬프트, 무드 레퍼런스를 카드 기반으로 정리하는 AI 크리에이티브 갤러리입니다.',
    tech: 'React, Prompting, Design',
    category: 'AI Creative',
    image: 'https://picsum.photos/seed/ai-prompt-gallery/760/520',
  },
]

const aiWorks = [
  {
    title: 'Neon Memory Corridor',
    keywords: ['Neon', 'Volumetric Light', 'Slow Dolly'],
    prompt: 'A cinematic AI video of a futuristic corridor filled with floating memories, neon reflections, volumetric light, slow camera dolly, ultra detailed.',
    purpose: '포트폴리오 히어로 영상 콘셉트',
    mood: 'Futuristic, emotional, immersive',
  },
  {
    title: 'Glass City Interface',
    keywords: ['Hologram', 'Night City', 'Parallax'],
    prompt: 'Transparent holographic panels above a night city skyline, elegant UI motion, premium tech commercial mood, smooth parallax, 4K render style.',
    purpose: '브랜드형 웹 인터페이스 배경',
    mood: 'Premium, clean, high-tech',
  },
  {
    title: 'AI Creator Desk',
    keywords: ['Creative Studio', 'Floating Frames', 'Soft Light'],
    prompt: 'A creative studio desk where AI-generated video frames float in 3D space, soft cinematic lighting, tactile glass surfaces, realistic camera movement.',
    purpose: 'AI 제작 프로세스 소개',
    mood: 'Creative, warm, cinematic',
  },
]

const processSteps = [
  { step: '01', title: 'Research', text: '사용자 흐름, 레퍼런스, 영상 무드를 분석해 인터페이스 방향을 설정합니다.' },
  { step: '02', title: '3D UI Structure', text: '카드 깊이, 레이어, 시선 이동을 고려해 입체적인 화면 구조를 설계합니다.' },
  { step: '03', title: 'Frontend Development', text: 'React 컴포넌트와 CSS 모션으로 빠르고 반응형인 경험을 구현합니다.' },
  { step: '04', title: 'AI Visual Direction', text: '영상 프롬프트와 비주얼 톤을 다듬어 웹 경험과 자연스럽게 연결합니다.' },
]

function App() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const [featuredProject, ...sideProjects] = projects

  return (
    <main className="site-shell">
      <Header onNavigate={scrollToSection} />

      <section className="hero section" id="home">
        <div className="hero-content">
          <span className="eyebrow">AI Video x Frontend Experience</span>
          <h1>Interactive AI Video Frontend Portfolio</h1>
          <p className="hero-subtitle">Building Immersive Interfaces for AI Visual Experiences</p>
          <p className="hero-description">
            AI 영상 제작 감각과 프론트엔드 개발 역량을 결합하여 몰입감 있는 3D 웹 경험을 구현합니다.
          </p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => scrollToSection('projects')}>View Projects</button>
            <button className="ghost-button" onClick={() => scrollToSection('contact')}>Contact Me</button>
          </div>
        </div>
        <div className="hero-visual" aria-label="3D interface object">
          <div className="visual-glow glow-a"></div>
          <div className="visual-glow glow-b"></div>
          <div className="orbit-ring ring-one"></div>
          <div className="orbit-ring ring-two"></div>
          <div className="orbit-ring ring-three"></div>
          <div className="cube-scene">
            <div className="cube">
              <span className="face front">AI</span>
              <span className="face back">UI</span>
              <span className="face right">3D</span>
              <span className="face left">FX</span>
              <span className="face top">REACT</span>
              <span className="face bottom">VITE</span>
            </div>
          </div>
          <div className="floating-panel panel-top">
            <strong>Realtime Motion</strong>
            <span>CSS depth system</span>
          </div>
          <div className="floating-panel panel-bottom">
            <strong>AI Visual Flow</strong>
            <span>Prompt to interface</span>
          </div>
        </div>
      </section>

      <section className="section about" id="about">
        <div className="about-layout">
          <div className="about-statement">
            <SectionHeader label="About" title="AI 영상 감각을 인터랙티브 웹으로 구현합니다" />
            <h3>몰입형 화면, 섬세한 모션, 명확한 사용자 흐름을 함께 설계하는 AI Video Frontend Developer입니다.</h3>
            <p>
              AI 영상 콘텐츠의 분위기와 시각적 리듬을 이해하고, 이를 React 기반 프론트엔드 인터페이스로 전환합니다.
              3D UI, 반응형 레이아웃, 인터랙션 설계를 통해 사용자가 오래 머물고 싶은 경험을 만듭니다.
            </p>
          </div>
          <div className="capability-stack">
            {capabilityCards.map((card, index) => (
              <article className="capability-card tilt-card" key={card.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section skills" id="skills">
        <SectionHeader label="Skills" title="3D 인터랙션을 만드는 카테고리형 스킬 시스템" />
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <article className="skill-group tilt-card" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="tag-cloud">
                {group.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section projects" id="projects">
        <SectionHeader label="Projects" title="대표 프로젝트와 서브 프로젝트를 분리한 포트폴리오 쇼케이스" />
        <div className="project-showcase">
          <article className="project-card featured-project tilt-card">
            <div className="project-image">
              <img src={featuredProject.image} alt={`${featuredProject.title} thumbnail`} />
            </div>
            <div className="project-body">
              <span className="category">{featuredProject.category}</span>
              <h3>{featuredProject.title}</h3>
              <p>{featuredProject.description}</p>
              <div className="tech">{featuredProject.tech}</div>
            </div>
          </article>
          <div className="project-mini-grid">
            {sideProjects.map((project) => (
              <article className="project-card mini-project tilt-card" key={project.title}>
                <div className="project-image">
                  <img src={project.image} alt={`${project.title} thumbnail`} />
                </div>
                <div className="project-body">
                  <span className="category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tech">{project.tech}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section ai-works" id="ai-works">
        <SectionHeader label="AI Works" title="프롬프트 키워드와 영상 무드를 보여주는 가로형 쇼케이스" />
        <div className="ai-showcase">
          {aiWorks.map((work) => (
            <article className="ai-card tilt-card" key={work.title}>
              <div className="ai-card-head">
                <span>{work.mood}</span>
                <h3>{work.title}</h3>
              </div>
              <div className="keyword-row">
                {work.keywords.map((keyword) => (
                  <span key={keyword}>{keyword}</span>
                ))}
              </div>
              <p className="prompt">{work.prompt}</p>
              <p className="purpose">{work.purpose}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section process" id="process">
        <SectionHeader label="Process" title="아이디어에서 몰입형 화면까지 이어지는 작업 타임라인" />
        <div className="timeline">
          {processSteps.map((item) => (
            <article className="timeline-step" key={item.title}>
              <div className="timeline-number">{item.step}</div>
              <div className="timeline-card tilt-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="contact-panel">
          <div className="contact-copy">
            <SectionHeader label="Contact" title="함께 만들 AI 비주얼 경험을 이야기해 주세요" />
            <p>
              새로운 포트폴리오, AI 영상 랜딩페이지, 인터랙티브 웹 경험이 필요하다면 프로젝트 방향과 원하는 분위기를 남겨주세요.
            </p>
          </div>
          <form className="contact-form tilt-card">
            <label>
              이름
              <input type="text" placeholder="Your name" />
            </label>
            <label>
              이메일
              <input type="email" placeholder="your@email.com" />
            </label>
            <label>
              문의 내용
              <textarea placeholder="프로젝트 방향, 일정, 원하는 인터랙션을 적어주세요." rows="5"></textarea>
            </label>
            <button className="primary-button" type="button">Send Message</button>
          </form>
        </div>
      </section>
    </main>
  )
}

function Header({ onNavigate }) {
  return (
    <header className="header">
      <button className="logo" onClick={() => onNavigate('home')}>3D AI Frontend</button>
      <nav>
        {navItems.map((item) => {
          const id = item.toLowerCase().replace(' ', '-')
          return (
            <button key={item} onClick={() => onNavigate(id)}>
              {item}
            </button>
          )
        })}
      </nav>
    </header>
  )
}

function SectionHeader({ label, title }) {
  return (
    <div className="section-header">
      <span>{label}</span>
      <h2>{title}</h2>
    </div>
  )
}

export default App
