    -> {
      Module.new do
        include
      end
    }.should.raise(ArgumentError)
