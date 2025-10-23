import clsx from "clsx";
import { useContext } from "react";
import AppContext from "../context";
import Editor from "./Editor";
import Viewer from "./viewer";

const Container = () => {
  const { showMD } = useContext(AppContext);

  return (
    <div
      className={clsx("w-dvw h-dvh overflow-hidden grid scr grid-rows-1", {
        "hide-md": !showMD,
      })}
    >
      <div className="overflow-auto md-column">
        <Editor />
      </div>
      <div className="overflow-hidden">
        <Viewer />
      </div>
    </div>
  );
};

export default Container;
