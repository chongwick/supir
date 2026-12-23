    [1,2,3].select.each_with_index { |a,b| false }.should == []
    [1,2,3].select.each_with_index { |a,b| true }.should == [1,2,3]
