      -> {
        (nil..nil).include?(Object.new)
      }.should.raise(TypeError)
