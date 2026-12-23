    result = :abc.match(/b/)
    result.should.is_a?(MatchData)
    result[0].should == 'b'
