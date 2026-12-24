/** Asks the server for a signed PayFast order, then sends the browser there. */
export async function startPayment(
  body: unknown,
  beforeLeaving?: (orderId: string) => void
): Promise<void> {
  const res = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error ?? "Could not start checkout.");
  beforeLeaving?.(data.orderId);

  const form = document.createElement("form");
  form.method = "POST";
  form.action = data.action;
  for (const [name, value] of Object.entries(data.fields as Record<string, string>)) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.appendChild(input);
  }
  document.body.appendChild(form);
  form.submit();
}
