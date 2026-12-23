    number = 10
    bind = binding

    bind.local_variable_set(:number, 20)
    number.should == 20
