    a = [1, 2, 3, 4]

    a[-1..-1].should == [4]
    a[-1...-1].should == []
    a[-1..3].should == [4]
    a[-1...3].should == []
    a[-1..4].should == [4]
    a[-1...4].should == [4]
    a[-1..10].should == [4]
    a[-1...10].should == [4]
    a[-1..0].should == []
    a[-1..-4].should == []
    a[-1...-4].should == []
    a[-1..-6].should == []
    a[-1...-6].should == []

    a[-2..-2].should == [3]
    a[-2...-2].should == []
    a[-2..-1].should == [3, 4]
    a[-2...-1].should == [3]
    a[-2..10].should == [3, 4]
    a[-2...10].should == [3, 4]

    a[-4..-4].should == [1]
    a[-4..-2].should == [1, 2, 3]
    a[-4...-2].should == [1, 2]
    a[-4..-1].should == [1, 2, 3, 4]
    a[-4...-1].should == [1, 2, 3]
    a[-4..3].should == [1, 2, 3, 4]
    a[-4...3].should == [1, 2, 3]
    a[-4..4].should == [1, 2, 3, 4]
    a[-4...4].should == [1, 2, 3, 4]
    a[-4...4].should == [1, 2, 3, 4]
    a[-4..0].should == [1]
    a[-4...0].should == []
    a[-4..1].should == [1, 2]
    a[-4...1].should == [1]

    a[-5..-5].should == nil
    a[-5...-5].should == nil
    a[-5..-4].should == nil
    a[-5..-1].should == nil
    a[-5..10].should == nil

    a.should == [1, 2, 3, 4]
