import "./playtime.css";
import { useEffect, useState } from "react";
import { interpret, toMs } from "../../utils/playtime";

function Playtime({ ms, setMs }) {
  const [time, setTime] = useState(interpret(ms));

  useEffect(() => {
    setMs(toMs(time));
  }, [time]);

  function handleChange(e) {
    const { name, value } = e.target;
    if (value < 0) return;

    setTime((prev) => ({ ...prev, [name]: parseInt(value) }));
  }

  function handleInput(e) {
    const { value } = e.target;

    if (value.length === 1 || value.startsWith("00")) {
      e.target.value = `0${+e.target.value}`;
    } else {
      e.target.value = +e.target.value;
    }
  }

  return (
    <div id="playtime" className="bb-char-row">
      <span>Playtime:</span>
      <div
        style={{
          width: "174px",
          display: "flex",
          justifyContent: "space-evenly",
          background: "#191919",
          border: 0,
          borderRadius: "4px",
        }}
      >
        <input
          value={time["hours"]}
          onChange={handleChange}
          onInput={handleInput}
          type="number"
          name="hours"
        />
        <span>:</span>
        <input
          value={time["minutes"]}
          onChange={handleChange}
          onInput={handleInput}
          type="number"
          name="minutes"
        />
        <span>:</span>
        <input
          value={time["seconds"]}
          onChange={handleChange}
          onInput={handleInput}
          type="number"
          name="seconds"
        />
      </div>
    </div>
  );
}

export default Playtime;
