      m = Mutex.new
      m.try_lock
      m.locked?.should == true
