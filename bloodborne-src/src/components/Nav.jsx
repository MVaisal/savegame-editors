import { invoke } from "@tauri-apps/api/core";
import { basename } from "@tauri-apps/api/path";
import { useEffect, useState } from "react";
import * as dialog from "@tauri-apps/plugin-dialog";

function Nav({ setLoading, setSave, save }) {
  const [name, setName] = useState("");

  async function loadSave(selectedPath) {
    try {
      if (save) setSave(null);
      setLoading(true);

      const parsedSave = await invoke("make_save", {
        path: selectedPath,
      });
      setLoading(false);
      setSave(parsedSave);
      setName(await basename(selectedPath));
    } catch (error) {
      console.error(error);
      await dialog.message(
        "Could not parse file, make sure it is a decrypted save file",
        {
          title: "Failed to parse save",
          kind: "error",
        },
      );
      setLoading(false);
    }
  }

  async function readFile() {
    const selectedPath = await dialog.open({
      multiple: false,
      title: "Character data",
    });
    if (!selectedPath) return;
    await loadSave(selectedPath);
  }

  // Web only: open a save by dropping the file anywhere on the page.
  useEffect(() => {
    if (!import.meta.env.VITE_WEB) return;
    const onDragOver = (e) => e.preventDefault();
    const onDrop = (e) => {
      e.preventDefault();
      const file = e.dataTransfer?.files?.[0];
      if (file) loadSave(file);
    };
    window.addEventListener("dragover", onDragOver);
    window.addEventListener("drop", onDrop);
    return () => {
      window.removeEventListener("dragover", onDragOver);
      window.removeEventListener("drop", onDrop);
    };
  });

  async function saveChanges() {
    try {
      const path = await dialog.save({
        title: "Save changes",
        defaultPath: name,
      });

      const saved = await invoke("save", {
        save: JSON.stringify(save),
        path: path,
      });
      await dialog.message(saved);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <header id="header">
      <div className="wrapper">
        <div id="header-top">
          <div className="row">
            <h1>
              Savegame Editor for Bloodborne{" "}
              <small>web port &mdash; savegame-editors</small>
            </h1>
            <div className="text-right header-buttons">
              by{" "}
              <a
                href="https://github.com/Noxde/Bloodborne-save-editor"
                target="_blank"
                rel="noreferrer"
                className="author"
              >
                Noxde
              </a>
              <a
                href="https://github.com/MVaisal/savegame-editors"
                target="_blank"
                rel="noreferrer"
                className="button"
              >
                See on GitHub
              </a>
            </div>
          </div>
        </div>
        <div id="toolbar">
          <div className="row">
            <div className="header-buttons">
              <button id="openSave" onClick={readFile}>
                Open
              </button>
              <span className="file-name">{name}</span>
            </div>
            <div>
              <button
                className="colored"
                disabled={save == null ? true : false}
                onClick={saveChanges}
              >
                Save changes
              </button>
              {import.meta.env.VITE_WEB && (
                <button
                  disabled={save == null ? true : false}
                  onClick={() => dialog.downloadBackup?.()}
                >
                  Backup
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Nav;
