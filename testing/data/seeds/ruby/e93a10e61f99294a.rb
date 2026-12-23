    fiber = Fiber.new { Fiber.yield }
    fiber.resume

    fiber.kill.should.equal?(fiber)
    fiber.kill.should == false
