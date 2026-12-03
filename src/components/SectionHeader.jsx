function SectionHeader({ index, label, title, description, tone = "text-accent", className = "" }) {
  return (
    <div className={className}>
      <div className="flex items-center gap-3">
        <span className={`font-mono text-xs ${tone}`}>{index}</span>
        <span aria-hidden="true" className={`h-px w-8 bg-current opacity-40 ${tone}`} />
        <span className={`font-mono text-[11px] uppercase tracking-[0.22em] ${tone}`}>
          {label}
        </span>
      </div>

      <h2 className="mt-5 font-display text-[1.75rem] font-semibold leading-[1.15] tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-mute">{description}</p>
      )}
    </div>
  );
}

export default SectionHeader;
