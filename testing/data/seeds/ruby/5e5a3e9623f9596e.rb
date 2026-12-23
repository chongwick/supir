      1000.times do
        x = rand(4...6.5)
        x.should.is_a?(Float)
        (4...6.5).should.include?(x)
      end
