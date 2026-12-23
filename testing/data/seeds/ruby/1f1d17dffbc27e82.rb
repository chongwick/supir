    bind = binding
    bind.eval('number = 10')

    bind.local_variable_get(:number).should == 10
