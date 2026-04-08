export default function Logo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Blue section representing the top part of the SD logo */}
      <path d="M 20 60 L 20 20 L 70 20 C 85 20, 95 30, 95 45 L 95 50 L 70 25 L 40 25 L 40 45 L 60 65 Z" fill="#2563eb" />
      {/* Bottom section representing the black part of the SD logo */}
      <path d="M 80 40 L 80 80 L 30 80 C 15 80, 5 70, 5 55 L 5 50 L 30 75 L 60 75 L 60 55 L 40 35 Z" fill="currentColor" />
    </svg>
  );
}
