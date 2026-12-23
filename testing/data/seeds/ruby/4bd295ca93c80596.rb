      1000.times do
        x = rand(4...6)
        x.should.is_a?(Integer)
        (4...6).should.include?(x)
      end
