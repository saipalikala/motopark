const API = "http://localhost:5000/api";

export async function loginAdmin(email, password) {

  try {

    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Login failed");
    }

    return data;

  } catch (error) {
    throw new Error("Unable to connect to server");
  }

}