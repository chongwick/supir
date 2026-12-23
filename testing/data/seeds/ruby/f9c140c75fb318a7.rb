    ["", "hello"].each do |a|
      a.freeze
      -> { a.swapcase! }.should.raise(FrozenError)
    end
