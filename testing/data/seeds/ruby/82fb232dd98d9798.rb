    str = "opqrstuvwxyz"
    -> { Integer(str, 24) }.should.raise(ArgumentError)
