    str = "usr"
    File.join(str).should == str
    File.join(str).should_not.equal?(str)
