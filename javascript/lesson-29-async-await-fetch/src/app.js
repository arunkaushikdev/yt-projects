import "./server.js";
const URL = "http://localhost:3456";
try {
  const response = await fetch(URL + "/users/9");
  if (!response.ok) throw new Error("HTTP " + response.status);
  console.log(await response.json());
} catch (error) {
  console.log("Failed:", error.message);
}
