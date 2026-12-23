    states = []

    fiber = Fiber.new do
      Fiber.yield
    ensure
      states << Fiber.current.equal?(fiber) << fiber.alive?
    end

    fiber.resume
    fiber.kill
    states.should == [true, true]
