import ChatWidget from './components/ChatWidget/ChatWidget'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <span className="logo">ARK IT</span>
          <nav>
            <a href="#">서비스</a>
            <a href="#">소개</a>
            <a href="#">문의</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <h1>당신의 비즈니스를<br /><span>IT로 완성하다</span></h1>
            <p>컴퓨터 판매부터 웹개발, 프로그램 개발까지<br />IT 전반의 파트너가 되어 드립니다.</p>
            <div className="hero-actions">
              <button className="btn-primary">서비스 보기</button>
              <button className="btn-outline">무료 상담하기</button>
            </div>
          </div>
        </section>
      </main>

      <ChatWidget />
    </div>
  )
}

export default App
