    md = 'haystack'.match(/(?<hay>hay)(?<dot>.)(?<hay>tack)/)
    md.names.should == ['hay', 'dot']
