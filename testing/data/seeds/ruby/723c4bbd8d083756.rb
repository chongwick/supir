    (0...2).overlap?(2..4).should == false
    (2..4).overlap?(0...2).should == false

    ('a'...'c').overlap?('c'..'e').should == false
    ('c'..'e').overlap?('a'...'c').should == false

    (0...10).overlap?(6..10).should == true
    (nil...6).overlap?(4..6).should == true
    (nil...10).overlap?(nil..10).should == true

    (nil...4).overlap?(4..10).should == false
    (nil...10).overlap?(10..).should == false
    (10..).overlap?(nil...10).should == false
    (6..).overlap?(0...6).should == false
