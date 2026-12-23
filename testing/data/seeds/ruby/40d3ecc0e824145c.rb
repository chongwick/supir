    fiber = Fiber.new { true }
    fiber.alive?.should == true
