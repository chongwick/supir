    Regexp.timeout = 3 # This should be ignored
    Regexp.timeout.should == 3

    re = Regexp.new("^a*b?a*$", timeout: 0.001)

    -> {
      re =~ "a" * 1000000 + "x"
    }.should.raise(Regexp::TimeoutError, "regexp match timeout")
