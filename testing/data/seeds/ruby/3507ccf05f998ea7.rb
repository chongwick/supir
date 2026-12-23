    fiber = Fiber.new { fiber.resume }
    -> { fiber.resume }.should.raise(FiberError, /current fiber/)
