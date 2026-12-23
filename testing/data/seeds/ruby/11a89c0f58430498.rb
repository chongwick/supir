    fiber = Fiber.new { Fiber.yield :first; :second }
    fiber.resume.should == :first
    fiber.resume.should == :second
