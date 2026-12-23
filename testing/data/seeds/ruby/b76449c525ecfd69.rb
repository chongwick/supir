    c = Complex(1)

    c.methods.should_not.include?(:positive?)

    -> {
      c.positive?
    }.should.raise(NoMethodError)
