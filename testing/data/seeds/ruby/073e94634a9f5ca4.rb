    step = 0
    fiber = Fiber.new { step = 1; Fiber.yield; step = 2; Fiber.yield; step = 3 }
    fiber.resume
    step.should == 1
    fiber.resume
    step.should == 2
