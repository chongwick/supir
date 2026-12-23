      m = Mutex.new
      m.lock
      m.owned?.should == true
