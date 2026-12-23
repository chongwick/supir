    Enumerator::Lazy.instance_method(:find_all).should ==
      Enumerator::Lazy.instance_method(:select)
