    (1..2).clone.frozen?.should == (1..2).frozen?
    (1..).clone.frozen?.should == (1..).frozen?
    Range.new(1, 2).clone.frozen?.should == Range.new(1, 2).frozen?
    Class.new(Range).new(1, 2).clone.frozen?.should == Class.new(Range).new(1, 2).frozen?
