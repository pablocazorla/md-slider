import MDEditor from "@uiw/react-md-editor";
import { useContext } from "react";
import AppContext from "../../context";

const MdEditor = () => {
  const { value, setValue } = useContext(AppContext);

  return (
    <div className="bg-black h-full">
      <MDEditor
        autoFocus
        value={value}
        onChange={(v) => setValue(v || "")}
        textareaProps={{
          placeholder: "Enter your markdown here...",
        }}
        height="100%"
        preview="edit"
      />
    </div>
  );
};
export default MdEditor;
