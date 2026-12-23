    Regexp.timeout = 0.001
    Regexp.timeout.should == 0.001

    -> {
      # A typical ReDoS case
      /^(a*)*$/ =~ "a" * 1000000 + "x"
    }.should.raise(Regexp::TimeoutError, "regexp match timeout")
