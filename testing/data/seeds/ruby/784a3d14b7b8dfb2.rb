    m = Mutex.new
    locked = false
    th = Thread.new { m.lock; locked = true; m.sleep }
    Thread.pass until locked
    Thread.pass until th.stop?
    m.locked?.should == false
    th.run
    th.join
