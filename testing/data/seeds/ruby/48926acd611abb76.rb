    fiber = Fiber.new { true; Fiber.yield; true }
    fiber.resume.should == nil
    fiber.resume
