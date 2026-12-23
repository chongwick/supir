    "z" =~ /z/ # Reset $~
    ["abc", "def"].grep(/b/) { |e|
      e.should == "abc"
      $&.should == "b"
    }

    # Set by the failed match of "def"
    $~.should == nil
