import { useContext } from "react";
import AppContext from "../context";

const Header = () => {
  const { showMD, toggleShowMD } = useContext(AppContext);

  return (
    <header className="fixed top-0 left-0 z-50">
      <button
        className="bg-black rounded-br-full pl-2 pr-3 pb-2 border-r border-b border-zinc-600 cursor-pointer"
        onClick={toggleShowMD}
      >
        {!showMD ? "▷" : "×"}
      </button>
    </header>
  );
};

export default Header;
