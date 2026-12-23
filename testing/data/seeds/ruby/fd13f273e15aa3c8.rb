    "z" =~ /z/ # Reset $~
    ["abc", "def"].lazy.grep(/b/).map { |e|
      e.should == "abc"
      $&.should == "b"
    }.force

    # Set by the failed match of "def"
    $~.should == nil
