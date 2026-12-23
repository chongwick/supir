    other = Fiber.new { :other }

    fiber = Fiber.new do
      Fiber.yield
    ensure
      other.transfer
    end

    fiber.resume
    fiber.kill
    fiber.alive?.should == false
    other.alive?.should == false
