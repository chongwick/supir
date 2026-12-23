    time = Time.at(10) - Rational(1, 1_000_000_000)
    time.nsec.should == 999_999_999
