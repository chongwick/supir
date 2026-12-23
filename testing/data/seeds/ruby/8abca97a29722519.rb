    a = "über"
    a.encoding.should == Encoding::UTF_8
    b = a.tr("ü","u")
    b.should == "uber"
    b.encoding.should == Encoding::UTF_8
