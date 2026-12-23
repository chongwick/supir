      a = Object.new
      a.instance_variable_set("@test", 1)
      a.instance_variables.should == [:@test]
