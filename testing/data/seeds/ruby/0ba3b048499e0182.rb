        "hello".lstrip("e-h").should == "llo"
        "hel-lo".lstrip("h-").should == "el-lo"
        "abcdefgh".lstrip("a-ce-fh").should == "defgh"
        "abcde".lstrip("ac-e").should == "bcde"
