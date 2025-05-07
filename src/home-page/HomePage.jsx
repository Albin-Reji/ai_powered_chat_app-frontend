import React from "react";
import "./HomePage.css";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <div className="overview-container">
      <header className="header">

        <div className="header-content">
          <h1>GeminiGPT</h1>
          <nav>
            <button className="sign-up" onClick={() => navigate("/register")}>
              Sign up
            </button>
            <button className="log-in" onClick={() => navigate("/login")}>
              Log in
            </button>
          </nav>
          <h2 className="hero-title">Get answers. Find inspiration. Be more productive.</h2>
          <p className="hero-desc">
            Use ChatGPT to help you with writing, learning, brainstorming, coding, and more.
          </p>
          <button className="start-chatting">Start chatting</button>
        </div>
      </header>


      <section className="features">
        <div className="feature-card">
          <img src="https://images.ctfassets.net/kftzwdyauwt9/1tsQj0UZKjBylhnwOWbegB/b39246fd3ef28f8936653df0bd00b446/ChatGPT_Search.png?w=3840&q=90&fm=webp" alt="Example 1" />
          <p>Search the web
            Click the web search icon to get fast, timely answers with links to relevant web sources..</p>
        </div>

        <div className="feature-card">
          <video
            src="https://cdn.openai.com/ctf-cdn/Enterprise_o1_-_with_o1.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="feature-video"
          />
          <p>
            Tackle hard problems with deep reasoning. OpenAI o1 is trained to spend more time thinking before responding and reasons through complex questions across fields like math, science, and coding.
          </p>
        </div>


        <div className="feature-card">
          <img src="https://images.ctfassets.net/kftzwdyauwt9/3eXbOI3iv4B0MY7UTtAKFp/47ef598f2939bbb8e84cd69df551dd10/Students.jpg?w=3840&q=90&fm=webp" alt="Example 3" />
          <p>Students turn to ChatGPT for personalized tutoring and study guides, as well as for career prep, like resume reviews or mock interviews.</p>
        </div>

        <div className="feature-card">
          <img src="https://storage.googleapis.com/gweb-uniblog-publish-prod/images/20250424_AIMode_Blogpost.width-800.format-webp.webp" alt="Example 4" />
          <p>New ways to interact with information in AI Mode.</p>
        </div>
      </section>

      <section className="text-section">
        <h3>Type, talk, or use it your way</h3>
        <p>
          Whether you prefer typing, speaking, or uploading images — ChatGPT is ready to help.
          Get real-time answers, create content, or solve problems in whatever way suits you best.
        </p>

        <h3>Share this page</h3>
        <p>
          Share the power of ChatGPT with your friends, colleagues, and family. No account is required
          to explore the benefits — just a click to start.
          <strong>It's easy to share:</strong>
        </p>

        <ul>
          <li>Instantly show the value of ChatGPT in action — share interactive demos,
            like answering questions, generating content, and more.</li>
          <li>Invite friends to use ChatGPT without barriers, encouraging them to join the revolution
            of productivity, creativity, and learning.</li>
          <li>Collaborate in real-time by sharing links to personalized responses and chat sessions,
            making it easier to work together across projects.</li>
        </ul>

        <p>
          Spread the word and let others experience how ChatGPT can assist in daily tasks, help with learning,
          and provide inspiration in various fields like writing, coding, and problem-solving.
          Whether it's for professional, educational, or personal use — ChatGPT is ready to help everyone grow.
        </p>

        <h3>Why share?</h3>
        <p>
          Sharing ChatGPT is a great way to introduce others to AI-powered tools that can make their lives easier and
          more productive. By sharing this page, you allow your friends and coworkers to:
        </p>

        <ul>
          <li>Discover a new way of learning and problem-solving through AI-driven conversations.</li>
          <li>Access a tool that enhances their creativity, whether for writing, brainstorming, or art.</li>
          <li>Collaborate easily, sharing ideas, code, and concepts to make team projects more efficient.</li>
        </ul>
      </section>

      <section className="collab-section">
        <div className="feature-card">
          <img src="/images/feature5.png" alt="Collaborate" />
          <p>Collaborate on writing and code. Your ideas come to life faster with help from ChatGPT.</p>
        </div>

        <div className="feature-card">
          <img src="/images/feature6.png" alt="Create Art" />
          <p>Jumpstart art and create media. From visuals to voice and video, use ChatGPT to express yourself.</p>
        </div>

        <div className="feature-card">
          <img src="/images/feature7.png" alt="Translate" />
          <p>Translate or change tone. Your words, your voice — now with more reach.</p>
        </div>

        <div className="feature-card">
          <img src="/images/feature8.png" alt="Understand Diagrams" />
          <p>Tackle hard problems with diagrams and insights. Upload photos or docs and understand what’s inside with ChatGPT.</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
