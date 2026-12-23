    str = "glark"
    str.valid_encoding?.should == true
    str.setbyte(2,253)
    str.valid_encoding?.should == false

    str = "ABC"
    str.setbyte(0, 0x20) # ' '
    str.should.valid_encoding?
    str.setbyte(0, 0xE3)
    str.should_not.valid_encoding?
