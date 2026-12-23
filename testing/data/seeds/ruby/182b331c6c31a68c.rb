    "z" =~ /z/ # Reset $~
    ["abc", "def"].grep(/b/).should == ["abc"]
    $&.should == "z"
