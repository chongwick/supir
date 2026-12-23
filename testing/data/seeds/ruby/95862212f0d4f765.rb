    def self.a
      -> do
        -> do
          Proc.new{return :a}
        end.call.call
      end.call
    end
    assert_raise(LocalJumpError) {a}

    def self.b
      lambda do
        lambda do
          Proc.new{return :a}
        end.call.call
      end.call
    end
    assert_raise(LocalJumpError) {b}
