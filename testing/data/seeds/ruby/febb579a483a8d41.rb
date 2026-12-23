      m = Mutex.new
      m.try_lock.should == true
