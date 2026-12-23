    str = "bcdefghijklmnopqrstuvwxyz"
    -> { Integer(str, 11) }.should.raise(ArgumentError)
