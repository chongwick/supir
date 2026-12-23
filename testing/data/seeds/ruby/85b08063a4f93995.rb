      set = Set.new.freeze
      -> {
        set.compare_by_identity
      }.should.raise(FrozenError, /frozen Hash/)
