    str = "ijklmnopqrstuvwxyz"
    -> { Integer(str, 18) }.should.raise(ArgumentError)
