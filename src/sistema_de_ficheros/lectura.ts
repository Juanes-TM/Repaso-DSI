import {readFile} from 'fs';

readFile('src/sistema_de_ficheros/helloworld.txt', (err, data) => {
  if (err) {
    console.log('There must be a problem...');
  } else {
    console.log(data.toString());
  }
});

readFile('what.txt', (err, data) => {
  if (err) {
    console.log('There must be a problem...');
  } else {
    console.log(data.toString());
  }
});