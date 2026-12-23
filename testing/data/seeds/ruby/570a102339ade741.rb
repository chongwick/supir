    a = "uber"
    a.encoding.should == Encoding::UTF_8
    b = a.tr("u","ü")
    b.should == "über"
    b.encoding.should == Encoding::UTF_8
