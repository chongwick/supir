    a = []
    x = [1, 2, 3]
    x.each { |item| a << item }.should.equal?(x)
    a.should == [1, 2, 3]
