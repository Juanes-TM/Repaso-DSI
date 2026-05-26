import { connect } from 'net';
import { MessageEventEmitterClient } from './eventEmitter.js';

const client =
  new MessageEventEmitterClient(
    connect({ port: 60300 })
  );

client.on('message', (message) => {
  console.log(message);
});