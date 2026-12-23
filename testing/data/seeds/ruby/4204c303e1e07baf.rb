    str = "rstuvwxyz"
    -> { Integer(str, 27) }.should.raise(ArgumentError)
