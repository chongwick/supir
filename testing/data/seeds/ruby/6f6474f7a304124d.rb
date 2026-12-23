    ary = [1, 2, 3, 4]
    str = +"x"
    ary.fill(str).should == [str, str, str, str]
    str << "y"
    ary.should == [str, str, str, str]
    ary[0].should.equal?(str)
    ary[1].should.equal?(str)
    ary[2].should.equal?(str)
    ary[3].should.equal?(str)
