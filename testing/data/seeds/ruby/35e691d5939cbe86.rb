    "z" =~ /z/ # Reset $~
    ["abc", "def"].lazy.grep_v(/e/).each { |e|
      e.should == "abc"
      $~.should == nil
    }

    # Set by the match of "def"
    $&.should == "e"
