interface QuoteBlockProps {
  children: React.ReactNode;
  author?: string;
}

export default function QuoteBlock({ children, author }: QuoteBlockProps) {
  return (
    <blockquote className="my-12 px-8 py-6 bg-gradient-to-r from-accent/10 to-primary/5 border-l-4 border-primary rounded-r-lg">
      <div className="font-serif text-2xl md:text-3xl italic text-foreground leading-relaxed" data-testid="text-quote">
        {children}
      </div>
      {author && (
        <div className="mt-4 text-muted-foreground" data-testid="text-quote-author">
          — {author}
        </div>
      )}
    </blockquote>
  );
}
