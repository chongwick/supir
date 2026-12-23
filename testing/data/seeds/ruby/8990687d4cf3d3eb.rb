    root = Fiber.current
    fiber = Fiber.new { root.transfer }
    fiber.transfer
    -> { fiber.resume }.should.raise(FiberError, /attempt to resume a transferring fiber/)
