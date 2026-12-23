  def traced_method
    itself
  end

  port = Ractor::Port.new
  tracing_ractor = Ractor.new port do |port|
    # 1: start tracing
    events = []
    tp = TracePoint.new(:c_call) { events << _1.method_id }
    tp.enable
    port << nil

    # 3: run compiled method on tracing ractor
    port << nil
    traced_method

    events
  ensure
    tp&.disable
  end

  port.receive

  # 2: compile on non tracing ractor
  traced_method

  port.receive
  tracing_ractor.value
