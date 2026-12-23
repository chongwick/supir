      regexp = Regexp.new("")
      -> { regexp.send(:initialize, "") }.should.raise(FrozenError)
