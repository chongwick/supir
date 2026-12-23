    "b".getbyte(0).should == 98

    # copy-on-write case
    _str1, str2 = "fooXbar".split("X")
    str2.getbyte(0).should == 98
