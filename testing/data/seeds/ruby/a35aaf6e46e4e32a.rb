    Enumerator::Lazy.instance_method(:filter).should ==
      Enumerator::Lazy.instance_method(:select)
