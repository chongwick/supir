    str = "a\u0300"
    str.unicode_normalized?(:nfc).should == false
    str.unicode_normalize!(:nfc)
    str.unicode_normalized?(:nfc).should == true
