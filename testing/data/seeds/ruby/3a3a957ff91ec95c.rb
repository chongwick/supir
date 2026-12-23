      m = Mutex.new
      m.lock
      Thread.new { m.try_lock }.value.should == false
