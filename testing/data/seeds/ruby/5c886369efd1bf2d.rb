    (0..2).overlap?(3..4).should == false
    (0..2).overlap?(-4..-1).should == false

    ('a'..'c').overlap?('d'..'f').should == false
