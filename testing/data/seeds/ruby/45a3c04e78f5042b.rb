    -> {
      Enumerator.product(Object.new).to_a
    }.should.raise(NoMethodError, /undefined method [`']each_entry' for/)
