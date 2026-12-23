    fiber = Fiber.new{while true; Fiber.yield; end}
    fiber.resume

    fiber.alive?.should == true

    fiber.kill
    fiber.alive?.should == false
