    "z" =~ /z/ # Reset $~
    ["abc", "def"].lazy.grep_v(/e/).map { |e|
      e.should == "abc"
      $~.should == nil
    }.force

    # Set by the match of "def"
    $&.should == "e"
