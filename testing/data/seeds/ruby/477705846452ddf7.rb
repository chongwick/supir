    [0, 20].each do |n|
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
      h = Hash.new(capacity: n)
      h[key] = 0
      n.times { |i| h[i] = i }
      visited = []
      fiber = Fiber.new { h.each_key { |k| visited << k; Fiber.yield } }
      resuming = true
      assert_raise(RuntimeError) { h.rehash }
      fiber.resume while fiber.alive?
      assert_equal([key, *0...n], visited)
    end
