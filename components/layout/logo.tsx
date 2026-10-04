type LogoProps = {
  className?: string;
};

export function Logo({ className = "" }: LogoProps) {
  return (
    <span
      className={`font-mono text-sm font-medium tracking-[0.12em] ${className}`}
      data-thu-logo
    >
      THU
    </span>
  );
}
