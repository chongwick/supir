    set = Set[1, 2, 3]

    set.instance_of?(Set).should == true
    set.size.should.eql?(3)

    set.should.include?(1)
    set.should.include?(2)
    set.should.include?(3)
