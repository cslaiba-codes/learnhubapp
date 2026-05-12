export default function Courses() {
  return (
    <>

      <div className="page">

        <h1>Our Courses</h1>

        <p>
          Explore industry-focused courses designed to help students build
          professional skills and practical knowledge.
        </p>

        <div className="card-container">

          {/* COURSE 1 */}
          <div className="card">

            <img src="/images/img2.png" />

            <h3>Web Development</h3>

            <p>
              Learn front-end and back-end development using modern technologies.
              Build responsive and interactive websites professionally.
            </p>

            <h4>Instructor</h4>
            <p>Prof. John Smith</p>

            <h4>Topics</h4>

            <ul>
              <li>HTML5</li>
              <li>CSS3</li>
              <li>JavaScript</li>
              <li>Responsive Design</li>
              <li>Web Hosting</li>
            </ul>

          </div>

          {/* COURSE 2 */}
          <div className="card">

            <img src="/images/img3.png" />

            <h3>Java Programming</h3>

            <p>
              Master object-oriented programming concepts and Java application
              development for desktop and enterprise systems.
            </p>

            <h4>Instructor</h4>
            <p>Dr. Sarah Khan</p>

            <h4>Topics</h4>

            <ul>
              <li>Classes & Objects</li>
              <li>Inheritance</li>
              <li>GUI Development</li>
              <li>Exception Handling</li>
              <li>Collections</li>
            </ul>

          </div>

          {/* COURSE 3 */}
          <div className="card">

            <img src="/images/img5.png" />

            <h3>Database Systems</h3>

            <p>
              Understand relational databases and SQL while learning how to
              manage and organize data efficiently.
            </p>

            <h4>Instructor</h4>
            <p>Prof. Ahmed Ali</p>

            <h4>Topics</h4>

            <ul>
              <li>SQL Queries</li>
              <li>Normalization</li>
              <li>ER Diagrams</li>
              <li>Joins</li>
              <li>Database Security</li>
            </ul>

          </div>

          {/* COURSE 4 */}
          <div className="card">

            <img src="/images/img4.png" />

            <h3>Artificial Intelligence</h3>

            <p>
              Explore intelligent systems, machine learning basics,
              and AI applications in modern industries.
            </p>

            <h4>Instructor</h4>
            <p>Dr. Emily Watson</p>

            <h4>Topics</h4>

            <ul>
              <li>Machine Learning</li>
              <li>Neural Networks</li>
              <li>Data Training</li>
              <li>AI Ethics</li>
              <li>Prediction Models</li>
            </ul>

          </div>

          {/* COURSE 5 */}
          <div className="card">

            <img src="/images/img6.png" />

            <h3>Cybersecurity</h3>

            <p>
              Learn techniques to protect systems, networks,
              and sensitive information from cyber threats.
            </p>

            <h4>Instructor</h4>
            <p>Mr. David Lee</p>

            <h4>Topics</h4>

            <ul>
              <li>Network Security</li>
              <li>Ethical Hacking</li>
              <li>Encryption</li>
              <li>Password Security</li>
              <li>Threat Detection</li>
            </ul>

          </div>

          {/* COURSE 6 */}
          <div className="card">

            <img src="/images/img7.png" />

            <h3>UI UX Design</h3>

            <p>
              Design modern and user-friendly interfaces
              focused on user experience and accessibility.
            </p>

            <h4>Instructor</h4>
            <p>Ms. Olivia Noor</p>

            <h4>Topics</h4>

            <ul>
              <li>Wireframing</li>
              <li>Color Theory</li>
              <li>User Research</li>
              <li>Typography</li>
              <li>Figma Basics</li>
            </ul>

          </div>

        </div>

      </div>

    </>
  );
}