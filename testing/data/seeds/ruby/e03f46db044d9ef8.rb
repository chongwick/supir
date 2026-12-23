    m = Mutex.new

    m.lock
    f0 = Fiber.new do
      m.lock
    end
    -> { f0.resume }.should.raise(ThreadError, /deadlock/)

    m.unlock
    f1 = Fiber.new do
      m.lock
      Fiber.yield
    end
    f2 = Fiber.new do
      m.lock
    end
    f1.resume
    -> { f2.resume }.should.raise(ThreadError, /deadlock/)
