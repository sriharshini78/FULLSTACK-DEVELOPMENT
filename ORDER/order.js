const EventEmitter = require('events');
const fs = require('fs');

const tracker = new EventEmitter();
tracker.on('placed',    (o) => console.log(`Order ${o.id} placed: ${o.item}`));
tracker.on('prepared',  (o) => console.log(`Order ${o.id} is prepared`));
tracker.on('delivered', (o) => console.log(`Order ${o.id} delivered`));
tracker.on('error',     (e) => console.error('Error:', e.message));

// one error-first stage
function stage(name, order, delay, callback) {
  setTimeout(() => {
    if (!order.id || !order.item) return callback(new Error('Invalid order'));
    tracker.emit(name, order);
    callback(null, order);
  }, delay);
}

const placeOrder   = (o, cb) => stage('placed', o, 500, cb);
const prepareOrder = (o, cb) => stage('prepared', o, 1000, cb);
const deliverOrder = (o, cb) => stage('delivered', o, 1000, cb);

function processOrder(order, done) {
  placeOrder(order, (err) => {
    if (err) return done(err);
    prepareOrder(order, (err) => {
      if (err) return done(err);
      deliverOrder(order, done);
    });
  });
}

function queueDemo() {
  console.log('\n--- Event queue demo ---');
  fs.readFile(__filename, () => {   // schedule from inside an I/O callback
    setTimeout(() => console.log('4. setTimeout'), 0);
    setImmediate(() => console.log('3. setImmediate'));
    process.nextTick(() => console.log('2. process.nextTick'));
    console.log('1. synchronous code');
  });
}

processOrder({ id: 101, item: 'Biryani' }, (err) => {
  if (err) return tracker.emit('error', err);
  console.log('Order completed');

  processOrder({ id: 102 }, (err) => {  // invalid: no item
    if (err) tracker.emit('error', err);
    queueDemo();
  });
});
