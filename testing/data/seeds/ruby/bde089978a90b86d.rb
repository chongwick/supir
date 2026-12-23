  skip true unless defined? Ractor::Selector

  s = Ractor::Selector.new
  s.empty?
