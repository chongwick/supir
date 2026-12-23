    fiber = Fiber.new { Fiber.yield.should == :caller }
    fiber.resume
    fiber.resume :caller
