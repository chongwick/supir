    str = "ghijklmnopqrstuvwxyz"
    -> { Integer(str, 16) }.should.raise(ArgumentError)
