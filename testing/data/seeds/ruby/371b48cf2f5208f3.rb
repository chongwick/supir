    [2, 20].each do |n|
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
      h = {}
      n.times { |i| h[i] = i }
      fiber = Fiber.new { h.transform_values! { |v| Fiber.yield; v + 1 } }
      resuming = true
      assert_raise(RuntimeError) { h[key] = 0 }
      fiber.resume while fiber.alive?
      assert_equal((0...n).to_h { [it, it + 1] }, h)
    end
