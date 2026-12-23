    fib = Fiber.new do
      Thread.current[:val1] = 1
      Fiber.yield
      Thread.current.key?(:val1).should == true
      Thread.current.key?(:val2).should == false
    end
    Thread.current.key?(:val1).should_not == true
    fib.resume
    Thread.current[:val2] = 2
    fib.resume
    Thread.current.key?(:val1).should == false
    Thread.current.key?(:val2).should == true
