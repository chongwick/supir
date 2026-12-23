    $~ = nil
    $~.should == nil
    $~ = /foo/.match("foo")
    $~.should.instance_of?(MatchData)

    -> { $~ = Object.new }.should.raise(TypeError, 'wrong argument type Object (expected MatchData)')
    -> { $~ = 1 }.should.raise(TypeError, 'wrong argument type Integer (expected MatchData)')
