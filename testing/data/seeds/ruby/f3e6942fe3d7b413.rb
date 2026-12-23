    bignum = 9999**99
    bignum.should.is_a?(Integer)
    99.lcm(bignum).should == bignum
