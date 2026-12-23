    b = binding
    b.local_variable_set :a, 42
    b.local_variables.should == [:a, :b]
