CREATE TABLE IF NOT EXISTS favorites (
  id SERIAL PRIMARY KEY,
  number INTEGER,
  originalTitle VARCHAR(255),
  releaseDate VARCHAR(100),
  pages INTEGER,
  description TEXT,
  cover TEXT
);
