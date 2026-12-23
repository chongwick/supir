    bind1 = binding
    eval "a = 1", bind1

    bind2 = bind1.dup
    eval("a = 2", bind2)
    eval("a", bind1).should == 2
    eval("a", bind2).should == 2

    eval("b = 2", bind2)
    -> { eval("b", bind1) }.should.raise(NameError)
    eval("b", bind2).should == 2

    bind1.local_variables.sort.should == [:a, :bind1, :bind2]
    bind2.local_variables.sort.should == [:a, :b, :bind1, :bind2]
