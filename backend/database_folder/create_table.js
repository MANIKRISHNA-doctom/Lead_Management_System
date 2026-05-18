import pool from "./db.js";

const createTable = async () => {
  try {

    // Create ENUM for source
    await pool.query(`
      DO $$ 
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM pg_type WHERE typname = 'lead_source'
        ) THEN
          CREATE TYPE lead_source AS ENUM (
            'Call',
            'WhatsApp',
            'Field'
          );
        END IF;
      END
      $$;
    `);

    // Create ENUM for status
    await pool.query(`
      DO $$ 
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM pg_type WHERE typname = 'lead_status'
        ) THEN
          CREATE TYPE lead_status AS ENUM (
            'Interested',
            'Not Interested',
            'Converted'
          );
        END IF;
      END
      $$;
    `);

    // Create leads table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS leads (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        phone VARCHAR(15) NOT NULL,
        source lead_source NOT NULL,
        status lead_status DEFAULT 'Interested',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log('Leads table created successfully');

    process.exit();

  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
};

createTable();