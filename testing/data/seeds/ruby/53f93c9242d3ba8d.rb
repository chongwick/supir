    a = "üüüber"
    a.encoding.should == Encoding::UTF_8
    b = a.tr_s("ü","u")
    b.should == "uber"
    b.encoding.should == Encoding::UTF_8
