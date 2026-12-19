
import { useState, useEffect } from "react";
import {
  Monitor, Folder, Terminal, Calculator,
  FileText, Settings, CheckSquare, X,
  Minus, Maximize2, Plus, Trash2,
  Power, Command, Activity
} from "lucide-react";

type AppName = "files" | "notes" | "tasks" | "terminal" | "calculator" | "settings";

const apps = [
  { id: "files" as AppName, title: "File Explorer", icon: <Folder /> },
  { id: "notes" as AppName, title: "Notes", icon: <FileText /> },
  { id: "tasks" as AppName, title: "Task Manager", icon: <CheckSquare /> },
  { id: "terminal" as AppName, title: "Terminal", icon: <Terminal /> },
  { id: "calculator" as AppName, title: "Calculator", icon: <Calculator /> },
  { id: "settings" as AppName, title: "Settings", icon: <Settings /> }
];

function App() {
  const [openWindows, setOpenWindows] = useState<AppName[]>([]);
  const [active, setActive] = useState<AppName | null>(null);
  const [time, setTime] = useState(new Date());
  const [notes, setNotes] = useState(
    () => localStorage.getItem("orbit-notes") || ""
  );
  const [tasks, setTasks] = useState<string[]>(
    () => JSON.parse(localStorage.getItem("orbit-tasks") || "[]")
  );
  const [newTask, setNewTask] = useState("");
  const [command, setCommand] = useState("");
  const [output, setOutput] = useState<string[]>([
    "ORBIT Terminal v1.0",
    "Type 'help' to see available commands."
  ]);
  const [expression, setExpression] = useState("");

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem("orbit-notes", notes);
  }, [notes]);

  useEffect(() => {
    localStorage.setItem("orbit-tasks", JSON.stringify(tasks));
  }, [tasks]);

  function launch(id: AppName) {
    setOpenWindows(old => old.includes(id) ? old : [...old, id]);
    setActive(id);
  }

  function close(id: AppName) {
    setOpenWindows(old => old.filter(item => item !== id));
    if (active === id) setActive(null);
  }

  function addTask() {
    if (!newTask.trim()) return;
    setTasks(old => [...old, newTask.trim()]);
    setNewTask("");
  }

  function runCommand(e: React.FormEvent) {
    e.preventDefault();
    const cmd = command.trim().toLowerCase();
    let result = "";

    if (cmd === "help") {
      result = "Commands: help, date, time, clear, about, apps";
    } else if (cmd === "date") {
      result = new Date().toDateString();
    } else if (cmd === "time") {
      result = new Date().toLocaleTimeString();
    } else if (cmd === "about") {
      result = "ORBIT OS v1.0 - Web Desktop Environment";
    } else if (cmd === "apps") {
      result = "Files | Notes | Tasks | Calculator | Settings";
    } else if (cmd === "clear") {
      setOutput([]);
    } else {
      result = `Command not found: ${cmd}`;
    }

    if (cmd !== "clear") {
      setOutput(old => [...old, `> ${command}`, result]);
    }

    setCommand("");
  }

  function calculate() {
    if (!/^[0-9+\-*/(). %]+$/.test(expression)) {
      setExpression("Invalid expression");
      return;
    }

    try {
      const result = Function(`"use strict"; return (${expression})`)();
      setExpression(String(result));
    } catch {
      setExpression("Error");
    }
  }

  const clock = time.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  function renderContent(id: AppName) {
    switch (id) {
      case "files":
        return (
          <div className="file-grid">
            {["Documents", "Projects", "Downloads", "Pictures"].map(name => (
              <div className="file-item" key={name}>
                <Folder size={30} />
                <span>{name}</span>
              </div>
            ))}
          </div>
        );

      case "notes":
        return (
          <div className="notes-app">
            <h3>My Workspace Notes</h3>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Write your ideas here..."
            />
            <small>Automatically saved in this browser.</small>
          </div>
        );

      case "tasks":
        return (
          <div className="tasks-app">
            <form onSubmit={e => { e.preventDefault(); addTask(); }}>
              <input
                value={newTask}
                onChange={e => setNewTask(e.target.value)}
                placeholder="Create a task..."
              />
              <button><Plus size={18} /></button>
            </form>

            {tasks.map((task, i) => (
              <div className="task-row" key={`${task}-${i}`}>
                <span>{task}</span>
                <button onClick={() =>
                  setTasks(old => old.filter((_, index) => index !== i))
                }>
                  <Trash2 size={16} />
                </button>
              </div>
            ))}

            {tasks.length === 0 && <p className="muted">No tasks yet.</p>}
          </div>
        );

      case "terminal":
        return (
          <div className="terminal-app">
            <div className="terminal-output">
              {output.map((line, i) => <p key={i}>{line}</p>)}
            </div>

            <form onSubmit={runCommand}>
              <span>orbit $</span>
              <input
                value={command}
                onChange={e => setCommand(e.target.value)}
                autoFocus
              />
            </form>
          </div>
        );

      case "calculator":
        return (
          <div className="calculator-app">
            <input
              value={expression}
              onChange={e => setExpression(e.target.value)}
              placeholder="Enter expression"
            />
            <button onClick={calculate}>Calculate</button>
            <p>Example: 12 * (5 + 3)</p>
          </div>
        );

      case "settings":
        return (
          <div className="settings-app">
            <h3>System Settings</h3>
            <p>Device: ORBIT Virtual Desktop</p>
            <p>Version: 1.0.0</p>
            <p>Theme: Midnight Neon</p>
            <p>Status: <span className="online">Online</span></p>
          </div>
        );
    }
  }

  return (
    <main className="desktop">
      <header className="topbar">
        <div className="brand">
          <Command size={19} /> ORBIT <span>OS</span>
        </div>

        <div className="top-status">
          <Activity size={15} /> SYSTEM ONLINE
        </div>

        <div className="clock">{clock}</div>
      </header>

      <section className="welcome">
        <p>WELCOME BACK</p>
        <h1>Your digital universe.</h1>
        <span>Explore your workspace.</span>
      </section>

      <section className="app-launcher">
        {apps.map(app => (
          <button
            className="app-icon"
            key={app.id}
            onClick={() => launch(app.id)}
          >
            <div>{app.icon}</div>
            <span>{app.title}</span>
          </button>
        ))}
      </section>

      {openWindows.map(id => {
        const app = apps.find(item => item.id === id)!;

        return (
          <section
            className={`window ${active === id ? "focused" : ""}`}
            key={id}
            onMouseDown={() => setActive(id)}
          >
            <header className="window-title">
              <div>{app.icon}<span>{app.title}</span></div>

              <div className="window-actions">
                <button onClick={() => close(id)}><Minus size={15} /></button>
                <button onClick={() => close(id)}><Maximize2 size={15} /></button>
                <button onClick={() => close(id)}><X size={15} /></button>
              </div>
            </header>

            <div className="window-content">
              {renderContent(id)}
            </div>
          </section>
        );
      })}

      <footer className="dock">
        <button className="home-button" onClick={() => setActive(null)}>
          <Monitor />
        </button>

        {openWindows.map(id => (
          <button
            key={id}
            className={active === id ? "dock-active" : ""}
            onClick={() => setActive(id)}
          >
            {apps.find(a => a.id === id)?.icon}
          </button>
        ))}

        <button className="power-button" onClick={() => {
          setOpenWindows([]);
          setActive(null);
        }}>
          <Power />
        </button>
      </footer>
    </main>
  );
}

export default App;
