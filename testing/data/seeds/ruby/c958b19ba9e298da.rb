    -> {
      Module.new do
        using "foo"
      end
    }.should.raise(TypeError)
