import React from "react";

function CourseRegistration() {
  return (
    <div>
      <h2>Course Registration</h2>
      <p>Select courses and enroll.</p>
    </div>
  );
}

function EventCalendar() {
  return (
    <div>
      <h2>Event Calendar</h2>
      <p>Check upcoming events and schedules.</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <h1>Student Portal</h1>
      <CourseRegistration />
      <EventCalendar />
    </div>
  );
}

export default App;
