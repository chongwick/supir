    -> {
      Class.new.freeze.send(:class_variable_set, :@@test, "test")
    }.should.raise(FrozenError)
    -> {
      Module.new.freeze.send(:class_variable_set, :@@test, "test")
    }.should.raise(FrozenError)
