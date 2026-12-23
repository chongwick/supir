    if defined?(Integer::GMP_VERSION)
      return # GMP doesn't support interrupt during an operation.
    end
    time = Time.now
    end_flag = false
    num = (65536 ** 65536)
    q = Thread::Queue.new
    thread = Thread.new do
      assert_raise(RuntimeError) {
        q << true
        num.to_s
        end_flag = true
      }
    end
    q.pop # sync
    thread.raise
    thread.join
    time = Time.now - time
    omit "too fast cpu" if end_flag
    assert_operator(time, :<, 10)
