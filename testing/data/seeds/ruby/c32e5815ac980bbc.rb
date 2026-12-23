    time = Time.at(10) - Rational(1, 1_000_000)
    time.usec.should == 999_999
