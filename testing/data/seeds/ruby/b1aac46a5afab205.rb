    obj = BasicObject.new

    -> { [1, 2].shuffle(random: obj) }.should.raise(NoMethodError)
