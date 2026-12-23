    -> {
      Class.new do
        def foo; end
        alias_method :bar, :foo
        alias_method :bar, :foo
      end
    }.should_not complain(verbose: true)
