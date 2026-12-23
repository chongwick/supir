    'Non-Authoritative Information'.delete(' \-\'').should ==
      'NonAuthoritativeInformation'
    "a-b".delete("a\\-b").should == ""
    "^".delete("\\^").should == ""
    "\\".delete("\\\\").should == ""
