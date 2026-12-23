    -> {
      eval "@@cvar_toplevel1"
    }.should.raise(RuntimeError, 'class variable access from toplevel')
    -> {
      eval "@@cvar_toplevel2 = 2"
    }.should.raise(RuntimeError, 'class variable access from toplevel')
