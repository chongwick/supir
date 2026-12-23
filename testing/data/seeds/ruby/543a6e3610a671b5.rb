    str = "jklmnopqrstuvwxyz"
    -> { Integer(str, 19) }.should.raise(ArgumentError)
