    trace = TracePoint.new(:line) {}
    trace.enable do
      trace.should.enabled?
    end
