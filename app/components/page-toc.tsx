export type TocItem = { id: string; label: string; children?: TocItem[] };

function TocLinks({ items }: { items: TocItem[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <a href={`#${item.id}`}>{item.label}</a>
          {item.children ? <TocLinks items={item.children} /> : null}
        </li>
      ))}
    </ul>
  );
}

export function PageToc({ items }: { items: TocItem[] }) {
  return (
    <nav aria-labelledby="page-toc-title" className="page-toc">
      <p className="kicker" id="page-toc-title">
        On this page
      </p>
      <TocLinks items={items} />
    </nav>
  );
}
