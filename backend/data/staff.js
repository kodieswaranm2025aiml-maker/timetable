const staff = [
  {
    id: "S001", name: "Dr. Arun Kumar", department: "Computer Science", role: "Professor",
    timetable: [
      { day: "Monday", periods: ["AI Fundamentals", "AI Fundamentals", "Free", "Project Guidance", "Lunch", "Machine Learning", "Machine Learning", "Free"] },
      { day: "Tuesday", periods: ["Free", "DBMS", "DBMS", "Mentoring", "Lunch", "Free", "Lab Supervision", "Lab Supervision"] },
      { day: "Wednesday", periods: ["Machine Learning", "Machine Learning", "Free", "Project Guidance", "Lunch", "Free", "AI Fundamentals", "Free"] },
      { day: "Thursday", periods: ["Free", "Free", "DBMS", "DBMS", "Lunch", "Department Meeting", "Free", "Mentoring"] },
      { day: "Friday", periods: ["AI Fundamentals", "Free", "Project Guidance", "Project Guidance", "Lunch", "Machine Learning", "Free", "Free"] }
    ]
  },
  {
    id: "S002", name: "Ms. Priya", department: "Computer Science", role: "Assistant Professor",
    timetable: [
      { day: "Monday", periods: ["Programming", "Programming", "Free", "Tutorial", "Lunch", "Free", "Data Structures", "Data Structures"] },
      { day: "Tuesday", periods: ["Data Structures", "Free", "Programming Lab", "Programming Lab", "Lunch", "Programming Lab", "Free", "Mentoring"] },
      { day: "Wednesday", periods: ["Free", "Tutorial", "Tutorial", "Free", "Lunch", "Programming", "Programming", "Free"] },
      { day: "Thursday", periods: ["Programming", "Programming", "Free", "Data Structures", "Lunch", "Free", "Free", "Department Work"] },
      { day: "Friday", periods: ["Free", "Data Structures", "Data Structures", "Tutorial", "Lunch", "Programming", "Free", "Mentoring"] }
    ]
  },
  {
    id: "S003", name: "Mr. Karthik", department: "Mathematics", role: "Assistant Professor",
    timetable: [
      { day: "Monday", periods: ["Engineering Maths", "Free", "Engineering Maths", "Tutorial", "Lunch", "Free", "Free", "Mentoring"] },
      { day: "Tuesday", periods: ["Free", "Engineering Maths", "Engineering Maths", "Free", "Lunch", "Tutorial", "Tutorial", "Free"] },
      { day: "Wednesday", periods: ["Engineering Maths", "Engineering Maths", "Free", "Free", "Lunch", "Department Work", "Free", "Free"] },
      { day: "Thursday", periods: ["Tutorial", "Free", "Engineering Maths", "Engineering Maths", "Lunch", "Free", "Mentoring", "Free"] },
      { day: "Friday", periods: ["Free", "Engineering Maths", "Free", "Tutorial", "Lunch", "Engineering Maths", "Engineering Maths", "Free"] }
    ]
  },
  {
    id: "S004", name: "Dr. Meena", department: "Physics", role: "Professor",
    timetable: [
      { day: "Monday", periods: ["Physics", "Physics", "Free", "Physics Lab", "Lunch", "Physics Lab", "Free", "Mentoring"] },
      { day: "Tuesday", periods: ["Free", "Physics", "Tutorial", "Tutorial", "Lunch", "Free", "Physics", "Free"] },
      { day: "Wednesday", periods: ["Physics Lab", "Physics Lab", "Free", "Free", "Lunch", "Physics", "Physics", "Free"] },
      { day: "Thursday", periods: ["Physics", "Free", "Physics", "Free", "Lunch", "Department Meeting", "Free", "Mentoring"] },
      { day: "Friday", periods: ["Free", "Physics", "Physics", "Tutorial", "Lunch", "Free", "Physics Lab", "Physics Lab"] }
    ]
  }
];
export default staff;
