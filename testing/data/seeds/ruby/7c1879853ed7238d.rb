    ary = [nil, 1, 2]
    ary.shift
    ary.drop(1).should == [2]
