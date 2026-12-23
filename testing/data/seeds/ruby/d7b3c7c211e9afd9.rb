        result = []
        (0.0..).step(0.1) { |x| result << x; break if result.size == 20 }
        expected = 20.times.map { |i| i * 0.1 + 0.0 }
        result.should.eql?(expected)
