import { useState, useEffect } from "react";
import { check } from "@tauri-apps/plugin-updater";

export function UpdateModal() {
  const [update, setUpdate] = useState(null);
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("");

  useEffect(() => {
    checkForUpdates();
  }, []);

  async function checkForUpdates() {
    try {
      const res = await check();
      if (res) {
        setUpdate(res);
      }
    } catch (err) {}
  }

  async function handleInstall() {
    if (!update) return;
    setDownloading(true);
    setStatusText("Starting download...");

    let downloadedBytes = 0;
    let totalBytes = 0;

    try {
      await update.downloadAndInstall((event) => {
        switch (event.event) {
          case "Started":
            totalBytes = event.data.contentLength || 0;
            setStatusText("Downloading update...");
            break;

          case "Progress":
            downloadedBytes += event.data.chunkLength;
            if (totalBytes > 0) {
              const percentage = Math.round(
                (downloadedBytes / totalBytes) * 100,
              );
              setProgress(percentage);
              setStatusText(`Downloading: ${percentage}%`);
            } else {
              setStatusText(`${(downloadedBytes / 1024 / 1024).toFixed(1)} MB`);
            }
            break;

          case "Finished":
            setStatusText("Installing update...");
            break;
        }
      });

      setStatusText("Restarting...");
    } catch (err) {
      setStatusText("There was an error updating");
      setDownloading(false);
    }
  }

  if (!update) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.card}>
        <h3 style={styles.title}>Update available</h3>
        <p style={styles.version}>Version {update.version}</p>

        <div style={styles.notesContainer}>
          {update.body.split("\n").map((x) => (
            <p style={styles.notes}>{x}</p>
          ))}
        </div>

        {downloading ? (
          <div style={styles.progressContainer}>
            <div style={styles.progressBarTrack}>
              <div
                style={{ ...styles.progressBarFill, width: `${progress}%` }}
              />
            </div>
            <span style={styles.statusText}>{statusText}</span>
          </div>
        ) : (
          <div style={styles.actions}>
            <button style={styles.btnSecondary} onClick={() => setUpdate(null)}>
              Not now
            </button>
            <button style={styles.btnPrimary} onClick={handleInstall}>
              Update
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
    fontFamily: "'Open Sans', sans-serif",
  },
  card: {
    backgroundColor: "#45484f",
    border: "1px solid #5d5f63",
    padding: "24px 32px",
    width: "450px",
    boxShadow: "0 5px 15px 0 rgba(0,0,0,.5)",
    color: "#f2f2f2",
    textAlign: "center",
    borderRadius: "4px",
  },
  title: {
    margin: "0 0 8px 0",
    fontSize: "1.2rem",
    fontWeight: "normal",
    color: "#fff",
    letterSpacing: "0.5px",
  },
  version: {
    margin: "0 0 16px 0",
    fontSize: "0.9rem",
    color: "#d8d8d8",
  },
  notesContainer: {
    textAlign: "left",
    maxHeight: "200px",
    overflowY: "auto",
    paddingRight: "10px",
  },
  notes: {
    fontSize: "0.85rem",
    color: "#d8d8d8",
    marginBottom: "15px",
  },
  progressContainer: {
    marginTop: "16px",
  },
  progressBarTrack: {
    width: "100%",
    height: "6px",
    backgroundColor: "#191919",
    border: "1px solid #3a3d42",
    overflow: "hidden",
    marginBottom: "8px",
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#40a2c9",
    transition: "width 0.2s ease-in-out",
  },
  statusText: {
    fontSize: "0.8rem",
    color: "#d8d8d8",
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    marginTop: "20px",
  },
  btnPrimary: {
    backgroundColor: "#40a2c9",
    border: "none",
    borderRadius: "3px",
    color: "white",
    padding: "8px 16px",
    cursor: "pointer",
    fontFamily: "inherit",
    fontSize: "0.9rem",
    transition: "all 0.2s",
  },
  btnSecondary: {
    backgroundColor: "#4c4f53",
    border: "none",
    borderRadius: "3px",
    color: "white",
    padding: "8px 16px",
    cursor: "pointer",
    fontFamily: "inherit",
    fontSize: "0.9rem",
  },
};
