    m = Mutex.new
    m.lock
    m.sleep(0.001)
    m.locked?.should == true
