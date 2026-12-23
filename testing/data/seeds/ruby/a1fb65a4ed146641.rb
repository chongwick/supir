    outer_binding = binding

    eval("if false; a = 1; end", outer_binding)
    eval("a", outer_binding).should == nil
