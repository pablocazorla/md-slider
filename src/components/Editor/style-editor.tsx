import Editor from "@monaco-editor/react";
import { useContext } from "react";
import AppContext from "../../context";

const StyleEditor = () => {
  const { styles, setStyles, resetStyles } = useContext(AppContext);

  return (
    <div className="">
      <header className="h-8 flex items-center justify-end px-4">
        <button
          className=" text-xs text-amber-600 underline cursor-pointer hover:text-amber-400"
          onClick={() => {
            resetStyles();
          }}
        >
          Reset CSS to default
        </button>
      </header>
      <div className="h-[calc(100vh-72px)]">
        <Editor
          height="100%"
          language="css"
          value={styles}
          onChange={(v) => {
            setStyles(v || "");
          }}
          theme="vs-dark"
          options={{
            minimap: {
              enabled: false,
            },
          }}
        />
      </div>
    </div>
  );
};

export default StyleEditor;
