      m = Mutex.new
      m.lock
      m.try_lock.should == false
