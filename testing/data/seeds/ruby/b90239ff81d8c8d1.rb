    "z" =~ /z/ # Reset last match
    ["abc", "def"].grep_v(/e/).should == ["abc"]
    Regexp.last_match[0].should == "z"
