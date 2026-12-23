    bignum = 9999**99
    bignum.should.is_a?(Integer)
    bignum.lcm(99).should == bignum
