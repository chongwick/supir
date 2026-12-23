    -> {
      Class.new { freeze; define_method(:foo) {} }
    }.should.raise(FrozenError)
