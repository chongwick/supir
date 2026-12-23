      map = ObjectSpace::WeakKeyMap.new
      -> { map[false] = "x" }.should.raise(ArgumentError, /WeakKeyMap (keys )?must be garbage collectable/)
