      cls = Class.new(Array)
      ary = cls.new [1, 2]

      x = (a = *ary)

      x.should == [1, 2]
      x.should.instance_of?(Array)

      a.should == [1, 2]
      a.should.instance_of?(Array)
