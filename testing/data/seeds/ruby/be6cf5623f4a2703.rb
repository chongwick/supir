    m = Mutex.new

    m.synchronize do
      -> { m.synchronize { } }.should.raise(ThreadError)
    end
