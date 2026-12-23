      fiber = Fiber.new(blocking: true) { Fiber.yield }
      fiber.resume
      fiber.kill
      Fiber.current_scheduler.should == nil
