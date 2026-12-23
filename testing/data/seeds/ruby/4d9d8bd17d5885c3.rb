    a = 'hay'.match(/hay/)
    b = 'haystack'.match(/hay/)
    a.==(b).should == false
