import TableOfContents from '../TableOfContents';

export default function TableOfContentsExample() {
  return (
    <div className="relative h-screen">
      <TableOfContents />
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Page Content</h1>
        <p>The table of contents is fixed on the right side of the screen.</p>
      </div>
    </div>
  );
}
