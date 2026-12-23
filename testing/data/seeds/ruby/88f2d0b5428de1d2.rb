    str = "hedgehog"
    str.setbyte(-3, 108)
    str.should == "hedgelog"

    # copy-on-write case
    str1, str2 = "fooXbar".split("X")
    str2.setbyte(-1, 50)
    str2.should == "ba2"
    str1.should == "foo"
