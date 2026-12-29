export default async function handler(req, res) {
  try {
    const nickname = "jdareyy";

    const response = await fetch(
      `https://www.faceit.com/api/users/v1/nicknames/${nickname}`,
      {
        headers: {
          Accept: "application/json"
        }
      }
    );

    if (!response.ok) {
      return res.status(response.status).json({ error: "FACEIT upstream error" });
    }

    const data = await response.json();

    res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=120");
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: "FACEIT fetch failed" });
  }
}