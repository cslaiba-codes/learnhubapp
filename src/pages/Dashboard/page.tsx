import { useState } from "react";

function Dashboard() {

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const courses = [
    {
      name: "Web Development",
      instructor: "Prof. John Smith",
      status: "Completed",
      progress: "100%",
      score: "95%",
      deadline: "Completed"
    },

    {
      name: "Java Programming",
      instructor: "Dr. Sarah Khan",
      status: "In Progress",
      progress: "70%",
      score: "88%",
      deadline: "20 May 2026"
    },

    {
      name: "Database Systems",
      instructor: "Prof. Ahmed Ali",
      status: "In Progress",
      progress: "65%",
      score: "84%",
      deadline: "24 May 2026"
    },

    {
      name: "Artificial Intelligence",
      instructor: "Dr. Emily Watson",
      status: "Pending",
      progress: "20%",
      score: "N/A",
      deadline: "30 May 2026"
    },

    {
      name: "Cybersecurity",
      instructor: "Mr. David Lee",
      status: "Completed",
      progress: "100%",
      score: "91%",
      deadline: "Completed"
    }
  ];

  const filteredCourses = courses.filter((course) => {

    const matchSearch =
      course.name.toLowerCase().includes(search.toLowerCase());

    const matchFilter =
      filter === "all"
        ? true
        : course.status.toLowerCase() === filter.toLowerCase();

    return matchSearch && matchFilter;
  });

  return (
    <div className="page">

      {/* WELCOME SECTION */}

      <div className="dashboard-banner">

        <img
          src="/images/img17.png"
          alt="profile"
          className="profile-image"
        />

        <div>

          <h1>Welcome Back, Laiba 👋</h1>

          <p>
            Continue building your future through modern learning and practical
            skills.
          </p>

          <p>🔥 12 Day Learning Streak</p>

        </div>

      </div>

      {/* STATS */}

      <div className="dashboard-stats">

        <div className="dashboard-card">
          <img src="/images/img15.png" />
          <h3>8</h3>
          <p>Courses Enrolled</p>
        </div>

        <div className="dashboard-card">
          <img src="/images/img16.png" />
          <h3>3</h3>
          <p>Courses Completed</p>
        </div>

        <div className="dashboard-card">
          <img src="/images/img14.png" />
          <h3>6</h3>
          <p>Pending Assignments</p>
        </div>

        <div className="dashboard-card">
          <img src="/images/img8.jpg" />
          <h3>4</h3>
          <p>Certificates Earned</p>
        </div>

      </div>

      {/* PROGRESS SECTION */}

      <h2>Course Progress</h2>

      <div className="progress-section">

        <div className="progress-card">

          <h3>Web Development</h3>

          <div className="progress-bar">
            <div className="progress-fill progress-100"></div>
          </div>

          <p>100% Completed</p>

        </div>

        <div className="progress-card">

          <h3>Java Programming</h3>

          <div className="progress-bar">
            <div className="progress-fill progress-70"></div>
          </div>

          <p>70% Completed</p>

        </div>

        <div className="progress-card">

          <h3>Database Systems</h3>

          <div className="progress-bar">
            <div className="progress-fill progress-65"></div>
          </div>

          <p>65% Completed</p>

        </div>

      </div>

      {/* SEARCH + FILTER */}

      <div className="dashboard-controls">

        <input
          type="text"
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filter-buttons">

          <button onClick={() => setFilter("all")}>All</button>

          <button onClick={() => setFilter("Completed")}>
            Completed
          </button>

          <button onClick={() => setFilter("In Progress")}>
            In Progress
          </button>

          <button onClick={() => setFilter("Pending")}>
            Pending
          </button>

        </div>

      </div>

      {/* TABLE */}

      <div className="table-container">

        <table>

          <thead>

            <tr>
              <th>Course</th>
              <th>Instructor</th>
              <th>Status</th>
              <th>Progress</th>
              <th>Quiz Score</th>
              <th>Deadline</th>
            </tr>

          </thead>

          <tbody>

            {filteredCourses.map((course, index) => (

              <tr key={index}>

                <td>{course.name}</td>

                <td>{course.instructor}</td>

                <td>{course.status}</td>

                <td>{course.progress}</td>

                <td>{course.score}</td>

                <td>{course.deadline}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* ACTIVITY SECTION */}

      <h2>Recent Activity</h2>

      <div className="activity-section">

        <div className="activity-card">
          ✅ Quiz completed in Java Programming
        </div>

        <div className="activity-card">
          📘 New AI lesson unlocked
        </div>

        <div className="activity-card">
          🏆 Certificate earned in Web Development
        </div>

        <div className="activity-card">
          📝 Assignment submitted successfully
        </div>

      </div>

      {/* NOTIFICATIONS */}

      <h2>Notifications</h2>

      <div className="notification-section">

        <div className="notification-card">
          Assignment deadline tomorrow for Database Systems
        </div>

        <div className="notification-card">
          Live class scheduled at 7 PM today
        </div>

        <div className="notification-card">
          New cybersecurity course added
        </div>

      </div>

    </div>
  );
}

export default Dashboard;