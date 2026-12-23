    [nil, false, true, 1, 2.0, :test, "test"].each do |obj|
      obj.instance_variable_defined?("@goodbye").should == false
    end
