    def foo(a = ())
      a
    end
    foo.should == nil
    foo(2).should == 2
