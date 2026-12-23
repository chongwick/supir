    str = "\u{915}"
    str.setbyte(1,254)
    str.getbyte(1).should == 254
