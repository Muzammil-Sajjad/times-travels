const PATHS = {
  plane: "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z",
  bed: "M3 19v-8a2 2 0 012-2h14a2 2 0 012 2v8M3 15h18M3 19v1.500M21 19v1.500M7 9V6.500h4V9",
  palm: "M12 22V11M12 11C9.500 6 5 6 3 9c3-.8 6 0 9 2M12 11c2.500-5 7-5 9-2-3-.8-6 0-9 2M12 11c-1-3.500 0-6 2-8-3 0-4 3-2 8",
  city: "M4 21V9h6v12M14 21V3h6v18M2 21h20M7 13h.01M7 17h.01M17 7h.01M17 11h.01M17 15h.01",
  users: "M17 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M10 11a4 4 0 100-8 4 4 0 000 8zM21 21v-2a4 4 0 00-3-3.900M16 3.100a4 4 0 010 7.800",
  star: "M12 2l3 7 7 .6-5.300 4.700 1.600 7.200L12 17.800l-6.300 3.700 1.600-7.200L2 9.600 9 9z",
  phone: "M22 16.900v3a2 2 0 01-2.200 2 19.800 19.800 0 01-8.600-3.100 19.500 19.500 0 01-6-6A19.800 19.800 0 012.100 4.200 2 2 0 014.100 2h3a2 2 0 012 1.700c.1 1 .4 1.900.7 2.800a2 2 0 01-.5 2.100L8.100 9.900a16 16 0 006 6l1.300-1.300a2 2 0 012.100-.4c.9.300 1.800.6 2.800.7a2 2 0 011.700 2z",
  mail: "M4 4h16v16H4zM4 6l8 7 8-7",
  chat: "M21 11.500a8.400 8.400 0 01-9 8.400 8.500 8.500 0 01-3.800-.9L3 21l1.900-5.200A8.400 8.400 0 1121 11.500z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  close: "M18 6L6 18M6 6l12 12",
  check: "M5 12.500l4.500 4.500L19 7",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  compass: "M12 22a10 10 0 100-20 10 10 0 000 20zM16 8l-2 6-6 2 2-6z",
};

export default function Icon({ name, size = 22, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.800"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={PATHS[name] || PATHS.compass} />
    </svg>
  );
}
