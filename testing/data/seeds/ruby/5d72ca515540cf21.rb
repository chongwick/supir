    m = Mutex.new
    t = Thread.new {
      m.synchronize {
        m.unlock
        m.lock
      }
      m.lock
      m.should.locked?
    }
    t.join
    m.should_not.locked?
