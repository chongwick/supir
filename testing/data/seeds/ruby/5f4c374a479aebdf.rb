    m = Mutex.new
    m.lock

    Fiber.new do
      m.locked?.should == true
      m.owned?.should == false
    end.resume
