    +250.round(-2).should.eql?(+300)
    -250.round(-2).should.eql?(-300)
    (+25 * 10**70).round(-71).should.eql?(+30 * 10**70)
    (-25 * 10**70).round(-71).should.eql?(-30 * 10**70)
