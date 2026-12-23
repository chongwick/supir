    str = "cdefghijklmnopqrstuvwxyz"
    -> { Integer(str, 12) }.should.raise(ArgumentError)
