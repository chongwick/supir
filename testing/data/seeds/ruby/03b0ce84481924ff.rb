    obj = 42
    -> { {**obj} }.should.raise(TypeError)
    -> { {a: 1, **obj} }.should.raise(TypeError)
