export async function startResearch(topic) {
  const response = await fetch("/api/research", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic }),
  });
  if (!response.ok) throw new Error(await response.text());
  return response.json();
}

export async function getResearchStatus(id) {
  const response = await fetch(`/api/research/${id}`);
  if (!response.ok) throw new Error("Unable to retrieve research status.");
  return response.json();
}
