    Enumerator::Lazy.instance_method(:collect_concat).should ==
      Enumerator::Lazy.instance_method(:flat_map)
