    Enumerator::Lazy.instance_method(:enum_for).should ==
      Enumerator::Lazy.instance_method(:to_enum)
