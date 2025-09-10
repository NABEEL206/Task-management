import React, { useState, useEffect } from "react";
import "./TaskPage.css";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

const TaskPage = () => {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedDays, setSelectedDays] = useState([]);
  const [repeatType, setRepeatType] = useState("Daily");

  const [date, setDate] = useState(new Date());

  const colors = [
    "#C8F7C5", "#D9B3FF", "#FFE3B3", "#C3F8FF", "#FFFF80",
    "#A3FFB3", "#B3F0FF", "#A3B3FF", "#C0A3FF", "#FFB3F0",
    "#FF6666", "#F5F5F5"
  ];

  // Load tasks from localStorage when component mounts
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) setTasks(JSON.parse(savedTasks));
  }, []);

  // Save tasks to localStorage whenever tasks state changes
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const toggleDay = (day) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleSave = () => {
    if (!taskName) return alert("Please enter a task name");

    const newTask = {
      id: Date.now(),
      name: taskName,
      description: taskDesc,
      color: selectedColor,
      repeatType,
      days: selectedDays
    };

    setTasks([...tasks, newTask]);
    setTaskName("");
    setTaskDesc("");
    setSelectedColor("");
    setSelectedDays([]);
    setRepeatType("Daily");
  };

  return (
    <div className="task-page">
      {/* Sidebar */}
      <div className="sidebar">
        <h1 className="logooo"><img id="lg" src="src\assets\logo.png" alt="" /> Listify</h1>

        <div className="calendar">
          <h3>February 2024</h3>

          <div className="calendar-box">
            <div className="calendar">
              <h3>{date.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</h3>
              <Calendar 
                onChange={setDate} 
                value={date} 
                className="custom-calendar"
              />
          </div>
          </div>
        </div>

        <div className="tasks">
          <h4>Tasks</h4>
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <div
                key={task.id}
                className="task-item"
                style={{ borderLeft: `4px solid ${task.color || "#ccc"}` }}
              >
                <strong>{task.name}</strong>
                {task.description && <p>{task.description}</p>}
                {task.days.length > 0 && (
                  <small>{task.repeatType}: {task.days.join(", ")}</small>
                )}
              </div>
            ))
          ) : (
            <p className="no-task">No tasks yet</p>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="main">
        <h2 style={{marginTop:'20px',marginLeft:'20px'}}>New Task ✨</h2>
         <br />
        {/* Task Name & Description */}
        <input
          type="text"
          placeholder="Name your new task"
          className="input-field"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />
        <br />
        <input
          type="text"
          placeholder="Describe your new task"
          className="input-field"
          value={taskDesc}
          onChange={(e) => setTaskDesc(e.target.value)}
        />
      
        {/* Card Color */}
        <h3 style={{marginTop:'60px',marginLeft:'-490px'}}>Card Color</h3>
        <div className="color-picker">
          {colors.map((color, index) => (
            <span
              key={index}
              className={`color-circle ${selectedColor === color ? "active" : ""}`}
              style={{ background: color }}
              onClick={() => setSelectedColor(color)}
            />
          ))}
        </div>

        {/* Repeat Section */}
        <div className="repeat-box">
          <div className="repeat-left">
            <h4>Repeat</h4>
            <div className="toggle-btns">
              {["Daily", "Weekly", "Monthly"].map((type) => (
                <button
                  key={type}
                  className={repeatType === type ? "active" : ""}
                  onClick={() => setRepeatType(type)}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="week-days">
              {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((day,index)=>(
                <span
                  key={index}
                  className={`day-circle ${selectedDays.includes(day) ? "selected" : ""}`}
                  onClick={() => toggleDay(day)}
                >
                  {day}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button className="save-btn" onClick={handleSave}>✔</button>
      </div>
    </div>
  );
};

export default TaskPage;
