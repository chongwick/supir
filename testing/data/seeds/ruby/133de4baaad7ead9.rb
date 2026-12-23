      trace = TracePoint.new(:call) {}

      target = -> {
        x = 1
        y = 2     # <= this line is target
        z = x + y
      }
      _, lineno = target.source_location
      target_line = lineno + 2

      -> {
        trace.enable(target_line: target_line, target: target) do
        end
      }.should.raise(ArgumentError, /target_line is specified, but line event is not specified/)
