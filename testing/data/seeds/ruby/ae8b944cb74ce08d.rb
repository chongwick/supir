      -> {
        Module.instance_method(:extend_object).bind(Class.new).call Object.new
      }.should.raise(TypeError)
