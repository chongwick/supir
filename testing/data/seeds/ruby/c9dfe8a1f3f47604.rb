    alias aliased_eval eval
    x = 2
    aliased_eval('x += 40')
    x.should == 42
