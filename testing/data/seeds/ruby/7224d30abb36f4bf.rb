    (-Float::INFINITY).next_float.should == -Float::MAX
    Float::MAX.next_float.should == Float::INFINITY
