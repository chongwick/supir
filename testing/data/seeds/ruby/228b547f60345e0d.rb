    fiber = Fiber.new { true }
    fiber.resume
    -> { fiber.resume }.should.raise(FiberError)
    fiber.alive?.should == false
    -> { fiber.resume }.should.raise(FiberError)
    fiber.alive?.should == false
    fiber.alive?.should == false
