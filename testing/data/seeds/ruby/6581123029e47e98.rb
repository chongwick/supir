    bind = binding
    bind.local_variable_set(:foo, 10)

    bind.local_variable_defined?(:foo).should == true
