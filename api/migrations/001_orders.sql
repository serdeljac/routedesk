CREATE TABLE orders (
  id            int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_name text NOT NULL,
  phone         text,
  address       text NOT NULL,
  lat           double precision NOT NULL CHECK (lat BETWEEN -90 AND 90),
  lng           double precision NOT NULL CHECK (lng BETWEEN -180 AND 180),
  window_start  timestamptz NOT NULL,
  window_end    timestamptz NOT NULL,
  notes         text,
  status        text NOT NULL DEFAULT 'pending'
                CHECK (status IN ('pending', 'scheduled', 'out_for_delivery', 'delivered', 'failed')),
  created_at    timestamptz NOT NULL DEFAULT now(),
  CHECK (window_end > window_start)
);

CREATE TABLE status_events (
  id          int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  order_id    int NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  from_status text,
  to_status   text NOT NULL,
  reason      text,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX status_events_order_id_idx ON status_events (order_id);