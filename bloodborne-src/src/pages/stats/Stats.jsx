import { useContext, useState } from "react";
import { SaveContext } from "../../context/context";
import Stat from "../../components/Stat";
import { invoke } from "@tauri-apps/api/core";
import * as dialog from "@tauri-apps/plugin-dialog";

function Stats() {
  const { save, setSave } = useContext(SaveContext);
  const [editedStats, setEditedStats] = useState(
    JSON.parse(JSON.stringify(save.stats)),
  );

  return (
    <div className="bb-page container">
      <h3>Stats</h3>
      <div className="bb-stats-grid">
        {editedStats
          .filter(
            (x) =>
              x.name !== "Echoes" &&
              x.name !== "Insight" &&
              x.name !== "Voice" &&
              x.name !== "Gender" &&
              x.name !== "Ng" &&
              x.name !== "Origin",
          )
          .map((x, i) => (
            <Stat
              editedStats={editedStats}
              setEditedStats={setEditedStats}
              key={i}
              stat={x}
            />
          ))}
      </div>
      <div className="buttons">
        <button
          onClick={() => {
            setEditedStats(JSON.parse(JSON.stringify(save.stats)));
          }}
        >
          Reset
        </button>
        <button
          className="colored"
          onClick={async () => {
            editedStats.forEach(
              async ({ rel_offset, length, times, value }, i) => {
                try {
                  if (save.stats[i].value !== value) {
                    await invoke("edit_stat", {
                      relOffset: rel_offset,
                      length,
                      times,
                      value: parseInt(value),
                    });
                  }
                } catch (error) {
                  console.error(error);
                }
              },
            );
            setSave((prev) => {
              prev.stats = JSON.parse(JSON.stringify(editedStats));
              return prev;
            });
            await dialog.message("Confirmed changes");
          }}
        >
          Confirm
        </button>
      </div>
    </div>
  );
}

export default Stats;
