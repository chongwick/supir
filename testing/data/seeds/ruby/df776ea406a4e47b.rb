      cls = Class.new(Array)
      ary = cls.new [1, 2]

      x = (*a = ary)
      x.should.equal?(ary)
      a.should.instance_of?(Array)
