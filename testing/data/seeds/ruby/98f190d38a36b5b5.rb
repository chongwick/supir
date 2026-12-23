    bignum = 9999**99
    bignum.should.is_a?(Integer)
    99.gcd(bignum).should == 99
