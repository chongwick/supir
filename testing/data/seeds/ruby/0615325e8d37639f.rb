        BasicObject.instance_method(:instance_exec).should_not.source_location
        loc = nil
        loc = instance_exec { caller_locations(1, 1)[0] }
        loc.label.should == "BasicObject#instance_exec"
