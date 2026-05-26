import { get } from "request";

function getNumber(): Promise<number> {
  return new Promise<number>((resolve) => {
    setTimeout(() => {
      resolve(42);
    }, 1000);
  });
}

const x = getNumber()

x
  .then((result) => {
    console.log("Success:", result);
  })