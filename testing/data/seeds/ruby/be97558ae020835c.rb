    /foo/ =~ 'barfoobaz'
    $&.should == $~[0]
    $&.should == 'foo'
