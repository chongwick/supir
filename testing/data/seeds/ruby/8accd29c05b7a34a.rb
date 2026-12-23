    a = 'haystack'.match(/hay/)
    b = 'haystack'.match(/hay/)
    a.==(b).should == true
