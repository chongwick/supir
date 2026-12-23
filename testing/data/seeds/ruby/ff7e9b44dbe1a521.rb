    fib = Fiber.new do
      Thread.current[:value] = 1
      Fiber.yield
      Thread.current[:value].should == 1
    end
    fib.resume
    Thread.current[:value].should == nil
    Thread.current[:value] = 2
    fib.resume
    Thread.current[:value] = 2
