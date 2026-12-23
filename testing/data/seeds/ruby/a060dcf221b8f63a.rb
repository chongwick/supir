      m = Mutex.new
      -> { m.sleep }.should.raise(ThreadError)
