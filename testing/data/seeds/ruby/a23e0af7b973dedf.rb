    ret = Set[1, 2, 3, 4].divide
    ret.should.is_a?(Enumerator)
    ret.each { |a, b| (a + b).even? }.should == Set[Set[1, 3], Set[2, 4]]
