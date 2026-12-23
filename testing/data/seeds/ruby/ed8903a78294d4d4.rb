    fiber = Fiber.new { Fiber.yield }
    fiber.resume
    Thread.new do
      -> {
        fiber.raise
      }.should.raise(FiberError, "fiber called across threads")
    end.join
