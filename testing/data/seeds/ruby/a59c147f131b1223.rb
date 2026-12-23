      cls = Class.new(Array)
      ary = cls.new [1, 2]

      x = (a, b = ary)
      x.should.equal?(ary)
