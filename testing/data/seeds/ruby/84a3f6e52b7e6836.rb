    str = String.allocate
    str.size.should == 0
    str << "more"
    str.should == "more"
