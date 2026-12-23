    str = +"\u{8765}"
    str.valid_encoding?.should == true
    str.force_encoding('ascii')
    str.valid_encoding?.should == false
