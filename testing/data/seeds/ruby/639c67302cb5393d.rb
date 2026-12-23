    -> {
      ObjectSpace.define_finalizer(:blah) { 1 }
    }.should.raise(ArgumentError)
