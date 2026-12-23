    fiber = Fiber.new { true }
    fiber.resume
    -> { fiber.raise }.should.raise(FiberError, /dead fiber called|attempt to resume a terminated fiber/)
