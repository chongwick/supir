    ret = []; "ABCD".unpack("CCCC") {|v| ret << v }
    assert_equal [65, 66, 67, 68], ret
    ret = []; "A".unpack("B*") {|v| ret << v.dup }
    assert_equal ["01000001"], ret
