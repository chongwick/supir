  class C
    @@cv = 1
  end

  r = Ractor.new do
    C.send(:remove_class_variable, :@@cv)
  end

  begin
    r.join
  rescue Ractor::RemoteError => e
    e.cause.message
  end
