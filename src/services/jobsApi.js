const BASE_URL = "https://remotive.com/api/remote-jobs";

export async function getJobs({ search = "", category = "", limit = 20 } = {}) {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  if (category) params.set("category", category);
  params.set("limit", String(limit));

  const response = await fetch(`${BASE_URL}?${params}`);

  if (!response.ok) {
    throw new Error("Failed to fetch jobs");
  }

  return response.json();
}