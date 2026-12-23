    Enumerator::Lazy.instance_method(:collect).should ==
      Enumerator::Lazy.instance_method(:map)
