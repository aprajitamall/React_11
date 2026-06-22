import React from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const students = [
    {
      id: 1,
      name: "Shivani Mishra",
      course: "B.Tech CSE",
      year: "1st Year",
      cgpa: "9.5",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp3sMUUppWH4MMZFoh5WX0x_JWbqOP-04UKXPo6_WfYQ&s=10",
    },
    {
      id: 2,
      name: "Shriya Singh",
      course: "B.Tech AIML",
      year: "1st Year",
      cgpa: "9.1",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrPFxWprXcXGUKbgCvB5na9iXk9luHSnhvtKjAewT8Fw&s=10",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "#c7ebf8",
        minHeight: "100vh",
        padding: "30px",
        fontFamily: "Arial, sans-serif",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "60px",
          marginBottom: "40px",
        }}
      >
        Student Profile Dashboard
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexWrap: "wrap",
        }}
      >
        {students.map((student) => (
          <div
            key={student.id}
            style={{
              width: "350px",
              backgroundColor: "#facaec",
              border: "1px solid black",
              borderRadius: "15px",
              padding: "20px",
            }}
          >
            <img
              src={student.image}
              alt={student.name}
              style={{
                width: "100%",
                height: "300px",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />

            <div style={{ marginTop: "15px" }}>
              <p style={{ fontSize: "22px", color: "#555" }}>
                <strong>Name:</strong> {student.name}
              </p>

              <p style={{ fontSize: "22px", color: "#555" }}>
                <strong>Course:</strong> {student.course}
              </p>

              <p style={{ fontSize: "22px", color: "#555" }}>
                <strong>Year:</strong> {student.year}
              </p>

              <p style={{ fontSize: "22px", color: "#555" }}>
                <strong>CGPA:</strong> {student.cgpa}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;