try {
  JSON.parse("{ not json");
} catch (e) {
  if (e instanceof Error) {
    console.log("Bad JSON:", e.name);
  }
}
