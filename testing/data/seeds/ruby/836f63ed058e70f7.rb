    str = "456789abcdefghijklmnopqrstuvwxyz"
    -> { Integer(str, 4) }.should.raise(ArgumentError)
