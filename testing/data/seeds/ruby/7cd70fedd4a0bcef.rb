    [0, 20].each do |n|
      fiber = nil
      resuming = false
      elem = Object.new
      elem.define_singleton_method(:hash) do
        if resuming
          resuming = false
          fiber.resume
        end
        0
      end
      set = Set[elem, *0...n]
      set.reset
      visited = []
      fiber = Fiber.new { set.each { |e| visited << e; Fiber.yield } }
      resuming = true
      assert_raise(RuntimeError) { set.reset }
      fiber.resume while fiber.alive?
      assert_equal([elem, *0...n], visited)
    end
