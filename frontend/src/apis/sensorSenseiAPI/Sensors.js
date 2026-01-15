const getSensorData = async (bridgeId, type) => {
  const response = await fetch(`${process.env.BASE_URL}/sensor/${bridgeId}/data?type=${type}`);
  const data = await response.json();
  return data;
};

export { getSensorData };