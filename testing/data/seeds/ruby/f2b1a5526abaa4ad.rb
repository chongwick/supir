    ["", "Hello", "hello"].each do |a|
      a.freeze
      -> { a.capitalize! }.should.raise(FrozenError)
    end
