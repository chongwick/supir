    Regexp.quote('\*?{}.+^$[]()- ').should == '\\\\\*\?\{\}\.\+\^\$\[\]\(\)\-\\ '
    Regexp.quote("\*?{}.+^$[]()- ").should == '\\*\\?\\{\\}\\.\\+\\^\\$\\[\\]\\(\\)\\-\\ '
    Regexp.quote('\n\r\f\t').should == '\\\\n\\\\r\\\\f\\\\t'
    Regexp.quote("\n\r\f\t").should == '\\n\\r\\f\\t'
