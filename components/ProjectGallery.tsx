"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ProjectImage } from "@/lib/types";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const PLATE_MS = 0.34;
const QUICK_MS = 0.2;

const pad = (n: number) => String(n).padStart(2, "0");

const slide = {
  enter: (direction: number) => ({
    x: direction > 0 ? "14%" : "-14%",
    opacity: 0,
  }),
  center: { x: "0%", opacity: 1 },
  exit: (direction: number) => ({
    x: direction > 0 ? "-9%" : "9%",
    opacity: 0,
  }),
};

export default function ProjectGallery({
  title,
  images,
}: {
  title: string;
  images: ProjectImage[];
}) {
  const [{ index: active, dir }, setPlate] = useState({ index: 0, dir: 1 });
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const current = images[active];
  const multiple = images.length > 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const goTo = useCallback(
    (next: number) => {
      const total = images.length;
      const target = ((next % total) + total) % total;
      setPlate((prev) => {
        if (target === prev.index) return prev;
        const forward = (target - prev.index + total) % total;
        return {
          index: target,
          dir: forward > 0 && forward <= total / 2 ? 1 : -1,
        };
      });
    },
    [images.length],
  );

  const step = useCallback(
    (offset: number) => {
      setPlate((prev) => ({
        index: (prev.index + offset + images.length) % images.length,
        dir: offset,
      }));
    },
    [images.length],
  );

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const thumb = rail.querySelector<HTMLElement>(`[data-plate="${active}"]`);
    if (!thumb) return;
    const target =
      thumb.offsetLeft - rail.clientWidth / 2 + thumb.clientWidth / 2;
    rail.scrollTo({
      left: Math.max(0, target),
      behavior: reduce ? "auto" : "smooth",
    });
  }, [active, reduce]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  const onDragEnd = (_: unknown, info: { offset: { x: number } }) => {
    if (info.offset.x < -64) {
      step(1);
    } else if (info.offset.x > 64) {
      step(-1);
    }
  };

  if (images.length === 0) return null;

  return (
    <>
      <div className="border-b border-hairline">
        <div className="flex items-center justify-between gap-3 px-4 pb-2 pt-2.5">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-secondary">
            {multiple ? `Plates 01–${pad(images.length)}` : "Plate"}
          </span>
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs tabular-nums text-ink-secondary">
              {pad(active + 1)} / {pad(images.length)}
            </span>
            {multiple ? (
              <div className="flex border border-hairline">
                <RailArrow
                  label="Previous plate"
                  glyph="‹"
                  onClick={() => step(-1)}
                />
                <span aria-hidden="true" className="w-px bg-border-hairline" />
                <RailArrow
                  label="Next plate"
                  glyph="›"
                  onClick={() => step(1)}
                />
              </div>
            ) : null}
          </div>
        </div>

        <PlateStage
          image={current}
          title={title}
          index={active}
          total={images.length}
          reduce={Boolean(reduce)}
          direction={dir}
          canDrag={multiple}
          onDragEnd={onDragEnd}
          onOpen={() => setOpen(true)}
        />

        {multiple ? (
          <>
            <div
              ref={railRef}
              className="flex snap-x snap-mandatory gap-px overflow-x-auto border-t border-hairline bg-border-hairline [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {images.map((image, i) => (
                <button
                  key={image.src}
                  type="button"
                  data-plate={i}
                  aria-pressed={i === active}
                  aria-label={`Plate ${i + 1}: ${image.caption}`}
                  onClick={() => goTo(i)}
                  className="group/thumb relative h-14 w-14 shrink-0 snap-center bg-bg-canvas"
                >
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    sizes="56px"
                    className={`object-cover object-top transition-all duration-300 ${
                      i === active
                        ? "[filter:none]"
                        : "[filter:grayscale(1)] opacity-55 group-hover/thumb:opacity-100"
                    }`}
                  />
                  {i === active ? (
                    <motion.span
                      layoutId={`plate-ring-${title}`}
                      aria-hidden="true"
                      transition={{ duration: reduce ? 0 : PLATE_MS, ease: EASE }}
                      className="absolute inset-0 ring-1 ring-inset ring-accent-primary"
                    />
                  ) : null}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0.5 left-1 font-mono text-xs tabular-nums ${
                      i === active ? "text-accent-ink" : "text-ink-secondary"
                    }`}
                  >
                    {pad(i + 1)}
                  </span>
                </button>
              ))}
            </div>

            <TickLedger
              total={images.length}
              active={active}
              onSelect={goTo}
              title={title}
            />
          </>
        ) : null}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        aria-label={`${title} screenshots`}
        className="m-0 h-[100dvh] w-[100dvw] max-h-none max-w-none bg-transparent p-0"
      >
        <div
          onKeyDown={onKeyDown}
          className="flex h-full w-full flex-col bg-bg-canvas"
        >
          <div className="flex items-center justify-between gap-4 border-b border-hairline px-5 py-3">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-ink">
                {title}
              </span>
              <span
                aria-live="polite"
                className="font-mono text-xs tabular-nums text-ink-secondary"
              >
                Plate {pad(active + 1)} / {pad(images.length)}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary sm:block">
                ← → · Esc
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="border border-hairline px-2.5 py-1 font-mono text-xs text-ink-secondary transition-colors hover:border-ink-secondary/40 hover:text-accent-ink"
              >
                Close
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4 py-4">
            <AnimatePresence
              mode="popLayout"
              custom={dir}
              initial={false}
            >
              <motion.div
                key={current.src}
                custom={dir}
                variants={slide}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: reduce ? 0 : PLATE_MS, ease: EASE }}
                className="flex h-full w-full items-center justify-center"
              >
                <Image
                  src={current.src}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  sizes="(min-width: 1024px) 70vw, 92vw"
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </motion.div>
            </AnimatePresence>

            {multiple ? (
              <>
                <FloatingArrow
                  label="Previous plate"
                  glyph="‹"
                  onClick={() => step(-1)}
                  side="left"
                />
                <FloatingArrow
                  label="Next plate"
                  glyph="›"
                  onClick={() => step(1)}
                  side="right"
                />
              </>
            ) : null}
          </div>

          <div className="border-t border-hairline px-5 py-3">
            <div className="flex items-center justify-between gap-4">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={current.caption}
                  initial={{ opacity: 0, y: reduce ? 0 : 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduce ? 0 : QUICK_MS, ease: EASE }}
                  className="text-sm text-ink-secondary"
                >
                  {current.caption}
                </motion.p>
              </AnimatePresence>
            </div>

            {multiple ? (
              <div className="mt-2.5 flex gap-px overflow-x-auto bg-border-hairline [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {images.map((image, i) => (
                  <button
                    key={image.src}
                    type="button"
                    aria-pressed={i === active}
                    aria-label={`Screenshot ${i + 1}: ${image.caption}`}
                    onClick={() => goTo(i)}
                    className={`relative aspect-square w-12 shrink-0 bg-bg-canvas transition-opacity duration-200 ${
                      i === active ? "" : "opacity-55 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      sizes="48px"
                      className="object-cover object-top [filter:grayscale(1)]"
                    />
                    {i === active ? (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 ring-1 ring-inset ring-accent-primary"
                      />
                    ) : null}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </dialog>
    </>
  );
}

function PlateStage({
  image,
  title,
  index,
  total,
  reduce,
  direction,
  canDrag,
  onDragEnd,
  onOpen,
}: {
  image: ProjectImage;
  title: string;
  index: number;
  total: number;
  reduce: boolean;
  direction: number;
  canDrag: boolean;
  onDragEnd: (event: unknown, info: { offset: { x: number } }) => void;
  onOpen: () => void;
}) {
  const tall = image.height / image.width > 1.2;
  const dragged = useRef(false);

  return (
    <div
      className="group/plate relative bg-bg-canvas"
      onPointerDown={() => {
        dragged.current = false;
      }}
      onPointerMove={(event: ReactPointerEvent<HTMLDivElement>) => {
        if (event.buttons > 0) dragged.current = true;
      }}
    >
      <div className="relative flex h-60 w-full items-center justify-center sm:h-64">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border-hairline) 1px, transparent 1px), linear-gradient(to bottom, var(--border-hairline) 1px, transparent 1px)",
            backgroundSize: "var(--grid-cell) var(--grid-cell)",
            maskImage:
              "radial-gradient(120% 92% at 50% 42%, transparent 34%, black 100%)",
          }}
        />

        <motion.div
          drag={canDrag ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.14}
          dragMomentum={false}
          onDragEnd={onDragEnd}
          className={`absolute inset-0 flex items-center justify-center p-3 ${
            canDrag ? "cursor-grab active:cursor-grabbing" : ""
          }`}
        >
          <AnimatePresence mode="popLayout" custom={direction} initial={false}>
            <motion.div
              key={image.src}
              custom={direction}
              variants={slide}
              initial={reduce ? "center" : "enter"}
              animate="center"
              exit={reduce ? undefined : "exit"}
              transition={{ duration: reduce ? 0 : PLATE_MS, ease: EASE }}
              className="flex h-full w-full items-center justify-center"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 92vw"
                draggable={false}
                className={`pointer-events-none h-full w-auto max-w-full select-none object-contain [filter:grayscale(0.22)_saturate(0.95)] transition-[filter,transform] duration-[var(--motion-settle)] ease-out group-hover/plate:[filter:none] ${
                  tall
                    ? "drop-shadow-[var(--altitude-plate)]"
                    : ""
                }`}
              />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={() => {
              if (dragged.current) {
                dragged.current = false;
                return;
              }
              onOpen();
            }}
            aria-label={`Open plate ${index + 1} of ${total} for ${title}`}
            className="absolute inset-0 cursor-zoom-in"
          />
        </motion.div>

        <Corner className="left-2 top-2 border-l border-t" />
        <Corner className="right-2 top-2 border-r border-t" />
        <Corner className="bottom-2 left-2 border-b border-l" />
        <Corner className="bottom-2 right-2 border-b border-r" />

        <motion.span
          key={`${image.src}-caption`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0 : 0.3, ease: EASE, delay: 0.06 }}
          className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between gap-3 font-mono text-xs text-ink-secondary"
        >
          <span className="max-w-[75%] truncate bg-bg-canvas/95 px-1.5 py-0.5">
            {image.caption}
          </span>
          <span className="shrink-0 bg-bg-canvas/95 px-1.5 py-0.5 tabular-nums">
            {pad(index + 1)}
          </span>
        </motion.span>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover/plate:opacity-100"
        >
          <span className="border border-hairline bg-bg-canvas px-2.5 py-1 font-mono text-xs uppercase tracking-[0.14em] text-accent-ink">
            {canDrag ? "Open · drag to browse" : "Open plate"}
          </span>
        </span>
      </div>
    </div>
  );
}

function TickLedger({
  total,
  active,
  onSelect,
  title,
}: {
  total: number;
  active: number;
  onSelect: (index: number) => void;
  title: string;
}) {
  return (
    <div className="flex items-end gap-1 border-t border-hairline px-4 py-2">
      <span className="mr-2 font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary">
        Folio
      </span>
      <div className="flex items-end gap-1">
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Go to plate ${i + 1} of ${total} for ${title}`}
            aria-current={i === active ? "true" : undefined}
            className="group/tick flex h-4 items-end px-0.5"
          >
            <span
              className={`block w-px transition-all duration-300 ${
                i === active
                  ? "h-4 bg-accent-primary"
                  : "h-2 bg-border-hairline group-hover/tick:h-3 group-hover/tick:bg-ink-secondary/50"
              }`}
            />
          </button>
        ))}
      </div>
      <span className="ml-auto font-mono text-xs text-ink-secondary">
        drag or tap
      </span>
    </div>
  );
}

function Corner({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute h-2.5 w-2.5 border-ink-secondary/35 ${className}`}
    />
  );
}

function RailArrow({
  label,
  glyph,
  onClick,
}: {
  label: string;
  glyph: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="px-1.5 py-0.5 font-mono text-xs leading-none text-accent-primary transition-colors hover:bg-bg-surface hover:text-accent-ink"
    >
      {glyph}
    </button>
  );
}

function FloatingArrow({
  label,
  glyph,
  onClick,
  side,
}: {
  label: string;
  glyph: string;
  onClick: () => void;
  side: "left" | "right";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`absolute top-1/2 -translate-y-1/2 border border-hairline bg-bg-canvas p-2 font-mono text-lg leading-none text-accent-primary transition-colors hover:border-ink-secondary/40 hover:text-accent-ink ${
        side === "left" ? "left-3" : "right-3"
      }`}
    >
      {glyph}
    </button>
  );
}
