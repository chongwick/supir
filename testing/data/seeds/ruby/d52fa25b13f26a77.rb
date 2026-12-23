    array = [1, 2, 3, 4]
    array.sample(3).all? { |x| array.should.include?(x) }
