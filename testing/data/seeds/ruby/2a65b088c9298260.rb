    -> {
      binding.local_variable_set(1, 2)
    }.should.raise(TypeError, '1 is not a symbol nor a string')
