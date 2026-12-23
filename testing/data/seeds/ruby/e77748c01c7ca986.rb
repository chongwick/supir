    fiber = Fiber.new do
      while true; Fiber.yield; end
    ensure
      while true; Fiber.yield; end
    end

    fiber.kill
    fiber.alive?.should == false
