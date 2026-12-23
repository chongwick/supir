    -> {
      eval <<~RUBY, binding, __FILE__, __LINE__ + 1
        proc { |key, (val1, val2)| [key, val2] }
      RUBY
    }.should_not complain(verbose: true)
