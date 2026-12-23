    ary = Array.allocate
    ary.size.should == 0
    ary << 1
    ary.should == [1]
