interface IconProps {
  name: string;
  filled?: boolean;
  className?: string;
}

function Icon({ name, filled = false, className = '' }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={
        filled
          ? { fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" }
          : undefined
      }
      aria-hidden="true"
    >
      {name}
    </span>
  );
}

export default Icon;
