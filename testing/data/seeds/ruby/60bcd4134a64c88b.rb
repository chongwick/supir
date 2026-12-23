    str = "lmnopqrstuvwxyz"
    -> { Integer(str, 21) }.should.raise(ArgumentError)
