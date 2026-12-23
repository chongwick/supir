    "z" =~ /z/ # Reset $~
    ["abc", "def"].grep_v(/e/).should == ["abc"]
    $&.should == "z"
