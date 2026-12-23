    target_thread = nil

    trace = TracePoint.new(:thread_begin) do |tp|
      target_thread = tp.self
    end

    trace.enable(target_thread: nil) do
      Thread.new{}.join
    end

    assert_kind_of(Thread, target_thread)
