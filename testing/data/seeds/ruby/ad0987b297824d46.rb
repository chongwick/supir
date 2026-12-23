    bignum = 9999**89
    bignum.should.is_a?(Integer)
    bignum.gcdlcm(99).should == [bignum.gcd(99), bignum.lcm(99)]
