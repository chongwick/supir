    str = "vwxyz"
    -> { Integer(str, 31) }.should.raise(ArgumentError)
