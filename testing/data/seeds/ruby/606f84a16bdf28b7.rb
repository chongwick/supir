    str = "56789abcdefghijklmnopqrstuvwxyz"
    -> { Integer(str, 5) }.should.raise(ArgumentError)
