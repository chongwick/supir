    m = Mutex.new
    m.lock
    m.locked?.should == true
