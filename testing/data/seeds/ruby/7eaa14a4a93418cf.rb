    ensure_executed = false

    fiber = Fiber.new do
      while true; Fiber.yield; end
    ensure
      ensure_executed = true
    end

    fiber.resume
    fiber.kill
    ensure_executed.should == true
