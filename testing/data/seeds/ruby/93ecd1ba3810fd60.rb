    str = "a\u00E0"
    str.unicode_normalized?(:nfkd).should == false
    str.unicode_normalize!(:nfkd)
    str.unicode_normalized?(:nfkd).should == true
