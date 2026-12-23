    str = "a\u0300"
    str.unicode_normalized?(:nfkc).should == false
    str.unicode_normalize!(:nfkc)
    str.unicode_normalized?(:nfkc).should == true
