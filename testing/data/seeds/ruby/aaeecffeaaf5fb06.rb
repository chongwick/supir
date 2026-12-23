    bind = proc { inner = 4 }
    -> { eval("inner", bind.binding) }.should.raise(NameError)
