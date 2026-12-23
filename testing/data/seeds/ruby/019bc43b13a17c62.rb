    "z" =~ /z/ # Reset $~
    ["abc", "def"].lazy.grep(/b/) { |e|
      e.should == "abc"
      $&.should == "b"
    }.force

    # Set by the failed match of "def"
    $~.should == nil
