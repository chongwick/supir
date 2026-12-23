    trace = TracePoint.new(:line) {}
    trace.enable
    begin
      trace.disable { 42 }.should == 42
      trace.should.enabled?
    ensure
      trace.disable
    end
