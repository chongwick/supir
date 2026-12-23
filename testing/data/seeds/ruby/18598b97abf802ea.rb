    ObjectSpace::WeakMap.instance_method(:each_pair).should ==
      ObjectSpace::WeakMap.instance_method(:each)
