    (1..0).map { |x| x }.should == []
    (1..1).map { |x| x }.should == [1]
    (1..2).map { |x| x }.should == [1, 2]
