    eval("(1..)").to_s.should == "1.."
    eval("(1.0...)").to_s.should == "1.0..."
