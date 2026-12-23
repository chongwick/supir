    fiber = Fiber.new { true; Fiber.yield :glark; true }
    fiber.resume.should == :glark
    fiber.resume
