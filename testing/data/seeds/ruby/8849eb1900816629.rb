    -> {
      Module.new do
        prepend
      end
    }.should.raise(ArgumentError)
