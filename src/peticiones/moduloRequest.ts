import request from "request";

const url =
  "http://api.weatherstack.com/current?access_key=36fb90ec034dd060bc5ae26d6b8a179c&query=28.48,-16.31&units=m";

request({ url: url, json: true }, (error: Error, response) => {
  if (error) {
    console.log(error);
  } else {
    console.log(response.body.location);
  }
});