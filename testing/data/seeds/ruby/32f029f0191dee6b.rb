      h = nil
      -> { {a: 1, **h} }.should.raise(TypeError, "no implicit conversion of nil into Hash")

      -> { {a: 1, **nil} }.should.raise(TypeError, "no implicit conversion of nil into Hash")
