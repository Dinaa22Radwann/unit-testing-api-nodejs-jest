const fetchData = require("../utils/async");

test("async function returns data", async () => {
  const result = await fetchData();
  expect(result).toBe("hello");
});