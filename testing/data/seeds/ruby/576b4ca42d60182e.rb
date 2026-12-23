    str = "23456789abcdefghijklmnopqrstuvwxyz"
    -> { Integer(str, 2) }.should.raise(ArgumentError)
