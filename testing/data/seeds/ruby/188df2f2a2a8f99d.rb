    a = []
    ('A'..).each { |x| break if x > "D"; a << x }
    a.should == ["A", "B", "C", "D"]

    a = []
    ('A'...).each { |x| break if x > "D"; a << x }
    a.should == ["A", "B", "C", "D"]
