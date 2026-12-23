    -> {
      TracePoint.allow_reentry{}
    }.should.raise(RuntimeError)
