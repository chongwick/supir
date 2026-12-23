    str = String.new
    str.size.should == 0
    str << "more"
    str.should == "more"
