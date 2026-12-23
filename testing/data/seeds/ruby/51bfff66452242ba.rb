    a = "yellow moon"
    a.freeze

    -> { a.squeeze!("") }.should.raise(FrozenError)
    -> { a.squeeze!     }.should.raise(FrozenError)
