    x = []
    x << x
    -> { x.flatten! }.should.raise(ArgumentError)

    x = []
    y = []
    x << y
    y << x
    -> { x.flatten! }.should.raise(ArgumentError)
