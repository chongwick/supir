    fiber = Fiber.new do
      Fiber.yield
    ensure
      raise "from ensure"
    end

    fiber.resume
    -> { fiber.kill }.should.raise(RuntimeError, "from ensure")
