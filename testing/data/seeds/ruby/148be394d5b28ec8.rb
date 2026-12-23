    h = { 1 => 2, 3 => 4 }
    h.keep_if { true }.should.equal?(h)
