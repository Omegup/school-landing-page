export interface Capture {
  src: string;
  width: number;
  height: number;
  preview: string;
}

// The build turns every screenshot into a light WebP and a tiny inlined preview.
const images = import.meta.glob<Omit<Capture, "preview">>(
  "../assets/screens/**/*.{jpg,png}",
  {
    eager: true,
    import: "default",
    query: "?format=webp&quality=82&as=meta:src;width;height",
  },
);
const previews = import.meta.glob<string>("../assets/screens/**/*.{jpg,png}", {
  eager: true,
  import: "default",
  query: "?w=24&format=webp&inline",
});

export function capture(path: string): Capture {
  const file = "../assets/screens" + path;
  if (!images[file] || !previews[file]) throw new Error("No capture " + path);
  return { ...images[file], preview: previews[file] };
}
