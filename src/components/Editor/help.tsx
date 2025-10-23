const Help = () => {
  return (
    <div className="bg-gray-600 h-full p-7 overflow-y-auto">
      <h1 className="text-2xl font-bold mb-4">Markdown Slider Help</h1>
      <p className="mb-3">
        To divide your markdown content into separate slides, use the following
        key term:
      </p>
      <div className="bg-black w-fit text-3xl px-6 mb-7">---</div>

      <p className="mb-3">
        If you need to subdivide a slide into columns, use the following key
        term:
      </p>
      <div className="bg-black w-fit text-3xl px-6 py-2 mb-7">|||</div>
      <hr />
      <h2 className="text-xl font-bold mt-6 mb-4">Styles</h2>
      <p className="mb-4">
        You can change the theme and appearance of your slides by editing the
        CSS in the "Styles" tab. The default CSS provides a good starting point,
        but feel free to customize it to your liking.
      </p>
      <p className="mb-4">
        The <strong>".slide"</strong> class styles the overall slide container,
        while the <strong>".column"</strong> class is used for individual
        columns within a slide.
      </p>
      <p className="">
        Also you can target specific slides or columns using classes like
        ".slide-1" for slide 1 or ".column-1" for column 1.
      </p>
    </div>
  );
};

export default Help;
