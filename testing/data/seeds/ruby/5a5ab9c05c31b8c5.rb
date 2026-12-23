    -> {
      binding.local_variable_get(1)
    }.should.raise(TypeError, '1 is not a symbol nor a string')
