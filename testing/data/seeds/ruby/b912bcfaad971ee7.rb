    def foo(a = 1, *args)
      [a,args]
    end
    foo(2,2).should == [2,[2]]
