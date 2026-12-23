    ObjectSpace::WeakMap.instance_method(:length).should ==
      ObjectSpace::WeakMap.instance_method(:size)
