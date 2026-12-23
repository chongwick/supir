    /foo/ =~ 'foo'
    $~.should_not.nil?

    /foo/ =~ 'bar'
    $~.should.nil?
