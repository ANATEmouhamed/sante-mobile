const API_URL = "http://localhost:3000/api";

export const login = async (email: string, password: string) => {
  const res = await fetch (`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-type": "application/json"},
    body: JSON.stringify({ email, password

    })
  });
  return res.json()
}

export const getPaiements = async () => {
  const res = await fetch (`${API_URL}/paiements`);
  return res.json()
}
