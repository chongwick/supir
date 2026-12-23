    str = "a\u00E0"
    str.unicode_normalized?(:nfd).should == false
    str.unicode_normalize!(:nfd)
    str.unicode_normalized?(:nfd).should == true
