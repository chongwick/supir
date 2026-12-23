    bind = binding

    bind.local_variable_set('number', 10)
    bind.local_variable_get('number').should == 10
