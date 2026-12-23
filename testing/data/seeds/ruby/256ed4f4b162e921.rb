    array = [1, 2, 3]
    array.keep_if { true }.should.equal?(array)
