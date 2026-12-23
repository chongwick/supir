    -> {
      Object.new.singleton_class.allocate
    }.should.raise(TypeError)
