      fiber = Fiber.new(blocking: true) { raise "from the fiber" }
      -> { fiber.resume }.should.raise(RuntimeError)
      Fiber.current_scheduler.should == nil
