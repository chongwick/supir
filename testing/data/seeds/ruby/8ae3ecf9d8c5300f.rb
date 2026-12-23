    array = [1]
    array.shift
    array.delete_if { |x| true }.should.equal?(array)
