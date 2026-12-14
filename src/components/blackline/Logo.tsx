// Versão horizontal do brandbook: glifo do polvo + "BL | BLACK LINE".
export function Logo({
  className = "",
  size = "sm",
}: {
  className?: string;
  size?: "sm" | "lg";
}) {
  const lg = size === "lg";
  return (
    <div className={`flex items-center ${lg ? "gap-4" : "gap-3"} ${className}`}>
      <img
        src="/logo-polvo.png"
        alt=""
        aria-hidden="true"
        width={lg ? 56 : 36}
        height={lg ? 65 : 42}
        className={lg ? "h-[65px] w-auto" : "h-[42px] w-auto"}
      />
      <div className="flex items-center gap-2" aria-label="BL Black Line">
        <span
          className={`font-display font-extrabold tracking-tight text-foreground ${
            lg ? "text-2xl" : "text-lg"
          }`}
        >
          BL
        </span>
        <span className={`block w-[2px] bg-foreground ${lg ? "h-7" : "h-5"}`} />
        <span
          className={`font-display font-extrabold tracking-tight text-foreground ${
            lg ? "text-xl" : "text-base"
          }`}
        >
          BLACK LINE
        </span>
      </div>
    </div>
  );
}
