    str = +"\xE6\x9D\x94"
    str.force_encoding('IBM720').valid_encoding?.should == true
    str.force_encoding('CP720').valid_encoding?.should == true
