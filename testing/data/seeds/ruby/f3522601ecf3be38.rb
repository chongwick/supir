  class C
    def m; end
  end

  r = Ractor.new do
    C.send(:private, :m)
  end

  begin
    r.join
  rescue Ractor::RemoteError => e
    e.cause.message
  end
