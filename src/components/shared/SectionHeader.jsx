function SectionHeader({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="max-w-2xl">
        {eyebrow && <p className="text-sm font-bold uppercase tracking-[0.28em] text-brand-cobalt">{eyebrow}</p>}
        <h2 className="mt-3 font-display text-3xl font-bold text-brand-ink sm:text-4xl">{title}</h2>
        {description && <p className="mt-3 text-base text-slate-600">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export default SectionHeader;
