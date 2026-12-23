    str = "defghijklmnopqrstuvwxyz"
    -> { Integer(str, 13) }.should.raise(ArgumentError)
