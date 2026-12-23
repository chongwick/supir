    matched_string = "hello!".rpartition(/l./)[1]
    matched_string.should == $~[0]
