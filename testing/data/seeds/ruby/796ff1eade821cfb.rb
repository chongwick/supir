    ObjectSpace::WeakMap.instance_method(:key?).should ==
      ObjectSpace::WeakMap.instance_method(:include?)
