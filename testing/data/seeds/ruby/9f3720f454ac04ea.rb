    mutex = Mutex.new
    -> { mutex.unlock }.should.raise(ThreadError)
