import { useState } from "react";
import MdEditor from "./md-editor";
import clsx from "clsx";
import StyleEditor from "./style-editor";
import Help from "./help";

type TabId = "md" | "style" | "help";

interface Tab {
  id: TabId;
  label: string;
}

const tabs: Tab[] = [
  { id: "md", label: "Markdown" },
  { id: "style", label: "Styles" },
  { id: "help", label: "❔" },
];

const Editor = () => {
  const [tab, setTab] = useState<TabId>("md");

  return (
    <div className="h-dvh bg-black grid grid-cols-1 grid-rows-[40px_auto]">
      <div className="bg-zinc-800 pl-11 flex items-end gap-2 text-xs uppercase font-semibold">
        {tabs.map(({ id, label }) => {
          return (
            <div
              className={clsx(
                "bg-gray-700 rounded-t-md py-2 px-3 cursor-pointer",
                {
                  "opacity-70 bg-gray-900": tab !== id,
                }
              )}
              key={id}
              onClick={() => {
                setTab(id);
              }}
            >
              {label}
            </div>
          );
        })}
      </div>
      <div className="">
        {tab === "md" ? <MdEditor /> : null}
        {tab === "style" ? <StyleEditor /> : null}
        {tab === "help" ? <Help /> : null}
      </div>
    </div>
  );
};
export default Editor;
