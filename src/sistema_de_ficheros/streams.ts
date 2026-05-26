import {createReadStream, createWriteStream} from 'fs';

const inputStream = createReadStream('src/sistema_de_ficheros/helloworld.txt');

inputStream.on('data', (piece) => {
  process.stdout.write(piece);
});

inputStream.on('error', (err) => {
  process.stderr.write(err.message);
});

const outputStream = createWriteStream('src/sistema_de_ficheros/output.txt');

outputStream.write('Hola ');
outputStream.write('mundo\n');

outputStream.end();