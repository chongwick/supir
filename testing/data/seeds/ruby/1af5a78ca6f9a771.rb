    str = "6789abcdefghijklmnopqrstuvwxyz"
    -> { Integer(str, 6) }.should.raise(ArgumentError)
