    str = "a"
    str.setbyte(0,98)
    str.should == 'b'

    # copy-on-write case
    str1, str2 = "fooXbar".split("X")
    str2.setbyte(0, 50)
    str2.should == "2ar"
    str1.should == "foo"
