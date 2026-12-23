    ObjectSpace::WeakMap.instance_method(:member?).should ==
      ObjectSpace::WeakMap.instance_method(:include?)
