      -> {
        [1, 2].rotate!(nil)
      }.should.raise(TypeError)
      -> {
        [1, 2].rotate!("4")
      }.should.raise(TypeError)
