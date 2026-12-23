    b = [4, 5, 6]
    [1, 2, 3].send(:initialize, b).should == b
