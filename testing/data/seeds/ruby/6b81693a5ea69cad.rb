    this = caller_locations(0)[0].label
    eval("caller_locations(0)[0]").label.should == this

    b = binding
    b.eval("caller_locations(0)[0]").label.should == this

    b.local_variable_set(:binding_var1, 1)
    b.eval("caller_locations(0)[0]").label.should == this

    b.local_variable_set(:binding_var2, 2)
    b.eval("caller_locations(0)[0]").label.should == this

    b.local_variable_set(:binding_var2, 2)
    eval("caller_locations(0)[0]", b).label.should == this
