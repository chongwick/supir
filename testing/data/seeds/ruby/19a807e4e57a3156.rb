    m = Mutex.new
    m.lock.should == m
    m.unlock
