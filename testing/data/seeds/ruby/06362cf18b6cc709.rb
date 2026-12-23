        trace = TracePoint.new(:b_call) {}

        -> {
          trace.enable(target: -> {}) do
            trace.disable do
            end
          end
        }.should.raise(ArgumentError, /can't disable a targett?ing TracePoint in a block/)
