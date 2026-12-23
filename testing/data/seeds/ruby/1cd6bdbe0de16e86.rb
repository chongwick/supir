    fiber = Fiber.new { true }
    -> { fiber.raise }.should.raise(FiberError, "cannot raise exception on unborn fiber")
