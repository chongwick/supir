    bind = binding
    bind.eval('foo = 10')

    bind.local_variable_defined?(:foo).should == true
