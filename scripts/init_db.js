const { Client } = require("pg");
require('dotenv').config();

const DB_PORT = process.env.DB_PORT;
const DB_USER_ROLE = process.env.DB_USER_ROLE;
const DB_HOST = process.env.DB_HOST;
const DB_PASSWORD = process.env.DB_PASSWORD;
const DB_NAME = process.env.DB_NAME;

const SQL = `
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR ( 255 ),
  description TEXT
);

CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR ( 255 ),
  description TEXT,
  price NUMERIC ( 8 , 2 ),
  category_id INTEGER,

  CONSTRAINT fk_category 
    FOREIGN KEY (category_id) 
    REFERENCES categories (id)
);`;

/* const insertSQL = `INSERT INTO messages (username, text, timestamp) 
VALUES
  ('Bryan','Hi',$1),
  ('Thor','There',$2),
  ('Pilly','General',$3),
  ('Baba','Kenobi',$4);
`; */

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: `postgresql://${DB_USER_ROLE}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}`,
  });
  await client.connect();
  await client.query(SQL);
  //await client.query(insertSQL, [now, now, now, now]);
  await client.end();
  console.log("done");
}

main();
