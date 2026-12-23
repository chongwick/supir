      scheduled = nil
      fiber = Fiber.schedule { scheduled = Fiber.current }
      fiber.should.equal?(scheduled)
