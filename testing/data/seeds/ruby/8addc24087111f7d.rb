      -> {
        Complex.rectangular(1.0+1i, 2)
      }.should.raise(TypeError)

      -> {
        Complex.rectangular(1.0, 2i)
      }.should.raise(TypeError)
