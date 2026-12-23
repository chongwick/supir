    -> {
      (..0).to_set
    }.should.raise(TypeError, "can't iterate from NilClass")
