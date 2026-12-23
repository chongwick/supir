    str = "mnopqrstuvwxyz"
    -> { Integer(str, 22) }.should.raise(ArgumentError)
