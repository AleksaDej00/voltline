export default function Rating({ value }: { value: number }) {
  const full = Math.round(value);
  return (
    <span className="rating" aria-label={`Rated ${value} out of 5`}>
      {"★".repeat(full)}{"☆".repeat(5 - full)} <small>{value.toFixed(1)}</small>
    </span>
  );
}
