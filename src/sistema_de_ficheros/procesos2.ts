import {spawn, exec} from 'child_process';

const grep = spawn('grep', ['-rl', 'hello', 'src/']);

grep.stdout.on('data', (data) => {
  console.log(data.toString());
});

const wc = exec('wc src/sistema_de_ficheros/helloworld.txt');
if (wc.stdout !== null) { 
  wc.stdout.on('data', (data) => {
    console.log(data.toString());
  });
}
