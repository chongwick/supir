    fiber = Fiber.new { Fiber.yield }
    fiber.resume

    Thread.new do
      -> { fiber.kill }.should.raise(FiberError)
    end.join
