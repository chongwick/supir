        "hello".rstrip("l-o").should == "he"
        "hel-lo".rstrip("h-").should == "hel-lo"
        "abcdefgh".rstrip("a-ce-fh").should == "abcdefg"
        "abcde".rstrip("ac-e").should == "ab"
