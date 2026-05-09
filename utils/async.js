function fetchData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("hello");
    }, 300);
  });
}

module.exports = fetchData;