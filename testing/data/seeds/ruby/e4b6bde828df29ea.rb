      map = ObjectSpace::WeakKeyMap.new
      -> { map[:a] = "x" }.should.raise(ArgumentError, /WeakKeyMap (keys )?must be garbage collectable/)
