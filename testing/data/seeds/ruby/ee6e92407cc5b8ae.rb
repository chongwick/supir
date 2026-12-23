        Kernel.instance_method(:tap).should.source_location
        loc = nil
        tap { loc = caller_locations(1, 1)[0] }
        loc.label.should == "Kernel#tap"
