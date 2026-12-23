    a = [Struct.new(:to_ary).new([1,2])]
    x = []
    a.each {|i,j|x << [i,j]}
    assert_equal([[1,2]], x)
    x = []
    for i,j in a; x << [i,j]; end
    assert_equal([[1,2]], x)
