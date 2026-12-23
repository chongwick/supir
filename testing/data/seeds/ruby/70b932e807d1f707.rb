    fiber = Fiber.new { fiber.resume }
    -> { fiber.transfer }.should.raise(FiberError)
