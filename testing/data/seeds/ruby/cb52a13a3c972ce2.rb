      map = ObjectSpace::WeakKeyMap.new
      -> { map[true] = "x" }.should.raise(ArgumentError, /WeakKeyMap (keys )?must be garbage collectable/)
