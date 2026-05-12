export default function Home() {
  return (
    <>
      <header className="hero"></header>

      <div className="page">

        <h1>Welcome to LearnHub</h1>
        <p>Your smart learning platform for modern education.</p>

        <div className="card-container">

          <div className="card">
            <img src="/images/img12.jpg" />
            <h3>Courses</h3>
            <p>Explore professional courses</p>
            <button onClick={() => window.location.href = "/courses"}>
              Explore
            </button>
          </div>

          <div className="card">
            <img src="/images/img8.jpg" />
            <h3>Dashboard</h3>
            <p>Track your progress</p>
            <button onClick={() => window.location.href = "/dashboard"}>
              Open
            </button>
          </div>

          <div className="card">
            <img src="/images/img13.png" />
            <h3>Contact</h3>
            <p>Get in touch with us</p>
            <button onClick={() => window.location.href = "/contact"}>
              Contact
            </button>
          </div>

        </div>

        <h2 style={{ width: "100%", textAlign: "center" }}>
          Why Choose LearnHub?
        </h2>

        <div className="card-container">

          <div className="card">
            <h3>Ali - Web Development</h3>
            <p>
              LearnHub helped me build real websites. The instructor explained everything clearly and the projects were very practical.
            </p>
          </div>

          <div className="card">
            <h3>Sara - Java Course</h3>
            <p>
              I improved my coding skills a lot. The step-by-step teaching made Java easy to understand and apply.
            </p>
          </div>

          <div className="card">
            <h3>Ahmed - AI Course</h3>
            <p>
              The AI concepts were explained in a simple way. I learned machine learning basics and enjoyed hands-on tasks.
            </p>
          </div>

          <div className="card">
            <h3>Ayesha - Database</h3>
            <p>
              SQL and database design became easy. The course structure was very organized and helpful.
            </p>
          </div>

          <div className="card">
            <h3>Usman - Cybersecurity</h3>
            <p>
              I learned how systems are protected from attacks. The practical examples were very useful.
            </p>
          </div>

        </div>

        <div className="faq-card">

          <h2>Frequently Asked Questions</h2>

          <p>What is LearnHub?</p>
          <hr />

          <p>Is LearnHub free?</p>
          <hr />

          <p>Do I get certificates?</p>
          <hr />

          <p>Are instructors real professionals?</p>
          <hr />

          <p>Can I learn at my own pace?</p>

        </div>

      </div>
    </>
  );
}