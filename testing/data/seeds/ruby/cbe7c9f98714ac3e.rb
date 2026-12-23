    e = Enumerator.new {|y| Fiber.yield 7; y << 1 }
    assert_equal(7, e.peek_values)
    assert_equal(7, e.peek)
    assert_equal(7, e.next_values)
    assert_equal(1, e.next)
    assert_raise(StopIteration) { e.next }
