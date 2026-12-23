    def foo(a = 1)
      a
    end
    foo.should == 1
    foo(2).should == 2
