    +249.round(-2).should.eql?(+200)
    -249.round(-2).should.eql?(-200)
    (+25 * 10**70 - 1).round(-71).should.eql?(+20 * 10**70)
    (-25 * 10**70 + 1).round(-71).should.eql?(-20 * 10**70)
