    root_fiber = Fiber.current
    fiber1 = Fiber.new { root_fiber.resume }
    -> { fiber1.resume }.should.raise(FiberError, /attempt to resume a resuming fiber/)
