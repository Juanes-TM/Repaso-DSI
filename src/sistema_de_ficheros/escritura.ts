import {writeFile} from 'fs';

writeFile('src/sistema_de_ficheros/helloworld.txt', 'Hello World!', () => {
  console.log('File helloworld.txt has just been created');
});