      /(?<test>[A-Z]+.*)/ =~ "TEST123"
      Regexp.last_match("test").should == "TEST123"
