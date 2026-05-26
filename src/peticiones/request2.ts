import request from 'request';

const location = process.argv[2];

const url = `http://api.weatherstack.com/current?access_key=36fb90ec034dd060bc5ae26d6b8a179&query=${location}&units=m`;

request({ url: url, json: true }, (error: Error, response) => {
  if (error) {
    console.log(`Weatherstack API is not available: ${error.message}`);
  } else if (response.body.error) {
    console.log(`Weatherstack API error: ${response.body.error.type}`);
  } else {
    console.log(response.body);
  }
});