// test_run.js
const { syncDb, createProduct, createOrder, addReview, listProducts } = require('./examples/monolith_helpers');

async function main() {
  await syncDb({ force: true });

  const p = await createProduct({ name: 'Widget', description: 'A test widget', price: 9.99, stock_qty: 10 });
  console.log('Created product', p);

  const r = await addReview({ productId: p.id, userId: 1001, rating: 5, comment: 'Great!' });
  console.log('Added review', r);

  const res = await createOrder({ productId: p.id, quantity: 3 });
  console.log('Order result', res);

  console.log('Products now:', await listProducts());
}

main().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
