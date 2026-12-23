      -> {
        Module.instance_method(:module_function).bind(Class.new).call
      }.should.raise(TypeError)

      -> {
        Module.instance_method(:module_function).bind(Class.new).call :foo
      }.should.raise(TypeError)
