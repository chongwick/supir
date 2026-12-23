    %w|a b c d e|[3, -1].should == nil
    %w|a b c d e|[2, -2].should == nil
    %w|a b c d e|[1, -100].should == nil
