    fiber = Fiber.new { Fiber.yield }
    fiber.resume
    fiber.alive?.should == true
