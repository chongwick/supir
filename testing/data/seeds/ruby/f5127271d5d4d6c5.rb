    input = "foo"

    input.scrub { |b| "*" }.should == input
