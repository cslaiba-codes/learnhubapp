import { useState } from "react";

export default function Dashboard() {
  const [filter, setFilter] = useState("all");

  const courses = [
    { name: "Web Development", instructor: "John", status: "completed" },
    { name: "Java Programming", instructor: "Smith", status: "progress" },
    { name: "Database Systems", instructor: "Ali", status: "progress" }
  ];

  const filteredCourses =
    filter === "all"
      ? courses
      : courses.filter((c) => c.status === filter);

  return (
    <>

      <div className="page">

        <h2>Dashboard Overview</h2>

        {/* STATS */}
        <div className="card-container">

          <div className="card">
            <img src="/images/img15.png" />
            <h3>3</h3>
            <p>Courses Enrolled</p>
          </div>

          <div className="card">
            <img src="/images/img16.png" />
            <h3>1</h3>
            <p>Completed</p>
          </div>

          <div className="card">
            <img src="/images/img14.png" />
            <h3>overview</h3>
            <p> Progress</p>
          </div>

        </div>

        <h2>My Courses</h2>

        {/* FILTER */}
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("progress")}>In Progress</button>

        {/* TABLE */}
        <div className="table-container">

          <table style={{ minWidth: "600px", maxWidth: "1000px" }}>

            <thead>
              <tr>
                <th>Course</th>
                <th>Instructor</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {filteredCourses.map((course, index) => (
                <tr key={index}>
                  <td>{course.name}</td>
                  <td>{course.instructor}</td>
                  <td>
                    {course.status === "completed"
                      ? "Completed"
                      : "In Progress"}
                  </td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </>
  );
}