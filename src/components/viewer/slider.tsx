import MDEditor from "@uiw/react-md-editor";

interface Props {
  id: number;
  position: number;
  content: string[];
}

const Slider = ({ id, position, content }: Props) => {
  return (
    <div
      className="absolute top-0 w-full h-full pt-4 px-6 pb-2 slide-view"
      style={{
        left: `${position * 100}%`,
      }}
    >
      <div
        className={`shadow-[0_2px_10px_rgba(0,0,0,0.7)] w-full max-w-[1460px] mx-auto h-full slide slide-${
          id + 1
        }`}
      >
        {content.map((str, k) => {
          return (
            <div key={k} className={`column column-${k + 1}`}>
              <MDEditor.Markdown
                source={str}
                //   style={{ whiteSpace: "pre-wrap" }}
                prefixCls="md-slider"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Slider;
