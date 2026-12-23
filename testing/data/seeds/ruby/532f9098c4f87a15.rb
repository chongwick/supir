    "12345".sub('\d', 'a').should == "12345"
    '\d'.sub('\d', 'a').should == "a"
