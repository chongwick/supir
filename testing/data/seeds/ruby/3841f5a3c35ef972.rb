    str = "nopqrstuvwxyz"
    -> { Integer(str, 23) }.should.raise(ArgumentError)
