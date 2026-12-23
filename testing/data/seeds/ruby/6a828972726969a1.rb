    target_thread = nil

    trace = TracePoint.new(:thread_end) do |tp|
      target_thread = tp.self
    end

    trace.enable(target_thread: nil) do
      thread = Thread.new do
        Thread.current.report_on_exception = false
        raise
      end

      # Ignore the exception raised by the thread:
      thread.join rescue nil
    end

    assert_kind_of(Thread, target_thread)
