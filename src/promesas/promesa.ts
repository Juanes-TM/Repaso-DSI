const myPromise = new Promise<string>((resolve) => {
  setTimeout(() => {
    resolve("This is a successful response");
  }, 1000);
});

myPromise
  .then((result) => {
    console.log("Success:", result);
  })
  .catch((error) => {
    console.log("Error:", error);
  });


const myPromise2 = new Promise<string>((resolve, reject) => {
  setTimeout(() => {
    reject("This is an error");
  }, 1000);
});

myPromise2
  .then((result) => {
    console.log("Success:", result);
  })
  .catch((error) => {
    console.log("Error:", error);
  });