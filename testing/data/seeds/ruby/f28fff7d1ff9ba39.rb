    str = "こにちわ"
    reg = %r!!
    str.scan(reg).should == ["", "", "", "", ""]
