    (100..10).max {|x,y| x <=> y}.should == nil
    ('z'..'l').max {|x,y| x <=> y}.should == nil
    (5...5).max {|x,y| x <=> y}.should == nil
