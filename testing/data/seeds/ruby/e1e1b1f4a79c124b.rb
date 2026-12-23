    fiber = Fiber.new do
      Fiber.current.kill
    end

    fiber.alive?.should == true

    fiber.resume
    fiber.alive?.should == false
