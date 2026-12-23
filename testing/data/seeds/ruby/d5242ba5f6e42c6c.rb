    str = "klmnopqrstuvwxyz"
    -> { Integer(str, 20) }.should.raise(ArgumentError)
