    def bar(*args)
      args
    end

    def foo(...)
      for a in [1]
        r = bar(...)
      end
      r
    end

    foo(2, 3).should == [2, 3]
