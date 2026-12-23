    (1..3).overlap?(2..0).should == false
    (1..3).overlap?(2...2).should == false

    ('b'..'d').overlap?('c'..'a').should == false
    ('b'..'d').overlap?('c'...'c').should == false
