    (100..10).min {|x,y| x <=> y}.should == nil
    ('z'..'l').min {|x,y| x <=> y}.should == nil
    (7...7).min {|x,y| x <=> y}.should == nil
