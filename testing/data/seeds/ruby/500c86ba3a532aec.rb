  class C; end

  r = Ractor.new do
    C.set_temporary_name('other')
  end

  begin
    r.join
  rescue Ractor::RemoteError => e
    e.cause.message
  end
