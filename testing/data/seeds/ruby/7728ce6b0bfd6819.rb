      seed = 42
      x1 = Random.new(seed).rand(0...1.0)
      x2 = Random.new(seed).rand(0.0...1.0)
      x3 = Random.new(seed).rand(0.0...1)

      x3.should.is_a?(Float)
      x1.should.eql?(x3)
      x2.should.eql?(x3)

      (0.0...1.0).should.include?(x3)
