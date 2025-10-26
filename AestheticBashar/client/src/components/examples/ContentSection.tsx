import ContentSection from '../ContentSection';

export default function ContentSectionExample() {
  return (
    <ContentSection id="example" title="Example Content Section">
      <p className="text-foreground leading-relaxed mb-4">
        This is an example of a content section with beautiful typography and spacing.
      </p>
      <p className="text-foreground leading-relaxed">
        The section automatically handles proper spacing and styling for long-form content.
      </p>
    </ContentSection>
  );
}
