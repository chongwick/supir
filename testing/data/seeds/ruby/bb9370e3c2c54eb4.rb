    s = "©".dup.force_encoding("US-ASCII")
    s.inspect.should == '"\xC2\xA9"'
