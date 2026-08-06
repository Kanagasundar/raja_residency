import * as React from "react";
import { Grid2x2, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function PropertyGallery({ images, name }: { images: string[]; name: string }) {
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState(0);

  const openAt = (i: number) => {
    setIndex(i);
    setOpen(true);
  };

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-4 grid-rows-2 gap-2 rounded-2xl overflow-hidden h-[320px] sm:h-[440px]">
          <button className="col-span-4 row-span-2 sm:col-span-2 sm:row-span-2 relative group" onClick={() => openAt(0)}>
            <img src={images[0]} alt={name} className="size-full object-cover" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          </button>
          {images.slice(1, 5).map((img, i) => (
            <button
              key={i}
              className={cn("relative group hidden sm:block", i === 3 && "relative")}
              onClick={() => openAt(i + 1)}
              aria-label={`View photo ${i + 2} of ${name}`}
            >
              <img src={img} alt="" className="size-full object-cover" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
              {i === 3 && images.length > 5 && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-semibold text-sm">
                  +{images.length - 5} more
                </div>
              )}
            </button>
          ))}
        </div>
        <Button variant="outline" size="sm" className="mt-3" onClick={() => openAt(0)}>
          <Grid2x2 className="size-3.5" /> View all {images.length} photos
        </Button>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          className="max-w-5xl w-[95vw] p-0 bg-black border-none overflow-hidden"
        >
          <DialogTitle className="sr-only">{name} photos</DialogTitle>
          <div className="relative h-[80vh] flex items-center justify-center bg-black">
            <img src={images[index]} alt={`${name} photo ${index + 1} of ${images.length}`} className="max-h-full max-w-full object-contain" />
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-white/80 hover:text-white rounded-full bg-white/10 p-2"
              aria-label="Close gallery"
            >
              <X className="size-5" />
            </button>
            <button
              onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white rounded-full bg-white/10 p-2.5"
              aria-label="Previous photo"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={() => setIndex((i) => (i + 1) % images.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white rounded-full bg-white/10 p-2.5"
              aria-label="Next photo"
            >
              <ChevronRight className="size-5" />
            </button>
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm">
              {index + 1} / {images.length}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
