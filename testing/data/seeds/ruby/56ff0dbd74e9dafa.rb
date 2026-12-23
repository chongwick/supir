    re = /foo/i
    /#{re} bar/m.should == /(?i-mx:foo) bar/m
