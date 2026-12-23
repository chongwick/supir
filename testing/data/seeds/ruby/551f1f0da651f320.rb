    klass = Class.new

    -> {
      Module.new do
        using klass
      end
    }.should.raise(TypeError)
