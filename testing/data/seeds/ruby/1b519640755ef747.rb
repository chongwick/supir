      1000.times do
        x = rand(3.5...6.5)
        x.should.is_a?(Float)
        (3.5...6.5).should.include?(x)
      end
