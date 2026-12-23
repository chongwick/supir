    enabled = nil
    trace = TracePoint.new(:line) {}
    trace.enable
    begin
      trace.disable { enabled = trace.enabled? }
      enabled.should == false
      trace.should.enabled?
    ensure
      trace.disable
    end
