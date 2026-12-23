      map = ObjectSpace::WeakKeyMap.new
      -> { map[1.0] = "x" }.should.raise(ArgumentError, /WeakKeyMap (keys )?must be garbage collectable/)
