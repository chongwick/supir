    "z" =~ /z/ # Reset $~
    ["abc", "def"].grep_v(/e/) { |e|
      e.should == "abc"
      $~.should == nil
    }

    # Set by the match of "def"
    $&.should == "e"
