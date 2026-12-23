    a = [0,1,2,3,4]
    a.slice!((..3)).should == [0, 1, 2, 3]
    a.should == [4]

    a = [0,1,2,3,4]
    a.slice!((...-2)).should == [0, 1, 2]
    a.should == [3, 4]
