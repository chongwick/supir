    a = 'haystack'.match(/h.y/)
    b = 'haystack'.match(/hay/)
    a.==(b).should == false
