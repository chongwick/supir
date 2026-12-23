    str = "9abcdefghijklmnopqrstuvwxyz"
    -> { Integer(str, 9) }.should.raise(ArgumentError)
