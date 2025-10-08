import Breadcrumbs from '../Breadcrumbs';

export default function BreadcrumbsExample() {
  return (
    <div className="p-6">
      <Breadcrumbs
        items={[
          { label: "Introduction to AI", href: "/session/session-1" },
          { label: "What is AI?" }
        ]}
      />
    </div>
  );
}
