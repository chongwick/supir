    str = "uvwxyz"
    -> { Integer(str, 30) }.should.raise(ArgumentError)
