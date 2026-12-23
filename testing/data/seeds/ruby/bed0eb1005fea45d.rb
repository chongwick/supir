    fiber = Fiber.new { fiber.alive?.should == true }
    fiber.resume
