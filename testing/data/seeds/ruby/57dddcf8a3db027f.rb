    "glark".getbyte(-1).should == "glark".getbyte(4)

    # copy-on-write case
    _str1, str2 = "fooXbar".split("X")
    str2.getbyte(-1).should == 114
