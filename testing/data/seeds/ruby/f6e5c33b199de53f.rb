    a = "uuuber"
    a.encoding.should == Encoding::UTF_8
    b = a.tr_s("u","ü")
    b.should == "über"
    b.encoding.should == Encoding::UTF_8
