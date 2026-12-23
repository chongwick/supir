    str = ".+[]()"[1...-1]
    Regexp.quote(str).should == '\+\[\]\('
