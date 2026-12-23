    bignum = 91999**99
    bignum.should.is_a?(Integer)
    99.gcdlcm(bignum).should == [99.gcd(bignum), 99.lcm(bignum)]
