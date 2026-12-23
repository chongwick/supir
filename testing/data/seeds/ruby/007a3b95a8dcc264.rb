    mutex = Mutex.new
    wait = Mutex.new
    wait.lock
    th = Thread.new do
      mutex.lock
      wait.lock
    end

    # avoid race on mutex.lock
    Thread.pass until mutex.locked?
    Thread.pass until th.stop?

    -> { mutex.unlock }.should.raise(ThreadError)

    wait.unlock
    th.join
