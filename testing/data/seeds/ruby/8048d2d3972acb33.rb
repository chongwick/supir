    obj = Object.new
    obj.freeze

    class << obj
      -> { def foo; end }.should.raise(FrozenError)
    end
