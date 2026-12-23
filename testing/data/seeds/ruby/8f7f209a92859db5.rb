    -> {
      ("a"..).reverse_each.take(3)
    }.should.raise(TypeError, "can't iterate from NilClass")
