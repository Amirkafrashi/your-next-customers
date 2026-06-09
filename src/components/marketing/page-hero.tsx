interface PageHeroProps {
  title: string;
  description: string;
  badge?: string;
}

export function PageHero({ title, description, badge }: PageHeroProps) {
  return (
    <section className="pt-16 pb-12 bg-gradient-to-b from-indigo-50/50 to-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {badge && (
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-4">
            {badge}
          </span>
        )}
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">{title}</h1>
        <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">{description}</p>
      </div>
    </section>
  );
}
