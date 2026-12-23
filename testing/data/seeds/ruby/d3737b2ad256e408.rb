    str = "efghijklmnopqrstuvwxyz"
    -> { Integer(str, 14) }.should.raise(ArgumentError)
