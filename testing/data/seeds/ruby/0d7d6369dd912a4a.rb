  class C
    @@cv = 1
  end

  r = Ractor.new do
    # a subclass created by this Ractor, but @@cv lives in C
    Class.new(C).class_variable_set(:@@cv, 2)
  end

  begin
    r.join
  rescue Ractor::RemoteError => e
    e.cause.message
  end
