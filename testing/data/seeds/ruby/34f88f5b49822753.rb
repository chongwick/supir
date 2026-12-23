    m = Mutex.new
    sleeper = Fiber.new(blocking: false) do
      m.lock
      -> { m.sleep(-1) }.should.raise(ArgumentError)
      m.owned?
    end
    sleeper.resume.should == true
