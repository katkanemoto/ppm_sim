import { useEffect, useState } from "react";
import "./App.css";

const terms = [
  {
    id: "fall1",
    season: "Fall",
    termLabel: "1st Term",
    units: "14.0 UNITS",
    cards: [
      {
        id: "cp",
        code: "Computer Programming",
        units: "3.0 Units",
        title: "Choose a course",
        description:
          "Choose a course from the following. This placeholder represents the first programming requirement in the pathway.",
        type: "major",
        tag: "MAJ",
      },
      {
        id: "math4a",
        code: "MATH-04A",
        units: "4.0 Units",
        title: "Calculus I",
        description:
          "This course covers limits, continuity, differentiation and integration of algebraic and transcendental functions along with their respective applications.",
        type: "majorGen",
        tag: "MAJ / GEN",
      },
      {
        id: "engl",
        code: "ENGL-C1000 (formerly ENGL-01A)",
        units: "4.0 Units",
        title: "Academic Reading and Writing",
        description:
          "This course develops college-level reading, writing, and communication skills used across the pathway.",
        type: "general",
        tag: "GEN",
      },
      {
        id: "oral",
        code: "Oral Communication",
        units: "3.0 Units",
        title: "Choose a course from Area 1C.",
        description:
          "This requirement supports speaking and communication skills that are important for transfer and professional growth.",
        type: "general",
        tag: "GEN",
      },
    ],
  },
  {
    id: "spring1",
    season: "Spring",
    termLabel: "2nd Term",
    units: "15.0 UNITS",
    cards: [
      {
        id: "cpsc39",
        code: "CPSC-39",
        units: "4.0 Units",
        title: "Programming Concepts and Methodology II",
        description:
          "This course builds on introductory programming and prepares students for more advanced CS coursework.",
        type: "major",
        tag: "MAJ",
      },
      {
        id: "math4b",
        code: "MATH-04B",
        units: "4.0 Units",
        title: "Calculus II",
        description:
          "Calculus II continues the calculus sequence and supports later physics and technical coursework.",
        type: "major",
        tag: "MAJ",
      },
      {
        id: "phys4a",
        code: "PHYS-04A",
        units: "4.0 Units",
        title: "Physics I",
        description:
          "Physics I provides core scientific background often required for transfer-oriented computer science pathways.",
        type: "majorGen",
        tag: "MAJ / GEN",
      },
      {
        id: "critical",
        code: "Critical Thinking and Composition",
        units: "3.0 Units",
        title: "Choose a course from Area 1B.",
        description:
          "This requirement develops reasoning, writing, and argumentation skills that support academic success.",
        type: "general",
        tag: "GEN",
      },
    ],
  },
  {
    id: "fall2",
    season: "Fall",
    termLabel: "3rd Term",
    units: "16.0 UNITS",
    cards: [
      {
        id: "cpsc42",
        code: "CPSC-42",
        units: "3.0 Units",
        title: "Computer Architecture and Organization",
        description:
          "This course introduces computer systems concepts and how hardware and software interact.",
        type: "major",
        tag: "MAJ",
      },
      {
        id: "phys4b",
        code: "PHYS-04B or CHEM-04A",
        units: "4.0 Units",
        title: "Choose a course",
        description:
          "Students complete the science requirement appropriate to the pathway option they are following.",
        type: "major",
        tag: "MAJ",
      },
      {
        id: "arts",
        code: "Arts",
        units: "3.0 Units",
        title: "Choose a course from Area 3A.",
        description:
          "This general education requirement supports breadth in the arts and humanities.",
        type: "general",
        tag: "GEN",
      },
      {
        id: "humanities",
        code: "Humanities",
        units: "3.0 Units",
        title: "Choose a course from Area 3B.",
        description:
          "This course provides broader transfer preparation through humanities study.",
        type: "general",
        tag: "GEN",
      },
      {
        id: "social1",
        code: "Social and Behavioral Sciences",
        units: "3.0 Units",
        title: "Choose a course from Area 4.",
        description:
          "This requirement supports transfer breadth in social and behavioral science.",
        type: "general",
        tag: "GEN",
      },
    ],
  },
  {
    id: "spring2",
    season: "Spring",
    termLabel: "4th Term",
    units: "15.0 UNITS",
    cards: [
      {
        id: "cpsc07",
        code: "CPSC-07",
        units: "3.0 Units",
        title: "Discrete Structures",
        description:
          "This course develops mathematical foundations for computer science, including logic and discrete reasoning.",
        type: "major",
        tag: "MAJ",
      },
      {
        id: "bio",
        code: "Biological Sciences",
        units: "3.0 Units",
        title: "Choose a course from Area 5B.",
        description:
          "This is a science breadth requirement in the transfer pathway.",
        type: "general",
        tag: "GEN",
      },
      {
        id: "social2",
        code: "Social and Behavioral Sciences",
        units: "3.0 Units",
        title: "Choose a course from Area 4.",
        description:
          "This is a second social science placement shown in the pathway layout.",
        type: "general",
        tag: "GEN",
      },
      {
        id: "ethnic",
        code: "Ethnic Studies",
        units: "3.0 Units",
        title: "Choose a course from Area 6.",
        description:
          "This requirement supports CSU breadth and transfer expectations.",
        type: "general",
        tag: "GEN",
      },
      {
        id: "elective",
        code: "CSU Transferable Course",
        units: "3.0 Units",
        title: "Choose a course",
        description:
          "This elective gives flexibility for transfer preparation and completing the degree.",
        type: "elective",
        tag: "ELEC",
      },
    ],
  },
];

function cardClass(type) {
  switch (type) {
    case "major":
      return "pathwaycard major";
    case "majorGen":
      return "pathwaycard major-gen";
    case "general":
      return "pathwaycard general";
    case "elective":
      return "pathwaycard elective";
    default:
      return "pathwaycard";
  }
}

function ModalTags({ course }) {
  const tags = [];

  if (course.type === "major" || course.type === "majorGen") {
    tags.push({ label: "MAJOR", color: "#d92bb8" });
  }
  if (course.type === "general" || course.type === "majorGen") {
    tags.push({ label: "GENERAL", color: "#2fcf97" });
  }
  if (course.type === "elective") {
    tags.push({ label: "ELECTIVE", color: "#f0b323" });
  }

  return (
    <div className="modal-tag-row">
      {tags.map((tag) => (
        <div className="modal-tag" key={tag.label}>
          <span
            className="modal-tag-dot"
            style={{ backgroundColor: tag.color }}
          />
          <span>{tag.label}</span>
        </div>
      ))}
    </div>
  );
}

function CourseModal({ course, onClose, isTaken, onToggleTaken }) {
  if (!course) return null;

  return (
    <div className="course-modal-backdrop" onClick={onClose}>
      <div className="course-modal" onClick={(e) => e.stopPropagation()}>
        <div className="course-modal-header">
          <div />
          <button className="modal-close-button" onClick={onClose}>
            CLOSE (ESC) ✕
          </button>
        </div>

        <div className="course-modal-body">
          <div className="modal-title-row">
            <div className="modal-title">{course.code}</div>
            <div className="modal-units">{course.units}</div>
          </div>

          <div className="modal-subtitle">{course.title}</div>

          <ModalTags course={course} />

          <div className="modal-section">
            <div className="modal-text">{course.description}</div>
          </div>

          <div className="modal-action-row">
            <button
              className={`taken-button ${isTaken ? "taken" : ""}`}
              onClick={() => onToggleTaken(course.id)}
            >
              {isTaken ? "✓ Taken" : "Mark as Taken"}
            </button>

            <button className="close-detail-button" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [takenCourses, setTakenCourses] = useState(() => {
    const saved = sessionStorage.getItem("ppmTakenCourses");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    sessionStorage.setItem("ppmTakenCourses", JSON.stringify(takenCourses));
  }, [takenCourses]);

  useEffect(() => {
    function onEsc(e) {
      if (e.key === "Escape") {
        setSelectedCourse(null);
      }
    }

    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  function toggleTaken(courseId) {
    setTakenCourses((prev) =>
      prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId]
    );
  }

  function isTaken(courseId) {
    return takenCourses.includes(courseId);
  }

  return (
    <div className="ppm-page">
      <div className="ppm-topbar" />

      <div className="mapheader l-containerhorizontal">
        <h2 className="mapheader-x-label">Program Map</h2>

        <div className="mapheader-x-controls">
          <div className="mapheader-x-select">
            <label htmlFor="pathway-select">Pathway:</label>
            <select id="pathway-select" defaultValue="to-csu">
              <option value="to-csu">to CSU</option>
            </select>
          </div>

          <div className="mapheader-x-toggle">
            <span>Map View</span>
            <span className="formtoggle-x-bg">
              <span className="formtoggle-x-button" />
            </span>
            <span>List View</span>
          </div>
        </div>

        <div className="mapheader-x-textandbutton">
          <p className="mapheader-x-text">
            This program map from the <b>2025-2026</b> catalog year represents one
            possible pathway through the program and is for reference only. Make
            an appointment to create a customized education plan that fits your
            needs.
            <span className="previous-link">
              See program maps from previous catalog years
            </span>
          </p>

          <a
            className="mapheader-x-advisorbutton"
            href="https://www.mccd.edu/resources/counseling/index.html"
            target="_blank"
            rel="noreferrer"
          >
            Make Appointment ↗
          </a>
        </div>
      </div>

      <div className="l-coursemap">
        <div className="coursemaplogobar l-containerhorizontal">
          <div className="coursemaplogobar-x-logo">Merced College</div>
        </div>

        <div className="programtitlebar l-containerhorizontal">
          <h1 className="programtitlebar-x-title">Computer Science</h1>
          <div className="programtitlebar-x-degree">
            Associate in Science for Transfer at Merced College
          </div>
          <div className="programtitlebar-x-units">60.0 Units</div>

          <div className="legendrow">
            <div className="legenditem">
              <span className="legendcolor major" />
              Major Course
            </div>
            <div className="legenditem">
              <span className="legendcolor general" />
              General Education Course
            </div>
            <div className="legenditem">
              <span className="legendcolor elective" />
              Elective Course
            </div>
            <div className="legenditem">
              <span className="legendcolor milestone" />
              Milestone
            </div>
            <div className="legenditem">
              <span className="legendicon">◉</span>
              Offers Microcredential
            </div>
          </div>
        </div>

        <div className="coursemapwrap l-containerhorizontal">
          <div className="mapping-area-static">
            <div className="mapping-cards-static">
              {terms.map((term) => (
                <div className="termrow" key={term.id}>
                  <div className="termrow-x-termcol">
                    <div className="termrow-x-season">{term.season}</div>
                    <div className="termrow-x-termnum">{term.termLabel}</div>
                  </div>

                  <div className="termrow-x-unitscol">{term.units}</div>

                  <div className="termrow-x-cardscol">
                    <div className="cards-grid-seven">
                      {term.cards.map((card) => (
                        <button
                          key={card.id}
                          className={`${cardClass(card.type)} ${
                            selectedCourse?.id === card.id ? "is-selected" : ""
                          } ${isTaken(card.id) ? "is-taken" : ""}`}
                          onClick={() => setSelectedCourse(card)}
                        >
                          <div className="pathwaycard-x-type">{card.tag}</div>
                          <div className="pathwaycard-x-classcode">{card.code}</div>
                          <div className="pathwaycard-x-units">{card.units}</div>
                          <div className="pathwaycard-x-classname">{card.title}</div>
                          {isTaken(card.id) && <div className="taken-badge">✓</div>}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              <div className="programendrow">
                <div className="programendrow-x-icon">🎓</div>
                <div>
                  <div className="programendrow-x-title">
                    Computer Science - Associate in Science for Transfer
                  </div>
                  <div className="programendrow-x-units">60.0 units</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        className="floating-chat-button"
        onClick={() => setChatOpen(true)}
        aria-label="Open chatbot"
      >
        💬
      </button>

      <aside className={`chat-panel ${chatOpen ? "open" : ""}`}>
        <div className="chat-header">
          <div>
            <div className="chat-header-title">PPM Chatbot</div>
            <div className="chat-header-subtitle">Context-aware prototype</div>
          </div>
          <button className="chat-close" onClick={() => setChatOpen(false)}>
            ×
          </button>
        </div>

        <div className="chat-messages">
          <div className="chat-message assistant">
            Hi. I can help explain the pathway, course order, and selected
            course.
          </div>

          {selectedCourse && (
            <div className="chat-message context">
              <div className="chat-context-label">Selected course</div>
              <div className="chat-context-code">{selectedCourse.code}</div>
              <div className="chat-context-title">{selectedCourse.title}</div>
              <div className="chat-context-units">{selectedCourse.units}</div>
            </div>
          )}
        </div>

        <div className="chat-input-row">
          <input
            className="chat-input"
            type="text"
            placeholder="Ask about this pathway..."
          />
          <button className="chat-send">Send</button>
        </div>
      </aside>

      <CourseModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
        isTaken={selectedCourse ? isTaken(selectedCourse.id) : false}
        onToggleTaken={toggleTaken}
      />
    </div>
  );
}