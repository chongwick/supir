    md = /foo/.match 'foo'
    $~.should.is_a?(MatchData)
    $~.should.equal? md

    /bar/ =~ 'bar'
    $~.should.is_a?(MatchData)
    $~.should_not.equal? md
