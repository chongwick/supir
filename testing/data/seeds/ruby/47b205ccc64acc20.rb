class C
  @iv = 'str'
end

r = Ractor.new do
  class C
    @iv = 'other'
  end
end

begin
  r.value
rescue Ractor::RemoteError => e
  e.cause.message
end
