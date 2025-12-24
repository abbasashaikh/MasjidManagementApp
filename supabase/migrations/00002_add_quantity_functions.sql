-- Function to decrement book quantity
CREATE OR REPLACE FUNCTION decrement_book_quantity(book_id UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE books
  SET available_quantity = GREATEST(available_quantity - 1, 0)
  WHERE id = book_id;
END;
$$ LANGUAGE plpgsql;

-- Function to increment book quantity
CREATE OR REPLACE FUNCTION increment_book_quantity(book_id UUID)
RETURNS VOID AS $$
BEGIN
  UPDATE books
  SET available_quantity = LEAST(available_quantity + 1, total_quantity)
  WHERE id = book_id;
END;
$$ LANGUAGE plpgsql;