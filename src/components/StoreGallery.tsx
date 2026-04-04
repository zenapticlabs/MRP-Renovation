import React from "react";
import Lightbox from "yet-another-react-lightbox";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";

type Props = {
  imagePaths: string[];
};

export default function StoreGallery({ imagePaths }: Props) {
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState(0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
  {imagePaths.map((src, idx) => {
    const colSpanClass =
      idx % 2 !== 0
        ? "md:col-span-1"
        : "md:col-span-2";
    return (
      <button
        key={idx}
        onClick={() => {
          setIndex(idx);
          setOpen(true);
        }}
        className={`relative group cursor-pointer ${colSpanClass} w-full h-full overflow-hidden`}
      >
        <div className="w-full h-full relative">
          <img
            src={src}
            alt={`Gallery Image ${idx + 1}`}
            className="w-full h-[70vh] duration-500 group-hover:scale-110 overflow-hidden transition-all object-center object-cover rounded"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 p-[56px] to-black/20"></div>
        </div>
      </button>
    );
  })}
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={imagePaths.map((src) => ({ src }))}
        index={index}
        plugins={[Fullscreen, Slideshow, Zoom]}
      />
    </div>
  );
}
