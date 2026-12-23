    'he[[o'.gsub('[', ']')
    $~.regexp.should == /\[/
