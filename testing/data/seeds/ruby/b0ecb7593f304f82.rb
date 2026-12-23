    (0..2).overlap?(1..3).should == true
    (1..3).overlap?(0..2).should == true
    (0..2).overlap?(0..2).should == true
    (0..3).overlap?(1..2).should == true
    (1..2).overlap?(0..3).should == true

    ('a'..'c').overlap?('b'..'d').should == true

    (0..4).overlap?(4..10).should == true
    (4..10).overlap?(0..10).should == true
