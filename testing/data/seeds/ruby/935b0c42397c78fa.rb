      -> {
        eval "def foo(bar = bar)
          bar
        end
        foo"
      }.call.should == nil
