    bignum = 9999**99
    bignum.should.is_a?(Integer)
    bignum.gcd(99).should == 99
