-- 1. How many orders are in each status?
SELECT status, count(*) AS orders
FROM orders
GROUP BY status
ORDER BY orders DESC;

-- 2. Which orders have a window that starts today, Vancouver time?
SELECT id, customer_name, window_start AT TIME ZONE 'America/Vancouver' AS starts_at
FROM orders
WHERE (window_start AT TIME ZONE 'America/Vancouver')::date
    = (now() AT TIME ZONE 'America/Vancouver')::date
ORDER BY window_start;

-- 3. The five earliest windows tomorrow, with the customer name and address
SELECT customer_name, address, window_start AT TIME ZONE 'America/Vancouver' AS starts_at
FROM orders
WHERE (window_start AT TIME ZONE 'America/Vancouver')::date
    = (now() AT TIME ZONE 'America/Vancouver')::date + 1
ORDER BY window_start
LIMIT 5;

-- 4. Orders inside a box around Burnaby
SELECT id, customer_name, address, lat, lng
FROM orders
WHERE lat BETWEEN 49.20 AND 49.26
  AND lng BETWEEN -123.03 AND -122.95;

-- 5. How many orders start in each window, tomorrow only?
SELECT extract(hour FROM window_start AT TIME ZONE 'America/Vancouver') AS start_hour,
       count(*) AS orders
FROM orders
WHERE (window_start AT TIME ZONE 'America/Vancouver')::date
    = (now() AT TIME ZONE 'America/Vancouver')::date + 1
GROUP BY start_hour
ORDER BY start_hour;

-- 6a. Move order 1 to scheduled and record it, in one transaction
BEGIN;
UPDATE orders SET status = 'scheduled' WHERE id = 1;
INSERT INTO status_events (order_id, from_status, to_status) VALUES (1, 'pending', 'scheduled');
COMMIT;

-- 6b. The same for order 2, but cancelled with ROLLBACK
BEGIN;
UPDATE orders SET status = 'scheduled' WHERE id = 2;
INSERT INTO status_events (order_id, from_status, to_status) VALUES (2, 'pending', 'scheduled');
ROLLBACK;

-- 6c. Check: order 1 is scheduled, order 2 is still pending, and there is one event
SELECT id, status FROM orders WHERE id IN (1, 2) ORDER BY id;
SELECT order_id, from_status, to_status FROM status_events;

-- 7. Statuses with more than 5 orders (WHERE filters rows, HAVING filters groups)
SELECT status, count(*) AS orders
FROM orders
GROUP BY status
HAVING count(*) > 5;