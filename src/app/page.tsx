export default function Home() {
  return (
    <main>
      <h1>This is a Beforeprod preview</h1>
      <span className="badge">Next.js</span>
      <h2>A Next.js app, deployed from GitHub Actions for this PR.</h2>
      <p className="lead">Real HTTPS. Torn down when the PR closes.</p>
      <p>
        <a href="https://beforeprod.com">beforeprod.com</a>
        {" · "}
        Early access
      </p>
    </main>
  )
}
