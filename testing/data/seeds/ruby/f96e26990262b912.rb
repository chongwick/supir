    fiber = Fiber.new {}
    fiber.resume
    fiber.should.instance_of?(Fiber)
