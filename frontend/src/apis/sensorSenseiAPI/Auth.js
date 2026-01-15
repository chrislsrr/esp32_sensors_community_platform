const isAuth = async (token) => {
  const response = await fetch(`${process.env.BASE_URL}/auth`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  return data;
};

const loginEmailPassword = async (email, password) => {
  // console.log("HERE", JSON.stringify(...{ email, password }));
  const response = await fetch(`${process.env.BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json();
  return data.token ?? "";
};

const register = async (username, email, password) => {
  const response = await fetch(`${process.env.BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, email, password }),
  });
  const data = await response.json();
  return data;
};

export { isAuth, loginEmailPassword, register };