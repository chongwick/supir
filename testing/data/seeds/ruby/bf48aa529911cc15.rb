    fiber = nil
    resuming = false
    key = Object.new
    key.define_singleton_method(:hash) do
      if resuming
        resuming = false
        fiber.resume
      end
      0
    end
    h = {key => 0, 1 => 1, 2 => 2, 3 => 3, 4 => 4, 5 => 5, 6 => 6, 7 => 7}
    fiber = Fiber.new { h.transform_values! { |v| Fiber.yield; v + 1 } }
    resuming = true
    begin
      h[:new] = 0
    rescue RuntimeError
    end
    resuming = false
    fiber.resume while fiber.alive?
    expected = {key => 1, 1 => 2, 2 => 3, 3 => 4, 4 => 5, 5 => 6, 6 => 7, 7 => 8}
    expected[:new] = 1 if h.key?(:new)
    assert_equal(expected, h)
