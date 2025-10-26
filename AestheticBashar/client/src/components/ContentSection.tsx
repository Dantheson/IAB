interface ContentSectionProps {
  id?: string;
  title: string;
  children: React.ReactNode;
}

export default function ContentSection({ id, title, children }: ContentSectionProps) {
  return (
    <section id={id} className="py-16 px-6 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-center" data-testid={`text-section-${id}-title`}>
          {title}
        </h2>
        <div className="prose prose-lg max-w-none">
          {children}
        </div>
      </div>
    </section>
  );
}
