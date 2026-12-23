    trace = TracePoint.trace(:line) {}
    trace.should.enabled?
    trace.disable
