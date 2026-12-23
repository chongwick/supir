    lazy = (1..3).to_enum.lazy
    lazy.lazy.should.equal?(lazy)
