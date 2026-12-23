    bignum = 99999**999
    bignum.should.instance_of?(Integer)
    bignum.to_r.should == Rational(bignum, 1)
