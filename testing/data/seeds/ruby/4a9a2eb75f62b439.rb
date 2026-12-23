    mutex = Thread::Mutex.new
    condvar = Thread::ConditionVariable.new
    result = []
    woken = nil
    mutex.synchronize do
      t = Thread.new do
        mutex.synchronize do
          result << 1
          condvar.signal
        end
      end

      result << 0
      woken = condvar.wait(mutex)
      result << 2
      t.join
    end
    assert_equal([0, 1, 2], result)
    assert(woken)
