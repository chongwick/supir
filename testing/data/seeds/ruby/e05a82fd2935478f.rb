    def self.a
      -> do
        Proc.new{return :a}
      end.call.call
    end
    assert_raise(LocalJumpError) {a}

    def self.b
      lambda do
        Proc.new{return :b}
      end.call.call
    end
    assert_raise(LocalJumpError) {b}
