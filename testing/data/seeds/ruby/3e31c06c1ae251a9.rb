    (1..10).max(2).should == [10, 9]
    (1...10).max(2).should == [9, 8]
    ('f'..'l').max(2).should == ['l', 'k']
    ('a'...'f').max(2).should == ['e', 'd']
