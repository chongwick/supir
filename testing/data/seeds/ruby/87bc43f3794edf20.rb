    str = "hello"
    -> { str.sub!(//) { str << 'x' } }.should.raise(RuntimeError)
