    h = {}
    20.times { |i| h[i] = i }
    fiber = Fiber.new { h.each { Fiber.yield } }
    obj = Object.new
    obj.define_singleton_method(:to_hash) { fiber.resume; {a: 1} }
    assert_raise(RuntimeError) { h.replace(obj) }
    fiber.resume
    assert_equal(20, h.size)
