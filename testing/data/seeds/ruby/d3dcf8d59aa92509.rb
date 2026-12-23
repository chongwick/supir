    str = "pqrstuvwxyz"
    -> { Integer(str, 25) }.should.raise(ArgumentError)
