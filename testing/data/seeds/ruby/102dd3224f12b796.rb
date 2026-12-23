    m1 = Mutex.new
    m2 = Mutex.new
    t = Thread.new {
      m1.lock
      m1.should.locked?
      m2.lock
      m2.should.locked?
    }
    t.join
    m1.should_not.locked?
    m2.should_not.locked?
