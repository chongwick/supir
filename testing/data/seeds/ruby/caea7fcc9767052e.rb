    tp = TracePoint.new(:line) {}
    -> { tp.lineno }.should.raise(RuntimeError, 'access from outside')
