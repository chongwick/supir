    (2..0).overlap?(1..3).should == false
    (2...2).overlap?(1..3).should == false
    (1...1).overlap?(1...1).should == false
    (2..0).overlap?(2..0).should == false

    ('c'..'a').overlap?('b'..'d').should == false
    ('a'...'a').overlap?('b'..'d').should == false
    ('b'...'b').overlap?('b'...'b').should == false
    ('c'...'a').overlap?('c'...'a').should == false
