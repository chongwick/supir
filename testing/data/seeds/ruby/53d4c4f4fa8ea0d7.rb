    a = 42
    bind = binding
    bind.local_variable_get(:a).should == 42
