    str = "hijklmnopqrstuvwxyz"
    -> { Integer(str, 17) }.should.raise(ArgumentError)
