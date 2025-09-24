import React from "react";

const HomePage = () => {
  return (
    <div style={{ textAlign: "center" }}>
      <h2>Welcome to City Library</h2>
      <p>
        Our library is a treasure of knowledge with thousands of books,
        magazines, research papers, and digital resources available for
        students, teachers, and book lovers.
      </p>
      <img
        src="/library.jpg"
        alt="Library"
        style={{ width: "300px", borderRadius: "10px", marginTop: "20px" }}
      />
    </div>
  );
};

export default HomePage;
