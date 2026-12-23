    m = Mutex.new
    m.lock
    -> {
      m.lock
    }.should.raise(ThreadError, /deadlock/)
