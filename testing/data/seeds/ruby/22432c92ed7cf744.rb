      trace = TracePoint.new(:call) {}

      -> {
        trace.enable(target: Object.new) do
        end
      }.should.raise(ArgumentError, /specified target is not supported/)
