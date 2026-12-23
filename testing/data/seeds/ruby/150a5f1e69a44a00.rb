class C
  @iv = 'str'
end

r = Ractor.new do
  class C
    p @iv
  end
end

begin
  r.value
rescue Ractor::RemoteError => e
  e.cause.message
end
