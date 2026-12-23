      trace = TracePoint.new(:line) {}
      trace.enable { 42 }.should == 42
