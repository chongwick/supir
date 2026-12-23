    def self.a
      -> do
        p = Proc.new{return :a}
        p.call
      end
    end
    assert_equal(:a, a.call)

    def self.b
      lambda do
        p = Proc.new{return :b}
        p.call
      end
    end
    assert_equal(:b, b.call)
