    m = Mutex.new
    m.lock
    -> { m.sleep(-0.1) }.should.raise(ArgumentError)
    -> { m.sleep(-1) }.should.raise(ArgumentError)
