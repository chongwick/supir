      map = ObjectSpace::WeakKeyMap.new
      -> { map[nil] = "x" }.should.raise(ArgumentError, /WeakKeyMap (keys )?must be garbage collectable/)
