    c = Complex(1)

    c.methods.should_not.include?(:negative?)

    -> {
      c.negative?
    }.should.raise(NoMethodError)
