    str1 = "hedgehog"
    str2 = String.new(str1)
    str2.setbyte(0, 108)
    str2.should == "ledgehog"
    str2.should_not == "hedgehog"
    str1.should == "hedgehog"
    str1.should_not == "ledgehog"
