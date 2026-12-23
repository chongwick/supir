    trace = TracePoint.new(:line) {}
    trace.enable
    begin
      trace.disable do |*args|
        args.should == []
      end
      trace.should.enabled?
    ensure
      trace.disable
    end
