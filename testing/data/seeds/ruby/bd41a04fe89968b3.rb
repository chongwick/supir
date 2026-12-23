    str = +"\x77"
    str.force_encoding('utf-8').valid_encoding?.should == true
    str.force_encoding('binary').valid_encoding?.should == true
