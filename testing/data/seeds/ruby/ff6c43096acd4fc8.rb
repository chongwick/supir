    no_variables = Class.new
    no_variables.new.instance_variable_set(:@a, "new").should == "new"
