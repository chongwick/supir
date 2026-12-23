    str = "qrstuvwxyz"
    -> { Integer(str, 26) }.should.raise(ArgumentError)
