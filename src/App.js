import { useState } from "react";

export default function App() {
  const [dateOfBirth, setDateOfBirth] = useState({});

  function handleCount(birthDay) {
    setDateOfBirth(birthDay);
  }

  return (
    <div className="app">
      <Header />
      <BirthForm onCount={handleCount} />
      <Age dateOfBirth={dateOfBirth} handleDateOfBirth={setDateOfBirth} />
    </div>
  );
}

function Header() {
  return (
    <header>
      <h1>
        Enter your date of birth and get your <span className="highlight">exact age</span>!
      </h1>
    </header>
  );
}

function BirthForm({ onCount }) {
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");

  function handleCount(e) {
    e.preventDefault();

    if (!day || !month || !year) return;

    const birthDay = {
      day,
      month,
      year,
    };

    onCount(birthDay);

    setDay("");
    setMonth("");
    setYear("");
  }

  return (
    <div className="form">
      <form onSubmit={(e) => handleCount(e)}>
        <label>Day: </label>
        <input
          type="number"
          // placeholder="00"
          min="1"
          max="31"
          value={day}
          onChange={(e) =>
            setDay(
              Number(e.target.value) > 31 || Number(e.target.value) < 0
                ? day
                : Number(e.target.value)
            )
          }
        ></input>
        <label> Month: </label>
        <input
          type="number"
          // placeholder="00"
          min="1"
          max="12"
          value={month}
          onChange={(e) =>
            setMonth(
              Number(e.target.value) > 12 || Number(e.target.value) < 0
                ? month
                : Number(e.target.value)
            )
          }
        ></input>
        <label> Year: </label>
        <input
          type="number"
          // placeholder="0000"
          min="1"
          max="2023"
          value={year}
          onChange={(e) =>
            setYear(
              Number(e.target.value) > 2023 || Number(e.target.value) < 1
                ? year
                : Number(e.target.value)
            )
          }
        ></input>
        <button>Count!</button>
      </form>
    </div>
  );
}

function Age({ dateOfBirth, handleDateOfBirth }) {
  const dateTypeMonth = dateOfBirth.month - 1;
  const birthDate = new Date(dateOfBirth.year, dateTypeMonth, dateOfBirth.day).getTime();
  const today = Date.now();
  const age = today - birthDate;

  let years = Math.floor(age / (1000 * 60 * 60 * 24 * 365.242374));
  let months = Math.floor((age / (1000 * 60 * 60 * 24 * 30.436875)) % 12);
  let days = Math.floor((age / (1000 * 60 * 60 * 24)) % 30.436875);

  return (
    <>
      <div className="age">
        <span style={{ fontWeight: "bold" }}>Your age is: </span>
        <span style={{ fontWeight: "bold", color: "#a73e68" }}>{isNaN(years) ? "--" : years}</span>
        <span>years</span>
        <span style={{ fontWeight: "bold", color: "#a85174" }}>
          {isNaN(months) ? "--" : months}
        </span>
        <span>months</span>
        <span style={{ fontWeight: "bold", color: "#ad6681" }}>{isNaN(days) ? "--" : days}</span>
        <span>days</span>
      </div>
      <div className="clear">
        <button onClick={() => handleDateOfBirth({})}>Reset ↻</button>
      </div>
    </>
  );
}
