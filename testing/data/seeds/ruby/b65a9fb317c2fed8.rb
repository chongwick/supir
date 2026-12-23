    str = "stuvwxyz"
    -> { Integer(str, 28) }.should.raise(ArgumentError)
