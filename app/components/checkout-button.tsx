export function CheckoutButton({ label, className }: { label: string; className: string }) {
  return (
    <form action="/api/billing/checkout" method="post">
      <button className={className} type="submit">
        {label}
      </button>
    </form>
  );
}
