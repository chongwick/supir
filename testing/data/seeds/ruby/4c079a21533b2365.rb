      trace = TracePoint.new(:line) {}

      -> {
        trace.enable(target_line: 67) do
        end
      }.should.raise(ArgumentError, /only target_line is specified/)
