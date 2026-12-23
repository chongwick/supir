    "z" =~ /z/ # Reset $~
    ["abc", "def"].lazy.grep(/b/).each { |e|
      e.should == "abc"
      $&.should == "b"
    }

    # Set by the failed match of "def"
    $~.should == nil
