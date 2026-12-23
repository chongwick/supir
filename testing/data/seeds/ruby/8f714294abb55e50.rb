    fiber = Fiber.new { Fiber.yield }
    fiber.resume

    fiber.kill
    fiber.kill
    fiber.alive?.should == false
