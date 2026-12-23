    input = "a"
    input.freeze
    input.scrub!
    input.frozen?.should == true
