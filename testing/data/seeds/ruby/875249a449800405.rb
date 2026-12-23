      map = ObjectSpace::WeakKeyMap.new
      -> { map[1] = "x" }.should.raise(ArgumentError, /WeakKeyMap (keys )?must be garbage collectable/)
