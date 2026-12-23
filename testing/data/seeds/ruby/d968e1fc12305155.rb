    fiber = Fiber.new { :done }
    fiber.resume

    fiber.kill.should.equal?(fiber)
