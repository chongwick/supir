    m = Mutex.new
    sleeper = Fiber.new(blocking: false) do
      -> { m.sleep(0.01) }.should.raise(ThreadError)
      :raised
    end
    sleeper.resume.should == :raised
