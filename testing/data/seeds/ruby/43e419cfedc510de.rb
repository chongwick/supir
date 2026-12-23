      -> {
        ('aa'..).include?(Object.new)
      }.should.raise(TypeError)
      -> {
        ('aa'..).include?('a')
      }.should.raise(TypeError)
