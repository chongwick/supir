      seen = nil
      Fiber.new(blocking: false) { Fiber.blocking { seen = Fiber.current_scheduler } }.resume
      seen.should == nil
