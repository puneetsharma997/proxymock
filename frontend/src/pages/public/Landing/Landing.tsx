import { Zap, Activity, Shield } from 'lucide-react';
import './landing.scss';

// Landing page component
const LandingPage = () => {

  return (
    <div className="landing-page">

      {/* ================= HERO SECTION ================= */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Stop waiting for the Backend.
          </h1>
          <h1 className="colored-text">Mock APIs instantly.</h1>

          <p className="hero-subtitle">
            Create realistic mock endpoints, intercept traffic, and test edge cases in seconds.
            No complex setup, just pure frontend velocity.
          </p>

          {/* Code Snippet Card (macOS style) */}
          <div className="code-card">
            <div className="code-header">
              <div className="window-controls">
                <div className="dot close" />
                <div className="dot minimize" />
                <div className="dot maximize" />
              </div>
              <span className="file-name">.env.local</span>
            </div>

            <div className="code-body">
              <div className="line-numbers">
                <span>1</span>
                <span>2</span>
                <span>3</span>
              </div>

              <div className="code-content">
                <p className="comment"># Change this single line in your frontend</p>
                <p className="code-line">
                  <span className="var-name">VITE_API_URL</span>
                  <span className="operator"> = </span>
                  <span className="string">"https://api.proxymock.com/mock/prj_8x92a"</span>
                </p>
                <p className="cursor">_</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURES GRID ================= */}
      <section className="features-section">
        <div className="features-container">

          <div className="features-header">
            <h2>Built for modern frontend teams</h2>
            <p>Everything you need to decouple frontend and backend development.</p>
          </div>

          <div className="features-grid">
            {/* Feature 1: Zero Setup */}
            <div className="feature-card">
              <div className="icon-wrapper icon-blue">
                <Zap size={24} />
              </div>
              <h3>Zero Setup</h3>
              <p>
                Just update your base URL. No SDKs to install, no complex configurations. Start mocking in under 60 seconds.
              </p>
            </div>

            {/* Feature 2: Live Traffic */}
            <div className="feature-card">
              <div className="icon-wrapper icon-purple">
                <Activity size={24} />
              </div>
              <h3>Live Traffic Inspector</h3>
              <p>
                Watch requests hit your mock server in real-time. Inspect payloads, headers, and responses just like Chrome DevTools.
              </p>
            </div>

            {/* Feature 3: Chaos Engineering */}
            <div className="feature-card">
              <div className="icon-wrapper icon-red">
                <Shield size={24} />
              </div>
              <h3>Chaos Engineering</h3>
              <p>
                Test your UI resilience. Inject random latency or force 500 errors globally to ensure your error boundaries actually work.
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default LandingPage;