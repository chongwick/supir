    def some_method
      Proc.new { return }
    end
    res = some_method()

    -> { res.call }.should.raise(LocalJumpError)
