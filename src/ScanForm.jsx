fetch(`${import.meta.env.VITE_API_BASE_URL}/scan`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    domain,
    tier,
    email
  })
})
  .then(res => res.json())
  .then(data => console.log(data));
