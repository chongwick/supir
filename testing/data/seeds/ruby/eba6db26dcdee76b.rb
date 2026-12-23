fib = Fiber.new do
  loop { Fiber.yield }
end
fib.resume
