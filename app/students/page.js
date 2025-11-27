"use client";
import React from "react";
import { useState } from "react";
export default function ProfilePage() {
  //local data
  const [studentData, setStudentData] = useState([]);
  const [student, setStudent] = useState();
  return (
    <div>
      <div className="bg-green-200">
        <input
          placeholder="name"
          onChange={(event) => {
            setStudent(event.target.value);
          }}
        />
        <button
          className="bg-red-200"
          onClick={async (event) => {
            const result = await fetch(
              "http://localhost:3000/api/students",
              {
                method: "POST",
                headers: { "Content-type": "application/json" },
                body: JSON.stringify({ name: student }),
              },

              JSON.stringify({ name: student })
            ).then((data) => data.json());
          }}
        >
          Add
        </button>
      </div>
      <button
        className="bg-yellow-300 p-2 m-2"
        onClick={async (event) => {
          //Call backend
          const result = await 
          fetch("http://localhost:3000/api/students")
          .then(
            (data) => data.json()
          );
          setStudentData(result["data"]);
        }}
      >
        Get Students Data
      </button>
      <div className="flex flex-col">
        {studentData.map((student) => {
          return <div>{student.name}</div>;
        })}
      </div>
    </div>
  );
}
