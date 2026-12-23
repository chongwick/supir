    str = "tuvwxyz"
    -> { Integer(str, 29) }.should.raise(ArgumentError)
