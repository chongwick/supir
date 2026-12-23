    str = "789abcdefghijklmnopqrstuvwxyz"
    -> { Integer(str, 7) }.should.raise(ArgumentError)
