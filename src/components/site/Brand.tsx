const logo = { url: "/images/brand/seashore-logo.png" };
export function Brand({ large = false }: { large?: boolean }) {
  return (
    <img
      src={logo.url}
      alt="Seashore Beach Resort"
      className={`${large ? "h-32 w-40" : "h-16 w-24"} rounded-xl bg-card p-1.5 object-contain`}
    />
  );
}
