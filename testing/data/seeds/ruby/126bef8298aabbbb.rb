    s = +'he[[o'
    s.gsub!('[', ']')
    $~.string.should == 'he[[o'
    $~.string.should.frozen?
