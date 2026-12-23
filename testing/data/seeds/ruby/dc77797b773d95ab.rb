      obj = BasicObject.new

      -> { [1, 2].sample(random: obj) }.should.raise(NoMethodError)
