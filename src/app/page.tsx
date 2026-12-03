export default function Home() {
  return (
    <>
      <header>
        <h1>Welcome to Simple Web Server JS</h1>
      </header>

      <section className="hero">
        <div>
          <h2>Your Next.js app is running!</h2>
          <p>This is a very simple Next.js web server.</p>
        </div>
      </section>

      <section className="cards">
        <div className="card">
          <h3>
            Next.js <span className="arrow">&rarr;</span>
          </h3>
          <p>Built with Next.js 16 and TypeScript</p>
        </div>
        <div className="card">
          <h3>
            React <span className="arrow">&rarr;</span>
          </h3>
          <p>Powered by React 19</p>
        </div>
        <div className="card">
          <h3>
            TypeScript <span className="arrow">&rarr;</span>
          </h3>
          <p>Type-safe development</p>
        </div>
        <div className="card">
          <h3>
            Simple <span className="arrow">&rarr;</span>
          </h3>
          <p>Clean and minimal setup</p>
        </div>
      </section>
    </>
  )
}
