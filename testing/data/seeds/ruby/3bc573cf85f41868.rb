    m = Mutex.new
    -> { Marshal.dump(m) }.should.raise(TypeError)
