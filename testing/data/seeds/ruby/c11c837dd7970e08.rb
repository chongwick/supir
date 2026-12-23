    str = "89abcdefghijklmnopqrstuvwxyz"
    -> { Integer(str, 8) }.should.raise(ArgumentError)
