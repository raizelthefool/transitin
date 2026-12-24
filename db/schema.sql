DROP TABLE IF EXISTS halte;
CREATE TABLE halte (
  id SERIAL PRIMARY KEY,
  koridor INT NOT NULL,
  arah TEXT NOT NULL,
  urutan INT NOT NULL,
  nama TEXT NOT NULL,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  catatan TEXT,
  UNIQUE (koridor, arah, urutan)
);
