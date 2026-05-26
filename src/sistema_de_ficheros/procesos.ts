import {watchFile} from 'fs';
import {spawn} from 'child_process';


watchFile('src/sistema_de_ficheros/helloworld.txt', (curr, prev) => {
  console.log(`File was ${prev.size} bytes before it was modified.`);
  console.log(`Now file is ${curr.size} bytes.`);

  const cat = spawn('cat', ['-n', 'src/sistema_de_ficheros/helloworld.txt']);
  cat.stdout.pipe(process.stdout);
});