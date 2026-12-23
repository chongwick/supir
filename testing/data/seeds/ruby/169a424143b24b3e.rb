    mutex = Mutex.new
    th = Thread.new do
      mutex.lock
    end

    th.join

    -> { mutex.unlock }.should.raise(ThreadError)
