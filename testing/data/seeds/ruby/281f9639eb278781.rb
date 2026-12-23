    md = 'haystack'.match(/(?<yellow>hay).(?<pin>tack)/)
    md.names.should == ['yellow', 'pin']
