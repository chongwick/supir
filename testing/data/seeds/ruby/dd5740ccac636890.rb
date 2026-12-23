GC.disable
fiber = Fiber.new{Fiber.yield}
fiber.resume
