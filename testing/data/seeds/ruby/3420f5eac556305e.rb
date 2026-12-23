    str = "fghijklmnopqrstuvwxyz"
    -> { Integer(str, 15) }.should.raise(ArgumentError)
