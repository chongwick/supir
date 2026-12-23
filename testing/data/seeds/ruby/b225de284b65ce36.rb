    -> {
      Class.new do
        def foo; end
        def bar; end
        alias_method :bar, :foo
      end
    }.should complain(/discarding old bar/, verbose: true)
