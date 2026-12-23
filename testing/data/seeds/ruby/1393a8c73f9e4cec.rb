    -> {
      Enumerator::Product.new(Object.new).each {}
    }.should.raise(NoMethodError, /undefined method [`']each_entry' for/)
