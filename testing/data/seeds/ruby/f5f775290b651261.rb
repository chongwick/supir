      set = Set.new.freeze
      -> {
        set.compare_by_identity
      }.should.raise(FrozenError, /can't modify frozen Set: (#<)?Set(\[|: {)[\]}]>?/)
