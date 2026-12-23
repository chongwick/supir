  fibers = 1000.times.collect{Fiber.new{Fiber.yield}}
  fibers.each(&:resume)
  fibers.each(&:resume)
  :ok
