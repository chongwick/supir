      ->{
        Integer.send :initialize
      }.should.raise(TypeError)

      ->{
        Object.send :initialize
      }.should.raise(TypeError)
