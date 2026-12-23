    r = /(?<hay>hay)(?<dot>.)(?<hay>tack)/
    'haystack'.match(r).names.should == r.names
