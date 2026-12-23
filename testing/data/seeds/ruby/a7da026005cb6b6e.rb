    /foo/ =~ 'barfoobaz'
    $'.should == $~.post_match
    $'.should == 'baz'
