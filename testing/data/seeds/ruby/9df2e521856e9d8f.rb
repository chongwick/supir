  module M
    def m; end
  end

  r = Ractor.new do
    M.send(:module_function, :m)
  end

  begin
    r.join
  rescue Ractor::RemoteError => e
    e.cause.message
  end
