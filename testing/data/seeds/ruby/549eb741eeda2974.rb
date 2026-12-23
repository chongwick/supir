    obj = Object.new
    def obj.each
      yield 10
    end
    [1, 2].zip(obj).should == [[1, 10], [2, nil]]
