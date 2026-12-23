    /./.match("a")
    $~.should.is_a?(MatchData)

    /1/.match(nil)
    $~.should == nil
