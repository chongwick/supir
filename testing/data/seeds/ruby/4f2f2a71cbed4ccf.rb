    str = "3456789abcdefghijklmnopqrstuvwxyz"
    -> { Integer(str, 3) }.should.raise(ArgumentError)
