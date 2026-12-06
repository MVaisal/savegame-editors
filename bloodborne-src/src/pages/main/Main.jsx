import { useContext } from "react";
import { Routes, Route } from "react-router-dom";
import SideBar from "./SideBar";
import Inventory from "../inventory/Inventory";
import Stats from "../stats/Stats";
import Character from "../character/Character";
import { SaveContext } from "../../context/context";
import { ItemsProvider } from "../../context/itemsContext";
import { ImagesContext } from "../../context/imagesContext";
import EquippedGems from "./EquippedGems";
import Bosses from "../bosses/Bosses";
import Flags from "../flags/Flags";

const Main = ({ save, setSave, loading }) => {
  const { loading: loadingImages } = useContext(ImagesContext);

  return (
    <>
      <div
        className={loadingImages ? "bb-splash" : "bb-splash fade-out"}
      >
        <img src="./assets/icon.png" width="200px" alt="" />
        <div className="spinner"></div>
      </div>
      <main id="the-editor" className="wrapper">
        <SaveContext.Provider value={{ save, setSave }}>
          <SideBar />
          {loading ? <div>Loading</div> : null}

          {save != null ? (
            <Routes>
              <Route
                path="/"
                element={
                  <ItemsProvider>
                    <Inventory
                      key={"inventory"}
                      inv={save.inventory}
                      isStorage={false}
                    />
                  </ItemsProvider>
                }
              />
              <Route
                path="/storage"
                element={
                  <ItemsProvider>
                    <Inventory
                      key={"storage"}
                      inv={save.storage}
                      isStorage={true}
                    />
                  </ItemsProvider>
                }
              />
              <Route path="/stats" element={<Stats />} />
              <Route path="/character" element={<Character />} />
              <Route
                path="/equippedGems"
                element={
                  <ItemsProvider>
                    <EquippedGems />
                  </ItemsProvider>
                }
              ></Route>
              <Route path="/bosses" element={<Bosses />}></Route>
              <Route path="/flags" element={<Flags />}></Route>
            </Routes>
          ) : null}

          {save == null && !loading ? (
            <div className="bb-startup">
              <div id="dragzone">
                <div id="dragzone-message">
                  Drag &amp; drop your decrypted save file here
                  <br />
                  or{" "}
                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById("openSave")?.click()
                    }
                  >
                    click here to open a file
                  </button>
                </div>
              </div>
              <div className="container">
                <p>
                  This save editor works with decrypted save files, meaning
                  that you can&apos;t use the savefile you get from exporting
                  it directly from your playstation. If you don&apos;t know
                  how to decrypt a save click{" "}
                  <a
                    style={{ textDecoration: "underline" }}
                    href="https://github.com/Noxde/Bloodborne-save-editor/wiki/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    here
                  </a>{" "}
                  to learn more.
                </p>
                <p className="alert-danger" style={{ marginTop: "10px" }}>
                  <strong>
                    Always remember to make backups of your savegames before
                    editing. Use this savegame editor at your own risk. By
                    using it, you are responsible of any data lost.
                  </strong>
                </p>
              </div>
            </div>
          ) : null}
        </SaveContext.Provider>

        <hr />
        <div id="footer">
          <h6>
            Bloodborne save editor &mdash; web port of{" "}
            <a
              href="https://github.com/Noxde/Bloodborne-save-editor"
              target="_blank"
              rel="noreferrer"
            >
              Noxde&apos;s Bloodborne-save-editor
            </a>{" "}
            (GPL-3.0)
            <br />
            Part of{" "}
            <a
              href="https://github.com/marcrobledo/savegame-editors"
              target="_blank"
              rel="noreferrer"
            >
              HTML5 Savegame Editors
            </a>{" "}
            by{" "}
            <a
              href="https://twitter.com/marc_robledo"
              target="_blank"
              rel="noreferrer"
            >
              Marc Robledo
            </a>{" "}
            |{" "}
            <a
              href="https://github.com/MVaisal/savegame-editors"
              target="_blank"
              rel="noreferrer"
            >
              See on GitHub
            </a>
          </h6>
        </div>
      </main>
    </>
  );
};

export default Main;
