      Fiber.new(blocking: true) { }.resume
      Fiber.current_scheduler.should == nil
