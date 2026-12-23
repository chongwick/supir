    str = "abcdefghijklmnopqrstuvwxyz"
    -> { Integer(str, 10) }.should.raise(ArgumentError)
