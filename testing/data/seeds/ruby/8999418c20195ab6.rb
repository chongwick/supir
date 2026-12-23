      trace = TracePoint.new(:line) {}

      -> {
        trace.enable(target_line: Object.new, target: -> { }) do
        end
      }.should.raise(TypeError, /no implicit conversion of \w+? into Integer/)
