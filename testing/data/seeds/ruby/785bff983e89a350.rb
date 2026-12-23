    Random.new(42).rand(0.0..1).should.is_a?(Float)
    Random.new(42).rand(0..1.0).should.is_a?(Float)
