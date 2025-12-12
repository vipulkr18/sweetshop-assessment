const db = require('./db');
async function migrate(){
  await db.schema.hasTable('users').then(async exists=>{
    if(!exists){
      await db.schema.createTable('users', t=>{
        t.increments('id').primary();
        t.string('name');
        t.string('email').unique();
        t.string('password');
        t.boolean('is_admin').defaultTo(false);
      });
      console.log('users table created');
    }
  });
  await db.schema.hasTable('sweets').then(async exists=>{
    if(!exists){
      await db.schema.createTable('sweets', t=>{
        t.increments('id').primary();
        t.string('name');
        t.string('category');
        t.float('price');
        t.integer('quantity').defaultTo(0);
      });
      console.log('sweets table created');
    }
  });
  process.exit(0);
}
migrate();