    invoked = false
    fiber = Fiber.new { invoked = true }
    invoked.should == false
    fiber.resume
