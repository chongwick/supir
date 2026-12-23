    (Rational(7, 4) % 1.0).should.is_a?(Float)
    (Rational(7, 4) % 1.0).should == 0.75
    (Rational(7, 4) % 0.26).should be_close(0.19, 0.0001)
