        trace = TracePoint.new(:b_call) {}

        -> {
          trace.enable(target: -> {}) do
            trace.enable(target: -> {}) do
            end
          end
        }.should.raise(ArgumentError, /can't nest-enable a targett?ing TracePoint/)
