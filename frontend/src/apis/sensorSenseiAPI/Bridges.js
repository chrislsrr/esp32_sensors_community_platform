const getAllBridges = async () => {
  const response = await fetch(`${process.env.BASE_URL}/sensor-device`);
  const data = await response.json();
  return data;
};

const getOneBridge = async (id) => {
  const response = await fetch(`${process.env.BASE_URL}/sensor-device/${id}`);
  const data = await response.json();
  return data;
};

const createBridge = async (token, body) => {
  const response = await fetch(`${process.env.BASE_URL}/sensor-device`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  return data;
};

const updateBridge = async (token, id, body) => {
  const response = await fetch(`${process.env.BASE_URL}/sensor-device/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  return data;
};

export {
  getAllBridges,
  getOneBridge,
  createBridge,
  updateBridge,
}
