    fiber = Fiber.new{}

    fiber.alive?.should == true

    fiber.kill
    fiber.alive?.should == false
