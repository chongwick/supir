    str = "wxyz"
    -> { Integer(str, 32) }.should.raise(ArgumentError)
