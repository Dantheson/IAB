import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const sections = [
  { id: "introduction", label: "Introduction" },
  { id: "five-laws", label: "The 5 Basic Laws" },
  { id: "formula", label: "The Formula" },
  { id: "free-will", label: "Free Will Entity" },
  { id: "vibrations", label: "Vibrations & Frequencies" },
  { id: "receiving", label: "Receiving Reality" },
  { id: "beliefs", label: "Beliefs & Feelings" },
  { id: "excitement", label: "Follow Your Excitement" },
];

export default function TableOfContents() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -80% 0px" }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <>
      <Button
        onClick={() => setIsOpen(!isOpen)}
        size="icon"
        variant="outline"
        className="fixed top-6 right-6 z-50 md:hidden"
        data-testid="button-menu-toggle"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      <nav
        className={cn(
          "fixed top-0 right-0 h-screen w-80 bg-background/95 backdrop-blur-lg border-l border-border z-40 transition-transform duration-300 overflow-y-auto",
          "md:translate-x-0",
          isOpen ? "translate-x-0" : "translate-x-full md:translate-x-0"
        )}
        data-testid="nav-table-of-contents"
      >
        <div className="p-8">
          <h3 className="font-serif text-2xl font-bold mb-6 text-primary">Contents</h3>
          <ul className="space-y-2">
            {sections.map((section) => (
              <li key={section.id}>
                <button
                  onClick={() => scrollToSection(section.id)}
                  className={cn(
                    "w-full text-left px-4 py-2 rounded-md transition-colors hover-elevate",
                    activeSection === section.id
                      ? "bg-primary/10 text-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                  data-testid={`link-toc-${section.id}`}
                >
                  {section.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {isOpen && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
