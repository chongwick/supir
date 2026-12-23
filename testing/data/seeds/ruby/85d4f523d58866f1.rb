    "z" =~ /z/ # Reset last match
    ["abc", "def"].grep(/b/).should == ["abc"]
    Regexp.last_match[0].should == "z"
