const paths = {
  occasions: "M12 3l2.3 5.6L20 11l-5.7 2.4L12 19l-2.3-5.6L4 11l5.7-2.4zM19 17v4M17 19h4",
  hire: "M7 3v10h10V3M7 8h10M6 13h12v3H6zM7 16v5M17 16v5",
  packages: "M4 4h8l8 8-8 8-8-8zM8.5 8.5h.01",
  book: "M5 5h14v15H5zM5 10h14M9 3v4M15 3v4M9 15l2 2 4-4",
  phone: "M6 3h3l2 5-2.5 1.8a12 12 0 0 0 5.7 5.7L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z",
  chat: "M4 20l1.3-4.2A8 8 0 1 1 8.4 19zM9 10.5h6M9 13.5h4",
  camera: "M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7M16.5 7.5h.01",
  pause: "M9 6v12M15 6v12",
  play: "M8 5l11 7-11 7z",
};
export default function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" strokeLinecap="round">
      <path d={paths[name]} />
    </svg>
  );
}
