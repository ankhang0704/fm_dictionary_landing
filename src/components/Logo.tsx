/** A small room sign reading "FM", then the rest of the name. */
export function Logo({ onBlue = false }: { onBlue?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap text-[1.375rem] font-black leading-none tracking-tight">
      <span className={`rounded-lg p-[3px] ${onBlue ? "bg-white text-sign" : "bg-sign text-white"}`}>
        <span className="block rounded-[5px] border-[1.5px] border-current px-2 pb-1 pt-1.5">FM</span>
      </span>{" "}
      <span className="pt-0.5">Dictionary</span>
    </span>
  );
}
