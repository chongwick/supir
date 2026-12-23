      trace = TracePoint.new(:line) {}

      -> {
        trace.enable(target_line: 1, target: -> { }) do
        end
      }.should.raise(ArgumentError, /can not enable any hooks/)
