    /c(.)t/ =~ 'cat'
    Regexp.last_match(1).should == 'a'
