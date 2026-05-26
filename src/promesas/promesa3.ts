const concatenate = (firstString: string, secondString: string) => {
  return new Promise<string>((resolve, reject) => {
    setTimeout(() => {
      if (firstString.length === 0 || secondString.length === 0) {
        reject("Any of both arguments can be an empty string");
      } else {
        resolve(firstString + secondString);
      }
    }, 1000);
  });
};

concatenate("Hello ", "World! ")
  .then((myString) => {
    return concatenate(myString, "I am Eduardo. ");
  })
  .then((myString2) => {
    return concatenate(myString2, "This is DSI.");
  })
  .then((myString3) => {
    console.log(myString3);
  })
  .catch((error) => {
    console.log(error);
  });