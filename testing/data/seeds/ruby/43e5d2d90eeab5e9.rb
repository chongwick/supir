    x = 1
    bind = proc {}

    -> { eval("x", bind) }.should.raise(TypeError)
